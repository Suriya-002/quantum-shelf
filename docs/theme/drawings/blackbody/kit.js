// Small tools that the drawings of all the lessons on blackbody radiation share: lines, arrows, axes, numbers in words.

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
  const niceStep = span => { const raw = span / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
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
  const pctS = v => { const x = 100 * v; if (!(x > 0)) return '0%'; if (x < 0.001) return sciN(x, 1) + '%'; return (x >= 10 ? x.toFixed(0) : x >= 1 ? x.toFixed(1) : x >= 0.1 ? x.toFixed(2) : x.toFixed(3)) + '%'; };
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
  const SIGMA = 2 * Math.pow(Math.PI, 5) * Math.pow(KB, 4) / (15 * Math.pow(H, 3) * CL * CL);
  const AREAD = 4 * SIGMA / CL;
  const X3 = 2.8214393721220787, X5 = 4.965114231744277;
  const WIEN_B = H * CL / (KB * X5), WIEN_F = X3 * KB / H;
  const planckF = (f, T) => 8 * Math.PI * H * f * f * f / (CL * CL * CL) / Math.expm1(H * f / (KB * T));
  const rjF = (f, T) => 8 * Math.PI * f * f * KB * T / (CL * CL * CL);
  const wienF = (f, T) => 8 * Math.PI * H * f * f * f / (CL * CL * CL) * Math.exp(-H * f / (KB * T));
  const planckL = (l, T) => 8 * Math.PI * H * CL / Math.pow(l, 5) / Math.expm1(H * CL / (l * KB * T));
  const exitL = (l, T) => 2 * Math.PI * H * CL * CL / Math.pow(l, 5) / Math.expm1(H * CL / (l * KB * T));
  const share = x => x < 1e-9 ? 1 : x / Math.expm1(x); // average energy / kT for step x kT
  const fmtK = T => fmt(T) + ' K';
  // color of a blackbody, from piecewise-Gaussian fits to the CIE 1931 color-matching functions
  const g1 = (l, mu, s1, s2) => { const t = (l - mu) * (l < mu ? s1 : s2); return Math.exp(-0.5 * t * t); };
  const cieX = l => 0.362 * g1(l, 442.0, 0.0624, 0.0374) + 1.056 * g1(l, 599.8, 0.0264, 0.0323) - 0.065 * g1(l, 501.1, 0.0490, 0.0382);
  const cieY = l => 0.821 * g1(l, 568.8, 0.0213, 0.0247) + 0.286 * g1(l, 530.9, 0.0613, 0.0322);
  const cieZ = l => 1.217 * g1(l, 437.0, 0.0845, 0.0278) + 0.681 * g1(l, 459.0, 0.0385, 0.0725);
  const gam = v => v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  const bbXYZ = T => { let X = 0, Y = 0, Z = 0; for (let l = 380; l <= 780; l += 5) { const p = planckL(l * 1e-9, T); X += p * cieX(l); Y += p * cieY(l); Z += p * cieZ(l); } return [X, Y, Z]; };
  const Y_DRAPER = bbXYZ(798)[1];
  // bbColor(T).rgb is the hue (each channel 0..1, brightest channel 1); .lum is log10 of brightness relative to a body at 798 K
  const bbColor = T => {
    const [X, Y, Z] = bbXYZ(T);
    let r = 3.2406 * X - 1.5372 * Y - 0.4986 * Z, g = -0.9689 * X + 1.8758 * Y + 0.0415 * Z, b = 0.0557 * X - 0.2040 * Y + 1.0570 * Z;
    const m = Math.max(r, g, b);
    r = Math.max(0, r / m); g = Math.max(0, g / m); b = Math.max(0, b / m);
    const lum = Y > 0 ? Math.log10(Y / Y_DRAPER) : -99;
    return { rgb: [gam(r), gam(g), gam(b)], lum };
  };
  const rgbCss = (c, k) => 'rgb(' + c.map(v => Math.round(255 * clamp(v * k, 0, 1))).join(',') + ')';
  // visible color of a wavelength in nm, for rainbow strips
  const waveRGB = l => {
    let r = 0, g = 0, b = 0;
    if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else { r = 1; }
    const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
    return 'rgb(' + [r, g, b].map(v => Math.round(255 * Math.pow(clamp(v * f, 0, 1), 0.8))).join(',') + ')';
  };
  let gradN = 0;
  const rainbowGrad = (svg, x0, x1, l0, l1) => { // a horizontal gradient spanning x0..x1 for wavelengths l0..l1 nm
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const id = 'rbw' + (gradN++);
    const gr = mk('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: x0, y1: 0, x2: x1, y2: 0 }, defs);
    for (let i = 0; i <= 12; i++) { const l = l0 + (l1 - l0) * i / 12; mk('stop', { offset: (i / 12).toFixed(3), 'stop-color': waveRGB(l) }, gr); }
    return 'url(#' + id + ')';
  };
  let patN = 0;
  const hatch = (svg, cls) => { // diagonal hatching for metal or solid walls; returns a fill url
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const id = 'hat' + (patN++);
    const p = mk('pattern', { id, width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    mk('rect', { class: 'f-metal', x: 0, y: 0, width: 7, height: 7 }, p);
    mk('line', { class: cls || 's-ink3', x1: 0, y1: 0, x2: 0, y2: 7, 'stroke-width': 2 }, p);
    return 'url(#' + id + ')';
  };

  return { $, AREAD, CL, H, KB, NS, SIGMA, TAU, WIEN_B, WIEN_F, X3, X5, areaPath, arrowEl, axes, bbColor, bracket, circ, clamp, clear, exitL, fmt, fx, g1, gaussR, hatch, headPath, humpPath, lerp, line, lineEl, minus, mk, mul, niceStep, num, op, pathClip, pathEl, pathOf, pctS, planckF, planckL, pos, pressed, rainbowGrad, rectEl, rgbCss, rjF, sciN, setAttr, setText, share, show, sig, sm, supS, txt, waveRGB, wienF };
})();
