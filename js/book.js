// Book: lays out the pages and turns them by button, key, swipe or drag.
{
  const $ = id => document.getElementById(id), book = $('book'), last = STORY.length - 1;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const fromHash = () => { const n = parseInt(location.hash.replace(/^#p/, ''), 10); return n >= 1 && n <= last + 1 ? n - 1 : 0; };
  let at = fromHash(), wide, turn = null;
  const el = (cls, parent) => { const e = document.createElement('div'); e.className = cls; if (parent) parent.append(e); return e; };

  function words(i, face) {
    const s = STORY[i], box = el('words', face);
    if (s.title) { const h = document.createElement(i ? 'h2' : 'h1'); h.textContent = s.title; box.append(h); }
    for (const t of s.text) { const p = document.createElement('p'); p.textContent = t; box.append(p); }
    if (i && i < last) { const n = el('num', face); n.textContent = i; }
  }
  function picture(i, face) { const c = document.createElement('canvas'); c.className = 'pic'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', STORY[i].say); face.append(c); return c; }
  // kind: 'words' (left page), 'pic' (right page) or 'both' (a phone page)
  function page(i, kind, cls) { const f = el('page ' + kind + ' ' + cls), { paper, ink } = STORY[i]; let c = null; if (paper) f.style.background = paper; if (ink) f.style.color = ink; if (kind !== 'words') c = picture(i, f); if (kind !== 'pic') words(i, f); return { f, c, i }; }

  let left, right;     // what is lying open now
  function lay() {
    wide = innerWidth / innerHeight > 1.1; document.body.classList.toggle('wide', wide);
    turn = null; Paint.settle(); book.replaceChildren(); left = null;
    if (wide) { left = page(at, 'words', 'l'); book.append(left.f); }
    right = page(at, wide ? 'pic' : 'both', 'r'); book.append(right.f);
    Paint.start(STORY[at].scene, right.c, { still: calm.matches }); mark();
  }
  function mark() {
    document.body.style.background = STORY[at].table; $('theme').content = STORY[at].table; $('back').disabled = at === 0; $('next').disabled = at === last;
    $('where').textContent = at === 0 ? 'Cover' : at === last ? 'The end' : `${at} of ${last - 1}`; $('fill').style.width = 100 * at / last + '%';
    $('say').textContent = [STORY[at].title, ...STORY[at].text, STORY[at].say].filter(Boolean).join(' ');
    try { history.replaceState(null, '', '#p' + (at + 1)); } catch (e) {}
    setTimeout(() => { if (!turn && at < last) Paint.ready(STORY[at + 1].scene); }, 900);
  }

  // Lift a page. The leaf carries one page on its front and the next on its back.
  function lift(dir) {
    const to = at + dir; if (turn || to < 0 || to > last) return false;
    Paint.settle(); const fwd = dir > 0, leaf = el('leaf'), T = turn = { dir, to, leaf, v: 0 };
    if (fwd) {
      T.right = page(to, wide ? 'pic' : 'both', 'r'); book.insertBefore(T.right.f, right.f);
      leaf.append(right.f); right.f.classList.add('front');
      if (wide) { T.left = page(to, 'words', 'l'); T.left.f.classList.add('rear'); leaf.append(T.left.f); } else el('page blank rear', leaf);
      Paint.start(STORY[to].scene, T.right.c, { still: calm.matches, delay: 260 });
    } else {
      T.right = page(to, wide ? 'pic' : 'both', 'r'); T.right.f.classList.add('front'); leaf.append(T.right.f);
      if (wide) { T.left = page(to, 'words', 'l'); book.insertBefore(T.left.f, book.firstChild); left.f.classList.add('rear'); leaf.append(left.f); } else el('page blank rear', leaf);
      Paint.start(STORY[to].scene, T.right.c, { still: true });
    }
    el('dim front', leaf); el('dim rear', leaf); book.append(leaf); bend(0); return true;
  }
  function bend(v) {
    const T = turn; T.v = v; const k = T.dir > 0 ? v : 1 - v;
    T.leaf.style.transform = `rotateY(${-180 * k}deg) skewY(${-2.2 * Math.sin(Math.PI * k)}deg)`; T.leaf.style.setProperty('--dim', Math.sin(Math.PI * k) * .15);
  }
  function drop(done) {
    const T = turn, scene = i => STORY[i].scene; turn = null;
    if (done) {
      if (left && left !== T.left) left.f.remove(); if (right !== T.right) right.f.remove();
      left = T.left || null; right = T.right; at = T.to;
    } else {
      if (T.left) T.left.f.remove(); T.right.f.remove();
      Paint.start(scene(at), right.c, { still: true });
    }
    for (const x of [left, right]) if (x) { x.f.classList.remove('front', 'rear'); if (x.f.parentNode !== book) book.append(x.f); }
    T.leaf.remove(); mark();
  }
  function run(done) {
    const T = turn, from = T.v, goal = done ? 1 : 0, ms = calm.matches ? 0 : 950 * Math.max(.25, Math.abs(goal - from)), t0 = performance.now(); T.busy = true;
    if (done) document.body.style.background = STORY[T.to].table;
    const step = now => { if (turn !== T) return; const k = ms ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1, e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; bend(from + (goal - from) * e); k < 1 ? requestAnimationFrame(step) : drop(done); };
    step(t0);
  }
  const go = dir => { if (lift(dir)) run(true); };

  $('next').onclick = () => go(1); $('back').onclick = () => go(-1);
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && e.target === document.body)) { e.preventDefault(); go(1); }
    if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1); }
    if (e.key === 'Home' && !turn) { at = 0; lay(); }
  });

  // Drag a page over, or brush a finger across the picture to stir the paint
  let grab = null;
  const spot = e => { const b = right.c.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 1000, (e.clientY - b.top) / b.height * 1000]; };
  book.addEventListener('pointerdown', e => { if (e.button) return; grab = { x: e.clientX, y: e.clientY, t: e.timeStamp }; book.setPointerCapture(e.pointerId); if (!turn && !calm.matches) Paint.stir(right.c, ...spot(e), true); });
  book.addEventListener('pointermove', e => {
    if (!grab) { if (e.pointerType === 'mouse' && !turn && !calm.matches) { const [x, y] = spot(e); Paint.stir(right.c, x, y, x > 0 && x < 1000 && y > 0 && y < 1000); } return; }
    const dx = e.clientX - grab.x, dir = dx < 0 ? 1 : -1;
    if (!grab.turn) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - grab.y)) return; if (!lift(dir)) return; grab.turn = turn; grab.dir = dir; }
    if (turn === grab.turn && !turn.busy) bend(Math.min(1, Math.max(0, -dx * grab.dir / (book.clientWidth * (wide ? .8 : .95)))));
  });
  const let_go = e => { const g = grab; grab = null; if (right) Paint.stir(right.c, 0, 0, false); if (g && g.turn && turn === g.turn && !turn.busy) run(e.type !== 'pointercancel' && (turn.v > .35 || (e.timeStamp - g.t < 350 && turn.v > .04))); };
  book.addEventListener('pointerup', let_go); book.addEventListener('pointercancel', let_go);
  book.addEventListener('pointerleave', () => { if (!grab && right) Paint.stir(right.c, 0, 0, false); });

  let again = 0; addEventListener('resize', () => { if ((innerWidth / innerHeight > 1.1) !== wide) { clearTimeout(again); again = setTimeout(lay, 120); } });
  addEventListener('hashchange', () => { const n = fromHash(); if (n !== at) { at = n; lay(); } });
  lay();
}
