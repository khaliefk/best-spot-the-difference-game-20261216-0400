// main.js — Peekaboo Prism game flow: modes, timer, combo chain, hint,
// the Prism Peek ghost overlay, twin keyboard cursor, win/lose reveal.
// Scenes live in scenes.js, shapes in painters.js, noise in sound.js,
// stars/unlocks in store.js. This file only runs the hunt.
import { SCENES, ALL_DIFFS, NO_DIFFS } from './scenes.js';
import { sfx } from './sound.js';
import { loadProgress, saveResult, starsFor } from './store.js';

const $ = id => document.getElementById(id);
const MODES = {
  story: { label: 'STORY', seconds: 180, prism: 3, penalty: 5 },
  blitz: { label: 'BLITZ ⚡', seconds: 90, prism: 2, penalty: 5 },
  zen: { label: 'ZEN 🍵', seconds: Infinity, prism: Infinity, penalty: 0 },
};
const state = {
  mode: 'story', sceneIndex: 0, found: new Set(), score: 0, combo: 1,
  lastFindAt: 0, mistakes: 0, hintsUsed: 0, timeLeft: 180, playing: false,
  prismLeft: 3, prismOn: false, hintReadyAt: 0, cursor: { x: 300, y: 300, show: false },
  progress: loadProgress(), lastTickSecond: -1,
};
const scene = () => SCENES[state.sceneIndex];

