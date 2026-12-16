// painters.js — chunky flat-vector shape helpers shared by every scene.
// All scenes are drawn on a 600x600 stage; helpers take plain numbers so a
// scene reads like a stage plan: sun(90,80), palm(480,300), crab(200,470).

export function circle(c, x, y, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function ring(c, x, y, r, stroke, w = 6) {
  c.strokeStyle = stroke; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
}
export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}
export function rect(c, x, y, w, h, fill, r = 0) {
  c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, stroke, w = 5) {
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function arcBand(c, x, y, r, a0, a1, stroke, w) {
  c.strokeStyle = stroke; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke();
}
export function text(c, s, x, y, size, fill, align = 'center') {
  c.fillStyle = fill; c.font = `900 ${size}px "Trebuchet MS", Verdana, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
// Deterministic scatter so both panels share identical decoration.
export function scatter(seed, n, x0, y0, x1, y1) {
  let s = seed * 2654435761 % 4294967296; const out = [];
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < n; i++) out.push([x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), rnd()]);
  return out;
}

export function sun(c, x, y, r, face = true) {
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    line(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20), '#ffb300', 7);
  }
  circle(c, x, y, r, '#ffd93b'); ring(c, x, y, r, '#f59e0b', 4);
  if (face) {
    circle(c, x - r * 0.35, y - r * 0.15, r * 0.11, '#7c4a03'); circle(c, x + r * 0.35, y - r * 0.15, r * 0.11, '#7c4a03');
    arcBand(c, x, y + r * 0.1, r * 0.45, 0.25, Math.PI - 0.25, '#7c4a03', 5);
    circle(c, x - r * 0.62, y + r * 0.25, r * 0.18, '#ffb3a0'); circle(c, x + r * 0.62, y + r * 0.25, r * 0.18, '#ffb3a0');
  }
}
export function cloud(c, x, y, s, fill = '#ffffff') {
  ellipse(c, x, y, 46 * s, 24 * s, fill); ellipse(c, x - 34 * s, y + 8 * s, 32 * s, 18 * s, fill);
  ellipse(c, x + 36 * s, y + 8 * s, 34 * s, 19 * s, fill); ellipse(c, x + 2 * s, y - 16 * s, 30 * s, 20 * s, fill);
}
export function bird(c, x, y, s, col = '#334155') {
  arcBand(c, x - 12 * s, y, 13 * s, Math.PI * 1.15, Math.PI * 1.95, col, 4.5 * s);
  arcBand(c, x + 12 * s, y, 13 * s, Math.PI * 1.05, Math.PI * 1.85, col, 4.5 * s);
}
export function palm(c, x, y, s, lean = 1) {
  c.strokeStyle = '#a16207'; c.lineWidth = 15 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14 * s * lean, y - 70 * s, x + 40 * s * lean, y - 128 * s); c.stroke();
  const tx = x + 40 * s * lean, ty = y - 128 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    c.strokeStyle = i % 2 ? '#16a34a' : '#22c55e'; c.lineWidth = 10 * s;
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 62 * s, ty - Math.sin(a) * 52 * s - 8 * s, tx + Math.cos(a) * 96 * s, ty - Math.sin(a) * 40 * s + 34 * s);
    c.stroke();
  }
  circle(c, tx - 10 * s, ty + 10 * s, 11 * s, '#92400e'); circle(c, tx + 12 * s, ty + 12 * s, 10 * s, '#b45309');
}
export function tree(c, x, y, s, leaf = '#22c55e', fruit = '#ef4444') {
  rect(c, x - 9 * s, y - 74 * s, 18 * s, 74 * s, '#92400e', 7 * s);
  circle(c, x, y - 118 * s, 52 * s, leaf); circle(c, x - 42 * s, y - 88 * s, 36 * s, leaf);
  circle(c, x + 42 * s, y - 88 * s, 36 * s, leaf); circle(c, x, y - 152 * s, 34 * s, leaf);
  if (fruit) for (const [dx, dy] of [[-30, -130], [24, -146], [38, -96], [-44, -92], [2, -104], [-12, -164]])
    circle(c, x + dx * s, y + dy * s, 8 * s, fruit);
}
export function flower(c, x, y, s, petal, center = '#fde047') {
  line(c, x, y, x, y - 26 * s, '#16a34a', 5 * s);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    circle(c, x + Math.cos(a) * 13 * s, y - 34 * s + Math.sin(a) * 13 * s, 10 * s, petal);
  }
  circle(c, x, y - 34 * s, 9 * s, center);
}
export function house(c, x, y, w, h, wall, roof, door = '#7c2d12') {
  rect(c, x, y - h, w, h, wall, 6);
  tri(c, x - 14, y - h, x + w + 14, y - h, x + w / 2, y - h - w * 0.52, roof);
  rect(c, x + w / 2 - 17, y - 64, 34, 64, door, 14);
  circle(c, x + w / 2 + 9, y - 32, 4, '#fde047');
  rect(c, x + 16, y - h + 26, 34, 34, '#bae6fd', 5); rect(c, x + w - 50, y - h + 26, 34, 34, '#bae6fd', 5);
  line(c, x + 33, y - h + 26, x + 33, y - h + 60, '#ffffff', 4); line(c, x + w - 33, y - h + 26, x + w - 33, y - h + 60, '#ffffff', 4);
  rect(c, x + w - 44, y - h - w * 0.42, 22, 44, '#b91c1c', 3);
}
export function balloon(c, x, y, s, col, stripe = '#ffffff') {
  ellipse(c, x, y, 30 * s, 38 * s, col);
  ellipse(c, x, y, 13 * s, 37 * s, stripe);
  ellipse(c, x - 11 * s, y - 16 * s, 8 * s, 13 * s, 'rgba(255,255,255,.55)', -0.4);
  tri(c, x - 7 * s, y + 38 * s, x + 7 * s, y + 38 * s, x, y + 50 * s, col);
  c.strokeStyle = '#475569'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(x, y + 50 * s); c.quadraticCurveTo(x + 12 * s, y + 78 * s, x - 4 * s, y + 104 * s); c.stroke();
}
export function bunting(c, x0, y0, x1, y1, cols) {
  c.strokeStyle = '#334155'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 46, x1, y1); c.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, mt = 1 - t;
    const px = mt * mt * x0 + 2 * mt * t * (x0 + x1) / 2 + t * t * x1;
    const py = mt * mt * y0 + 2 * mt * t * (Math.max(y0, y1) + 46) + t * t * y1;
    tri(c, px - 15, py, px + 15, py, px, py + 34, cols[i % cols.length]);
  }
}
export function fish(c, x, y, s, body, fin, flip = 1) {
  ellipse(c, x, y, 40 * s, 24 * s, body);
  tri(c, x - 36 * s * flip, y, x - 64 * s * flip, y - 24 * s, x - 64 * s * flip, y + 24 * s, fin);
  tri(c, x - 2 * s, y - 20 * s, x + 18 * s, y - 38 * s, x + 24 * s, y - 14 * s, fin);
  arcBand(c, x + 14 * s * flip, y, 17 * s, -1.1, 1.1, fin, 6 * s);
  circle(c, x + 24 * s * flip, y - 6 * s, 6 * s, '#ffffff'); circle(c, x + 25 * s * flip, y - 6 * s, 3.2 * s, '#1e293b');
}
export function crab(c, x, y, s, col = '#f43f5e') {
  ellipse(c, x, y, 34 * s, 24 * s, col);
  for (const d of [-1, 1]) {
    circle(c, x + 46 * s * d, y - 22 * s, 17 * s, col);
    tri(c, x + 46 * s * d, y - 38 * s, x + 66 * s * d, y - 46 * s, x + 58 * s * d, y - 24 * s, col);
    for (let i = 0; i < 3; i++) line(c, x + 28 * s * d, y + 12 * s, x + (52 + i * 8) * s * d, y + (30 + i * 4) * s, col, 6 * s);
    line(c, x + 12 * s * d, y - 20 * s, x + 16 * s * d, y - 38 * s, col, 5 * s);
    circle(c, x + 16 * s * d, y - 42 * s, 8 * s, '#ffffff'); circle(c, x + 16 * s * d, y - 42 * s, 4 * s, '#1e293b');
  }
  arcBand(c, x, y + 2 * s, 14 * s, 0.3, Math.PI - 0.3, '#881337', 4 * s);
}
export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.fillStyle = fill; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = rot + i * Math.PI / 5, rr = i % 2 ? r * 0.46 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
export function rocket(c, x, y, s, body = '#f8fafc', accent = '#ef4444') {
  ellipse(c, x, y, 34 * s, 78 * s, body);
  tri(c, x - 34 * s, y - 34 * s, x + 34 * s, y - 34 * s, x, y - 112 * s, accent);
  circle(c, x, y - 6 * s, 19 * s, '#38bdf8'); ring(c, x, y - 6 * s, 19 * s, '#0369a1', 6 * s);
  tri(c, x - 30 * s, y + 30 * s, x - 64 * s, y + 82 * s, x - 26 * s, y + 78 * s, accent);
  tri(c, x + 30 * s, y + 30 * s, x + 64 * s, y + 82 * s, x + 26 * s, y + 78 * s, accent);
  rect(c, x - 34 * s, y + 52 * s, 68 * s, 16 * s, accent, 6 * s);
  tri(c, x - 20 * s, y + 70 * s, x + 20 * s, y + 70 * s, x, y + 128 * s, '#f97316');
  tri(c, x - 11 * s, y + 70 * s, x + 11 * s, y + 70 * s, x, y + 104 * s, '#fde047');
}
export function planet(c, x, y, r, body, band, ringCol) {
  circle(c, x, y, r, body);
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  rect(c, x - r, y - r * 0.45, r * 2, r * 0.34, band); rect(c, x - r, y + r * 0.18, r * 2, r * 0.3, band);
  circle(c, x - r * 0.4, y + r * 0.45, r * 0.2, band); c.restore();
  if (ringCol) { c.strokeStyle = ringCol; c.lineWidth = r * 0.22; c.beginPath(); c.ellipse(x, y + r * 0.12, r * 1.65, r * 0.42, -0.28, 0.15, Math.PI - 0.15); c.stroke(); }
}
export function boat(c, x, y, s, hull, sail) {
  tri(c, x, y - 118 * s, x, y - 8 * s, x + 72 * s, y - 8 * s, sail);
  tri(c, x - 8 * s, y - 96 * s, x - 8 * s, y - 8 * s, x - 58 * s, y - 8 * s, '#ffffff');
  line(c, x, y - 126 * s, x, y + 6 * s, '#92400e', 7 * s);
  tri(c, x, y - 126 * s, x + 34 * s, y - 114 * s, x, y - 100 * s, '#ef4444');
  c.fillStyle = hull; c.beginPath();
  c.moveTo(x - 82 * s, y); c.lineTo(x + 82 * s, y); c.lineTo(x + 58 * s, y + 40 * s); c.lineTo(x - 58 * s, y + 40 * s);
  c.closePath(); c.fill();
  for (const dx of [-42, 0, 42]) circle(c, x + dx * s, y + 18 * s, 9 * s, '#fef9c3');
}
export function umbrella(c, x, y, s, a, b) {
  line(c, x, y, x + 8 * s, y - 108 * s, '#92400e', 7 * s);
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + i * Math.PI / 6, a1 = Math.PI + (i + 1) * Math.PI / 6;
    c.fillStyle = i % 2 ? a : b; c.beginPath();
    c.moveTo(x + 8 * s, y - 108 * s);
    c.arc(x + 8 * s, y - 108 * s, 104 * s, a0, a1); c.closePath(); c.fill();
  }
  circle(c, x + 8 * s, y - 214 * s, 8 * s, a);
}
export function cat(c, x, y, s, fur, patch) {
  ellipse(c, x, y, 34 * s, 26 * s, fur);
  circle(c, x + 30 * s, y - 26 * s, 24 * s, fur);
  tri(c, x + 12 * s, y - 44 * s, x + 20 * s, y - 68 * s, x + 30 * s, y - 46 * s, fur);
  tri(c, x + 34 * s, y - 48 * s, x + 48 * s, y - 66 * s, x + 52 * s, y - 40 * s, fur);
  if (patch) circle(c, x + 42 * s, y - 34 * s, 11 * s, patch);
  circle(c, x + 24 * s, y - 28 * s, 3.6 * s, '#1e293b'); circle(c, x + 40 * s, y - 28 * s, 3.6 * s, '#1e293b');
  tri(c, x + 29 * s, y - 18 * s, x + 36 * s, y - 18 * s, x + 32.5 * s, y - 13 * s, '#f472b6');
  c.strokeStyle = fur; c.lineWidth = 11 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 32 * s, y - 6 * s); c.quadraticCurveTo(x - 62 * s, y - 34 * s, x - 50 * s, y - 64 * s); c.stroke();
  rect(c, x - 24 * s, y + 16 * s, 13 * s, 22 * s, fur, 6 * s); rect(c, x + 14 * s, y + 16 * s, 13 * s, 22 * s, fur, 6 * s);
}
export function cow(c, x, y, s, spot) {
  ellipse(c, x, y, 58 * s, 38 * s, '#ffffff');
  circle(c, x - 22 * s, y - 12 * s, 20 * s, spot); circle(c, x + 26 * s, y + 10 * s, 16 * s, spot);
  circle(c, x + 64 * s, y - 26 * s, 27 * s, '#ffffff');
  ellipse(c, x + 76 * s, y - 12 * s, 18 * s, 13 * s, '#f9a8d4');
  circle(c, x + 70 * s, y - 12 * s, 3.4 * s, '#9d174d'); circle(c, x + 83 * s, y - 12 * s, 3.4 * s, '#9d174d');
  circle(c, x + 56 * s, y - 34 * s, 4 * s, '#1e293b');
  ellipse(c, x + 44 * s, y - 44 * s, 13 * s, 8 * s, '#f9a8d4', -0.5); ellipse(c, x + 84 * s, y - 46 * s, 13 * s, 8 * s, '#f9a8d4', 0.5);
  for (const dx of [-40, -16, 22, 44]) rect(c, x + dx * s, y + 26 * s, 14 * s, 40 * s, '#ffffff', 6 * s);
  ellipse(c, x + 6 * s, y + 34 * s, 20 * s, 13 * s, '#f9a8d4');
  line(c, x - 58 * s, y - 18 * s, x - 72 * s, y + 34 * s, '#e2e8f0', 7 * s);
  circle(c, x - 73 * s, y + 40 * s, 9 * s, spot);
}
export function snowman(c, x, y, s, scarf) {
  circle(c, x, y - 34 * s, 46 * s, '#ffffff'); circle(c, x, y - 108 * s, 33 * s, '#ffffff');
  circle(c, x - 11 * s, y - 116 * s, 4 * s, '#1e293b'); circle(c, x + 11 * s, y - 116 * s, 4 * s, '#1e293b');
  tri(c, x, y - 108 * s, x + 34 * s, y - 101 * s, x, y - 96 * s, '#f97316');
  rect(c, x - 34 * s, y - 88 * s, 68 * s, 16 * s, scarf, 8 * s);
  rect(c, x + 14 * s, y - 76 * s, 18 * s, 44 * s, scarf, 7 * s);
  circle(c, x, y - 44 * s, 5 * s, '#1e293b'); circle(c, x, y - 24 * s, 5 * s, '#1e293b');
  line(c, x - 40 * s, y - 52 * s, x - 84 * s, y - 92 * s, '#92400e', 7 * s);
  line(c, x + 40 * s, y - 52 * s, x + 84 * s, y - 92 * s, '#92400e', 7 * s);
  rect(c, x - 30 * s, y - 146 * s, 60 * s, 12 * s, '#1e293b', 5 * s);
  rect(c, x - 21 * s, y - 186 * s, 42 * s, 42 * s, '#1e293b', 5 * s);
  rect(c, x - 21 * s, y - 152 * s, 42 * s, 9 * s, scarf, 3 * s);
}
export function pine(c, x, y, s, col = '#15803d', snow = true) {
  rect(c, x - 8 * s, y - 30 * s, 16 * s, 30 * s, '#92400e', 5 * s);
  tri(c, x - 52 * s, y - 24 * s, x + 52 * s, y - 24 * s, x, y - 104 * s, col);
  tri(c, x - 42 * s, y - 82 * s, x + 42 * s, y - 82 * s, x, y - 152 * s, col);
  tri(c, x - 30 * s, y - 132 * s, x + 30 * s, y - 132 * s, x, y - 196 * s, col);
  if (snow) { ellipse(c, x, y - 188 * s, 17 * s, 9 * s, '#ffffff'); ellipse(c, x - 26 * s, y - 96 * s, 22 * s, 8 * s, '#ffffff'); ellipse(c, x + 24 * s, y - 44 * s, 24 * s, 8 * s, '#ffffff'); }
}
export function stall(c, x, y, w, awnA, awnB, sign) {
  rect(c, x, y - 120, w, 120, '#fef3c7', 6);
  rect(c, x - 8, y - 58, w + 16, 20, '#b45309', 6);
  for (let i = 0; i < 6; i++) {
    const sx = x - 14 + i * (w + 28) / 6;
    c.fillStyle = i % 2 ? awnA : awnB; c.beginPath();
    c.moveTo(sx, y - 196); c.lineTo(sx + (w + 28) / 6, y - 196); c.lineTo(sx + (w + 28) / 6 - 8, y - 150);
    c.arc(sx + (w + 28) / 12 - 4, y - 150, (w + 28) / 12, 0, Math.PI); c.lineTo(sx + 8, y - 150);
    c.closePath(); c.fill();
  }
  rect(c, x + w / 2 - 52, y - 238, 104, 36, '#ffffff', 10);
  text(c, sign, x + w / 2, y - 219, 21, '#7c2d12');
  line(c, x + 6, y - 196, x + 6, y, '#92400e', 8); line(c, x + w - 6, y - 196, x + w - 6, y, '#92400e', 8);
}
export function jar(c, x, y, s, col) {
  rect(c, x - 17 * s, y - 44 * s, 34 * s, 46 * s, 'rgba(224,242,254,.85)', 9 * s);
  for (const [dx, dy] of [[-8, -12], [7, -14], [0, -26], [-9, -30], [9, -32], [0, -8]])
    circle(c, x + dx * s, y + dy * s, 7.5 * s, col);
  rect(c, x - 19 * s, y - 54 * s, 38 * s, 12 * s, '#dc2626', 5 * s);
}
export function coral(c, x, y, s, col) {
  c.strokeStyle = col; c.lineCap = 'round';
  for (const [dx, h, w] of [[0, 84, 15], [-26, 58, 12], [26, 64, 12], [-44, 36, 10], [44, 40, 10]]) {
    c.lineWidth = w * s; c.beginPath();
    c.moveTo(x + dx * 0.4 * s, y); c.quadraticCurveTo(x + dx * s, y - h * 0.6 * s, x + dx * 1.15 * s, y - h * s); c.stroke();
    circle(c, x + dx * 1.15 * s, y - h * s, w * 0.62 * s, col);
  }
}
export function bubble(c, x, y, r) {
  circle(c, x, y, r, 'rgba(255,255,255,.28)'); ring(c, x, y, r, 'rgba(255,255,255,.8)', 2.5);
  circle(c, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,.9)');
}
