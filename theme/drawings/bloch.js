// The drawings of the page about the Bloch sphere. Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  /* ---------- basics (same system as the superconducting course) ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const $ = id => document.getElementById(id);
  const mk = (tag, at, par) => {
    const e = document.createElementNS(NS, tag);
    for (const k in at) e.setAttribute(k, at[k]);
    if (par) par.appendChild(e);
    return e;
  };
  const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const pressed = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k ? 'true' : 'false'));
  const pos = (el, x, y) => { el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1)); };
  const op = (el, v) => el.setAttribute('opacity', clamp(v, 0, 1).toFixed(3));
  const line = (el, x1, y1, x2, y2) => { el.setAttribute('x1', x1.toFixed(1)); el.setAttribute('y1', y1.toFixed(1)); el.setAttribute('x2', x2.toFixed(1)); el.setAttribute('y2', y2.toFixed(1)); };
  const setText = (el, s) => { s = String(s).replace(/ {2,}/g, m => '\u00a0'.repeat(m.length)); if (el && el.dataset.words !== s) { el.dataset.words = s; Drawings.words(el, s); } };
  const setAttr = (el, k, v) => { const s = String(v); if (el.getAttribute(k) !== s) el.setAttribute(k, s); };
  const show = (el, on) => setAttr(el, 'visibility', on ? 'inherit' : 'hidden');
  const pathOf = pts => pts.length ? 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') : 'M0 0';
  const TAU = 2 * Math.PI, DEG = Math.PI / 180, R2 = Math.SQRT1_2;


  /* ---------- drawing helpers ---------- */
  const txt = (g, x, y, s, cls, anchor) => { const e = mk('text', { class: cls || 'lb-xs', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g); setText(e, s); return e; };
  const lineEl = (g, cls, w, extra) => mk('line', Object.assign({ class: cls, 'stroke-width': w || 1 }, extra || {}), g);
  const pathEl = (g, cls, w, extra) => mk('path', Object.assign({ class: cls, fill: 'none', 'stroke-width': w || 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, extra || {}), g);
  const rectEl = (g, cls, x, y, w, h, extra) => mk('rect', Object.assign({ class: cls, x, y, width: w, height: h }, extra || {}), g);
  const circ = (g, cls, cx, cy, r, extra) => mk('circle', Object.assign({ class: cls, cx, cy, r }, extra || {}), g);
  const headPath = (x, y, ang, s) => { const a = ang + Math.PI, w = 0.45; return `M${x.toFixed(1)} ${y.toFixed(1)} L${(x + s * Math.cos(a - w)).toFixed(1)} ${(y + s * Math.sin(a - w)).toFixed(1)} L${(x + s * Math.cos(a + w)).toFixed(1)} ${(y + s * Math.sin(a + w)).toFixed(1)} Z`; };
  const arrowEl = (g, col, w, s) => {
    const gr = mk('g', {}, g);
    const ln = mk('line', { class: 's-' + col, 'stroke-width': w || 2, 'stroke-linecap': 'round' }, gr);
    const hd = mk('path', { class: 'f-' + col }, gr);
    return { g: gr, set(x1, y1, x2, y2) { const ang = Math.atan2(y2 - y1, x2 - x1), sz = s || 9; line(ln, x1, y1, x2 - Math.cos(ang) * sz * 0.6, y2 - Math.sin(ang) * sz * 0.6); hd.setAttribute('d', headPath(x2, y2, ang, sz)); return this; } };
  };
  const axes = (g, o) => {
    mk('line', { class: 's-ink3', x1: o.x0, y1: o.y0, x2: o.x1, y2: o.y0, 'stroke-width': 1 }, g);
    mk('line', { class: 's-ink3', x1: o.x0, y1: o.y0, x2: o.x0, y2: o.y1, 'stroke-width': 1 }, g);
    (o.xt || []).forEach(([v, l]) => { const x = o.X(v); mk('line', { class: 's-ink3', x1: x, y1: o.y0, x2: x, y2: o.y0 + 4, 'stroke-width': 1 }, g); txt(g, x, o.y0 + 13, l, 'lb-m'); });
    (o.yt || []).forEach(([v, l]) => { const y = o.Y(v); mk('line', { class: 's-ink3', x1: o.x0 - 4, y1: y, x2: o.x0, y2: y, 'stroke-width': 1 }, g); txt(g, o.x0 - 7, y, l, 'lb-m', 'end'); });
    if (o.xl) txt(g, o.xlx != null ? o.xlx : (o.x0 + o.x1) / 2, o.xly != null ? o.xly : o.y0 + 30, o.xl, 'lb-xs');
    if (o.yl) txt(g, o.ylx != null ? o.ylx : o.x0, o.yly != null ? o.yly : o.y1 - 12, o.yl, 'lb-xs', 'start');
  };

  /* ---------- numbers as text ---------- */
  const minus = s => String(s).replace(/-/g, '−');
  const fx = (v, d) => { let s = (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d); return minus(s); };
  const tr = (v, d) => { let s = fx(v, d); if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s === '−0' ? '0' : s; };
  const pct = v => { const p = Math.round(1000 * clamp(v, 0, 1)) / 10; return (Number.isInteger(p) ? p.toFixed(0) : p.toFixed(1)) + '%'; };
  const degS = rad => tr(rad / DEG, 1) + '°';

  /* ---------- vectors in 3D ---------- */
  const V = {
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sc: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
    len: a => Math.hypot(a[0], a[1], a[2]),
    unit: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    sph: (th, ph, r) => { const q = r == null ? 1 : r; return [q * Math.sin(th) * Math.cos(ph), q * Math.sin(th) * Math.sin(ph), q * Math.cos(th)]; }
  };
  // turn v about axis n by angle a (right-hand rule: counterclockwise seen from the tip of n)
  V.rot = (v, n, a) => {
    n = V.unit(n);
    const c = Math.cos(a), s = Math.sin(a), d = V.dot(n, v), x = V.cross(n, v);
    return [v[0] * c + x[0] * s + n[0] * d * (1 - c), v[1] * c + x[1] * s + n[1] * d * (1 - c), v[2] * c + x[2] * s + n[2] * d * (1 - c)];
  };
  // move from a to b along the sphere's surface (lengths are blended too)
  V.slerp = (a, b, t) => {
    const la = V.len(a), lb = V.len(b);
    if (la < 1e-6 || lb < 1e-6) return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
    const ua = V.unit(a), ub = V.unit(b), om = Math.acos(clamp(V.dot(ua, ub), -1, 1));
    let u;
    if (om < 1e-6) u = ua;
    else if (Math.PI - om < 1e-4) { const p = V.unit(Math.abs(ua[2]) < 0.9 ? V.cross(ua, [0, 0, 1]) : V.cross(ua, [1, 0, 0])); u = V.rot(ua, p, om * t); }
    else { const s = Math.sin(om); u = V.add(V.sc(ua, Math.sin((1 - t) * om) / s), V.sc(ub, Math.sin(t * om) / s)); }
    return V.sc(u, lerp(la, lb, t));
  };

  /* ---------- complex numbers [re, im] ---------- */
  const C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    sc: (a, s) => [a[0] * s, a[1] * s],
    conj: a => [a[0], -a[1]],
    abs: a => Math.hypot(a[0], a[1]),
    arg: a => Math.atan2(a[1], a[0]),
    ex: ph => [Math.cos(ph), Math.sin(ph)]
  };
  // a complex number as text, a + bi
  const cstr = (z, d) => {
    const dd = d == null ? 3 : d, lim = 0.5 * Math.pow(10, -dd);
    const re = Math.abs(z[0]) < lim ? 0 : z[0], im = Math.abs(z[1]) < lim ? 0 : z[1];
    if (im === 0) return tr(re, dd);
    const one = Math.abs(Math.abs(im) - 1) < lim;
    const imS = (one ? '' : tr(Math.abs(im), dd)) + 'i';
    if (re === 0) return (im < 0 ? '−' : '') + imS;
    return tr(re, dd) + (im < 0 ? ' − ' : ' + ') + imS;
  };
  // an angle in degrees between 0 and 360, as text
  const angS = z => { let a = C.arg(z) / DEG; if (a < -1e-9) a += 360; if (Math.abs(a - 360) < 0.05) a = 0; return tr(a, 1) + '°'; };

  /* ---------- one qubit ---------- */
  const Q = {
    st: (th, ph) => [[Math.cos(th / 2), 0], C.sc(C.ex(ph), Math.sin(th / 2))],
    bloch: s => { const ab = C.mul(C.conj(s[0]), s[1]); return [2 * ab[0], 2 * ab[1], C.abs(s[0]) ** 2 - C.abs(s[1]) ** 2]; },
    apply: (M, s) => [C.add(C.mul(M[0][0], s[0]), C.mul(M[0][1], s[1])), C.add(C.mul(M[1][0], s[0]), C.mul(M[1][1], s[1]))],
    // remove the global phase, so the number for 0 is real and not negative
    tidy: s => { if (C.abs(s[0]) < 1e-9) return [[0, 0], [C.abs(s[1]), 0]]; const k = C.ex(-C.arg(s[0])); return [C.mul(s[0], k), C.mul(s[1], k)]; },
    angles: v => { const L = V.len(v) || 1; const th = Math.acos(clamp(v[2] / L, -1, 1)); let ph = Math.atan2(v[1], v[0]); if (ph < 0) ph += TAU; if (Math.sin(th) < 1e-6) ph = 0; return [th, ph]; }
  };
  // R_n(a) = cos(a/2) I − i sin(a/2)(nx X + ny Y + nz Z)
  const Rm = (n, a) => {
    n = V.unit(n);
    const c = Math.cos(a / 2), s = Math.sin(a / 2);
    return [[[c, -s * n[2]], [-s * n[1], -s * n[0]]], [[s * n[1], -s * n[0]], [c, s * n[2]]]];
  };
  const GATES = {
    X: { m: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]], n: [1, 0, 0], a: Math.PI, rows: ['0   1', '1   0'] },
    Y: { m: [[[0, 0], [0, -1]], [[0, 1], [0, 0]]], n: [0, 1, 0], a: Math.PI, rows: ['0  −i', 'i   0'] },
    Z: { m: [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]], n: [0, 0, 1], a: Math.PI, rows: ['1   0', '0  −1'] },
    H: { m: [[[R2, 0], [R2, 0]], [[R2, 0], [-R2, 0]]], n: [R2, 0, R2], a: Math.PI, rows: ['0.707   0.707', '0.707  −0.707'] },
    S: { m: [[[1, 0], [0, 0]], [[0, 0], [0, 1]]], n: [0, 0, 1], a: Math.PI / 2, rows: ['1   0', '0   i'] },
    T: { m: [[[1, 0], [0, 0]], [[0, 0], [R2, R2]]], n: [0, 0, 1], a: Math.PI / 4, rows: ['1   0', '0   e^(i45°)'] }
  };

  /* ---------- the sphere ----------
     Ball(g, cx, cy, R, opts) draws the sphere with labelled X (orange), Y (green) and Z (blue) axes.
     Drag it to turn the view. Call the setters in draw(), then render(). */
  const Ball = (g, cx, cy, R, o0) => {
    const o = Object.assign({ az: 24 * DEG, el: 17 * DEG, labels: 'kets', drag: true, eq: true }, o0 || {});
    const turned = Drawings.turned, spot = cx + ' ' + cy;
    let [az, el] = turned[spot] || [o.az, o.el], cam, rv, uv, dirty = true;
    const setView = () => {
      const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
      cam = [ce * ca, ce * sa, se]; rv = [-sa, ca, 0]; uv = [-se * ca, -se * sa, ce]; dirty = true;
    };
    setView();
    const pr = p => [cx + R * V.dot(p, rv), cy - R * V.dot(p, uv)];
    const dep = p => V.dot(p, cam);
    const gB = mk('g', {}, g), gS = mk('g', {}, g), gM = mk('g', {}, g), gT = mk('g', {}, g);
    circ(gS, 'f-surface s-ink3', cx, cy, R, { 'stroke-width': 1.2, 'fill-opacity': 0.62 });
    const eqB = pathEl(gB, 's-ink3', 1, { 'stroke-dasharray': '3 4', opacity: 0.65 }), eqF = pathEl(gM, 's-ink3', 1);
    const AX = [
      { v: [1, 0, 0], c: 'heat', l: 'X', kp: '|+⟩', km: '|−⟩' },
      { v: [0, 1, 0], c: 'green', l: 'Y', kp: '|+i⟩', km: '|−i⟩' },
      { v: [0, 0, 1], c: 'ice', l: 'Z', kp: '|0⟩', km: '|1⟩' }
    ].map(a => ({
      a,
      f: lineEl(gM, 's-' + a.c, 1.5, { 'stroke-linecap': 'round' }),
      b: lineEl(gB, 's-' + a.c, 1.2, { 'stroke-dasharray': '3 4', opacity: 0.6 }),
      t: o.labels === 'none' ? null : txt(gT, 0, 0, a.l, 'lb-ax tc-' + a.c),
      kp: o.labels === 'kets' ? txt(gT, 0, 0, a.kp, 'lb-ket') : null,
      km: o.labels === 'kets' ? txt(gT, 0, 0, a.km, 'lb-ket') : null
    }));
    // overlays
    const ringsG = mk('g', {}, gM), ringsGB = mk('g', {}, gB);
    const rings = {};
    const axisG = mk('g', {}, gM);
    const rotAx = lineEl(axisG, 's-gold', 2, { 'stroke-dasharray': '6 4', 'stroke-linecap': 'round' });
    const rotAxT = txt(axisG, 0, 0, '', 'lb-g tc-gold');
    const dropL = lineEl(gM, 's-ink2', 1.2, { 'stroke-dasharray': '3 3' });
    const dropD = circ(gM, 'f-ice', 0, 0, 3.5);
    const arcs = {}, pts = {}, labs = {};
    const trailP = pathEl(gM, 's-violet', 2.6, { opacity: 0.35 });
    circ(gM, 'f-ink2', cx, cy, 2.4);
    const arrow = lineEl(gT, 's-violet', 3, { 'stroke-linecap': 'round' });
    const tip = circ(gT, 'f-violet', cx, cy - R, 5.5);
    const extraT = mk('g', {}, gT);
    let A = { v: [0, 0, 1], on: true, axis: null, axisLabel: '', drop: false, trail: null };
    const split = pts3 => {
      let f = '', b = '', pf = false, pb = false;
      for (const p of pts3) {
        const q = pr(p), s = q[0].toFixed(1) + ' ' + q[1].toFixed(1);
        if (dep(p) >= -1e-9) { f += (pf ? ' L' : ' M') + s; pf = true; pb = false; }
        else { b += (pb ? ' L' : ' M') + s; pb = true; pf = false; }
      }
      return [f.trim() || 'M0 0', b.trim() || 'M0 0'];
    };
    const circlePts = (n, c, N) => {
      n = V.unit(n);
      const a = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      const e1 = V.unit(V.cross(n, a)), e2 = V.cross(n, e1), rho = Math.sqrt(Math.max(0, 1 - c * c)), out = [];
      for (let i = 0; i <= N; i++) { const t = i / N * TAU; out.push(V.add(V.sc(n, c), V.add(V.sc(e1, rho * Math.cos(t)), V.sc(e2, rho * Math.sin(t))))); }
      return out;
    };
    const place = (el, v, dx, dy) => { const q = pr(v); el.setAttribute('x', (q[0] + (dx || 0)).toFixed(1)); el.setAttribute('y', (q[1] + (dy || 0)).toFixed(1)); };
    const renderStatic = () => {
      const eq = []; for (let i = 0; i <= 120; i++) { const t = i / 120 * TAU; eq.push([Math.cos(t), Math.sin(t), 0]); }
      const [ef, eb] = split(eq); setAttr(eqF, 'd', o.eq ? ef : 'M0 0'); setAttr(eqB, 'd', o.eq ? eb : 'M0 0');
      AX.forEach(x => {
        const v = x.a.v, front = dep(v) >= 0, near = front ? v : V.sc(v, -1), far = V.sc(near, -1);
        const qn = pr(V.sc(near, 1.22)), qf = pr(V.sc(far, 1.22));
        line(x.f, cx, cy, qn[0], qn[1]); line(x.b, cx, cy, qf[0], qf[1]);
        if (x.t) { if (x.a.l === 'Z') place(x.t, V.sc(v, 1.17), 13, 0); else place(x.t, V.sc(v, 1.36)); }
        if (x.kp) {
          if (x.a.l === 'Z') { place(x.kp, [0, 0, 1], -22, -9); place(x.km, [0, 0, -1], -22, 10); }
          else {
            const qa = pr(V.sc(v, 1.06)), qb = pr(V.sc(v, -1.06)), side = (q, sgn) => { const dx = q[0] - cx, dy = q[1] - cy, L = Math.hypot(dx, dy) || 1; return [-dy / L * 17 * sgn, dx / L * 17 * sgn]; };
            const sa = side(qa, x.a.l === 'X' ? -1 : 1), sb = side(qb, 1);
            x.kp.setAttribute('x', (qa[0] + sa[0]).toFixed(1)); x.kp.setAttribute('y', (qa[1] + sa[1]).toFixed(1));
            x.km.setAttribute('x', (qb[0] + sb[0]).toFixed(1)); x.km.setAttribute('y', (qb[1] + sb[1]).toFixed(1));
            op(x.km, dep(V.sc(v, -1)) < 0 ? 0.6 : 1); op(x.kp, dep(v) < 0 ? 0.6 : 1);
          }
        }
      });
      dirty = false;
    };
    const H = g.ownerSVGElement.viewBox.baseVal.height, at = (el, k) => Number(el.getAttribute(k));
    const clear = (el, s, dx, up) => {
      let x = at(el, 'x'), y = at(el, 'y'); const w = s.length * 3.2 + 4, k = w + 10;
      const names = AX.flatMap(a => [a.t, a.kp, a.km]).filter(Boolean);
      const free = (x, y) => x > s.length * 2.7 + 4 && names.every(o => Math.abs(x - at(o, 'x')) > w + o.textContent.length * 3.2 + 3 || Math.abs(y - at(o, 'y')) > 14);
      const ways = up ? [[0, 0], [0, -17], [0, 17]] : dx ? [[0, 0], [-2 * dx, 0], [0, 14]] : x < cx - 2 ? [[0, 0], [-k / 2, 0], [-k, 0], [k, 0], [0, 15]] : [[0, 0], [k / 2, 0], [k, 0], [-k, 0], [0, 15]];
      const way = ways.find(([a, b]) => free(x + a, y + b)); if (way) { x += way[0]; y += way[1]; }
      if (y < 10 || y > H - 10) { y = clamp(y, 10, H - 10); x += Math.abs(x - cx) < 60 ? w + 6 : 0; }
      el.setAttribute('x', x.toFixed(1)); el.setAttribute('y', y.toFixed(1));
    };
    const api = {
      pr, dep, circlePts, gT: extraT, cx, cy, R,
      get view() { return [az, el]; },
      setView(a, e) { az = a; el = e; setView(); },
      arrow(v) { A.on = !!v; if (v) A.v = v; return api; },
      axis(n, label) { A.axis = n; A.axisLabel = label || ''; return api; },
      drop(on) { A.drop = !!on; return api; },
      trail(list) { A.trail = list; return api; },
      // a circle on the sphere: points p with p · n = c (n a direction, c between −1 and 1)
      ring(key, n, c, cls, w) {
        let r = rings[key];
        if (!r) r = rings[key] = { f: pathEl(ringsG, cls || 's-gold', w || 2), b: pathEl(ringsGB, cls || 's-gold', (w || 2) * 0.7, { 'stroke-dasharray': '4 4', opacity: 0.55 }) };
        r.spec = n ? { n, c: c || 0 } : null; return api;
      },
      // a path through 3D points (not split front and back)
      arc(key, list, cls, w, dash) {
        let a = arcs[key];
        if (!a) a = arcs[key] = pathEl(gT, cls || 's-gold', w || 1.6, dash ? { 'stroke-dasharray': dash } : {});
        setAttr(a, 'd', list ? pathOf(list.map(pr)) : 'M0 0'); return api;
      },
      point(key, v, cls, r) {
        let p = pts[key];
        if (!p) p = pts[key] = circ(gT, cls || 'f-gold', 0, 0, r || 4.5);
        show(p, !!v); if (v) { const q = pr(v); pos(p, q[0], q[1]); op(p, dep(v) < -0.02 && V.len(v) > 0.5 ? 0.55 : 1); }
        return api;
      },
      label(key, v, s, cls, dx, dy, anchor) {
        let t = labs[key];
        if (!t) t = labs[key] = txt(gT, 0, 0, '', cls || 'lb-xs', anchor || 'middle');
        show(t, !!v); if (v) { if (dirty) renderStatic(); place(t, v, dx, dy); clear(t, s, dx); setText(t, s); }
        return api;
      },
      render() {
        if (dirty) renderStatic();
        for (const k in rings) {
          const r = rings[k];
          if (!r.spec) { setAttr(r.f, 'd', 'M0 0'); setAttr(r.b, 'd', 'M0 0'); continue; }
          const [f, b] = split(circlePts(r.spec.n, r.spec.c, 120)); setAttr(r.f, 'd', f); setAttr(r.b, 'd', b);
        }
        show(rotAx, !!A.axis); show(rotAxT, !!A.axis);
        if (A.axis) { const n = V.unit(A.axis), q1 = pr(V.sc(n, 1.3)), q2 = pr(V.sc(n, -1.3)); line(rotAx, q2[0], q2[1], q1[0], q1[1]); const ql = pr(V.sc(n, 1.44)); rotAxT.setAttribute('x', ql[0].toFixed(1)); rotAxT.setAttribute('y', ql[1].toFixed(1)); setText(rotAxT, A.axisLabel);
          if (AX.some(a => a.t && a.a.l === A.axisLabel && Math.hypot(at(a.t, 'x') - ql[0], at(a.t, 'y') - ql[1]) < 18)) show(rotAxT, false); else clear(rotAxT, A.axisLabel || '', 0, true); }
        show(arrow, A.on); show(tip, A.on);
        const v = A.v, q = pr(v), behind = dep(v) < -0.02 && V.len(v) > 0.3;
        if (A.on) { line(arrow, cx, cy, q[0], q[1]); pos(tip, q[0], q[1]); op(arrow, behind ? 0.55 : 1); op(tip, behind ? 0.55 : 1); }
        show(dropL, A.on && A.drop); show(dropD, A.on && A.drop);
        if (A.on && A.drop) { const z = pr([0, 0, v[2]]); line(dropL, q[0], q[1], z[0], z[1]); pos(dropD, z[0], z[1]); }
        setAttr(trailP, 'd', A.trail && A.trail.length > 1 ? pathOf(A.trail.map(pr)) : 'M0 0');
      }
    };
    if (o.drag) {
      const svg = g.ownerSVGElement;
      svg.classList.add('drag');
      const hit = circ(g, 'ball-hit', cx, cy, R * 1.05, { fill: 'transparent' });
      let d = null;
      const toSvg = e => { const m = svg.getScreenCTM(); if (!m) return [e.clientX, e.clientY]; const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const r = p.matrixTransform(m.inverse()); return [r.x, r.y]; };
      hit.addEventListener('pointerdown', e => { d = { p: toSvg(e), az, el }; try { hit.setPointerCapture(e.pointerId); } catch (_) {} });
      hit.addEventListener('pointermove', e => { if (!d) return; const q = toSvg(e); az = d.az - (q[0] - d.p[0]) * 0.012; el = clamp(d.el + (q[1] - d.p[1]) * 0.012, -1.25, 1.25); turned[spot] = [az, el]; setView(); });
      const end = () => { d = null; };
      hit.addEventListener('pointerup', end); hit.addEventListener('pointercancel', end); hit.addEventListener('lostpointercapture', end);
    }
    return api;
  };

  /* A flat grid for complex numbers: real part across, imaginary part up. Arrows can start anywhere (for adding). */
  const CPlane = (g, cx, cy, R, o0) => {
    const o = Object.assign({ label: '', unit: true, ticks: true, ext: 12 }, o0 || {});
    const X = R + o.ext;
    lineEl(g, 's-ink3', 1, { x1: cx - X, y1: cy, x2: cx + X, y2: cy });
    lineEl(g, 's-ink3', 1, { x1: cx, y1: cy + X, x2: cx, y2: cy - X });
    if (o.unit) circ(g, 's-line', cx, cy, R, { fill: 'none', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' });
    if (o.ticks) { txt(g, cx + X + 6, cy, 'real', 'lb-xs', 'start'); txt(g, cx + 6, cy - X - 6, 'imaginary', 'lb-xs', 'start'); txt(g, cx + R - 2, cy + 11, '1', 'lb-m', 'end'); txt(g, cx - 8, cy - R + 2, 'i', 'lb-m', 'end'); }
    if (o.label) txt(g, cx, cy + R + 32, o.label, 'lb-s');
    const P = z => [cx + R * z[0], cy - R * z[1]];
    const ars = {}, arcsP = {};
    return {
      P,
      arrow(key, col, z, from, label, w) {
        let a = ars[key];
        if (!a) a = ars[key] = { ar: arrowEl(g, col, w || 2.6, 9), t: txt(g, 0, 0, '', 'lb-g tc-' + col) };
        a.at = null;
        if (!z) { show(a.ar.g, false); show(a.t, false); return; }
        const f = from || [0, 0], s = P(f), e = P(C.add(f, z)), L = Math.hypot(e[0] - s[0], e[1] - s[1]);
        show(a.ar.g, L > 3); if (L > 3) a.ar.set(s[0], s[1], e[0], e[1]);
        show(a.t, !!label && L > 3);
        if (label) { const ang = Math.atan2(e[1] - s[1], e[0] - s[0]), ca = Math.cos(ang), sa = Math.sin(ang); const put = far => { a.at = [e[0] + 8 * ca + far * sa, e[1] + 8 * sa - far * ca, label.length]; }; put(13);
          for (const k in ars) { if (k === key) break; const o = ars[k].at; if (o && L > 3 && Math.abs(o[0] - a.at[0]) < (o[2] + label.length) * 3.4 && Math.abs(o[1] - a.at[1]) < 12) { put(Math.abs(sa) < 0.3 && ca > 0 ? -26 : -13); break; } }
          a.t.setAttribute('x', a.at[0].toFixed(1)); a.t.setAttribute('y', a.at[1].toFixed(1)); setText(a.t, label); }
      },
      // a small arc showing the angle of z, measured from the real axis
      angle(key, col, z, r) {
        let a = arcsP[key];
        if (!a) a = arcsP[key] = pathEl(g, 's-' + col, 1.6);
        if (!z || C.abs(z) < 1e-6) { setAttr(a, 'd', 'M0 0'); return; }
        let ang = C.arg(z); if (ang < 0) ang += TAU;
        const rr = (r || 0.26) * R, n = Math.max(2, Math.ceil(ang / 0.08)), list = [];
        for (let i = 0; i <= n; i++) { const t = ang * i / n; list.push([cx + rr * Math.cos(t), cy - rr * Math.sin(t)]); }
        setAttr(a, 'd', pathOf(list));
      }
    };
  };

  /* Bars for chances: labels on the left, value on the right. */
  const Bars = (g, x, y, w, labels, cls, gap) => {
    const Hh = 12, G = gap || 22;
    const rows = labels.map((lb, i) => {
      const yy = y + i * G;
      const l = txt(g, x - 8, yy + Hh / 2, lb, 'lb-bar', 'end');
      rectEl(g, 'track', x, yy, w, Hh, { rx: 3 });
      const r = rectEl(g, (cls && cls[i]) || 'f-green', x, yy, 0, Hh, { rx: 3 });
      const t = txt(g, x + w + 8, yy + Hh / 2, '', 'lb-bar', 'start');
      return { l, r, t };
    });
    return {
      set(vals, names) {
        rows.forEach((row, i) => {
          if (names && names[i] != null) setText(row.l, names[i]);
          const v = vals ? vals[i] : null;
          if (v == null) { setAttr(row.r, 'width', 0); setText(row.t, ''); return; }
          setAttr(row.r, 'width', (w * clamp(v, 0, 1)).toFixed(1)); setText(row.t, pct(v));
        });
      }
    };
  };
  /* Lines of working, in mono type. */
  const Lines = (g, x, y, dy, n, cls) => {
    const L = []; for (let i = 0; i < n; i++) L.push(txt(g, x, y + i * dy, '', cls || 'lb-m tc-ink', 'start'));
    return { set(arr) { L.forEach((t, i) => setText(t, (arr && arr[i]) || '')); }, els: L };
  };

  /* ---------- the worked-example player ----------
     exPlayer(figId, prefix, listId, spec). spec.stages is a list, one per step, each with:
       d (seconds), v (arrow target) or rot {n, a} (turn about n by a), axis / axisLabel, ring {n, c}, ring2 {n, c},
       drop, pts [{v, cls, label, dx, dy}], lines [..], bars [..], r1, r2, amps [[re,im],[re,im]] for the grid.
     spec.ball {cx, cy, R, ...}, spec.plane {cx, cy, R}, spec.lines {x, y, dy, n}, spec.bars {x, y, w, labels, cls}.
     spec.v0 is the arrow at the start. spec.extra(g) may return { draw(k, e, S) } for anything else. */
  const exPlayer = (figId, pfx, listId, spec) => addAnim(figId, () => {
    const g = $(pfx + '-g'), r1 = $(pfx + '-r1'), r2 = $(pfx + '-r2');
    const st = spec.stages, n = st.length;
    const S = stager(pfx, n, st.map(s => s.d || 4.8), listId, { offset: spec.offset || 0 });
    const B = spec.ball ? Ball(g, spec.ball.cx || 150, spec.ball.cy || 150, spec.ball.R || 104, spec.ball) : null;
    const PL = spec.plane ? CPlane(g, spec.plane.cx, spec.plane.cy, spec.plane.R, spec.plane) : null;
    const lo = spec.lines || {};
    const LN = Lines(g, lo.x != null ? lo.x : 330, lo.y != null ? lo.y : 40, lo.dy || 27, lo.n || 6, lo.cls);
    const BR = spec.bars ? Bars(g, spec.bars.x, spec.bars.y, spec.bars.w || 180, spec.bars.labels, spec.bars.cls, spec.bars.gap) : null;
    const X = spec.extra ? spec.extra(g, B, PL) : null;
    const ends = []; let cur = spec.v0 || [0, 0, 1];
    st.forEach(s => { if (s.vfrom) cur = s.vfrom; if (s.rot) cur = V.rot(cur, s.rot.n, s.rot.a); else if (s.v) cur = s.v; ends.push(cur.slice()); });
    let ampsPrev = spec.amps0 || null;
    const ampEnds = []; st.forEach(s => { if (s.amps) ampsPrev = s.amps; ampEnds.push(ampsPrev); });
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, s = st[k], prev = s.vfrom || (k ? ends[k - 1] : (spec.v0 || [0, 0, 1]));
        const md = s.md || Math.min(2.4, (s.d || 4.8) * 0.5), e = S.e(md);
        let v = prev;
        if (s.rot) v = V.rot(prev, s.rot.n, s.rot.a * e); else if (s.v) v = V.slerp(prev, s.v, e);
        if (B) {
          B.arrow(s.noArrow ? null : v);
          B.axis(s.rot && s.showAxis !== false ? s.rot.n : (s.axis || null), s.axisLabel || '');
          if (s.rot && s.trail !== false) { const list = []; for (let i = 0; i <= 30; i++) list.push(V.rot(prev, s.rot.n, s.rot.a * e * i / 30)); B.trail(list); }
          else B.trail(s.v && s.trail && k ? (() => { const list = []; for (let i = 0; i <= 30; i++) list.push(V.slerp(prev, s.v, e * i / 30)); return list; })() : null);
          B.ring('a', s.ring ? s.ring.n : null, s.ring ? s.ring.c : 0);
          B.ring('b', s.ring2 ? s.ring2.n : null, s.ring2 ? s.ring2.c : 0, 's-violet', 1.6);
          B.drop(!!s.drop);
          const P = s.pts || [];
          for (let i = 0; i < 6; i++) {
            const p = P[i];
            B.point('p' + i, p ? p.v : null, p ? (p.cls || 'f-gold') : 'f-gold', p ? p.r : 4.5);
            B.label('l' + i, p && p.label ? V.sc(p.v, 1) : null, p ? (p.label || '') : '', p ? (p.lcls || 'lb-ket') : '', p ? (p.dx || 0) : 0, p ? (p.dy != null ? p.dy : -12) : 0);
          }
          B.render();
        }
        if (PL) {
          const A0 = s.from || (k ? ampEnds[k - 1] : (spec.amps0 || null)), A1 = ampEnds[k];
          const bp = (a, b) => { const ra = C.abs(a), rb = C.abs(b); let A = C.arg(a), Bn = C.arg(b); if (ra < 1e-6) A = Bn; if (rb < 1e-6) Bn = A; let d = Bn - A; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return C.sc(C.ex(A + d * e), lerp(ra, rb, e)); };
          const bl = (a, b) => C.add(C.sc(a, 1 - e), C.sc(b, e));
          const blend = (a, b) => (!a ? b : !b ? a : s.polar ? [bp(a[0], b[0]), bp(a[1], b[1])] : [bl(a[0], b[0]), bl(a[1], b[1])]);
          const A = blend(A0, A1);
          if (A) { PL.arrow('a', 'ice', A[0], null, s.la || 'for 0'); PL.arrow('b', 'heat', A[1], null, s.lb || 'for 1'); }
          if (spec.planeDraw) spec.planeDraw(PL, s, e, A);
        }
        LN.set(s.lines || []);
        if (BR) BR.set(s.bars || null, s.barNames || null);
        if (X && X.draw) X.draw(k, e, S, v);
        setText(r1, s.r1 || ''); setText(r2, s.r2 || ''); S.label();
      }
    };
  });

  /* a state a|0> + b|1> as text, e.g. 0.866|0⟩ + 0.5i|1⟩ or 0.707|0⟩ + (0.5 + 0.5i)|1⟩ */
  const stateS = (s, d) => {
    const dd = d == null ? 3 : d, lim = 0.5 * Math.pow(10, -dd);
    const part = z => {
      const re = Math.abs(z[0]) < lim ? 0 : z[0], im = Math.abs(z[1]) < lim ? 0 : z[1];
      if (re === 0 && im === 0) return null;
      if (im === 0) return { neg: re < 0, body: Math.abs(Math.abs(re) - 1) < lim ? '' : tr(Math.abs(re), dd) };
      if (re === 0) return { neg: im < 0, body: (Math.abs(Math.abs(im) - 1) < lim ? '' : tr(Math.abs(im), dd)) + 'i' };
      return { neg: false, body: '(' + cstr(z, dd) + ')' };
    };
    const a = part(s[0]), b = part(s[1]);
    let out = '';
    if (a) out = (a.neg ? '−' : '') + a.body + '|0⟩';
    if (b) out += (a ? (b.neg ? ' − ' : ' + ') : (b.neg ? '−' : '')) + b.body + '|1⟩';
    return out || '0';
  };

  // dashed across-and-up parts of a complex number on a grid
  const legsEl = (g, PL, cls) => {
    const a = lineEl(g, cls || 's-ink2', 1.3, { 'stroke-dasharray': '4 3' }), b = lineEl(g, cls || 's-ink2', 1.3, { 'stroke-dasharray': '4 3' });
    const ta = txt(g, 0, 0, '', 'lb-m'), tb = txt(g, 0, 0, '', 'lb-m', 'start');
    return {
      set(z, la, lb) {
        const on = !!z; [a, b, ta, tb].forEach(el => show(el, on)); if (!on) return;
        const o = PL.P([0, 0]), p = PL.P([z[0], 0]), q = PL.P(z);
        line(a, o[0], o[1], p[0], p[1]); line(b, p[0], p[1], q[0], q[1]);
        ta.setAttribute('x', ((o[0] + p[0]) / 2).toFixed(1)); ta.setAttribute('y', (o[1] + (z[1] >= 0 ? 13 : -13)).toFixed(1)); setText(ta, la || '');
        tb.setAttribute('x', (p[0] + (z[0] >= 0 ? 7 : -40)).toFixed(1)); tb.setAttribute('y', ((p[1] + q[1]) / 2).toFixed(1)); setText(tb, lb || '');
      }
    };
  };

  /* guides on a Ball for an arrow v: theta arc from the Z axis, phi arc in the floor, floor shadow and the drop from the tip */
  const angleGuides = (B, v, o) => {
    const on = !!v && o !== false, opt = o || {};
    const L = v ? V.len(v) : 0, u = v && L > 1e-6 ? V.sc(v, 1 / L) : [0, 0, 1];
    const th = Math.acos(clamp(u[2], -1, 1)); let ph = Math.atan2(u[1], u[0]); if (ph < 0) ph += TAU;
    const thA = [], phA = [];
    if (on && opt.theta !== false) for (let i = 0; i <= 24; i++) thA.push(V.sc(V.slerp([0, 0, 1], u, i / 24), 0.32));
    if (on && opt.phi !== false && Math.sin(th) > 0.05) for (let i = 0; i <= 30; i++) { const t = ph * i / 30; phA.push([0.38 * Math.cos(t), 0.38 * Math.sin(t), 0]); }
    B.arc('gth', thA.length ? thA : null, 's-gold', 1.8);
    B.arc('gph', phA.length ? phA : null, 's-gold', 1.8);
    B.label('lth', thA.length ? V.sc(V.slerp([0, 0, 1], u, 0.5), 0.46) : null, 'θ', 'lb-g tc-gold');
    B.label('lph', phA.length ? [0.52 * Math.cos(ph / 2), 0.52 * Math.sin(ph / 2), 0] : null, 'φ', 'lb-g tc-gold');
    const sh = on && opt.shadow !== false && Math.sin(th) > 0.05;
    B.arc('gfl', sh ? [[0, 0, 0], [v[0], v[1], 0]] : null, 's-ink3', 1.3, '4 3');
    B.arc('gup', sh ? [[v[0], v[1], 0], v] : null, 's-ink3', 1.3, '4 3');
  };

  /* a small seeded random number source, so the shot animations repeat the same way */
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* the direction of a reading: a blue dashed line through the center with its +1 and −1 ends marked */
  const dirLine = (B, n, labels) => {
    const on = !!n, u = on ? V.unit(n) : [0, 0, 1];
    B.arc('dirl', on ? [V.sc(u, -1.25), V.sc(u, 1.25)] : null, 's-ice', 1.8, '7 4');
    B.point('dirp', on ? u : null, 'f-ice', 4.5); B.point('dirm', on ? V.sc(u, -1) : null, 'f-ice', 4.5);
    B.label('dirpt', on && labels !== false ? V.sc(u, 1.36) : null, '+1', 'lb-g tc-ice'); B.label('dirmt', on && labels !== false ? V.sc(u, -1.36) : null, '−1', 'lb-g tc-ice');
  };
  /* the angle between two directions, drawn as a small arc from a to b */
  const angArc = (B, a, b, key, lab) => {
    if (!a || !b) { B.arc(key || 'ang', null); B.label((key || 'ang') + 't', null, ''); return; }
    const ua = V.unit(a), ub = V.unit(b), list = []; for (let i = 0; i <= 24; i++) list.push(V.sc(V.slerp(ua, ub, i / 24), 0.34));
    B.arc(key || 'ang', list, 's-gold', 1.8); B.label((key || 'ang') + 't', V.sc(V.slerp(ua, ub, 0.5), 0.5), lab || 'γ', 'lb-g tc-gold');
  };

