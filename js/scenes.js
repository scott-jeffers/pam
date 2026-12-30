// One function per picture, on a 1000 by 1000 page. Bare paper is left bare on purpose:
// the pages fill up as Pam's things grow, and empty out when Pam lets go.
const D = Math.PI / 180;

function room(p, wall, floor) { p.fill(wob(500, 440, 450, 400, 5, 22), wall, 0); p.fill(`M50,770Q300,745 520,760Q800,740 960,772Q985,880 900,930Q500,965 110,930Q20,880 50,770z`, floor, 0); }
function win(p, x, y, sky, s = 1) { p.at(x, y, s, 0, () => { p.fill(rect(-82, -100, 164, 200), '#fbf3df'); p.fill(rect(-66, -84, 132, 168), sky, 2.4); p.line('M0,-84v168M-66,0h132', 6); }); }
function hills(p, c1, c2) { p.fill('M20,720Q180,560 400,690Q620,540 980,700L985,900Q500,980 15,900z', c1, 0); p.fill('M20,820Q300,690 560,790Q800,730 985,810Q990,930 880,945Q480,985 110,945Q0,925 20,820z', c2, 0); }
function tree(p, x, y, s, c) { p.at(x, y, s, 0, () => { p.limb('M0,0Q-6,-70 0,-130', '#8d5a34', 22); p.fill(circles([[0, -190, 70], [-55, -150, 50], [55, -150, 50], [-30, -230, 46], [34, -228, 44]]), c); }); }
function cloud(p, x, y, s, c = '#ffffff') { p.at(x, y, s, 0, () => p.fill(circles([[0, 0, 44], [-52, 12, 32], [52, 12, 34], [24, -26, 34], [-22, -22, 30]]), c, 0)); }
function star(p, x, y, s) { p.at(x, y, s, 10, () => p.fill('M0,-14Q2,-2 14,0Q2,2 0,14Q-2,2 -14,0Q-2,-2 0,-14z', '#ffe9a8', 0)); }

const FULL = 'M-30,-30H1030V1030H-30z';

// Every thing has a voice. Scatter their words where ok(x, y) allows.
const SAYS = ['remember me', 'fix me', 'finish me', 'don’t forget', 'you might need me', 'don’t forget', 'the river misses you', 'don’t forget'];
function whispers(p, n, seed, ok, col, halo, size = 32, taken = []) {
  const r = rng(seed), put = taken.slice();
  for (let i = 0, k = 0; i < 6000 && k < n; i++) {
    const x = 130 + r() * 740, y = 50 + r() * 900;
    if (!ok(x, y) || put.some(q => Math.abs(q[0] - x) < 235 && Math.abs(q[1] - y) < 48)) continue;
    put.push([x, y]); p.word(SAYS[k++ % SAYS.length], x, y, size * (.85 + r() * .4), (r() - .5) * 22, col, halo);
  }
}

