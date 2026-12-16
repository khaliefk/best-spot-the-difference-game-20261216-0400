# Peekaboo Prism — Spot the Sneaky Swap

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/khaliefk/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/khaliefk/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A bright spot-the-difference game about dioramas that rearrange themselves.
Two near-identical pictures sit side by side; **8 sneaky swaps** hide in the
right one — a crab that blushed blue, a sun that put on shades, a chicken
that wandered off. Find them all before the clock runs out.

![Cover](screenshots/1-cover.jpg)

## The twist: Prism Peek

Hold **SPACE** (or the Prism button) and the swapped picture ghosts over the
original at half opacity. Where the two disagree, the image shimmers — a
limited-charge peek that turns "stare harder" into a decision: spend a peek
now, or save it for the last stubborn swap? Charges are scarce (3 in Story,
2 in Blitz), each peek lasts 2.4 seconds, and chained finds build a combo
multiplier up to ×5, so a well-timed peek can ignite a scoring run.

## Features

- **6 hand-drawn scenes**, each a saturated flat-vector diorama with 8 fair,
  visible swaps (colour, count, presence — never one pixel): Coral Cove,
  Candy Market, Rocket Picnic, Farm Fiesta, Aquarium Arcade, Snowy Village.
- **3 modes** — 📖 Story (3:00, unlock scenes in order, earn ★★★),
  ⚡ Blitz (90 seconds, double points, combo chains), 🍵 Zen (no clock, no
  penalties).
- **Juicy finds**: ring + check-badge markers mirrored on both panels,
  floating score, marimba notes that climb the scale with your combo.
- **Hint** with a 15-second cooldown and −150 penalty; wrong taps cost
  −100 and −5 seconds with a shake and a red ✗.
- **Win / lose screens**: stars, time bonus, and on a loss the missed swaps
  are revealed with amber rings.
- **Keyboard twin cursor**: arrows/WASD move a ring mirrored on both
  panels, Enter taps, H hints, Space peeks, Esc returns to scenes.
- Stars, best scores and unlocks persist in `localStorage`. All sound is
  synthesized with WebAudio — no audio files, no network, no build step.

## How to play

Serve the `game/` folder with any static server and open it in desktop
Chrome, e.g. `npx serve game` or `python3 -m http.server -d game`.
Click a difference on either picture. The big counter up top always shows
**FOUND x/8** and how many are **LEFT**.

## Layout

- `game/index.html`, `game/style.css` — the arcade frame and HUD.
- `game/src/scenes.js` — the six dioramas and their swaps.
- `game/src/painters.js` — chunky shape helpers (sun, crab, rocket, cow…).
- `game/src/main.js` — modes, timer, combo, hint, Prism Peek, cursor.
- `game/src/sound.js` — synthesized WebAudio effects.
- `game/src/store.js` — stars/unlocks in localStorage.
- `main.ts` — hands `game/` + `screenshots/` in with a dossier.

## License

MIT — see [LICENSE](LICENSE).