/* ---------- hero.js ---------- */
{
/* hero: the whole picture, theta and phi sliders */
addAnim('fig-hx', () => {
  const g = $('hx-g'), sT = $('hx-th'), sP = $('hx-ph'), oT = $('hx-tho'), oP = $('hx-pho'), r1 = $('hx-r1'), r2 = $('hx-r2');
  const B = Ball(g, 135, 150, 98);
  const PA = CPlane(g, 352, 84, 44, { label: 'number for 0', ticks: false });
  const PB = CPlane(g, 522, 84, 44, { label: 'number for 1', ticks: false });
  const LN = Lines(g, 290, 186, 24, 2);
  const BR = Bars(g, 395, 236, 190, ['chance of 0', 'chance of 1'], ['f-ice', 'f-heat']);
  const DEMO = [[60, 90], [0, 0], [90, 0], [90, 90], [90, 180], [90, 270], [120, 45], [180, 0], [30, 300]];
  let demo = !reduceMotion, dd = 0, di = 0, from = [60, 90], to = [60, 90];
  [sT, sP].forEach(el => el.addEventListener('input', () => { demo = false; }));
  return {
    step(dt) {
      if (!demo) return;
      dd += dt;
      if (dd > 3.4) { dd = 0; di = (di + 1) % DEMO.length; from = [Number(sT.value), Number(sP.value)]; to = DEMO[di]; }
      const e = sm(dd / 1.6);
      let dp = to[1] - from[1]; if (dp > 180) dp -= 360; if (dp < -180) dp += 360;
      sT.value = String(Math.round(lerp(from[0], to[0], e)));
      sP.value = String(Math.round(((from[1] + dp * e) % 360 + 360) % 360));
    },
    draw() {
      const th = Number(sT.value) * DEG, ph = Number(sP.value) * DEG;
      setText(oT, sT.value + '°'); setText(oP, sP.value + '°');
      const s = Q.st(th, ph), v = Q.bloch(s);
      B.arrow(v).ring('lat', [0, 0, 1], Math.cos(th)).render();
      PA.arrow('a', 'ice', s[0], null, ''); PA.angle('a', 'ice', s[0]);
      PB.arrow('b', 'heat', s[1], null, ''); PB.angle('b', 'heat', s[1]);
      const p0 = C.abs(s[0]) ** 2;
      LN.set(['state = ' + stateS(s), '(x, y, z) = (' + tr(v[0], 3) + ', ' + tr(v[1], 3) + ', ' + tr(v[2], 3) + ')']);
      BR.set([p0, 1 - p0]);
      setText(r1, 'θ = ' + sT.value + '°, φ = ' + sP.value + '°. The chance of reading 0 is ' + pct(p0) + '.');
      setText(r2, 'The number for 0 is ' + cstr(s[0]) + ', and the number for 1 is ' + cstr(s[1]) + ', with size ' + tr(C.abs(s[1]), 3) + ' at angle ' + (C.abs(s[1]) < 1e-6 ? 'none (size 0)' : angS(s[1])) + '.');
    }
  };
});

}
/* ---------- t01.js ---------- */
{
/* Topic: what a qubit's state is */
addAnim('fig-t1m', () => {
  const g = $('t1m-g'), sa = $('t1m-a'), sg = $('t1m-ga'), sd = $('t1m-db'), oa = $('t1m-ao'), og = $('t1m-gao'), od = $('t1m-dbo'), r1 = $('t1m-r1'), r2 = $('t1m-r2');
  const PA = CPlane(g, 118, 132, 76, { label: 'number for 0, α' });
  const PB = CPlane(g, 322, 132, 76, { label: 'number for 1, β' });
  const LN = Lines(g, 452, 40, 26, 5);
  const BR = Bars(g, 540, 214, 90, ['chance of 0', 'chance of 1'], ['f-ice', 'f-heat']);
  const DEMO = [[60, 0, 90], [60, 0, 0], [60, 0, 180], [60, 90, 270], [80, 0, 45], [30, 200, 30], [100, 0, 0], [71, 0, 90]];
  let demo = !reduceMotion, dd = 0, di = 0, from = DEMO[0], to = DEMO[0];
  [sa, sg, sd].forEach(el => el.addEventListener('input', () => { demo = false; }));
  const wrapTo = (f, t, e) => { let d = t - f; if (d > 180) d -= 360; if (d < -180) d += 360; return ((f + d * e) % 360 + 360) % 360; };
  return {
    step(dt) {
      if (!demo) return;
      dd += dt;
      if (dd > 3.6) { dd = 0; di = (di + 1) % DEMO.length; from = [Number(sa.value), Number(sg.value), Number(sd.value)]; to = DEMO[di]; }
      const e = sm(dd / 1.6);
      sa.value = String(Math.round(lerp(from[0], to[0], e))); sg.value = String(Math.round(wrapTo(from[1], to[1], e) / 5) * 5); sd.value = String(Math.round(wrapTo(from[2], to[2], e) / 5) * 5);
    },
    draw() {
      const a = Number(sa.value) / 100, b = Math.sqrt(Math.max(0, 1 - a * a)), ga = Number(sg.value) * DEG, db = Number(sd.value) * DEG;
      const al = C.sc(C.ex(ga), a), be = C.sc(C.ex(db), b);
      setText(oa, tr(a, 2)); setText(og, sg.value + '°'); setText(od, sd.value + '°');
      PA.arrow('a', 'ice', al, null, ''); PA.angle('a', 'ice', a > 0.02 ? al : null);
      PB.arrow('b', 'heat', be, null, ''); PB.angle('b', 'heat', b > 0.02 ? be : null);
      LN.set(['α = ' + cstr(al), 'size ' + tr(a, 2) + ', angle ' + (a > 0 ? sg.value + '°' : 'none'), 'β = ' + cstr(be), 'size ' + tr(b, 3) + ', angle ' + (b > 0.0005 ? sd.value + '°' : 'none')]);
      BR.set([a * a, b * b]);
      setText(r1, 'Number for 0 is ' + cstr(al) + ', size ' + tr(a, 2) + '. Number for 1 is ' + cstr(be) + ', size ' + tr(b, 3) + '.');
      setText(r2, 'Chance of 0 = ' + tr(a, 2) + '² = ' + tr(a * a, 3) + ' and chance of 1 = ' + tr(b, 3) + '² = ' + tr(b * b, 3) + '. They add up to 1, whatever the two angles are.');
    }
  };
});

/* picture for steps 4 to 8: size, angle, and multiplying adds angles */
addAnim('fig-t1s4', () => {
  const g = $('t1s4-g'), r1 = $('t1s4-r1'), r2 = $('t1s4-r2');
  const S = stager('t1s4', 6, [4.4, 4.6, 4.6, 4.8, 5, 5]);
  const PL = CPlane(g, 190, 138, 104);
  const L = legsEl(g, PL);
  const ar = arrowEl(g, 'violet', 2.8, 10);
  const lab = txt(g, 0, 0, '', 'lb-g tc-violet');
  const arc = pathEl(g, 's-gold', 1.8), arcT = txt(g, 0, 0, '', 'lb-g tc-gold');
  const W = [0, 1].map(i => txt(g, 360, 96 + i * 30, '', 'lb-m tc-ink', 'start'));
  const LINES = [['z = 0.5 + 0.5i', 'across 0.5, up 0.5'], ['|z| = √(0.5² + 0.5²)', '    = √0.5 = 0.7071'], ['cos φ = 0.5 ÷ 0.7071 = 0.7071', 'so φ = 45°'], ['e^(i45°) = cos 45° + i sin 45°', '        = 0.7071 + 0.7071i'], ['e^(i45°) × e^(i45°) = e^(i90°)', '                    = i'], ['i × i = e^(i90°) × e^(i90°)', '      = e^(i180°) = −1']];
  const R1 = ['The number 0.5 + 0.5i is the point 0.5 across and 0.5 up.', 'Its size is the long side of the right triangle.', 'Its angle, measured from the across direction, is 45°.', 'The number of size 1 at 45° is e^(i45°).', 'Multiply e^(i45°) by itself: the angles add to 90°.', 'Multiply i by i: the angles add to 180°.'];
  const R2 = ['The dashed lines are its real part, 0.5, and its imaginary part, 0.5.', 'By Pythagoras, |z| = √(0.25 + 0.25) = √0.5 = 0.7071.', 'cos φ = 0.5 ÷ 0.7071 = 0.7071 and sin φ = 0.7071, the values at 45°.', 'Stretch the arrow to size 1 and keep the angle: 0.7071 + 0.7071i.', 'The size stays 1 and the arrow turns 45° more, to i, straight up.', 'The arrow turns 90° more and lands on −1. This is i² = −1, seen as angles.'];
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k, e = S.e(2);
      let r = 0.7071, ang = 45 * DEG;
      if (k === 3) r = lerp(0.7071, 1, e);
      if (k >= 4) r = 1;
      if (k === 4) ang = lerp(45, 90, e) * DEG;
      if (k === 5) ang = lerp(90, 180, e) * DEG;
      const z = C.sc(C.ex(ang), r), o = PL.P([0, 0]), q = PL.P(z);
      L.set(k <= 2 ? [0.5, 0.5] : null, '0.5', '0.5');
      show(ar.g, k >= 1); ar.set(o[0], o[1], q[0], q[1]);
      show(lab, k >= 1); lab.setAttribute('x', (q[0] + 16 * Math.cos(-ang) + 6).toFixed(1)); lab.setAttribute('y', (q[1] + 16 * Math.sin(-ang) - 6).toFixed(1));
      setText(lab, k <= 2 ? '0.7071' : k === 3 ? 'e^(i45°)' : k === 4 ? (e > 0.98 ? 'i' : '') : (e > 0.98 ? '−1' : ''));
      const showArc = k >= 2, A = k >= 4 ? ang : 45 * DEG, rr = 34;
      const pts = []; for (let i = 0; i <= 40; i++) { const t = A * i / 40; pts.push([o[0] + rr * Math.cos(t), o[1] - rr * Math.sin(t)]); }
      setAttr(arc, 'd', showArc ? pathOf(pts) : 'M0 0');
      show(arcT, showArc); arcT.setAttribute('x', (o[0] + 50 * Math.cos(A / 2)).toFixed(1)); arcT.setAttribute('y', (o[1] - 50 * Math.sin(A / 2)).toFixed(1)); setText(arcT, tr(A / DEG, 0) + '°');
      W.forEach((t, i) => setText(t, LINES[k][i]));
      setText(r1, R1[k]); setText(r2, R2[k]); S.label();
    }
  };
});

/* worked example 1: 0.6|0> + 0.8|1> */
exPlayer('fig-t1e1', 't1e1', 't1e1-w', {
  plane: { cx: 150, cy: 140, R: 100 },
  lines: { x: 320, y: 44, dy: 28, n: 6 },
  bars: { x: 432, y: 212, w: 176, labels: ['chance of 0', 'chance of 1'], cls: ['f-ice', 'f-heat'] },
  amps0: [[0.6, 0], [0.8, 0]],
  stages: [
    { d: 4.4, amps: [[0.6, 0], [0.8, 0]], lines: ['state = 0.6|0⟩ + 0.8|1⟩'], r1: 'The state 0.6|0⟩ + 0.8|1⟩.', r2: 'The blue arrow is the number for 0 and the orange arrow is the number for 1. Follow the working below, one line at a time.' },
    { d: 4.6, lines: ['state = 0.6|0⟩ + 0.8|1⟩', 'size of 0.6 = √(0.6² + 0²) = 0.6', 'P(0) = 0.6² = 0.36'], bars: [0.36, null], r1: 'P(0) = 0.6² = 0.36.', r2: 'The number for 0 has no imaginary part, so its size is 0.6, the length of the blue arrow.' },
    { d: 4.6, lines: ['state = 0.6|0⟩ + 0.8|1⟩', 'size of 0.6 = √(0.6² + 0²) = 0.6', 'P(0) = 0.6² = 0.36', 'P(1) = 0.8² = 0.64'], bars: [0.36, 0.64], r1: 'P(1) = 0.8² = 0.64.', r2: 'The orange arrow has length 0.8, so the chance of reading 1 is 0.64.' },
    { d: 5, lines: ['state = 0.6|0⟩ + 0.8|1⟩', 'size of 0.6 = √(0.6² + 0²) = 0.6', 'P(0) = 0.6² = 0.36', 'P(1) = 0.8² = 0.64', '0.36 + 0.64 = 1 ✔'], bars: [0.36, 0.64], r1: 'Check: 0.36 + 0.64 = 1 ✔', r2: 'The pair is normalized. In 1,000 readings, expect about 360 zeros and 640 ones.' }
  ]
});

