// Small tools that the drawings of all the lessons on superconducting qubits share: lines, arrows, axes, numbers in words.

var Kit = (() => {
  'use strict';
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
  const mul = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gaussR = R => { let a = 0, b = 0; while (a === 0) a = R(); while (b === 0) b = R(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
  const pressed = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k ? 'true' : 'false'));
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const pos = (el, x, y) => { el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1)); };
  const op = (el, v) => el.setAttribute('opacity', clamp(v, 0, 1).toFixed(3));
  const line = (el, x1, y1, x2, y2) => { el.setAttribute('x1', x1.toFixed(1)); el.setAttribute('y1', y1.toFixed(1)); el.setAttribute('x2', x2.toFixed(1)); el.setAttribute('y2', y2.toFixed(1)); };
  const setText = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
  const setAttr = (el, k, v) => { const s = String(v); if (el.getAttribute(k) !== s) el.setAttribute(k, s); };
  const show = (el, on) => setAttr(el, 'visibility', on ? 'inherit' : 'hidden');
  const pathOf = pts => pts.length ? 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') : 'M0 0';


  /* shared helpers */
  const TAU = 2 * Math.PI;
  const minus = s => String(s).replace(/^-/, '−');
  const fx = (v, d) => minus(v.toFixed(d));
  const sig = (v, n) => Number(v.toPrecision(n));
  const clear = g => { while (g.firstChild) g.removeChild(g.firstChild); };
  const txt = (g, x, y, s, cls, anchor) => { const e = mk('text', { class: cls || 'lb-xs', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g); e.textContent = s; return e; };
  const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const supS = n => String(n).split('').map(c => c === '-' ? '⁻' : (c >= '0' && c <= '9') ? SUPD[+c] : c).join('');
  // scientific notation with d decimals, e.g. sciN(6.626e-34, 3) -> '6.626 × 10⁻³⁴'
  const sciN = (x, d) => {
    if (x === 0) return '0';
    let e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (Math.abs(+m.toFixed(d)) >= 10) { m /= 10; e += 1; }
    return minus(m.toFixed(d)) + ' × 10' + supS(e);
  };
  // readable number: plain for 0.001..99999, otherwise scientific
  const num = (x, n) => {
    const a = Math.abs(x);
    if (a === 0) return '0';
    if (a >= 1e5 || a < 1e-3) return sciN(x, Math.max(0, n - 1));
    const s = sig(x, n);
    return a >= 1000 ? fmt(s) : minus(String(s));
  };
  const lineEl = (g, cls, w, extra) => mk('line', Object.assign({ class: cls, 'stroke-width': w || 1 }, extra || {}), g);
  const pathEl = (g, cls, w, extra) => mk('path', Object.assign({ class: cls, fill: 'none', 'stroke-width': w || 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, extra || {}), g);
  const rectEl = (g, cls, x, y, w, h, extra) => mk('rect', Object.assign({ class: cls, x, y, width: w, height: h }, extra || {}), g);
  const circ = (g, cls, cx, cy, r, extra) => mk('circle', Object.assign({ class: cls, cx, cy, r }, extra || {}), g);
  // a filled arrow head with its tip at (x, y), pointing along angle ang (radians, 0 = right, screen y down)
  const headPath = (x, y, ang, s) => { const a = ang + Math.PI, w = 0.45; return `M${x.toFixed(1)} ${y.toFixed(1)} L${(x + s * Math.cos(a - w)).toFixed(1)} ${(y + s * Math.sin(a - w)).toFixed(1)} L${(x + s * Math.cos(a + w)).toFixed(1)} ${(y + s * Math.sin(a + w)).toFixed(1)} Z`; };
  // an arrow object you can move: arrowEl(g, 'ink2').set(x1, y1, x2, y2); colour name picks s-NAME and f-NAME classes
  const arrowEl = (g, col, w, s) => {
    const gr = mk('g', {}, g);
    const ln = mk('line', { class: 's-' + col, 'stroke-width': w || 2, 'stroke-linecap': 'round' }, gr);
    const hd = mk('path', { class: 'f-' + col }, gr);
    return { g: gr, set(x1, y1, x2, y2) { const ang = Math.atan2(y2 - y1, x2 - x1), sz = s || 9; line(ln, x1, y1, x2 - Math.cos(ang) * sz * 0.6, y2 - Math.sin(ang) * sz * 0.6); hd.setAttribute('d', headPath(x2, y2, ang, sz)); return this; } };
  };
  // a horizontal measuring bracket from x1 to x2 at height y, with a label above it (or below when below = true)
  const bracket = (g, cls, tcls) => {
    const gr = mk('g', {}, g);
    const p = mk('path', { class: cls || 's-ink2', fill: 'none', 'stroke-width': 1.4 }, gr);
    const t = txt(gr, 0, 0, '', tcls || 'lb-xs');
    return { g: gr, t, set(x1, x2, y, s, below) { const d = below ? -6 : 6; p.setAttribute('d', `M${x1.toFixed(1)} ${(y + d).toFixed(1)} V${y.toFixed(1)} H${x2.toFixed(1)} V${(y + d).toFixed(1)}`); t.setAttribute('x', ((x1 + x2) / 2).toFixed(1)); t.setAttribute('y', (y + (below ? 13 : -11)).toFixed(1)); setText(t, s); return this; } };
  };
  const axes = (g, o) => {
    mk('line', { class: 's-ink3', x1: o.x0, y1: o.y0, x2: o.x1, y2: o.y0, 'stroke-width': 1 }, g);
    mk('line', { class: 's-ink3', x1: o.x0, y1: o.y0, x2: o.x0, y2: o.y1, 'stroke-width': 1 }, g);
    (o.xt || []).forEach(([v, l]) => { const x = o.X(v); mk('line', { class: 's-ink3', x1: x, y1: o.y0, x2: x, y2: o.y0 + 4, 'stroke-width': 1 }, g); txt(g, x, o.y0 + 13, l, 'lb-m'); });
    (o.yt || []).forEach(([v, l]) => { const y = o.Y(v); mk('line', { class: 's-ink3', x1: o.x0 - 4, y1: y, x2: o.x0, y2: y, 'stroke-width': 1 }, g); txt(g, o.x0 - 7, y, l, 'lb-m', 'end'); });
    if (o.xl) txt(g, o.xlx != null ? o.xlx : (o.x0 + o.x1) / 2, o.xly != null ? o.xly : o.y0 + 30, o.xl, 'lb-xs');
    if (o.yl) txt(g, o.ylx != null ? o.ylx : o.x0, o.yly != null ? o.yly : o.y1 - 12, o.yl, 'lb-xs', 'start');
  };
  // polyline clipped to the band ymin..ymax (screen y), broken where it leaves
  const pathClip = (pts, ymin, ymax) => {
    let d = '', pen = false;
    const inside = y => y >= ymin && y <= ymax;
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i];
      if (i > 0) {
        const [px, py] = pts[i - 1];
        const pin = inside(py), cin = inside(y);
        if (pin !== cin) {
          const yb = cin ? (py < ymin ? ymin : ymax) : (y < ymin ? ymin : ymax);
          const f = (yb - py) / (y - py), ix = px + f * (x - px);
          d += (pen ? ' L' : ' M') + ix.toFixed(1) + ' ' + yb.toFixed(1);
          pen = pin;
          if (!cin) { pen = false; continue; }
        }
      }
      if (inside(y)) { d += (pen ? ' L' : ' M') + x.toFixed(1) + ' ' + y.toFixed(1); pen = true; }
    }
    return d.trim() || 'M0 0';
  };
  const areaPath = (pts, yBase) => pts.length ? pathOf(pts) + ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + yBase.toFixed(1) + ' L' + pts[0][0].toFixed(1) + ' ' + yBase.toFixed(1) + ' Z' : 'M0 0';
  // a standing wave between x0 and x1 with h humps (h can be fractional), amplitude A, centre line y, time factor c (cos of phase)
  const humpPath = (x0, x1, y, A, h, c, n) => { const pts = []; const N = n || 160; for (let i = 0; i <= N; i++) { const u = i / N; pts.push([x0 + (x1 - x0) * u, y - A * Math.sin(Math.PI * h * u) * c]); } return pathOf(pts); };

  /* physics */
  const H = 6.62607015e-34, KB = 1.380649e-23, CL = 299792458, EV = 1.602176634e-19;
  const share = x => x < 1e-9 ? 1 : x / Math.expm1(x); // average energy / kT for step x kT
  const fmtK = T => fmt(T) + ' K';
  let patN = 0;
  const hatch = (svg, cls) => { // diagonal hatching for metal or solid walls; returns a fill url
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const id = 'hat' + (patN++);
    const p = mk('pattern', { id, width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    mk('rect', { class: 'f-metal', x: 0, y: 0, width: 7, height: 7 }, p);
    mk('line', { class: cls || 's-ink3', x1: 0, y1: 0, x2: 0, y2: 7, 'stroke-width': 2 }, p);
    return 'url(#' + id + ')';
  };

  return { $, EV, H, KB, NS, TAU, areaPath, arrowEl, axes, bracket, circ, clamp, clear, fmt, fx, gaussR, hatch, humpPath, lerp, line, lineEl, minus, mk, mul, num, op, pathClip, pathEl, pathOf, pos, pressed, rectEl, sciN, setAttr, setText, share, show, sig, sm, supS, txt };
})();
