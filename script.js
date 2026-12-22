const keyCodes = { a: 65, s: 83, d: 68, f: 70, g: 71, h: 72, j: 74, k: 75, l: 76 };
const pads = document.querySelectorAll('.key');
const flashTimers = new WeakMap();

function playSound(code) {
    const audio = document.querySelector(`audio[data-key="${code}"]`);
    const pad = document.querySelector(`.key[data-key="${code}"]`);
    if (!audio || !pad) return;

    audio.currentTime = 0;
    audio.play().catch(() => {});
    clearTimeout(flashTimers.get(pad));
    pad.classList.add('playing');
    flashTimers.set(pad, setTimeout(() => pad.classList.remove('playing'), 120));
}

pads.forEach(pad => {
    pad.addEventListener('click', () => playSound(pad.dataset.key));
});
window.addEventListener('keydown', event => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    const physicalKey = /^Key[A-Z]$/.test(event.code) ? event.code.slice(3).toLowerCase() : null;
    const code = keyCodes[physicalKey || event.key.toLowerCase()];
    if (code) playSound(code);
});
