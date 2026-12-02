const RUNTIME = 'https://cdn.jsdelivr.net/npm/@wllama/wllama@4.0.0/esm/';
const MODEL = 'https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf';
const MODEL_BYTES = 491400032;
const CONTEXT = 2048;
const REPLY_TOKENS = 224;

async function fitConversation(engine, messages, signal) {
  const system = messages[0], question = messages.at(-1);
  const count = async message => {
    signal.throwIfAborted();
    return (await engine.tokenize(message.content, { parseSpecial: false })).length + 8;
  };
  let remaining = CONTEXT - REPLY_TOKENS - 32 - await count(system) - await count(question);
  if (remaining < 0) throw new DOMException('This message is too long for the local model. Shorten it and try again.', 'AIContextError');

  const recent = [question];
  for (let i = messages.length - 3; i > 0; i -= 2) {
    const user = messages[i], assistant = messages[i + 1];
    remaining -= await count(user) + await count(assistant);
    if (remaining < 0) break;
    recent.unshift(user, assistant);
  }
  return [system, ...recent];
}

export async function createLocalAI({ signal, onStatus, forceCPU = false }) {
  if (!globalThis.isSecureContext || !navigator.storage?.getDirectory || !globalThis.WebAssembly) {
    throw new Error('Local AI needs a secure browser page with storage and WebAssembly enabled.');
  }

  const installed = location.protocol === 'lolite:';
  const runtime = installed ? new URL('../vendor/wllama/', import.meta.url) : new URL(RUNTIME);
  let library;
  onStatus('Loading the AI runtime…');
  try {
    library = await import(new URL(installed ? 'index.mjs' : 'index.min.js', runtime));
  } catch (cause) {
    throw new Error('Could not load the AI runtime. Check your connection and retry.', { cause });
  }
  signal.throwIfAborted();

  const wasm = new URL(installed ? 'wllama.wasm' : 'wasm/wllama.wasm', runtime).href;
  const engine = new library.Wllama({ default: wasm }, {
    allowOffline: true,
    suppressNativeLog: true,
    logger: library.LoggerWithoutDebug
  });
  const unload = () => engine.exit().catch(() => {});
  const stopSetup = () => { void unload(); };
  signal.addEventListener('abort', stopSetup, { once: true });

  try {
    onStatus('Checking the local model…');
    let model;
    try {
      model = await engine.modelManager.getModelOrDownload({ url: MODEL }, {
        signal,
        connections: 1,
        progressCallback: ({ loaded, total }) => {
          if (!signal.aborted) onStatus('Downloading the model…', Math.min(100, Math.floor(100 * loaded / (total || MODEL_BYTES))));
        }
      });
    } catch (cause) {
      signal.throwIfAborted();
      if (cause?.name === 'QuotaExceededError' || /quota|disk full/i.test(cause?.message)) {
        throw new Error('The model needs about 500 MB. Free some browser storage and try again.', { cause });
      }
      if (cause?.name === 'SecurityError' || cause?.name === 'NotAllowedError') {
        throw new Error('Could not access model storage. Open Lolite in a window with site storage enabled.', { cause });
      }
      throw new Error('Could not download the model. Check your connection and try again.', { cause });
    }
    signal.throwIfAborted();
    if (model.size !== MODEL_BYTES) {
      await model.remove();
      throw new Error('The model download was incomplete. Select Retry setup to download it again.');
    }

    const options = { n_ctx: CONTEXT, n_threads: Math.min(4, navigator.hardwareConcurrency || 1) };
    let cpu = forceCPU || !engine.isSupportWebGPU();
    onStatus(cpu ? 'Starting CPU mode…' : 'Starting local AI…', 100);
    try {
      await engine.loadModel(model, cpu ? { ...options, n_gpu_layers: 0 } : options);
    } catch (error) {
      signal.throwIfAborted();
      if (cpu) throw new Error('The model could not start. Close a few apps or tabs and retry.', { cause: error });
      await unload();
      signal.throwIfAborted();
      cpu = true;
      onStatus('Starting CPU mode…', 100);
      try {
        await engine.loadModel(model, { ...options, n_gpu_layers: 0 });
      } catch (cause) {
        throw new Error('The model could not start in CPU mode. Close a few apps or tabs and retry.', { cause });
      }
    }
    signal.throwIfAborted();

    return {
      cpu,
      close: unload,
      async *reply(messages, abortSignal) {
        const stream = await engine.createChatCompletion({
          messages: await fitConversation(engine, messages, abortSignal),
          stream: true,
          max_tokens: REPLY_TOKENS,
          temperature: 0.2,
          abortSignal
        });
        for await (const chunk of stream) {
          const text = chunk.choices?.[0]?.delta?.content;
          if (typeof text === 'string') yield text;
        }
      }
    };
  } catch (error) {
    await unload();
    throw error;
  } finally {
    signal.removeEventListener('abort', stopSetup);
  }
}