const SCENES = {
  cover(p) {
    p.fill(wob(500, 420, 440, 390, 2, 20), '#bfe1df', 0); p.fill(ell(520, 400, 250), '#ffd257', 0); p.fill(ell(520, 400, 205), '#ffc53a', 0);
    cloud(p, 190, 250, 1); cloud(p, 840, 330, .8); hills(p, '#8dbb76', '#5f9a5b');
    p.at(400, 850, 1.5, 0, () => pam(p, { hands: [[-86, -196], [66, -92]], look: .4 }));
    p.at(640, 862, 1.45, 0, () => dog(p, { pose: 'sit', head: -6, tongue: 1 }));
    flower(p, 170, 900, 1); flower(p, 235, 925, .8, '#d77a92'); flower(p, 850, 905, 1, '#d3432e');
  },
  hello(p) {
    p.fill('M130,850Q480,790 880,850Q860,915 500,920Q160,915 130,850z', '#9cc487', 0);
    p.at(390, 860, 1.75, 0, () => pam(p, { hands: [[-92, -232], [58, -90]], look: .3 }));
    p.at(660, 872, 1.7, 0, () => dog(p, { pose: 'sit', tongue: 1 }));
  },
  flower(p) {
    p.fill(wob(500, 420, 455, 350, 9, 18), '#d8c9bd', 0); p.fill('M30,730Q500,712 975,735Q985,900 900,930Q500,960 100,930Q20,890 30,730z', '#a7a2a3', 0);
    p.line('M60,740Q500,722 950,742M300,732L240,936M560,728L590,944M800,734L880,926', 3.2);
    const shoe = (x, c, d) => { p.limb(`M${x},60Q${x + 10},400 ${x},690`, c, 82); p.fill(`M${x - 42 * d},680L${x + 42 * d},680Q${x + 50 * d},712 ${x + 112 * d},726L${x + 112 * d},748L${x - 42 * d},748z`, '#3a3340'); };
    shoe(120, '#5d6a86', 1); shoe(300, '#5d6a86', 1); shoe(880, '#80604f', 1); shoe(715, '#80604f', 1);
    p.line('M560,850l26,-12l22,14l30,-10l26,12', 4); flower(p, 606, 848, 1.7, '#ee7f2d', 52);
    p.at(410, 890, 1.3, 6, () => pam(p, { drop: 74, feet: [[74, 0], [96, 2]], side: 1, hands: [[30, -40], [92, -62]], look: 1 }));
    p.at(800, 905, 1.05, 0, () => dog(p, { pose: 'lie' }), true);
  },
  river(p) {
    p.fill(wob(500, 400, 470, 385, 44, 22), '#bfe4ea', 0); p.fill(ell(215, 215, 78), '#ffd257', 0); cloud(p, 380, 120, .8);
    // canyon walls
    p.fill('M20,640L30,400L110,372L128,300L225,310L250,420L330,440L350,560L440,600L440,700L20,700z', '#d9774a', 0); p.fill('M34,470L330,500L346,545L30,520zM112,372L240,380L246,410L112,400z', '#b9553a', 0);
    p.fill('M985,650L978,330L880,300L860,420L760,440L735,560L620,610L620,700L985,700z', '#cf6840', 0); p.fill('M980,470L752,500L740,545L982,525zM979,372L872,384L866,412L980,402z', '#a94a35', 0);
    // the river
    p.fill('M20,650Q250,600 500,612Q760,600 985,650L985,900Q800,965 500,965Q180,965 20,890z', '#2f8ea3', 0);
    p.fill('M60,690q120,-26 230,2q-110,18 -230,-2zM640,668q140,-22 270,6q-140,20 -270,-6z', '#7fcbd6', 0);
    p.at(470, 800, 1, -9, () => {
      thing(p, 'rope', -215, -42, .95, -4);
      p.at(-40, 92, 1.32, 0, () => pam(p, { hands: [[-64, -118], [64, -200]], look: .9 }));
      p.at(205, -8, 1.12, 0, () => dog(p, { pose: 'sit', head: -14, tongue: 1 }));
      p.fill('M-372,-78Q-250,34 0,40Q250,34 385,-104Q240,-38 0,-38Q-240,-38 -372,-78z', '#d3432e'); p.line('M-318,-38Q-160,14 0,16Q190,12 330,-54', 5, '#fff1d6');
      p.person(() => {
        p.limb('M-226,16L128,-240', '#8d5a34', 10);
        p.at(-250, 34, 1, -36, () => p.fill(ell(0, 0, 44, 19), GOLD)); p.at(150, -256, 1, -36, () => p.fill(ell(0, 0, 44, 19), GOLD));
        p.fill(ell(-124, -64, 15), '#eeb98f', 2.6); p.fill(ell(44, -172, 15), '#eeb98f', 2.6);
      });
    });
    // white water in front of the boat
    p.fill('M20,850Q90,800 165,842Q240,876 320,836Q410,800 490,846Q580,884 670,834Q760,792 850,830Q930,858 985,820L985,900Q800,965 500,965Q180,965 20,890z', '#4aa9bb', 0);
    p.line('M40,846Q95,808 165,846Q240,880 320,840Q410,804 490,850Q580,888 670,838Q760,796 850,834Q920,860 970,832', 6, '#f4fcfc');
    p.line('M120,905q50,-24 100,0q50,22 100,0M560,915q50,-24 100,0q50,22 100,0', 4, '#d5f0f2');
    p.person(() => { for (const [x, y, q] of [[178, 838, 15], [150, 806, 9], [205, 800, 11], [232, 832, 8], [858, 742, 12], [890, 716, 8], [880, 770, 9], [128, 842, 8]]) p.fill(ell(x, y, q), '#f4fcfc', 1.6); });
    heron(p, 640, 262, 1.35, 'trail', false, -8); feather(p, 455, 400, .75, 62, '#4d9db0');
  },
  voices(p) {
    p.fill(wob(500, 510, 486, 470, 14, 26), '#6b4a3a', 0);
    p.at(560, 500, 1.35, 4, () => pam(p, { look: -.3, mouth: 'flat' }));
    pile(p, 20, 980, 950, x => 150 + Math.abs(x - 500) * .1 + (Math.abs(x - 560) < 120 ? 90 : 0), 5, 1); pile(p, 30, 970, 965, x => 400 + 60 * Math.cos(x / 90), 33, 1.15);
    p.at(620, 800, 2, 0, () => p.person(() => { p.fill(ell(-62, -100, 46, 42), '#2b2028', 0); tail(p, 'M-60,-92Q-98,-104 -96,-146', -95, -152); }));
    feather(p, 860, 130, 1, 24);
    whispers(p, 13, 77, (x, y) => Math.hypot(x - 560, y - 200) > 175, '#fff6dc', '#2b2028', 36);
  },
  draw(p) {
    p.fill(wob(520, 470, 430, 370, 41, 18), '#f6e3bd', 0); p.fill('M20,835Q500,785 980,835Q985,935 880,955Q500,985 120,955Q10,935 20,835z', '#dcb37a', 0);
    p.line('M450,150v76M670,150v66', 3); kayak(p, 560, 280, 1, -3, '#d3432e');
    thing(p, 'lamp', 870, 895, 1.5, 14, '#6f9e5c'); book(p, 742, 935, 1.25, -4);
    p.at(112, 870, 1.08, 0, () => dog(p, { pose: 'sit', head: 10 }));
    sketch(p, 290, 868, 1.35, -5, 1); p.limb('M402,948l36,-9', '#2f8ea3', 9, 2);
    p.at(530, 895, 1.42, 0, () => pam(p, { drop: 74, feet: [[60, 0], [84, 2]], side: 1, hands: [[-14, -46], [74, -78]], look: 1, mouth: 'oh' }));
    p.word('the river misses you', 560, 342, 46, -3, '#b8371f'); p.word('fix me', 870, 650, 54, 8, '#4c7a43'); p.word('finish me', 765, 842, 44, -5, '#4d72a8');
  },
  loud(p) {
    p.fill(FULL, '#77727c', 0); p.fill('M-20,880Q500,845 1020,880L1020,1020L-20,1020z', '#625c68', 0);
    pile(p, -60, 360, 960, x => -40 + Math.max(0, x - 200) * 1.7, 141, 1.1); pile(p, 640, 1060, 960, x => -40 + Math.max(0, 800 - x) * 1.7, 152, 1.1); p.tint('#22212e', .45);
    p.fill(wob(540, 905, 200, 60, 5, 16), '#b5afa8', 0); thing(p, 'rope', 612, 930, 1.15);
    p.at(450, 915, 1.05, 0, () => pam(p, { mouth: 'flat', look: 1, side: 1, hands: [[-68, -222], [68, -222]], feet: [[-14, 0], [14, 0]] }));
    whispers(p, 16, 61, (x, y) => x < 330 || x > 690 || y < 520, '#f1ecdf', '#22212e', 34);
    p.dusk('#22212e', .2);
  },
  rope(p) {
    pile(p, -90, 215, 900, x => 90 + Math.max(0, x) * .9, 71, 1.05); p.fill('M20,890Q400,850 900,892Q780,930 420,935Q60,930 20,890z', '#ead9b8', 0);
    thing(p, 'rope', 700, 742, 1.15, -14); bin(p, 700, 900, 1.25); p.line('M628,640q-14,-22 4,-40M772,636q16,-20 2,-40M700,620v-36', 3);
    p.at(470, 900, 1.6, 0, () => pam(p, { hands: [[-58, -100], [98, -150]], look: .8, side: 1 }));
    p.at(882, 905, 1.1, 0, () => dog(p, { pose: 'sit', head: -14 }), true);
    p.word('fix me', 100, 330, 30, -8, '#fff6dc', '#2b2028'); p.word('finish me', 95, 610, 28, 6, '#fff6dc', '#2b2028');
  },
  // Everything Pam ever kept goes grey. Only the dog matters.
  only(p) {
    p.fill('M20,850Q500,800 980,850Q985,945 860,955Q500,980 140,955Q15,945 20,850z', '#dcb37a', 0);
    pile(p, 10, 990, 900, x => 215 + 330 * Math.exp(-(((x - 500) / 170) ** 2)), 301, 1.1);
    whispers(p, 15, 91, (x, y) => (x < 270 || x > 730) || y < 210, '#8b8790', '#efedea', 32);
    p.tint('#d4d1ce', .86); p.fade(.72);
    p.fill('M500,955C330,850 175,730 175,560C175,440 265,370 355,370C425,370 475,408 500,460C525,408 575,370 645,370C735,370 825,440 825,560C825,730 670,850 500,955z', '#ffd257', 0);
    p.at(405, 880, 1.45, 5, () => pam(p, { drop: 74, feet: [[60, 2], [84, 4]], side: 1, hands: [[50, -52], [128, -112]], eyes: 'shut', look: .8 }));
    p.at(622, 885, 1.45, 0, () => dog(p, { pose: 'sit', asleep: 1, head: 10 }), true);
  },
  room(p) {
    p.fill(wob(500, 470, 450, 360, 19, 18), '#fdf3d3', 0);
    p.fill('M60,800Q300,775 520,790Q800,770 950,800Q975,890 900,930Q500,960 110,930Q30,890 60,800z', '#ecd5a6', 0); p.line('M70,800Q400,778 640,790', 3);
    p.fill(rect(640, 330, 190, 462), '#bfe3ea'); p.fill(ell(770, 440, 44), '#ffd257', 0); p.fill('M642,715Q735,670 828,715V790H642z', '#9cc487', 0);
    p.fill('M830,330l62,34v452l-62,-24z', '#c58f4d'); p.fill('M640,792L830,792L800,925L400,930z', '#fff0b0', 0);
    kayak(p, 745, 945, .9, -3, '#d3432e'); sketch(p, 455, 900, 1.15, 6, 2);
    p.at(655, 850, .9, 0, () => dog(p, { pose: 'lie', asleep: 1 }));
    p.at(240, 900, 1.45, 0, () => pam(p, { drop: 74, feet: [[60, 0], [84, 2]], side: 1, hands: [[14, -48], [92, -36]], eyes: 'shut', look: .6 }));
  },
  wind(p) {
    p.fill(wob(500, 380, 450, 330, 34, 20), '#cfe9ee', 0); cloud(p, 230, 210, 1); cloud(p, 790, 150, .8);
    p.fill('M20,640Q180,560 400,620Q620,540 980,630L985,800L15,800z', '#a9cf9b', 0);
    p.fill('M15,740Q300,690 560,730Q800,700 985,740Q990,930 880,945Q480,985 110,945Q0,925 15,740z', '#7fb36b', 0);
    kayak(p, 700, 915, 1.3, -5, '#d3432e'); heron(p, 800, 752, 1.4, 'down', true);
    feather(p, 560, 350, 1, 58); p.line('M436,470q44,-34 86,-8q30,18 8,36q-18,10 -22,-8M600,270q56,-34 112,-4', 3, '#6a9aa8');
    p.at(300, 885, 1.55, 0, () => pam(p, { hands: [[-58, -92], [84, -226]], look: .9, side: 1 }));
    p.at(115, 905, 1, 0, () => dog(p, { pose: 'sit', head: -16 }));
  },
  // The other path. These pages are painted right to the edge, with no bare paper left.
  wait(p) {
    p.fill(FULL, '#4a4a59', 0); win(p, 500, 250, '#6e7a96', 1); p.fill('M-20,900Q500,870 1020,900L1020,1020L-20,1020z', '#3c3b48', 0);
    pile(p, -60, 300, 960, x => -60 + Math.max(0, x - 150) * 1.5, 241, 1.15); pile(p, 700, 1060, 960, x => -60 + Math.max(0, 850 - x) * 1.5, 252, 1.15); p.tint('#171826', .62);
    p.fill(wob(500, 915, 215, 62, 4, 16), '#5a5d76', 0); thing(p, 'rope', 640, 940, 1.1); sketch(p, 368, 930, .95, -8, 1); p.tint('#171826', .22);
    p.at(505, 920, 1, 0, () => pam(p, { drop: 74, feet: [[52, 0], [76, 2]], side: 1, hands: [[26, -40], [50, -52]], tilt: 5, mouth: 'flat', look: -.7 }));
    p.word('you might need me', 700, 852, 30, -5, '#e9c98f', '#141526');
    whispers(p, 16, 73, (x, y) => x < 320 || x > 690 || y < 560, '#cfcbe0', '#141526', 34, [[700, 852]]);
    p.dusk('#1f2136', .38);
  },
  alone(p) {
    p.fill(FULL, '#20223a', 0);
    pile(p, -80, 330, 1040, x => -40 + Math.max(0, x) * .9, 181, 1.3); pile(p, 670, 1080, 1040, x => -40 + Math.max(0, 1000 - x) * .9, 192, 1.3); p.tint('#080913', .84);
    p.fill(wob(510, 838, 230, 68, 3, 16), '#1b1e34', 0); p.fill(ell(515, 842, 160, 40), '#2b3050', 0); sketch(p, 368, 868, .6, -10, 1); p.tint('#080913', .3);
    p.at(468, 850, .72, 0, () => pam(p, { drop: 74, feet: [[48, 0], [70, 2]], side: 1, hands: [[36, -46], [60, -58]], tilt: 12, mouth: 'sad', eyes: 'shut', look: .3, tear: 1 }));
    p.at(566, 853, .72, 0, () => dog(p, { pose: 'sit', head: 26, asleep: 1 }), true);
    whispers(p, 20, 83, (x, y) => Math.hypot(x - 510, (y - 800) * 1.5) > 270, '#4d5079', null, 32);
    p.dusk('#141835', .18);
  },
  love(p) {
    p.fill(wob(500, 480, 480, 455, 36, 24), '#2a3b74', 0); p.fill(ell(500, 420, 300), '#364a86', 0); p.fill(ell(500, 420, 238), '#ffeeb8', 0); p.fill(ell(410, 330, 34) + ell(610, 300, 22) + ell(600, 480, 30), '#f6dd99', 0);
    const r = rng(4); for (let i = 0; i < 42; i++) { const x = 60 + r() * 880, y = 60 + r() * 600; if (Math.hypot(x - 500, y - 420) > 310 && Math.hypot(x - 500, y - 480) < 430) star(p, x, y, .6 + r() * .9); }
    p.fill('M25,850Q500,640 975,850Q960,930 800,950Q500,985 200,950Q40,930 25,850z', '#2f6b5e', 0);
    p.at(655, 815, 1.65, 0, () => dog(p, { pose: 'sit', asleep: 1, head: 12 }), true); p.at(410, 810, 1.65, 5, () => pam(p, { drop: 74, feet: [[60, 2], [84, 4]], side: 1, hands: [[50, -52], [128, -112]], eyes: 'shut', look: .8 }));
    flower(p, 200, 890, .9); flower(p, 800, 890, .9, '#d77a92');
  },
  luck(p) {
    p.fill(wob(500, 790, 410, 150, 51, 16), '#f3ead2', 0); win(p, 500, 270, '#bfe3ea', 1.25);
    p.person(() => { heronStand(p, 528, 375, .78, true); p.line('M500,165v210M417,270h166', 6); });
    thing(p, 'rope', 500, 800, 1.5); sketch(p, 790, 850, 1.1, 8, 1);
    // Pam's two open hands, reaching in from the bottom of the page
    p.person(() => { for (const m of [-1, 1]) { const x = 500 + m * 118; p.limb(`M${500 + m * 215},1050Q${500 + m * 190},960 ${x + m * 8},912`, '#efb12c', 64); for (const [dx, y] of [[-24, 838], [-8, 826], [9, 828], [24, 842]]) p.limb(`M${x + dx * .7},884L${x + dx},${y}`, '#eeb98f', 14, 2.6); p.limb(`M${x - m * 16},900L${x - m * 44},872`, '#eeb98f', 15, 2.6); p.fill(ell(x, 892, 31, 32), '#eeb98f', 2.6); p.fill(ell(x, 886, 24, 24), '#eeb98f', 0); p.line(`M${x - 13},897q13,9 26,-2`, 2.4, '#c98b66'); } });
  }
};
function drawScene(name) { const p = new Pen(); SCENES[name](p); p.grain(7); return p; }
