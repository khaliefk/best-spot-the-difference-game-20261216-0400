// sound.js — every noise is synthesized with WebAudio; no audio files.
// A tiny marimba-ish voice: sine + harmonic, fast decay, pitch by combo.
let ctx = null, muted = false;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, gain = 0.16, type = 'sine') {
  if (muted) return;
  const a = ac(), t = a.currentTime + at;
  const o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  o2.type = 'sine'; o2.frequency.value = freq * 2;
  const g2 = a.createGain(); g2.gain.value = 0.35;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(a.destination);
  o.start(t); o2.start(t); o.stop(t + dur + 0.02); o2.stop(t + dur + 0.02);
}
const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
export const sfx = {
  find(combo = 1) { const n = SCALE[Math.min(combo - 1, 7)]; tone(n, 0, 0.34, 0.2); tone(n * 1.5, 0.07, 0.3, 0.13); },
  wrong() { tone(196, 0, 0.22, 0.16, 'triangle'); tone(147, 0.09, 0.3, 0.16, 'triangle'); },
  hint() { tone(1567.98, 0, 0.25, 0.1); tone(2093, 0.1, 0.3, 0.1); },
  prism(on) { tone(on ? 880 : 659.25, 0, 0.18, 0.08, 'triangle'); },
  tick() { tone(1174.66, 0, 0.08, 0.06, 'square'); },
  win() { SCALE.forEach((n, i) => tone(n, i * 0.11, 0.45, 0.17)); tone(1567.98, 0.92, 0.7, 0.18); },
  lose() { [392, 349.23, 311.13, 261.63].forEach((n, i) => tone(n, i * 0.2, 0.42, 0.15, 'triangle')); },
  click() { tone(739.99, 0, 0.1, 0.07, 'triangle'); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
};
