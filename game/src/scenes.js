// scenes.js — the six hand-drawn dioramas and their sneaky swaps.
// draw(c, alt): alt is the set of difference indexes that are "swapped" on
// this panel. The left panel always draws with an empty set; the right panel
// draws with every difference active, so the pair is near-identical by
// construction and every swap is a fair, visible change of colour, count or
// presence — never a single pixel.
import * as P from './painters.js';

function sky(c, top, bottom, split = 600) {
  const g = c.createLinearGradient(0, 0, 0, split);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, 600, split);
}
function dots(c, seed, n, box, cols, rMin, rMax) {
  for (const [x, y, t] of P.scatter(seed, n, ...box))
    P.circle(c, x, y, rMin + t * (rMax - rMin), cols[Math.floor(t * 997) % cols.length]);
}

const coralCove = {
  id: 'cove', name: 'Coral Cove', sub: 'A beach where the tide swaps things',
  diffs: [
    { x: 96, y: 92, r: 52, label: 'The sun put on shades' },
    { x: 340, y: 250, r: 56, label: 'The sail changed colour' },
    { x: 132, y: 408, r: 70, label: 'The umbrella swapped stripes' },
    { x: 452, y: 492, r: 52, label: 'The crab blushed blue' },
    { x: 268, y: 528, r: 40, label: 'A starfish became a shell' },
    { x: 452, y: 356, r: 42, label: 'An extra coconut dropped in' },
    { x: 392, y: 92, r: 42, label: 'A third bird joined the flock' },
    { x: 540, y: 548, r: 44, label: 'The beach ball changed teams' },
  ],
  draw(c, alt) {
    const A = i => alt.has(i);
    sky(c, '#38bdf8', '#bae6fd', 330);
    P.sun(c, 96, 92, 44, !A(0));
    if (A(0)) { P.rect(c, 58, 76, 76, 24, '#1e293b', 12); P.line(c, 58, 84, 44, 78, '#1e293b', 6); P.line(c, 134, 84, 150, 78, '#1e293b', 6); }
    P.cloud(c, 300, 70, 0.9); P.cloud(c, 500, 130, 0.7); P.cloud(c, 190, 160, 0.55);
    P.bird(c, 356, 112, 1); P.bird(c, 428, 132, 0.8);
    if (A(6)) P.bird(c, 392, 88, 0.9, '#0f766e');
    // sea
    const g = c.createLinearGradient(0, 300, 0, 430); g.addColorStop(0, '#22d3ee'); g.addColorStop(1, '#0284c7');
    c.fillStyle = g; c.fillRect(0, 300, 600, 130);
    for (const [x, y] of P.scatter(7, 26, 10, 312, 590, 420)) P.arcBand(c, x, y, 16, Math.PI * 1.1, Math.PI * 1.9, 'rgba(255,255,255,.75)', 4);
    P.boat(c, 318, 300, 0.95, '#dc2626', A(1) ? '#a855f7' : '#facc15');
    P.ellipse(c, 512, 428, 120, 26, '#fde68a');
    P.palm(c, 486, 436, 1.05, -1);
    if (A(5)) P.circle(c, 452, 356, 15, '#92400e');
    // sand
    c.fillStyle = '#fde68a'; c.fillRect(0, 428, 600, 172);
    c.fillStyle = '#fcd34d'; c.beginPath(); c.ellipse(300, 428, 340, 30, 0, 0, Math.PI); c.fill();
    dots(c, 11, 40, [8, 452, 592, 592], ['#f59e0b', '#fff7ed', '#fbbf24'], 2.5, 5);
    P.umbrella(c, 124, 520, 0.92, A(2) ? '#22c55e' : '#ef4444', A(2) ? '#facc15' : '#ffffff');
    P.rect(c, 58, 522, 128, 34, '#f472b6', 8); P.rect(c, 58, 534, 128, 10, '#ffffff', 4);
    // sandcastle + bucket
    P.rect(c, 330, 500, 92, 62, '#f59e0b', 8); P.rect(c, 322, 468, 34, 44, '#f59e0b', 6); P.rect(c, 396, 468, 34, 44, '#f59e0b', 6);
    P.tri(c, 322, 468, 356, 468, 339, 440, '#d97706'); P.tri(c, 396, 468, 430, 468, 413, 440, '#d97706');
    P.line(c, 376, 500, 376, 452, '#92400e', 5); P.tri(c, 376, 452, 408, 462, 376, 474, '#ef4444');
    P.rect(c, 360, 526, 32, 36, '#92400e', 12);
    P.crab(c, 452, 500, 0.85, A(3) ? '#3b82f6' : '#f43f5e');
    if (A(4)) { P.ellipse(c, 268, 532, 30, 20, '#fda4af'); for (let i = -2; i <= 2; i++) P.line(c, 268, 548, 268 + i * 13, 518, '#e11d48', 4); }
    else P.star(c, 268, 530, 30, '#fb923c', -Math.PI / 2 + 0.4);
    // beach ball
    P.circle(c, 540, 548, 34, '#ffffff');
    c.save(); c.beginPath(); c.arc(540, 548, 34, 0, Math.PI * 2); c.clip();
    P.rect(c, 506, 514, 24, 68, A(7) ? '#22c55e' : '#ef4444'); P.rect(c, 550, 514, 24, 68, '#3b82f6');
    P.rect(c, 506, 538, 68, 16, '#facc15'); c.restore(); P.ring(c, 540, 548, 34, '#cbd5e1', 3);
    P.flower(c, 36, 588, 0.8, '#f472b6'); P.flower(c, 578, 462, 0.7, '#a855f7');
  },
};

