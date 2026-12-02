const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('./chat/node_modules/jsdom');

const source = fs.readFileSync('core/lowlight-ai.js', 'utf8');

function workspace(t, createLocalAI) {
  const dom = new JSDOM('<main id="windows"></main>', { runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  const element = id => window.document.getElementById(id);
  window.page = id => id;
  window.loadTestAI = () => Promise.resolve({ createLocalAI });
  window.eval(source.replace("import('./lowlight-ai-runtime.mjs?v=local-ai-20261202')", 'window.loadTestAI()'));
  const open = () => { element('windows').innerHTML = window.page('lowlight-ai'); };
  open();
  return { window, element, open };
}

test('A failed setup preserves the draft and a successful retry starts one reply', async t => {
  const requests = [];
  let starts = 0;
  const { window, element, open } = workspace(t, async ({ onStatus }) => {
    onStatus('Downloading the model…', 42);
    assert.equal(element('lowlightProgress').value, 42);
    if (++starts === 1) throw new Error('Connection dropped. Try again.');
    return {
      cpu: true,
      async *reply(messages) {
        requests.push(messages.map(message => message.content));
        yield 'A local ';
        yield '<reply>';
      }
    };
  });
  assert.equal(starts, 0);
  const input = element('lowlightInput');
  input.value = '<question>';
  await window.lowlightAsk();
  assert.equal(input.value, '<question>');
  assert.match(element('lowlightStatus').textContent, /Connection dropped/);
  assert.equal(element('lowlightChat').querySelectorAll('.ai-user').length, 0);

  const answer = window.lowlightAsk();
  input.value = 'Duplicate submit';
  await window.lowlightAsk();
  await answer;
  assert.equal(starts, 2);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].at(-1), '<question>');
  assert.equal(element('lowlightSend').disabled, false);
  assert.match(element('lowlightStatus').textContent, /Ready/);
  assert.equal(element('lowlightChat').querySelector('.ai-bot').textContent, 'A local <reply>');
  assert.equal(element('lowlightChat').querySelector('reply'), null);

  open();
  element('lowlightInput').value = 'Follow-up';
  await window.lowlightAsk();
  assert.equal(starts, 2);
  assert.deepEqual(Array.from(requests[1].slice(1)), ['<question>', 'A local <reply>', 'Follow-up']);
});

test('Stopping setup restores the prompt and re-enables Send', async t => {
  let markStarted;
  const started = new Promise(resolve => { markStarted = resolve; });
  const { window, element } = workspace(t, ({ signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason), { once: true });
    markStarted();
  }));
  element('lowlightInput').value = 'Keep this text';
  const pending = window.lowlightAsk();
  await started;
  assert.equal(element('lowlightSend').disabled, true);
  element('lowlightStop').click();
  await pending;
  assert.equal(element('lowlightInput').value, 'Keep this text');
  assert.equal(element('lowlightSend').disabled, false);
  assert.equal(element('lowlightStop').hidden, true);
  assert.match(element('lowlightStatus').textContent, /Stopped/);
});
