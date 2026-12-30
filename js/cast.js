// The cast: Pam, the dog, and everything Pam ever kept.

// Pam stands with their feet at 0,0 and is about 290 tall.
// hands and feet are [x, y]; drop lowers the body for sitting; look is -1 to 1.
function pam(p, o = {}) {
  const { hands = [[-62, -95], [62, -95]], feet = [[-18, 0], [18, 0]], drop = 0, look = 0, eyes = 'open', mouth = 'smile', side = 0, tilt = 0,
    coat = '#efb12c', hair = '#7a4428', skin = '#eeb98f', legs = '#3c5c86', boots = '#d3432e', front = null, back = false, tear = 0 } = o;
  p.person(() => {
    feet.forEach(([x, y], i) => {
      const hx = i ? 17 : -17, hy = -84 + drop;
      p.limb(`M${hx},${hy}Q${(hx + x) / 2 + (drop ? 14 : 0)},${(hy + y - 24) / 2 - (drop ? 34 : 0)} ${x},${y - 24}`, legs, 23);
      const m = side ? side : i ? 1 : -1;
      p.fill(`M${x - 14 * m},${y - 36}L${x + 14 * m},${y - 36}L${x + 14 * m},${y - 17}Q${x + 33 * m},${y - 15} ${x + 32 * m},${y}L${x - 14 * m},${y}z`, boots);
    });
    p.at(0, drop, 1, tilt, () => {
      const arm = i => { const [x, y] = hands[i], sx = i ? 32 : -32, Y = y - drop; p.limb(`M${sx},-160Q${(sx + x) / 2 + (i ? 12 : -12)},${(-160 + Y) / 2 + 14} ${x},${Y}`, coat, 22); p.fill(ell(x, Y, 11.5), skin, 2.5); };
      if (back) { arm(0); arm(1); }
      p.fill('M-32,-180C-42,-140 -56,-95 -53,-78Q0,-62 53,-78C56,-95 42,-140 32,-180Q0,-194 -32,-180z', coat);
      p.line('M-47,-112Q0,-98 47,-112M-51,-95Q0,-80 51,-95', 4, 'rgba(255,250,230,.75)');
      if (front) front();
      if (!back) { arm(0); arm(1); }
      p.fill(ell(-54, -224, 10, 12) + ell(54, -224, 10, 12), skin, 2.5);
      p.fill(ell(0, -228, 54, 50), skin);
      const mop = circles([[-46, -252, 19], [-34, -274, 22], [-8, -287, 24], [20, -282, 23], [42, -264, 20], [51, -244, 14], [-53, -236, 12], [8, -306, 13]]);
      if (back) p.fill(mop + circles([[-26, -240, 32], [24, -240, 32], [0, -222, 34], [0, -258, 36]]), hair);
      else {
        const e = look * 14;
        p.fill(mop, hair);
        p.fill(`M-50,-250Q-20,-262 ${e},-250Q24,-262 50,-248L44,-276L-40,-278z`, hair, 0);
        p.fill(ell(-31 + e * .7, -207, 10, 7) + ell(31 + e * .7, -207, 10, 7), '#ea8f76', 0);
        if (eyes === 'open') p.fill(ell(-18 + e, -224, 4.6, 6) + ell(18 + e, -224, 4.6, 6), INK, 0);
        else p.line(`M${-26 + e},-223q8,7 16,0M${10 + e},-223q8,7 16,0`, 3.4);
        p.line(`M${-2 + e * 1.4},-214q5,4 6,-1`, 2.6);
        if (mouth === 'smile') p.line(`M${-11 + e},-200q11,11 22,0`, 3.2);
        if (mouth === 'flat') p.line(`M${-7 + e},-197h14`, 3.2);
        if (mouth === 'sad') p.line(`M${-8 + e},-195q8,-6 16,0`, 3.2);
        if (tear) p.fill(`M${24 + e},-214q-9,13 0,18q9,-5 0,-18zM${-24 + e},-206q-8,12 0,17q8,-5 0,-17z`, '#a9dcf2', 1.6);
        if (mouth === 'oh') p.fill(ell(e, -196, 5.5, 7), '#8c2f2f', 1.5);
      }
    });
  });
}

const FUR = '#302d3a', CURL = '#6a6678', WHITE = '#fbf6ea';
const curls = (p, list) => p.line(list.map(([x, y]) => `M${x - 7},${y}q6,-9 12,0q-1,7 -7,5`).join(''), 2.6, CURL);