const candyMarket = {
  id: 'market', name: 'Candy Market', sub: 'Sugar stalls and one sneaky cat',
  diffs: [
    { x: 150, y: 248, r: 48, label: 'The sign changed its mind' },
    { x: 96, y: 400, r: 42, label: 'The gumdrops turned lime' },
    { x: 512, y: 128, r: 52, label: 'A balloon changed flavour' },
    { x: 465, y: 505, r: 48, label: 'The cat grew a patch' },
    { x: 450, y: 292, r: 62, label: 'The awning swapped colours' },
    { x: 300, y: 408, r: 48, label: 'The lollipop swirl flipped' },
    { x: 152, y: 502, r: 46, label: 'Apples became oranges' },
    { x: 300, y: 140, r: 42, label: 'A bunting flag changed colour' },
  ],
  draw(c, alt) {
    const A = i => alt.has(i);
    sky(c, '#fda4af', '#fef3c7', 470);
    P.sun(c, 540, 66, 34);
    P.cloud(c, 110, 64, 0.7); P.cloud(c, 330, 48, 0.55);
    P.bunting(c, 6, 108, 594, 92, A(7)
      ? ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#111827', '#f472b6', '#fb923c', '#a855f7', '#14b8a6']
      : ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6', '#f472b6', '#fb923c', '#a855f7', '#14b8a6']);
    c.fillStyle = '#fbbf24'; c.fillRect(0, 468, 600, 132);
    for (let i = 0; i < 8; i++) P.rect(c, i * 76 + 6, 500 + (i % 2) * 44, 62, 26, '#f59e0b', 8);
    P.stall(c, 46, 468, 208, '#ef4444', '#ffffff', A(0) ? 'YUM!' : 'CANDY');
    P.stall(c, 346, 468, 208, A(4) ? '#22c55e' : '#3b82f6', '#ffffff', 'SODA POP');
    P.jar(c, 96, 420, 1.05, A(1) ? '#84cc16' : '#ec4899');
    P.jar(c, 152, 420, 1.05, '#38bdf8'); P.jar(c, 208, 420, 1.05, '#facc15');
    P.jar(c, 396, 420, 1.05, '#a855f7'); P.jar(c, 452, 420, 1.05, '#fb923c'); P.jar(c, 508, 420, 1.05, '#22c55e');
    // giant lollipop between stalls
    P.line(c, 300, 468, 300, 452, '#ffffff', 12);
    for (let i = 5; i > 0; i--) P.circle(c, 300, 408, i * 9.5, i % 2 ? (A(5) ? '#3b82f6' : '#ef4444') : '#ffffff');
    P.balloon(c, 512, 128, 0.95, A(2) ? '#22c55e' : '#a855f7');
    P.balloon(c, 452, 168, 0.7, '#facc15'); P.balloon(c, 66, 168, 0.65, '#38bdf8');
    // fruit crate
    P.rect(c, 96, 500, 112, 52, '#b45309', 6);
    for (let i = 0; i < 4; i++) P.line(c, 96, 512 + i * 12, 208, 512 + i * 12, '#92400e', 4);
    for (const [x, y] of [[122, 496], [152, 488], [182, 496], [137, 508], [167, 508]])
      { P.circle(c, x, y, 17, A(6) ? '#fb923c' : '#ef4444'); P.ellipse(c, x + 6, y - 18, 9, 5, '#22c55e', -0.6); }
    P.cat(c, 438, 524, 0.95, '#fb923c', A(3) ? '#7c2d12' : null);
    P.flower(c, 262, 580, 0.9, '#ec4899'); P.flower(c, 330, 586, 0.8, '#3b82f6'); P.flower(c, 556, 580, 0.85, '#a855f7');
    dots(c, 23, 30, [10, 478, 590, 594], ['#ffffff', '#f472b6', '#38bdf8'], 3, 6);
  },
};

const rocketPicnic = {
  id: 'rocket', name: 'Rocket Picnic', sub: 'Lunch on the moon, swaps in orbit',
  diffs: [
    { x: 128, y: 132, r: 64, label: 'The planet ring turned gold' },
    { x: 452, y: 262, r: 66, label: 'The rocket changed trim' },
    { x: 308, y: 92, r: 40, label: 'A big star blinked out' },
    { x: 190, y: 433, r: 46, label: 'The flag changed colour' },
    { x: 530, y: 455, r: 56, label: 'The telescope swung round' },
    { x: 330, y: 520, r: 46, label: 'A crater appeared' },
    { x: 262, y: 226, r: 44, label: 'The alien antenna lit up' },
    { x: 84, y: 300, r: 46, label: 'Earth swapped its seas' },
  ],
  draw(c, alt) {
    const A = i => alt.has(i);
    sky(c, '#312e81', '#7c3aed', 600);
    sky(c, '#4c1d95', '#db2777', 470);
    for (const [x, y, t] of P.scatter(31, 70, 8, 8, 592, 440)) P.star(c, x, y, 3 + t * 6, t > 0.8 ? '#fde047' : '#ffffff');
    if (!A(2)) P.star(c, 308, 92, 26, '#fde047');
    P.planet(c, 128, 132, 56, '#f472b6', '#ec4899', A(0) ? '#facc15' : '#67e8f9');
    P.planet(c, 84, 300, 38, A(7) ? '#a855f7' : '#38bdf8', A(7) ? '#22c55e' : '#22c55e', null);
    P.cloud(c, 70, 292, 0.4, 'rgba(255,255,255,.85)'); P.cloud(c, 100, 316, 0.32, 'rgba(255,255,255,.8)');
    P.rocket(c, 452, 262, 1.05, '#f8fafc', A(1) ? '#06b6d4' : '#ef4444');
    // little alien waving
    P.ellipse(c, 262, 336, 34, 42, '#4ade80');
    P.circle(c, 262, 282, 30, '#4ade80');
    P.ellipse(c, 250, 280, 8, 12, '#14532d', -0.4); P.ellipse(c, 274, 280, 8, 12, '#14532d', 0.4);
    P.arcBand(c, 262, 292, 12, 0.3, Math.PI - 0.3, '#14532d', 4);
    P.line(c, 262, 254, 262, 226, '#4ade80', 6);
    P.circle(c, 262, 218, 11, A(6) ? '#facc15' : '#f472b6');
    P.line(c, 232, 330, 196, 300, '#4ade80', 11); P.line(c, 292, 330, 322, 356, '#4ade80', 11);
    P.rect(c, 240, 368, 44, 30, '#facc15', 8);
    // moon ground
    c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(300, 640, 420, 190, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#cbd5e1'; c.beginPath(); c.ellipse(300, 652, 420, 190, 0, Math.PI, 0); c.fill();
    for (const [x, y, r] of [[90, 540, 26], [470, 560, 20], [210, 576, 15], [560, 516, 14]])
      { P.ellipse(c, x, y, r, r * 0.42, '#94a3b8'); P.ellipse(c, x, y - 3, r * 0.8, r * 0.32, '#cbd5e1'); }
    if (A(5)) { P.ellipse(c, 330, 524, 34, 15, '#94a3b8'); P.ellipse(c, 330, 520, 27, 11, '#cbd5e1'); }
    // flag + picnic blanket
    P.line(c, 168, 512, 168, 414, '#64748b', 7);
    P.tri(c, 168, 414, 228, 432, 168, 452, A(3) ? '#22c55e' : '#ef4444');
    P.star(c, 188, 433, 10, '#ffffff');
    c.save(); c.translate(330, 548); c.rotate(-0.06);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++)
      P.rect(c, -84 + i * 34, -24 + j * 18, 34, 18, (i + j) % 2 ? '#ef4444' : '#ffffff', 2);
    c.restore();
    P.circle(c, 292, 540, 17, '#facc15'); P.rect(c, 336, 522, 26, 30, '#38bdf8', 5); P.circle(c, 372, 544, 13, '#f472b6');
    // telescope
    const dir = A(4) ? -1 : 1;
    c.save(); c.translate(512, 486); c.rotate(dir * -0.62);
    P.rect(c, -16, -74, 32, 96, '#f59e0b', 10); P.rect(c, -20, -88, 40, 20, '#dc2626', 7);
    P.circle(c, 0, -80, 11, '#bae6fd'); c.restore();
    P.line(c, 512, 500, 482, 556, '#475569', 8); P.line(c, 512, 500, 544, 556, '#475569', 8); P.line(c, 512, 500, 512, 558, '#475569', 8);
    P.flower(c, 60, 580, 0.7, '#f472b6'); P.flower(c, 556, 586, 0.65, '#67e8f9');
  },
};

const farmFiesta = {
  id: 'farm', name: 'Farm Fiesta', sub: 'Bunting over the barn, swaps in the yard',
  diffs: [
    { x: 150, y: 470, r: 62, label: 'The cow changed its spots' },
    { x: 425, y: 321, r: 52, label: 'The barn window lit up' },
    { x: 540, y: 430, r: 46, label: 'A sunflower lost its smile' },
    { x: 322, y: 534, r: 48, label: 'The tractor wheel grew' },
    { x: 466, y: 556, r: 38, label: 'A chicken wandered off' },
    { x: 84, y: 362, r: 58, label: 'The silo stripes swapped' },
    { x: 452, y: 110, r: 48, label: 'A cloud turned pink' },
    { x: 520, y: 548, r: 40, label: 'The hay bale changed colour' },
  ],
  draw(c, alt) {
    const A = i => alt.has(i);
    sky(c, '#7dd3fc', '#e0f2fe', 400);
    P.sun(c, 86, 84, 40);
    P.cloud(c, 260, 76, 0.8); P.cloud(c, 452, 110, 0.85, A(6) ? '#fbcfe8' : '#ffffff');
    P.bird(c, 356, 150, 0.9); P.bird(c, 150, 170, 0.7);
    c.fillStyle = '#4ade80'; c.beginPath(); c.ellipse(90, 470, 300, 130, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#22c55e'; c.fillRect(0, 420, 600, 180);
    dots(c, 41, 46, [8, 440, 592, 592], ['#16a34a', '#86efac', '#fde047', '#ffffff'], 3, 6);
    // silo
    P.rect(c, 52, 250, 64, 190, '#e2e8f0', 8);
    P.ellipse(c, 84, 252, 32, 26, '#94a3b8');
    for (let i = 0; i < 4; i++) P.rect(c, 52, 292 + i * 40, 64, 14, A(5) ? '#3b82f6' : '#ef4444', 3);
    // barn
    P.rect(c, 330, 300, 190, 150, '#dc2626', 6);
    P.tri(c, 316, 302, 534, 302, 425, 214, '#7c2d12');
    P.rect(c, 392, 356, 66, 94, '#991b1b', 5);
    P.line(c, 392, 356, 458, 450, '#ffffff', 7); P.line(c, 458, 356, 392, 450, '#ffffff', 7);
    P.rect(c, 404, 300, 42, 42, A(1) ? '#fde047' : '#bae6fd', 5);
    P.line(c, 425, 300, 425, 342, '#ffffff', 5); P.line(c, 404, 321, 446, 321, '#ffffff', 5);
    P.bunting(c, 330, 310, 520, 310, ['#facc15', '#22c55e', '#3b82f6', '#f472b6']);
    P.tree(c, 566, 452, 0.85, '#16a34a', '#ef4444');
    // fence
    for (let i = 0; i < 7; i++) P.rect(c, 16 + i * 44, 452, 12, 52, '#ffffff', 5);
    P.rect(c, 8, 466, 300, 10, '#ffffff', 5); P.rect(c, 8, 488, 300, 10, '#ffffff', 5);
    P.cow(c, 150, 478, 1.0, A(0) ? '#7c3aed' : '#1e293b');
    // tractor
    P.rect(c, 300, 486, 86, 40, '#16a34a', 10); P.rect(c, 336, 440, 52, 52, '#22c55e', 8);
    P.rect(c, 346, 450, 34, 30, '#bae6fd', 5);
    P.circle(c, 322, 534, A(3) ? 34 : 24, '#1e293b'); P.circle(c, 322, 534, A(3) ? 16 : 11, '#facc15');
    P.circle(c, 392, 540, 17, '#1e293b'); P.circle(c, 392, 540, 8, '#facc15');
    P.rect(c, 292, 448, 10, 42, '#475569', 4); P.circle(c, 297, 440, 9, 'rgba(255,255,255,.8)');
    // chickens
    const hen = (x, y) => {
      P.ellipse(c, x, y, 22, 17, '#ffffff'); P.circle(c, x + 20, y - 14, 11, '#ffffff');
      P.circle(c, x + 20, y - 27, 6, '#ef4444'); P.tri(c, x + 29, y - 16, x + 42, y - 11, x + 29, y - 7, '#f59e0b');
      P.circle(c, x + 23, y - 16, 2.6, '#1e293b');
      P.tri(c, x - 20, y - 6, x - 36, y - 24, x - 12, y - 20, '#e2e8f0');
      P.line(c, x - 4, y + 15, x - 4, y + 26, '#f59e0b', 4); P.line(c, x + 8, y + 15, x + 8, y + 26, '#f59e0b', 4);
    };
    hen(250, 556); if (!A(4)) hen(466, 556);
    // sunflowers + hay
    const sunflower = (x, y, smile) => {
      P.line(c, x, y, x, y - 74, '#15803d', 8);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; P.ellipse(c, x + Math.cos(a) * 27, y - 92 + Math.sin(a) * 27, 15, 9, '#facc15', a); }
      P.circle(c, x, y - 92, 24, '#92400e');
      if (smile) { P.circle(c, x - 8, y - 97, 3.4, '#fde68a'); P.circle(c, x + 8, y - 97, 3.4, '#fde68a'); P.arcBand(c, x, y - 90, 10, 0.3, Math.PI - 0.3, '#fde68a', 3.5); }
    };
    sunflower(540, 522, !A(2)); sunflower(52, 572, true);
    P.ellipse(c, 520, 552, 44, 30, A(7) ? '#f472b6' : '#facc15');
    P.arcBand(c, 520, 552, 26, 0, Math.PI * 2, A(7) ? '#ec4899' : '#d97706', 5);
    P.arcBand(c, 520, 552, 13, 0, Math.PI * 2, A(7) ? '#ec4899' : '#d97706', 5);
    P.flower(c, 210, 590, 0.75, '#f472b6'); P.flower(c, 430, 592, 0.7, '#ffffff');
  },
};

const aquariumArcade = {
  id: 'reef', name: 'Aquarium Arcade', sub: 'A reef that rearranges itself',
  diffs: [
    { x: 180, y: 220, r: 62, label: 'The big fish changed colour' },
    { x: 480, y: 162, r: 52, label: 'A jellyfish turned mint' },
    { x: 300, y: 502, r: 52, label: 'The treasure turned to coins' },
    { x: 96, y: 524, r: 52, label: 'The coral changed colour' },
    { x: 440, y: 360, r: 58, label: 'The turtle shell pattern flipped' },
    { x: 340, y: 120, r: 42, label: 'A bubble popped' },
    { x: 540, y: 502, r: 48, label: 'An anchor dropped in' },
    { x: 110, y: 360, r: 44, label: 'The clownfish lost a stripe' },
  ],
  draw(c, alt) {
    const A = i => alt.has(i);
    sky(c, '#0ea5e9', '#0369a1', 600);
    for (let i = 0; i < 5; i++) {
      c.fillStyle = 'rgba(255,255,255,.13)'; c.beginPath();
      c.moveTo(60 + i * 120, 0); c.lineTo(120 + i * 120, 0); c.lineTo(70 + i * 120, 600); c.lineTo(-30 + i * 120, 600);
      c.closePath(); c.fill();
    }
    c.fillStyle = '#fde68a'; c.beginPath(); c.ellipse(300, 660, 420, 130, 0, Math.PI, 0); c.fill();
    dots(c, 53, 34, [10, 540, 590, 596], ['#f59e0b', '#fff7ed', '#fda4af'], 3, 7);
    for (const [x, y, r] of [[70, 90, 13], [120, 150, 9], [530, 260, 11], [250, 70, 8], [420, 90, 10], [560, 80, 8], [200, 300, 8]])
      P.bubble(c, x, y, r);
    if (!A(5)) P.bubble(c, 340, 120, 24);
    // jellyfish
    const jelly = (x, y, col) => {
      c.fillStyle = col; c.beginPath(); c.arc(x, y, 36, Math.PI, 0); c.closePath(); c.fill();
      P.circle(c, x - 12, y - 14, 4, '#1e293b'); P.circle(c, x + 12, y - 14, 4, '#1e293b');
      P.arcBand(c, x, y - 6, 10, 0.3, Math.PI - 0.3, '#1e293b', 3.5);
      c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
      for (const dx of [-26, -9, 9, 26]) { c.beginPath(); c.moveTo(x + dx, y + 2); c.quadraticCurveTo(x + dx + 12, y + 34, x + dx - 6, y + 64); c.stroke(); }
    };
    jelly(480, 150, A(1) ? '#6ee7b7' : '#f9a8d4');
    jelly(120, 120, '#c4b5fd');
    P.fish(c, 180, 220, 1.35, A(0) ? '#a855f7' : '#fb923c', A(0) ? '#7c3aed' : '#ea580c');
    P.fish(c, 330, 300, 0.7, '#facc15', '#f59e0b', -1);
    P.fish(c, 520, 300, 0.6, '#38bdf8', '#0369a1', -1);
    // clownfish
    P.fish(c, 120, 360, 0.85, '#f97316', '#ea580c');
    P.rect(c, 138, 338, 13, 44, '#ffffff', 6);
    if (!A(7)) P.rect(c, 104, 342, 11, 36, '#ffffff', 5);
    // turtle
    P.ellipse(c, 440, 366, 62, 42, '#22c55e');
    P.ellipse(c, 440, 358, 50, 34, A(4) ? '#a16207' : '#15803d');
    for (const [dx, dy] of [[-26, -12], [0, -20], [26, -12], [-14, 8], [16, 8]])
      P.circle(c, 440 + dx, 358 + dy, 11, A(4) ? '#fde047' : '#86efac');
    P.circle(c, 512, 350, 20, '#4ade80');
    P.circle(c, 518, 344, 3.6, '#14532d'); P.arcBand(c, 516, 354, 8, 0.3, Math.PI - 0.3, '#14532d', 3);
    P.ellipse(c, 392, 398, 24, 12, '#4ade80', 0.6); P.ellipse(c, 486, 398, 24, 12, '#4ade80', -0.6);
    // seaweed + coral + chest
    for (const [x, col] of [[36, '#16a34a'], [196, '#22c55e'], [560, '#16a34a']]) {
      c.strokeStyle = col; c.lineWidth = 13; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, 580); c.quadraticCurveTo(x + 26, 500, x - 8, 420); c.stroke();
      c.beginPath(); c.moveTo(x + 24, 580); c.quadraticCurveTo(x - 4, 516, x + 30, 452); c.stroke();
    }
    P.coral(c, 96, 566, 1.0, A(3) ? '#38bdf8' : '#f43f5e');
    P.coral(c, 486, 574, 0.8, '#fb923c');
    P.star(c, 210, 560, 24, '#f472b6', 0.5);
    P.rect(c, 248, 500, 104, 58, '#92400e', 8);
    c.fillStyle = '#b45309'; c.beginPath(); c.arc(300, 502, 52, Math.PI, 0); c.closePath(); c.fill();
    P.rect(c, 248, 494, 104, 14, '#facc15', 5); P.rect(c, 288, 490, 24, 34, '#f59e0b', 6);
    P.circle(c, 300, 506, 6, '#7c2d12');
    if (A(2)) for (const [x, y] of [[262, 486], [300, 474], [338, 486], [282, 492], [320, 492]]) P.circle(c, x, y, 13, '#fde047');
    else for (const [x, y, col] of [[262, 486, '#ef4444'], [300, 472, '#38bdf8'], [338, 486, '#a855f7'], [282, 492, '#22c55e'], [320, 492, '#f472b6']])
      P.tri(c, x - 13, y, x + 13, y, x, y - 22, col);
    if (A(6)) {
      P.line(c, 540, 470, 540, 548, '#475569', 11); P.ring(c, 540, 458, 15, '#475569', 8);
      P.line(c, 508, 494, 572, 494, '#475569', 10);
      P.arcBand(c, 540, 516, 38, 0.15, Math.PI - 0.15, '#475569', 11);
      P.tri(c, 502, 516, 486, 492, 522, 500, '#475569'); P.tri(c, 578, 516, 594, 492, 558, 500, '#475569');
    }
  },
};

