const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
test('keyboard and pad taps each replay once and clear the flash', () => {
  const handlers = {}, padHandlers = {};
  let active = false, hits = 0, reset;
  const pad = {
    dataset: { key: '65' },
    addEventListener: (type, fn) => { padHandlers[type] = fn; },
    classList: { add() { active = true; }, remove() { active = false; } }
  };
  const audio = { currentTime: 3, play() {
    assert.equal(this.currentTime, 0);
    hits++;
    return Promise.resolve();
  }};
  const document = {
    querySelectorAll: () => [pad],
    querySelector: selector => selector.includes('"65"') ? selector.startsWith('audio') ? audio : pad : null
  };
  vm.runInNewContext(read('script.js'), {
    document, window: { addEventListener: (type, fn) => { handlers[type] = fn; } },
    clearTimeout() {}, setTimeout: fn => { reset = fn; }
  });
  padHandlers.click();
  handlers.keydown({ key: 'A' });
  handlers.keydown({ key: 'a', repeat: true });
  handlers.keydown({ key: 'ф', code: 'KeyA' });
  assert.equal(hits, 3);
  assert.equal(active, true);
  reset();
  assert.equal(active, false);
});