/* worked example 2: 0.6|0> + 0.8i|1> */
exPlayer('fig-t1e2', 't1e2', 't1e2-w', {
  plane: { cx: 150, cy: 140, R: 100 },
  lines: { x: 320, y: 44, dy: 28, n: 6 },
  bars: { x: 432, y: 212, w: 176, labels: ['chance of 0', 'chance of 1'], cls: ['f-ice', 'f-heat'] },
  amps0: [[0.6, 0], [0, 0.8]],
  extra: (g, B, PL) => {
    const L = legsEl(g, PL);
    return {
      draw(k, e, S) {
        L.set(k === 1 ? [0, 0.8] : null, 'a = 0', 'b = 0.8');
        PL.angle('b', 'heat', k >= 2 ? [0, 0.8] : null, 0.24);
        if (k === 4) { const ang = 90 * (0.5 + 0.5 * Math.cos(TAU * S.t / 3.4)) * DEG; PL.arrow('b', 'heat', C.sc(C.ex(ang), 0.8), null, 'for 1'); PL.angle('b', 'heat', C.ex(ang), 0.24); }
      }
    };
  },
  stages: [
    { d: 4.4, amps: [[0.6, 0], [0, 0.8]], lines: ['state = 0.6|0⟩ + 0.8i|1⟩'], r1: 'The state 0.6|0⟩ + 0.8i|1⟩.', r2: 'The orange arrow now points straight up. Follow the working below, one line at a time.' },
    { d: 4.6, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', '0.8i = a + bi with a = 0, b = 0.8'], r1: 'Write 0.8i as a + bi: a = 0 and b = 0.8.', r2: 'There is nothing across and 0.8 up.' },
    { d: 4.8, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', '0.8i = a + bi with a = 0, b = 0.8', 'size √(0² + 0.8²) = 0.8', 'angle 90°'], r1: 'Size 0.8, angle 90°.', r2: 'cos φ = 0 ÷ 0.8 = 0 and sin φ = 0.8 ÷ 0.8 = 1, the values at 90°.' },
    { d: 4.6, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', '0.8i = a + bi with a = 0, b = 0.8', 'size √(0² + 0.8²) = 0.8', 'angle 90°', 'P(1) = 0.8² = 0.64, P(0) = 0.36'], bars: [0.36, 0.64], r1: 'P(1) = 0.64 and P(0) = 0.36.', r2: 'The chances use only the sizes, 0.6 and 0.8.' },
    { d: 6, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', '0.8i = a + bi with a = 0, b = 0.8', 'size √(0² + 0.8²) = 0.8', 'angle 90°', 'P(1) = 0.8² = 0.64, P(0) = 0.36', 'same as 0.6|0⟩ + 0.8|1⟩'], bars: [0.36, 0.64], r1: 'The same chances as example 1.', r2: 'Watch the orange arrow turn between 0° and 90°. Its size stays 0.8, so the bars do not move.' }
  ]
});

/* worked example 3: size and angle of 0.5 + 0.5i */
exPlayer('fig-t1e3', 't1e3', 't1e3-w', {
  plane: { cx: 150, cy: 140, R: 100 },
  lines: { x: 320, y: 44, dy: 28, n: 6 },
  bars: { x: 432, y: 212, w: 176, labels: ['chance of 0', 'chance of 1'], cls: ['f-ice', 'f-heat'] },
  amps0: [[0.7071, 0], [0.5, 0.5]],
  extra: (g, B, PL) => {
    const L = legsEl(g, PL);
    return { draw(k) { L.set(k === 1 ? [0.5, 0.5] : null, '0.5', '0.5'); PL.angle('b', 'heat', k >= 2 ? [0.5, 0.5] : null, 0.3); } };
  },
  stages: [
    { d: 4.4, amps: [[0.7071, 0], [0.5, 0.5]], lines: ['state = 0.7071|0⟩ + (0.5 + 0.5i)|1⟩'], r1: 'The state 0.7071|0⟩ + (0.5 + 0.5i)|1⟩.', r2: 'The number for 1 has a real part and an imaginary part. Follow the working below, one line at a time.' },
    { d: 4.8, lines: ['state = 0.7071|0⟩ + (0.5 + 0.5i)|1⟩', '|0.5 + 0.5i| = √(0.5² + 0.5²)', '            = √0.5 = 0.7071'], r1: 'Size of 0.5 + 0.5i: √0.5 = 0.7071.', r2: 'The dashed sides are 0.5 and 0.5, and the orange arrow is the long side.' },
    { d: 4.8, lines: ['state = 0.7071|0⟩ + (0.5 + 0.5i)|1⟩', '|0.5 + 0.5i| = √(0.5² + 0.5²)', '            = √0.5 = 0.7071', 'cos φ = sin φ = 0.7071, φ = 45°'], r1: 'Angle: φ = 45°.', r2: 'cos φ = 0.5 ÷ 0.7071 = 0.7071 and sin φ = 0.7071.' },
    { d: 4.4, lines: ['state = 0.7071|0⟩ + (0.5 + 0.5i)|1⟩', '|0.5 + 0.5i| = √(0.5² + 0.5²)', '            = √0.5 = 0.7071', 'cos φ = sin φ = 0.7071, φ = 45°', 'β = 0.7071 e^(i45°)'], r1: 'β = 0.7071 e^(i45°).', r2: 'Size 0.7071 at angle 45°, in size-and-angle form.' },
    { d: 5, lines: ['state = 0.7071|0⟩ + (0.5 + 0.5i)|1⟩', '|0.5 + 0.5i| = √(0.5² + 0.5²)', '            = √0.5 = 0.7071', 'cos φ = sin φ = 0.7071, φ = 45°', 'β = 0.7071 e^(i45°)', 'P(0) = P(1) = 0.7071² = 0.5 ✔'], bars: [0.5, 0.5], r1: 'P(0) = 0.5 and P(1) = 0.5. Total 1 ✔', r2: 'Both arrows have size 0.7071, so the chances are equal.' }
  ]
});

}
/* ---------- t02.js ---------- */
{
/* Topic: what a phase is, and why it matters */
// the sum (green) and difference (violet) of two numbers on a grid, with faint tip-to-tail guides
const sumDiff = (g, PL) => {
  const gS = lineEl(g, 's-heat', 1.2, { 'stroke-dasharray': '3 3', opacity: 0.55 });
  const gD = lineEl(g, 's-violet', 1.2, { 'stroke-dasharray': '3 3', opacity: 0.55 });
  PL.arrow('sum', 'green', null); PL.arrow('dif', 'violet', null);
  return {
    set(al, be, sOn, dOn) {
      const s = C.add(al, be), d = C.sub(al, be), A = PL.P(al), Ps = PL.P(s), Pd = PL.P(d);
      show(gS, sOn); show(gD, dOn);
      if (sOn) line(gS, A[0], A[1], Ps[0], Ps[1]);
      if (dOn) line(gD, A[0], A[1], Pd[0], Pd[1]);
      PL.arrow('sum', 'green', sOn ? s : null, null, sOn ? 'α + β' : '', 2.4);
      PL.arrow('dif', 'violet', dOn ? d : null, null, dOn ? 'α − β' : '', 2.4);
    }
  };
};

addAnim('fig-t2m', () => {
  const g = $('t2m-g'), sp = $('t2m-p'), sl = $('t2m-l'), op_ = $('t2m-po'), ol = $('t2m-lo'), r1 = $('t2m-r1'), r2 = $('t2m-r2');
  const PL = CPlane(g, 150, 150, 86, { ext: 42 });
  const SD = sumDiff(g, PL);
  const LN = Lines(g, 296, 34, 24, 4);
  txt(g, 318, 146, 'before H', 'lb-s', 'start'); txt(g, 318, 216, 'after H', 'lb-s', 'start');
  const B0 = Bars(g, 430, 158, 170, ['chance of 0', 'chance of 1'], ['f-ice', 'f-heat']);
  const B1 = Bars(g, 430, 228, 170, ['chance of 0', 'chance of 1'], ['f-ice', 'f-heat']);
  const DEMO = [[0, 0], [90, 0], [180, 0], [270, 0], [60, 0], [60, 120], [60, 240], [60, 0]];
  let demo = !reduceMotion, dd = 0, di = 0, from = DEMO[0], to = DEMO[0];
  [sp, sl].forEach(el => el.addEventListener('input', () => { demo = false; }));
  const wrapTo = (f, t, e) => { let d = t - f; if (d > 180) d -= 360; if (d < -180) d += 360; return ((f + d * e) % 360 + 360) % 360; };
  return {
    step(dt) {
      if (!demo) return;
      dd += dt;
      if (dd > 3.8) { dd = 0; di = (di + 1) % DEMO.length; from = [Number(sp.value), Number(sl.value)]; to = DEMO[di]; }
      const e = sm(dd / 1.8);
      sp.value = String(Math.round(wrapTo(from[0], to[0], e) / 5) * 5); sl.value = String(Math.round(wrapTo(from[1], to[1], e) / 5) * 5);
    },
    draw() {
      const ph = Number(sp.value) * DEG, la = Number(sl.value) * DEG, r = R2;
      setText(op_, sp.value + '°'); setText(ol, sl.value + '°');
      const al = C.sc(C.ex(la), r), be = C.sc(C.ex(la + ph), r);
      PL.arrow('a', 'ice', al, null, 'α'); PL.arrow('b', 'heat', be, null, 'β');
      SD.set(al, be, true, true);
      const s = C.add(al, be), d = C.sub(al, be), p0 = C.abs(s) ** 2 / 2, p1 = C.abs(d) ** 2 / 2;
      LN.set(['α = ' + cstr(al), 'β = ' + cstr(be), 'α + β = ' + cstr(s) + ', size ' + tr(C.abs(s), 3), 'α − β = ' + cstr(d) + ', size ' + tr(C.abs(d), 3)]);
      B0.set([0.5, 0.5]); B1.set([p0, p1]);
      const deg = Number(sp.value);
      const name = deg === 0 || deg === 360 ? ': the two numbers point the same way' : deg === 180 ? ': the two numbers point opposite ways' : deg === 90 || deg === 270 ? ': the two numbers are at right angles' : '';
      setText(r1, 'φ = ' + deg + '°' + name + '.' + (Number(sl.value) ? ' Both turned by ' + sl.value + '°.' : ''));
      setText(r2, 'After H, P(0) = (1 + cos ' + deg + '°) ÷ 2 = ' + tr(p0, 3) + ' and P(1) = ' + tr(p1, 3) + '. Before H it is 50/50 for every φ.');
    }
  };
});

/* picture for step 9: adding two equal arrows at a growing gap */
addAnim('fig-t2s9', () => {
  const g = $('t2s9-g'), r1 = $('t2s9-r1'), r2 = $('t2s9-r2');
  const PL = CPlane(g, 190, 135, 76, { ext: 36 });
  const W = [0, 1, 2].map(i => txt(g, 380, 70 + i * 30, '', 'lb-m tc-ink', 'start'));
  const barT = rectEl(g, 'track', 380, 178, 240, 12, { rx: 3 }), bar = rectEl(g, 'f-green', 380, 178, 0, 12, { rx: 3 });
  txt(g, 380, 204, '0', 'lb-m', 'start'); txt(g, 620, 204, '2r = 1.414', 'lb-m', 'end');
  let t = 0;
  return {
    step(dt) { t = (t + dt / 14) % 1; },
    draw() {
      const gap = t * TAU, r = R2, A = [r, 0], B = C.sc(C.ex(gap), r), S = C.add(A, B), L = C.abs(S);
      PL.arrow('a', 'ice', A, null, 'r');
      PL.arrow('b', 'heat', B, A, '');
      PL.arrow('s', 'green', L > 0.01 ? S : null, null, 'sum', 2.4);
      const dg = Math.round(gap / DEG);
      setText(W[0], 'gap = ' + dg + '°');
      setText(W[1], '|sum| = 2 × 0.7071 × |cos ' + tr(dg / 2, 1) + '°|');
      setText(W[2], '      = ' + tr(L, 3));
      bar.setAttribute('width', (240 * L / 1.4142).toFixed(1));
      setText(r1, 'Gap ' + dg + '°: the sum is ' + tr(L, 3) + ' long.');
      setText(r2, dg < 8 || dg > 352 ? 'The arrows point the same way, so the sum is 2r, the most it can be.' : Math.abs(dg - 180) < 8 ? 'The arrows point opposite ways, so they cancel and the sum is 0.' : 'The orange arrow starts at the tip of the blue one. The green sum is 2r |cos(gap ÷ 2)| long.');
    }
  };
});

/* worked examples: H on |+>, |->, |+i>, and i|+> */
const hExample = (id, al, be, stages) => exPlayer('fig-' + id, id, id + '-w', {
  plane: { cx: 150, cy: 148, R: 86, ext: 42 },
  lines: { x: 330, y: 40, dy: 27, n: 6 },
  bars: { x: 440, y: 232, w: 170, labels: ['chance of 0', 'chance of 1'], cls: ['f-ice', 'f-heat'] },
  amps0: [al, be],
  extra: (g, B, PL) => {
    const SD = sumDiff(g, PL);
    txt(g, 330, 216, 'after H', 'lb-s', 'start');
    return { draw(k) { const s = stages[k]; SD.set(al, be, !!s.sum, !!s.dif); } };
  },
  stages: stages.map((s, i) => Object.assign({ la: 'α', lb: 'β' }, s, i === 0 ? { amps: [al, be] } : {}))
});

hExample('t2e1', [R2, 0], [R2, 0], [
  { d: 4.4, lines: ['α = 0.7071, β = 0.7071'], r1: 'The state |+⟩: two numbers of 0.7071 at the same angle.', r2: 'The blue and orange arrows are equal, so they lie on top of each other. Before H it reads 50/50. Follow the working below, one line at a time.' },
  { d: 4.8, sum: true, lines: ['α = 0.7071, β = 0.7071', 'new α = (0.7071 + 0.7071) ÷ 1.4142', '      = 1.4142 ÷ 1.4142 = 1'], bars: [1, null], r1: 'New number for 0: 1.', r2: 'The angles match, so the green sum is as long as it can be, 1.4142.' },
  { d: 4.8, sum: true, dif: true, lines: ['α = 0.7071, β = 0.7071', 'new α = (0.7071 + 0.7071) ÷ 1.4142', '      = 1.4142 ÷ 1.4142 = 1', 'new β = (0.7071 − 0.7071) ÷ 1.4142 = 0'], bars: [1, 0], r1: 'New number for 1: 0.', r2: 'The difference of two equal arrows is nothing, so there is no violet arrow.' },
  { d: 5, sum: true, dif: true, lines: ['α = 0.7071, β = 0.7071', 'new α = (0.7071 + 0.7071) ÷ 1.4142', '      = 1.4142 ÷ 1.4142 = 1', 'new β = (0.7071 − 0.7071) ÷ 1.4142 = 0', 'H|+⟩ = |0⟩: P(0) = 1, P(1) = 0'], bars: [1, 0], r1: 'H|+⟩ = |0⟩.', r2: 'The qubit reads 0 every time.' }
]);
hExample('t2e2', [R2, 0], [-R2, 0], [
  { d: 4.4, lines: ['α = 0.7071, β = −0.7071'], r1: 'The state |−⟩: the number for 1 points the opposite way.', r2: 'Before H it also reads 50/50. Follow the working below, one line at a time.' },
  { d: 4.4, lines: ['α = 0.7071, β = −0.7071', 'angles 0° and 180°, so φ = 180°'], r1: 'The relative phase is 180°.', r2: 'The blue and orange arrows point opposite ways.' },
  { d: 4.8, sum: true, lines: ['α = 0.7071, β = −0.7071', 'angles 0° and 180°, so φ = 180°', 'new α = (0.7071 − 0.7071) ÷ 1.4142 = 0'], bars: [0, null], r1: 'New number for 0: 0.', r2: 'Opposite arrows of the same size cancel, so the sum is nothing.' },
  { d: 4.8, sum: true, dif: true, lines: ['α = 0.7071, β = −0.7071', 'angles 0° and 180°, so φ = 180°', 'new α = (0.7071 − 0.7071) ÷ 1.4142 = 0', 'new β = (0.7071 + 0.7071) ÷ 1.4142 = 1'], bars: [0, 1], r1: 'New number for 1: 1.', r2: 'Subtracting an opposite arrow adds its length, so the violet difference is 1.4142 long.' },
  { d: 5, sum: true, dif: true, lines: ['α = 0.7071, β = −0.7071', 'angles 0° and 180°, so φ = 180°', 'new α = (0.7071 − 0.7071) ÷ 1.4142 = 0', 'new β = (0.7071 + 0.7071) ÷ 1.4142 = 1', 'check: (1 + cos 180°) ÷ 2 = 0 ✔'], bars: [0, 1], r1: 'H|−⟩ = |1⟩.', r2: 'The qubit reads 1 every time, the opposite of |+⟩.' }
]);
hExample('t2e3', [R2, 0], [0, R2], [
  { d: 4.4, lines: ['α = 0.7071, β = 0.7071i'], r1: 'The state |+i⟩: the number for 1 is at 90° to the number for 0.', r2: 'Before H it reads 50/50 as well. Follow the working below, one line at a time.' },
  { d: 4.8, sum: true, lines: ['α = 0.7071, β = 0.7071i', 'new α = (0.7071 + 0.7071i) ÷ 1.4142', '      = 0.5 + 0.5i'], r1: 'New number for 0: 0.5 + 0.5i.', r2: 'The green sum is 1 long, between nothing and 1.4142.' },
  { d: 4.8, sum: true, dif: true, lines: ['α = 0.7071, β = 0.7071i', 'new α = (0.7071 + 0.7071i) ÷ 1.4142', '      = 0.5 + 0.5i', 'new β = 0.5 − 0.5i'], r1: 'New number for 1: 0.5 − 0.5i.', r2: 'The violet difference is also 1 long.' },
  { d: 4.6, sum: true, dif: true, lines: ['α = 0.7071, β = 0.7071i', 'new α = (0.7071 + 0.7071i) ÷ 1.4142', '      = 0.5 + 0.5i', 'new β = 0.5 − 0.5i', 'sizes squared: 0.25 + 0.25 = 0.5'], bars: [0.5, 0.5], r1: 'Both chances are 0.5.', r2: '|0.5 + 0.5i|² = 0.25 + 0.25 = 0.5.' },
  { d: 5, sum: true, dif: true, lines: ['α = 0.7071, β = 0.7071i', 'new α = (0.7071 + 0.7071i) ÷ 1.4142', '      = 0.5 + 0.5i', 'new β = 0.5 − 0.5i', 'sizes squared: 0.25 + 0.25 = 0.5', 'check: (1 + cos 90°) ÷ 2 = 0.5 ✔'], bars: [0.5, 0.5], r1: '50% and 50% after H.', r2: 'A gap of 90° neither builds up fully nor cancels fully.' }
]);
hExample('t2e4', [0, R2], [0, R2], [
  { d: 4.4, lines: ['α = 0.7071i, β = 0.7071i'], r1: 'The state i|+⟩: both arrows turned 90° together.', r2: 'The gap between the angles is still 0°. Follow the working below, one line at a time.' },
  { d: 4.4, lines: ['α = 0.7071i, β = 0.7071i', 'φ = 90° − 90° = 0°'], r1: 'The relative phase is 0°, as for |+⟩.', r2: 'Both arrows point straight up, at the same angle.' },
  { d: 4.8, sum: true, dif: true, lines: ['α = 0.7071i, β = 0.7071i', 'φ = 90° − 90° = 0°', 'new α = 1.4142i ÷ 1.4142 = i', 'new β = 0'], bars: [1, 0], r1: 'New numbers: i and 0.', r2: 'The green sum is 1.4142 long, the same length as for |+⟩, only turned by 90°.' },
  { d: 5, sum: true, dif: true, lines: ['α = 0.7071i, β = 0.7071i', 'φ = 90° − 90° = 0°', 'new α = 1.4142i ÷ 1.4142 = i', 'new β = 0', 'P(0) = |i|² = 1, as for H|+⟩'], bars: [1, 0], r1: 'P(0) = 1, exactly as for |+⟩.', r2: 'Turning both numbers together is a global phase. It shows in no reading.' }
]);

}
/* ---------- t03.js ---------- */
{
/* Topic: why a line is not enough, and why a circle is not either */
const T3S = [
  { k: '|0⟩', v: [0, 0, 1], p1: 0, c: 0, col: 'ice' },
  { k: '|1⟩', v: [0, 0, -1], p1: 1, c: 180, col: 'ice' },
  { k: '|+⟩', v: [1, 0, 0], p1: 0.5, c: 90, col: 'heat' },
  { k: '|−⟩', v: [-1, 0, 0], p1: 0.5, c: -90, col: 'heat' },
  { k: '|+i⟩', v: [0, 1, 0], p1: 0.5, c: null, col: 'green' },
  { k: '|−i⟩', v: [0, -1, 0], p1: 0.5, c: null, col: 'green' }
];

addAnim('fig-t3m', () => {
  const g = $('t3m-g'), r1 = $('t3m-r1'), r2 = $('t3m-r2');
  const S = stager('t3m', 4, [5.2, 5.6, 6.4, 6.4]);
  const CX = 175, CY = 150, R = 105;
  const gBall = mk('g', {}, g), gFlat = mk('g', {}, g), gDots = mk('g', {}, g);
  const B = Ball(gBall, CX, CY, R, { az: -90 * DEG, el: 0, labels: 'axes', drag: false });
  const ln = lineEl(gFlat, 's-ink2', 2, { x1: CX, y1: CY - R, x2: CX, y2: CY + R });
  const lt = [txt(gFlat, CX - 12, CY - R, '0', 'lb-m', 'end'), txt(gFlat, CX - 12, CY, '0.5', 'lb-m', 'end'), txt(gFlat, CX - 12, CY + R, '1', 'lb-m', 'end'), txt(gFlat, CX + 42, CY - R - 10, 'chance of 1', 'lb-xs', 'start')];
  const cc = circ(gFlat, 's-ink2', CX, CY, R, { fill: 'none', 'stroke-width': 2 });
  const dots = T3S.map(s => ({ s, c: circ(gDots, 'f-' + s.col, 0, 0, 6), t: txt(gDots, 0, 0, s.k, 'lb-ket') }));
  const stack = txt(gDots, CX + 16, CY, '|+⟩ |−⟩ |+i⟩ |−i⟩ all here', 'lb-xs tc-ink', 'start');
  const nos = txt(gDots, CX, CY + 22, '|+i⟩, |−i⟩: no spot', 'lb-xs tc-green');
  const W = [0, 1, 2].map(i => txt(g, 360, 70 + i * 28, '', 'lb-m tc-ink', 'start'));
  const LINES = [['a line holds one number:', 'the chance of reading 1', 'four even states, one spot'], ['a circle holds the real states', '|+⟩ goes right, |−⟩ goes left', '|+i⟩ and |−i⟩ have no spot'], ['a sphere has a third direction', '|+i⟩ at the front, |−i⟩ at the back', 'every state has its own point'], ['each ring is one split', 'with every phase around it', 'rings close at |0⟩ and |1⟩']];
  const R1 = ['The line: one number per state, the chance of reading 1.', 'The circle: the states whose two numbers are real.', 'The sphere: the circle turns and a third direction opens.', 'Each split of the chances is a whole ring.'];
  const R2 = ['|+⟩, |−⟩, |+i⟩ and |−i⟩ all have the chance 0.5, so all four land on the middle of the line.', '|+⟩ and |−⟩ get the two sides. At the 50/50 height there is no third point, so |+i⟩ and |−i⟩ are left at the center with nowhere to go.', 'Turn the circle and |+i⟩ and |−i⟩ come apart, to the front and the back. Now all six states have their own points.', 'Every point on a gold ring has the same chances and a different phase. The rings shrink to single points at the top and bottom.'];
  const linePos = s => [CX, CY - R + 2 * R * s.p1];
  const circPos = s => s.c == null ? [CX, CY] : [CX + R * Math.sin(s.c * DEG), CY - R * Math.cos(s.c * DEG)];
  const ringsZ = [0.8, 0.45, 0, -0.45, -0.8];
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k, e = S.e(2.6);
      op(ln, k === 0 ? 1 : k === 1 ? 1 - e : 0); lt.forEach(t => op(t, k === 0 ? 1 : k === 1 ? 1 - e : 0));
      op(cc, k === 1 ? e : k === 2 ? 1 - e : 0);
      op(gBall, k >= 2 ? (k === 2 ? e : 1) : 0);
      const az = k >= 2 ? lerp(-90, 24, k === 2 ? e : 1) * DEG : -90 * DEG, el = k >= 2 ? lerp(0, 17, k === 2 ? e : 1) * DEG : 0;
      B.setView(az, el); B.arrow(null);
      ringsZ.forEach((z, i) => B.ring('r' + i, k === 3 && S.e(0.8 + i * 0.7) > 0.05 ? [0, 0, 1] : null, z));
      B.render();
      dots.forEach(d => {
        let p;
        if (k === 0) p = linePos(d.s);
        else if (k === 1) { const a = linePos(d.s), b = circPos(d.s); p = [lerp(a[0], b[0], e), lerp(a[1], b[1], e)]; }
        else p = B.pr(d.s.v);
        pos(d.c, p[0], p[1]);
        const faded = (k === 1 && d.s.c == null && e > 0.5);
        op(d.c, faded ? 0.45 : 1);
        const solo = k >= 2 || (k === 1 && e > 0.6 && d.s.c != null) || d.s.p1 !== 0.5;
        show(d.t, solo);
        const off = k >= 2 ? (d.s.v[2] > 0.5 ? [-16, -12] : d.s.v[2] < -0.5 ? [-16, 12] : d.s.v[0] < -0.5 ? [-18, -12] : [16, -12]) : (d.s.c === -90 ? [-18, -12] : [16, -12]);
        d.t.setAttribute('x', (p[0] + off[0]).toFixed(1)); d.t.setAttribute('y', (p[1] + off[1]).toFixed(1));
      });
      op(stack, k === 0 ? 1 : k === 1 ? 1 - Math.min(1, e * 2) : 0);
      op(nos, k === 1 ? Math.max(0, e * 2 - 1) : 0);
      W.forEach((t, i) => setText(t, LINES[k][i]));
      setText(r1, R1[k]); setText(r2, R2[k]); S.label();
    }
  };
});

/* picture for step 5: doubling the angle */
addAnim('fig-t3s5', () => {
  const g = $('t3s5-g'), r1 = $('t3s5-r1'), r2 = $('t3s5-r2');
  const S = stager('t3s5', 4, [4.6, 5, 5, 7]);
  const L = [150, 138, 88], Rr = [480, 138, 88];
  lineEl(g, 's-ink3', 1, { x1: L[0] - L[2] - 12, y1: L[1], x2: L[0] + L[2] + 12, y2: L[1] }); lineEl(g, 's-ink3', 1, { x1: L[0], y1: L[1] + L[2] + 12, x2: L[0], y2: L[1] - L[2] - 12 });
  circ(g, 's-line', L[0], L[1], L[2], { fill: 'none', 'stroke-width': 1.4 });
  txt(g, L[0] + L[2] + 16, L[1], 'α', 'lb-g tc-ice', 'start'); txt(g, L[0] + 8, L[1] - L[2] - 16, 'β', 'lb-g tc-heat', 'start');
  txt(g, L[0], L[1] + L[2] + 30, 'pairs of real numbers (α, β)', 'lb-s');
  circ(g, 's-ink3', Rr[0], Rr[1], Rr[2], { fill: 'none', 'stroke-width': 1.4 });
  lineEl(g, 's-line', 1, { x1: Rr[0], y1: Rr[1] - Rr[2], x2: Rr[0], y2: Rr[1] + Rr[2], 'stroke-dasharray': '3 4' });
  [['|0⟩', 0, -14], ['|1⟩', 0, 14], ['|+⟩', 18, 0], ['|−⟩', -18, 0]].forEach(([s, dx, dy], i) => {
    const a = [0, 180, 90, -90][i] * DEG; txt(g, Rr[0] + (Rr[2] + Math.abs(dx)) * Math.sin(a) * (dx ? 1 : 0) + (dx ? 0 : 0), Rr[1] - (Rr[2] + Math.abs(dy)) * Math.cos(a), s, 'lb-ket');
  });
  txt(g, Rr[0], Rr[1] + Rr[2] + 30, 'states, drawn at angle 2t from the top', 'lb-s');
  const P = circ(g, 'f-violet', 0, 0, 6), Qd = circ(g, 'f-violet', 0, 0, 6, { opacity: 0.55 });
  const Pt = txt(g, 0, 0, '', 'lb-xs tc-violet'), Qt = txt(g, 0, 0, '', 'lb-xs tc-violet');
  const trailL = pathEl(g, 's-violet', 2, { opacity: 0.35 }), trailR = pathEl(g, 's-violet', 2, { opacity: 0.35 });
  const RD = circ(g, 'f-gold s-ink', 0, 0, 6.5, { 'stroke-width': 1 }), RT = txt(g, 0, 0, '', 'lb-xs tc-gold');
  const R1 = ['The pair (0.6, 0.8) sits at t = 53.13° on the circle of pairs.', 'The opposite pair (−0.6, −0.8) is the same state times −1.', 'Draw each state at twice its angle: both pairs land on one point.', 'Run t from 0° to 180°: the pair goes half way round, the state all the way.'];
  const R2 = ['Across is the number for 0 and up is the number for 1.', 'It sits at t + 180° = 233.13°, the opposite point. Rule (1) says it is the same state.', '2 × 53.13° = 106.26° and 2 × 233.13° = 466.26° = 106.26° + 360°, the same point.', 'At t = 0° the state is |0⟩, at 45° it is |+⟩, at 90° it is |1⟩, at 135° it is |−⟩, and at 180° it is −|0⟩, back at the top.'];
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k;
      let t = 53.13 * DEG;
      if (k === 3) t = Math.PI * clamp(S.t / 6, 0, 1);
      const pl = [L[0] + L[2] * Math.cos(t), L[1] - L[2] * Math.sin(t)], ql = [L[0] - L[2] * Math.cos(t), L[1] + L[2] * Math.sin(t)];
      pos(P, pl[0], pl[1]); show(Qd, k === 1 || k === 2); pos(Qd, ql[0], ql[1]);
      setText(Pt, k === 3 ? 't = ' + tr(t / DEG, 0) + '°' : '(0.6, 0.8)'); Pt.setAttribute('x', (pl[0] + 34).toFixed(1)); Pt.setAttribute('y', (pl[1] - 10).toFixed(1));
      show(Qt, k === 1 || k === 2); setText(Qt, '(−0.6, −0.8)'); Qt.setAttribute('x', (ql[0] - 40).toFixed(1)); Qt.setAttribute('y', (ql[1] + 14).toFixed(1));
      const a2 = 2 * t, rp = [Rr[0] + Rr[2] * Math.sin(a2), Rr[1] - Rr[2] * Math.cos(a2)];
      show(RD, k >= 2); pos(RD, rp[0], rp[1]); show(RT, k >= 2); setText(RT, k === 3 ? '2t = ' + tr(2 * t / DEG, 0) + '°' : 'both pairs: 106.26°'); RT.setAttribute('x', (rp[0] + 22).toFixed(1)); RT.setAttribute('y', (rp[1] + 16).toFixed(1));
      if (k === 3) {
        const a = [], b = []; for (let i = 0; i <= 40; i++) { const u = t * i / 40; a.push([L[0] + L[2] * Math.cos(u), L[1] - L[2] * Math.sin(u)]); b.push([Rr[0] + Rr[2] * Math.sin(2 * u), Rr[1] - Rr[2] * Math.cos(2 * u)]); }
        setAttr(trailL, 'd', pathOf(a)); setAttr(trailR, 'd', pathOf(b));
      } else { setAttr(trailL, 'd', 'M0 0'); setAttr(trailR, 'd', 'M0 0'); }
      setText(r1, R1[k]); setText(r2, R2[k]); S.label();
    }
  };
});

