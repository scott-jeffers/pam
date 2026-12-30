// Pen: draws each shape onto three layers at once.
//   C  flat color, which paint.js turns into dabs of paint
//   I  ink lines for the scenery
//   F  Pam, the dog and other people, kept whole so they never dissolve
// A shape drawn later hides the ink of whatever is behind it.
const INK = '#2b2833', SIZE = Math.min(screen.width, screen.height) < 600 ? 960 : 1200; // lighter on phones

const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ell = (x, y, rx, ry = rx) => `M${x - rx},${y}a${rx},${ry} 0 1 0 ${2 * rx},0a${rx},${ry} 0 1 0 ${-2 * rx},0z`;
const rect = (x, y, w, h) => `M${x},${y}h${w}v${h}h${-w}z`;
const circles = list => list.map(c => ell(...c)).join('');

// A soft hand-cut shape, for washes of color
function wob(cx, cy, rx, ry, seed = 1, n = 16) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = .9 + r() * .2; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  const mid = (a, b) => `${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2}`;
  return 'M' + mid(pts[n - 1], pts[0]) + pts.map((p, i) => `Q${p[0]},${p[1]} ${mid(p, pts[(i + 1) % n])}`).join('') + 'z';
}

class Pen {
  constructor() {
    const make = (px, read) => { const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d', { willReadFrequently: read }); g.scale(px / 1000, px / 1000); g.lineCap = g.lineJoin = 'round'; return g; };
    this.C = make(500, true); this.I = make(SIZE); this.F = make(SIZE); this.solid = false;
  }
  each(fn) { fn(this.C); fn(this.I); fn(this.F); }
  at(x, y, s, r, fn, flip) {
    this.each(g => { g.save(); g.translate(x, y); g.rotate(r * Math.PI / 180); g.scale(flip ? -s : s, s); });
    fn(); this.each(g => g.restore());
  }
  person(fn) { const was = this.solid; this.solid = true; fn(); this.solid = was; }
  cut(g, fn) { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = g.strokeStyle = '#000'; fn(); g.restore(); }
  ink(g, p, w, col = INK) {
    g.strokeStyle = col; g.lineWidth = w; g.stroke(p);
    g.save(); g.globalAlpha *= .4; g.translate(1.6, -1.2); g.lineWidth = w * .4; g.stroke(p); g.restore();
  }
  // Filled shape. w is the ink width, 0 for none.
  fill(d, col, w = 3) {
    const p = new Path2D(d), { C, I, F } = this;
    if (this.solid) { this.cut(I, () => I.fill(p)); if (w) this.ink(F, p, w * 2); F.fillStyle = col; F.fill(p); }
    else { C.fillStyle = col; C.fill(p); this.cut(F, () => F.fill(p)); if (w) this.ink(I, p, w * 2); this.cut(I, () => I.fill(p)); }
  }
  // Open ink line
  line(d, w = 3, col = INK) { this.ink(this.solid ? this.F : this.I, new Path2D(d), w, col); }
  // Thick colored stroke with an ink edge: arms, ropes, stems
  limb(d, col, w = 20, edge = 3) {
    const p = new Path2D(d), { C, I, F } = this, S = (g, width, c) => { g.lineWidth = width; if (c) g.strokeStyle = c; g.stroke(p); };
    if (this.solid) { this.cut(I, () => S(I, w + edge * 2)); if (edge) S(F, w + edge * 2, INK); S(F, w, col); }
    else { S(C, w + 2, col); this.cut(F, () => S(F, w)); if (edge) S(I, w + edge * 2, INK); this.cut(I, () => S(I, w)); }
  }
  // A thing's voice, in handwriting. halo is an outline color that keeps it readable, or null.
  word(t, x, y, size = 32, r = 0, col = INK, halo = '#fffdf6') {
    const g = this.solid ? this.F : this.I; g.save(); g.translate(x, y); g.rotate(r * Math.PI / 180);
    g.font = `${size}px "Patrick Hand", "Comic Sans MS", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (halo) { g.lineWidth = size * .26; g.strokeStyle = halo; g.strokeText(t, 0, 0); }
    g.fillStyle = col; g.fillText(t, 0, 0); g.restore();
  }
  // Tint the whole color layer, for night
  tint(col, a) { this.under = true; const g = this.C; g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, 1000, 1000); g.restore(); }
  // Fade the scenery's ink, for things that no longer matter
  fade(a) { const g = this.I; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = a; g.fillRect(0, 0, SIZE, SIZE); g.restore(); }
  // Dim the people too, for the sad pages
  dusk(col, a) { const g = this.F; g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = col; g.fillRect(-50, -50, 1100, 1100); g.restore(); }
  // Dry-brush grain on the people, so they sit in the same painted world
  grain(seed) {
    const r = rng(seed), g = this.F; g.save(); g.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 9000; i++) { const x = r() * 1000, y = r() * 1000, a = r() * 1.2 - .3, l = 5 + r() * 9; g.strokeStyle = r() < .5 ? 'rgba(255,246,220,.13)' : 'rgba(50,20,70,.09)'; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    g.restore();
  }
}