function drawPanels() {
  const s = scene();
  s.draw($('panelL').getContext('2d'), NO_DIFFS);
  s.draw($('panelR').getContext('2d'), ALL_DIFFS);
  s.draw($('prismCanvas').getContext('2d'), ALL_DIFFS);
}
function pct(v) { return (v / 600 * 100) + '%'; }
function markerEl(d, cls) {
  const el = document.createElement('div');
  el.className = 'marker' + (cls ? ' ' + cls : '');
  const size = d.r * 2 / 600 * 100;
  el.style.cssText = `left:${pct(d.x)};top:${pct(d.y)};width:${size}%;aspect-ratio:1`;
  el.innerHTML = `<span class="tick">${cls === 'reveal' ? '!' : '✓'}</span>`;
  return el;
}
function renderMarkers(reveal = false) {
  for (const layer of [$('layerL'), $('layerR')]) {
    layer.querySelectorAll('.marker').forEach(m => m.remove());
    scene().diffs.forEach((d, i) => {
      if (state.found.has(i)) layer.appendChild(markerEl(d));
      else if (reveal) layer.appendChild(markerEl(d, 'reveal'));
    });
  }
  $('pips').innerHTML = scene().diffs.map((_, i) =>
    `<span class="pip${state.found.has(i) ? ' on' : ''}">✓</span>`).join('');
}
function fmtTime(s) {
  if (!isFinite(s)) return '∞';
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function renderHud() {
  const total = scene().diffs.length;
  $('foundN').textContent = `${state.found.size}/${total}`;
  $('leftN').textContent = total - state.found.size;
  $('timer').textContent = fmtTime(state.timeLeft);
  $('score').textContent = state.score.toLocaleString('en-US');
  $('combo').textContent = '×' + state.combo;
  $('comboBox').classList.toggle('hot', state.combo >= 3);
  $('timerBox').classList.toggle('danger', isFinite(state.timeLeft) && state.timeLeft <= 30);
  $('sceneName').textContent = scene().name;
  $('modeName').textContent = MODES[state.mode].label;
  $('prismState').textContent = isFinite(state.prismLeft) ? '×' + state.prismLeft : '∞';
  $('btnPrism').disabled = state.prismLeft <= 0;
  const cd = Math.ceil((state.hintReadyAt - performance.now()) / 1000);
  $('hintState').textContent = cd > 0 ? `wait ${cd}s` : '−150';
  $('btnHint').disabled = cd > 0;
}
function say(text) { $('msg').textContent = text; }
function floatScore(layer, x, y, text, color) {
  const el = document.createElement('div');
  el.className = 'float-score'; el.textContent = text;
  el.style.cssText = `left:${pct(x)};top:${pct(y)};color:${color}`;
  layer.appendChild(el); setTimeout(() => el.remove(), 1050);
}

export function startScene(index, mode = state.mode) {
  state.sceneIndex = index; state.mode = mode;
  state.found = new Set(); state.score = 0; state.combo = 1; state.mistakes = 0;
  state.hintsUsed = 0; state.lastFindAt = 0; state.hintReadyAt = 0;
  state.timeLeft = MODES[mode].seconds; state.prismLeft = MODES[mode].prism;
  state.playing = true; setPrism(false, true); clearTimeout(endTimer);
  $('menu').hidden = true; $('endcard').hidden = true;
  drawPanels(); renderMarkers(); renderHud(); drawCursor();
  say(`${scene().name}: ${scene().sub}. Find all 8 swaps!`);
}
let endTimer = null;
function endScene(won) {
  state.playing = false; setPrism(false, true);
  const total = scene().diffs.length;
  let stars = 0;
  if (won) {
    const bonus = isFinite(state.timeLeft) ? Math.ceil(state.timeLeft) * 10 : 0;
    state.score += bonus;
    stars = starsFor(state.found.size, total, isFinite(state.timeLeft) ? state.timeLeft : 60, state.mistakes + state.hintsUsed);
    state.progress = saveResult(state.progress, scene().id, state.sceneIndex, stars, state.score);
    sfx.win();
    $('endTitle').textContent = '🎉 Scene Clear!';
    $('endText').innerHTML = `All <b>8/8</b> swaps found in <b>${scene().name}</b>!<br>` +
      `Score <b>${state.score.toLocaleString('en-US')}</b> (time bonus +${bonus}) · mistakes ${state.mistakes} · hints ${state.hintsUsed}`;
  } else {
    sfx.lose(); renderMarkers(true);
    $('endTitle').textContent = '⏰ Time Up!';
    $('endText').innerHTML = `You found <b>${state.found.size}/8</b> in <b>${scene().name}</b>. ` +
      `The amber rings reveal the ${total - state.found.size} swaps that got away.`;
  }
  $('endStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('btnNext').style.display = won && state.sceneIndex < SCENES.length - 1 ? '' : 'none';
  renderHud();
  endTimer = setTimeout(() => { $('endcard').hidden = false; }, won ? 650 : 1100);
}
export function tapAt(x, y, side = 'L') {
  if (!state.playing) return 'idle';
  const diffs = scene().diffs;
  let best = -1, bestDist = 1e9;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < d.r + 14 && dist < bestDist) { best = i; bestDist = dist; }
  });
  const layer = side === 'L' ? $('layerL') : $('layerR');
  if (best >= 0 && !state.found.has(best)) {
    const now = performance.now();
    state.combo = now - state.lastFindAt < 8000 ? Math.min(state.combo + 1, 5) : 1;
    if (state.found.size === 0) state.combo = 1;
    state.lastFindAt = now;
    state.found.add(best);
    const gain = 200 * state.combo * (state.mode === 'blitz' ? 2 : 1);
    state.score += gain;
    sfx.find(state.combo);
    renderMarkers(); renderHud();
    floatScore(layer, diffs[best].x, diffs[best].y - 30, `+${gain}`, '#16a34a');
    const left = diffs.length - state.found.size;
    say(`✓ ${diffs[best].label}! ${left ? left + ' to go' : ''}${state.combo > 1 ? ` · combo ×${state.combo} 🔥` : ''}`);
    if (left === 0) endScene(true);
    return 'found';
  }
  if (best >= 0) { say('Already found that one — keep hunting!'); return 'again'; }
  state.mistakes += 1; state.combo = 1;
  if (state.mode !== 'zen') {
    state.score = Math.max(0, state.score - 100);
    state.timeLeft -= MODES[state.mode].penalty;
  }
  sfx.wrong();
  const wrap = side === 'L' ? $('wrapL') : $('wrapR');
  wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
  const xEl = document.createElement('div');
  xEl.className = 'wrong-x'; xEl.textContent = '✗';
  xEl.style.cssText = `left:${pct(x)};top:${pct(y)}`;
  layer.appendChild(xEl); setTimeout(() => xEl.remove(), 700);
  floatScore(layer, x, y - 26, state.mode === 'zen' ? 'nope' : '−100 · −5s', '#e11d48');
  say(state.mode === 'zen' ? 'Not a swap — no penalty in Zen 🍵' : '✗ Not a swap! −100 points, −5 seconds.');
  renderHud();
  if (state.timeLeft <= 0) endScene(false);
  return 'wrong';
}
function useHint() {
  if (!state.playing || performance.now() < state.hintReadyAt) return;
  const left = scene().diffs.map((d, i) => i).filter(i => !state.found.has(i));
  if (!left.length) return;
  const i = left[Math.floor(Math.random() * left.length)], d = scene().diffs[i];
  state.hintsUsed += 1;
  if (state.mode !== 'zen') state.score = Math.max(0, state.score - 150);
  state.hintReadyAt = performance.now() + 15000;
  sfx.hint();
  for (const layer of [$('layerL'), $('layerR')]) {
    const ring = document.createElement('div');
    ring.className = 'hint-ring';
    const size = (d.r + 34) * 2 / 600 * 100;
    ring.style.cssText = `left:${pct(d.x)};top:${pct(d.y)};width:${size}%;aspect-ratio:1`;
    layer.appendChild(ring); setTimeout(() => ring.remove(), 1800);
  }
  say('💡 A swap hides inside the dashed ring…');
  renderHud();
}
let prismTimer = null;
function setPrism(on, silent = false) {
  if (on && (!state.playing || state.prismLeft <= 0)) return;
  if (on === state.prismOn) return;
  state.prismOn = on;
  $('prismCanvas').hidden = !on; $('prismTag').hidden = !on;
  $('btnPrism').classList.toggle('active', on);
  if (!silent) sfx.prism(on);
  clearTimeout(prismTimer);
  if (on) {
    if (isFinite(state.prismLeft)) state.prismLeft -= 1;
    say('◆ Prism Peek! Where the ghost disagrees, a swap is hiding.');
    prismTimer = setTimeout(() => setPrism(false), 2400);
  }
  renderHud();
}
function drawCursor() {
  for (const layer of [$('layerL'), $('layerR')]) {
    layer.querySelectorAll('.cursor-ring').forEach(e => e.remove());
    if (!state.cursor.show) continue;
    const el = document.createElement('div');
    el.className = 'cursor-ring';
    el.style.cssText = `left:${pct(state.cursor.x)};top:${pct(state.cursor.y)}`;
    layer.appendChild(el);
  }
}
function buildMenu() {
  const grid = $('sceneGrid'); grid.innerHTML = '';
  SCENES.forEach((s, i) => {
    const locked = state.mode === 'story' && i >= state.progress.unlocked;
    const card = document.createElement('button');
    card.className = 'scene-card' + (locked ? ' locked' : '');
    const stars = state.progress.stars[s.id] || 0;
    card.innerHTML = `<canvas width="600" height="600"></canvas><b>${locked ? '🔒 ' : ''}${s.name}</b>` +
      `<small>${locked ? 'Clear the scene before to unlock' : s.sub}</small>` +
      `<span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>`;
    s.draw(card.querySelector('canvas').getContext('2d'), NO_DIFFS);
    card.addEventListener('click', () => { if (!locked) { sfx.click(); startScene(i); } });
    grid.appendChild(card);
  });
}
function showMenu() {
  state.playing = false; setPrism(false, true);
  $('endcard').hidden = true; $('menu').hidden = false;
  buildMenu(); renderHud();
}