/* worked example 1: three states on one spot of the line */
{
  const st = [
    { d: 4.4, lines: ['line: chance of reading 1'], r1: 'A line from 0 at the top to 1 at the bottom.', r2: 'Its one number per state is the chance of reading 1. Follow the working below, one line at a time.' },
    { d: 4.6, lines: ['line: chance of reading 1', '|+⟩: P(1) = 0.7071² = 0.5'], r1: '|+⟩ goes to 0.5.', r2: 'The number for 1 is 0.7071.' },
    { d: 4.6, lines: ['line: chance of reading 1', '|+⟩: P(1) = 0.7071² = 0.5', '|−⟩: P(1) = (−0.7071)² = 0.5'], r1: '|−⟩ goes to 0.5 as well.', r2: 'The minus sign makes no difference to the size.' },
    { d: 4.6, lines: ['line: chance of reading 1', '|+⟩: P(1) = 0.7071² = 0.5', '|−⟩: P(1) = (−0.7071)² = 0.5', '|+i⟩: P(1) = |0.7071i|² = 0.5'], r1: '|+i⟩ goes to 0.5 too.', r2: 'Its number for 1 has size 0.7071.' },
    { d: 5.4, lines: ['line: chance of reading 1', '|+⟩: P(1) = 0.7071² = 0.5', '|−⟩: P(1) = (−0.7071)² = 0.5', '|+i⟩: P(1) = |0.7071i|² = 0.5', 'one spot, three different states'], r1: 'All three share one spot.', r2: 'After H they read 0 always, 1 always and 50/50, yet the line cannot tell them apart.' }
  ];
  exPlayer('fig-t3e1', 't3e1', 't3e1-w', {
    lines: { x: 330, y: 50, dy: 30, n: 6 },
    extra: g => {
      const X = 170, Y0 = 40, Y1 = 240;
      lineEl(g, 's-ink2', 2, { x1: X, y1: Y0, x2: X, y2: Y1 });
      [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(([v, s]) => { const y = Y0 + (Y1 - Y0) * v; lineEl(g, 's-ink2', 1.4, { x1: X - 6, y1: y, x2: X + 6, y2: y }); txt(g, X - 12, y, s, 'lb-m', 'end'); });
      const D = [['|+⟩', 'heat'], ['|−⟩', 'heat'], ['|+i⟩', 'green']].map(([s, c], i) => ({ c: circ(g, 'f-' + c, 0, 0, 6.5), t: txt(g, 0, 0, s, 'lb-ket', 'start'), sx: 60, sy: 70 + i * 60 }));
      return {
        draw(k, e) {
          D.forEach((d, i) => {
            const on = k > i, f = k === i + 1 ? e : on ? 1 : 0;
            const x = lerp(d.sx, X, f), y = lerp(d.sy, Y0 + (Y1 - Y0) * 0.5, f);
            pos(d.c, x, y); d.t.setAttribute('x', (x + (f > 0.95 ? 14 + i * 34 : -32)).toFixed(1)); d.t.setAttribute('y', (y + (f > 0.95 ? 0 : 0)).toFixed(1));
          });
        }
      };
    },
    stages: st
  });
}

/* worked example 2: two real states, one spot on the line, two spots on the circle */
{
  const ang = 106.26 * DEG;
  exPlayer('fig-t3e2', 't3e2', 't3e2-w', {
    lines: { x: 440, y: 50, dy: 28, n: 6 },
    extra: g => {
      const X = 70, Y0 = 50, Y1 = 250, Cx = 250, Cy = 150, Rc = 86;
      lineEl(g, 's-ink2', 2, { x1: X, y1: Y0, x2: X, y2: Y1 }); txt(g, X, Y0 - 16, 'line', 'lb-xs');
      [[0, '0'], [1, '1']].forEach(([v, s]) => txt(g, X - 10, Y0 + (Y1 - Y0) * v, s, 'lb-m', 'end'));
      circ(g, 's-ink2', Cx, Cy, Rc, { fill: 'none', 'stroke-width': 1.6 }); txt(g, Cx, Cy - Rc - 16, '|0⟩', 'lb-ket'); txt(g, Cx, Cy + Rc + 16, '|1⟩', 'lb-ket');
      lineEl(g, 's-line', 1, { x1: Cx, y1: Cy - Rc, x2: Cx, y2: Cy + Rc, 'stroke-dasharray': '3 4' });
      const yl = Y0 + (Y1 - Y0) * 0.64;
      const a = circ(g, 'f-violet', X, yl, 6.5), b = circ(g, 'f-gold s-ink', X, yl, 5, { 'stroke-width': 1 });
      const ta = txt(g, X + 12, yl - 16, 'both at 0.64', 'lb-xs tc-ink', 'start');
      const ca = circ(g, 'f-violet', 0, 0, 6.5), cb = circ(g, 'f-gold s-ink', 0, 0, 6, { 'stroke-width': 1 });
      const tca = txt(g, 0, 0, '0.6|0⟩ + 0.8|1⟩', 'lb-xs tc-violet', 'start'), tcb = txt(g, 0, 0, '0.6|0⟩ − 0.8|1⟩', 'lb-xs tc-gold', 'end');
      const arc = pathEl(g, 's-violet', 1.4, { opacity: 0.5 }), arc2 = pathEl(g, 's-gold', 1.4, { opacity: 0.6 });
      return {
        draw(k, e) {
          show(a, true); show(b, true); show(ta, true);
          const fa = k === 2 ? e : k > 2 ? 1 : 0, fb = k === 3 ? e : k > 3 ? 1 : 0;
          show(ca, k >= 2); show(tca, k >= 2); show(cb, k >= 3); show(tcb, k >= 3);
          const A = ang * fa, Bb = -ang * fb;
          pos(ca, Cx + Rc * Math.sin(A), Cy - Rc * Math.cos(A)); tca.setAttribute('x', (Cx + Rc * Math.sin(A) + 10).toFixed(1)); tca.setAttribute('y', (Cy - Rc * Math.cos(A) + 14).toFixed(1));
          pos(cb, Cx + Rc * Math.sin(Bb), Cy - Rc * Math.cos(Bb)); tcb.setAttribute('x', (Cx + Rc * Math.sin(Bb) - 10).toFixed(1)); tcb.setAttribute('y', (Cy - Rc * Math.cos(Bb) + 14).toFixed(1));
          const pa = [], pb = []; for (let i = 0; i <= 30; i++) { pa.push([Cx + (Rc + 10) * Math.sin(A * i / 30), Cy - (Rc + 10) * Math.cos(A * i / 30)]); pb.push([Cx + (Rc + 10) * Math.sin(Bb * i / 30), Cy - (Rc + 10) * Math.cos(Bb * i / 30)]); }
          setAttr(arc, 'd', k >= 2 ? pathOf(pa) : 'M0 0'); setAttr(arc2, 'd', k >= 3 ? pathOf(pb) : 'M0 0');
        }
      };
    },
    stages: [
      { d: 4.4, lines: ['0.6|0⟩ + 0.8|1⟩', '0.6|0⟩ − 0.8|1⟩'], r1: 'Two states with the same sizes, 0.6 and 0.8.', r2: 'They differ only in the sign of the number for 1. Follow the working below, one line at a time.' },
      { d: 4.6, lines: ['0.6|0⟩ + 0.8|1⟩', '0.6|0⟩ − 0.8|1⟩', 'line: P(1) = 0.64 for both'], r1: 'On the line both sit at 0.64.', r2: 'P(1) = 0.8² = (−0.8)² = 0.64.' },
      { d: 5, lines: ['0.6|0⟩ + 0.8|1⟩', '0.6|0⟩ − 0.8|1⟩', 'line: P(1) = 0.64 for both', 'first: t = 53.13° → 106.26°'], r1: 'The first is drawn at 106.26° from the top.', r2: 'cos t = 0.6 and sin t = 0.8 give t = 53.13°, and 2t = 106.26°.' },
      { d: 5, lines: ['0.6|0⟩ + 0.8|1⟩', '0.6|0⟩ − 0.8|1⟩', 'line: P(1) = 0.64 for both', 'first: t = 53.13° → 106.26°', 'second: t = −53.13° → −106.26°'], r1: 'The second is drawn at −106.26°, on the other side.', r2: 'sin t = −0.8 makes t negative, so the point is on the left.' },
      { d: 5.6, lines: ['0.6|0⟩ + 0.8|1⟩', '0.6|0⟩ − 0.8|1⟩', 'line: P(1) = 0.64 for both', 'first: t = 53.13° → 106.26°', 'second: t = −53.13° → −106.26°', 'after H: 98% against 2% ✔'], r1: 'The circle separates them, and H agrees.', r2: 'P(0 after H) = (1 + 0.96) ÷ 2 = 0.98 for the first and (1 − 0.96) ÷ 2 = 0.02 for the second.' }
    ]
  });
}

/* worked example 3: S dagger then H tells |+i> from |-i> */
exPlayer('fig-t3e3', 't3e3', 't3e3-w', {
  plane: { cx: 150, cy: 148, R: 90 },
  lines: { x: 304, y: 44, dy: 27, n: 6 },
  bars: { x: 440, y: 236, w: 170, labels: ['chance of 0', 'chance of 1'], cls: ['f-ice', 'f-heat'] },
  amps0: [[R2, 0], [0, R2]],
  stages: [
    { d: 4.4, amps: [[R2, 0], [0, R2]], lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩'], r1: 'The state |+i⟩, with the number for 1 at 90°.', r2: 'Follow the working below, one line at a time.' },
    { d: 4.8, polar: true, amps: [[R2, 0], [R2, 0]], lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩', 'S†: (−i) × 0.7071i = 0.7071', 'now |+⟩'], r1: 'S† turns the number for 1 by −90°.', r2: 'The orange arrow turns down onto the real direction. The state is now |+⟩.' },
    { d: 4.8, amps: [[1, 0], [0, 0]], lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩', 'S†: (−i) × 0.7071i = 0.7071', 'now |+⟩', 'H: numbers 1 and 0, reads 0'], bars: [1, 0], r1: 'H on |+⟩ gives the numbers 1 and 0.', r2: 'So S† then H reads |+i⟩ as 0 every time.' },
    { d: 4.8, polar: true, from: [[R2, 0], [0, -R2]], amps: [[R2, 0], [-R2, 0]], lines: ['|−i⟩ = 0.7071|0⟩ − 0.7071i|1⟩', 'S†: (−i) × (−0.7071i) = −0.7071', 'now |−⟩'], r1: 'Now |−i⟩: S† turns its number for 1 by −90° too.', r2: 'From straight down to the left: −0.7071i becomes −0.7071. The state is now |−⟩.' },
    { d: 5.2, amps: [[0, 0], [1, 0]], lines: ['|−i⟩ = 0.7071|0⟩ − 0.7071i|1⟩', 'S†: (−i) × (−0.7071i) = −0.7071', 'now |−⟩', 'H: numbers 0 and 1, reads 1'], bars: [0, 1], r1: 'H on |−⟩ gives 0 and 1.', r2: 'So S† then H reads |−i⟩ as 1 every time: a different state from |+i⟩.' }
  ]
});

}
/* ---------- t04.js ---------- */
{
/* Topic: why two numbers describe any qubit */
addAnim('fig-t4m', () => {
  const g = $('t4m-g'), btn = $('t4m-rm'), sa = $('t4m-a'), sg = $('t4m-ga'), sd = $('t4m-db'), oa = $('t4m-ao'), og = $('t4m-gao'), od = $('t4m-dbo'), r1 = $('t4m-r1'), r2 = $('t4m-r2');
  const PA = CPlane(g, 92, 108, 58, { label: 'number for 0', ext: 14 });
  const PB = CPlane(g, 256, 108, 58, { label: 'number for 1', ext: 14 });
  const LN = Lines(g, 30, 226, 26, 2);
  const B = Ball(g, 520, 148, 92);
  let removed = false, f = 0, demo = !reduceMotion, dd = 0, di = 0;
  const DEMO = [[60, 90, 180], [60, 0, 90], [80, 30, 120], [50, 200, 70], [71, 135, 135], [30, 300, 60]];
  const set = on => { removed = on; btn.setAttribute('aria-pressed', on ? 'true' : 'false'); };
  btn.addEventListener('click', () => { demo = false; set(!removed); });
  [sa, sg, sd].forEach(el => el.addEventListener('input', () => { demo = false; }));
  return {
    step(dt) {
      f = clamp(f + (removed ? 1 : -1) * dt / 1.4, 0, 1);
      if (!demo) return;
      dd += dt;
      if (dd > 2.2 && !removed) set(true);
      if (dd > 5.2) { dd = 0; di = (di + 1) % DEMO.length; set(false); f = 0; sa.value = DEMO[di][0]; sg.value = DEMO[di][1]; sd.value = DEMO[di][2]; }
    },
    draw() {
      if (reduceMotion) f = removed ? 1 : 0;
      const a = Number(sa.value) / 100, b = Math.sqrt(Math.max(0, 1 - a * a)), ga = Number(sg.value), db = Number(sd.value);
      setText(oa, tr(a, 2)); setText(og, ga + '°'); setText(od, db + '°');
      const turn = -ga * sm(f) * DEG;
      const al = C.sc(C.ex(ga * DEG + turn), a), be = C.sc(C.ex(db * DEG + turn), b);
      PA.arrow('a', 'ice', al, null, ''); PA.angle('a', 'ice', a > 0.02 ? al : null);
      PB.arrow('b', 'heat', be, null, ''); PB.angle('b', 'heat', b > 0.02 ? be : null);
      const th = 2 * Math.acos(clamp(a, 0, 1)), ph = (((db - ga) % 360) + 360) % 360;
      LN.set(['θ = 2 × arccos ' + tr(a, 2) + ' = ' + tr(th / DEG, 2) + '°', 'φ = ' + db + '° − ' + ga + '° = ' + (a > 0 && b > 0.0005 ? ph + '°' : 'no phase')]);
      B.arrow(V.sph(th, ph * DEG)).render();
      const given = [C.sc(C.ex(ga * DEG), a), C.sc(C.ex(db * DEG), b)];
      setText(r1, f > 0.98 ? 'After the turn: ' + stateS([al, be]) + '.' : f > 0.02 ? 'Turning both numbers by −' + ga + '°…' : 'The state ' + stateS(given) + ', as given.');
      setText(r2, f > 0.98 ? 'The number for 0 is real now, so θ = ' + tr(th / DEG, 2) + '° and φ = ' + (b > 0.0005 && a > 0 ? ph + '°' : 'none') + '. The point on the sphere did not move.' : 'Press the button to turn both numbers by −' + ga + '°, so the number for 0 lies along the real direction.');
    }
  };
});

/* picture for steps 5 and 6: two sizes are one angle u, and theta = 2u */
addAnim('fig-t4s5', () => {
  const g = $('t4s5-g'), r1 = $('t4s5-r1'), r2 = $('t4s5-r2');
  const S = stager('t4s5', 4, [4.6, 4.6, 5, 7]);
  const Q = [80, 222, 165], Hh = [480, 128, 98];
  lineEl(g, 's-ink3', 1, { x1: Q[0], y1: Q[1], x2: Q[0] + Q[2] + 14, y2: Q[1] }); lineEl(g, 's-ink3', 1, { x1: Q[0], y1: Q[1], x2: Q[0], y2: Q[1] - Q[2] - 14 });
  const qp = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * Math.PI / 2; qp.push([Q[0] + Q[2] * Math.cos(u), Q[1] - Q[2] * Math.sin(u)]); }
  pathEl(g, 's-line', 1.6, { d: pathOf(qp) });
  txt(g, Q[0] + Q[2] + 18, Q[1], '|α|', 'lb-g tc-ice', 'start'); txt(g, Q[0] + 6, Q[1] - Q[2] - 20, '|β|', 'lb-g tc-heat', 'start');
  const hp = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI; hp.push([Hh[0] + Hh[2] * Math.sin(t), Hh[1] - Hh[2] * Math.cos(t)]); }
  pathEl(g, 's-ink3', 1.6, { d: pathOf(hp) });
  lineEl(g, 's-line', 1, { x1: Hh[0], y1: Hh[1] - Hh[2], x2: Hh[0], y2: Hh[1] + Hh[2], 'stroke-dasharray': '3 4' });
  txt(g, Hh[0] - 14, Hh[1] - Hh[2], '|0⟩, θ = 0°', 'lb-xs', 'end'); txt(g, Hh[0] - 14, Hh[1] + Hh[2], '|1⟩, θ = 180°', 'lb-xs', 'end');
  const dot = circ(g, 'f-violet', 0, 0, 6), rad = lineEl(g, 's-violet', 2), lA = lineEl(g, 's-ice', 1.4, { 'stroke-dasharray': '4 3' }), lB = lineEl(g, 's-heat', 1.4, { 'stroke-dasharray': '4 3' });
  const arcU = pathEl(g, 's-gold', 1.8), tU = txt(g, 0, 0, '', 'lb-g tc-gold'), tP = txt(g, 0, 0, '', 'lb-xs tc-violet', 'start');
  const hd = circ(g, 'f-gold s-ink', 0, 0, 6.5, { 'stroke-width': 1 }), hr = lineEl(g, 's-gold', 2), harc = pathEl(g, 's-gold', 1.6, { opacity: 0.6 }), ht = txt(g, 0, 0, '', 'lb-g tc-gold', 'start');
  const R1 = ['The two sizes are the point (0.6, 0.8) on a quarter circle.', 'The point sits at the angle u = 53.13°.', 'Double it: θ = 2u = 106.26°, measured down from the top.', 'Run u from 0° to 90°: θ runs from 0° to 180°.'];
  const R2 = ['Across is the size for 0 and up is the size for 1. Both are never negative, so only this quarter is used.', 'cos u = 0.6 and sin u = 0.8, so u = arccos 0.6 = 53.13°.', 'On the half circle, θ goes from the top, |0⟩, to the bottom, |1⟩.', 'u = 0° is |0⟩, u = 45° is an even split, and u = 90° is |1⟩, at θ = 180°.'];
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k;
      const u = k === 3 ? (Math.PI / 2) * clamp(S.t / 6, 0, 1) : 53.13 * DEG;
      const p = [Q[0] + Q[2] * Math.cos(u), Q[1] - Q[2] * Math.sin(u)];
      pos(dot, p[0], p[1]); line(rad, Q[0], Q[1], p[0], p[1]); line(lA, Q[0], Q[1] + 0.5, p[0], Q[1] + 0.5); line(lB, p[0], Q[1], p[0], p[1]);
      setText(tP, '(' + tr(Math.cos(u), 2) + ', ' + tr(Math.sin(u), 2) + ')'); tP.setAttribute('x', (p[0] + 10).toFixed(1)); tP.setAttribute('y', (p[1] - 10).toFixed(1));
      const ap = []; for (let i = 0; i <= 30; i++) { const t = u * i / 30; ap.push([Q[0] + 40 * Math.cos(t), Q[1] - 40 * Math.sin(t)]); }
      setAttr(arcU, 'd', k >= 1 ? pathOf(ap) : 'M0 0'); show(tU, k >= 1); setText(tU, 'u = ' + tr(u / DEG, 1) + '°'); tU.setAttribute('x', (Q[0] + 66 * Math.cos(u / 2)).toFixed(1)); tU.setAttribute('y', (Q[1] - 66 * Math.sin(u / 2)).toFixed(1));
      const th = 2 * u, hpnt = [Hh[0] + Hh[2] * Math.sin(th), Hh[1] - Hh[2] * Math.cos(th)];
      [hd, hr, ht].forEach(el => show(el, k >= 2)); pos(hd, hpnt[0], hpnt[1]); line(hr, Hh[0], Hh[1], hpnt[0], hpnt[1]);
      const hap = []; for (let i = 0; i <= 30; i++) { const t = th * i / 30; hap.push([Hh[0] + 30 * Math.sin(t), Hh[1] - 30 * Math.cos(t)]); }
      setAttr(harc, 'd', k >= 2 ? pathOf(hap) : 'M0 0');
      setText(ht, 'θ = ' + tr(th / DEG, 1) + '°'); ht.setAttribute('x', (hpnt[0] + 12).toFixed(1)); ht.setAttribute('y', (hpnt[1]).toFixed(1));
      setText(r1, R1[k]); setText(r2, R2[k]); S.label();
    }
  };
});

