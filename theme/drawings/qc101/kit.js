/* The drawings in 3D of Quantum Computing 101. What they all share is here: a small 3D renderer on a flat
   canvas (a camera with perspective, and dragging turns it), the states of up to 4 qubits, and what is built on
   the two: Bloch (one qubit as a sphere), Bars (amplitudes or chances as bars), Register (several qubits, a sphere
   each, and the bars), Circuit (the circuit with the gate that is being applied marked), and Plane (a flat plane
   with arrows on it).
   A figure is a list of moves, and each move is written the way I would act it out: turn this arrow, wait a little,
   say what happened. The clock behind all of them stands still until an arrow under the figure is pressed.
   scenes/room.js lets it run. */
const QC = (() => {
  'use strict';
  const TAU = Math.PI * 2, S2 = Math.SQRT1_2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = u => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

  /* ---------- colors: each name here is a color of the board in theme/machines.css ---------- */
  const TOK = { ink: 'ink', 'ink-2': 'ink2', 'ink-3': 'ink3', line: 'line', panel: 'panel', surface: 'surface', on: 'onmetal', 'gold-bright': 'gold',
    ice: 'ice', 'ice-strong': 'ice-strong', heat: 'heat', violet: 'violet', green: 'green', metal: 'metal', sphere: 'sphere', 'ax-x': 'ax-x', 'ax-y': 'ax-y', 'ax-z': 'ax-z' };
  const col = {};
  function readColors(el) {
    const cs = getComputedStyle(el);
    for (const t in TOK) col[t] = cs.getPropertyValue('--c-' + TOK[t]).trim() || '#888';
  }

  /* ---------- chance, but the same chances every time, so that a step looks the same when you come back to it ---------- */
  let dice = 7;
  const seed = name => { dice = 7; for (const ch of name) dice = Math.imul(dice, 31) + ch.charCodeAt(0) | 0; };
  const chance = () => {
    dice = dice + 0x6D2B79F5 | 0; let t = dice;
    t = Math.imul(t ^ t >>> 15, 1 | t); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  /* ---------- vectors ---------- */
  const V = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    len: a => Math.hypot(a[0], a[1], a[2]),
    norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    lerp: (a, b, f) => [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)],
    /* rotate v about unit axis n by angle (right-hand rule) */
    rot: (v, n, ang) => {
      const c = Math.cos(ang), s = Math.sin(ang), d = V.dot(n, v), x = V.cross(n, v);
      return [v[0] * c + x[0] * s + n[0] * d * (1 - c), v[1] * c + x[1] * s + n[1] * d * (1 - c), v[2] * c + x[2] * s + n[2] * d * (1 - c)];
    },
    /* a unit vector perpendicular to n */
    perp: n => { const a = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]; return V.norm(V.cross(n, a)); },
  };

  /* ---------- complex numbers as [re, im] ---------- */
  const Cx = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    scale: (a, s) => [a[0] * s, a[1] * s],
    conj: a => [a[0], -a[1]],
    abs2: a => a[0] * a[0] + a[1] * a[1],
    abs: a => Math.hypot(a[0], a[1]),
    arg: a => Math.atan2(a[1], a[0]),
    polar: (r, t) => [r * Math.cos(t), r * Math.sin(t)],
  };
  const c = (re, im) => [re, im || 0];

  /* ---------- gates: 2x2 complex matrices [[a,b],[c,d]] ---------- */
  const m2 = (a, b, cc, d) => [[a, b], [cc, d]];
  const G = {
    I: m2(c(1), c(0), c(0), c(1)),
    X: m2(c(0), c(1), c(1), c(0)),
    Y: m2(c(0), c(0, -1), c(0, 1), c(0)),
    Z: m2(c(1), c(0), c(0), c(-1)),
    H: m2(c(S2), c(S2), c(S2), c(-S2)),
    S: m2(c(1), c(0), c(0), c(0, 1)),
    Sdg: m2(c(1), c(0), c(0), c(0, -1)),
    T: m2(c(1), c(0), c(0), Cx.polar(1, Math.PI / 4)),
    Tdg: m2(c(1), c(0), c(0), Cx.polar(1, -Math.PI / 4)),
    SX: m2(c(0.5, 0.5), c(0.5, -0.5), c(0.5, -0.5), c(0.5, 0.5)),
  };
  G.RX = t => m2(c(Math.cos(t / 2)), c(0, -Math.sin(t / 2)), c(0, -Math.sin(t / 2)), c(Math.cos(t / 2)));
  G.RY = t => m2(c(Math.cos(t / 2)), c(-Math.sin(t / 2)), c(Math.sin(t / 2)), c(Math.cos(t / 2)));
  G.RZ = t => m2(Cx.polar(1, -t / 2), c(0), c(0), Cx.polar(1, t / 2));
  G.P = t => m2(c(1), c(0), c(0), Cx.polar(1, t));
  G.U = (th, ph, la) => m2(c(Math.cos(th / 2)), Cx.mul(Cx.polar(1, la), c(-Math.sin(th / 2))),
    Cx.mul(Cx.polar(1, ph), c(Math.sin(th / 2))), Cx.mul(Cx.polar(1, ph + la), c(Math.cos(th / 2))));
  const gateOf = g => typeof g === 'string' ? G[g] : g;

  /* axis and angle of the Bloch-sphere rotation a 2x2 unitary performs (shortest way round) */
  function axisAngle(U) {
    U = gateOf(U);
    const det = Cx.sub(Cx.mul(U[0][0], U[1][1]), Cx.mul(U[0][1], U[1][0]));
    const r = Math.sqrt(Cx.abs(det)), half = Cx.arg(det) / 2, inv = Cx.polar(1 / r, -half);
    const a = Cx.mul(U[0][0], inv), b = Cx.mul(U[1][0], inv);
    const s = Math.hypot(a[1], b[0], b[1]);
    if (s < 1e-9) return { axis: [0, 0, 1], angle: 0 };
    let axis = [-b[1] / s, b[0] / s, -a[1] / s], angle = 2 * Math.atan2(s, a[0]);
    if (angle > Math.PI + 1e-9) { angle = TAU - angle; axis = V.mul(axis, -1); }
    return { axis: V.norm(axis), angle };
  }

  /* the SU(2) matrix that turns the Bloch sphere by angle th about unit axis n */
  function su2(n, th) {
    const co = Math.cos(th / 2), si = Math.sin(th / 2);
    return [[c(co, -n[2] * si), c(-n[1] * si, -n[0] * si)], [c(n[1] * si, -n[0] * si), c(co, n[2] * si)]];
  }
  const mv2 = (U, v) => [Cx.add(Cx.mul(U[0][0], v[0]), Cx.mul(U[0][1], v[1])), Cx.add(Cx.mul(U[1][0], v[0]), Cx.mul(U[1][1], v[1]))];

  /* ---------- states ---------- */
  const ket = (n, idx) => { const s = Array.from({ length: 1 << n }, () => c(0)); s[idx || 0] = c(1); return s; };
  const normState = s => { const t = Math.sqrt(s.reduce((a, z) => a + Cx.abs2(z), 0)) || 1; return s.map(z => Cx.scale(z, 1 / t)); };
  /* apply a 2x2 gate to qubit k (k = 0 is the rightmost bit, as Qiskit writes it) */
  function apply1(s, U, k) {
    U = gateOf(U); const out = s.slice(), bit = 1 << k;
    for (let i = 0; i < s.length; i++) if (!(i & bit)) {
      const j = i | bit, a = s[i], b = s[j];
      out[i] = Cx.add(Cx.mul(U[0][0], a), Cx.mul(U[0][1], b));
      out[j] = Cx.add(Cx.mul(U[1][0], a), Cx.mul(U[1][1], b));
    }
    return out;
  }
  /* controlled gate: controls is an array of qubit indices that must all be 1 */
  function applyC(s, U, controls, t) {
    U = gateOf(U); const out = s.slice(), bit = 1 << t, cm = controls.reduce((m, q) => m | (1 << q), 0);
    for (let i = 0; i < s.length; i++) if (!(i & bit) && (i & cm) === cm) {
      const j = i | bit, a = s[i], b = s[j];
      out[i] = Cx.add(Cx.mul(U[0][0], a), Cx.mul(U[0][1], b));
      out[j] = Cx.add(Cx.mul(U[1][0], a), Cx.mul(U[1][1], b));
    }
    return out;
  }
  function applySwap(s, a, b) {
    const out = s.slice();
    for (let i = 0; i < s.length; i++) {
      const ba = (i >> a) & 1, bb = (i >> b) & 1;
      if (ba !== bb) { const j = i ^ (1 << a) ^ (1 << b); out[j] = s[i]; }
    }
    return out;
  }
  /* the Bloch vector of qubit k on its own (shorter than 1 when it is entangled) */
  function blochOf(s, k) {
    const bit = 1 << k; let x = 0, y = 0, z = 0;
    for (let i = 0; i < s.length; i++) {
      if (i & bit) { z -= Cx.abs2(s[i]); continue; }
      const j = i | bit, a = s[i], b = s[j];
      z += Cx.abs2(a);
      const ab = Cx.mul(Cx.conj(a), b); /* a* b */
      x += 2 * ab[0]; y += 2 * ab[1];
    }
    return [x, y, z];
  }
  const probs = s => s.map(Cx.abs2);
  /* a one-qubit state from a Bloch vector (global phase chosen so the |0> amplitude is real) */
  function stateFromBloch(v) {
    const r = V.len(v); if (r < 1e-9) return [c(S2), c(S2)];
    const th = Math.acos(clamp(v[2] / r, -1, 1)), ph = Math.hypot(v[0], v[1]) < 1e-6 ? 0 : Math.atan2(v[1], v[0]);
    return [c(Math.cos(th / 2)), Cx.polar(Math.sin(th / 2), ph)];
  }
  const blochAngles = v => { const r = V.len(v) || 1; return { theta: Math.acos(clamp(v[2] / r, -1, 1)), phi: Math.atan2(v[1], v[0]) }; };
  function sample(s) { let u = chance(), acc = 0; for (let i = 0; i < s.length; i++) { acc += Cx.abs2(s[i]); if (u <= acc) return i; } return s.length - 1; }
  function collapse(s, k, bitVal) {
    const bit = 1 << k; const out = s.map((z, i) => (((i & bit) ? 1 : 0) === bitVal ? z : c(0)));
    return normState(out);
  }

  /* ---------- number formatting ---------- */
  const r3 = x => { const v = Math.abs(x) < 0.004 ? 0 : Math.round(x * 1000) / 1000; return Object.is(v, -0) ? 0 : v; };
  const num = (x, d) => { d = d === undefined ? 3 : d; let t = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); t = t.replace(/\.?0+$/, ''); if (t === '-0') t = '0'; return t.replace('-', '−'); };
  function fmtC(z, d) {
    d = d === undefined ? 3 : d; const re = r3(z[0]), im = r3(z[1]);
    if (Math.abs(im) < 4e-3) return num(re, d);
    if (Math.abs(re) < 4e-3) return (Math.abs(Math.abs(im) - 1) < 5e-4 ? (im < 0 ? '−' : '') : num(im, d)) + 'i';
    return num(re, d) + (im < 0 ? ' − ' : ' + ') + num(Math.abs(im), d) + 'i';
  }
  const pct = (x, d) => (100 * x).toFixed(d || 0) + '%';
  const deg = rad => Math.round(rad * 180 / Math.PI) + '°';
  const ketLabel = (i, n) => '|' + i.toString(2).padStart(n, '0') + '⟩';

  /* ---------- time: it only goes on while a step is shown ---------- */
  const views = new Set();
  let now = 0, waiting = new Set();
  const during = (ms, fn) => new Promise(done => waiting.add({ from: now, till: now + ms, ms, fn, done }));
  const tween = (ms, fn) => { if (ms > 0) return during(ms, fn); fn(1); return Promise.resolve(); };
  const sleep = ms => during(api.pause(ms), null);      /* a pause between two moves */
  const run = ms => during(ms, null);                   /* no pause: the drawing goes on by itself for that long */
  /* let everything that was waiting for something that is over now go on */
  const settle = async () => { for (let i = 0; i < 80; i++) await null; };
  async function tick(ms) {
    const end = now + ms;
    await settle();
    for (;;) {
      let first = null;
      for (const w of waiting) if (w.till <= end && (!first || w.till < first.till)) first = w;
      if (!first) break;
      now = first.till; waiting.delete(first);
      if (first.fn) first.fn(1);
      first.done(); await settle();
    }
    now = end;
    for (const w of waiting) if (w.fn) w.fn((now - w.from) / w.ms);
    for (const v of views) v.pass(now / 1000, ms / 1000);
  }
  const paint = () => { for (const v of views) v.render(); };
  const moving = () => [...waiting].some(w => w.fn);
  const sizes = new ResizeObserver(() => { for (const v of views) if (v.host.clientWidth !== v.wide) { v._resize(); v.render(); } });
  let turned = [];                           /* how the reader has turned each of the views, kept when the drawing starts again */

  /* ---------- View3D: a perspective camera drawing onto a 2D canvas ---------- */
  class View3D {
    /* host: an element; the canvas fills its width. opts: aspect (w/h), yaw, pitch (radians), dist, zoom,
       center [fx, fy] where the target sits on screen (0..1), draw(view, t) */
    constructor(host, opts) {
      opts = opts || {};
      this.host = host; this.opts = opts;
      this.canvas = document.createElement('canvas');
      this.canvas.className = 'qc-canvas';
      this.canvas.setAttribute('role', 'img');
      this.canvas.setAttribute('aria-label', opts.label || host.getAttribute('data-label') || '3D figure');
      host.appendChild(this.canvas);
      this.ctx = this.canvas.getContext('2d');
      this.aspect = opts.aspect || 16 / 9;
      this.n = views.size;                     /* the first view of the figure, the second, ... */
      [this.yaw, this.pitch] = turned[this.n] || this._home();
      this.dist = opts.dist || 6; this.zoom = opts.zoom || 1; this.target = opts.target || [0, 0, 0];
      this.center = opts.center || [0.5, 0.5];
      this.draw = opts.draw || (() => {}); this.onTick = opts.onTick || null;
      this.dirty = true; this.t = 0;
      this.faces = [];
      this._resize(); this._bindDrag();
      views.add(this); sizes.observe(host);
    }
    _home() { const o = this.opts; return [o.yaw !== undefined ? o.yaw : 0.42, o.pitch !== undefined ? o.pitch : 0.36]; }
    _resize() {
      this.wide = this.host.clientWidth;
      const w = Math.max(80, this.wide || 600);
      if (this.opts.sizes) { Object.assign(this.opts, this.opts.sizes(w)); this.aspect = this.opts.aspect; this.center = this.opts.center; }
      const asp = (this.opts.aspectNarrow && w < 520) ? this.opts.aspectNarrow : this.aspect, h = Math.min(Math.round(w / asp), this.opts.tall || 430);
      this.k = w < 110 ? 0.92 : clamp(0.75 + w / 1300, 1.08, 1.34);      /* on a wide board letters and lines are a little bigger */
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.w = w; this.h = h;
      this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const fit = this.opts.fit;
      this.unit = (fit ? Math.min(w / (2 * fit[0]), h / fit[1]) : Math.min(w, h * 1.25) * 0.2) * this.zoom;
      this.dirty = true;
    }
    _bindDrag() {
      const cv = this.canvas; let px = 0, py = 0, id = null;
      cv.style.touchAction = 'pan-y';
      cv.addEventListener('pointerdown', e => { id = e.pointerId; px = e.clientX; py = e.clientY; cv.setPointerCapture(id); cv.classList.add('grab'); });
      cv.addEventListener('pointermove', e => {
        if (e.pointerId !== id) return;
        this.yaw -= (e.clientX - px) * 0.008; this.pitch = clamp(this.pitch + (e.clientY - py) * 0.006, -1.35, 1.35);
        px = e.clientX; py = e.clientY; turned[this.n] = [this.yaw, this.pitch]; this.render();
      });
      const up = e => { if (e.pointerId !== id) return; id = null; cv.classList.remove('grab'); };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
      cv.addEventListener('dblclick', () => { delete turned[this.n]; [this.yaw, this.pitch] = this._home(); this.render(); });
    }
    _camera() {
      const cp = Math.cos(this.pitch), d = [cp * Math.cos(this.yaw), cp * Math.sin(this.yaw), Math.sin(this.pitch)];
      this.cam = V.add(this.target, V.mul(d, this.dist));
      this.f = V.mul(d, -1);
      this.r = V.norm(V.cross(this.f, [0, 0, 1]));
      this.u = V.cross(this.r, this.f);
    }
    /* project a world point: returns screen x, y, depth d (bigger = farther) and scale s */
    P(p) {
      const q = V.sub(p, this.cam), d = Math.max(0.2, V.dot(q, this.f)), s = this.dist / d;
      return { x: this.w * this.center[0] + V.dot(q, this.r) * s * this.unit, y: this.h * this.center[1] - V.dot(q, this.u) * s * this.unit, d, s };
    }
    depth(p) { return V.dot(V.sub(p, this.cam), this.f); }
    pass(t, dt) { this.t = t; if (this.onTick) this.onTick(t, dt); }
    render() { this._camera(); const g = this.ctx; g.clearRect(0, 0, this.w, this.h); this.faces.length = 0; this.draw(this, this.t); this.flush(); this.dirty = false; }
    /* ---- drawing primitives (world coordinates, z up) ---- */
    _stroke(st) {
      const g = this.ctx; g.strokeStyle = st.color || col['ink-2']; g.lineWidth = (st.width || 1.5) * this.k;
      g.globalAlpha = st.alpha !== undefined ? st.alpha : 1; g.setLineDash(st.dash || []); g.lineCap = 'round'; g.lineJoin = 'round';
    }
    line(a, b, st) { st = st || {}; const A = this.P(a), B = this.P(b), g = this.ctx; this._stroke(st); g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(B.x, B.y); g.stroke(); g.globalAlpha = 1; g.setLineDash([]); }
    poly(pts, st) {
      st = st || {}; if (pts.length < 2) return; const g = this.ctx; this._stroke(st); g.beginPath();
      pts.forEach((p, i) => { const P = this.P(p); if (i) g.lineTo(P.x, P.y); else g.moveTo(P.x, P.y); });
      if (st.closed) g.closePath();
      if (st.fill) { g.fillStyle = st.fill; g.globalAlpha = st.fillAlpha !== undefined ? st.fillAlpha : 0.2; g.fill(); g.globalAlpha = st.alpha !== undefined ? st.alpha : 1; }
      if (st.color !== 'none') g.stroke(); g.globalAlpha = 1; g.setLineDash([]);
    }
    circlePts(center, normal, radius, n) {
      n = n || 72; const u = V.perp(normal), w = V.cross(V.norm(normal), u), pts = [];
      for (let i = 0; i <= n; i++) { const a = i / n * TAU; pts.push(V.add(center, V.add(V.mul(u, Math.cos(a) * radius), V.mul(w, Math.sin(a) * radius)))); }
      return pts;
    }
    /* a curve split into front and back halves around a reference depth (for wire spheres) */
    polyFB(pts, refP, front, back) {
      const ref = this.depth(refP); let run = [], isBack = null;
      const flush = () => { if (run.length > 1) this.poly(run, isBack ? back : front); };
      for (let i = 0; i < pts.length; i++) {
        const b = this.depth(pts[i]) > ref + 1e-6;
        if (isBack === null) isBack = b;
        if (b !== isBack) { run.push(pts[i]); flush(); run = [pts[i]]; isBack = b; } else run.push(pts[i]);
      }
      flush();
    }
    arrow(a, b, st) {
      st = st || {}; const A = this.P(a), B = this.P(b), g = this.ctx, k = this.k, w = st.width || 3;
      const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy);
      this._stroke({ color: st.color, width: w, alpha: st.alpha, dash: st.dash });
      if (L < 6 * k) { g.beginPath(); g.arc(B.x, B.y, w * 1.4 * k, 0, TAU); g.fillStyle = st.color || col['ink']; g.fill(); g.globalAlpha = 1; return; }
      const hl = Math.min((st.head || 13) * k, L * 0.45), ux = dx / L, uy = dy / L, bx = B.x - ux * hl, by = B.y - uy * hl;
      g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(bx + ux * 1, by + uy * 1); g.stroke();
      g.setLineDash([]); g.beginPath(); g.moveTo(B.x, B.y); g.lineTo(bx - uy * hl * 0.45, by + ux * hl * 0.45); g.lineTo(bx + uy * hl * 0.45, by - ux * hl * 0.45); g.closePath();
      g.fillStyle = st.color || col['ink']; g.fill(); g.globalAlpha = 1;
    }
    /* an immediately drawn flat polygon (not depth sorted) */
    quad(pts, st) {
      st = st || {}; const g = this.ctx; g.beginPath(); pts.forEach((p, i) => { const P = this.P(p); if (i) g.lineTo(P.x, P.y); else g.moveTo(P.x, P.y); }); g.closePath();
      g.globalAlpha = st.alpha !== undefined ? st.alpha : 1; if (st.fill) { g.fillStyle = st.fill; g.fill(); }
      if (st.stroke) { g.strokeStyle = st.stroke; g.lineWidth = st.width || 1; g.setLineDash(st.dash || []); g.stroke(); g.setLineDash([]); } g.globalAlpha = 1;
    }
    dot(p, rPx, color, alpha) { const P = this.P(p), g = this.ctx; g.globalAlpha = alpha === undefined ? 1 : alpha; g.beginPath(); g.arc(P.x, P.y, rPx * this.k, 0, TAU); g.fillStyle = color || col['ink']; g.fill(); g.globalAlpha = 1; }
    /* a shaded ball of world radius r */
    ball(p, r, color, alpha) {
      const P = this.P(p), g = this.ctx, R = Math.max(1.5, r * P.s * this.unit);
      const gr = g.createRadialGradient(P.x - R * 0.35, P.y - R * 0.4, R * 0.1, P.x, P.y, R);
      gr.addColorStop(0, mixWhite(color, 0.55)); gr.addColorStop(0.55, color); gr.addColorStop(1, shade(color, 0.55));
      g.globalAlpha = alpha === undefined ? 1 : alpha; g.beginPath(); g.arc(P.x, P.y, R, 0, TAU); g.fillStyle = gr; g.fill(); g.globalAlpha = 1;
      return { P, R };
    }
    size(font) { return font.replace(/[\d.]+(?=px)/, n => (n * this.k).toFixed(1)); }
    /* text at a world point, offset in pixels */
    text(p, str, st) {
      st = st || {}; const P = this.P(p), g = this.ctx;
      g.font = this.size(st.font || '500 13px ' + FONT); g.fillStyle = st.color || col['ink-2']; g.textAlign = st.align || 'center'; g.textBaseline = st.base || 'middle';
      g.globalAlpha = st.alpha !== undefined ? st.alpha : 1;
      const half = st.keep ? g.measureText(str).width / 2 + 3 : 0, at = P.x + (st.dx || 0) * this.k, x = half ? clamp(at, half, this.w - half) : at, y = P.y + (st.dy || 0) * this.k;
      if (st.halo !== false) { g.lineWidth = 3.5 * this.k; g.strokeStyle = col['surface']; g.lineJoin = 'round'; g.strokeText(str, x, y); }
      g.fillText(str, x, y); g.globalAlpha = 1;
      return { x, y };
    }
    /* screen-space text (pixels), for titles and readouts drawn on the canvas */
    label(x, y, str, st) {
      st = st || {}; const g = this.ctx; g.font = this.size(st.font || '500 13px ' + FONT); g.fillStyle = st.color || col['ink-2'];
      g.textAlign = st.align || 'left'; g.textBaseline = st.base || 'middle'; g.globalAlpha = st.alpha !== undefined ? st.alpha : 1;
      const lines = ['']; for (const w of str.split(' ')) { const n = lines.length - 1, next = lines[n] ? lines[n] + ' ' + w : w; if (lines[n] && !st.align && x + g.measureText(next).width > this.w - 3) lines.push(w); else lines[n] = next; }
      lines.forEach((s, i) => g.fillText(s, x, y + 16 * this.k * i)); g.globalAlpha = 1;       /* what is too long for the picture goes on in the next line */
    }
    /* depth-sorted polygons: queue with face(), drawn at the end of the frame (painter's order) */
    face(pts, st) { const d = pts.reduce((a, p) => a + this.depth(p), 0) / pts.length; this.faces.push({ pts, st: st || {}, d: st && st.depthBias ? d + st.depthBias : d }); }
    flush() {
      if (!this.faces.length) return; const g = this.ctx;
      this.faces.sort((a, b) => b.d - a.d);
      for (const f of this.faces) {
        if (f.st.custom) { f.st.custom(this); continue; }
        g.beginPath(); f.pts.forEach((p, i) => { const P = this.P(p); if (i) g.lineTo(P.x, P.y); else g.moveTo(P.x, P.y); }); g.closePath();
        g.globalAlpha = f.st.alpha !== undefined ? f.st.alpha : 1;
        if (f.st.fill) { g.fillStyle = f.st.fill; g.fill(); }
        if (f.st.stroke) { g.strokeStyle = f.st.stroke; g.lineWidth = f.st.width || 1; g.setLineDash([]); g.stroke(); }
        g.globalAlpha = 1;
      }
      this.faces.length = 0;
    }
    /* queue anything (a ball, a label) to be drawn in depth order with the faces */
    later(p, fn, bias) { this.faces.push({ pts: [p], st: { custom: fn }, d: this.depth(p) + (bias || 0) }); }
    /* a box from its center and size, shaded by face direction */
    box(center, size, st) {
      st = st || {}; const [cx, cy, cz] = center, [sx, sy, sz] = size.map(v => v / 2);
      const P = (x, y, z) => [cx + x * sx, cy + y * sy, cz + z * sz];
      const base = st.fill || col['ice'], light = V.norm([0.4, -0.5, 0.8]);
      const facesDef = [
        [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1], [1, 0, 0]], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, 0, 0]],
        [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1], [0, 1, 0]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [0, -1, 0]],
        [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1], [0, 0, 1]], [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1], [0, 0, -1]],
      ];
      for (const fd of facesDef) {
        const nrm = fd[4], toCam = V.sub(this.cam, V.add(center, [nrm[0] * sx, nrm[1] * sy, nrm[2] * sz]));
        if (V.dot(nrm, toCam) <= 0) continue; /* back face */
        const lam = 0.62 + 0.38 * Math.max(0, V.dot(nrm, light));
        this.face(fd.slice(0, 4).map(v => P(v[0], v[1], v[2])), { fill: shade(base, lam), stroke: st.stroke || null, width: st.width || 1, alpha: st.alpha, depthBias: st.depthBias });
      }
    }
    /* a flat grid on the plane z = z0 */
    grid(size, step, z0, st) {
      st = st || {}; const n = Math.round(size / step);
      for (let i = -n; i <= n; i++) {
        const a = i * step;
        this.line([a, -size, z0 || 0], [a, size, z0 || 0], { color: st.color || col['line'], width: st.width || 1, alpha: st.alpha !== undefined ? st.alpha : 0.9 });
        this.line([-size, a, z0 || 0], [size, a, z0 || 0], { color: st.color || col['line'], width: st.width || 1, alpha: st.alpha !== undefined ? st.alpha : 0.9 });
      }
    }
    /* three labelled axes from the origin */
    axes(len, st) {
      st = st || {}; const L = len || 1.4, names = st.names || ['X', 'Y', 'Z'], cols = [col['ax-x'], col['ax-y'], col['ax-z']];
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => {
        if (st.negative !== false) this.line(V.mul(e, -L * (st.negLen || 1)), [0, 0, 0], { color: cols[i], width: 1.4, alpha: 0.45, dash: [4, 4] });
        this.arrow([0, 0, 0], V.mul(e, L), { color: cols[i], width: 2, head: 9 });
        this.text(V.mul(e, L + 0.18), names[i], { font: '800 15px ' + FONT, color: cols[i] });
      });
    }
  }
  const FONT = '"Small Digits", Fredoka, "Noto Sans Math", "Trebuchet MS", sans-serif';
  const MONO = '"Small Digits", "Atkinson Hyperlegible", "Noto Sans Math", Verdana, sans-serif';

  /* color helpers that work on #rrggbb tokens */
  function hexRGB(h) {
    h = (h || '#888').trim(); if (h.startsWith('rgb')) { const m = h.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : [136, 136, 136]; }
    if (h[0] === '#') h = h.slice(1); if (h.length === 3) h = h.split('').map(x => x + x).join('');
    const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgb = a => 'rgb(' + a.map(v => Math.round(clamp(v, 0, 255))).join(',') + ')';
  const shade = (h, k) => rgb(hexRGB(h).map(v => v * k));
  const mixWhite = (h, k) => rgb(hexRGB(h).map(v => v + (255 - v) * k));
  const alphaC = (h, a) => { const [r, g, b] = hexRGB(h); return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')'; };

  /* ---------- Bloch: one qubit as a 3D sphere with labelled X, Y, Z axes ---------- */
  const POLE_LABELS = [[[0, 0, 1], '|0⟩', 0, -14], [[0, 0, -1], '|1⟩', 0, 16], [[1, 0, 0], '|+⟩', -16, 12],
    [[-1, 0, 0], '|−⟩', 16, -12], [[0, 1, 0], '|+i⟩', 18, 12], [[0, -1, 0], '|−i⟩', -18, -12]];
  let turning = null;                        /* the sphere whose last gate still shows its axis */
  const axisOff = () => { if (turning) turning.axisShow = null; turning = null; };
  class Bloch {
    /* host: element for the canvas. opts: state ([a, b] complex) or vec, aspect, labels ('all' | 'axes' | 'none'),
       readout (element to fill with amplitudes and chances), guides (show theta/phi), title (text drawn top left),
       trail (bool), hist (Hist instance to count measurements) */
    constructor(host, opts) {
      opts = opts || {}; this.opts = opts;
      this.vec = opts.vec ? opts.vec.slice() : (opts.state ? blochOfOne(opts.state) : [0, 0, 1]);
      this.psi = opts.state ? normState(opts.state) : stateFromBloch(this.vec);
      this.trail = []; this.axisShow = null; this.arc = null; this.flash = 0; this.busy = false;
      this.colorArrow = opts.color || null; this.ghost = null; this.extra = opts.extra || null;
      const sizes = w => w < 110 ? { aspect: 0.78, fit: [1.9, 4.5], center: [0.5, 0.62] } : w < 170 ? { aspect: 0.86, fit: [1.9, 4.1], center: [0.5, 0.62] } : w < 280 ? { aspect: 0.94, fit: [1.9, 3.85], center: [0.5, 0.6] }
        : { aspect: opts.aspect || 1.25, fit: opts.fit || [1.9, 3.45], center: opts.center || [0.5, 0.56] };
      this.view = new View3D(host, {
        sizes, yaw: opts.yaw !== undefined ? opts.yaw : 0.5, pitch: opts.pitch !== undefined ? opts.pitch : 0.32,
        zoom: opts.zoom || 1, tall: opts.tall, label: opts.label || host.getAttribute('data-label') || 'A Bloch sphere: the qubit’s state is the gold arrow. X, Y and Z axes are labelled.',
        draw: v => this._draw(v),
      });
      this.readout = opts.readout || null; this._readout();
    }
    get state() { return this.psi.slice(); }
    set(vecOrState, keepTrail) {
      if (Array.isArray(vecOrState[0])) { this.psi = normState(vecOrState); this.vec = blochOfOne(this.psi); }
      else { this.vec = vecOrState.slice(); this.psi = stateFromBloch(this.vec); }
      if (!keepTrail) this.trail = [];
      this.view.dirty = true; this._readout();
    }
    /* animate a gate: name ('X','H',...) or a 2x2 matrix. opts: ms, label (shown on the axis) */
    async gate(g, opts) {
      axisOff(); turning = this;
      opts = opts || {}; const U = gateOf(g), { axis, angle } = axisAngle(U);
      const start = this.vec.slice(), name = opts.label || (typeof g === 'string' ? g : 'gate');
      const psi0 = this.psi.slice(), psiT = mv2(U, psi0), Rf = mv2(su2(axis, angle), psi0);
      const kk = Cx.abs2(Rf[0]) >= Cx.abs2(Rf[1]) ? 0 : 1, lam = Cx.mul(psiT[kk], Cx.conj(Rf[kk])), gam = Cx.arg(lam);
      const ms = opts.ms !== undefined ? opts.ms : clamp(500 + 700 * angle / Math.PI, 450, 1300);
      this.axisShow = angle > 1e-6 ? { axis, name } : null; this.trail = [start.slice()];
      this.arc = { start, axis, angle, u: 0 }; this.view.animating = true; this.busy = true;
      await tween(ms, u => {
        const e = ease(u); this.arc.u = e; this.vec = V.rot(start, axis, angle * e);
        this.psi = mv2(su2(axis, angle * e), psi0).map(z => Cx.mul(z, Cx.polar(1, gam * e)));
        this.trail.push(this.vec.slice()); if (this.trail.length > 160) this.trail.shift();
        this._readout(); this.view.dirty = true;
      });
      this.vec = blochOfOne(psiT); this.psi = psiT; this.arc.u = 1; this._readout();
      await sleep(opts.hold !== undefined ? opts.hold : 260);
      this.view.animating = false; this.busy = false; this.view.dirty = true;
      return this.vec;
    }
    /* rotate smoothly to a target Bloch vector along the shortest great circle */
    async moveTo(target, ms) {
      axisOff();
      const startLen = V.len(this.vec), endLen = V.len(target);
      const a = startLen < 1e-3 ? V.norm(target) : V.norm(this.vec), b = endLen < 1e-3 ? a : V.norm(target);
      const ang = Math.acos(clamp(V.dot(a, b), -1, 1));
      let axis = V.cross(a, b); if (V.len(axis) < 1e-6) axis = V.perp(a); axis = V.norm(axis);
      const start = a; this.view.animating = true; this.trail = [this.vec.slice()];
      await tween(ms || 600, u => { const e = ease(u); this.vec = V.mul(V.rot(start, axis, ang * e), lerp(startLen, endLen, e)); this.psi = stateFromBloch(this.vec); this.trail.push(this.vec.slice()); this._readout(); this.view.dirty = true; });
      this.vec = target.slice(); this.psi = stateFromBloch(this.vec); this.view.animating = false; this._readout(); this.view.dirty = true;
    }
    /* measure in the Z basis: returns 0 or 1 and animates the collapse */
    async measure(opts) {
      opts = opts || {};
      const out = chance() < (1 + this.vec[2]) / 2 ? 0 : 1;
      const res = opts.forced !== undefined ? opts.forced : out; /* forced: demos that need a fixed result */
      await this.moveTo([0, 0, res ? -1 : 1], opts.ms || 380);
      this.flash = 1; this.view.animating = true;
      await tween(320, u => { this.flash = 1 - u; this.view.dirty = true; });
      this.flash = 0; this.view.animating = false;
      this.psi = res ? [c(0), c(1)] : [c(1), c(0)];
      if (this.opts.hist) this.opts.hist.add(res);
      return res;
    }
    _readout() {
      if (!this.readout) return;
      const s = this.psi, p0 = Cx.abs2(s[0]), p1 = Cx.abs2(s[1]), ang = blochAngles(this.vec);
      const r = this.readout;
      if (!r.__built) {
        r.innerHTML = '<div class="ro-row"><span class="ro-k">|0⟩ amplitude</span><span class="ro-v" data-k="a"></span></div>' +
          '<div class="ro-row"><span class="ro-k">|1⟩ amplitude</span><span class="ro-v" data-k="b"></span></div>' +
          '<div class="ro-bar"><span class="ro-k">chance of 0</span><span class="ro-track"><span class="ro-fill" data-k="f0"></span></span><span class="ro-v" data-k="p0"></span></div>' +
          '<div class="ro-bar"><span class="ro-k">chance of 1</span><span class="ro-track"><span class="ro-fill one" data-k="f1"></span></span><span class="ro-v" data-k="p1"></span></div>' +
          (this.opts.angles ? '<div class="ro-row"><span class="ro-k">angles</span><span class="ro-v" data-k="ang"></span></div>' : '');
        r.__built = true; r.__els = {}; r.querySelectorAll('[data-k]').forEach(e => r.__els[e.dataset.k] = e);
      }
      const E = r.__els;
      E.a.textContent = fmtC(s[0]); E.b.textContent = fmtC(s[1]);
      E.p0.textContent = pct(p0); E.p1.textContent = pct(p1);
      E.f0.style.width = (100 * p0).toFixed(1) + '%'; E.f1.style.width = (100 * p1).toFixed(1) + '%';
      if (E.ang) E.ang.textContent = 'θ = ' + deg(ang.theta) + ',  φ = ' + (V.len([this.vec[0], this.vec[1], 0]) < 1e-3 ? 'any' : deg(((ang.phi % TAU) + TAU) % TAU));
    }
    _draw(v) {
      /* where a long title reaches the letter Z, the sphere stands a little lower */
      v.center = v.opts.center;
      if (this.opts.title) {
        v.ctx.font = v.size('700 13px ' + FONT);
        const wide = 12 + v.ctx.measureText(this.opts.title).width, lines = Math.ceil(wide / (v.w - 3)), z = v.h * v.center[1] - 1.76 * Math.cos(v._home()[1]) * v.unit, low = 18 + (16 * lines + 4) * v.k;
        if (z < low && wide > v.w * v.center[0] - 13) v.center = [v.center[0], v.center[1] + (low - z) / v.h];
      }
      const O = [0, 0, 0], front = { color: col['ink-3'], width: 1.3, alpha: 0.9 }, back = { color: col['ink-3'], width: 1, alpha: 0.35, dash: [3, 4] };
      const lab = this.opts.labels || 'all';
      /* back halves of the three great circles and of the axes */
      const rings = [[0, 0, 1], [0, 1, 0], [1, 0, 0]].map(n => v.circlePts(O, n, 1, 96));
      rings.forEach(p => v.polyFB(p, O, { color: 'none' }, back));
      const AX = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], AC = [col['ax-x'], col['ax-y'], col['ax-z']], L = 1.42;
      AX.forEach((e, i) => { const tip = V.mul(e, -L); if (v.depth(tip) > v.depth(O)) v.line(O, tip, { color: AC[i], width: 1.4, alpha: 0.35, dash: [4, 4] }); const t2 = V.mul(e, L); if (v.depth(t2) > v.depth(O)) v.line(O, V.mul(e, 1), { color: AC[i], width: 1.6, alpha: 0.35 }); });
      /* the sphere itself, a translucent shaded ball */
      const C = v.P(O), R = v.unit * C.s, g = v.ctx;
      const gr = g.createRadialGradient(C.x - R * 0.4, C.y - R * 0.45, R * 0.05, C.x, C.y, R);
      gr.addColorStop(0, alphaC(col['sphere'], 0.10)); gr.addColorStop(0.7, alphaC(col['sphere'], 0.18)); gr.addColorStop(1, alphaC(col['sphere'], 0.34));
      g.beginPath(); g.arc(C.x, C.y, R, 0, TAU); g.fillStyle = gr; g.fill(); g.lineWidth = 1.2; g.strokeStyle = alphaC(col['ink-3'], 0.55); g.stroke();
      /* front halves */
      rings.forEach(p => v.polyFB(p, O, front, { color: 'none' }));
      /* axes: dashed negative halves, solid positive halves with arrowheads and names */
      AX.forEach((e, i) => {
        const neg = V.mul(e, -L); if (v.depth(neg) <= v.depth(O)) v.line(O, neg, { color: AC[i], width: 1.4, alpha: 0.55, dash: [4, 4] });
        v.arrow(O, V.mul(e, L), { color: AC[i], width: 2, head: 9, alpha: v.depth(V.mul(e, L)) > v.depth(O) ? 0.55 : 1 });
        v.text(V.mul(e, L + 0.2), ['X', 'Y', 'Z'][i], { font: '800 16px ' + FONT, color: AC[i] });
      });
      if (lab === 'all') POLE_LABELS.forEach(([p, s]) => {
        const behind = v.depth(p) > v.depth(O) + 0.25, P = v.P(p), Q = v.P(V.mul(p, 1.3));
        let dx = Q.x - P.x, dy = Q.y - P.y; const L2 = Math.hypot(dx, dy);
        let ox = 14, oy = -10;
        if (L2 > 3) { dx /= L2; dy /= L2; let nx = -dy, ny = dx; if (Math.abs(ny) < 0.35) { if (nx < 0) { nx = -nx; ny = -ny; } } else if (ny > 0) { nx = -nx; ny = -ny; } ox = nx * 17; oy = ny * 15; }
        v.text(p, s, { font: '600 13px ' + MONO, color: col['ink-2'], dx: ox, dy: oy, alpha: behind ? 0.4 : 1 });
      });
      if (this.extra) this.extra(v, this);
      /* rotation axis and the circle the tip travels on */
      if (this.axisShow) {
        const n = this.axisShow.axis;
        v.line(V.mul(n, -1.55), V.mul(n, 1.55), { color: col['violet'], width: 2, dash: [7, 5], alpha: 0.95 });
        /* its name stands beside the axis, at the end that has no letter yet, and always inside the picture */
        const way = Math.max(...n.map(Math.abs)) > 0.999 ? -Math.sign(n[0] + n[1] + n[2]) : 1, A = v.P(V.mul(n, 1.45 * way)), gg = v.ctx, words = 'axis of ' + this.axisShow.name;
        gg.font = v.size('700 12.5px ' + FONT); gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.lineWidth = 3.5 * v.k; gg.strokeStyle = col['surface']; gg.lineJoin = 'round';
        const half = gg.measureText(words).width / 2, tx = clamp(A.x + (A.x < C.x - 4 ? -1 : 1) * (half + 9), half + 5, v.w - half - 5), ty = clamp(A.y, 12, v.h - 12);
        gg.strokeText(words, tx, ty); gg.fillStyle = col['violet']; gg.fillText(words, tx, ty);
      }
      if (this.arc) {
        const { start, axis, angle, u } = this.arc, h = V.dot(start, axis), ctr = V.mul(axis, h), rad = V.len(V.sub(start, ctr));
        if (rad > 1e-3 && this.axisShow) {
          v.poly(v.circlePts(ctr, axis, rad, 96), { color: col['violet'], width: 1, alpha: 0.35, dash: [2, 4] });
          const pts = []; for (let i = 0; i <= 40; i++) pts.push(V.rot(start, axis, angle * u * i / 40));
          v.poly(pts, { color: col['violet'], width: 2.4, alpha: 0.85 });
        }
      }
      /* trail of the tip */
      if (this.trail.length > 1 && !this.axisShow) v.poly(this.trail, { color: col['gold-bright'], width: 2, alpha: 0.35 });
      /* projection guides for theta and phi */
      if (this.opts.guides) {
        const p = this.vec, foot = [p[0], p[1], 0];
        if (V.len(foot) > 0.02) {
          v.line(p, foot, { color: col['ink-3'], width: 1.2, dash: [3, 3] }); v.line(O, foot, { color: col['ink-3'], width: 1.2, dash: [3, 3] });
          const ph = Math.atan2(p[1], p[0]), arcP = []; for (let i = 0; i <= 30; i++) { const a = ph * i / 30; arcP.push([0.42 * Math.cos(a), 0.42 * Math.sin(a), 0]); }
          v.poly(arcP, { color: col['green'], width: 2 }); v.text([0.58 * Math.cos(ph / 2), 0.58 * Math.sin(ph / 2), 0], 'φ', { font: '700 14px ' + FONT, color: col['green'] });
        }
        const th = Math.acos(clamp(p[2] / (V.len(p) || 1), -1, 1)), az = Math.atan2(p[1], p[0]), arcT = [];
        for (let i = 0; i <= 30; i++) { const a = th * i / 30; arcT.push([0.3 * Math.sin(a) * Math.cos(az), 0.3 * Math.sin(a) * Math.sin(az), 0.3 * Math.cos(a)]); }
        v.poly(arcT, { color: col['heat'], width: 2 });
        v.text([0.45 * Math.sin(th / 2) * Math.cos(az), 0.45 * Math.sin(th / 2) * Math.sin(az), 0.45 * Math.cos(th / 2)], 'θ', { font: '700 14px ' + FONT, color: col['heat'] });
      }
      if (this.ghost) v.arrow(O, this.ghost, { color: col['ice-strong'], width: 4, head: 14, alpha: 0.5 });
      /* the state arrow */
      const tip = this.vec, len = V.len(tip), ac = this.colorArrow || col['gold-bright'];
      if (len > 0.03) v.arrow(O, tip, { color: ac, width: 3.6, head: 14, alpha: v.depth(tip) > v.depth(O) + 0.3 ? 0.75 : 1 });
      else v.dot(O, 5, ac);
      v.dot(tip, 4.5, ac);
      if (this.flash > 0) { const P = v.P(tip); g.globalAlpha = this.flash * 0.6; g.beginPath(); g.arc(P.x, P.y, (10 + 22 * (1 - this.flash)) * v.k, 0, TAU); g.fillStyle = col['gold-bright']; g.fill(); g.globalAlpha = 1; }
      v.dot(O, 2.5, col['ink-2']);
      if (this.opts.title) v.label(12, 18, this.opts.title, { font: '700 13px ' + FONT, color: col['ink'] });
      if (this.opts.note) { const n = typeof this.opts.note === 'function' ? this.opts.note(this) : this.opts.note; if (n) v.label(12, v.h - 14, n, { font: '500 12px ' + FONT, color: col['ink-3'] }); }
    }
  }
  function blochOfOne(s) { return blochOf(s, 0); }

  /* ---------- Bars: 3D bars on a floor, for amplitudes (signed) or probabilities ---------- */
  class Bars {
    /* host, opts: labels (array), mode 'prob' | 'amp', max (top of scale), aspect, title, values (initial),
       colors (array, optional), highlight (index) */
    constructor(host, opts) {
      opts = opts || {}; this.opts = opts; this.labels = opts.labels || ['|0⟩', '|1⟩'];
      this.n = this.labels.length; this.mode = opts.mode || 'prob';
      this.cur = (opts.values || new Array(this.n).fill(0)).slice(); this.tgt = this.cur.slice();
      this.phase = new Array(this.n).fill(0); this.highlight = opts.highlight; this.raw = opts.raw || null;
      const span = Math.max(3, this.n * 0.9);
      this.view = new View3D(host, {
        sizes: w => ({ aspect: opts.aspect || 1.7, aspectNarrow: w < 170 ? 1 : opts.aspectNarrow || 1.25, tall: Math.min(opts.tall || 430, w < 330 ? 178 : 430), center: opts.center || [w < 330 && opts.title && this.n < 3 ? 0.62 : 0.53, 0.52] }), yaw: opts.yaw !== undefined ? opts.yaw : -1.32, pitch: opts.pitch !== undefined ? opts.pitch : 0.3,
        dist: 9, zoom: opts.zoom || 1, fit: opts.fit || [Math.max(2.2, (this.n - 1) * (this.n > 8 ? 0.31 : 0.475) + 1.3), (this.mode === 'amp' ? 2 * (opts.height || 2.2) : (opts.height || 2.2)) + (this.n > 7 && this.mode !== 'amp' ? 2 : 1.6)],
        target: [0, 0.2, this.mode === 'amp' ? 0 : (opts.height || 2.2) * 0.42], center: opts.center || [0.53, 0.52],
        tall: opts.tall, label: opts.label || host.getAttribute('data-label') || 'Bars in 3D: one bar per outcome', draw: v => this._draw(v),
      });
      this.span = span;
    }
    /* values: numbers (prob) or complex amplitudes (amp mode: height = amplitude, sign below the floor) */
    async set(values, ms) {
      const tgt = values.map(z => Array.isArray(z) ? (this.mode === 'amp' ? signedAmp(z) : Cx.abs2(z)) : z);
      this.phase = values.map(z => Array.isArray(z) ? Cx.arg(z) : (z < 0 ? Math.PI : 0));
      const from = this.cur.slice(); this.view.animating = true; this.animatingNow = true;
      this.raw = values.map(z => Array.isArray(z) ? z.slice() : [z, 0]);
      await tween(ms === undefined ? 650 : ms, u => { const e = ease(u); this.cur = from.map((f, i) => lerp(f, tgt[i], e)); this.view.dirty = true; });
      this.cur = tgt.slice(); this.view.animating = false; this.animatingNow = false; this.view.dirty = true;
    }
    _x(i) { return (i - (this.n - 1) / 2) * (this.n > 8 ? 0.62 : 0.95); }
    _draw(v) {
      const n = this.n, w = this.n > 8 ? 0.42 : 0.6, H = this.opts.height || 2.2, max = this.opts.max || 1, amp = this.mode === 'amp';
      const xL = this._x(0) - 0.7, xR = this._x(n - 1) + 0.7, zB = amp ? -H : 0, yW = 0.72;
      const room = v.P([this._x(1), -0.78, 0]).x - v.P([this._x(0), -0.78, 0]).x, size = n > 8 ? 11 : 13, wide = x => v.ctx.measureText(x).width;
      v.ctx.font = v.size('600 ' + size + 'px ' + MONO);
      const tight = Math.max(...this.labels.map(wide)) > room - 6, names = this.labels.map(x => { const k = tight ? x.lastIndexOf(' ') : -1; return k < 0 ? [x] : [x.slice(0, k), x.slice(k + 1)]; });
      const rows = tight && names[0].length < 2 ? 2 : 1, fits = size * Math.min(1, Math.max(0.75, (rows * room - 6) / Math.max(...names.flat().map(wide))));
      v.center = [v.opts.center[0], v.opts.center[1] - (tight && !amp ? (rows > 1 ? 15 : 12) * v.k / v.h : 0)];
      /* back wall with grid lines, then the floor, drawn first so the bars sit in front */
      v.quad([[xL, yW, zB], [xR, yW, zB], [xR, yW, H], [xL, yW, H]], { fill: col['panel'], stroke: col['line'], alpha: 0.9 });
      const steps = 4;
      for (let k = amp ? -steps : 0; k <= steps; k++) {
        const z = H * k / steps; v.line([xL, yW, z], [xR, yW, z], { color: col['line'], width: k === 0 ? 1.6 : 1, alpha: 0.95 });
        if (v.w > 170 && !(this.opts.title && v.w < 330 && k === steps) && (amp ? k % 4 === 0 : k % 2 === 0)) { const val = max * k / steps; v.text([xL - 0.08, yW, z], amp ? num(val, 2) : this.mode === 'val' ? num(val, 2) : (this.opts.maxLabel && k === steps ? this.opts.maxLabel : pct(val)), { font: '500 11px ' + MONO, color: col['ink-3'], align: 'right', halo: false }); }
      }
      v.quad([[xL, -0.7, 0], [xR, -0.7, 0], [xR, yW, 0], [xL, yW, 0]], { fill: col['surface'], stroke: col['line'], alpha: 0.95 });
      for (let i = 0; i < n; i++) {
        const val = this.cur[i], h = clamp(val / max, -1.05, 1.05) * H, x = this._x(i), z0 = this.raw ? this.raw[i] : null;
        const neg = h < 0, hl = this.highlight === i || (Array.isArray(this.highlight) && this.highlight.includes(i));
        const cplx = amp && z0 && Math.abs(z0[1]) > 1e-3 && Math.abs(z0[0]) > -1;
        const isCplx = cplx && Math.abs(Math.sin(Cx.arg(z0))) > 1e-3;
        const color = this.opts.colors ? this.opts.colors[i] : (amp ? (isCplx ? col['violet'] : (neg ? col['heat'] : col['ice'])) : (hl ? col['gold-bright'] : col['green']));
        if (Math.abs(h) > 0.004) v.box([x, 0, h / 2], [w, w, Math.abs(h)], { fill: color, stroke: alphaC(col['ink'], 0.22) });
        else v.face([[x - w / 2, -w / 2, 0.001], [x + w / 2, -w / 2, 0.001], [x + w / 2, w / 2, 0.001], [x - w / 2, w / 2, 0.001]], { stroke: alphaC(col['ink-3'], 0.7), width: 1 });
        const lp = [x, -0.78, 0];
        v.later(lp, vv => names[i].forEach((word, j) => vv.text(lp, word, { font: '600 ' + fits + 'px ' + MONO, color: hl ? col['ink'] : col['ink-2'], dy: h < -0.02 ? 14 * (j + 1 - names[i].length) - 8 : 12 + 14 * j + (rows > 1 && i % 2 ? 14 : 0) })), -100);
        if (this.opts.showValues !== false) {
          const vp = [x, 0, h + (neg ? -0.24 : 0.24)];
          const txt = this.opts.fmt ? this.opts.fmt(val, i) : amp ? (isCplx && !this.animatingNow ? fmtC(z0, 3) : num(val, 3)) : this.mode === 'val' ? num(val, 2) : pct(val);
          v.later(vp, vv => vv.text(vp, txt, { font: '600 ' + (n > 8 || rows > 1 ? 10.5 : 12) + 'px ' + MONO, color: col['ink'], dy: neg && rows > 1 && i % 2 ? 14 : 0 }), -100);
        }
      }
      if (this.opts.ideal) this.opts.ideal.forEach((val, i) => {
        if (!(val > 0)) return; const h = clamp(val / max, 0, 1.05) * H, x = this._x(i), q = w * 0.62;
        const top = [[x - q, -q, h], [x + q, -q, h], [x + q, q, h], [x - q, q, h]];
        v.later([x, -q, h], vv => { vv.poly(top, { color: col['gold-bright'], width: 2, closed: true, dash: [5, 3] }); top.forEach(t => vv.line([t[0], t[1], 0], t, { color: col['gold-bright'], width: 1.4, dash: [5, 3], alpha: 0.8 })); }, -50);
      });
      if (this.opts.title) v.label(12, 18, this.opts.title, { font: '700 13px ' + FONT, color: col['ink'] });
      if (this.opts.note) { const t = typeof this.opts.note === 'function' ? this.opts.note(this) : this.opts.note; if (t) v.label(12, v.h - 14, t, { font: '500 12px ' + FONT, color: col['ink-3'] }); }
    }
  }
  const signedAmp = z => { const m = Cx.abs(z); if (m < 1e-9) return 0; const a = Cx.arg(z); return Math.abs(a) > Math.PI / 2 + 1e-6 ? -m : m; };

  /* ---------- Hist: a 3D histogram that counts shots ---------- */
  class Hist extends Bars {
    constructor(host, opts) { opts = Object.assign({ mode: 'prob', values: null }, opts || {}); super(host, opts); this.counts = new Array(this.n).fill(0); this.total = 0; this.onUpdate = opts.onUpdate || null; }
    add(i) { this.counts[i]++; this.total++; this.cur = this.counts.map(cn => cn / this.total); this.tgt = this.cur.slice(); this.view.dirty = true; if (this.onUpdate) this.onUpdate(this); }
    clear() { this.counts.fill(0); this.total = 0; this.cur.fill(0); this.view.dirty = true; if (this.onUpdate) this.onUpdate(this); }
  }

  /* ---------- Register: n qubits, a Bloch sphere each, plus bars for the whole state ---------- */
  class Register {
    /* hosts: { spheres: [el, ...] (one per qubit, q0 first), bars: el (optional) },
       opts: n, barsMode 'amp' | 'prob', sphereOpts, barsOpts, onChange(state) */
    constructor(hosts, opts) {
      opts = opts || {}; this.n = opts.n || 2; this.s = opts.state ? opts.state.slice() : ket(this.n, 0); this.opts = opts;
      this.spheres = (hosts.spheres || []).map((el, k) => new Bloch(el, Object.assign({ vec: blochOf(this.s, k), title: 'q' + k, aspect: 1.25, tall: this.n > 2 && hosts.bars ? 206 : 236, fit: [1.9, 3.5], labels: 'axes', note: b => (b.noteLen !== undefined ? b.noteLen : V.len(b.vec)) < 0.985 ? (b.view.w < 170 ? 'entangled' : b.view.w < 300 ? 'shorter arrow: entangled' : 'arrow shorter than 1: q' + k + ' is entangled') : '' }, opts.sphereOpts || {})));
      this.bars = hosts.bars ? new Bars(hosts.bars, Object.assign({ labels: Array.from({ length: 1 << this.n }, (_, i) => ketLabel(i, this.n)), mode: opts.barsMode || 'amp', tall: this.n > 2 ? 186 : 200, values: this.s.map(z => (opts.barsMode || 'amp') === 'amp' ? signedAmp(z) : Cx.abs2(z)), raw: this.s.map(z => z.slice()) }, opts.barsOpts || {})) : null;
    }
    _sync(ms) { const p = []; this.spheres.forEach((b, k) => { const t = blochOf(this.s, k); b.noteLen = V.len(t); p.push(b.moveTo(t, ms)); }); if (this.bars) p.push(this.bars.set(this.s, ms)); if (this.opts.onChange) this.opts.onChange(this.s); return Promise.all(p); }
    async gate(g, k, opts) {
      const next = apply1(this.s, g, k); const sph = this.spheres[k]; this.spheres.forEach((b, j) => { b.noteLen = V.len(blochOf(next, j)); });
      const p = []; if (sph && V.len(sph.vec) > 0.985) p.push(sph.gate(g, opts)); else if (sph) p.push(sph.moveTo(blochOf(next, k), 700));
      this.s = next; if (this.bars) p.push(this.bars.set(this.s, 800)); if (this.opts.onChange) this.opts.onChange(this.s);
      await Promise.all(p);
    }
    async cgate(g, controls, t, ms) { this.s = applyC(this.s, g, Array.isArray(controls) ? controls : [controls], t); await this._sync(ms || 900); }
    async cx(cq, t) { return this.cgate('X', cq, t); }
    async cz(cq, t) { return this.cgate('Z', cq, t); }
    async swap(a, b) { this.s = applySwap(this.s, a, b); await this._sync(900); }
    async ccx(c1, c2, t) { return this.cgate('X', [c1, c2], t); }
    async set(state, ms) { this.s = state.slice(); await this._sync(ms === undefined ? 500 : ms); }
    async reset() { this.s = ket(this.n, 0); this.spheres.forEach(b => b.trail = []); await this._sync(400); }
    /* measure every qubit: returns the bit string index and collapses all spheres */
    async measureAll() { const i = sample(this.s); this.s = ket(this.n, i); await this._sync(450); return i; }
    async measure(k) { const p1 = probs(this.s).reduce((a, p, i) => a + ((i >> k) & 1 ? p : 0), 0); const bit = chance() < p1 ? 1 : 0; this.s = collapse(this.s, k, bit); await this._sync(450); return bit; }
  }

  /* ---------- Circuit: an SVG circuit diagram with a playhead ---------- */
  const SVGNS = 'http://www.w3.org/2000/svg';
  const mk = (tag, at, par, txt) => { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); if (txt !== undefined) e.textContent = txt; if (par) par.appendChild(e); return e; };
  class Circuit {
    /* host: element; opts: n, ops: [{g:'H', q:0} | {g:'CX', c:0, t:1} | {g:'CZ', c, t} | {g:'SWAP', a, b} | {g:'CCX', c:[0,1], t:2} | {g:'M', q} | {g:'RY', q, theta, label} | {g:'BARRIER'}],
       labels (wire names, q0 first), width */
    constructor(host, opts) {
      this.opts = opts; this.n = opts.n; this.ops = opts.ops; this.cur = -1;
      const colW = opts.colW || 64, x0 = opts.x0 || 64, rowH = opts.rowH || 54, W = x0 + colW * Math.max(this.ops.length, opts.cols || 0) + 40, H = rowH * this.n + 24;
      this.colW = colW; this.x0 = x0; this.rowH = rowH;
      const long = Math.max(...Array.from({ length: this.n }, (_, q) => ((opts.labels || [])[q] || 'q' + q).length)), pad = Math.max(0, long * 8.5 - 26);
      const svg = mk('svg', { viewBox: -pad + ' 0 ' + (W + pad) + ' ' + H, class: 'qc-circuit', role: 'img', 'aria-label': opts.label || host.getAttribute('data-label') || 'Quantum circuit' }, null);
      this.svg = svg; this.host = host; this.pad = pad; host.classList.add('string'); svg.style.setProperty('--w', W + pad + 'px'); host.appendChild(svg);
      const y = q => 24 + rowH * q + rowH / 2 - 12;
      this.y = y;
      for (let q = 0; q < this.n; q++) {
        mk('line', { x1: 40, y1: y(q), x2: W - 16, y2: y(q), class: 'c-wire' }, svg);
        mk('text', { x: 30, y: y(q), class: 'c-lab', 'text-anchor': 'end', 'dominant-baseline': 'central' }, svg, (opts.labels || [])[q] || ('q' + q));
      }
      this.cols = this.ops.map((op, i) => {
        const g = mk('g', { class: 'c-op' }, svg), x = x0 + colW * i + colW / 2;
        if (op.g === 'BARRIER') { mk('line', { x1: x, y1: 10, x2: x, y2: H - 6, class: 'c-barrier' }, g); return g; }
        const box = (q, lab) => { mk('rect', { x: x - 20, y: y(q) - 17, width: 40, height: 34, rx: 7, class: 'c-box' }, g); mk('text', { x, y: y(q), class: 'c-gt', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g, lab); };
        if (op.g === 'CX' || op.g === 'CZ' || op.g === 'CCX' || op.g === 'CRY' || op.g === 'CU') {
          const cs = Array.isArray(op.c) ? op.c : [op.c], all = cs.concat([op.t]);
          mk('line', { x1: x, y1: y(Math.min(...all)), x2: x, y2: y(Math.max(...all)), class: 'c-ctl' }, g);
          cs.forEach(q => mk('circle', { cx: x, cy: y(q), r: 6, class: 'c-dot' }, g));
          if (op.g === 'CZ') mk('circle', { cx: x, cy: y(op.t), r: 6, class: 'c-dot' }, g);
          else if (op.g === 'CRY' || op.g === 'CU') box(op.t, op.label || 'U');
          else { mk('circle', { cx: x, cy: y(op.t), r: 13, class: 'c-targ' }, g); mk('line', { x1: x - 13, y1: y(op.t), x2: x + 13, y2: y(op.t), class: 'c-ctl' }, g); mk('line', { x1: x, y1: y(op.t) - 13, x2: x, y2: y(op.t) + 13, class: 'c-ctl' }, g); }
        } else if (op.g === 'SWAP') {
          mk('line', { x1: x, y1: y(op.a), x2: x, y2: y(op.b), class: 'c-ctl' }, g);
          [op.a, op.b].forEach(q => { mk('line', { x1: x - 8, y1: y(q) - 8, x2: x + 8, y2: y(q) + 8, class: 'c-ctl' }, g); mk('line', { x1: x - 8, y1: y(q) + 8, x2: x + 8, y2: y(q) - 8, class: 'c-ctl' }, g); });
        } else if (op.g === 'M') {
          mk('rect', { x: x - 20, y: y(op.q) - 17, width: 40, height: 34, rx: 7, class: 'c-box c-meter' }, g);
          mk('path', { d: 'M' + (x - 12) + ' ' + (y(op.q) + 7) + ' A12 12 0 0 1 ' + (x + 12) + ' ' + (y(op.q) + 7), class: 'c-ctl', fill: 'none' }, g);
          mk('line', { x1: x, y1: y(op.q) + 7, x2: x + 8, y2: y(op.q) - 9, class: 'c-ctl' }, g);
        } else box(op.q, op.label || op.g);
        return g;
      });
      this.head = mk('line', { x1: x0, y1: 6, x2: x0, y2: H - 4, class: 'c-head' }, svg); svg.insertBefore(this.head, this.cols[0] || null);
      this.svg.style.maxWidth = Math.round((W + pad) * (opts.scale || 1.35) * 0.86) + 'px'; this.svg.style.minWidth = Math.min(520, Math.round((W + pad) * 0.95)) + 'px'; host.style.overflowX = 'auto'; host.style.overflowY = 'hidden'; this.head.style.opacity = 0;
    }
    mark(i) {
      this.cur = i; this.cols.forEach((g, k) => g.classList.toggle('on', k === i)); this.cols.forEach((g, k) => g.classList.toggle('done', k < i));
      const x = i < 0 ? this.x0 : this.x0 + this.colW * i + this.colW / 2; this.head.setAttribute('x1', x); this.head.setAttribute('x2', x);
      this.head.style.opacity = i < 0 ? 0 : 1;
      const half = this.host.clientWidth / 2; this.host.scrollLeft = i < 0 ? 0 : (x + this.pad) * this.svg.getBoundingClientRect().width / this.svg.viewBox.baseVal.width - half;      /* on a phone the circuit moves along */
    }
    /* run op i on a Register (or call a custom handler) */
    async run(i, reg) {
      const op = this.ops[i]; this.mark(i);
      if (!reg || op.g === 'BARRIER') { await sleep(300); return; }
      if (op.g === 'CX') await reg.cx(op.c, op.t);
      else if (op.g === 'CZ') await reg.cz(op.c, op.t);
      else if (op.g === 'CCX') await reg.ccx(op.c[0], op.c[1], op.t);
      else if (op.g === 'SWAP') await reg.swap(op.a, op.b);
      else if (op.g === 'M') { const b = await reg.measure(op.q); if (op.onResult) op.onResult(b); }
      else if (op.g === 'CU' || op.g === 'CRY') await reg.cgate(op.U || G.RY(op.theta), Array.isArray(op.c) ? op.c : [op.c], op.t);
      else await reg.gate(op.U || (op.theta !== undefined ? G[op.g](op.theta) : op.g), op.q, { label: op.label || op.g });
    }
  }

  /* ---------- Plane: a flat 2D plane (complex numbers, or two-part vectors) shown as a slab in 3D ---------- */
  class Plane {
    /* opts: range (largest coordinate shown), step (grid spacing), names [x axis, y axis], circle (radius, 0 for none),
       ticks (bool), title, note, extra(view, plane) for custom drawing */
    constructor(host, opts) {
      opts = opts || {}; this.opts = opts; this.R = opts.range || 1.25; this.k = 2 / this.R;
      this.arrows = new Map(); this.dots = []; this.projs = []; this.M = [[1, 0], [0, 1]]; this.extra = opts.extra || null;
      this.view = new View3D(host, {
        sizes: opts.sizes || (() => ({ aspect: opts.aspect || 1.45, aspectNarrow: opts.aspectNarrow || 1.1, fit: opts.fit || [2.8, 4.6], center: opts.center || [0.5, 0.45] })), yaw: opts.yaw !== undefined ? opts.yaw : -1.3, pitch: opts.pitch !== undefined ? opts.pitch : 0.8,
        dist: 8, fit: opts.fit || [2.8, 4.6], center: opts.center || [0.5, 0.45],
        label: opts.label || host.getAttribute('data-label') || 'A flat plane drawn in 3D', draw: v => this._draw(v),
      });
    }
    W(p) { return [p[0] * this.k, p[1] * this.k, p[2] || 0.015]; }
    set(name, spec) { this.arrows.set(name, Object.assign(this.arrows.get(name) || { v: [0, 0] }, spec)); this.view.dirty = true; return this; }
    get(name) { return this.arrows.get(name); }
    del(name) { this.arrows.delete(name); this.view.dirty = true; }
    clear() { this.arrows.clear(); this.dots = []; this.projs = []; this.view.dirty = true; }
    /* animate an arrow to a new tip; spin = true turns it about the origin instead of sliding */
    async to(name, v, ms, spin) {
      const a = this.arrows.get(name); if (!a) return; const v0 = a.v.slice();
      const r0 = Math.hypot(v0[0], v0[1]), r1 = Math.hypot(v[0], v[1]), t0 = Math.atan2(v0[1], v0[0]);
      let dt = Math.atan2(v[1], v[0]) - t0; if (spin === 'ccw') { while (dt <= 0) dt += TAU; } else { while (dt > Math.PI) dt -= TAU; while (dt < -Math.PI) dt += TAU; }
      this.view.animating = true;
      await tween(ms || 800, u => { const e = ease(u); a.v = spin ? [lerp(r0, r1, e) * Math.cos(t0 + dt * e), lerp(r0, r1, e) * Math.sin(t0 + dt * e)] : [lerp(v0[0], v[0], e), lerp(v0[1], v[1], e)]; this.view.dirty = true; });
      a.v = v.slice(); this.view.animating = false; this.view.dirty = true;
    }
    /* animate the grid (and every arrow marked warp: true) through a 2x2 real matrix */
    async warp(M, ms) {
      const M0 = this.M.map(r => r.slice()); this.view.animating = true;
      await tween(ms || 1000, u => { const e = ease(u); this.M = [[lerp(M0[0][0], M[0][0], e), lerp(M0[0][1], M[0][1], e)], [lerp(M0[1][0], M[1][0], e), lerp(M0[1][1], M[1][1], e)]]; this.view.dirty = true; });
      this.M = M.map(r => r.slice()); this.view.animating = false; this.view.dirty = true;
    }
    T(p) { const M = this.M; return [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]]; }
    /* a mirror flip of the plane across the line at angle alpha, animated as a half-turn in 3D about that line */
    async flip(alpha, ms) {
      const u = [Math.cos(alpha), Math.sin(alpha), 0]; this.R3 = { u, t: 0 }; this.view.animating = true;
      await tween(ms || 1300, e => { this.R3.t = Math.PI * ease(e); this.view.dirty = true; });
      const c2 = Math.cos(2 * alpha), s2 = Math.sin(2 * alpha), F = [[c2, s2], [s2, -c2]], M = this.M;
      this.M = [[F[0][0] * M[0][0] + F[0][1] * M[1][0], F[0][0] * M[0][1] + F[0][1] * M[1][1]], [F[1][0] * M[0][0] + F[1][1] * M[1][0], F[1][0] * M[0][1] + F[1][1] * M[1][1]]];
      this.M = this.M.map(r => r.map(x => Math.abs(x) < 1e-9 ? 0 : x));
      this.R3 = null; this.view.animating = false; this.view.dirty = true;
    }
    X3(p) { const w = this.W(p); return this.R3 ? V.rot(w, this.R3.u, this.R3.t) : w; }
    _draw(v) {
      const R = this.R, step = this.opts.step || R / 4, n = Math.floor(R / step + 1e-9), E = R * this.k + 0.3, o = this.opts;
      v.box([0, 0, -0.07], [2 * E, 2 * E, 0.12], { fill: col['panel'], stroke: alphaC(col['ink-3'], 0.35) }); v.flush();
      const warped = !!this.R3 || Math.abs(this.M[0][0] - 1) > 1e-9 || Math.abs(this.M[0][1]) > 1e-9 || Math.abs(this.M[1][0]) > 1e-9 || Math.abs(this.M[1][1] - 1) > 1e-9;
      for (let i = -n; i <= n; i++) {
        const a = i * step;
        if (warped) { v.line(this.W([a, -R]), this.W([a, R]), { color: col['line'], width: 1, alpha: 0.5 }); v.line(this.W([-R, a]), this.W([R, a]), { color: col['line'], width: 1, alpha: 0.5 }); }
        v.line(this.X3(this.T([a, -R])), this.X3(this.T([a, R])), { color: warped ? col['ice'] : col['line'], width: warped && !i ? 2 : 1, alpha: warped ? 0.6 : 1 });
        v.line(this.X3(this.T([-R, a])), this.X3(this.T([R, a])), { color: warped ? col['ice'] : col['line'], width: warped && !i ? 2 : 1, alpha: warped ? 0.6 : 1 });
      }
      const names = o.names || ['Re', 'Im'];
      v.arrow(this.W([-R - 0.08, 0]), this.W([R + 0.12, 0]), { color: col['ink-2'], width: 1.8, head: 9 });
      v.arrow(this.W([0, -R - 0.08]), this.W([0, R + 0.12]), { color: col['ink-2'], width: 1.8, head: 9 });
      v.text(this.W([R + 0.12 + 0.3 / this.k * 1.2, 0]), names[0], { font: '800 14px ' + FONT, color: col['ink'] });
      v.text(this.W([0, R + 0.12 + 0.22 / this.k * 1.2]), names[1], { font: '800 14px ' + FONT, color: col['ink'] });
      if (o.ticks !== false) for (let i = -n; i <= n; i++) {
        if (!i || (o.tickEvery && i % o.tickEvery)) continue; const a = i * step;
        v.text(this.W([a, 0]), num(a, 2), { font: '500 11px ' + MONO, color: col['ink-3'], dy: 11, halo: false });
        v.text(this.W([0, a]), num(a, 2) + (o.imag ? 'i' : ''), { font: '500 11px ' + MONO, color: col['ink-3'], dx: -16, halo: false });
      }
      if (o.circle) v.poly(v.circlePts([0, 0, 0.015], [0, 0, 1], o.circle * this.k, 120), { color: col['ink-3'], width: 1.3, dash: [4, 4], alpha: 0.9 });
      if (this.extra) this.extra(v, this);
      for (const p of this.projs) {
        const A = this.arrows.get(p.of), B = this.arrows.get(p.on); if (!A || !B) continue;
        const L = Math.hypot(B.v[0], B.v[1]) || 1, u = [B.v[0] / L, B.v[1] / L], d = A.v[0] * u[0] + A.v[1] * u[1], f = [u[0] * d, u[1] * d];
        v.line(this.W(A.v), this.W(f), { color: col['ink-3'], width: 1.5, dash: [4, 4] });
        v.line(this.W([0, 0]), this.W(f), { color: p.color || col['green'], width: 7, alpha: 0.55 });
        if (p.label) v.label(14, 22, p.label(d), { font: '700 14px ' + FONT, color: p.color || col['green'] });
      }
      if (this.R3) { const u = this.R3.u; v.line(this.W([-u[0] * R * 1.1, -u[1] * R * 1.1]), this.W([u[0] * R * 1.1, u[1] * R * 1.1]), { color: col['violet'], width: 2.2, dash: [7, 5] }); v.text(this.W([u[0] * R * 1.2, u[1] * R * 1.2]), 'flip line', { font: '700 12px ' + FONT, color: col['violet'] }); }
      for (const d of this.dots) v.ball(d.warp ? this.X3(this.T(d.p)) : this.W(d.p), d.r || 0.06, d.color || col['gold-bright'], d.alpha);
      for (const [, a] of this.arrows) {
        if (a.hidden) continue; const c0 = a.color || col['gold-bright'], F = a.from || [0, 0];
        const from3 = a.warp ? this.X3(this.T(F)) : this.W(F), tip3 = a.warp ? this.X3(this.T(a.v)) : this.W(a.v);
        v.arrow(from3, tip3, { color: c0, width: a.width || 3.4, head: 13, alpha: a.alpha, dash: a.dash });
        if (a.label) {
          const P = v.P(tip3), Q = v.P(from3); let dx = P.x - Q.x, dy = P.y - Q.y; const L = Math.hypot(dx, dy) || 1;
          if (a.mid) { v.text(V.lerp(from3, tip3, 0.5), a.label, { font: '700 13px ' + FONT, color: c0, dx: a.dx || 0, dy: a.dy || 0 }); continue; }
          v.text(tip3, typeof a.label === 'function' ? a.label(a) : a.label, { font: '700 13px ' + (a.mono ? MONO : FONT), color: c0, dx: dx / L * 16 + (a.dx || 0), dy: dy / L * 14 + (a.dy || 0) });
        }
      }
      if (o.title) v.label(12, 18, o.title, { font: '700 13px ' + FONT, color: col['ink'] });
      if (o.note) { const t = typeof o.note === 'function' ? o.note(this) : o.note; if (t) v.label(12, v.h - 14, t, { font: '500 12px ' + FONT, color: col['ink-3'] }); }
    }
  }

  /* ---------- kit: what one figure is made of: its moves, its buttons, and the words that go with them ---------- */
  let kit0 = null;
  function kit(root) {
    const K = { root, moves: [], parts: [], text: '', press: null, next: null, over: false };
    K.say = t => { if (t) K.text = t; };
    K.$ = sel => root.querySelector(sel);
    K.loop = moves => { K.parts.push(moves.length); K.moves.push(...moves); };
    K.example = K.loop;                      /* the worked example comes after the rest */
    K.lock = job => (...a) => { if (K.press) K.press(() => job(...a)); };
    K.on = (sel, job) => root.querySelectorAll(sel).forEach(b => b.addEventListener('click', K.lock(() => job(b))));
    return kit0 = K;
  }
  /* small helpers for the figures */
  const st1 = (a, b) => normState([c(a[0], a[1] || 0), c(b[0], b[1] || 0)]);
  const fromBits = (n, amps) => { const s = ket(n, 0).map(() => c(0)); for (const k in amps) { const v = amps[k]; s[parseInt(k, 2)] = Array.isArray(v) ? c(v[0], v[1]) : c(v); } return normState(s); };
  const pressed = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k ? 'true' : 'false'));
  const kept = {};                           /* something that takes long to work out is worked out once */
  const once = (name, work) => kept[name] || (kept[name] = work());

  /* ---------- the figures of the page, and starting one from its first picture ---------- */
  const made = {};
  const fig = (id, build) => { made[id] = build; };
  function open(id, root, more) {
    views.clear(); sizes.disconnect(); waiting = new Set(); now = 0; turning = null;
    seed(id + (more || '')); readColors(root.querySelector('.room'));
    made[id](root);
    const K = kit0;
    (async () => {
      for (const [text, move] of K.moves) {
        await new Promise(go => { K.next = go; });      /* every move waits for its turn */
        K.next = null;
        K.say(typeof text === 'function' ? text() : text);
        try { if (move) await move(); } catch (e) { console.error(e); }
      }
      K.over = true;
    })();
    return K;
  }

  const api = { V, Cx, c, G, axisAngle, ket, normState, apply1, applyC, applySwap, blochOf, probs, stateFromBloch, blochAngles, sample, collapse,
    View3D, Bloch, Bars, Hist, Register, Circuit, Plane, pressed, once, fig, open, tick, paint, settle, moving, tween, sleep, run, chance, ease, lerp, clamp, num, fmtC, pct, deg, ketLabel,
    col, alphaC, shade, mixWhite, FONT, MONO, signedAmp, TAU, S2, mk, kit, st1, fromBits, mv2, su2, films: {}, fonts: ['500 13px Fredoka', '600 13px Fredoka', '700 13px Fredoka', '400 13px "Atkinson Hyperlegible"', '700 13px "Atkinson Hyperlegible"', '400 13px "Noto Sans Math"', '400 13px "Small Digits"'],
    pause: ms => Math.min(ms, 200), forget: () => { turned = []; } };
  return api;
})();