// ---- wiring ----
for (const [wrapId, side] of [['wrapL', 'L'], ['wrapR', 'R']]) {
  $(wrapId).addEventListener('pointerdown', e => {
    const r = e.currentTarget.getBoundingClientRect();
    tapAt((e.clientX - r.left) / r.width * 600, (e.clientY - r.top) / r.height * 600, side);
  });
}
$('btnHint').addEventListener('click', useHint);
$('btnMenu').addEventListener('click', showMenu);
$('btnScenes').addEventListener('click', showMenu);
$('btnRetry').addEventListener('click', () => startScene(state.sceneIndex));
$('btnNext').addEventListener('click', () => startScene(state.sceneIndex + 1));
$('btnSound').addEventListener('click', e => { e.currentTarget.textContent = sfx.toggleMute() ? '🔇' : '🔊'; });
const prismBtn = $('btnPrism');
prismBtn.addEventListener('pointerdown', e => { e.preventDefault(); setPrism(true); });
addEventListener('pointerup', () => { if (state.prismOn) setPrism(false); });
$('modes').addEventListener('click', e => {
  const btn = e.target.closest('[data-mode]'); if (!btn) return;
  state.mode = btn.dataset.mode;
  document.querySelectorAll('.mode').forEach(m => m.classList.toggle('sel', m === btn));
  sfx.click(); buildMenu(); renderHud();
});
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  const step = e.shiftKey ? 42 : 20;
  const moves = { arrowleft: [-step, 0], a: [-step, 0], arrowright: [step, 0], d: [step, 0], arrowup: [0, -step], w: [0, -step], arrowdown: [0, step], s: [0, step] };
  if (moves[k]) {
    e.preventDefault();
    state.cursor.show = true;
    state.cursor.x = Math.min(592, Math.max(8, state.cursor.x + moves[k][0]));
    state.cursor.y = Math.min(592, Math.max(8, state.cursor.y + moves[k][1]));
    drawCursor();
  } else if (k === 'enter' && state.cursor.show) tapAt(state.cursor.x, state.cursor.y, 'L');
  else if (k === 'h') useHint();
  else if (k === ' ' && !e.repeat) { e.preventDefault(); setPrism(true); }
  else if (k === 'escape') showMenu();
});
addEventListener('keyup', e => { if (e.key === ' ') setPrism(false); });
setInterval(() => {
  if (!state.playing) return;
  if (isFinite(state.timeLeft)) {
    state.timeLeft -= 0.1;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole !== state.lastTickSecond && whole > 0) { state.lastTickSecond = whole; sfx.tick(); }
    if (state.timeLeft <= 0) { state.timeLeft = 0; renderHud(); endScene(false); return; }
  }
  renderHud();
}, 100);