function dogHead(p, x, y, r, o) {
  p.at(x, y, 1, r, () => {
    p.fill(ell(33, 9, 21, 15), WHITE, 2.5);
    p.fill(circles([[0, 0, 32], [-6, -23, 20], [14, -24, 17], [-22, -10, 18]]), FUR);
    p.fill('M14,2Q30,-12 42,0Q52,4 48,12Q36,20 20,18z', WHITE, 0);
    p.fill(ell(49, 0, 8, 6.5), INK, 0);
    p.line('M47,8Q42,19 30,17', 2.8);
    if (o.tongue) p.fill('M31,18q2,17 10,15q7,-3 3,-17z', '#e8788a', 2);
    if (o.asleep) p.line('M10,-3q7,6 14,0', 3, '#f3e9d6');
    else { p.fill(ell(17, -5, 6.5, 7), '#fff8e8', 0); p.fill(ell(19, -5, 4, 4.8), '#3b1f14', 0); }
    p.fill(circles([[-20, 4, 15], [-23, 20, 16], [-18, 33, 12]]), FUR, 2.5);
    curls(p, [[-8, -26], [10, -28], [-22, 14], [-20, 29], [-4, -10]]);
  });
}
const tail = (p, d, x, y) => { p.limb(d, FUR, 9, 2.5); p.fill(circles([[x, y, 14], [x - 9, y - 10, 13], [x + 9, y - 11, 13], [x, y - 20, 13]]), FUR); curls(p, [[x - 7, y - 8], [x + 6, y - 14], [x + 1, y + 2]]); };

// Pam’s best friend, facing right: black curls, white chest and paws, and the plume at the end of the tail.
function dog(p, o = {}) {
  const { pose = 'stand', head = 0 } = o;
  p.person(() => {
    const leg = (d, x, y) => { p.limb(d, FUR, 19); p.fill(ell(x + 5, y - 7, 15, 9), WHITE, 2.5); };
    if (pose === 'sit') {
      tail(p, 'M-48,-20Q-85,-18 -92,-52', -92, -60);
      p.fill(circles([[-24, -36, 36], [-8, -68, 34], [8, -94, 32], [-42, -18, 18]]), FUR);
      p.fill('M20,-116Q44,-100 36,-62Q24,-46 16,-64Q8,-92 20,-116z', WHITE, 0);
      leg('M22,-62L26,-12', 26, 0); leg('M-18,-16L2,-9', 6, 0);
      curls(p, [[-30, -48], [-12, -34], [-34, -28], [-10, -70], [-4, -92]]);
      p.limb('M-6,-116Q14,-104 34,-116', '#d3432e', 9, 2);
      dogHead(p, 20, -146, head, o);
    } else if (pose === 'lie') {
      tail(p, 'M-88,-18Q-112,-12 -128,-22', -134, -22);
      p.fill(circles([[-62, -30, 30], [-30, -34, 32], [4, -34, 32], [34, -34, 28]]), FUR);
      leg('M40,-14L78,-9', 84, 0);
      curls(p, [[-64, -34], [-38, -46], [-12, -34], [12, -48], [-44, -20]]);
      dogHead(p, 66, -36, 8 + head, o);
    } else {
      const s = pose === 'walk' ? 16 : 0;
      tail(p, 'M-62,-98Q-98,-104 -96,-146', -95, -152);
      leg(`M-48,-64Q${-60 - s},-40 ${-50 - s},-12`, -50 - s, 0); leg(`M46,-64L${44 + s},-12`, 44 + s, 0);
      p.fill(circles([[-50, -82, 27], [-24, -84, 30], [6, -86, 34], [36, -90, 36], [20, -70, 28]]), FUR);
      leg(`M-34,-62Q${-44 + s},-40 ${-32 + s},-12`, -32 + s, 0); leg(`M24,-60L${22 - s},-12`, 22 - s, 0);
      p.fill('M58,-112Q76,-92 60,-66Q46,-58 44,-78z', WHITE, 0);
      curls(p, [[-50, -88], [-28, -74], [-16, -98], [8, -80], [4, -106], [28, -92], [22, -64]]);
      p.limb('M34,-122Q54,-112 70,-120', '#d3432e', 9, 2);
      dogHead(p, 62, -142, head, o);
    }
  });
}