/* worked example 1: 0.6|0> + 0.8i|1> */
exPlayer('fig-t4e1', 't4e1', 't4e1-w', {
  plane: { cx: 150, cy: 148, R: 96 },
  lines: { x: 310, y: 50, dy: 30, n: 6 },
  amps0: [[0.6, 0], [0, 0.8]],
  extra: (g, B, PL) => ({ draw(k) { PL.angle('b', 'heat', k >= 3 ? [0, 0.8] : null, 0.24); } }),
  stages: [
    { d: 4.4, amps: [[0.6, 0], [0, 0.8]], lines: ['state = 0.6|0⟩ + 0.8i|1⟩'], r1: 'The state 0.6|0⟩ + 0.8i|1⟩.', r2: 'The number for 0 is already real and positive. Follow the working below, one line at a time.' },
    { d: 4.4, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', 'angle of α = 0°: no turn needed'], r1: 'No global phase to take out.', r2: 'The blue arrow already lies along the real direction.' },
    { d: 4.8, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', 'angle of α = 0°: no turn needed', 'θ = 2 × arccos 0.6 = 106.26°'], r1: 'θ = 2 × arccos 0.6 = 106.26°.', r2: 'arccos 0.6 = 53.13°, the angle whose cosine is 0.6, and twice that is 106.26°.' },
    { d: 4.6, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', 'angle of α = 0°: no turn needed', 'θ = 2 × arccos 0.6 = 106.26°', 'φ = 90° − 0° = 90°'], r1: 'φ = 90°.', r2: 'The orange arrow points straight up, at 90°.' },
    { d: 5, lines: ['state = 0.6|0⟩ + 0.8i|1⟩', 'angle of α = 0°: no turn needed', 'θ = 2 × arccos 0.6 = 106.26°', 'φ = 90° − 0° = 90°', 'check: cos 53.13° = 0.6, i × 0.8 = 0.8i ✔'], r1: 'Check with the standard form ✔', r2: 'cos 53.13° = 0.6 and e^(i90°) × sin 53.13° = i × 0.8 = 0.8i.' }
  ]
});

/* worked example 2: 0.6i|0> - 0.8|1>, take out the global phase */
exPlayer('fig-t4e2', 't4e2', 't4e2-w', {
  plane: { cx: 150, cy: 148, R: 96 },
  lines: { x: 310, y: 50, dy: 30, n: 6 },
  amps0: [[0, 0.6], [-0.8, 0]],
  stages: [
    { d: 4.4, amps: [[0, 0.6], [-0.8, 0]], lines: ['state = 0.6i|0⟩ − 0.8|1⟩'], r1: 'The state 0.6i|0⟩ − 0.8|1⟩.', r2: 'The number for 0 points straight up, at 90°. Follow the working below, one line at a time.' },
    { d: 4.4, lines: ['state = 0.6i|0⟩ − 0.8|1⟩', 'γ = 90°: multiply both by −i'], r1: 'γ = 90°, so multiply both numbers by e^(−i90°) = −i.', r2: 'That is a turn of −90° for both arrows.' },
    { d: 5, polar: true, amps: [[0.6, 0], [0, 0.8]], lines: ['state = 0.6i|0⟩ − 0.8|1⟩', 'γ = 90°: multiply both by −i', '−i × 0.6i = 0.6, −i × (−0.8) = 0.8i'], r1: 'Both arrows turn by −90° together.', r2: 'The blue arrow lands on the real direction, and the orange one turns from left to straight up.' },
    { d: 4.6, lines: ['state = 0.6i|0⟩ − 0.8|1⟩', 'γ = 90°: multiply both by −i', '−i × 0.6i = 0.6, −i × (−0.8) = 0.8i', 'now 0.6|0⟩ + 0.8i|1⟩: θ = 106.26°, φ = 90°'], r1: 'This is the state of example 1.', r2: 'So θ = 106.26° and φ = 90°.' },
    { d: 5, lines: ['state = 0.6i|0⟩ − 0.8|1⟩', 'γ = 90°: multiply both by −i', '−i × 0.6i = 0.6, −i × (−0.8) = 0.8i', 'now 0.6|0⟩ + 0.8i|1⟩: θ = 106.26°, φ = 90°', 'check: φ = 180° − 90° = 90° ✔'], r1: 'Check: the gap of the given angles is 180° − 90° = 90° ✔', r2: 'The turn changed both angles and kept the gap.' }
  ]
});

/* worked example 3: from theta = 120, phi = 225 back to the state */
{
  const b = C.sc(C.ex(225 * DEG), Math.sin(60 * DEG));
  exPlayer('fig-t4e3', 't4e3', 't4e3-w', {
    plane: { cx: 150, cy: 148, R: 96 },
    lines: { x: 310, y: 44, dy: 28, n: 6 },
    bars: { x: 440, y: 234, w: 170, labels: ['chance of 0', 'chance of 1'], cls: ['f-ice', 'f-heat'] },
    amps0: [[0, 0], [0, 0]],
    extra: (g, B, PL) => {
      const L = legsEl(g, PL);
      return { draw(k) { PL.angle('b', 'heat', k >= 2 ? b : null, 0.22); L.set(k === 3 ? b : null, '−0.6124', '−0.6124'); } };
    },
    stages: [
      { d: 4.2, amps: [[0, 0], [0, 0]], lines: ['θ = 120°, φ = 225°'], r1: 'θ = 120° and φ = 225°.', r2: 'Build the two numbers from the standard form. Follow the working below, one line at a time.' },
      { d: 4.6, amps: [[0.5, 0], [0, 0]], lines: ['θ = 120°, φ = 225°', 'number for 0 = cos 60° = 0.5'], r1: 'The number for 0 is cos 60° = 0.5.', r2: 'Half of θ is 60°.' },
      { d: 5, polar: true, amps: [[0.5, 0], b], lines: ['θ = 120°, φ = 225°', 'number for 0 = cos 60° = 0.5', 'size for 1 = sin 60° = 0.866, at 225°'], r1: 'The number for 1 has size 0.866 at 225°.', r2: 'sin 60° = 0.866, and φ = 225° points down and to the left.' },
      { d: 5, lines: ['θ = 120°, φ = 225°', 'number for 0 = cos 60° = 0.5', 'size for 1 = sin 60° = 0.866, at 225°', '0.866 × (−0.7071 − 0.7071i)', '  = −0.6124 − 0.6124i'], r1: 'In parts: −0.6124 − 0.6124i.', r2: 'e^(i225°) = cos 225° + i sin 225° = −0.7071 − 0.7071i.' },
      { d: 5, lines: ['θ = 120°, φ = 225°', 'number for 0 = cos 60° = 0.5', 'size for 1 = sin 60° = 0.866, at 225°', '0.866 × (−0.7071 − 0.7071i)', '  = −0.6124 − 0.6124i', 'P(0) = 0.25, P(1) = 0.75 ✔'], bars: [0.25, 0.75], r1: 'P(0) = 0.25 and P(1) = 0.75.', r2: '0.5² = 0.25 and 0.866² = 0.75, which add up to 1.' }
    ]
  });
}

}
/* ---------- t05.js ---------- */
{
/* Topic: from two angles to a point on a sphere */
addAnim('fig-t5m', () => {
  const g = $('t5m-g'), sT = $('t5m-th'), sP = $('t5m-ph'), oT = $('t5m-tho'), oP = $('t5m-pho'), r1 = $('t5m-r1'), r2 = $('t5m-r2');
  const B = Ball(g, 175, 152, 116);
  const LN = Lines(g, 360, 60, 30, 6);
  const DEMO = [[60, 45], [90, 0], [30, 120], [120, 225], [150, 300], [0, 0], [180, 90], [60, 45]];
  let demo = !reduceMotion, dd = 0, di = 0, from = DEMO[0], to = DEMO[0];
  [sT, sP].forEach(el => el.addEventListener('input', () => { demo = false; }));
  return {
    step(dt) {
      if (!demo) return;
      dd += dt;
      if (dd > 3.6) { dd = 0; di = (di + 1) % DEMO.length; from = [Number(sT.value), Number(sP.value)]; to = DEMO[di]; }
      const e = sm(dd / 1.8); let dp = to[1] - from[1]; if (dp > 180) dp -= 360; if (dp < -180) dp += 360;
      sT.value = String(Math.round(lerp(from[0], to[0], e))); sP.value = String(Math.round(((from[1] + dp * e) % 360 + 360) % 360));
    },
    draw() {
      const th = Number(sT.value) * DEG, ph = Number(sP.value) * DEG, v = V.sph(th, ph);
      setText(oT, sT.value + '°'); setText(oP, sP.value + '°');
      B.arrow(v).ring('lat', [0, 0, 1], Math.cos(th));
      angleGuides(B, v);
      B.render();
      LN.set(['z = cos θ = ' + tr(v[2], 3), 'ring radius = sin θ = ' + tr(Math.sin(th), 3), 'x = sin θ cos φ = ' + tr(v[0], 3), 'y = sin θ sin φ = ' + tr(v[1], 3), 'x² + y² + z² = ' + tr(v[0] * v[0] + v[1] * v[1] + v[2] * v[2], 3)]);
      setText(r1, 'θ = ' + sT.value + '°, φ = ' + sP.value + '°.' + (Number(sT.value) === 0 ? ' The top, |0⟩, for every φ.' : Number(sT.value) === 180 ? ' The bottom, |1⟩, for every φ.' : ''));
      setText(r2, 'The point is (' + tr(v[0], 3) + ', ' + tr(v[1], 3) + ', ' + tr(v[2], 3) + '), and x² + y² + z² = 1.');
    }
  };
});

/* picture for step 8: a sheet of all (theta, phi), rolled into a tube, closed into a sphere */
addAnim('fig-t5s8', () => {
  const g = $('t5s8-g'), r1 = $('t5s8-r1'), r2 = $('t5s8-r2');
  const S = stager('t5s8', 4, [5, 5.6, 5.6, 5]);
  const X0 = 150, Y0 = 44, Wd = 400, Hd = 200, CX = 350, CY = 146, R = 92;
  const az = 24 * DEG, el = 17 * DEG, ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
  const rv = [-sa, ca, 0], uv = [-se * ca, -se * sa, ce], cam = [ce * ca, ce * sa, se];
  const pr = p => [CX + R * V.dot(p, rv), CY - R * V.dot(p, uv)];
  const TH = [0, 30, 60, 90, 120, 150, 180], PH = [0, 45, 90, 135, 180, 225, 270, 315, 360];
  const thL = TH.map(t => pathEl(g, t === 0 || t === 180 ? 's-ice' : 's-ink3', t === 0 || t === 180 ? 2.4 : 1.1));
  const phL = PH.map(p => pathEl(g, p === 0 || p === 360 ? 's-heat' : 's-ink3', p === 0 || p === 360 ? 2.4 : 1.1));
  const dot = circ(g, 'f-violet', 0, 0, 6);
  const tTop = txt(g, 0, 0, '', 'lb-xs tc-ice'), tBot = txt(g, 0, 0, '', 'lb-xs tc-ice'), tL = txt(g, 0, 0, '', 'lb-xs tc-heat', 'end'), tR = txt(g, 0, 0, '', 'lb-xs tc-heat', 'start');
  const axT = [txt(g, X0 + Wd / 2, Y0 + Hd + 22, 'φ: 0° to 360° →', 'lb-xs'), txt(g, X0 - 12, Y0 + Hd / 2, 'θ ↓', 'lb-xs', 'end')];
  // position of the pair (theta, phi) for morph stage m in [0, 3]
  const at = (t, p, m) => {
    const sheet = [X0 + Wd * p / 360, Y0 + Hd * t / 180];
    const tube3 = [Math.cos(p * DEG), Math.sin(p * DEG), 1 - 2 * t / 180];
    if (m <= 1) { const q = pr(tube3); return [lerp(sheet[0], q[0], m), lerp(sheet[1], q[1], m)]; }
    const f = Math.min(1, m - 1), r = lerp(1, Math.sin(t * DEG), f), z = lerp(1 - 2 * t / 180, Math.cos(t * DEG), f);
    return pr([r * Math.cos(p * DEG), r * Math.sin(p * DEG), z]);
  };
  const front3 = (t, p, m) => { const f = m <= 1 ? 0 : Math.min(1, m - 1), r = lerp(1, Math.sin(t * DEG), f), z = lerp(1 - 2 * t / 180, Math.cos(t * DEG), f); return V.dot([r * Math.cos(p * DEG), r * Math.sin(p * DEG), z], cam); };
  const R1 = ['Every pair of angles (θ, φ) on one flat sheet.', 'φ = 0° and φ = 360° are the same states: join those two edges.', 'Every point of the top edge is |0⟩ and every point of the bottom edge is |1⟩: close each end to a point.', 'The result is the sphere, with one point for each state.'];
  const R2 = ['φ runs across from 0° to 360°, and θ runs down from 0° at the top to 180° at the bottom. The violet dot is θ = 60°, φ = 45°.', 'The orange edges meet, and the sheet rolls into a tube.', 'The blue rings shrink to the top and bottom points, and each ring takes the radius sin θ.', 'The grey rings are the rings of equal θ, and the grey lines from top to bottom are the lines of equal φ.'];
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k, e = S.e(3.2), m = k === 0 ? 0 : k === 1 ? e : k === 2 ? 1 + e : 2;
      TH.forEach((t, i) => {
        let dd = '', pen = false;
        for (let j = 0; j <= 72; j++) { const p = j * 5, q = at(t, p, m), vis = m < 0.5 || front3(t, p, m) >= -0.02; dd += (pen && vis ? ' L' : ' M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); pen = vis; if (!vis) { pen = false; } }
        setAttr(thL[i], 'd', dd);
        op(thL[i], 1);
      });
      PH.forEach((p, i) => {
        let dd = '', pen = false;
        for (let j = 0; j <= 36; j++) { const t = j * 5, q = at(t, p, m), vis = m < 0.5 || front3(t, p, m) >= -0.02; dd += (pen && vis ? ' L' : ' M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); pen = vis; }
        setAttr(phL[i], 'd', dd);
      });
      const dq = at(60, 45, m); pos(dot, dq[0], dq[1]);
      const top = at(0, 180, m), bot = at(180, 180, m);
      setText(tTop, k === 0 ? 'top edge: every point is |0⟩' : k >= 2 ? '|0⟩' : 'top ring: all |0⟩');
      setText(tBot, k === 0 ? 'bottom edge: every point is |1⟩' : k >= 2 ? '|1⟩' : 'bottom ring: all |1⟩');
      const tq = k === 0 ? [X0 + Wd / 2, Y0 - 14] : [CX, pr([0, 0, 1])[1] - 16 - (k === 1 ? 14 : 0)];
      const bq = k === 0 ? [X0 + Wd / 2, Y0 + Hd + 40] : [CX, pr([0, 0, -1])[1] + 18 + (k === 1 ? 14 : 0)];
      tTop.setAttribute('x', tq[0]); tTop.setAttribute('y', tq[1]); tBot.setAttribute('x', bq[0]); tBot.setAttribute('y', bq[1]);
      show(tL, k === 0); show(tR, k === 0); setText(tL, 'φ = 0°'); setText(tR, 'φ = 360°: same');
      tL.setAttribute('x', X0 - 8); tL.setAttribute('y', Y0 + Hd / 2 + 26); tR.setAttribute('x', X0 + Wd + 8); tR.setAttribute('y', Y0 + Hd / 2);
      axT.forEach(t => op(t, k === 0 ? 1 : 0));
      setText(r1, R1[k]); setText(r2, R2[k]); S.label();
    }
  };
});

/* worked examples: tip by theta, turn by phi, read the coordinates */
const placeEx = (id, thD, phD, lines, r1s, r2s) => {
  const th = thD * DEG, ph = phD * DEG, v = V.sph(th, ph);
  const st = [
    { d: 4.2, v: [0, 0, 1] },
    { d: 5, rot: { n: [0, 1, 0], a: th }, showAxis: false, ring: { n: [0, 0, 1], c: Math.cos(th) } },
    { d: 5, rot: { n: [0, 0, 1], a: ph }, showAxis: false, ring: { n: [0, 0, 1], c: Math.cos(th) } },
    { d: 5, ring: { n: [0, 0, 1], c: Math.cos(th) } },
    { d: 5, ring: { n: [0, 0, 1], c: Math.cos(th) } }
  ].map((s, i) => Object.assign(s, { lines: lines.slice(0, i + 1), r1: r1s[i], r2: r2s[i] }));
  exPlayer('fig-' + id, id, id + '-w', {
    ball: { cx: 165, cy: 150, R: 112 },
    lines: { x: 340, y: 52, dy: 30, n: 6 },
    v0: [0, 0, 1],
    extra: (g, B) => ({ draw(k, e, S, cur) { angleGuides(B, k >= 1 ? cur : null, { phi: k >= 2, shadow: k >= 3 }); } }),
    stages: st
  });
};
placeEx('t5e1', 60, 90,
  ['start: (0, 0, 1)', 'tip 60°: height 0.5, reach 0.866', 'turn 90°: x = 0, y = 0.866', 'point (0, 0.866, 0.5)', '0 + 0.75 + 0.25 = 1 ✔'],
  ['An arrow of length 1, pointing straight up.', 'Tip it by θ = 60°.', 'Turn it by φ = 90° around Z.', 'The point is (0, 0.866, 0.5).', 'Check: 0² + 0.866² + 0.5² = 1 ✔'],
  ['Follow the working below, one line at a time.', 'Height cos 60° = 0.5 and reach sin 60° = 0.866. The gold ring is every point at this height.', 'The tip slides around the gold ring. x = 0.866 × cos 90° = 0 and y = 0.866 × sin 90° = 0.866.', 'Halfway up, leaning toward Y. The dashed lines are the shadow on the floor and the drop to it.', 'The point is on the sphere. It is the state 0.866|0⟩ + 0.5i|1⟩.']);
placeEx('t5e2', 106.26, 0,
  ['θ = 106.26°, φ = 0°', 'z = cos 106.26° = −0.28', 'reach = sin 106.26° = 0.96', 'x = 0.96, y = 0', '0.9216 + 0 + 0.0784 = 1 ✔'],
  ['The state 0.6|0⟩ + 0.8|1⟩: θ = 106.26°, φ = 0°.', 'z = cos 106.26° = −0.28.', 'The reach is sin 106.26° = 0.96.', 'φ = 0°, so x = 0.96 and y = 0.', 'Check: 0.96² + 0² + (−0.28)² = 1 ✔'],
  ['Follow the working below, one line at a time.', 'θ is more than 90°, so the arrow tips past the equator and the point is below it.', 'φ = 0°, so there is no turn: the arrow stays in the plane of X and Z.', 'The shadow points along X, 0.96 long.', 'The point (0.96, 0, −0.28) is on the sphere, a little below the equator on the |+⟩ side.']);
placeEx('t5e3', 120, 225,
  ['θ = 120°, φ = 225°', 'z = cos 120° = −0.5, reach 0.866', 'cos 225° = sin 225° = −0.7071', 'x = y = 0.866 × (−0.7071) = −0.6124', '0.375 + 0.375 + 0.25 = 1 ✔'],
  ['θ = 120° and φ = 225°.', 'Tip by 120°: z = −0.5 and the reach is 0.866.', 'Turn by 225° around Z.', 'x = −0.6124 and y = −0.6124.', 'Check ✔'],
  ['Follow the working below, one line at a time.', 'The arrow tips past the equator. The gold ring at height −0.5 holds every φ.', 'The tip slides around the ring to 225°, between −X and −Y.', 'Both parts of the shadow are negative, so the point is in the back left.', 'The point (−0.6124, −0.6124, −0.5) is on the sphere.']);

}
/* ---------- t06.js ---------- */
{
/* Topic: north pole, south pole and the height */
addAnim('fig-t6m', () => {
  const g = $('t6m-g'), sT = $('t6m-th'), sP = $('t6m-ph'), oT = $('t6m-tho'), oP = $('t6m-pho'), r1 = $('t6m-r1'), r2 = $('t6m-r2');
  const B = Ball(g, 150, 150, 110, { drag: false });
  const SX = 300, yz = z => B.pr([0, 0, z])[1];
  lineEl(g, 's-ice', 2, { x1: SX, y1: yz(1), x2: SX, y2: yz(-1) });
  [[1, '1'], [0.5, '0.75'], [0, '0.5'], [-0.5, '0.25'], [-1, '0']].forEach(([z, p]) => {
    const y = yz(z); lineEl(g, 's-ice', 1.4, { x1: SX - 5, y1: y, x2: SX + 5, y2: y }); txt(g, SX + 10, y, tr(z, 1), 'lb-m', 'start'); txt(g, SX + 46, y, p, 'lb-m tc-ice', 'start');
  });
  txt(g, SX + 10, yz(1) - 18, 'z', 'lb-g', 'start'); txt(g, SX + 46, yz(1) - 18, 'P(0)', 'lb-g tc-ice', 'start');
  const carry = lineEl(g, 's-ice', 1.2, { 'stroke-dasharray': '4 3' }), mark = circ(g, 'f-ice', SX, 0, 5);
  const LN = Lines(g, 400, 50, 28, 5);
  const BR = Bars(g, 470, 232, 150, ['chance of 0', 'chance of 1'], ['f-ice', 'f-heat']);
  const DEMO = [[60, 30], [60, 150], [60, 270], [0, 0], [90, 45], [120, 200], [180, 0], [106, 0]];
  let demo = !reduceMotion, dd = 0, di = 0, from = DEMO[0], to = DEMO[0];
  [sT, sP].forEach(el => el.addEventListener('input', () => { demo = false; }));
  return {
    step(dt) {
      if (!demo) return;
      dd += dt;
      if (dd > 3.4) { dd = 0; di = (di + 1) % DEMO.length; from = [Number(sT.value), Number(sP.value)]; to = DEMO[di]; }
      const e = sm(dd / 1.7); let dp = to[1] - from[1]; if (dp > 180) dp -= 360; if (dp < -180) dp += 360;
      sT.value = String(Math.round(lerp(from[0], to[0], e))); sP.value = String(Math.round(((from[1] + dp * e) % 360 + 360) % 360));
    },
    draw() {
      const th = Number(sT.value) * DEG, ph = Number(sP.value) * DEG, v = V.sph(th, ph), z = v[2];
      setText(oT, sT.value + '°'); setText(oP, sP.value + '°');
      const opp = V.sc(v, -1);
      B.arrow(v).drop(true).ring('lat', [0, 0, 1], z).point('opp', opp, 'f-gold', 5.5).label('opp', opp, 'opposite', 'lb-xs tc-gold', 0, 14).render();
      const za = B.pr([0, 0, z]); line(carry, za[0], za[1], SX, za[1]); pos(mark, SX, za[1]);
      const p0 = (1 + z) / 2;
      LN.set(['z = cos θ = ' + tr(z, 3), 'P(0) = (1 + z) ÷ 2 = ' + tr(p0, 3), 'P(1) = (1 − z) ÷ 2 = ' + tr(1 - p0, 3), 'opposite: θ′ = ' + (180 - Number(sT.value)) + '°, φ′ = ' + ((Number(sP.value) + 180) % 360) + '°']);
      BR.set([p0, 1 - p0]);
      setText(r1, 'Height z = ' + tr(z, 3) + ', so P(0) = ' + tr(p0, 3) + ' and P(1) = ' + tr(1 - p0, 3) + '.');
      setText(r2, Number(sT.value) === 0 ? 'The north pole, |0⟩: it reads 0 every time.' : Number(sT.value) === 180 ? 'The south pole, |1⟩: it reads 1 every time.' : 'Change φ and the height stays the same, so the chances stay the same. The gold dot is the opposite state.');
    }
  };
});

/* picture for step 6: the number line becomes the Z axis */
addAnim('fig-t6s6', () => {
  const g = $('t6s6-g'), r1 = $('t6s6-r1'), r2 = $('t6s6-r2');
  const S = stager('t6s6', 4, [4.6, 5.4, 5.4, 5.4]);
  const gb = mk('g', {}, g), gl = mk('g', {}, g);
  const B = Ball(gb, 220, 148, 110, { drag: false, labels: 'axes' });
  const top = B.pr([0, 0, 1]), bot = B.pr([0, 0, -1]);
  const ln = lineEl(gl, 's-ink2', 2.4, { x1: top[0], y1: top[1], x2: bot[0], y2: bot[1] });
  const lt = [txt(gl, top[0] - 12, top[1], '0', 'lb-m', 'end'), txt(gl, top[0] - 12, (top[1] + bot[1]) / 2, '0.5', 'lb-m', 'end'), txt(gl, bot[0] - 12, bot[1], '1', 'lb-m', 'end')];
  const ev = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]].map((v, i) => ({ v, c: circ(gl, i < 2 ? 'f-heat' : 'f-green', 0, 0, 5.5) }));
  const sd = circ(gl, 'f-violet', 0, 0, 6), sdt = txt(gl, 0, 0, '', 'lb-xs tc-violet', 'start');
  const carry = lineEl(gl, 's-ice', 1.2, { 'stroke-dasharray': '4 3' });
  const W = [0, 1, 2].map(i => txt(g, 400, 80 + i * 28, '', 'lb-m tc-ink', 'start'));
  const LINES = [['the line: chance of reading 1', '0 at the top, 1 at the bottom', 'four even states on its middle'], ['the sphere grows around the line', 'the line is the Z axis', '|0⟩ on top, |1⟩ at the bottom'], ['the even states sit on the equator', 'carried across: height 0', 'P(1) = (1 − 0) ÷ 2 = 0.5'], ['θ = 60°: height 0.5', 'carried across to z = 0.5', 'P(1) = (1 − 0.5) ÷ 2 = 0.25']];
  const R1 = ['The number line: the chance of reading 1, from 0 at the top to 1 at the bottom.', 'The sphere grows around the line, and the line is its Z axis.', 'The four even states move out to the equator, at height 0.', 'A state at θ = 60° sits at height 0.5.'];
  const R2 = ['The four even states all sit on its middle.', 'The top of the line is |0⟩ and the bottom is |1⟩, the two poles.', 'Carried back across to the Z axis, all four land on its middle, P(1) = 0.5. The line kept only this part of them.', 'Carried across to the axis it lands at z = 0.5, where P(1) = 0.25. The axis reads the chances of every point.'];
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k, e = S.e(2.4);
      op(gb, k === 0 ? 0 : k === 1 ? e : 1);
      lt.forEach(t => op(t, k <= 1 ? 1 : 0.35));
      B.arrow(k === 3 ? V.sph(60 * DEG, 30 * DEG) : null).drop(k === 3).render();
      const mid = [(top[0] + bot[0]) / 2, (top[1] + bot[1]) / 2];
      ev.forEach(o => { const q = B.pr(o.v), f = k === 2 ? e : k === 3 ? 1 : 0; pos(o.c, lerp(mid[0], q[0], f), lerp(mid[1], q[1], f)); op(o.c, k === 3 ? 0.4 : 1); });
      show(sd, k === 3); show(sdt, k === 3); show(carry, k === 3);
      if (k === 3) { const v = V.sph(60 * DEG, 30 * DEG), q = B.pr(v), za = B.pr([0, 0, v[2]]); pos(sd, za[0], za[1]); line(carry, q[0], q[1], za[0], za[1]); setText(sdt, 'z = 0.5'); sdt.setAttribute('x', za[0] + 10); sdt.setAttribute('y', za[1] - 10); }
      W.forEach((t, i) => setText(t, LINES[k][i]));
      setText(r1, R1[k]); setText(r2, R2[k]); S.label();
    }
  };
});

/* worked examples 1 and 2: chances from the height */
const heightEx = (id, thD, phD, lines, r1s, r2s, barsAt) => exPlayer('fig-' + id, id, id + '-w', {
  ball: { cx: 165, cy: 150, R: 110 },
  lines: { x: 340, y: 52, dy: 30, n: 5 },
  bars: { x: 440, y: 232, w: 170, labels: ['chance of 0', 'chance of 1'], cls: ['f-ice', 'f-heat'] },
  v0: V.sph(thD * DEG, phD * DEG),
  stages: lines.map((l, i) => ({ d: 4.8, v: V.sph(thD * DEG, phD * DEG), drop: i >= 1, ring: i >= 1 ? { n: [0, 0, 1], c: Math.cos(thD * DEG) } : null, lines: lines.slice(0, i + 1), bars: i >= barsAt ? [(1 + Math.cos(thD * DEG)) / 2, (1 - Math.cos(thD * DEG)) / 2] : null, r1: r1s[i], r2: r2s[i] }))
});
heightEx('t6e1', 60, 30,
  ['θ = 60°', 'z = cos 60° = 0.5', 'P(0) = 1.5 ÷ 2 = 0.75, P(1) = 0.25', 'cos² 30° = 0.866² = 0.75 ✔'],
  ['A state with θ = 60°.', 'The height is z = cos 60° = 0.5.', 'P(0) = 0.75 and P(1) = 0.25.', 'The second way agrees ✔'],
  ['Follow the working below, one line at a time.', 'The dashed line carries the tip across to the Z axis, at height 0.5.', 'P(0) = (1 + 0.5) ÷ 2 and P(1) = (1 − 0.5) ÷ 2.', 'cos²(θ/2) = cos² 30° = 0.75. Every point on the gold ring gives these chances.'], 2);
heightEx('t6e2', 106.26, 0,
  ['point (0.96, 0, −0.28)', 'z = −0.28', 'P(0) = (1 − 0.28) ÷ 2 = 0.36', 'P(1) = (1 + 0.28) ÷ 2 = 0.64 ✔'],
  ['The point (0.96, 0, −0.28).', 'The height is z = −0.28.', 'P(0) = 0.72 ÷ 2 = 0.36.', 'P(1) = 1.28 ÷ 2 = 0.64.'],
  ['Only its height matters for the chances. Follow the working below, one line at a time.', 'A little below the equator.', 'The chance of 0 is a little under one half.', 'These are 0.6² and 0.8², as the first topic found ✔'], 2);

/* worked example 3: the opposite state and its overlap */
{
  const v = V.sph(60 * DEG, 90 * DEG), o = V.sc(v, -1);
  const L = ['state: 0.866|0⟩ + 0.5i|1⟩', 'opposite: θ′ = 120°, φ′ = 270°', 'opposite state: 0.5|0⟩ − 0.866i|1⟩', 'overlap = 0.5 × 0.866 + (0.866i)(0.5i)', '        = 0.433 − 0.433 = 0 ✔'];
  exPlayer('fig-t6e3', 't6e3', 't6e3-w', {
    ball: { cx: 165, cy: 150, R: 110 },
    lines: { x: 330, y: 52, dy: 30, n: 5 },
    v0: v,
    stages: [
      { d: 4.4, v, lines: L.slice(0, 1), r1: 'The state 0.866|0⟩ + 0.5i|1⟩ at (0, 0.866, 0.5).', r2: 'Follow the working below, one line at a time.' },
      { d: 5, v, lines: L.slice(0, 2), pts: [{ v: o, cls: 'f-gold', label: 'θ′ = 120°, φ′ = 270°', lcls: 'lb-xs tc-gold', dy: 16 }], r1: 'The opposite point: θ′ = 120°, φ′ = 270°.', r2: 'It is at (0, −0.866, −0.5), straight through the center from the tip.' },
      { d: 5, v, lines: L.slice(0, 3), pts: [{ v: o, cls: 'f-gold', label: '0.5|0⟩ − 0.866i|1⟩', lcls: 'lb-xs tc-gold', dy: 16 }], r1: 'Its state is 0.5|0⟩ − 0.866i|1⟩.', r2: 'cos 60° = 0.5, and e^(i270°) sin 60° = −i × 0.866.' },
      { d: 5, v, lines: L.slice(0, 4), pts: [{ v: o, cls: 'f-gold', label: '0.5|0⟩ − 0.866i|1⟩', lcls: 'lb-xs tc-gold', dy: 16 }], r1: 'The overlap, with the opposite state\'s numbers flipped.', r2: 'The flipped −0.866i is 0.866i.' },
      { d: 5.4, v, lines: L, pts: [{ v: o, cls: 'f-gold', label: '0.5|0⟩ − 0.866i|1⟩', lcls: 'lb-xs tc-gold', dy: 16 }], r1: 'Overlap = 0.433 + 0.433i² = 0 ✔', r2: 'A measurement exists that tells these two states apart every time.' }
    ]
  });
}

}
/* ---------- t07.js ---------- */
{
/* Topic: each coordinate is an average of readings */
addAnim('fig-t7m', () => {
  const g = $('t7m-g'), bN = $('t7m-next'), bR = $('t7m-reset'), r1 = $('t7m-r1'), r2 = $('t7m-r2');
  const B = Ball(g, 150, 150, 110);
  const STATES = [{ n: '0.866|0⟩ + 0.5i|1⟩', th: 60, ph: 90 }, { n: '|+⟩', th: 90, ph: 0 }, { n: '0.6|0⟩ + 0.8|1⟩', th: 106.26, ph: 0 }, { n: '|+i⟩', th: 90, ph: 90 }, { n: 'the state at θ = 120°, φ = 225°', th: 120, ph: 225 }];
  const AX = [{ k: 'Z', c: 'ice', i: 2 }, { k: 'X', c: 'heat', i: 0 }, { k: 'Y', c: 'green', i: 1 }];
  const X0 = 446, W = 190, XM = X0 + W / 2;
  const rows = AX.map((a, j) => {
    const y = 64 + j * 74;
    txt(g, 300, y, 'along ' + a.k, 'lb-s tc-' + a.c, 'start');
    const cnt = txt(g, 300, y + 22, '', 'lb-m', 'start');
    rectEl(g, 'track', X0, y - 6, W, 12, { rx: 3 });
    lineEl(g, 's-ink3', 1, { x1: XM, y1: y - 10, x2: XM, y2: y + 10 });
    const fill = rectEl(g, 'f-' + a.c, XM, y - 6, 0, 12);
    const tru = lineEl(g, 's-ink', 2, { y1: y - 11, y2: y + 11 });
    const av = txt(g, XM, y + 22, '', 'lb-bar');
    txt(g, X0 - 6, y, '−1', 'lb-m', 'end'); txt(g, X0 + W + 6, y, '+1', 'lb-m', 'start');
    const last = circ(g, 'f-' + a.c, 286, y, 5);
    return { cnt, fill, tru, av, last, plus: 0, minus: 0, flash: 0 };
  });
  const R = rng(11);
  let si = 0, n = 0, acc = 0, auto = !reduceMotion;
  const reset = () => { n = 0; acc = 0; rows.forEach(r => { r.plus = 0; r.minus = 0; r.flash = 0; }); };
  bN.addEventListener('click', () => { auto = false; si = (si + 1) % STATES.length; reset(); });
  bR.addEventListener('click', () => { auto = false; reset(); });
  const point = () => V.sph(STATES[si].th * DEG, STATES[si].ph * DEG);
  const shot = () => {
    const a = AX[n % 3], r = rows[n % 3], c = point()[a.i];
    if (R() < (1 + c) / 2) r.plus++; else r.minus++;
    r.flash = 0.35; n++;
  };
  if (reduceMotion) for (let i = 0; i < 600; i++) shot();
  return {
    step(dt) {
      acc += dt * (n < 30 ? 4 : 14);
      while (acc >= 1) { acc -= 1; shot(); }
      rows.forEach(r => { r.flash = Math.max(0, r.flash - dt); });
      if (auto && n > 720) { si = (si + 1) % STATES.length; reset(); }
    },
    draw() {
      const v = point(), est = rows.map(r => (r.plus + r.minus) ? (r.plus - r.minus) / (r.plus + r.minus) : null);
      const E = [est[1], est[2], est[0]];
      B.arrow(v).point('est', E.every(x => x != null) ? E : null, 'f-gold s-ink', 6).render();
      rows.forEach((r, j) => {
        const a = AX[j], tot = r.plus + r.minus, m = est[j], tv = v[a.i];
        setText(r.cnt, '+1: ' + r.plus + '   −1: ' + r.minus);
        if (m == null) { setAttr(r.fill, 'width', 0); setText(r.av, ''); }
        else { const w = (W / 2) * m; setAttr(r.fill, 'x', (w >= 0 ? XM : XM + w).toFixed(1)); setAttr(r.fill, 'width', Math.abs(w).toFixed(1)); setText(r.av, 'average ' + fx(m, 2)); }
        const tx = XM + (W / 2) * tv; line(r.tru, tx, 0, tx, 0); r.tru.setAttribute('y1', 64 + j * 74 - 11); r.tru.setAttribute('y2', 64 + j * 74 + 11);
        op(r.last, r.flash > 0 ? 1 : 0.15);
      });
      setText(r1, n ? n + ' readings of ' + STATES[si].n + ', taken along Z, X and Y in turn.' : 'No readings yet.');
      setText(r2, n ? 'Averages so far (' + tr(E[0] == null ? 0 : E[0], 2) + ', ' + tr(E[1] == null ? 0 : E[1], 2) + ', ' + tr(E[2] == null ? 0 : E[2], 2) + '). The true point is (' + tr(v[0], 3) + ', ' + tr(v[1], 3) + ', ' + tr(v[2], 3) + '), marked by the white line in each row.' : 'Each copy is read along one axis, in the order Z, X, Y.');
    }
  };
});

/* picture for step 2: H turns the X axis onto the Z axis */
{
  const n = [R2, 0, R2];
  exPlayer('fig-t7s2', 't7s2', null, {
    ball: { cx: 165, cy: 145, R: 108 },
    lines: { x: 340, y: 60, dy: 30, n: 4 },
    bars: { x: 440, y: 214, w: 170, labels: ['reads 0 (+1)', 'reads 1 (−1)'], cls: ['f-ice', 'f-heat'] },
    v0: [1, 0, 0],
    stages: [
      { d: 4.4, v: [1, 0, 0], lines: ['|+⟩ at (1, 0, 0)'], r1: 'The state |+⟩ at the end of the X axis.', r2: 'Reading along X starts with the H gate.' },
      { d: 5.4, rot: { n, a: Math.PI }, axisLabel: 'H', lines: ['|+⟩ at (1, 0, 0)', 'H: half turn about the gold axis', '(1, 0, 0) → (0, 0, 1)'], r1: 'H turns the sphere half a turn about the gold axis, halfway between X and Z.', r2: 'The end of the X axis is carried to the top, so |+⟩ becomes |0⟩.' },
      { d: 4.6, lines: ['|+⟩ at (1, 0, 0)', 'H: half turn about the gold axis', '(1, 0, 0) → (0, 0, 1)', 'plain reading: 0 every time = +1'], bars: [1, 0], r1: 'A plain reading now gives 0 every time, counted as +1.', r2: 'So |+⟩ reads +1 along X every time: its x is 1.' },
      { d: 6, vfrom: V.sph(60 * DEG, 0), rot: { n, a: Math.PI }, axisLabel: 'H', lines: ['θ = 60°, φ = 0°: (0.866, 0, 0.5)', 'H carries it to (0.5, 0, 0.866)', 'P(0) = (1 + 0.866) ÷ 2 = 0.933', '= P(+ along X) = (1 + x) ÷ 2 ✔'], bars: [0.933, 0.067], r1: 'Another state, at (0.866, 0, 0.5), is carried to height 0.866.', r2: 'Its x before H became its height after H, so the plain reading gives +1 with chance (1 + x) ÷ 2 = 0.933.' }
    ]
  });
}

/* worked examples */
{
  const v1 = [0, 1, 0];
  exPlayer('fig-t7e1', 't7e1', 't7e1-w', {
    ball: { cx: 165, cy: 150, R: 110 }, lines: { x: 340, y: 56, dy: 30, n: 5 }, v0: v1,
    stages: [
      { d: 4.2, v: v1, lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩'], r1: 'The state |+i⟩.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, v: v1, lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩', 'α*β = 0.7071 × 0.7071i = 0.5i'], r1: 'α*β = 0.5i.', r2: 'α is real, so its flip is itself.' },
      { d: 4.6, v: v1, lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩', 'α*β = 0.7071 × 0.7071i = 0.5i', '⟨X⟩ = 2 Re(0.5i) = 0, ⟨Y⟩ = 2 Im(0.5i) = 1'], r1: '⟨X⟩ = 0 and ⟨Y⟩ = 1.', r2: 'Re(0.5i) = 0 and Im(0.5i) = 0.5.' },
      { d: 4.4, v: v1, lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩', 'α*β = 0.7071 × 0.7071i = 0.5i', '⟨X⟩ = 2 Re(0.5i) = 0, ⟨Y⟩ = 2 Im(0.5i) = 1', '⟨Z⟩ = 0.5 − 0.5 = 0'], r1: '⟨Z⟩ = 0.', r2: 'The two sizes are equal.' },
      { d: 5, v: v1, pts: [{ v: v1, cls: 'f-gold s-ink', r: 6.5, label: '(0, 1, 0)', lcls: 'lb-xs tc-gold', dy: -16 }], lines: ['|+i⟩ = 0.7071|0⟩ + 0.7071i|1⟩', 'α*β = 0.7071 × 0.7071i = 0.5i', '⟨X⟩ = 2 Re(0.5i) = 0, ⟨Y⟩ = 2 Im(0.5i) = 1', '⟨Z⟩ = 0.5 − 0.5 = 0', 'point (0, 1, 0): 0 + 1 + 0 = 1 ✔'], r1: 'The point is (0, 1, 0).', r2: 'The end of the Y axis, on the sphere.' }
    ]
  });
  const v2 = V.sph(60 * DEG, 90 * DEG);
  const L2 = ['0.866|0⟩ + 0.5i|1⟩', 'α*β = 0.866 × 0.5i = 0.433i', '⟨X⟩ = 0, ⟨Y⟩ = 2 × 0.433 = 0.866', '⟨Z⟩ = 0.75 − 0.25 = 0.5', 'point (0, 0.866, 0.5) ✔'];
  exPlayer('fig-t7e2', 't7e2', 't7e2-w', {
    ball: { cx: 165, cy: 150, R: 110 }, lines: { x: 340, y: 56, dy: 30, n: 5 }, v0: v2,
    extra: (g, B) => ({ draw(k, e, S, cur) { angleGuides(B, k >= 2 ? cur : null, { theta: false, phi: false }); } }),
    stages: L2.map((l, i) => ({ d: 4.6, v: v2, drop: i >= 3, lines: L2.slice(0, i + 1), r1: ['The state 0.866|0⟩ + 0.5i|1⟩.', 'α*β = 0.433i.', '⟨X⟩ = 0 and ⟨Y⟩ = 0.866.', '⟨Z⟩ = 0.5.', 'The point is (0, 0.866, 0.5) ✔'][i], r2: ['Follow the working below, one line at a time.', 'The product is purely imaginary.', 'The shadow on the floor points along Y, 0.866 long.', 'The height, carried across to the Z axis.', 'The same point the sphere topic found from θ = 60° and φ = 90°.'][i] }))
  });
  const v3 = [0.96, 0, -0.28];
  const L3 = ['0.6|0⟩ + 0.8|1⟩ at (0.96, 0, −0.28)', 'along X: (1 + 0.96) ÷ 2 = 0.98', 'along Y: (1 + 0) ÷ 2 = 0.5', 'along Z: (1 − 0.28) ÷ 2 = 0.36'];
  exPlayer('fig-t7e3', 't7e3', 't7e3-w', {
    ball: { cx: 165, cy: 150, R: 110 }, lines: { x: 340, y: 50, dy: 28, n: 4 },
    bars: { x: 450, y: 186, w: 160, labels: ['+1 along X', '+1 along Y', '+1 along Z'], cls: ['f-heat', 'f-green', 'f-ice'] },
    v0: v3,
    stages: [
      { d: 4.4, v: v3, lines: L3.slice(0, 1), r1: 'The state 0.6|0⟩ + 0.8|1⟩ at (0.96, 0, −0.28).', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, v: v3, lines: L3.slice(0, 2), bars: [0.98, null, null], r1: 'Along X: P(+) = 0.98.', r2: 'The point leans far toward +X.' },
      { d: 4.6, v: v3, lines: L3.slice(0, 3), bars: [0.98, 0.5, null], r1: 'Along Y: P(+) = 0.5.', r2: 'y = 0, so a reading along Y is even.' },
      { d: 5, v: v3, drop: true, lines: L3, bars: [0.98, 0.5, 0.36], r1: 'Along Z: P(+) = 0.36.', r2: 'This is the chance of reading 0, as before.' }
    ]
  });
}

}
/* ---------- t08.js ---------- */
{
/* Topic: the circles */
const CUT = { z: { n: [0, 0, 1], e1: [1, 0, 0], e2: [0, 1, 0] }, x: { n: [1, 0, 0], e1: [0, 1, 0], e2: [0, 0, 1] }, y: { n: [0, 1, 0], e1: [0, 0, 1], e2: [1, 0, 0] } };
const onCut = (m, c, t) => { const b = CUT[m], r = Math.sqrt(Math.max(0, 1 - c * c)); return V.add(V.sc(b.n, c), V.add(V.sc(b.e1, r * Math.cos(t)), V.sc(b.e2, r * Math.sin(t)))); };
// the two numbers of the state at point v, in the standard form
const ampsOf = v => { const a = Q.angles(v); return Q.st(a[0], a[1]); };

addAnim('fig-t8m', () => {
  const g = $('t8m-g'), bz = $('t8m-z'), bx = $('t8m-x'), by = $('t8m-y'), bs = $('t8m-s'), sc = $('t8m-c'), oc = $('t8m-co'), r1 = $('t8m-r1'), r2 = $('t8m-r2');
  const btns = [bz, bx, by, bs];
  const B = Ball(g, 165, 150, 112);
  const BR = Bars(g, 440, 60, 170, ['+1 along X', '+1 along Y', '+1 along Z'], ['f-heat', 'f-green', 'f-ice'], 30);
  const gin = mk('g', {}, g);
  const PL = CPlane(gin, 556, 214, 42, { ticks: false, label: 'the two numbers' });
  let mode = 'z', spin = false, t = 0.4, gam = 0, demo = !reduceMotion, dd = 0, di = 0;
  const DEMO = [['z', 50, 9], ['z', 0, 8], ['x', 50, 8], ['y', -30, 8], ['s', null, 7]];
  const setMode = (m, byUser) => {
    if (byUser) demo = false;
    if (m === 's') { spin = !spin; } else { mode = m; spin = false; }
    pressed(btns, spin ? 3 : ['z', 'x', 'y'].indexOf(mode));
  };
  bz.addEventListener('click', () => setMode('z', true)); bx.addEventListener('click', () => setMode('x', true)); by.addEventListener('click', () => setMode('y', true)); bs.addEventListener('click', () => setMode('s', true));
  sc.addEventListener('input', () => { demo = false; });
  return {
    step(dt) {
      if (spin) gam = (gam + dt * 1.1) % TAU; else t = (t + dt * 0.55) % TAU;
      if (!demo) return;
      dd += dt;
      if (dd > DEMO[di][2]) { dd = 0; di = (di + 1) % DEMO.length; const d = DEMO[di]; if (d[0] === 's') { spin = false; setMode('s'); } else { setMode(d[0]); sc.value = String(d[1]); } }
    },
    draw() {
      const c = Number(sc.value) / 100;
      setText(oc, tr(c, 2));
      const v = onCut(mode, c, t);
      B.arrow(v).ring('cut', CUT[mode].n, c).render();
      BR.set([(1 + v[0]) / 2, (1 + v[1]) / 2, (1 + v[2]) / 2]);
      op(gin, spin ? 1 : 0);
      if (spin) { const s = ampsOf(v), k = C.ex(gam); PL.arrow('a', 'ice', C.mul(s[0], k), null, 'α'); PL.arrow('b', 'heat', C.mul(s[1], k), null, 'β'); }
      const ax = mode.toUpperCase(), pc = pct((1 + c) / 2);
      if (spin) {
        setText(r1, 'Spinning in place: both numbers turned by ' + Math.round(gam / DEG) + '°.');
        setText(r2, 'The gap between their angles stays the same, so the point and every bar stay still.');
      } else if (mode === 'z') {
        const a = Q.angles(v);
        setText(r1, 'Cut across Z at height ' + tr(c, 2) + ': every point has P(0) = ' + pc + '.');
        setText(r2, 'Now φ = ' + Math.round(a[1] / DEG) + '°: P(+ along X) = ' + pct((1 + v[0]) / 2) + ' and P(+ along Y) = ' + pct((1 + v[1]) / 2) + '.');
      } else {
        setText(r1, 'Cut across ' + ax + ' at ' + tr(c, 2) + ': every point has P(+ along ' + ax + ') = ' + pc + '.');
        setText(r2, 'Here P(0) = ' + pct((1 + v[2]) / 2) + (mode === 'x' ? ' and P(+ along Y) = ' + pct((1 + v[1]) / 2) : ' and P(+ along X) = ' + pct((1 + v[0]) / 2)) + '. These change as the point goes around.');
      }
    }
  };
});

/* picture for step 4: on the circle at height 0.5, the chances against phi */
addAnim('fig-t8s4', () => {
  const g = $('t8s4-g'), r1 = $('t8s4-r1'), r2 = $('t8s4-r2');
  const B = Ball(g, 140, 138, 100);
  const X0 = 336, X1 = 640, Y0 = 220, Y1 = 40, X = p => X0 + (X1 - X0) * p / 360, Y = q => Y0 - (Y0 - Y1) * q;
  axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 4, X, Y, xt: [0, 90, 180, 270, 360].map(v => [v, v + '°']), yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'φ', xly: Y0 + 30 });
  const curve = f => { const pts = []; for (let p = 0; p <= 360; p += 4) pts.push([X(p), Y(f(p * DEG))]); return pathOf(pts); };
  const s = Math.sin(60 * DEG);
  pathEl(g, 's-ice', 2.2, { d: curve(() => 0.75) }); pathEl(g, 's-heat', 2.2, { d: curve(p => (1 + s * Math.cos(p)) / 2) }); pathEl(g, 's-green', 2.2, { d: curve(p => (1 + s * Math.sin(p)) / 2) });
  txt(g, X1 + 4, Y(0.75), 'P(0)', 'lb-g tc-ice', 'start');
  const mk_ = lineEl(g, 's-ink2', 1.2, { 'stroke-dasharray': '3 3' });
  const dz = circ(g, 'f-ice', 0, 0, 4.5), dx = circ(g, 'f-heat', 0, 0, 4.5), dy = circ(g, 'f-green', 0, 0, 4.5);
  const lx = txt(g, 0, 0, '+1 along X', 'lb-g tc-heat', 'start'), ly = txt(g, 0, 0, '+1 along Y', 'lb-g tc-green', 'start');
  let t = 0;
  return {
    step(dt) { t = (t + dt / 12) % 1; },
    draw() {
      const ph = t * TAU, v = V.sph(60 * DEG, ph);
      B.arrow(v).ring('lat', [0, 0, 1], 0.5).render();
      const px = X(ph / DEG); line(mk_, px, Y0, px, Y1);
      const pz = 0.75, pxv = (1 + v[0]) / 2, pyv = (1 + v[1]) / 2;
      pos(dz, px, Y(pz)); pos(dx, px, Y(pxv)); pos(dy, px, Y(pyv));
      const end = px > X1 - 70; [lx, ly].forEach(t => { t.setAttribute('x', (px + (end ? -8 : 8)).toFixed(1)); t.setAttribute('text-anchor', end ? 'end' : 'start'); }); lx.setAttribute('y', (Y(pxv) - 10).toFixed(1)); ly.setAttribute('y', (Y(pyv) + 12).toFixed(1));
      setText(r1, 'φ = ' + Math.round(ph / DEG) + '°: P(0) = 0.75, P(+ along X) = ' + tr(pxv, 3) + ', P(+ along Y) = ' + tr(pyv, 3) + '.');
      setText(r2, 'The blue line stays flat: the plain reading cannot see φ. The orange and green waves move: readings along X and Y can.');
    }
  };
});

/* picture for step 9: spinning in place moves nothing */
addAnim('fig-t8s9', () => {
  const g = $('t8s9-g'), r1 = $('t8s9-r1'), r2 = $('t8s9-r2');
  const B = Ball(g, 140, 138, 100);
  const PL = CPlane(g, 400, 132, 78, { ext: 14 });
  const LN = Lines(g, 512, 60, 28, 5);
  const v = [0.96, 0, -0.28];
  let gam = 0;
  return {
    step(dt) { gam = (gam + dt * 0.7) % TAU; },
    draw() {
      const k = C.ex(gam), a = C.sc(k, 0.6), b = C.sc(k, 0.8), ab = C.mul(C.conj(a), b);
      B.arrow(v).render();
      PL.arrow('a', 'ice', a, null, 'α'); PL.arrow('b', 'heat', b, null, 'β');
      LN.set(['turned by ' + Math.round(gam / DEG) + '°', 'α = ' + cstr(a, 2), 'β = ' + cstr(b, 2), 'α*β = ' + cstr(ab, 2), 'point (0.96, 0, −0.28)']);
      setText(r1, 'Both numbers turned by ' + Math.round(gam / DEG) + '°.');
      setText(r2, 'α*β stays 0.48 and the sizes stay 0.6 and 0.8, so x, y and z stay the same. The point does not move.');
    }
  };
});

/* worked examples */
{
  const s60 = Math.sin(60 * DEG);
  const L1 = ['circle at height 0.5 (θ = 60°)', 'P(0) = (1 + 0.5) ÷ 2 = 0.75 everywhere', 'φ = 0°: x = 0.866, P(+ along X) = 0.933', 'φ = 90°: x = 0, P(+ along X) = 0.5', 'φ = 180°: x = −0.866, P(+ along X) = 0.067'];
  exPlayer('fig-t8e1', 't8e1', 't8e1-w', {
    ball: { cx: 160, cy: 150, R: 110 }, lines: { x: 330, y: 50, dy: 28, n: 5 },
    bars: { x: 440, y: 216, w: 170, labels: ['chance of 0', '+1 along X'], cls: ['f-ice', 'f-heat'] },
    v0: V.sph(60 * DEG, 0),
    stages: [
      { d: 4.4, v: V.sph(60 * DEG, 0), ring: { n: [0, 0, 1], c: 0.5 }, lines: L1.slice(0, 1), r1: 'The circle at height 0.5, where θ = 60°.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, ring: { n: [0, 0, 1], c: 0.5 }, lines: L1.slice(0, 2), bars: [0.75, null], r1: 'Every point has P(0) = 0.75.', r2: 'They all share the height 0.5.' },
      { d: 4.6, ring: { n: [0, 0, 1], c: 0.5 }, lines: L1.slice(0, 3), bars: [0.75, (1 + s60) / 2], r1: 'At φ = 0°, P(+ along X) = 0.933.', r2: 'The point leans toward +X, x = 0.866.' },
      { d: 5, rot: { n: [0, 0, 1], a: Math.PI / 2 }, showAxis: false, ring: { n: [0, 0, 1], c: 0.5 }, lines: L1.slice(0, 4), bars: [0.75, 0.5], r1: 'At φ = 90°, P(+ along X) = 0.5.', r2: 'A quarter turn around the circle. The bar for 0 has not moved.' },
      { d: 5, rot: { n: [0, 0, 1], a: Math.PI / 2 }, showAxis: false, ring: { n: [0, 0, 1], c: 0.5 }, lines: L1, bars: [0.75, (1 - s60) / 2], r1: 'At φ = 180°, P(+ along X) = 0.067.', r2: 'Halfway round, the point leans toward −X. P(0) is still 0.75.' }
    ]
  });
  const eqr = { n: [0, 0, 1], c: 0 };
  const L2 = ['equator: θ = 90°, P(0) = 0.5', 'φ = 0°, 180°: |+⟩ and |−⟩', 'φ = 90°, 270°: |+i⟩ and |−i⟩', 'φ = 45°: x = y = 0.7071', 'P(+ along X) = P(+ along Y) = 0.854'];
  const named = [{ v: [1, 0, 0], cls: 'f-heat', label: '|+⟩', dx: 14, dy: 10 }, { v: [-1, 0, 0], cls: 'f-heat', label: '|−⟩', dx: 0, dy: -12 }, { v: [0, 1, 0], cls: 'f-green', label: '|+i⟩', dx: 4, dy: 16 }, { v: [0, -1, 0], cls: 'f-green', label: '|−i⟩', dx: -16, dy: -10 }];
  exPlayer('fig-t8e2', 't8e2', 't8e2-w', {
    ball: { cx: 160, cy: 150, R: 110, labels: 'axes' }, lines: { x: 330, y: 50, dy: 28, n: 5 },
    bars: { x: 440, y: 200, w: 170, labels: ['chance of 0', '+1 along X', '+1 along Y'], cls: ['f-ice', 'f-heat', 'f-green'] },
    v0: [1, 0, 0],
    stages: [
      { d: 4.4, v: [1, 0, 0], ring: eqr, lines: L2.slice(0, 1), r1: 'The equator, θ = 90°: every point is 50/50 in a plain reading.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, ring: eqr, pts: named.slice(0, 2), lines: L2.slice(0, 2), r1: 'φ = 0° and 180°: |+⟩ and |−⟩.', r2: 'The two ends of the X axis.' },
      { d: 4.6, ring: eqr, pts: named, lines: L2.slice(0, 3), r1: 'φ = 90° and 270°: |+i⟩ and |−i⟩.', r2: 'The two ends of the Y axis.' },
      { d: 5, rot: { n: [0, 0, 1], a: Math.PI / 4 }, showAxis: false, ring: eqr, pts: named, lines: L2.slice(0, 4), r1: 'Turn to φ = 45°.', r2: 'Halfway between |+⟩ and |+i⟩: x = cos 45° = 0.7071 and y = sin 45° = 0.7071.' },
      { d: 5, ring: eqr, pts: named, lines: L2, bars: [0.5, 0.854, 0.854], r1: 'P(+ along X) = P(+ along Y) = 0.854.', r2: 'And P(0) = 0.5, as for every point of the equator.' }
    ]
  });
  const A = [0.5, Math.sin(60 * DEG), 0], Bp = [0.5, 0, Math.sin(60 * DEG)], xr = { n: [1, 0, 0], c: 0.5 };
  const L3 = ['cut across X at c = 0.5', 'every point: P(+ along X) = 0.75', '(0.5, 0.866, 0): P(0) = 0.5', '(0.5, 0, 0.866): P(0) = 0.933'];
  exPlayer('fig-t8e3', 't8e3', 't8e3-w', {
    ball: { cx: 160, cy: 150, R: 110 }, lines: { x: 330, y: 50, dy: 28, n: 4 },
    bars: { x: 440, y: 216, w: 170, labels: ['+1 along X', 'chance of 0'], cls: ['f-heat', 'f-ice'] },
    v0: A,
    stages: [
      { d: 4.4, v: A, ring: xr, lines: L3.slice(0, 1), r1: 'The cut across X at 0.5.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, ring: xr, lines: L3.slice(0, 2), bars: [0.75, null], r1: 'Every point of this cut has P(+ along X) = 0.75.', r2: 'They all reach 0.5 along X.' },
      { d: 4.6, ring: xr, pts: [{ v: A, cls: 'f-gold', label: '(0.5, 0.866, 0)', lcls: 'lb-xs tc-gold', dx: 30, dy: 14 }], lines: L3.slice(0, 3), bars: [0.75, 0.5], r1: 'At (0.5, 0.866, 0), P(0) = 0.5.', r2: 'This point is on the equator, θ = 90° and φ = 60°.' },
      { d: 5.2, rot: { n: [1, 0, 0], a: Math.PI / 2 }, showAxis: false, ring: xr, pts: [{ v: A, cls: 'f-gold', label: '(0.5, 0.866, 0)', lcls: 'lb-xs tc-gold', dx: 30, dy: 14 }, { v: Bp, cls: 'f-gold', label: '(0.5, 0, 0.866)', lcls: 'lb-xs tc-gold', dx: -40, dy: -12 }], lines: L3, bars: [0.75, 0.933], r1: 'At (0.5, 0, 0.866), P(0) = 0.933, and P(+ along X) is still 0.75.', r2: 'Around this cut, X is fixed and the plain reading changes.' }
    ]
  });
  const v4 = [0.96, 0, -0.28];
  const L4 = ['0.6|0⟩ + 0.8|1⟩ at (0.96, 0, −0.28)', 'turn both by 90°: 0.6i|0⟩ + 0.8i|1⟩', 'α*β = (−0.6i)(0.8i) = 0.48: x = 0.96, y = 0', 'sizes 0.6, 0.8: z = −0.28. Point unchanged'];
  exPlayer('fig-t8e4', 't8e4', 't8e4-w', {
    ball: { cx: 140, cy: 150, R: 100 }, plane: { cx: 370, cy: 150, R: 70, ext: 12, ticks: false },
    lines: { x: 462, y: 60, dy: 28, n: 5, cls: 'lb-xs tc-ink' },
    v0: v4, amps0: [[0.6, 0], [0.8, 0]],
    stages: [
      { d: 4.4, v: v4, amps: [[0.6, 0], [0.8, 0]], la: 'α', lb: 'β', lines: ['0.6|0⟩ + 0.8|1⟩', 'point (0.96, 0, −0.28)'], r1: 'The state 0.6|0⟩ + 0.8|1⟩ at (0.96, 0, −0.28).', r2: 'Follow the working below, one line at a time.' },
      { d: 5, polar: true, amps: [[0, 0.6], [0, 0.8]], la: 'α', lb: 'β', lines: ['0.6|0⟩ + 0.8|1⟩', 'turn both by 90°:', '0.6i|0⟩ + 0.8i|1⟩'], r1: 'Both numbers turn by 90°.', r2: 'The grid shows both arrows turning together. The point on the sphere stays where it is.' },
      { d: 5, la: 'α', lb: 'β', lines: ['0.6|0⟩ + 0.8|1⟩', 'turn both by 90°:', '0.6i|0⟩ + 0.8i|1⟩', 'α*β = 0.48, so x = 0.96, y = 0'], r1: 'α*β = 0.48, unchanged.', r2: '(−0.6i) × 0.8i = −0.48i² = 0.48.' },
      { d: 5, la: 'α', lb: 'β', lines: ['0.6|0⟩ + 0.8|1⟩', 'turn both by 90°:', '0.6i|0⟩ + 0.8i|1⟩', 'α*β = 0.48, so x = 0.96, y = 0', 'sizes 0.6, 0.8: z = −0.28'], r1: 'The sizes are unchanged, so z = −0.28.', r2: 'The point stays at (0.96, 0, −0.28): spinning in place moves nothing.' }
    ]
  });
}

}
/* ---------- t09.js ---------- */
{
/* Topic: every gate is a turn of the sphere */
const gate9 = (k, angDeg) => {
  const half = angDeg / 2, c = Math.cos(half * DEG), s = Math.sin(half * DEG), a = angDeg * DEG;
  switch (k) {
    case 'X': return { m: GATES.X.m, n: [1, 0, 0], a: Math.PI, rows: '[0, 1; 1, 0]', what: 'half a turn about X' };
    case 'Y': return { m: GATES.Y.m, n: [0, 1, 0], a: Math.PI, rows: '[0, −i; i, 0]', what: 'half a turn about Y' };
    case 'Z': return { m: GATES.Z.m, n: [0, 0, 1], a: Math.PI, rows: '[1, 0; 0, −1]', what: 'half a turn about Z' };
    case 'H': return { m: GATES.H.m, n: [R2, 0, R2], a: Math.PI, rows: '[0.707, 0.707; 0.707, −0.707]', what: 'half a turn about the axis halfway between X and Z', short: 'half a turn, axis between X and Z' };
    case 'S': return { m: GATES.S.m, n: [0, 0, 1], a: Math.PI / 2, rows: '[1, 0; 0, i]', what: 'a quarter turn about Z' };
    case 'T': return { m: GATES.T.m, n: [0, 0, 1], a: Math.PI / 4, rows: '[1, 0; 0, e^(i45°)]', what: 'an eighth of a turn about Z' };
    case 'Rx': return { m: Rm([1, 0, 0], a), n: [1, 0, 0], a, rows: '[' + tr(c, 3) + ', −' + tr(s, 3) + 'i; −' + tr(s, 3) + 'i, ' + tr(c, 3) + ']', what: angDeg + '° about X' };
    case 'Ry': return { m: Rm([0, 1, 0], a), n: [0, 1, 0], a, rows: '[' + tr(c, 3) + ', −' + tr(s, 3) + '; ' + tr(s, 3) + ', ' + tr(c, 3) + ']', what: angDeg + '° about Y' };
    default: return { m: Rm([0, 0, 1], a), n: [0, 0, 1], a, rows: '[e^(−i' + tr(half, 1) + '°), 0; 0, e^(i' + tr(half, 1) + '°)]', what: angDeg + '° about Z' };
  }
};

addAnim('fig-t9m', () => {
  const g = $('t9m-g'), sa = $('t9m-a'), oa = $('t9m-ao'), r1 = $('t9m-r1'), r2 = $('t9m-r2');
  const B = Ball(g, 175, 156, 110);
  const LN = Lines(g, 352, 50, 28, 6);
  let s = [[1, 0], [0, 0]], queue = [], act = null, last = null, demo = !reduceMotion, dd = 0, di = 0;
  const DEMO = ['H', 'S', 'H', 'T', 'T', 'X', 'Ry', 'Z', 'H', 'Y', '0', 'Rx', 'Rx', 'H', '0'];
  const push = k => {
    if (k === '0') { queue = []; act = null; s = [[1, 0], [0, 0]]; last = null; return; }
    queue.push({ k, ang: Number(sa.value) });
  };
  ['X', 'Y', 'Z', 'H', 'S', 'T', 'Rx', 'Ry', 'Rz', '0'].forEach(k => $('t9m-' + k).addEventListener('click', () => { demo = false; push(k); }));
  sa.addEventListener('input', () => { demo = false; });
  return {
    step(dt) {
      if (!act && queue.length) { const q = queue.shift(), G = gate9(q.k, q.ang); act = { q, G, t: 0, v0: Q.bloch(s), s0: s }; }
      if (act) { act.t += dt / 1.6; if (act.t >= 1) { s = Q.apply(act.G.m, act.s0); last = act; act = null; } }
      if (!demo) return;
      dd += dt;
      if (dd > 2.6) { dd = 0; push(DEMO[di]); di = (di + 1) % DEMO.length; }
    },
    draw() {
      setText(oa, sa.value + '°');
      if (reduceMotion && act) { s = Q.apply(act.G.m, act.s0); last = act; act = null; }
      const A = act || last;
      let v = Q.bloch(s);
      if (act) {
        const e = sm(act.t); v = V.rot(act.v0, act.G.n, act.G.a * e);
        const tl = []; for (let i = 0; i <= 30; i++) tl.push(V.rot(act.v0, act.G.n, act.G.a * e * i / 30)); B.trail(tl);
      } else B.trail(null);
      B.arrow(v).axis(A ? A.G.n : null, A ? (A.q.k.length > 1 ? A.q.k + '(' + A.q.ang + '°)' : A.q.k) : '').render();
      if (A) {
        const name = A.q.k.length > 1 ? A.q.k + '(' + A.q.ang + '°)' : A.q.k, before = stateS(Q.tidy(A.s0)), after = stateS(Q.tidy(Q.apply(A.G.m, A.s0)));
        LN.set(['gate ' + name, 'matrix ' + A.G.rows, 'turn: ' + (A.G.short || A.G.what), 'before: ' + before, 'after: ' + after, 'P(0): ' + pct(C.abs(A.s0[0]) ** 2) + ' → ' + pct(C.abs(Q.apply(A.G.m, A.s0)[0]) ** 2)]);
        setText(r1, 'Gate ' + name + ': ' + A.G.what + '.');
        setText(r2, 'Before: ' + before + '. After: ' + after + ' (global phase taken out).');
      } else {
        LN.set(['state ' + stateS(Q.tidy(s)), 'press a gate']);
        setText(r1, 'The state ' + stateS(Q.tidy(s)) + '.'); setText(r2, 'Press a gate to turn the sphere.');
      }
    }
  };
});

/* pictures for steps 5 and 7: several states turned together */
const turnPic = (pfx, n, ang, label, P, lines, R1, R2) => addAnim('fig-' + pfx, () => {
  const g = $(pfx + '-g'), r1 = $(pfx + '-r1'), r2 = $(pfx + '-r2');
  const S = stager(pfx, 3, [3.8, 5.2, 5.2]);
  const B = Ball(g, 190, 146, 104, { labels: 'axes' });
  const W = [0, 1, 2, 3].map(i => txt(g, 380, 70 + i * 28, '', 'lb-m tc-ink', 'start'));
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k, e = S.e(3.6), a = k === 0 ? 0 : k === 1 ? ang * e : ang;
      B.arrow(null).axis(n, label);
      P.forEach((p, i) => {
        const v = V.rot(p.v, n, a);
        B.point('p' + i, v, p.cls, 6);
        B.label('l' + i, v, k === 2 ? (p.after || p.label) : p.label, 'lb-ket', p.dx || 16, p.dy || -12);
        const tl = []; for (let j = 0; j <= 30; j++) tl.push(V.rot(p.v, n, a * j / 30));
        B.arc('t' + i, k >= 1 ? tl : null, 's-violet', 2, null);
      });
      B.render();
      W.forEach((t, i) => setText(t, lines[k][i] || ''));
      setText(r1, R1[k]); setText(r2, R2[k]); S.label();
    }
  };
});
turnPic('t9s5', [1, 0, 0], Math.PI, 'X', [
  { v: [0, 0, 1], label: '|0⟩', after: '|1⟩', cls: 'f-ice' }, { v: [0, 0, -1], label: '|1⟩', after: '|0⟩', cls: 'f-ice' },
  { v: [0, 1, 0], label: '|+i⟩', after: '|−i⟩', cls: 'f-green' }, { v: V.sph(60 * DEG, 30 * DEG), label: 'ψ', after: 'X|ψ⟩', cls: 'f-violet' }
], [['before X:', '|0⟩, |1⟩, |+i⟩ and a state ψ'], ['turning half a turn about X', 'each point circles the X axis'], ['after X:', '|0⟩ ↔ |1⟩,  |+i⟩ → |−i⟩', '(x, y, z) → (x, −y, −z)']],
['Four states before X.', 'X turns every point half a turn about the X axis.', 'After X: x stays, y and z flip.'],
['The gold dashed line is the X axis, the axis of the turn.', 'Each point moves on a circle around the X axis, the cut across X through that point.', '|0⟩ and |1⟩ swap, |+i⟩ goes to |−i⟩, and ψ at (0.75, 0.433, 0.5) goes to (0.75, −0.433, −0.5).']);
turnPic('t9s7', [R2, 0, R2], Math.PI, 'H', [
  { v: [0, 0, 1], label: '|0⟩', after: '|+⟩', cls: 'f-ice' }, { v: [1, 0, 0], label: '|+⟩', after: '|0⟩', cls: 'f-heat' },
  { v: [0, 1, 0], label: '|+i⟩', after: '|−i⟩', cls: 'f-green' }, { v: [0, 0, -1], label: '|1⟩', after: '|−⟩', cls: 'f-ice', dy: 14 }
], [['before H:', '|0⟩, |+⟩, |+i⟩ and |1⟩'], ['turning half a turn about the axis', 'halfway between X and Z'], ['after H:', '|0⟩ ↔ |+⟩,  |1⟩ ↔ |−⟩,  |+i⟩ → |−i⟩', '(x, y, z) → (z, −y, x)']],
['Four states before H.', 'H turns every point half a turn about its gold axis.', 'After H: x and z swap, and y flips.'],
['The gold dashed line is H\'s axis, halfway between X and Z.', 'Points circle that axis. |0⟩ and |+⟩ trade places along one circle.', 'This is why reading along X can be done with H and a plain reading: H swaps the X and Z directions.']);

/* worked examples */
{
  exPlayer('fig-t9e1', 't9e1', 't9e1-w', {
    ball: { cx: 165, cy: 150, R: 110 }, lines: { x: 340, y: 52, dy: 30, n: 5 }, v0: [1, 0, 0],
    stages: [
      { d: 4.2, v: [1, 0, 0], ring: { n: [0, 0, 1], c: 0 }, lines: ['S = [1, 0; 0, i],  |+⟩ = [0.7071, 0.7071]'], r1: 'The state |+⟩ at (1, 0, 0).', r2: 'Follow the working below, one line at a time.' },
      { d: 4.4, ring: { n: [0, 0, 1], c: 0 }, lines: ['S = [1, 0; 0, i],  |+⟩ = [0.7071, 0.7071]', 'row 1: 1 × 0.7071 + 0 × 0.7071 = 0.7071'], r1: 'Row 1 gives 0.7071.', r2: 'The number for 0 is unchanged.' },
      { d: 4.4, ring: { n: [0, 0, 1], c: 0 }, lines: ['S = [1, 0; 0, i],  |+⟩ = [0.7071, 0.7071]', 'row 1: 1 × 0.7071 + 0 × 0.7071 = 0.7071', 'row 2: 0 × 0.7071 + i × 0.7071 = 0.7071i'], r1: 'Row 2 gives 0.7071i.', r2: 'The number for 1 turned by 90°.' },
      { d: 5, rot: { n: [0, 0, 1], a: Math.PI / 2 }, axisLabel: 'S', ring: { n: [0, 0, 1], c: 0 }, lines: ['S = [1, 0; 0, i],  |+⟩ = [0.7071, 0.7071]', 'row 1: 1 × 0.7071 + 0 × 0.7071 = 0.7071', 'row 2: 0 × 0.7071 + i × 0.7071 = 0.7071i', 'S|+⟩ = |+i⟩, φ = 90°'], r1: 'S|+⟩ = |+i⟩.', r2: 'A quarter turn about Z, along the equator, from +X to +Y.' },
      { d: 4.6, ring: { n: [0, 0, 1], c: 0 }, lines: ['S = [1, 0; 0, i],  |+⟩ = [0.7071, 0.7071]', 'row 1: 1 × 0.7071 + 0 × 0.7071 = 0.7071', 'row 2: 0 × 0.7071 + i × 0.7071 = 0.7071i', 'S|+⟩ = |+i⟩, φ = 90°', 'P(0) = 0.5 before and after ✔'], r1: 'P(0) stays 0.5 ✔', r2: 'A turn about Z keeps the height, and so the chances of 0 and 1.' }
    ]
  });
  const Lh = ['H|0⟩ = [0.7071, 0.7071] = |+⟩', 'Z|+⟩ = [0.7071, −0.7071] = |−⟩', 'H|−⟩ = [0, 1] = |1⟩', 'H Z H took |0⟩ to |1⟩, like X'];
  exPlayer('fig-t9e2', 't9e2', 't9e2-w', {
    ball: { cx: 165, cy: 150, R: 110 }, lines: { x: 340, y: 60, dy: 30, n: 4 }, v0: [0, 0, 1],
    stages: [
      { d: 4, v: [0, 0, 1], lines: [], r1: 'The state |0⟩ at the north pole.', r2: 'Follow the working below, one line at a time.' },
      { d: 5, rot: { n: [R2, 0, R2], a: Math.PI }, axisLabel: 'H', lines: Lh.slice(0, 1), r1: 'H: the top goes to +X.', r2: 'Half a turn about the axis halfway between X and Z.' },
      { d: 5, rot: { n: [0, 0, 1], a: Math.PI }, axisLabel: 'Z', lines: Lh.slice(0, 2), r1: 'Z: +X goes to −X.', r2: 'Half a turn about Z, along the equator.' },
      { d: 5, rot: { n: [R2, 0, R2], a: Math.PI }, axisLabel: 'H', lines: Lh.slice(0, 3), r1: 'H: −X goes to the bottom.', r2: 'The same H turn as before, from a different start.' },
      { d: 4.6, lines: Lh, r1: 'H, Z, H took |0⟩ to |1⟩.', r2: 'Three turns make one turn, here the same as X.' }
    ]
  });
  const Lx = ['Rx(90°) = [0.7071, −0.7071i; −0.7071i, 0.7071]', 'times [1, 0]: [0.7071, −0.7071i]', 'that is |−i⟩: θ = 90°, φ = 270°', 'point (0, −1, 0), x stays 0 ✔'];
  exPlayer('fig-t9e3', 't9e3', 't9e3-w', {
    ball: { cx: 165, cy: 150, R: 110 }, lines: { x: 330, y: 60, dy: 30, n: 4 }, v0: [0, 0, 1],
    stages: [
      { d: 4, v: [0, 0, 1], ring: { n: [1, 0, 0], c: 0 }, lines: [], r1: 'The state |0⟩ at the north pole.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, ring: { n: [1, 0, 0], c: 0 }, lines: Lx.slice(0, 1), r1: 'The matrix of Rx(90°).', r2: 'cos 45° = sin 45° = 0.7071.' },
      { d: 4.6, ring: { n: [1, 0, 0], c: 0 }, lines: Lx.slice(0, 2), r1: 'Times |0⟩: the first column.', r2: 'The new numbers are 0.7071 and −0.7071i.' },
      { d: 5, rot: { n: [1, 0, 0], a: Math.PI / 2 }, axisLabel: 'Rx', ring: { n: [1, 0, 0], c: 0 }, lines: Lx.slice(0, 3), r1: 'That is |−i⟩.', r2: 'A quarter turn about X carries the top down the gold circle to the −Y end.' },
      { d: 4.6, ring: { n: [1, 0, 0], c: 0 }, lines: Lx, r1: 'The point is (0, −1, 0) ✔', r2: 'x stayed 0: the turn kept the reach along its own axis.' }
    ]
  });
  const Ly = ['Ry(λ)|0⟩ = [cos(λ/2), sin(λ/2)]', 'λ/2 = 53.13°: cos = 0.6, sin = 0.8', 'Ry(106.26°)|0⟩ = 0.6|0⟩ + 0.8|1⟩'];
  exPlayer('fig-t9e4', 't9e4', 't9e4-w', {
    ball: { cx: 165, cy: 150, R: 110 }, lines: { x: 330, y: 60, dy: 30, n: 4 }, v0: [0, 0, 1],
    stages: [
      { d: 4, v: [0, 0, 1], ring: { n: [0, 1, 0], c: 0 }, lines: [], r1: 'The state |0⟩ at the north pole.', r2: 'The gold circle is the circle of real states. Follow the working below, one line at a time.' },
      { d: 4.6, ring: { n: [0, 1, 0], c: 0 }, lines: Ly.slice(0, 1), r1: 'Ry(λ)|0⟩ is the first column of Ry.', r2: 'Its numbers are cos(λ/2) and sin(λ/2), both real.' },
      { d: 4.6, ring: { n: [0, 1, 0], c: 0 }, lines: Ly.slice(0, 2), r1: 'Half of 106.26° is 53.13°.', r2: 'cos 53.13° = 0.6 and sin 53.13° = 0.8.' },
      { d: 5.4, rot: { n: [0, 1, 0], a: 106.26 * DEG }, axisLabel: 'Ry', ring: { n: [0, 1, 0], c: 0 }, lines: Ly.concat(['point (0.96, 0, −0.28)']), r1: 'Ry(106.26°)|0⟩ = 0.6|0⟩ + 0.8|1⟩.', r2: 'Ry carries the top along the circle of real states, past the equator, to (0.96, 0, −0.28).' }
    ]
  });
}

}
/* ---------- t10.js ---------- */
{
/* Topic: what a reading does on the sphere */
addAnim('fig-t10m', () => {
  const g = $('t10m-g'), btn = { z: $('t10m-z'), x: $('t10m-x'), y: $('t10m-y'), d: $('t10m-d') }, sT = $('t10m-th'), sP = $('t10m-ph'), oT = $('t10m-tho'), oP = $('t10m-pho'), r1 = $('t10m-r1'), r2 = $('t10m-r2');
  const DIR = { z: [0, 0, 1], x: [1, 0, 0], y: [0, 1, 0], d: [R2, 0, R2] }, NAME = { z: 'Z', x: 'X', y: 'Y', d: 'the direction halfway between Z and X' };
  const B = Ball(g, 165, 155, 106);
  const LN = Lines(g, 340, 56, 28, 4);
  const BR = Bars(g, 440, 196, 170, ['+1 results', '−1 results'], ['f-ice', 'f-heat']);
  const R = rng(5);
  let ax = 'z', plus = 0, minus = 0, t = 0, res = 0, demo = !reduceMotion, dd = 0, di = 0;
  const DEMO = [['z', 60, 0], ['x', 60, 0], ['d', 0, 0], ['y', 90, 90], ['z', 120, 200]];
  const reset = () => { plus = 0; minus = 0; t = 0; res = 0; };
  const setAx = (k, user) => { ax = k; pressed([btn.z, btn.x, btn.y, btn.d], ['z', 'x', 'y', 'd'].indexOf(k)); reset(); if (user) demo = false; };
  Object.keys(btn).forEach(k => btn[k].addEventListener('click', () => setAx(k, true)));
  [sT, sP].forEach(el => el.addEventListener('input', () => { demo = false; reset(); }));
  return {
    step(dt) {
      const cyc = plus + minus < 12 ? 1.5 : 0.55;
      t += dt / cyc;
      if (t >= 1) {
        t -= 1;
        const v = V.sph(Number(sT.value) * DEG, Number(sP.value) * DEG), p = (1 + V.dot(v, DIR[ax])) / 2;
        res = R() < p ? 1 : -1; if (res > 0) plus++; else minus++;
      }
      if (!demo) return;
      dd += dt;
      if (dd > 11) { dd = 0; di = (di + 1) % DEMO.length; const d = DEMO[di]; sT.value = d[1]; sP.value = d[2]; setAx(d[0]); }
    },
    draw() {
      setText(oT, sT.value + '°'); setText(oP, sP.value + '°');
      const v = V.sph(Number(sT.value) * DEG, Number(sP.value) * DEG), n = DIR[ax], c = V.dot(v, n), p = (1 + c) / 2, gam = Math.acos(clamp(c, -1, 1));
      const jump = res !== 0 && t > 0.45 && !reduceMotion, f = jump ? sm((t - 0.45) / 0.2) : 0;
      const shown = jump ? V.slerp(v, V.sc(n, res), f) : v;
      B.arrow(shown); dirLine(B, n); angArc(B, jump ? null : v, jump ? null : n);
      B.point('ghost', jump ? v : null, 'f-violet', 3.5); B.render();
      const N = plus + minus;
      BR.set(N ? [plus / N, minus / N] : null);
      LN.set(['along ' + (ax === 'd' ? 'the Z-to-X halfway line' : ax.toUpperCase()) + ': γ = ' + tr(gam / DEG, 1) + '°', 'P(+1) = cos²(' + tr(gam / DEG / 2, 1) + '°) = ' + tr(p, 3), 'readings: ' + N, N ? 'share of +1 so far: ' + tr(plus / N, 3) : '']);
      setText(r1, 'Reading along ' + NAME[ax] + ': γ = ' + tr(gam / DEG, 1) + '°, so P(+1) = cos²(' + tr(gam / DEG / 2, 1) + '°) = ' + tr(p, 3) + '.');
      setText(r2, N ? N + (N === 1 ? ' reading: ' : ' readings: ') + plus + ' gave +1 and ' + minus + ' gave −1. ' + (jump ? 'This one gave ' + (res > 0 ? '+1' : '−1') + ', and the arrow jumped to that end.' : 'A fresh copy is ready.') : 'No readings yet.');
    }
  };
});

/* picture for steps 2 and 3: turn the direction onto Z, then read */
addAnim('fig-t10s2', () => {
  const g = $('t10s2-g'), r1 = $('t10s2-r1'), r2 = $('t10s2-r2');
  const S = stager('t10s2', 4, [4.6, 5.4, 4.8, 5]);
  const B = Ball(g, 175, 148, 108);
  const W = [0, 1, 2].map(i => txt(g, 360, 76 + i * 30, '', 'lb-m tc-ink', 'start'));
  const BR = Bars(g, 460, 200, 160, ['+1 (reads 0)', '−1 (reads 1)'], ['f-ice', 'f-heat']);
  const v0 = [0, 0, 1], n0 = [R2, 0, R2], turnN = [0, 1, 0], turnA = -Math.PI / 4;
  const LINES = [['arrow at |0⟩', 'reading along n, 45° away', 'γ = 45°'], ['turn both by −45° about Y', 'n goes to Z', 'the arrow keeps its 45°'], ['now a plain reading:', 'θ′ = γ = 45°', 'P(0) = cos² 22.5°'], ['P(+1 along n) = 0.854', '= (1 + 0.7071) ÷ 2', 'the same, by the dot product ✔']];
  const R1 = ['The arrow at |0⟩ and a reading along the direction halfway between Z and X.', 'Turn the arrow and the direction together, so the direction points up.', 'Now read along Z: the arrow is θ′ = 45° from the top.', 'So the chance of +1 along n is 0.854.'];
  const R2s = ['The angle between them is γ = 45°.', 'A turn keeps the angle between them, still 45°.', 'A plain reading gives 0 with chance cos²(45° ÷ 2) = cos² 22.5° = 0.854.', 'And (1 + r · n) ÷ 2 = (1 + 0.7071) ÷ 2 = 0.854 gives the same.'];
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k, a = k === 0 ? 0 : k === 1 ? turnA * S.e(3) : turnA;
      const v = V.rot(v0, turnN, a), n = V.rot(n0, turnN, a);
      B.arrow(v); dirLine(B, n); angArc(B, v, n); B.render();
      BR.set(k >= 2 ? [0.854, 0.146] : null);
      W.forEach((t, i) => setText(t, LINES[k][i]));
      setText(r1, R1[k]); setText(r2, R2s[k]); S.label();
    }
  };
});

/* worked examples */
{
  const v1 = V.sph(60 * DEG, 0), Z = [0, 0, 1];
  const L1 = ['θ = 60°, reading along Z: γ = 60°', 'P(0) = cos² 30° = 0.75', 'result 0: the arrow jumps to |0⟩', 'next reading: γ = 0, P(0) = 1'];
  exPlayer('fig-t10e1', 't10e1', 't10e1-w', {
    ball: { cx: 165, cy: 152, R: 106 }, lines: { x: 330, y: 56, dy: 30, n: 4 },
    bars: { x: 440, y: 214, w: 170, labels: ['reads 0', 'reads 1'], cls: ['f-ice', 'f-heat'] },
    v0: v1,
    extra: (g, B) => ({ draw(k, e, S, cur) { dirLine(B, Z); angArc(B, k <= 1 ? cur : null, Z); } }),
    stages: [
      { d: 4.2, v: v1, lines: [], r1: 'A state at θ = 60°, φ = 0°.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, v: v1, lines: L1.slice(0, 2), bars: [0.75, 0.25], r1: 'P(0) = cos² 30° = 0.75.', r2: 'The angle to the Z axis is 60°.' },
      { d: 4.8, v: [0, 0, 1], md: 0.5, lines: L1.slice(0, 3), bars: [0.75, 0.25], r1: 'Suppose the result is 0: the arrow jumps to the north pole.', r2: 'The state is now |0⟩.' },
      { d: 4.8, lines: L1, bars: [1, 0], r1: 'The next plain reading gives 0 for certain.', r2: 'The arrow points along Z, so γ = 0 and cos² 0 = 1.' }
    ]
  });
  const n2 = [R2, 0, R2], L2 = ['|0⟩, reading along n = (0.7071, 0, 0.7071)', 'r · n = 0.7071, so γ = 45°', 'P(+1) = (1 + 0.7071) ÷ 2 = 0.854', 'cos² 22.5° = 0.9239² = 0.854 ✔'];
  exPlayer('fig-t10e2', 't10e2', 't10e2-w', {
    ball: { cx: 165, cy: 152, R: 106 }, lines: { x: 330, y: 56, dy: 30, n: 4 },
    bars: { x: 440, y: 214, w: 170, labels: ['+1', '−1'], cls: ['f-ice', 'f-heat'] },
    v0: [0, 0, 1],
    extra: (g, B) => ({ draw(k, e, S, cur) { dirLine(B, n2); angArc(B, k >= 1 ? cur : null, n2); } }),
    stages: [
      { d: 4.2, v: [0, 0, 1], lines: L2.slice(0, 1), r1: 'The state |0⟩ and the direction n halfway between Z and X.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, lines: L2.slice(0, 2), r1: 'r · n = 0.7071, so γ = 45°.', r2: '(0, 0, 1) · (0.7071, 0, 0.7071) = 0 + 0 + 0.7071.' },
      { d: 4.6, lines: L2.slice(0, 3), bars: [0.854, 0.146], r1: 'P(+1) = 0.854.', r2: 'By the dot-product form of the rule.' },
      { d: 4.6, lines: L2, bars: [0.854, 0.146], r1: 'Check with cos²(γ/2) ✔', r2: 'After a +1, the arrow would sit at n, halfway between |0⟩ and |+⟩.' }
    ]
  });
  const X = [1, 0, 0], L3 = ['|+⟩ along Z: γ = 90°, P(0) = 0.5', 'result 0: the arrow jumps to |0⟩', 'then along X: γ = 90°, P(+1) = 0.5', 'before the Z reading it was 1 ✔'];
  exPlayer('fig-t10e3', 't10e3', 't10e3-w', {
    ball: { cx: 165, cy: 152, R: 106 }, lines: { x: 330, y: 56, dy: 30, n: 4 },
    bars: { x: 440, y: 214, w: 170, labels: ['+1', '−1'], cls: ['f-ice', 'f-heat'] },
    v0: [1, 0, 0],
    extra: (g, B) => ({ draw(k, e, S, cur) { const n = k <= 2 ? Z : X; dirLine(B, n); angArc(B, k === 1 || k === 3 ? cur : null, n); } }),
    stages: [
      { d: 4.2, v: [1, 0, 0], lines: [], r1: 'The state |+⟩ at (1, 0, 0).', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, lines: L3.slice(0, 1), bars: [0.5, 0.5], r1: 'Along Z: γ = 90°, so P(0) = 0.5.', r2: 'The arrow is at right angles to the Z axis.' },
      { d: 4.6, v: [0, 0, 1], md: 0.5, lines: L3.slice(0, 2), bars: [0.5, 0.5], r1: 'Suppose the result is 0: the arrow jumps to the north pole.', r2: 'The state is now |0⟩.' },
      { d: 4.6, lines: L3.slice(0, 3), bars: [0.5, 0.5], r1: 'Now along X: γ = 90° again, so P(+1) = 0.5.', r2: 'The blue line is now the X axis.' },
      { d: 4.8, lines: L3, bars: [0.5, 0.5], r1: 'The Z reading erased the X result.', r2: '|+⟩ read along X directly gives +1 every time. After the Z reading it is 50/50.' }
    ]
  });
}

}
/* ---------- t11.js ---------- */
{
/* Topic: inside the sphere */
// two faint arrows for the parts of a mix, and the straight line between their tips
const mixGuides = (B, A, Bv, on) => {
  B.arc('ma', on ? [[0, 0, 0], A] : null, 's-ink3', 2, '5 3'); B.arc('mb', on ? [[0, 0, 0], Bv] : null, 's-ink3', 2, '5 3');
  B.arc('mc', on ? [A, Bv] : null, 's-ink2', 1.6, '3 3');
  B.point('mpa', on ? A : null, 'f-ink3', 4.5); B.point('mpb', on ? Bv : null, 'f-ink3', 4.5);
};

addAnim('fig-t11m', () => {
  const g = $('t11m-g'), bm = $('t11m-mix'), bp = $('t11m-pair'), bn = $('t11m-noise'), sp = $('t11m-p'), op_ = $('t11m-po'), r1 = $('t11m-r1'), r2 = $('t11m-r2');
  const B = Ball(g, 165, 154, 106);
  const LN = Lines(g, 336, 50, 28, 4);
  const BR = Bars(g, 440, 186, 170, ['+1 along X', '+1 along Y', '+1 along Z'], ['f-heat', 'f-green', 'f-ice']);
  const PAIRS = [['|0⟩', [0, 0, 1], '|1⟩', [0, 0, -1]], ['|0⟩', [0, 0, 1], '|+⟩', [1, 0, 0]], ['|+⟩', [1, 0, 0], '|−⟩', [-1, 0, 0]], ['|0⟩', [0, 0, 1], '|+i⟩', [0, 1, 0]], ['state 1', V.sph(60 * DEG, 45 * DEG), 'state 2', V.sph(120 * DEG, 200 * DEG)]];
  let pi = 0, noise = false, t = 0, demo = !reduceMotion, dd = 0, ph = 0;
  const setNoise = (on, user) => { noise = on; pressed([bm, bn], on ? 1 : 0); t = 0; if (user) demo = false; };
  bm.addEventListener('click', () => setNoise(false, true)); bn.addEventListener('click', () => setNoise(true, true));
  bp.addEventListener('click', () => { demo = false; pi = (pi + 1) % PAIRS.length; setNoise(false); });
  sp.addEventListener('input', () => { demo = false; });
  return {
    step(dt) {
      if (noise) { t += dt * 40; if (t > 320) t = 0; }
      if (!demo) return;
      dd += dt;
      if (!noise) { ph += dt; sp.value = String(Math.round(50 + 50 * Math.sin(ph * 0.9))); }
      if (dd > 9) { dd = 0; if (noise) { setNoise(false); pi = (pi + 1) % PAIRS.length; } else if (pi === PAIRS.length - 1) setNoise(true); else pi = (pi + 1) % PAIRS.length; }
    },
    draw() {
      const p = Number(sp.value) / 100; setText(op_, tr(p, 2));
      let r;
      if (!noise) {
        const P = PAIRS[pi]; r = V.add(V.sc(P[1], p), V.sc(P[3], 1 - p));
        const own = P[0].startsWith('state');
        mixGuides(B, P[1], P[3], true); B.label('la', own ? V.sc(P[1], 1.14) : null, P[0], 'lb-xs tc-ink3'); B.label('lb', own ? V.sc(P[3], 1.14) : null, P[2], 'lb-xs tc-ink3'); B.trail(null);
        const L = V.len(r);
        LN.set(['r = ' + tr(p, 2) + ' × ' + P[0] + ' + ' + tr(1 - p, 2) + ' × ' + P[2], '  = (' + tr(r[0], 3) + ', ' + tr(r[1], 3) + ', ' + tr(r[2], 3) + ')', 'length ' + tr(L, 3), 'purity (1 + ' + tr(L * L, 3) + ') ÷ 2 = ' + tr((1 + L * L) / 2, 3)]);
        setText(r1, Math.round(100 * p) + '% ' + P[0] + ' and ' + Math.round(100 * (1 - p)) + '% ' + P[2] + ': the point is (' + tr(r[0], 3) + ', ' + tr(r[1], 3) + ', ' + tr(r[2], 3) + ').');
        setText(r2, L < 0.02 ? 'The center: every reading is 50/50.' : 'Length ' + tr(L, 3) + ': the tip lies on the straight line between the two parts, inside the sphere.');
      } else {
        mixGuides(B, null, null, false); B.label('la', null, ''); B.label('lb', null, '');
        const at = s => [Math.exp(-s / 80), 0, 1 - Math.exp(-s / 100)];
        const tq = Math.round(t); r = at(tq); const tl = []; for (let i = 0; i <= 40; i++) tl.push(at(tq * i / 40)); B.trail(tl);
        const L = V.len(r);
        LN.set(['t = ' + tq + ' µs', 'x = e^(−t/80) = ' + tr(r[0], 3), 'z = 1 − e^(−t/100) = ' + tr(r[2], 3), 'length ' + tr(L, 3)]);
        setText(r1, 't = ' + tq + ' µs: the point is (' + tr(r[0], 3) + ', 0, ' + tr(r[2], 3) + '), length ' + tr(L, 3) + '.');
        setText(r2, 'T1 = 100 µs and T2 = 80 µs. The part across Z shrinks and the arrow drifts up toward |0⟩.');
      }
      B.arrow(r).render();
      BR.set([(1 + r[0]) / 2, (1 + r[1]) / 2, (1 + r[2]) / 2]);
    }
  };
});

/* picture for step 2: the mix slides along the straight line between the two tips */
addAnim('fig-t11s2', () => {
  const g = $('t11s2-g'), r1 = $('t11s2-r1'), r2 = $('t11s2-r2');
  const B = Ball(g, 165, 140, 104);
  const LN = Lines(g, 340, 70, 30, 4);
  const A = [0, 0, 1], Bv = [1, 0, 0];
  let t = 0;
  return {
    step(dt) { t += dt; },
    draw() {
      const p = 0.5 + 0.5 * Math.sin(t * 0.7), r = V.add(V.sc(A, p), V.sc(Bv, 1 - p)), L = V.len(r);
      mixGuides(B, A, Bv, true);
      B.arrow(r).render();
      LN.set([Math.round(100 * p) + '% |0⟩ and ' + Math.round(100 * (1 - p)) + '% |+⟩', 'r = (' + tr(r[0], 3) + ', 0, ' + tr(r[2], 3) + ')', 'length ' + tr(L, 3), L > 0.995 ? 'on the surface: a pure state' : 'inside the sphere']);
      setText(r1, Math.round(100 * p) + '% |0⟩ and ' + Math.round(100 * (1 - p)) + '% |+⟩.');
      setText(r2, 'The mix is at (' + tr(r[0], 3) + ', 0, ' + tr(r[2], 3) + '), on the straight line between the two tips. It touches the surface only at the two ends.');
    }
  };
});

/* picture for step 8: noise over time */
addAnim('fig-t11s8', () => {
  const g = $('t11s8-g'), r1 = $('t11s8-r1'), r2 = $('t11s8-r2');
  const B = Ball(g, 165, 140, 104);
  const LN = Lines(g, 340, 66, 30, 4);
  const clkT = rectEl(g, 'track', 340, 200, 280, 10, { rx: 3 }), clk = rectEl(g, 'f-violet', 340, 200, 0, 10, { rx: 3 });
  txt(g, 340, 224, '0 µs', 'lb-m', 'start'); txt(g, 620, 224, '300 µs', 'lb-m', 'end');
  const at = s => [Math.exp(-s / 80), 0, 1 - Math.exp(-s / 100)];
  let t = 0;
  return {
    step(dt) { t += dt * 30; if (t > 330) t = 0; },
    draw() {
      const s = Math.round(Math.min(t, 300)), r = at(s), L = V.len(r), tl = []; for (let i = 0; i <= 40; i++) tl.push(at(s * i / 40));
      B.arrow(r).trail(tl).render();
      clk.setAttribute('width', (280 * s / 300).toFixed(1));
      LN.set(['t = ' + s + ' µs', 'x = ' + tr(r[0], 3) + ',  z = ' + tr(r[2], 3), 'length ' + tr(L, 3), 'purity ' + tr((1 + L * L) / 2, 3)]);
      setText(r1, 't = ' + s + ' µs: the arrow has length ' + tr(L, 3) + '.');
      setText(r2, s < 1 ? 'T1 = 100 µs and T2 = 80 µs.' : s > 299 ? 'After 300 µs the arrow is almost back at |0⟩: energy loss has reset the qubit.' : 'The part across Z shrinks over T2 while z rises toward 1 over T1.');
    }
  };
});

/* worked examples */
{
  const L1 = ['50% |0⟩ and 50% |1⟩', 'r = 0.5(0, 0, 1) + 0.5(0, 0, −1) = (0, 0, 0)', 'every direction: (1 + 0) ÷ 2 = 0.5', 'purity (1 + 0) ÷ 2 = 0.5'];
  exPlayer('fig-t11e1', 't11e1', 't11e1-w', {
    ball: { cx: 165, cy: 150, R: 106 }, lines: { x: 330, y: 54, dy: 30, n: 4 },
    bars: { x: 450, y: 192, w: 160, labels: ['+1 along X', '+1 along Y', '+1 along Z'], cls: ['f-heat', 'f-green', 'f-ice'] },
    v0: [0, 0, 0.0001],
    extra: (g, B) => ({ draw(k) { mixGuides(B, [0, 0, 1], [0, 0, -1], true); } }),
    stages: [
      { d: 4.2, v: [0, 0, 0.0001], lines: L1.slice(0, 1), r1: 'A mix: |0⟩ half the time and |1⟩ half the time.', r2: 'The faint arrows are the two parts. Follow the working below, one line at a time.' },
      { d: 4.6, lines: L1.slice(0, 2), r1: 'The point is the center.', r2: 'The two parts pull equally in opposite directions.' },
      { d: 4.6, lines: L1.slice(0, 3), bars: [0.5, 0.5, 0.5], r1: 'Every reading is 50/50.', r2: 'r · n = 0 for every direction n.' },
      { d: 4.6, lines: L1, bars: [0.5, 0.5, 0.5], r1: 'Purity 0.5, the lowest possible.', r2: 'Nothing about this qubit can be predicted.' }
    ]
  });
  const m = [0.25, 0, 0.75], L2 = ['75% |0⟩ and 25% |+⟩', 'r = (0.25, 0, 0.75)', 'length √0.625 = 0.79', 'X 0.625, Y 0.5, Z 0.875', 'purity (1 + 0.625) ÷ 2 = 0.8125'];
  exPlayer('fig-t11e2', 't11e2', 't11e2-w', {
    ball: { cx: 165, cy: 150, R: 106 }, lines: { x: 330, y: 50, dy: 28, n: 5 },
    bars: { x: 450, y: 200, w: 160, labels: ['+1 along X', '+1 along Y', '+1 along Z'], cls: ['f-heat', 'f-green', 'f-ice'] },
    v0: [0, 0, 1],
    extra: (g, B) => ({ draw(k) { mixGuides(B, [0, 0, 1], [1, 0, 0], k >= 1); } }),
    stages: [
      { d: 4.2, v: [0, 0, 1], lines: L2.slice(0, 1), r1: 'A mix: 75% |0⟩ and 25% |+⟩.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.8, v: m, lines: L2.slice(0, 2), r1: 'The point is (0.25, 0, 0.75).', r2: 'Three quarters of the way from |+⟩ to |0⟩ along the straight line.' },
      { d: 4.4, lines: L2.slice(0, 3), r1: 'Its length is 0.79.', r2: '√(0.0625 + 0.5625) = √0.625.' },
      { d: 4.6, lines: L2.slice(0, 4), bars: [0.625, 0.5, 0.875], r1: 'P(+ along X) = 0.625, P(+ along Y) = 0.5, P(0) = 0.875.', r2: 'Each one is (1 + coordinate) ÷ 2.' },
      { d: 4.6, lines: L2, bars: [0.625, 0.5, 0.875], r1: 'Purity 0.8125.', r2: 'Between 0.5 at the center and 1 on the surface.' }
    ]
  });
  const L3 = ['|+⟩, phase loss only: z stays 0', 'x: 1 → 0.5, point (0.5, 0, 0)', 'X: (1 + 0.5) ÷ 2 = 0.75, Z: 0.5', 'purity (1 + 0.25) ÷ 2 = 0.625', 'e^(−t/80) = 0.5: t = 80 × 0.693 = 55.5 µs'];
  exPlayer('fig-t11e3', 't11e3', 't11e3-w', {
    ball: { cx: 165, cy: 150, R: 106 }, lines: { x: 330, y: 50, dy: 28, n: 5 },
    bars: { x: 450, y: 214, w: 160, labels: ['+1 along X', 'reads 0'], cls: ['f-heat', 'f-ice'] },
    v0: [1, 0, 0],
    stages: [
      { d: 4.2, v: [1, 0, 0], lines: L3.slice(0, 1), bars: [1, 0.5], r1: 'The state |+⟩ at (1, 0, 0).', r2: 'Only phase loss acts here, so z stays 0. Follow the working below, one line at a time.' },
      { d: 5, v: [0.5, 0, 0], lines: L3.slice(0, 2), bars: [1, 0.5], r1: 'The arrow halves its length along X.', r2: 'Its direction stays the same.' },
      { d: 4.6, lines: L3.slice(0, 3), bars: [0.75, 0.5], r1: 'P(+ along X) falls to 0.75. P(0) stays 0.5.', r2: 'The plain reading cannot see this kind of noise at all.' },
      { d: 4.4, lines: L3.slice(0, 4), bars: [0.75, 0.5], r1: 'Purity 0.625.', r2: '(1 + 0.5²) ÷ 2.' },
      { d: 4.8, lines: L3, bars: [0.75, 0.5], r1: 'With T2 = 80 µs this takes 55.5 µs.', r2: 'ln 2 = 0.693 is the number with e^(−0.693) = 0.5.' }
    ]
  });
}

}
/* ---------- t12.js ---------- */
{
/* Topic: what the sphere cannot show (two qubits) */
const KET2 = ['|00⟩', '|01⟩', '|10⟩', '|11⟩'];
const BARS4 = ['f-violet', 'f-violet', 'f-violet', 'f-violet'];
// a two-qubit state with real numbers [a, b, c, d] as text
const st4 = A => {
  let s = '';
  A.forEach((v, i) => {
    if (Math.abs(v) < 5e-5) return;
    const m = Math.abs(Math.abs(v) - 1) < 5e-5 ? '' : tr(Math.abs(v), 4);
    s += s ? (v < 0 ? ' − ' : ' + ') : (v < 0 ? '−' : '');
    s += m + KET2[i];
  });
  return s || '0';
};
// each qubit's own point, rule (5), for real numbers
const pts4 = A => { const [a, b, c, d] = A; return [[2 * (a * c + b * d), 0, a * a + b * b - c * c - d * d], [2 * (a * b + c * d), 0, a * a + c * c - b * b - d * d]]; };
const zz4 = A => A[0] * A[0] - A[1] * A[1] - A[2] * A[2] + A[3] * A[3];
// qubit 1 = cos t|0> + sin t|1>, qubit 2 = |0>, then qubit 2 turned about Y by lam when qubit 1 is 1 (lam = 180° gives the CNOT result)
const cry = (t, lam) => [Math.cos(t), 0, Math.sin(t) * Math.cos(lam / 2), Math.sin(t) * Math.sin(lam / 2)];
const vS = p => '(' + tr(p[0], 3) + ', ' + tr(p[1], 3) + ', ' + tr(p[2], 3) + ')';
const twoBalls = (g, c1, c2, cy, R, names) => [c1, c2].map((cx, i) => { const B = Ball(g, cx, cy, R, { labels: 'axes' }); B.nm = txt(g, cx, cy + R + 30, names[i], 'lb-xs tc-ink3'); return B; });
const kets01 = B => { B.label('k0', [0, 0, 1], '|0⟩', 'lb-ket', -20, -9); B.label('k1', [0, 0, -1], '|1⟩', 'lb-ket', -20, 10); };
// two faint arrows for the parts of a mix and the straight line between their tips
const guides = (B, A, Bv) => {
  const on = !!A;
  B.arc('ga', on ? [[0, 0, 0], A] : null, 's-ink3', 2, '5 3'); B.arc('gb', on ? [[0, 0, 0], Bv] : null, 's-ink3', 2, '5 3');
  B.arc('gc', on ? [A, Bv] : null, 's-ink2', 1.6, '3 3');
  B.point('gpa', on ? A : null, 'f-ink3', 4); B.point('gpb', on ? Bv : null, 'f-ink3', 4);
};

addAnim('fig-t12m', () => {
  const g = $('t12m-g'), bB = $('t12m-before'), bA = $('t12m-after'), sT = $('t12m-t'), oT = $('t12m-to'), r1 = $('t12m-r1'), r2 = $('t12m-r2');
  const [B1, B2] = twoBalls(g, 98, 284, 144, 78, ['qubit 1', 'qubit 2']);
  const LN = Lines(g, 396, 38, 24, 5);
  const BR = Bars(g, 446, 178, 170, ['00', '01', '10', '11'], BARS4);
  const DEMO = [30, 45, 60, 90, 15];
  let lam = 0, goal = 0, demo = !reduceMotion, ph = 0, stg = 0, di = 0;
  const setGoal = (v, user) => { goal = v; pressed([bB, bA], v > 0 ? 1 : 0); if (user) demo = false; };
  bB.addEventListener('click', () => setGoal(0, true)); bA.addEventListener('click', () => setGoal(Math.PI, true));
  sT.addEventListener('input', () => { demo = false; });
  return {
    step(dt) {
      const sp = dt * Math.PI / 2.4;
      lam = goal > lam ? Math.min(goal, lam + sp) : Math.max(goal, lam - sp * 1.5);
      if (!demo) return;
      ph += dt;
      if (stg === 0 && ph > 2.4) { setGoal(Math.PI); stg = 1; ph = 0; }
      else if (stg === 1 && ph > 6.6) { setGoal(0); stg = 2; ph = 0; }
      else if (stg === 2 && lam <= 0) { di = (di + 1) % DEMO.length; sT.value = String(DEMO[di]); stg = 0; ph = 0; }
    },
    draw() {
      const td = Number(sT.value), t = td * DEG; setText(oT, td + '°');
      const A = cry(t, lam), P = pts4(A), L1 = V.len(P[0]), L2 = V.len(P[1]);
      [B1, B2].forEach((B, i) => { kets01(B); B.arrow(V.len(P[i]) < 1e-4 ? [0, 0, 1e-4] : P[i]).render(); });
      BR.set(A.map(v => v * v));
      LN.set([st4(A), 'qubit 1: ' + vS(P[0]), 'qubit 2: ' + vS(P[1]), 'lengths: ' + tr(L1, 3) + ' and ' + tr(L2, 3), '⟨Z₁Z₂⟩ = ' + tr(zz4(A), 3) + ',  z₁ × z₂ = ' + tr(P[0][2] * P[1][2], 3)]);
      const c2 = Math.cos(2 * t), edge = td === 0 || td === 90;
      if (lam <= 1e-6) {
        setText(r1, 'Before the CNOT: qubit 1 at θ = 2t = ' + 2 * td + '°, qubit 2 at |0⟩. Both arrows have length 1.');
        setText(r2, td === 0 ? 'With t = 0° qubit 1 is |0⟩, so the CNOT will do nothing.' : td === 90 ? 'With t = 90° qubit 1 is |1⟩, so the CNOT will flip qubit 2 to |1⟩.' : 'Each qubit has a state of its own, so two arrows show everything: ⟨Z₁Z₂⟩ = z₁ × z₂.');
      } else if (lam >= Math.PI - 1e-6) {
        setText(r1, 'After the CNOT: both arrows on the Z axis with length |cos ' + 2 * td + '°| = ' + tr(Math.abs(c2), 3) + '.');
        setText(r2, edge ? 'Qubit 1 was |0⟩ or |1⟩, so the pair is still a product state and both arrows keep length 1.' : 'Only 00 and 11 appear, so the two results always agree: ⟨Z₁Z₂⟩ = 1. Neither arrow shows this.' + (td === 45 ? ' Both arrows are at the center.' : ''));
      } else {
        setText(r1, 'The CNOT is acting: qubit 1 has length ' + tr(L1, 3) + ' and qubit 2 has length ' + tr(L2, 3) + '.');
        setText(r2, 'The two lengths are equal at every moment, as rule (9) says.');
      }
    }
  };
});

/* picture for step 8: the same drawing, different readings */
addAnim('fig-t12s8', () => {
  const g = $('t12s8-g'), r1 = $('t12s8-r1'), r2 = $('t12s8-r2');
  const rows = [{ y: 86, name: 'Pair A: CNOT on |+⟩|0⟩', P: [0.5, 0, 0, 0.5] }, { y: 224, name: 'Pair B: two unrelated qubits, each half |0⟩ and half |1⟩', P: [0.25, 0.25, 0.25, 0.25] }];
  const R = rng(12), NAMES = ['00', '01', '10', '11'];
  rows.forEach(r => {
    txt(g, 18, r.y - 66, r.name, 'lb-xs tc-ink', 'start');
    r.B = [62, 168].map(cx => Ball(g, cx, r.y, 44, { labels: 'none', drag: false }));
    r.BR = Bars(g, 300, r.y - 38, 200, NAMES, BARS4, 19);
    r.last = txt(g, 600, r.y - 10, '', 'lb-xl tc-violet');
    r.zz = txt(g, 300, r.y + 48, '', 'lb-m tc-ink', 'start');
    r.n = [0, 0, 0, 0]; r.li = 0;
  });
  let t = 0, N = 0, flash = 0;
  const pick = P => { const u = R(); let s = 0; for (let i = 0; i < 4; i++) { s += P[i]; if (u < s) return i; } return 3; };
  return {
    step(dt) {
      t += dt; flash = Math.max(0, flash - dt);
      if (t >= (N < 12 ? 0.75 : 0.2)) {
        t = 0; N++; flash = 0.35;
        rows.forEach(r => { r.li = pick(r.P); r.n[r.li]++; });
        if (N > 400) { N = 0; rows.forEach(r => { r.n = [0, 0, 0, 0]; }); }
      }
    },
    draw() {
      rows.forEach(r => {
        r.B.forEach(B => B.arrow([0, 0, 1e-4]).render());
        r.BR.set(N ? r.n.map(v => v / N) : null);
        setText(r.last, N ? NAMES[r.li] : ''); op(r.last, 0.45 + 0.55 * flash / 0.35);
        setText(r.zz, N ? 'average of the product of the two results: ' + fx((r.n[0] - r.n[1] - r.n[2] + r.n[3]) / N, 2) : '');
      });
      const a = rows[0].n, b = rows[1].n;
      setText(r1, 'All four arrows are at the center: the two drawings are the same.');
      setText(r2, N ? N + (N === 1 ? ' reading' : ' readings') + '. Pair A: 00 ' + a[0] + ', 01 ' + a[1] + ', 10 ' + a[2] + ', 11 ' + a[3] + '. Pair B: 00 ' + b[0] + ', 01 ' + b[1] + ', 10 ' + b[2] + ', 11 ' + b[3] + '.' : 'No readings yet.');
    }
  };
});

/* worked examples: a player with two spheres */
const ex2 = (figId, pfx, spec) => addAnim(figId, () => {
  const g = $(pfx + '-g'), r1 = $(pfx + '-r1'), r2 = $(pfx + '-r2');
  const st = spec.stages, n = st.length;
  const S = stager(pfx, n, st.map(s => s.d || 4.8), pfx + '-w');
  const BB = twoBalls(g, 92, 262, 138, 72, ['qubit 1', 'qubit 2']);
  const LN = Lines(g, 372, 40, 26, spec.nl || 5);
  const BR = Bars(g, 420, 196, 170, ['00', '01', '10', '11'], BARS4, 19);
  const ends = []; let cur = spec.A0;
  st.forEach(s => { if (s.A) cur = s.A; ends.push(cur); });
  return {
    step(dt) { S.step(dt); },
    draw() {
      const k = S.k, s = st[k], e = S.e(s.md || Math.min(2.4, (s.d || 4.8) * 0.5));
      const A = s.amp ? s.amp(e) : ends[k], P = pts4(A), on = s.show || [0, 0], gr = s.grow || [0, 0];
      BB.forEach((B, i) => {
        kets01(B);
        const v = V.sc(P[i], gr[i] ? e : 1);
        B.arrow(on[i] ? (V.len(v) < 1e-4 ? [0, 0, 1e-4] : v) : null);
        setText(B.nm, s.names ? s.names[i] : 'qubit ' + (i + 1));
      });
      if (spec.extra) spec.extra(k, e, BB);
      BB.forEach(B => B.render());
      BR.set(A.map(v => v * v));
      LN.set(s.lines || []);
      setText(r1, s.r1 || ''); setText(r2, s.r2 || ''); S.label();
    }
  };
});
{
  const L1 = ['(|00⟩ + |01⟩ + |10⟩ + |11⟩) ÷ 2', 'ad = 0.25 = bc: a product', '(0.5|0⟩ + 0.5|1⟩)(|0⟩ + |1⟩)', 'rescaled: |+⟩|+⟩', 'by (5): x₁ = 2(0.25 + 0.25) = 1 ✔'];
  ex2('fig-t12e1', 't12e1', {
    A0: [0.5, 0.5, 0.5, 0.5],
    stages: [
      { d: 4.2, lines: L1.slice(0, 1), r1: 'Four results, each with the number 0.5.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, lines: L1.slice(0, 2), r1: 'ad = 0.25 and bc = 0.25: equal, so it is a product state.', r2: 'By rule (4).' },
      { d: 4.6, lines: L1.slice(0, 3), names: ['0.5|0⟩ + 0.5|1⟩', '|0⟩ + |1⟩'], r1: 'Split into one bracket per qubit.', r2: '(a|0⟩ + c|1⟩)(|0⟩ + (b ÷ a)|1⟩), with b ÷ a = 1.' },
      { d: 4.8, show: [1, 1], grow: [1, 1], lines: L1.slice(0, 4), names: ['|+⟩', '|+⟩'], r1: 'Rescaled, both brackets are |+⟩.', r2: 'Each qubit has a state of its own, so each gets a full arrow at (1, 0, 0).' },
      { d: 4.8, show: [1, 1], lines: L1, names: ['|+⟩', '|+⟩'], r1: 'Rule (5) gives the same points ✔', r2: 'x₁ = 2(ac + bd) = 1 and z₁ = 0, so (1, 0, 0). The same for qubit 2.' }
    ]
  });
  const h = R2, L2 = ['|+⟩|0⟩ = 0.7071|00⟩ + 0.7071|10⟩', 'q1 (1, 0, 0), q2 (0, 0, 1)', 'CNOT: 0.7071|00⟩ + 0.7071|11⟩', 'ad − bc = 0.5: both at (0, 0, 0)', '⟨Z₁Z₂⟩ = 0.5 + 0.5 = 1, z₁ × z₂ = 0'];
  ex2('fig-t12e2', 't12e2', {
    A0: [h, 0, h, 0],
    stages: [
      { d: 4.2, show: [1, 1], lines: L2.slice(0, 1), names: ['|+⟩', '|0⟩'], r1: 'Qubit 1 in |+⟩ and qubit 2 in |0⟩.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.4, show: [1, 1], lines: L2.slice(0, 2), names: ['|+⟩', '|0⟩'], r1: 'Before: the results 00 and 10, 50% each.', r2: 'Qubit 1 at (1, 0, 0) and qubit 2 at (0, 0, 1), both with length 1.' },
      { d: 5.6, md: 3.2, amp: e => cry(45 * DEG, Math.PI * e), A: [h, 0, 0, h], show: [1, 1], lines: L2.slice(0, 3), names: ['', ''], r1: 'The CNOT moves the number of 10 to 11.', r2: 'Both arrows shrink while the gate acts.' },
      { d: 4.6, show: [1, 1], lines: L2.slice(0, 4), names: ['at the center', 'at the center'], r1: 'ad − bc = 0.5: entangled. Both points are the center.', r2: 'Each qubit read on its own is 50/50 along every direction.' },
      { d: 4.8, show: [1, 1], lines: L2, names: ['at the center', 'at the center'], r1: '⟨Z₁Z₂⟩ = 1: the two results always agree.', r2: 'The bars show only 00 and 11. The two arrows, both at the center, do not show it.' }
    ]
  });
  const c = 0.8 * R2, L3 = ['0.6|00⟩ + 0.5657|10⟩ + 0.5657|11⟩', 'ad − bc = 0.3394: entangled', 'q1: (0.6788, 0, −0.28)', 'q2: (0.64, 0, 0.36)', 'both lengths √0.5392 = 0.7343'];
  const q1a = [2 * 0.6 * c / 0.68, 0, (0.36 - 0.32) / 0.68], q1b = [0, 0, -1], q2a = [0, 0, 1], q2b = [1, 0, 0];
  ex2('fig-t12e3', 't12e3', {
    A0: [0.6, 0, c, c],
    extra: (k, e, BB) => { guides(BB[0], k === 2 ? q1a : null, q1b); guides(BB[1], k === 3 ? q2a : null, q2b); },
    stages: [
      { d: 4.2, lines: L3.slice(0, 1), r1: 'The state 0.6|00⟩ + 0.5657|10⟩ + 0.5657|11⟩.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, lines: L3.slice(0, 2), r1: 'ad − bc = 0.3394, not 0: entangled.', r2: 'So neither qubit has a state of its own, and both points are inside.' },
      { d: 5.4, show: [1, 0], grow: [1, 0], lines: L3.slice(0, 3), r1: 'Qubit 1 is at (0.6788, 0, −0.28).', r2: 'Faint arrows: qubit 1 if qubit 2 is read and gives 0 (chance 0.68) or 1 (chance 0.32). The violet arrow is their weighted average.' },
      { d: 5.4, show: [1, 1], grow: [0, 1], lines: L3.slice(0, 4), r1: 'Qubit 2 is at (0.64, 0, 0.36).', r2: 'Faint arrows: qubit 2 is |0⟩ if qubit 1 reads 0 (chance 0.36) and |+⟩ if it reads 1 (chance 0.64).' },
      { d: 4.8, show: [1, 1], lines: L3, names: ['length 0.7343', 'length 0.7343'], r1: 'Different directions, the same length 0.7343.', r2: 'By rule (9): √(1 − 4 × 0.3394²) = 0.7343 ✔' }
    ]
  });
}

}
/* ---------- t13.js ---------- */
{
/* Topic: how a real qubit moves on the sphere */
const OMEGA = 12.5;   // Rabi frequency, MHz (full turns per microsecond)
// state after a pulse of t ns with detuning d MHz, starting at |0>: axis, angle turned, point, P(1)
const drive = (t, d) => {
  const n = V.unit([OMEGA, 0, -d]), fr = Math.hypot(OMEGA, d), chi = TAU * fr * t * 1e-3, v = V.rot([0, 0, 1], n, chi);
  return { n, chi, v, p1: (1 - v[2]) / 2, pmax: OMEGA * OMEGA / (OMEGA * OMEGA + d * d), fr };
};

addAnim('fig-t13m', () => {
  const g = $('t13m-g'), bF = $('t13m-free'), bP = $('t13m-pulse'), sD = $('t13m-d'), oD = $('t13m-do'), r1 = $('t13m-r1'), r2 = $('t13m-r2');
  const B = Ball(g, 160, 152, 104);
  const LN = Lines(g, 350, 36, 22, 3);
  const TMAX = 120, gx0 = 384, gx1 = 652, gy0 = 222, gy1 = 124;
  const GX = t => gx0 + (gx1 - gx0) * t / TMAX, GY = p => gy0 - (gy0 - gy1) * p;
  const gG = mk('g', {}, g);
  axes(gG, { x0: gx0, y0: gy0, x1: gx1, y1: gy1 - 10, X: GX, Y: GY, xt: [[0, '0'], [40, '40'], [80, '80'], [120, '120 ns']], yt: [[0, '0'], [0.5, '0.5'], [1, '1']], yl: 'P(1)', ylx: gx0 - 30, yly: gy1 - 18 });
  const maxL = lineEl(gG, 's-ink2', 1.2, { 'stroke-dasharray': '4 4' }), curve = pathEl(gG, 's-violet', 2), dot = circ(gG, 'f-violet', 0, 0, 5);
  let mode = 'free', tf = 0, tp = 0, demo = !reduceMotion, dd = 0, di = 0;
  const DEMO = [['free', 0, 8], ['pulse', 0, 11], ['pulse', 12.5, 11], ['pulse', 25, 11]];
  const setMode = (m, user) => { mode = m; pressed([bF, bP], m === 'free' ? 0 : 1); tp = 0; if (user) demo = false; };
  bF.addEventListener('click', () => setMode('free', true)); bP.addEventListener('click', () => setMode('pulse', true));
  sD.addEventListener('input', () => { demo = false; if (mode !== 'pulse') setMode('pulse'); tp = 0; });
  let lastD = -1;
  return {
    step(dt) {
      tf += dt; tp += dt * 12; if (tp > TMAX + 14) tp = 0;
      if (!demo) return;
      dd += dt;
      if (dd > DEMO[di][2]) { dd = 0; di = (di + 1) % DEMO.length; sD.value = String(DEMO[di][1]); setMode(DEMO[di][0]); }
    },
    draw() {
      const d = Number(sD.value); setText(oD, tr(d, 1) + ' MHz');
      show(gG, mode === 'pulse');
      if (mode === 'free') {
        const tns = Math.round(((tf * 0.06) % 0.4) * 1000) / 1000, ph = -TAU * 5 * tns, phD = -((1800 * tns) % 360);
        B.axis(null).ring('c', [0, 0, 1], 0.5).arrow(V.sph(60 * DEG, ph)).render();
        LN.set(['f = 5 GHz: one turn every 0.2 ns', 't = ' + fx(tns, 3) + ' ns,  φ = ' + tr(Math.round(phD), 0) + '°', 'z = 0.5 always, so P(0) = 0.75']);
        setText(r1, 'Left alone, seen from the lab: the arrow turns about Z once every 0.2 ns.');
        setText(r2, 't = ' + fx(tns, 3) + ' ns: φ = ' + tr(Math.round(phD), 0) + '°. The height stays at z = 0.5, so P(0) stays 0.75.');
        return;
      }
      const t = Math.min(Math.round(tp * 10) / 10, TMAX), S = drive(t, d), del = Math.atan2(d, OMEGA) / DEG;
      if (d !== lastD) {
        lastD = d; const pts = []; for (let i = 0; i <= 240; i++) { const tt = TMAX * i / 240; pts.push([GX(tt), GY(drive(tt, d).p1)]); }
        setAttr(curve, 'd', pathOf(pts)); line(maxL, gx0, GY(S.pmax), gx1, GY(S.pmax));
      }
      pos(dot, GX(t), GY(S.p1));
      B.axis(S.n, d ? 'n' : '').ring('c', S.n, S.n[2]).arrow(S.v).render();
      LN.set(['Ω ÷ 2π = 12.5 MHz,  Δ ÷ 2π = ' + tr(d, 1) + ' MHz', 't = ' + fx(t, 1) + ' ns:  P(1) = ' + fx(S.p1, 3), 'largest P(1) = ' + tr(S.pmax, 3) + (d ? ',  tilt ' + tr(del, 1) + '°' : '')]);
      setText(r1, d ? 'A pulse ' + tr(d, 1) + ' MHz off the frequency: the axis tilts ' + tr(del, 1) + '° below the equator.' : 'A pulse on the qubit frequency, seen in the turning frame: the arrow turns about X.');
      setText(r2, 't = ' + fx(t, 1) + ' ns: P(1) = ' + fx(S.p1, 3) + '. The largest P(1) this pulse can give is ' + tr(S.pmax, 3) + '.');
    }
  };
});

/* picture for step 4: the lab and the turning frame */
addAnim('fig-t13s4', () => {
  const g = $('t13s4-g'), r1 = $('t13s4-r1'), r2 = $('t13s4-r2');
  const BL = Ball(g, 134, 124, 88), BF = Ball(g, 374, 124, 88);
  txt(g, 134, 254, 'seen from the lab', 'lb-xs tc-ink3'); txt(g, 374, 254, 'seen from the turning frame', 'lb-xs tc-ink3');
  const LN = Lines(g, 516, 92, 30, 3);
  let t = 0;
  return {
    step(dt) { t += dt; },
    draw() {
      const tns = Math.round(((t * 0.06) % 0.4) * 1000) / 1000, ph = -TAU * 5 * tns, phD = -((1800 * tns) % 360);
      BL.ring('c', [0, 0, 1], 0.5).arrow(V.sph(60 * DEG, ph)).render();
      BF.arrow(V.sph(60 * DEG, 0)).render();
      LN.set(['t = ' + fx(tns, 3) + ' ns', 'lab: φ = ' + tr(Math.round(phD), 0) + '°', 'frame: φ = 0°']);
      setText(r1, 'The same qubit seen two ways, at t = ' + fx(tns, 3) + ' ns.');
      setText(r2, 'In the lab φ has dropped to ' + tr(Math.round(phD), 0) + '°. In the turning frame φ + 2πft stays at 0°.');
    }
  };
});

/* picture for step 6: the axis tilts off the frequency */
addAnim('fig-t13s6', () => {
  const g = $('t13s6-g'), r1 = $('t13s6-r1'), r2 = $('t13s6-r2');
  const B = Ball(g, 168, 140, 104);
  const LN = Lines(g, 346, 60, 28, 4);
  const BR = Bars(g, 456, 188, 160, ['P(1) now', 'largest P(1)'], ['f-heat', 'f-gold-soft']);
  const RAT = [0, 0.5, 1, 2];
  let t = 0, i = 0;
  return {
    step(dt) { t += dt; if (t > 6.6) { t = 0; i = (i + 1) % RAT.length; } },
    draw() {
      const q = RAT[i], n = V.unit([1, 0, -q]), v = V.rot([0, 0, 1], n, TAU * Math.min(1, t / 5.2));
      const pmax = 1 / (1 + q * q), p1 = (1 - v[2]) / 2, del = Math.atan(q) / DEG;
      B.axis(n, q ? 'n' : '').ring('c', n, n[2]).arrow(v).render();
      BR.set([p1, pmax]);
      LN.set(['Δ ÷ Ω = ' + q, 'tan δ = ' + q + ':  δ = ' + tr(del, 1) + '°', 'largest P(1) = 1 ÷ (1 + ' + tr(q * q, 2) + ') = ' + tr(pmax, 3), 'now: P(1) = ' + fx(p1, 3)]);
      setText(r1, q ? 'Off the frequency by Δ = ' + q + ' × Ω: the axis tilts ' + tr(del, 1) + '° below the equator.' : 'On the qubit frequency: the axis is X and the arrow reaches |1⟩.');
      setText(r2, 'Largest P(1) = ' + tr(pmax, 3) + '. The gold circle is the path of the arrow about the axis.');
    }
  };
});

/* worked examples */
{
  const Z = [0, 0, 1], EQ = { n: Z, c: 0 }, b5 = [0.5, 0.5];
  const L1 = ['f = 5 GHz, start at |+⟩', 'T = 1 ÷ f = 0.2 ns', '0.05 ns: φ = −90°, |−i⟩', '0.1 ns: φ = −180°, |−⟩', '0.2 ns: φ = −360°, |+⟩'];
  const bars = { x: 440, y: 214, w: 170, labels: ['reads 0', 'reads 1'], cls: ['f-ice', 'f-heat'] };
  exPlayer('fig-t13e1', 't13e1', 't13e1-w', {
    ball: { cx: 165, cy: 152, R: 106 }, lines: { x: 330, y: 56, dy: 30, n: 5 }, bars,
    v0: [1, 0, 0],
    stages: [
      { d: 4.2, v: [1, 0, 0], ring: EQ, lines: L1.slice(0, 1), bars: b5, r1: 'The arrow at |+⟩, on the equator.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.4, ring: EQ, lines: L1.slice(0, 2), bars: b5, r1: 'One turn about Z takes 0.2 ns.', r2: 'T = 1 ÷ f = 1 ÷ (5 × 10⁹) s.' },
      { d: 4.8, rot: { n: Z, a: -90 * DEG }, ring: EQ, lines: L1.slice(0, 3), bars: b5, r1: 'After 0.05 ns: φ = −90°, at |−i⟩.', r2: 'A quarter turn, with φ dropping.' },
      { d: 4.8, rot: { n: Z, a: -90 * DEG }, ring: EQ, lines: L1.slice(0, 4), bars: b5, r1: 'After 0.1 ns: φ = −180°, at |−⟩.', r2: 'Half a turn.' },
      { d: 5.4, rot: { n: Z, a: -180 * DEG }, ring: EQ, lines: L1, bars: b5, r1: 'After 0.2 ns: back at |+⟩.', r2: 'P(0) stays 0.5 throughout, because the height never changes.' }
    ]
  });
  const X = [1, 0, 0], s1 = Math.pow(Math.sin(22.5 * DEG), 2);
  const L2 = ['Ω ÷ 2π = 12.5 MHz: 4.5° per ns', '10 ns: 45° about X', 'P(1) = sin² 22.5° = 0.1464', '20 ns: 90°, P(1) = 0.5, |−i⟩', '40 ns: 180°, P(1) = 1, |1⟩'];
  exPlayer('fig-t13e2', 't13e2', 't13e2-w', {
    ball: { cx: 165, cy: 152, R: 106 }, lines: { x: 330, y: 56, dy: 30, n: 5 }, bars,
    v0: Z,
    stages: [
      { d: 4.2, v: Z, lines: L2.slice(0, 1), bars: [1, 0], r1: 'The arrow at |0⟩, seen in the turning frame.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.8, rot: { n: X, a: 45 * DEG }, lines: L2.slice(0, 2), bars: [1 - s1, s1], r1: 'After 10 ns the arrow has turned 45° about X.', r2: '360° × 12.5 × 10⁶ × 10 × 10⁻⁹ = 45°.' },
      { d: 4.4, axis: X, lines: L2.slice(0, 3), bars: [1 - s1, s1], r1: 'P(1) = sin² 22.5° = 0.1464.', r2: 'By rule (5): the squared sine of half the angle turned.' },
      { d: 4.8, rot: { n: X, a: 45 * DEG }, lines: L2.slice(0, 4), bars: b5, r1: 'After 20 ns: 90°, so P(1) = 0.5.', r2: 'The arrow is at (0, −1, 0), which is |−i⟩.' },
      { d: 5.4, rot: { n: X, a: 90 * DEG }, lines: L2, bars: [0, 1], r1: 'After 40 ns: 180°, so P(1) = 1.', r2: 'The arrow is at |1⟩: a 40 ns pulse is the X gate.' }
    ]
  });
  const n3 = V.unit([1, 0, -1]), RG = { n: n3, c: -R2 };
  const L3 = ['Ω ÷ 2π = Δ ÷ 2π = 12.5 MHz', 'n = (0.7071, 0, −0.7071), δ = 45°', 'largest P(1) = 0.5', 'rate 17.68 MHz: 180° in 28.28 ns', 'P(1) = 0.5 × sin² 90° = 0.5 ✔'];
  exPlayer('fig-t13e3', 't13e3', 't13e3-w', {
    ball: { cx: 165, cy: 152, R: 106 }, lines: { x: 330, y: 56, dy: 30, n: 5 }, bars,
    v0: Z,
    stages: [
      { d: 4.2, v: Z, lines: L3.slice(0, 1), bars: [1, 0], r1: 'The arrow at |0⟩, seen in the frame turning at the pulse\'s frequency.', r2: 'Follow the working below, one line at a time.' },
      { d: 4.6, axis: n3, axisLabel: 'n', lines: L3.slice(0, 2), bars: [1, 0], r1: 'The axis is n = (0.7071, 0, −0.7071), 45° below the equator.', r2: 'tan δ = Δ ÷ Ω = 1.' },
      { d: 4.8, axis: n3, axisLabel: 'n', ring: RG, lines: L3.slice(0, 3), bars: [1, 0], r1: 'P(1) can reach at most 0.5.', r2: 'The gold circle is the path the arrow will follow about n. Its lowest point is on the equator.' },
      { d: 5.6, md: 3.4, rot: { n: n3, a: Math.PI }, axisLabel: 'n', ring: RG, lines: L3.slice(0, 4), bars: b5, r1: 'Half a turn about n takes 28.28 ns, and the arrow reaches |−⟩.', r2: 'The rate is √(12.5² + 12.5²) = 17.68 MHz in turns per second.' },
      { d: 4.8, axis: n3, axisLabel: 'n', ring: RG, lines: L3, bars: b5, r1: 'P(1) = 0.5 × sin² 90° = 0.5 ✔', r2: 'On the frequency, a pulse of the same strength reaches P(1) = 1 after 40 ns.' }
    ]
  });
}

}

  Object.assign(Drawings.films, {
    "fig-t1m": {"steps": [[2, 2], [7, 46], [84, 117], [164, 197], [244, 277], [324, 381]], "acts": [{"turn": "t1m-db", "at": 3, "to": 50, "goal": 180.0}, {"turn": "t1m-ga", "at": 81, "to": 120, "goal": 90.0}, {"turn": "t1m-a", "at": 161, "to": 200, "goal": 80.0}, {"turn": "t1m-a", "at": 241, "to": 280, "goal": 100.0}, {"turn": "t1m-a", "at": 321, "to": 384, "goal": 30.0}], "careful": 1},
    "fig-t2m": {"steps": [[0, 0], [79, 109], [156, 186], [232, 262], [308, 339], [384, 415], [461, 491]], "careful": 1},
    "fig-t3m": {"steps": [[103, 103], [104, 156], [216, 269], [344, 355]]},
    "fig-t4m": {"steps": [[2, 2], [6, 34], [82, 136], [184, 212]], "acts": [{"press": "t4m-rm", "at": 7}, {"press": "t4m-rm", "at": 83}, {"turn": "t4m-ga", "at": 93, "to": 140, "goal": 30.0}, {"turn": "t4m-a", "at": 93, "to": 140, "goal": 80.0}, {"press": "t4m-rm", "at": 185}]},
    "fig-t5m": {"steps": [[0, 0], [74, 107], [146, 180], [218, 252], [291, 324], [362, 397], [435, 469]], "careful": 1},
    "fig-t6m": {"steps": [[2, 2], [4, 53], [83, 122], [163, 214], [243, 278], [323, 362]], "acts": [{"turn": "t6m-ph", "at": 3, "to": 54, "goal": 150.0}, {"turn": "t6m-th", "at": 81, "to": 124, "goal": 0.0}, {"turn": "t6m-th", "at": 161, "to": 216, "goal": 90.0}, {"turn": "t6m-th", "at": 241, "to": 280, "goal": 120.0}, {"turn": "t6m-th", "at": 321, "to": 364, "goal": 180.0}]},
    "fig-t7m": {"steps": [[0, 0], [5, 16], [17, 61], [62, 178], [178, 399, 2], [400, 500, 2]], "acts": [{"press": "t7m-next", "at": 405}]},
    "fig-t8m": {"steps": [[2, 2], [2, 100], [100, 200], [200, 300], [300, 420]], "acts": [{"press": "t8m-x", "at": 103}, {"press": "t8m-y", "at": 203}, {"press": "t8m-s", "at": 303}]},
    "fig-t9m": {"steps": [[0, 0], [52, 85], [104, 137], [157, 190], [209, 242], [261, 294], [314, 347], [366, 399]]},
    "fig-t10m": {"steps": [[0, 0], [30, 50], [60, 211, 2], [218, 220], [250, 431, 2], [438, 440], [470, 651, 2]], "careful": 1},
    "fig-t11m": {"steps": [[2, 2], [6, 43], [84, 113], [162, 218], [241, 243], [342, 480]], "acts": [{"turn": "t11m-p", "at": 0, "to": 2, "goal": 50.0}, {"turn": "t11m-p", "at": 3, "to": 46, "goal": 80.0}, {"turn": "t11m-p", "at": 81, "to": 116, "goal": 100.0}, {"press": "t11m-pair", "at": 163}, {"turn": "t11m-p", "at": 173, "to": 220, "goal": 50.0}, {"press": "t11m-pair", "at": 243}, {"press": "t11m-noise", "at": 343}]},
    "fig-t12m": {"steps": [[0, 0], [48, 97], [180, 213], [261, 309], [393, 426], [473, 522], [606, 638], [686, 735]]},
    "fig-t13m": {"steps": [[0, 0], [0, 66], [160, 361, 2], [380, 581, 2], [600, 801, 2]]},
    "fig-hx": {"steps": [[0, 0], [69, 99], [138, 168], [206, 236], [274, 304], [343, 373], [411, 441], [480, 509]], "careful": 1},
    "fig-t1s4": {"steps": [[87, 87], [88, 89], [180, 181], [272, 313], [369, 410], [469, 510]]},
    "fig-t1e1": {"steps": [[87, 87], [88, 89], [180, 181], [272, 273]]},
    "fig-t1e2": {"steps": [[87, 87], [88, 89], [180, 181], [276, 277], [369, 487]]},
    "fig-t1e3": {"steps": [[87, 87], [88, 89], [184, 185], [280, 281], [368, 370]]},
    "fig-t2s9": {"steps": [[0, 0], [0, 70], [70, 140], [140, 210], [210, 278]], "careful": 1},
    "fig-t2e1": {"steps": [[87, 87], [88, 89], [184, 185], [280, 281]]},
    "fig-t2e2": {"steps": [[87, 87], [88, 89], [176, 177], [272, 273], [368, 370]]},
    "fig-t2e3": {"steps": [[87, 87], [88, 89], [184, 185], [280, 281], [372, 374]]},
    "fig-t2e4": {"steps": [[87, 87], [88, 89], [176, 177], [272, 273]]},
    "fig-t3s5": {"steps": [[91, 91], [92, 93], [192, 193], [292, 413]]},
    "fig-t3e1": {"steps": [[87, 87], [88, 134], [180, 227], [272, 319], [364, 366]]},
    "fig-t3e2": {"steps": [[87, 87], [88, 89], [180, 229], [280, 329], [380, 382]]},
    "fig-t3e3": {"steps": [[87, 87], [88, 136], [184, 232], [280, 329], [377, 425]], "careful": 1},
    "fig-t4s5": {"steps": [[91, 91], [92, 93], [184, 185], [284, 405]]},
    "fig-t4e1": {"steps": [[87, 87], [88, 89], [176, 177], [272, 273], [364, 366]]},
    "fig-t4e2": {"steps": [[87, 87], [88, 89], [176, 225], [276, 277], [368, 370]]},
    "fig-t4e3": {"steps": [[83, 83], [84, 130], [176, 225], [276, 277], [376, 378]]},
    "fig-t5s8": {"steps": [[99, 99], [100, 165], [212, 277]]},
    "fig-t5e1": {"steps": [[83, 83], [84, 133], [184, 233], [284, 285], [384, 386]]},
    "fig-t5e2": {"steps": [[83, 83], [84, 133], [184, 185], [284, 285], [384, 386]]},
    "fig-t5e3": {"steps": [[83, 83], [84, 133], [184, 233], [284, 285], [384, 386]]},
    "fig-t6s6": {"steps": [[91, 91], [92, 140], [200, 249], [308, 309]]},
    "fig-t6e1": {"steps": [[95, 95], [96, 97], [192, 193], [288, 289]]},
    "fig-t6e2": {"steps": [[95, 95], [96, 97], [192, 193], [288, 289]]},
    "fig-t6e3": {"steps": [[87, 87], [88, 89], [188, 189], [288, 289], [388, 390]]},
    "fig-t7s2": {"steps": [[87, 87], [88, 137], [196, 197], [288, 337]]},
    "fig-t7e1": {"steps": [[83, 83], [84, 85], [176, 177], [268, 269], [356, 358]]},
    "fig-t7e2": {"steps": [[91, 91], [92, 93], [184, 185], [276, 277], [368, 370]]},
    "fig-t7e3": {"steps": [[87, 87], [88, 89], [180, 181], [272, 273]]},
    "fig-t8s4": {"steps": [[0, 0], [0, 60], [60, 120], [120, 180], [180, 239]]},
    "fig-t8s9": {"steps": [[0, 0], [0, 45], [45, 90], [90, 135]]},
    "fig-t8e1": {"steps": [[87, 87], [88, 89], [180, 181], [272, 321], [373, 422]]},
    "fig-t8e2": {"steps": [[87, 87], [88, 89], [180, 181], [272, 321], [372, 374]]},
    "fig-t8e3": {"steps": [[87, 87], [88, 89], [180, 181], [272, 321]]},
    "fig-t8e4": {"steps": [[87, 87], [88, 136], [188, 189], [288, 289]]},
    "fig-t9s5": {"steps": [[75, 75], [76, 149], [180, 181]]},
    "fig-t9s7": {"steps": [[75, 75], [76, 149], [180, 181]]},
    "fig-t9e1": {"steps": [[83, 83], [84, 85], [172, 173], [260, 309], [360, 362]]},
    "fig-t9e2": {"steps": [[79, 79], [80, 129], [180, 229], [280, 329], [380, 382]]},
    "fig-t9e3": {"steps": [[79, 79], [80, 81], [172, 173], [264, 313], [364, 366]]},
    "fig-t9e4": {"steps": [[79, 79], [80, 81], [172, 173], [264, 313]]},
    "fig-t10s2": {"steps": [[91, 91], [92, 152], [200, 201], [296, 297]]},
    "fig-t10e1": {"steps": [[83, 83], [84, 85], [176, 187], [272, 273]]},
    "fig-t10e2": {"steps": [[83, 83], [84, 85], [176, 177], [268, 269]]},
    "fig-t10e3": {"steps": [[83, 83], [84, 85], [176, 187], [268, 269], [360, 362]]},
    "fig-t11s2": {"steps": [[0, 0], [0, 45], [45, 134], [135, 180]]},
    "fig-t11s8": {"steps": [[0, 0], [0, 53], [53, 107], [107, 200]]},
    "fig-t11e1": {"steps": [[83, 83], [84, 85], [176, 177], [268, 269]]},
    "fig-t11e2": {"steps": [[83, 83], [84, 133], [180, 181], [268, 269], [360, 362]]},
    "fig-t11e3": {"steps": [[83, 83], [84, 131], [184, 185], [276, 277], [364, 366]]},
    "fig-t12s8": {"steps": [[0, 0], [14, 22], [29, 157], [164, 400, 2], [400, 800, 3]]},
    "fig-t12e1": {"steps": [[83, 83], [84, 85], [176, 177], [268, 317], [364, 366]]},
    "fig-t12e2": {"steps": [[83, 83], [84, 85], [172, 236], [284, 285], [376, 378]]},
    "fig-t12e3": {"steps": [[83, 83], [84, 85], [176, 224], [284, 332], [392, 394]]},
    "fig-t13s4": {"steps": [[0, 0], [0, 17], [17, 33], [33, 50], [50, 66]]},
    "fig-t13s6": {"steps": [[0, 0], [0, 104], [132, 237], [264, 369], [396, 501]]},
    "fig-t13e1": {"steps": [[83, 83], [84, 85], [172, 221], [268, 317], [365, 414]]},
    "fig-t13e2": {"steps": [[83, 83], [84, 133], [180, 181], [268, 317], [365, 414]]},
    "fig-t13e3": {"steps": [[83, 83], [84, 85], [176, 177], [272, 341], [384, 386]]}
  });
})();