const snowyVillage = {
  id: 'snow', name: 'Snowy Village', sub: 'Cocoa, carols and quiet swaps',
  diffs: [
    { x: 452, y: 470, r: 58, label: 'The scarf changed colour' },
    { x: 150, y: 292, r: 58, label: 'A roof changed colour' },
    { x: 300, y: 548, r: 44, label: 'The gift ribbon swapped' },
    { x: 84, y: 218, r: 42, label: 'The pine grew a star' },
    { x: 540, y: 376, r: 46, label: 'The lamp went out' },
    { x: 180, y: 546, r: 48, label: 'The sled changed colour' },
    { x: 333, y: 379, r: 42, label: 'A window went dark' },
    { x: 442, y: 84, r: 44, label: 'The moon gained a friend' },
  ],
  draw(c, alt) {
    const A = i => alt.has(i);
    sky(c, '#1d4ed8', '#93c5fd', 600);
    sky(c, '#2563eb', '#bfdbfe', 430);
    for (const [x, y, t] of P.scatter(67, 90, 6, 6, 594, 560)) P.circle(c, x, y, 2 + t * 4, 'rgba(255,255,255,.9)');
    P.circle(c, 500, 110, 42, '#fef9c3'); P.circle(c, 484, 96, 8, '#fde68a'); P.circle(c, 516, 126, 6, '#fde68a');
    if (A(7)) P.star(c, 442, 84, 20, '#fde047');
    P.cloud(c, 140, 80, 0.75, 'rgba(255,255,255,.92)'); P.cloud(c, 330, 56, 0.55, 'rgba(255,255,255,.85)');
    c.fillStyle = '#ffffff'; c.fillRect(0, 430, 600, 170);
    c.fillStyle = '#e0f2fe'; c.beginPath(); c.ellipse(120, 436, 260, 42, 0, 0, Math.PI); c.fill();
    c.beginPath(); c.ellipse(500, 442, 260, 38, 0, 0, Math.PI); c.fill();
    P.house(c, 70, 452, 160, 130, '#fef3c7', A(1) ? '#22c55e' : '#dc2626', '#7c2d12');
    P.house(c, 300, 452, 150, 116, '#fce7f3', '#7c3aed', '#581c87');
    if (A(6)) P.rect(c, 316, 362, 34, 34, '#334155', 5);
    P.ellipse(c, 150, 322, 92, 16, '#ffffff'); P.ellipse(c, 375, 336, 84, 14, '#ffffff');
    P.pine(c, 84, 452, 1.15); P.pine(c, 268, 458, 0.8); P.pine(c, 566, 458, 0.95);
    if (A(3)) P.star(c, 84, 216, 22, '#fde047');
    for (const [x, y, col] of [[64, 392, '#ef4444'], [104, 368, '#facc15'], [80, 330, '#38bdf8'], [256, 404, '#f472b6'], [282, 380, '#facc15'], [552, 396, '#ef4444'], [580, 368, '#22c55e']])
      P.circle(c, x, y, 8, col);
    // lamp
    P.line(c, 540, 520, 540, 396, '#334155', 9);
    if (!A(4)) P.circle(c, 540, 376, 34, 'rgba(253,224,71,.45)');
    P.circle(c, 540, 376, 19, A(4) ? '#94a3b8' : '#fde047'); P.ring(c, 540, 376, 19, '#334155', 5);
    P.tri(c, 516, 362, 564, 362, 540, 338, '#334155');
    P.snowman(c, 452, 548, 0.92, A(0) ? '#22c55e' : '#ef4444');
    // sled + gifts
    P.rect(c, 118, 530, 124, 18, A(5) ? '#3b82f6' : '#dc2626', 9);
    P.arcBand(c, 238, 548, 20, -Math.PI / 2, Math.PI * 0.4, A(5) ? '#2563eb' : '#991b1b', 9);
    P.line(c, 132, 548, 132, 566, '#92400e', 8); P.line(c, 214, 548, 214, 566, '#92400e', 8);
    P.rect(c, 108, 566, 150, 10, '#b45309', 5);
    P.rect(c, 140, 492, 44, 40, '#22c55e', 5); P.rect(c, 157, 492, 10, 40, '#fde047', 3);
    P.rect(c, 268, 520, 64, 52, '#a855f7', 6);
    P.rect(c, 294, 520, 12, 52, A(2) ? '#22c55e' : '#fde047', 3);
    P.rect(c, 268, 540, 64, 11, A(2) ? '#22c55e' : '#fde047', 3);
    P.circle(c, 288, 514, 11, A(2) ? '#22c55e' : '#fde047'); P.circle(c, 314, 514, 11, A(2) ? '#22c55e' : '#fde047');
    P.cat(c, 352, 556, 0.7, '#334155', '#f8fafc');
    dots(c, 71, 26, [10, 470, 590, 594], ['#bae6fd', '#ffffff'], 3, 6);
  },
};

export const SCENES = [coralCove, candyMarket, rocketPicnic, farmFiesta, aquariumArcade, snowyVillage];
export const ALL_DIFFS = new Set([0, 1, 2, 3, 4, 5, 6, 7]);
export const NO_DIFFS = new Set();