// Everything Pam kept. Each thing sits on 0,0 and is w wide and h tall.
const PALETTE = ['#d3432e', '#efb12c', '#2f8391', '#7b5590', '#e58b4a', '#6f9e5c', '#4d72a8', '#d77a92'];
const THINGS = {
  box: { w: 104, h: 78, draw(p, c) { p.fill(rect(-52, -78, 104, 78), '#c9975f'); p.fill(rect(-10, -78, 20, 78), '#e2c08e', 2); p.line('M-52,-60h42M10,-60h42', 2.4); } },
  crate: { w: 96, h: 66, draw(p, c) { p.fill(rect(-48, -66, 96, 66), c); p.line('M-48,-44h96M-48,-22h96M-34,-66v66M34,-66v66', 2.6); } },
  case: { w: 112, h: 80, draw(p, c) { p.limb('M-18,-70v-8h36v8', '#7a4a2b', 6, 2); p.fill('M-56,-60q0,-10 10,-10h92q10,0 10,10v50q0,10 -10,10h-92q-10,0 -10,-10z', c); p.line('M-34,-70v70M34,-70v70', 3); } },
  boot: { w: 62, h: 74, draw(p, c) { p.fill('M-26,-74h30v40q28,4 27,34h-57z', c); p.line('M-26,-62h30M-26,-9h57', 2.6); } },
  wheel: { w: 104, h: 104, draw(p) { p.fill(ell(0, -52, 52), '#4a4552'); p.fill(ell(0, -52, 40), '#f0dfba', 2.5); p.line('M0,-92v80M-40,-52h80M-28,-80l56,56M28,-80l-56,56', 2.2); p.fill(ell(0, -52, 8), '#d3432e', 2); } },
  lamp: { w: 76, h: 118, draw(p, c) { p.limb('M0,-8v-50', '#e2c08e', 8, 2); p.fill('M-26,0q26,-18 52,0z', '#8d5a34'); p.fill('M-20,-118h40l18,60h-76z', c); } },
  books: { w: 92, h: 62, draw(p, c) { p.fill(rect(-46, -20, 92, 20), '#4d72a8', 2.6); p.fill(rect(-38, -40, 78, 20), c, 2.6); p.fill(rect(-42, -62, 80, 22), '#efe0bd', 2.6); p.line('M-30,-20v20M-24,-40v20M24,-62v22', 2.2); } },
  pot: { w: 108, h: 72, draw(p, c) { p.limb('M34,-44q26,-8 18,14q-8,14 -20,12', c, 8, 2.4); p.limb('M-34,-30q-14,-6 -18,-26', c, 11, 2.4); p.fill('M-36,-30a36,32 0 0 1 72,0q0,22 -16,30h-40q-16,-8 -16,-30z', c); p.fill(ell(0, -66, 7), c, 2); } },
  rope: { w: 88, h: 52, draw(p) { for (const y of [-12, -26, -40]) p.fill(ell(0, y, 42, 12), '#dcb676', 2.4); p.fill(ell(0, -42, 20, 5), '#7c5b38', 2); } },
  globe: { w: 80, h: 100, draw(p) { p.fill('M-26,0q26,-22 52,0z', '#8d5a34'); p.limb('M0,-8v-10', '#8d5a34', 6, 2); p.fill(ell(0, -58, 38), '#5aa5b8'); p.fill('M-24,-78q18,-12 24,4q-4,18 -18,14q-14,-4 -6,-18zM6,-52q20,-10 24,6q-8,20 -20,16z', '#8db36a', 1.6); } },
  cage: { w: 78, h: 112, draw(p) { p.fill('M-36,0v-62a36,38 0 0 1 72,0v62z', '#f4e7c6'); p.line('M-18,0v-92M0,0v-100M18,0v-92M-36,-34h72', 2.2); p.line('M0,-100v-10', 4); } },
  plant: { w: 74, h: 104, draw(p, c) { p.fill('M0,-46q-44,-14 -34,-46q30,2 34,46zM0,-46q44,-14 34,-46q-30,2 -34,46zM0,-46q-20,-34 0,-58q20,24 0,58z', '#6f9e5c', 2.6); p.fill('M-28,-46h56l-8,46h-40z', c); } },
  drum: { w: 92, h: 62, draw(p, c) { p.fill('M-46,-52v42q46,20 92,0v-42z', c); p.fill(ell(0, -52, 46, 11), '#fbf1d6'); p.line('M-46,-40l22,34l24,-30l24,30l22,-34', 2.4); } }
};
const NAMES = Object.keys(THINGS);
const thing = (p, n, x, y, s = 1, r = 0, c = PALETTE[0]) => p.at(x, y, s, r, () => THINGS[n].draw(p, c));

