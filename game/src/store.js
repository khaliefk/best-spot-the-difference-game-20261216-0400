// store.js — stars, unlocks and best scores in localStorage.
// Story mode unlocks scenes in order; Blitz and Zen are always open.
const KEY = 'peekaboo-prism-v1';
const blank = () => ({ stars: {}, best: {}, unlocked: 1, plays: 0 });
export function loadProgress() {
  try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { return blank(); }
}
export function saveResult(progress, sceneId, sceneIndex, stars, score) {
  progress.stars[sceneId] = Math.max(progress.stars[sceneId] || 0, stars);
  progress.best[sceneId] = Math.max(progress.best[sceneId] || 0, score);
  progress.unlocked = Math.max(progress.unlocked, Math.min(sceneIndex + 2, 6));
  progress.plays += 1;
  try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* private mode */ }
  return progress;
}
export function starsFor(found, total, secondsLeft, mistakes) {
  if (found < total) return 0;
  if (mistakes === 0 && secondsLeft > 45) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}
