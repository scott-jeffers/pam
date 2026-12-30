// Paint: the world as thousands of soft brush dabs that fly in and land on bare paper.
// The idea comes from github.com/scott-jeffers/pixelation, where each game pixel becomes a lit block of paint
// and the scenery paints itself onto canvas. Here the blocks are softened into storybook brush strokes.
const Paint = (() => {
  const VS = `
attribute vec2 at; attribute vec3 col; attribute vec4 rnd; attribute vec2 when;
uniform float t, px, shade; uniform vec3 touch; varying vec3 c; varying float a, ang, soft;
void main(){
  float k=clamp((t-when.x)/.75,0.,1.), f=pow(1.-k,3.), wob=rnd.w*6.283;
  vec2 dir=normalize(at-vec2(500.,520.)+.01), p=at;
  p+=f*(dir*(90.+260.*rnd.x)+vec2(-dir.y,dir.x)*(rnd.y-.5)*260.+vec2(0.,-60.));
  vec2 d=p-touch.xy; float push=touch.z*exp(-dot(d,d)/9000.);
  p+=normalize(d+.01)*push*(26.+50.*rnd.z); float lift=f*18.+push*16.;
  if(shade>.5)p+=vec2(1.6,2.4)+vec2(.8,1.)*lift;
  c=col; a=smoothstep(0.,.25,k); soft=shade; ang=when.y+f*5.*(rnd.z-.5)+push*(rnd.x-.5)*3.;
  gl_Position=vec4(p.x/500.-1.,1.-p.y/500.,0.,1.);
  gl_PointSize=(15.+9.*rnd.z)*(1.+.35*f)*px;
}`;
  const FS = `
precision mediump float; varying vec3 c; varying float a, ang, soft;
void main(){
  vec2 q=gl_PointCoord*2.-1.; float s=sin(ang),k=cos(ang); q=vec2(q.x*k+q.y*s,-q.x*s+q.y*k);
  float e=pow(abs(q.x)/.94,2.6)+pow(abs(q.y)/.56,2.6), m=1.-smoothstep(.78,1.,e);
  if(m<.01)discard;
  if(soft>.5){float o=m*a*.20;gl_FragColor=vec4(vec3(.16,.10,.18)*o,o);return;}
  float hair=sin(q.y*34.+q.x*2.)*.028, light=.075*smoothstep(.35,.95,e)*(-q.y*k-q.x*s>0.?1.:-1.);
  gl_FragColor=vec4(clamp(c*(1.+hair+light),0.,1.)*m*a,m*a);
}`;
  let gl, prog, loc = {}, buf, count = 0, ok = false;
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = SIZE;
  function init() {
    gl = canvas.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false });
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
    buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    [['at', 2, 0], ['col', 3, 2], ['rnd', 4, 5], ['when', 2, 9]].forEach(([n, size, off]) => { const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 44, off * 4); });
    for (const n of ['t', 'px', 'shade', 'touch']) loc[n] = gl.getUniformLocation(prog, n);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.viewport(0, 0, SIZE, SIZE); ok = true;
  }
  try { init(); } catch (e) { console.warn('Painting without brush dabs:', e); }
  // Phones may drop the graphics context while the book is in the background. Pick up where we left off.
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; });
  canvas.addEventListener('webglcontextrestored', () => { try { init(); } catch (e) { return; } if (show && ok) { load(show.data); show.still = true; wake(); } });
  function load(data) { gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); count = data.length / 11; }

  // Turn a scene's flat color into dabs: position, color, four random numbers, landing time and angle
  function dabs(pen) {
    const r = rng(99), px = pen.C.getImageData(0, 0, 500, 500).data, list = [], step = 6.6;  // list is flat: 11 numbers per dab
    const swirl = (x, y) => Math.sin(x * .0061 + 1.3) * .8 + Math.sin(y * .0083 + x * .003) * .8;
    for (let gy = 0; gy < 1000; gy += step) for (let gx = 0; gx < 1000; gx += step) {
      let x = gx + (r() - .5) * step * 1.5, y = gy + (r() - .5) * step * 1.5;
      const i = ((Math.min(499, Math.max(0, y / 2 | 0))) * 500 + Math.min(499, Math.max(0, x / 2 | 0))) * 4;
      if (px[i + 3] < 128) continue;
      let c = [px[i] / 255, px[i + 1] / 255, px[i + 2] / 255]; const q = r(), l = 1 + (r() - .5) * .15;
      const lit = Math.min(1, .12 + 1.5 * (c[0] * .3 + c[1] * .59 + c[2] * .11)), mix = (b, k) => c = c.map((v, n) => v + (b[n] * lit - v) * k); // stray colors stay dim on dark pages
      if (q < .06) mix([1, .62, .45], .26); else if (q < .14) mix([1, .95, .82], .3); else if (q < .20) mix([.35, .27, .62], .2); else if (q < .25) mix([c[1], c[2], c[0]], .16);
      if (r() < .012) { const a = r() * 6.3, k = 20 + r() * 40; x += Math.cos(a) * k; y += Math.sin(a) * k; }
      const far = Math.hypot(x - 500, y - 520) / 700;
      list.push(x, y, Math.min(1, c[0] * l), Math.min(1, c[1] * l), Math.min(1, c[2] * l), r(), r(), r(), r(), .15 + far * 1.5 + r() * .45, swirl(x, y) + (r() - .5) * .7);
    }
    const all = new Float32Array(list), n = all.length / 11, hold = new Float32Array(11);
    for (let i = n - 1; i > 0; i--) { const j = r() * (i + 1) | 0; hold.set(all.subarray(i * 11, i * 11 + 11)); all.copyWithin(i * 11, j * 11, j * 11 + 11); all.set(hold, j * 11); }
    return all;
  }

  const END = 3.1;          // seconds until the last dab has landed
  let show = null;          // { pen, g, start, touch }
  function frame(t) {
    const { pen, g, touch } = show, ease = (a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SIZE, SIZE); g.globalAlpha = 1;
    if (ok) {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(loc.t, t); gl.uniform1f(loc.px, SIZE / 1000); gl.uniform3f(loc.touch, touch.x, touch.y, touch.k);
      for (const s of [1, 0]) { gl.uniform1f(loc.shade, s); gl.drawArrays(gl.POINTS, 0, count); }
      if (pen.under) { g.globalAlpha = ease(.9, 2.4); g.drawImage(pen.C.canvas, 0, 0, SIZE, SIZE); g.globalAlpha = 1; } // no bare paper on dark pages
      g.drawImage(canvas, 0, 0);
    } else g.drawImage(pen.C.canvas, 0, 0, SIZE, SIZE);
    g.globalAlpha = ease(1.1, 2.4); g.drawImage(pen.I.canvas, 0, 0);
    g.globalAlpha = ease(0, .5); g.drawImage(pen.F.canvas, 0, 0); g.globalAlpha = 1;
  }
  let raf = 0;
  function tick(now) {
    raf = 0; if (!show) return;
    const t = show.still ? 99 : (now - show.start) / 1000, T = show.touch;
    T.k += ((T.on ? 1 : 0) - T.k) * .12; if (T.k < .004) T.k = 0;
    frame(Math.max(0, t)); if (t < END || T.k || T.on) wake();
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  const cache = new Map();
  function get(name) {
    if (!cache.has(name)) { const pen = drawScene(name); cache.set(name, { pen, data: null }); if (cache.size > 4) cache.delete(cache.keys().next().value); }
    return cache.get(name);
  }
  function full(name) { const s = get(name); if (!s.data) s.data = dabs(s.pen); return s; }
  return {
    // Prepare the next picture in two short steps, so the page never hitches
    ready(name) { get(name); setTimeout(() => full(name), 60); },
    // Paint a scene into a page's canvas. still = show it finished, with no motion.
    start(name, target, { still = false, delay = 0 } = {}) {
      const { pen, data } = full(name); target.width = target.height = SIZE;
      if (ok) load(data);
      show = { pen, data, g: target.getContext('2d'), start: performance.now() + delay, still, touch: { x: 0, y: 0, k: 0, on: false }, target };
      if (still) frame(99); else wake();
    },
    // Finish the current picture at once, before its page is lifted
    settle() { if (show) { show.touch.k = 0; show.touch.on = false; show.still = true; frame(99); show = null; } },
    stir(target, x, y, on) { if (!show || show.target !== target) return; const T = show.touch; if (on) { T.x = x; T.y = y; } T.on = on; wake(); }
  };
})();