// Stack things from left to right and bottom to top until they reach limit(x).
function pile(p, x0, x1, base, limit, seed, size = 1) {
  const r = rng(seed), top = {}, span = (x, w) => { const a = []; for (let i = Math.round((x - w / 2) / 10); i <= (x + w / 2) / 10; i++) a.push(i); return a; };
  for (let k = 0; k < 420; k++) {
    const n = NAMES[r() * NAMES.length | 0], s = size * (.85 + r() * .4), w = THINGS[n].w * s, h = THINGS[n].h * s;
    let best = null;
    for (let j = 0; j < 7; j++) { const x = x0 + w / 2 + r() * Math.max(1, x1 - x0 - w), y = Math.max(...span(x, w * .8).map(i => top[i] || 0)); if (!best || y < best.y) best = { x, y }; }
    if (best.y + h > base - limit(best.x)) continue;
    thing(p, n, best.x, base - best.y, s, (r() - .5) * 9, PALETTE[r() * PALETTE.length | 0]);
    span(best.x, w * .8).forEach(i => top[i] = best.y + h * .92);
  }
}

const feather = (p, x, y, s = 1, r = 0, c = '#4d9db0') => p.at(x, y, s, r, () => { p.fill('M0,0Q-26,-46 4,-104Q32,-54 0,0z', c, 2.6); p.line('M0,14Q2,-40 4,-92M0,-24l-10,-10M1,-44l-11,-11M1,-24l11,-12M2,-46l11,-12', 2.4); });
const kayak = (p, x, y, s = 1, r = 0, c = '#d3432e') => p.at(x, y, s, r, () => { p.fill('M-150,-46Q-100,0 0,0Q100,0 150,-46Q95,-62 0,-60Q-95,-62 -150,-46z', c); p.fill(ell(0, -53, 40, 10), '#3a3340', 2.5); p.line('M-118,-32Q0,-8 118,-32', 2.6, '#fff1d6'); });
const flower = (p, x, y, s = 1, c = '#ee7f2d', stem = 60) => p.at(x, y, s, 0, () => { p.limb(`M0,0Q8,${-stem / 2} 0,${-stem}`, '#5c8f4a', 6, 2); p.fill(`M3,${-stem * .4}q22,-18 30,-2q-14,14 -30,2z`, '#6f9e5c', 2); p.fill(circles([0, 1, 2, 3, 4].map(i => [Math.sin(i * 1.257) * 15, -stem - Math.cos(i * 1.257) * 15, 11])), c, 2.4); p.fill(ell(0, -stem, 8), '#ffd75a', 2); });

// A small blue bird, standing on 0,0 and facing right
function bird(p, x, y, s = 1, flip = false) {
  p.at(x, y, s, 0, () => {
    p.line('M-5,0v-16M9,0v-16', 3);
    p.fill('M-22,-36L-58,-46L-50,-24z', '#3f8799', 2.4);
    p.fill(ell(0, -34, 30, 22), '#4d9db0', 2.6); p.fill(ell(25, -57, 17), '#4d9db0', 2.6);
    p.fill(ell(6, -24, 16, 9), '#f3e9d6', 0);
    p.fill('M40,-62l20,6l-20,7z', '#efb12c', 2);
    p.fill('M-22,-42Q-2,-60 14,-38Q-2,-24 -22,-42z', '#3f8799', 2.2);
    p.fill(ell(30, -61, 3.4), INK, 0);
  }, flip);
}
// Pam's drawing of the bird, in crayon on a sheet of paper. wings: 1 or 2.
function sketch(p, x, y, s = 1, r = 0, wings = 1) {
  p.at(x, y, s, r, () => {
    p.fill(rect(-80, -60, 160, 120), '#fffdf6', 2.4);
    const wing = m => `M${m * 14},-6Q${m * 50},-52 ${m * 68},-12Q${m * 50},-8 ${m * 44},8Q${m * 28},4 ${m * 15},12`;
    p.line(ell(0, 6, 16, 24) + ell(0, -28, 11) + 'M-6,30l-8,16M6,30l8,16M9,-30l14,3l-13,5' + wing(-1) + (wings > 1 ? wing(1) : ''), 4.5, '#2f8aa3');
  });
}
const book = (p, x, y, s = 1, r = 0) => p.at(x, y, s, r, () => { p.fill('M-52,-34Q-26,-44 0,-34Q26,-44 52,-34V0Q26,-10 0,0Q-26,-10 -52,0z', '#fbf1d6'); p.line('M0,-34V0M-40,-26q14,-4 28,0M-40,-16q14,-4 28,0M12,-26q14,-4 28,0', 2.2); p.fill('M30,-38v22l6,-6l6,6v-22z', '#d3432e', 1.6); });
const bin = (p, x, y, s = 1) => p.at(x, y, s, 0, () => { p.fill('M-58,-150h116l-10,150h-96z', '#9aa5ad'); p.line('M-22,-136l4,126M22,-136l-4,126', 2.6); p.fill('M-64,-158h128v14h-128z', '#7d8b93'); });
