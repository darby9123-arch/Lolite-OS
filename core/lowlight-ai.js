/* Lolite AI keeps the conversation and inference in the current workspace. */
(() => {
  'use strict';

  const APP = 'lowlight-ai';
  const LIMIT = 1600;
  const INTRO = 'Ask a short question or brainstorm an idea. First setup downloads about 500 MB.';
  const SYSTEM = {
    role: 'system',
    content: 'You are Lolite AI, a helpful assistant. Use earlier messages when answering follow-up questions. ' +
      'Give short, age-appropriate answers and say when you are unsure. You cannot browse, read files or run commands.'
  };
  const style = document.createElement('style');
  style.textContent = [
    '.window[data-window-id="lowlight-ai"]>.content{padding:0;overflow:hidden}',
    '.lowlight-ai{height:100%;min-height:0;background:#0d1016;display:flex;flex-direction:column;color:#e8edf5}',
    '.lowlight-ai .ai-head{padding:14px 16px;border-bottom:1px solid #292f3a;background:#171b27}',
    '.lowlight-ai .ai-head h1{margin:0 0 5px;font-size:1.35rem}',
    '.ai-subtitle,.ai-status{font-size:.825rem;color:#c1cbd8}',
    '.ai-status-row{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:10px}',
    '.ai-status{flex:1;min-width:min(170px,100%);overflow-wrap:anywhere}',
    '[data-lowlight-state="error"] .ai-status{color:#ffc3c9}',
    '.ai-load,.ai-compose button{min-height:36px;padding:6px 12px;border:1px solid #6a61c8;border-radius:8px;background:#433a91;color:white;font-weight:700;cursor:pointer}',
    '.ai-progress{width:100%;height:7px;display:block;margin-top:7px;accent-color:#9b91ff}',
    '.lowlight-ai [hidden]{display:none !important}',
    '.ai-chat{flex:1;min-height:0;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:9px}',
    '.ai-msg{max-width:92%;padding:9px 12px;border-radius:12px;line-height:1.48;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.ai-user{align-self:flex-end;background:#5148a3;color:white}',
    '.ai-bot{align-self:flex-start;background:#1b212b;border:1px solid #354052;color:#e8edf5}',
    '.ai-compose{display:flex;align-items:flex-end;gap:8px;padding:10px;border-top:1px solid #292f3a}',
    '.ai-compose textarea{flex:1;min-width:0;min-height:42px;max-height:116px;resize:vertical;background:#11161d;color:#fff;border:1px solid #414c5e;border-radius:8px;padding:8px;font:inherit}',
    '.ai-compose button:disabled{opacity:.55;cursor:wait}',
    '.lowlight-ai :is(button,textarea):focus-visible{outline:2px solid #c3baff;outline-offset:2px}'
  ].join('\n');
  document.head.appendChild(style);

  const byId = id => document.getElementById(id);
  const escape = text => text.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
  let engine = null;
  let job = null;
  let forceCPU = false;
  let draft = '';
  let status = 'Set up local AI to start.';
  let state = 'idle';
  let progress;
  const conversation = [];

  function messageMarkup(role, text, extra = '') {
    const type = role === 'user' ? 'user' : 'bot';
    const label = role === 'user' ? 'You' : 'Lolite AI';
    return '<div class="ai-msg ai-' + type + '" aria-label="' + label + '"' + extra + '>' + escape(text) + '</div>';
  }

  function chatMarkup() {
    const messages = conversation.map(({ role, content }) => messageMarkup(role, content)).join('');
    const pending = job?.prompt ? messageMarkup('user', job.prompt) +
      messageMarkup('assistant', job.reply, ' id="lowlightReply"') : '';
    return messages + pending || messageMarkup('assistant', INTRO);
  }

  function page() {
    const loading = state === 'setup';
    return '<section class="lowlight-ai" data-lowlight-state="' + state + '">' +
      '<header class="ai-head"><h1>Lolite AI</h1><div class="ai-subtitle">Your messages stay on this device.</div>' +
      '<div class="ai-status-row"><div class="ai-status" id="lowlightStatus" role="status">' + escape(status) + '</div>' +
      '<button class="ai-load" id="lowlightLoad" type="button"' + (engine || job ? ' hidden' : '') + '>' +
      (state === 'error' ? 'Retry setup' : 'Set up AI') + '</button>' +
      '<button class="ai-load" id="lowlightStop" type="button"' + (job ? '' : ' hidden') + '>Stop</button></div>' +
      '<progress class="ai-progress" id="lowlightProgress" max="100" aria-label="Model setup progress"' +
      (loading ? '' : ' hidden') + (Number.isFinite(progress) ? ' value="' + progress + '"' : '') + '></progress></header>' +
      '<div id="lowlightChat" class="ai-chat" aria-label="Conversation">' + chatMarkup() + '</div>' +
      '<form class="ai-compose" id="lowlightForm"><textarea id="lowlightInput" aria-label="Message to Lolite AI" ' +
      'rows="1" maxlength="' + LIMIT + '" placeholder="Ask Lolite AI…" required' + (job ? ' readonly' : '') + '>' +
      escape(draft) + '</textarea><button id="lowlightSend" type="submit"' + (job ? ' disabled' : '') + '>Send</button></form></section>';
  }

  function sync() {
    const label = byId('lowlightStatus');
    if (!label) return;
    label.closest('.lowlight-ai').dataset.lowlightState = state;
    if (label.textContent !== status) label.textContent = status;
    const load = byId('lowlightLoad');
    load.hidden = Boolean(engine || job);
    load.textContent = state === 'error' ? 'Retry setup' : 'Set up AI';
    byId('lowlightStop').hidden = !job;
    byId('lowlightInput').readOnly = Boolean(job);
    byId('lowlightSend').disabled = Boolean(job);
    const meter = byId('lowlightProgress');
    meter.hidden = state !== 'setup';
    if (Number.isFinite(progress)) meter.value = progress;
    else meter.removeAttribute('value');
  }

  function setStatus(next, text, percent) {
    state = next;
    status = text;
    progress = percent;
    sync();
  }

  function drawChat() {
    const chat = byId('lowlightChat');
    if (!chat) return;
    chat.innerHTML = chatMarkup();
    chat.scrollTop = chat.scrollHeight;
  }

  function drawReply(text) {
    job.reply = text;
    const reply = byId('lowlightReply');
    if (!reply) return;
    const chat = reply.parentElement;
    const nearBottom = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 64;
    reply.textContent = text;
    if (nearBottom) chat.scrollTop = chat.scrollHeight;
  }

  async function run(prompt = '') {
    if (job) return;
    const controller = new AbortController();
    const { signal } = controller;
    job = { controller, prompt, reply: 'Preparing local AI…' };
    if (prompt) {
      draft = '';
      byId('lowlightInput').value = '';
      drawChat();
    }

    try {
      if (!engine) {
        setStatus('setup', 'Loading the AI runtime…');
        const { createLocalAI } = await import('./lowlight-ai-runtime.mjs?v=local-ai-20261202');
        engine = await createLocalAI({ signal, forceCPU, onStatus: (text, percent) => setStatus('setup', text, percent) });
      }
      signal.throwIfAborted();
      if (prompt) {
        setStatus('reply', 'Writing a reply…');
        drawReply('Thinking…');
        const question = { role: 'user', content: prompt };
        let answer = '';
        for await (const chunk of engine.reply([SYSTEM, ...conversation, question], signal)) {
          signal.throwIfAborted();
          answer += chunk;
          drawReply(answer);
        }
        signal.throwIfAborted();
        answer = answer.trim();
        if (!answer) throw new Error('Lolite AI returned an empty reply. You can send the message again.');
        conversation.push(question, { role: 'assistant', content: answer });
        if (conversation.length > 12) conversation.splice(0, 2);
      }
      setStatus('ready', engine.cpu ? 'Ready · CPU mode' : 'Ready · On this device');
    } catch (error) {
      if (prompt) draft = prompt;
      if (signal.aborted) {
        setStatus(engine ? 'ready' : 'idle', 'Stopped. You can start again whenever you’re ready.');
      } else {
        if (engine && error?.name !== 'AIContextError') {
          forceCPU = true;
          const failed = engine;
          engine = null;
          await failed.close();
        }
        setStatus('error', error?.message || 'Lolite AI hit a problem. Try again.');
      }
    } finally {
      const restoreFocus = document.activeElement?.id === 'lowlightStop';
      job = null;
      sync();
      drawChat();
      const input = byId('lowlightInput');
      if (input) {
        input.value = draft;
        if (restoreFocus) input.focus({ preventScroll: true });
      }
    }
  }

  function ask() {
    const prompt = byId('lowlightInput')?.value.trim().slice(0, LIMIT);
    if (prompt) return run(prompt);
  }

  window.lowlightAsk = ask;
  const previousPage = window.page;
  window.page = id => id === APP ? page() : previousPage(id);
  document.addEventListener('click', event => {
    if (event.target.id === 'lowlightLoad') void run();
    if (event.target.id === 'lowlightStop') job?.controller.abort();
  });
  document.addEventListener('input', event => {
    if (event.target.id === 'lowlightInput') draft = event.target.value;
  });
  document.addEventListener('submit', event => {
    if (event.target.id !== 'lowlightForm') return;
    event.preventDefault();
    void ask();
  });
  document.addEventListener('keydown', event => {
    if (event.target.id !== 'lowlightInput' || event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    void ask();
  });
})();