// ---- boot + screenshot states (?shot=cover|menu|blitz|win) ----
drawPanels(); renderMarkers(); renderHud(); buildMenu();
const shot = new URLSearchParams(location.search).get('shot');
function stageShot(index, mode, foundIdx, score, combo, timeLeft, msg) {
  startScene(index, mode);
  foundIdx.forEach(i => state.found.add(i));
  state.score = score; state.combo = combo; state.timeLeft = timeLeft;
  state.playing = false; // freeze the clock for a clean render
  renderMarkers(); renderHud(); say(msg);
}
if (shot === 'cover') stageShot(0, 'story', [0, 1, 2, 3], 1450, 3, 134, '✓ The crab blushed blue! 4 to go · combo ×3 🔥');
else if (shot === 'blitz') {
  stageShot(2, 'blitz', [0, 1, 6], 2400, 4, 23, '⚡ BLITZ! Chain finds before the clock dies!');
  state.prismLeft = 2; state.playing = true; setPrism(true, true); state.playing = false;
  clearTimeout(prismTimer); renderHud();
} else if (shot === 'win') {
  stageShot(4, 'story', [0, 1, 2, 3, 4, 5, 6, 7], 3210, 5, 72, '🎉 All 8 swaps found!');
  $('endTitle').textContent = '🎉 Scene Clear!';
  $('endStars').textContent = '★★★';
  $('endText').innerHTML = 'All <b>8/8</b> swaps found in <b>Aquarium Arcade</b>!<br>Score <b>3,210</b> (time bonus +720) · mistakes 0 · hints 0';
  $('endcard').hidden = false;
} else if (shot === 'menu') { /* menu is already up */ }
window.__game = { state, startScene, tapAt, useHint, setPrism, SCENES };
