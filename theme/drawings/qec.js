// The drawings of the guide "How quantum error correction works". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const addAnim = Drawings.add, reduceMotion = false;

  const NS = 'http://www.w3.org/2000/svg';
  const $ = id => document.getElementById(id);
  const mk = (tag, at, par) => {
    const e = document.createElementNS(NS, tag);
    for (const k in at) e.setAttribute(k, at[k]);
    if (par) par.appendChild(e);
    return e;
  };
  const sm = x => x * x * (3 - 2 * x);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const mul = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gaussR = R => { let a = 0, b = 0; while (a === 0) a = R(); while (b === 0) b = R(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
  const pressed = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k ? 'true' : 'false'));
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const pos = (el, x, y) => { el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1)); };
  const op = (el, v) => el.setAttribute('opacity', clamp(v, 0, 1).toFixed(3));
  const line = (el, x1, y1, x2, y2) => { el.setAttribute('x1', x1.toFixed(1)); el.setAttribute('y1', y1.toFixed(1)); el.setAttribute('x2', x2.toFixed(1)); el.setAttribute('y2', y2.toFixed(1)); };
  const setText = (el, s) => { if (el.textContent !== s) el.textContent = s; };
  const now = () => Drawings.clock;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || c).join('');
  const sci = x => { const e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return m.toFixed(1) + ' × 10' + sup(e); };
  const pathOf = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  /* shared helpers for this page */
  const TAU = 2 * Math.PI;
  const KB_GHZ = 20.8366; // Boltzmann constant over Planck constant, GHz per kelvin
  const minus = s => String(s).replace(/^-/, '−');
  const fx = (v, d) => minus(v.toFixed(d));
  const sig = (v, n) => Number(v.toPrecision(n));
  const fmtF = g => { // a frequency given in GHz, as a readable string
    const a = Math.abs(g);
    if (a >= 0.9995) return sig(g, 2) + ' GHz';
    if (a >= 0.0009995) return sig(g * 1e3, 2) + ' MHz';
    if (a >= 0.0000009995) return sig(g * 1e6, 2) + ' kHz';
    return sig(g * 1e9, 2) + ' Hz';
  };
  const ghz = v => (v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(1) : v < 1000 ? String(Math.round(v)) : fmt(sig(v, 2))) + ' GHz';
  const rateWords = hz => {
    if (hz >= 1e9) return sig(hz / 1e9, 2) + ' billion times a second';
    if (hz >= 1e6) return sig(hz / 1e6, 2) + ' million times a second';
    if (hz >= 1e3) return sig(hz / 1e3, 2) + ' thousand times a second';
    return sig(hz, 2) + ' times a second';
  };
  const wellPos = b => { // valley position for theta^2/2 + b cos(theta)
    if (b <= 1) return 0;
    let t = b < 1.3 ? Math.sqrt(6 * (1 - 1 / b)) : 2.0;
    for (let i = 0; i < 60; i++) { const f = t - b * Math.sin(t), fp = 1 - b * Math.cos(t); t -= f / fp; }
    return Math.abs(t);
  };
  const niceStep = span => { const raw = span / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  const clear = g => { while (g.firstChild) g.removeChild(g.firstChild); };
  const junction = (g, x, y, s) => {
    const gr = mk('g', {}, g);
    mk('rect', { class: 'f-surface s-ink2', x: x - s, y: y - s, width: 2 * s, height: 2 * s, 'stroke-width': 1.6 }, gr);
    mk('line', { class: 's-ink2', x1: x - s, y1: y - s, x2: x + s, y2: y + s, 'stroke-width': 1.6 }, gr);
    mk('line', { class: 's-ink2', x1: x - s, y1: y + s, x2: x + s, y2: y - s, 'stroke-width': 1.6 }, gr);
    return gr;
  };
  // field symbols, a dot for out of the chip and a cross for into it
  const fieldSym = (g, x, y, r) => {
    const gr = mk('g', {}, g);
    mk('circle', { class: 'f-surface s-ink3', cx: x, cy: y, r, 'stroke-width': 1.5 }, gr);
    const out = mk('circle', { class: 'f-gold', cx: x, cy: y, r: r * 0.32 }, gr);
    const inn = mk('g', {}, gr);
    const k = r * 0.5;
    mk('line', { class: 's-ice', x1: x - k, y1: y - k, x2: x + k, y2: y + k, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, inn);
    mk('line', { class: 's-ice', x1: x - k, y1: y + k, x2: x + k, y2: y - k, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, inn);
    return { out, inn };
  };
  // current dots on a circular loop: dir +1 is clockwise on screen
  const loopDots = (g, n, cls, r0) => Array.from({ length: n }, () => mk('circle', { class: cls, r: r0 || 3.6 }, g));
  const placeDots = (dots, cx, cy, R, ph, dir) => dots.forEach((d, k) => { const a = dir * ph + TAU * k / dots.length; pos(d, cx + R * Math.cos(a), cy + R * Math.sin(a)); });
  const pathClip = (pts, ymin) => { // polyline that stops at the top edge instead of running flat along it
    let d = '', pen = false;
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i], inside = y >= ymin;
      if (i > 0) {
        const [px, py] = pts[i - 1], pin = py >= ymin;
        if (pin !== inside) { const f = (ymin - py) / (y - py), ix = px + f * (x - px); d += (pen ? ' L' : ' M') + ix.toFixed(1) + ' ' + ymin.toFixed(1); pen = !pin; if (!inside) continue; }
      }
      if (inside) { d += (pen ? ' L' : ' M') + x.toFixed(1) + ' ' + y.toFixed(1); pen = true; }
    }
    return d.trim() || 'M0 0';
  };
  const gaussPath = (xc, y0, sx, h, x0, x1) => { // filled bump, baseline y0, height h (px), width sx (px)
    const pts = [];
    for (let x = x0; x <= x1 + 0.01; x += 2) pts.push([x, y0 - h * Math.exp(-0.5 * ((x - xc) / sx) ** 2)]);
    return pathOf(pts) + ' L' + x1.toFixed(1) + ' ' + y0.toFixed(1) + ' L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' Z';
  };

  /* helpers for this page */
  const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const voteFail = (n, p) => { let s = 0; for (let k = (n + 1) / 2; k <= n; k++) s += binom(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); return s; };
  const pctS = v => { const x = 100 * v; if (!(x > 0)) return '0%'; if (x < 0.01) return 'less than 0.01%'; return (x >= 10 ? x.toFixed(0) : x >= 1 ? x.toFixed(1) : x >= 0.1 ? x.toFixed(2) : x.toFixed(3)) + '%'; };
  const diamond = (g, x, y, s, cls) => mk('rect', { class: cls, x: x - s, y: y - s, width: 2 * s, height: 2 * s, rx: 2, transform: `rotate(45 ${x} ${y})`, 'stroke-width': 1.5 }, g);
  const txt = (g, x, y, s, cls, anchor) => { const e = mk('text', { class: cls || 'lb-xs', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g); e.textContent = s; return e; };
  const planeAxes = (g, OX, OY, RR) => {
    mk('circle', { class: 's-line', cx: OX, cy: OY, r: RR, fill: 'none', 'stroke-width': 1, 'stroke-dasharray': '3 4' }, g);
    mk('line', { class: 's-ink3', x1: OX - RR - 14, y1: OY, x2: OX + RR + 14, y2: OY, 'stroke-width': 1.2 }, g);
    mk('line', { class: 's-ink3', x1: OX, y1: OY + RR + 4, x2: OX, y2: OY - RR - 14, 'stroke-width': 1.2 }, g);
    txt(g, OX + RR + 22, OY, '0', 'lb-s', 'start'); txt(g, OX, OY - RR - 24, '1', 'lb-s');
  };
  const sciWords = v => v >= 1e-3 ? pctS(v) : 'about 1 in ' + fmt(sig(1 / v, 2));

  /* fig-0: the whole idea */
  addAnim('fig-0', () => {
    const g = $('a0-g'), r1 = $('a0-r1'), r2 = $('a0-r2'), status = $('a0-status');
    const XS = [120, 230, 340, 450, 560], Y = 132, R = 26;
    for (let i = 0; i < 4; i++) mk('line', { class: 's-line', x1: XS[i] + R, y1: Y, x2: XS[i + 1] - R, y2: Y, 'stroke-width': 2 }, g);
    const checks = [0, 1, 2, 3].map(i => diamond(g, (XS[i] + XS[i + 1]) / 2, Y, 11, 'f-green s-green'));
    const ring = mk('circle', { class: 's-heat', r: R + 8, fill: 'none', 'stroke-width': 3, opacity: 0 }, g);
    const qs = XS.map((x, i) => { const c = mk('circle', { class: 'f-ice-soft s-ice', cx: x, cy: Y, r: R, 'stroke-width': 2.5 }, g); txt(g, x, Y - R - 16, 'qubit ' + (i + 1), 'lb-xs'); return c; });
    txt(g, 340, 196, 'diamonds are checks between neighbors, green for same and orange for different', 'lb-xs');
    const arrow = mk('path', { class: 'f-violet', opacity: 0 }, g);
    const atext = txt(g, 0, 44, 'flip this one back', 'lb-xs tc-violet'); op(atext, 0);
    const R0 = mul(7);
    let T = 0, k = -1, round = 1, fixed = 0;
    const CYC = 4.4;
    return {
      step(dt) { const prev = T; T += dt; if (prev < 0.8 && T >= 0.8) k = Math.floor(R0() * 5); if (T >= CYC) { T = 0; round++; fixed++; k = -1; } },
      draw() {
        const flipped = k >= 0 && T >= 1.0 && T < 3.2;
        qs.forEach((c, i) => c.setAttribute('class', flipped && i === k ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice'));
        if (k >= 0) { ring.setAttribute('cx', XS[k]); ring.setAttribute('cy', Y); }
        op(ring, k >= 0 && T >= 0.8 && T < 1.4 ? 1 - (T - 0.8) / 0.6 : 0);
        const lit = flipped && T >= 1.3;
        checks.forEach((c, i) => c.setAttribute('class', lit && (i === k - 1 || i === k) ? 'f-heat s-heat' : 'f-green s-green'));
        const showA = k >= 0 && T >= 2.2 && T < 3.2;
        if (k >= 0) { const x = XS[k]; arrow.setAttribute('d', `M${x - 9} 58 L${x + 9} 58 L${x} 72 Z`); atext.setAttribute('x', x); }
        op(arrow, showA ? 1 : 0); op(atext, showA ? 1 : 0);
        let m1, m2;
        if (k < 0 || T < 0.8) { m1 = 'Round ' + round + '. Every check says same.'; m2 = 'The five qubits agree, and nobody has looked at what they hold.'; }
        else if (T < 2.2) { m1 = 'Round ' + round + '. A mistake flipped qubit ' + (k + 1) + '.'; m2 = k === 0 ? 'Only the check between qubits 1 and 2 now says different.' : k === 4 ? 'Only the check between qubits 4 and 5 now says different.' : 'The checks on both sides of qubit ' + (k + 1) + ' now say different.'; }
        else if (T < 3.2) { m1 = 'The pattern points to qubit ' + (k + 1) + '.'; m2 = 'It gets flipped back, still without anyone reading the value.'; }
        else { m1 = 'Fixed. Every check says same again.'; m2 = 'Mistakes fixed so far ' + (fixed + 1) + '.'; }
        setText(r1, m1); setText(r2, m2); setText(status, m1);
      }
    };
  });

  /* fig-1: the chance of a perfect run */
  addAnim('fig-1', () => {
    const ax = $('a1-ax'), cv = $('a1-c'), vl = $('a1-vl'), mkr = $('a1-mk'), r1 = $('a1-r1'), r2 = $('a1-r2'), sp = $('a1-p'), sn = $('a1-n'), po = $('a1-po'), no = $('a1-no');
    const X = lg => 70 + lg / 9 * 570, Y = c => 220 - c * 170;
    mk('line', { class: 's-ink3', x1: 70, y1: 220, x2: 640, y2: 220, 'stroke-width': 1 }, ax);
    mk('line', { class: 's-ink3', x1: 70, y1: 220, x2: 70, y2: 46, 'stroke-width': 1 }, ax);
    [[0, '0%'], [0.5, '50%'], [1, '100%']].forEach(([c, l]) => { mk('line', { class: 's-line', x1: 70, y1: Y(c), x2: 640, y2: Y(c), 'stroke-width': 1, opacity: c ? 0.6 : 0 }, ax); txt(ax, 64, Y(c), l, 'lb-m', 'end'); });
    [[0, '1'], [3, '1,000'], [6, '1 million'], [9, '1 billion']].forEach(([lg, l]) => txt(ax, X(lg), 229, l, 'lb-m', lg === 0 ? 'start' : lg === 9 ? 'end' : 'middle'));
    for (let lg = 1; lg < 9; lg++) if (lg % 3) mk('line', { class: 's-ink3', x1: X(lg), y1: 220, x2: X(lg), y2: 214, 'stroke-width': 1 }, ax);
    let T = 0, demo = !reduceMotion;
    sp.addEventListener('input', () => { demo = false; }); sn.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { T += dt; if (demo) sn.value = (5 - 4 * Math.cos(TAU * T / 16)).toFixed(2); },
      draw() {
        const v = Number(sp.value), p = Math.pow(10, -v), lgN = Number(sn.value), N = Math.pow(10, lgN), L = Math.log1p(-p);
        const pts = []; for (let lg = 0; lg <= 9.0001; lg += 0.03) pts.push([X(lg), Y(Math.exp(Math.pow(10, lg) * L))]);
        cv.setAttribute('d', pathOf(pts));
        const c = Math.exp(N * L);
        line(vl, X(lgN), 46, X(lgN), 220); pos(mkr, X(lgN), Y(c));
        const inv = fmt(sig(1 / p, 2)), ps = '1 in ' + inv, Ns = fmt(sig(N, 2));
        po.textContent = ps; no.textContent = Ns;
        const cs = c >= 0.995 ? 'more than 99%' : c >= 0.0001 ? pctS(c) : 'less than 0.01%';
        setText(r1, 'A program of ' + Ns + ' steps finishes with no mistakes ' + cs + ' of the time.');
        setText(r2, 'At ' + ps + ' per step, expect a mistake about every ' + inv + ' steps.');
      }
    };
  });

  /* fig-2: copies and a vote */
  addAnim('fig-2', () => {
    const g = $('a2-g'), r1 = $('a2-r1'), r2 = $('a2-r2'), sl = $('a2-v'), out = $('a2-out');
    const SX = 100, SY = 128, CX = 330, CYs = [70, 128, 186], VX = 560;
    txt(g, SX, 72, 'sent', 'lb-xs'); txt(g, CX, 30, 'three copies after the noise', 'lb-xs'); txt(g, VX, 72, 'majority vote', 'lb-xs');
    CYs.forEach(y => { mk('line', { class: 's-line', x1: SX + 30, y1: SY, x2: CX - 24, y2: y, 'stroke-width': 2 }, g); mk('line', { class: 's-line', x1: CX + 24, y1: y, x2: VX - 30, y2: SY, 'stroke-width': 2 }, g); });
    mk('ellipse', { class: 'f-heat-soft', cx: 214, cy: SY, rx: 40, ry: 78, opacity: 0.8 }, g);
    txt(g, 214, SY, 'noise', 'lb-xs tc-heat');
    const sC = mk('circle', { cx: SX, cy: SY, r: 28, 'stroke-width': 2.5 }, g), sT = txt(g, SX, SY, '', 'lb-xl');
    const cX = CYs.map(y => mk('circle', { class: 's-heat', cx: CX, cy: y, r: 28, fill: 'none', 'stroke-width': 3 }, g));
    const cC = CYs.map(y => mk('circle', { cx: CX, cy: y, r: 22, 'stroke-width': 2.5 }, g)), cT = CYs.map(y => txt(g, CX, y, '', 'lb-s'));
    const vC = mk('circle', { cx: VX, cy: SY, r: 28, 'stroke-width': 2.5 }, g), vT = txt(g, VX, SY, '', 'lb-xl');
    const verdict = txt(g, VX, SY + 48, '', 'lb-s');
    const R0 = mul(12), RB = mul(99);
    let T = 0, bit = 0, cps = [0, 0, 0], vote = 0, nTry = 0, nCopyWrong = 0, nVoteWrong = 0, lastP = -1;
    const newBit = p => { bit = R0() < 0.5 ? 0 : 1; cps = cps.map(() => (R0() < p ? 1 - bit : bit)); vote = cps[0] + cps[1] + cps[2] >= 2 ? 1 : 0; };
    const trials = (p, k) => { for (let i = 0; i < k; i++) { let w = 0; for (let j = 0; j < 3; j++) if (RB() < p) w++; nTry++; nCopyWrong += w; if (w >= 2) nVoteWrong++; } };
    newBit(0.1);
    return {
      step(dt) {
        const p = Number(sl.value);
        T += dt; if (T > 1.4) { T = 0; newBit(p); }
        trials(p, 400);
      },
      draw() {
        const p = Number(sl.value), cls = b => (b ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice');
        if (p !== lastP) { lastP = p; nTry = 0; nCopyWrong = 0; nVoteWrong = 0; trials(p, 4000); }
        sC.setAttribute('class', cls(bit)); setText(sT, String(bit));
        cps.forEach((c, i) => { cC[i].setAttribute('class', cls(c)); setText(cT[i], String(c)); op(cX[i], c !== bit ? 1 : 0); });
        const show = T > 0.5;
        vC.setAttribute('class', cls(vote)); setText(vT, show ? String(vote) : ''); op(vC, show ? 1 : 0.25);
        setText(verdict, show ? (vote === bit ? 'right' : 'wrong') : '');
        verdict.setAttribute('class', 'lb-s ' + (vote === bit ? 'tc-green' : 'tc-heat'));
        setText(r1, 'This bit, ' + bit + ', arrived as ' + cps.join(', ') + (show ? ', and the vote says ' + vote + '.' : '.'));
        const cw = nTry ? nCopyWrong / (3 * nTry) : 0, vw = nTry ? nVoteWrong / nTry : 0;
        setText(r2, 'Over ' + fmt(nTry) + ' tries, single copies were wrong ' + pctS(cw) + ' and votes ' + pctS(vw) + '. The formula says ' + pctS(3 * p * p - 2 * p * p * p) + '.');
        out.textContent = Math.round(100 * p) + '%';
      }
    };
  });

  /* fig-3: the threshold for votes */
  addAnim('fig-3', () => {
    const ax = $('a3-ax'), cg = $('a3-c'), vl = $('a3-vl'), mg = $('a3-mk'), r1 = $('a3-r1'), r2 = $('a3-r2'), sl = $('a3-v'), out = $('a3-out');
    const X = p => 70 + p * 440, Y = f => 220 - f * 170;
    mk('line', { class: 's-ink3', x1: 70, y1: 220, x2: 510, y2: 220, 'stroke-width': 1 }, ax);
    mk('line', { class: 's-ink3', x1: 70, y1: 220, x2: 70, y2: 46, 'stroke-width': 1 }, ax);
    [[0, '0'], [0.5, '1/2'], [1, '1']].forEach(([p, l]) => txt(ax, X(p), 229, l, 'lb-m'));
    [0, 0.5, 1].forEach(f => txt(ax, 64, Y(f), Math.round(f * 100) + '%', 'lb-m', 'end'));
    mk('line', { class: 's-ink3', x1: X(0.5), y1: 46, x2: X(0.5), y2: 220, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, ax);
    txt(ax, X(0.5), 40, 'threshold', 'lb-xs');
    const NS = [1, 3, 5, 7, 9], CL = ['s-ink3', 's-ice', 's-green', 's-gold', 's-heat'], FL = ['f-ink3', 'f-ice', 'f-green', 'f-gold', 'f-heat'];
    NS.forEach((n, i) => { const a = []; for (let p = 0; p <= 1.0001; p += 0.005) a.push([X(p), Y(voteFail(n, Math.min(1, p)))]); mk('path', { class: CL[i], d: pathOf(a), fill: 'none', 'stroke-width': n === 1 ? 1.5 : 2.2 }, cg); });
    const dots = NS.map((n, i) => mk('circle', { class: FL[i], r: 5 }, mg));
    const leg = NS.map((n, i) => { const y = 70 + i * 28; mk('line', { class: CL[i], x1: 528, y1: y, x2: 548, y2: y, 'stroke-width': 3 }, ax); txt(ax, 556, y, n === 1 ? '1 copy' : n + ' copies', 'lb-xs', 'start'); return txt(ax, 672, y, '', 'lb-xs', 'end'); });
    const pctC = v => (v > 0 && v < 1e-4 ? '<0.01%' : pctS(v));
    let T = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { T += dt; if (demo) sl.value = (0.5 - 0.45 * Math.cos(TAU * T / 16)).toFixed(2); },
      draw() {
        const p = Number(sl.value);
        line(vl, X(p), 46, X(p), 220);
        NS.forEach((n, i) => { const f = voteFail(n, p); pos(dots[i], X(p), Y(f)); setText(leg[i], pctC(f)); });
        setText(r1, 'At p = ' + Math.round(100 * p) + '%, one copy fails ' + Math.round(100 * p) + '% of the time and nine copies fail ' + pctS(voteFail(9, p)) + '.');
        setText(r2, Math.abs(p - 0.5) < 0.005 ? 'At exactly one half, every vote is a coin toss, however many copies there are.' : p < 0.5 ? 'Below one half, every extra pair of copies helps.' : 'Above one half, every extra pair of copies hurts.');
        out.textContent = Math.round(100 * p) + '%';
      }
    };
  });

  /* fig-4: a qubit is an arrow */
  addAnim('fig-4', () => {
    const g = $('a4-g'), r1 = $('a4-r1'), r2 = $('a4-r2'), sl = $('a4-v'), out = $('a4-out'), mb = $('a4-m');
    const OX = 170, OY = 132, RR = 96;
    planeAxes(g, OX, OY, RR);
    const shA = mk('line', { class: 's-ice', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, g), shB = mk('line', { class: 's-gold', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, g);
    const arr = mk('line', { class: 's-violet', 'stroke-width': 4, 'stroke-linecap': 'round' }, g), tip = mk('circle', { class: 'f-violet', r: 6 }, g);
    const la = txt(g, 0, 0, '', 'lb-xs tc-ice'), lb = txt(g, 0, 0, '', 'lb-xs tc-gold');
    const BX = [430, 550], BY = 212, BH = 150;
    BX.forEach((x, i) => { mk('rect', { class: 'track', x: x - 26, y: BY - BH, width: 52, height: BH, rx: 4 }, g); txt(g, x, BY + 13, i ? 'chance of 1' : 'chance of 0', 'lb-xs'); });
    const bars = BX.map((x, i) => mk('rect', { class: i ? 'f-gold' : 'f-ice', x: x - 26, width: 52, rx: 4 }, g));
    const bv = BX.map(x => txt(g, x, 0, '', 'lb-s'));
    const cnt = BX.map(x => txt(g, x, BY + 29, '', 'lb-xs'));
    const R0 = mul(4);
    let demo = !reduceMotion, counts = null, cntT = 0, ang = Number(sl.value);
    sl.addEventListener('input', () => { demo = false; counts = null; });
    mb.addEventListener('click', () => { demo = false; const th = Number(sl.value) * Math.PI / 180, a2 = Math.cos(th) ** 2; let z = 0; for (let i = 0; i < 100; i++) if (R0() < a2) z++; counts = [z, 100 - z]; cntT = 8; });
    return {
      step(dt) { cntT = Math.max(0, cntT - dt); if (cntT === 0) counts = null; if (demo) { ang += dt * 14; if (ang > 180) ang -= 360; sl.value = String(Math.round(ang)); } },
      draw() {
        const deg = Number(sl.value), th = deg * Math.PI / 180, a = Math.cos(th), b = Math.sin(th);
        const tx = OX + RR * a, ty = OY - RR * b;
        line(arr, OX, OY, tx, ty); pos(tip, tx, ty);
        line(shA, tx, ty, tx, OY); line(shB, tx, ty, OX, ty);
        la.setAttribute('x', tx.toFixed(1)); la.setAttribute('y', OY + (b >= 0 ? 14 : -14)); setText(la, 'a = ' + fx(a, 2));
        lb.setAttribute('x', OX + (a >= 0 ? -34 : 34)); lb.setAttribute('y', ty.toFixed(1)); setText(lb, 'b = ' + fx(b, 2));
        [a * a, b * b].forEach((c, i) => { const h = BH * c; bars[i].setAttribute('y', (BY - h).toFixed(1)); bars[i].setAttribute('height', h.toFixed(1)); bv[i].setAttribute('y', (BY - h - 12).toFixed(1)); setText(bv[i], Math.round(100 * c) + '%'); setText(cnt[i], counts ? counts[i] + ' of 100' : ''); });
        setText(r1, 'Amounts a = ' + fx(a, 2) + ' and b = ' + fx(b, 2) + ', so 0 comes out ' + Math.round(100 * a * a) + '% of the time and 1 comes out ' + Math.round(100 * b * b) + '%.');
        setText(r2, b < -0.005 ? 'The amount of 1 is negative. That sign is the phase, and the chances stay the same.' : 'The two chances always add up to 100%, because a² + b² = 1.');
        out.textContent = minus(deg) + '°';
      }
    };
  });

  /* fig-5: no cloning */
  addAnim('fig-5', () => {
    const g = $('a5-g'), r1 = $('a5-r1'), r2 = $('a5-r2'), sl = $('a5-v'), out = $('a5-out');
    const L = ['00', '01', '10', '11'], BY = 214, BH = 150;
    const panel = (x0, title) => { txt(g, x0 + 120, 30, title, 'lb-s'); mk('line', { class: 's-ink3', x1: x0, y1: BY, x2: x0 + 240, y2: BY, 'stroke-width': 1 }, g); return L.map((l, i) => { const x = x0 + 30 + i * 60; txt(g, x, BY + 13, l, 'lb-m'); return { bar: mk('rect', { x: x - 20, width: 40, rx: 3 }, g), v: txt(g, x, 0, '', 'lb-xs') }; }); };
    const left = panel(50, 'Two true copies would give'), right = panel(390, 'What a real machine can make');
    let T = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { T += dt; if (demo) sl.value = String(Math.round(45 - 45 * Math.cos(TAU * T / 14))); },
      draw() {
        const deg = Number(sl.value), th = deg * Math.PI / 180, a = Math.cos(th), b = Math.sin(th);
        const tc = [a ** 4, a * a * b * b, a * a * b * b, b ** 4], mc = [a * a, 0, 0, b * b];
        const put = (P, cs, cls) => P.forEach((o, i) => { const h = BH * cs[i]; o.bar.setAttribute('y', (BY - h).toFixed(1)); o.bar.setAttribute('height', Math.max(0.5, h).toFixed(1)); o.bar.setAttribute('class', cls); o.v.setAttribute('y', (BY - h - 10).toFixed(1)); setText(o.v, Math.round(100 * cs[i]) + '%'); });
        put(left, tc, 'f-violet'); put(right, mc, 'f-green');
        const mix = 2 * a * a * b * b;
        setText(r1, 'For a qubit at ' + deg + '°, true copies would show 01 or 10 ' + Math.round(100 * mix) + '% of the time.');
        setText(r2, mix < 0.005 ? 'At this end the qubit is a plain ' + (deg < 45 ? '0' : '1') + ', so copying works and the two charts match.' : 'A real machine shows them 0% of the time, so it can’t make true copies of this qubit.');
        out.textContent = deg + '°';
      }
    };
  });

  /* fig-6: checks that don't look */
  addAnim('fig-6', () => {
    const g = $('a6-g'), r1 = $('a6-r1'), r2 = $('a6-r2'), btns = [0, 1, 2, 3].map(i => $('a6-k' + i));
    const RY = [96, 180], QX = [300, 390, 480], CXs = [345, 435];
    const rowLab = [['the 000 part', 'amount a = 0.80'], ['the 111 part', 'amount b = 0.60']];
    RY.forEach((y, r) => { txt(g, 40, y - 10, rowLab[r][0], 'lb-s', 'start'); txt(g, 40, y + 12, rowLab[r][1], 'lb-xs', 'start'); });
    txt(g, 40, 228, 'these amounts never change', 'lb-xs tc-green', 'start');
    QX.forEach((x, i) => txt(g, x, 50, 'qubit ' + (i + 1), 'lb-xs'));
    const cells = RY.map(y => QX.map(x => ({ box: mk('rect', { x: x - 23, y: y - 23, width: 46, height: 46, rx: 8, 'stroke-width': 2 }, g), t: txt(g, x, y, '', 'lb-xl') })));
    const chk = RY.map(y => CXs.map(x => ({ c: mk('circle', { cx: x, cy: y, r: 13, 'stroke-width': 1.5 }, g), t: txt(g, x, y, '', 'lb-s') })));
    txt(g, 600, 50, 'check results', 'lb-xs');
    const res = [0, 1].map(i => txt(g, 600, 96 + i * 30, '', 'lb'));
    const diag = txt(g, 600, 180, '', 'lb-s');
    let mode = 0, demo = !reduceMotion, T = 0, flash = 0;
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; demo = false; pressed(btns, i); flash = 0.6; }));
    return {
      step(dt) { flash = Math.max(0, flash - dt); if (!demo) return; T += dt; if (T > 2.6) { T = 0; mode = (mode + 1) % 4; pressed(btns, mode); flash = 0.6; } },
      draw() {
        const st = [[0, 0, 0], [1, 1, 1]].map(row => row.map((v, i) => (mode === i + 1 ? 1 - v : v)));
        st.forEach((row, r) => row.forEach((v, i) => { const o = cells[r][i]; o.box.setAttribute('class', mode === i + 1 ? (flash > 0 ? 'f-heat-soft s-heat' : 'f-gold-soft s-gold') : 'f-panel s-line'); setText(o.t, String(v)); }));
        const same = st.map(row => [row[0] === row[1], row[1] === row[2]]);
        same.forEach((pr, r) => pr.forEach((s, j) => { const o = chk[r][j]; o.c.setAttribute('class', s ? 'f-green-soft s-green' : 'f-heat-soft s-heat'); setText(o.t, s ? '=' : '≠'); }));
        setText(res[0], '1 and 2 ' + (same[0][0] ? 'match' : 'differ')); setText(res[1], '2 and 3 ' + (same[0][1] ? 'match' : 'differ'));
        setText(diag, mode === 0 ? 'no mistake' : 'qubit ' + mode + ' flipped');
        setText(r1, mode === 0 ? 'No mistake. Every pair agrees in both parts of the mix.' : 'Qubit ' + mode + ' flipped in both parts, so the state is now a·' + st[0].join('') + ' + b·' + st[1].join('') + '.');
        setText(r2, 'Each check gives the same answer in both parts, so a and b stay put.');
      }
    };
  });

  /* fig-7: two kinds of mistakes */
  addAnim('fig-7', () => {
    const g = $('a7-g'), r1 = $('a7-r1'), r2 = $('a7-r2'), bx = $('a7-x'), bz = $('a7-z'), br = $('a7-r');
    const OX = 170, OY = 132, RR = 96;
    planeAxes(g, OX, OY, RR);
    const gx = mk('line', { class: 's-ink3', x1: OX - 82, y1: OY + 82, x2: OX + 96, y2: OY - 96, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: 0.5 }, g);
    const gz = mk('line', { class: 's-ink3', x1: OX - RR - 14, y1: OY, x2: OX + RR + 14, y2: OY, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: 0.5 }, g);
    txt(g, OX + 64, OY - 104, 'bit-flip mirror', 'lb-xs', 'start');
    txt(g, OX - RR - 12, OY + 14, 'phase-flip mirror', 'lb-xs', 'start');
    const arr = mk('line', { class: 's-violet', 'stroke-width': 4, 'stroke-linecap': 'round' }, g), tip = mk('circle', { class: 'f-violet', r: 6 }, g);
    const GX = [[392, 452], [552, 612]], BY = 206, BH = 120, LB = [['0', '1'], ['plus', 'minus']], TT = ['measured as 0 or 1', 'measured diagonally'];
    const bars = GX.map((xs, k) => { txt(g, (xs[0] + xs[1]) / 2, 40, TT[k], 'lb-xs'); return xs.map((x, i) => { mk('rect', { class: 'track', x: x - 22, y: BY - BH, width: 44, height: BH, rx: 4 }, g); txt(g, x, BY + 13, LB[k][i], 'lb-xs'); return { r: mk('rect', { class: k ? (i ? 'f-heat' : 'f-green') : (i ? 'f-gold' : 'f-ice'), x: x - 22, width: 44, rx: 4 }, g), v: txt(g, x, 0, '', 'lb-xs') }; }); });
    const S = Math.SQRT1_2, Q = ['z', 'z', 'x', 'x', 's30', 'z', 'z', 'x', 'x', 's45'];
    let th = Math.PI / 4, anim = null, last = '', lastEq = false, demo = !reduceMotion, T = 0, qi = 0;
    const act = k => {
      const a = Math.cos(th), b = Math.sin(th); let a2 = a, b2 = b;
      if (k === 'x') { a2 = b; b2 = a; } else if (k === 'z') b2 = -b; else if (k === 's30') { a2 = Math.cos(Math.PI / 6); b2 = 0.5; } else { a2 = S; b2 = S; }
      lastEq = Math.abs(a - b) < 1e-6; anim = { a0: a, b0: b, a1: a2, b1: b2, t: 0, k };
    };
    bx.addEventListener('click', () => { demo = false; act('x'); }); bz.addEventListener('click', () => { demo = false; act('z'); }); br.addEventListener('click', () => { demo = false; act('s45'); });
    return {
      step(dt) {
        if (anim) { anim.t += dt / 0.8; if (anim.t >= 1) { th = Math.atan2(anim.b1, anim.a1); last = anim.k; anim = null; } return; }
        if (!demo) return; T += dt; if (T > 1.8) { T = 0; act(Q[qi]); qi = (qi + 1) % Q.length; }
      },
      draw() {
        let a = Math.cos(th), b = Math.sin(th);
        if (anim) { const f = sm(clamp(anim.t, 0, 1)); a = lerp(anim.a0, anim.a1, f); b = lerp(anim.b0, anim.b1, f); }
        const n = Math.hypot(a, b) || 1, an = a / n, bn = b / n;
        line(arr, OX, OY, OX + RR * a, OY - RR * b); pos(tip, OX + RR * a, OY - RR * b);
        const ax_ = anim && anim.k === 'x', az_ = anim && anim.k === 'z';
        op(gx, ax_ ? 1 : 0.5); gx.setAttribute('stroke-width', ax_ ? 3 : 1.5);
        op(gz, az_ ? 1 : 0.5); gz.setAttribute('stroke-width', az_ ? 3 : 1.5);
        const cs = [[an * an, bn * bn], [(an + bn) ** 2 / 2, (an - bn) ** 2 / 2]];
        bars.forEach((pair, k) => pair.forEach((o, i) => { const h = BH * cs[k][i]; o.r.setAttribute('y', (BY - h).toFixed(1)); o.r.setAttribute('height', h.toFixed(1)); o.v.setAttribute('y', (BY - h - 10).toFixed(1)); setText(o.v, Math.round(100 * cs[k][i]) + '%'); }));
        const k = anim ? anim.k : last;
        setText(r1, 'The arrow has a = ' + fx(an, 2) + ' and b = ' + fx(bn, 2) + '.');
        setText(r2, k === 'x' ? (lastEq ? 'A bit flip swapped a and b, but they were equal, so nothing changed.' : 'A bit flip swapped a and b, so the chances of 0 and 1 swapped too.') : k === 'z' ? 'A phase flip changed the sign of b. The 0-or-1 chances stayed put, and plus and minus swapped.' : k ? 'The arrow was reset to a new starting point.' : 'Press a flip, or let them play in turn.');
      }
    };
  });

  /* polyline kept inside a band of heights, so it stops at the edges instead of running along them */
  const clipY = (pts, y0, y1) => {
    let d = '', pen = false;
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i], ins = y >= y0 && y <= y1;
      if (i > 0) {
        const [px, py] = pts[i - 1], pins = py >= y0 && py <= y1;
        if (pins && !ins) { const yb = y < y0 ? y0 : y1, f = (yb - py) / (y - py); d += ' L' + (px + f * (x - px)).toFixed(1) + ' ' + yb.toFixed(1); pen = false; }
        else if (!pins && ins) { const yb = py < y0 ? y0 : y1, f = (yb - py) / (y - py); d += ' M' + (px + f * (x - px)).toFixed(1) + ' ' + yb.toFixed(1); pen = true; }
      }
      if (ins) { d += (pen ? ' L' : ' M') + x.toFixed(1) + ' ' + y.toFixed(1); pen = true; }
    }
    return d.trim() || 'M0 0';
  };
  const NUMW = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* fig-8: checks turn nudges into whole flips */
  addAnim('fig-8', () => {
    const g = $('a8-g'), r1 = $('a8-r1'), r2 = $('a8-r2'), sl = $('a8-v'), out = $('a8-out');
    const OX = 96, OY = 140, RR = 70;
    planeAxes(g, OX, OY, RR);
    const arr = mk('line', { class: 's-violet', 'stroke-width': 4, 'stroke-linecap': 'round' }, g), tip = mk('circle', { class: 'f-violet', r: 6 }, g);
    const tag = txt(g, OX, OY + RR + 24, '', 'lb-xs');
    const COLS = 15, ROWS = 10, SX0 = 262, SDX = 26, SY0 = 66, SDY = 16;
    txt(g, SX0 + (COLS - 1) * SDX / 2, 38, 'the latest 150 checks, oldest first', 'lb-xs');
    const dots = [];
    for (let k = 0; k < COLS * ROWS; k++) dots.push(mk('circle', { class: 'track', cx: SX0 + (k % COLS) * SDX, cy: SY0 + Math.floor(k / COLS) * SDY, r: 5.5 }, g));
    mk('circle', { class: 'f-green', cx: SX0, cy: 234, r: 5.5 }, g); txt(g, SX0 + 12, 234, 'snapped back to correct', 'lb-xs', 'start');
    mk('circle', { class: 'f-heat', cx: SX0 + 200, cy: 234, r: 5.5 }, g); txt(g, SX0 + 212, 234, 'became a whole flip, then fixed', 'lb-xs', 'start');
    const R0 = mul(31), RB = mul(77), RH = mul(5);
    let hist = [], ver = 0, drawn = -1, lastE = -1, n = 0, red = 0, T = 0, outcome = false, lastOutcome = null;
    const trials = (e2, k) => { for (let i = 0; i < k; i++) { n++; if (RB() < e2) red++; } };
    return {
      step(dt) {
        const e = Number(sl.value), e2 = e * e;
        const prev = T; T += dt;
        if (prev < 0.45 && T >= 0.45) { outcome = R0() < e2; hist.push(outcome); if (hist.length > 150) hist.shift(); ver++; lastOutcome = outcome; }
        if (T >= 1.15) T = 0;
        trials(e2, 1500);
      },
      draw() {
        const e = Number(sl.value), e2 = e * e, thN = Math.asin(e);
        if (e !== lastE) { lastE = e; n = 0; red = 0; trials(e2, 20000); hist = []; for (let k = 0; k < 120; k++) hist.push(RH() < e2); ver++; }
        let th = 0, sc = 's-violet', fc = 'f-violet', tg = '';
        if (T < 0.3) { th = thN * sm(T / 0.3); tg = T > 0.02 ? 'nudge' : ''; }
        else if (T < 0.45) { th = thN; tg = 'check'; }
        else {
          const tgt = outcome ? Math.PI / 2 : 0;
          if (T < 0.62) th = lerp(thN, tgt, sm((T - 0.45) / 0.17));
          else if (T < 0.85 || !outcome) th = tgt;
          else th = lerp(Math.PI / 2, 0, sm(Math.min(1, (T - 0.85) / 0.2)));
          sc = outcome ? 's-heat' : 's-green'; fc = outcome ? 'f-heat' : 'f-green';
          tg = outcome ? (T < 0.85 ? 'whole flip' : 'fixed') : 'snapped back';
        }
        const tx = OX + RR * Math.cos(th), ty = OY - RR * Math.sin(th);
        line(arr, OX, OY, tx, ty); pos(tip, tx, ty); arr.setAttribute('class', sc); tip.setAttribute('class', fc);
        setText(tag, tg);
        if (drawn !== ver) { drawn = ver; dots.forEach((c, k) => c.setAttribute('class', k < hist.length ? (hist[k] ? 'f-heat' : 'f-green') : 'track')); }
        setText(r1, lastOutcome === null ? 'Each round, a nudge of size ε, then a check.' : lastOutcome ? 'Last check said flipped, so the nudge became a whole flip, then got fixed.' : 'Last check said not flipped, so the nudge simply vanished.');
        setText(r2, 'Over ' + fmt(n) + ' checks, ' + pctS(n ? red / n : 0) + ' became whole flips, and ε² = ' + pctS(e2) + '.');
        out.textContent = e.toFixed(2);
      }
    };
  });

  /* fig-9: the three-qubit code, start to finish */
  addAnim('fig-9', () => {
    const g = $('a9-g'), r1 = $('a9-r1'), r2 = $('a9-r2'), btns = [0, 1, 2, 3, 4].map(i => $('a9-k' + i));
    const STG = ['1 Mistake', '2 Check', '3 Look up', '4 Fix'], SXs = [84, 184, 284, 384];
    const chips = STG.map((s, i) => ({ r: mk('rect', { x: SXs[i] - 44, y: 16, width: 88, height: 26, rx: 13, 'stroke-width': 1.5 }, g), t: txt(g, SXs[i], 29, s, 'lb-xs') }));
    const QX = [140, 260, 380], QY = 118, R = 24, HX = [200, 320], HY = 196;
    const hl = HX.map((x, k) => [mk('line', { x1: x, y1: HY, x2: QX[k], y2: QY, 'stroke-width': 2 }, g), mk('line', { x1: x, y1: HY, x2: QX[k + 1], y2: QY, 'stroke-width': 2 }, g)]);
    const rings = QX.map(x => mk('circle', { class: 's-heat', cx: x, cy: QY, r: R + 8, fill: 'none', 'stroke-width': 3, opacity: 0 }, g));
    const qc = QX.map(x => mk('circle', { cx: x, cy: QY, r: R, 'stroke-width': 2.5 }, g));
    const qt = QX.map(x => txt(g, x, QY, '0', 'lb-xl'));
    QX.forEach((x, i) => txt(g, x, QY - R - 14, 'qubit ' + (i + 1), 'lb-xs'));
    const hd = HX.map(x => diamond(g, x, HY, 12, 'f-panel s-ink3'));
    HX.forEach((x, k) => txt(g, x, HY + 30, k ? 'pair 2, 3' : 'pair 1, 2', 'lb-xs'));
    const hr = HX.map(x => txt(g, x, HY + 46, '', 'lb-xs'));
    const fixA = mk('path', { class: 'f-violet', opacity: 0 }, g);
    // the lookup table
    const TX = [480, 552, 626], TR = [98, 124, 150, 176];
    txt(g, 552, 40, 'the lookup table', 'lb-xs');
    const hiRow = mk('rect', { class: 'f-violet-soft', x: 444, y: 86, width: 220, height: 24, rx: 6, opacity: 0 }, g);
    ['pair 1, 2', 'pair 2, 3', 'fix'].forEach((s, i) => txt(g, TX[i], 66, s, 'lb-xs'));
    mk('line', { class: 's-line', x1: 444, y1: 80, x2: 664, y2: 80, 'stroke-width': 1 }, g);
    const ROWS = [[0, 0, 'nothing', -1], [1, 0, 'qubit 1', 0], [1, 1, 'qubit 2', 1], [0, 1, 'qubit 3', 2]];
    ROWS.forEach((rw, i) => { txt(g, TX[0], TR[i], rw[0] ? 'different' : 'same', 'lb-xs'); txt(g, TX[1], TR[i], rw[1] ? 'different' : 'same', 'lb-xs'); txt(g, TX[2], TR[i], rw[2], 'lb-xs'); });
    const R0 = mul(21);
    let mode = 0, T = reduceMotion ? 4.3 : 0, flips = [0], after = [0, 0, 0], syn = [0, 0], row = 0, fixQ = -1, fin = [0, 0, 0], logical = false, nC = 0, nF = 0, nL = 0, counted = false;
    const plan = () => {
      flips = mode === 0 ? [Math.floor(R0() * 3)] : mode === 4 ? [0, 1] : [mode - 1];
      after = [0, 0, 0]; flips.forEach(q => { after[q] ^= 1; });
      syn = [after[0] ^ after[1], after[1] ^ after[2]];
      row = ROWS.findIndex(rw => rw[0] === syn[0] && rw[1] === syn[1]); fixQ = ROWS[row][3];
      fin = after.slice(); if (fixQ >= 0) fin[fixQ] ^= 1;
      logical = fin[0] + fin[1] + fin[2] >= 2; counted = false;
    };
    plan();
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); T = reduceMotion ? 4.3 : 0; plan(); }));
    const w = s => (s ? 'different' : 'same');
    return {
      step(dt) {
        T += dt;
        if (!counted && T >= 4.0) { counted = true; nC++; if (logical) nL++; else nF++; }
        if (T >= 5.0) { T = 0; plan(); }
      },
      draw() {
        const stage = T < 0.5 ? -1 : T < 1.5 ? 0 : T < 2.5 ? 1 : T < 3.5 ? 2 : 3;
        chips.forEach((c, i) => { c.r.setAttribute('class', i === stage ? 'f-violet-soft s-violet' : 'f-panel s-line'); c.t.setAttribute('class', i === stage ? 'lb-xs tc-violet' : 'lb-xs'); });
        const bits = T < 0.6 ? [0, 0, 0] : T < 4.0 ? after : fin;
        bits.forEach((b, i) => { qc[i].setAttribute('class', b ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice'); setText(qt[i], String(b)); });
        rings.forEach((rg, i) => op(rg, flips.includes(i) && T >= 0.5 && T < 1.2 ? 1 - (T - 0.5) / 0.7 : 0));
        const fixed = T >= 4.3, sv = fixed ? [fin[0] ^ fin[1], fin[1] ^ fin[2]] : syn;
        HX.forEach((x, k) => {
          const on = T >= 1.5, s = sv[k];
          hd[k].setAttribute('class', on ? (s ? 'f-heat s-heat' : 'f-green s-green') : 'f-panel s-ink3');
          hl[k].forEach(l => l.setAttribute('class', on ? (s ? 's-heat' : 's-green') : 's-line'));
          setText(hr[k], on ? w(s) : ''); hr[k].setAttribute('class', 'lb-xs ' + (s ? 'tc-heat' : 'tc-green'));
        });
        hiRow.setAttribute('y', TR[row] - 12); op(hiRow, T >= 2.5 ? 1 : 0);
        const showFix = T >= 3.5 && T < 4.6 && fixQ >= 0;
        if (fixQ >= 0) { const x = QX[fixQ]; fixA.setAttribute('d', `M${x - 9} 168 L${x + 9} 168 L${x} 154 Z`); }
        op(fixA, showFix ? 1 : 0);
        let m;
        if (stage < 0) m = 'The three qubits hold 000, one protected 0.';
        else if (stage === 0) m = flips.length === 1 ? 'A mistake flipped qubit ' + (flips[0] + 1) + '.' : 'Two mistakes flipped qubits 1 and 2.';
        else if (stage === 1) m = 'The helpers report ' + w(syn[0]) + ' for pair 1, 2 and ' + w(syn[1]) + ' for pair 2, 3.';
        else if (stage === 2) m = 'The table says ' + (fixQ >= 0 ? 'qubit ' + (fixQ + 1) + ' flipped.' : 'nothing happened.');
        else if (T < 4.0) m = 'Flipping qubit ' + (fixQ + 1) + ' back.';
        else m = logical ? 'All three now read 111, so the stored 0 became a 1, a logical error.' : 'All three read 000 again. Fixed, without reading the value.';
        setText(r1, m);
        setText(r2, 'Cycles ' + nC + ', fixed ' + nF + ', logical errors ' + nL + '.');
      }
    };
  });

  /* fig-10: Shor's nine-qubit code, and why 5 is the smallest */
  addAnim('fig-10', () => {
    const g = $('a10-g'), r1 = $('a10-r1'), r2 = $('a10-r2'), sl = $('a10-v'), out = $('a10-out');
    const BX = [80, 170, 260], QY = [80, 130, 180], OXs = [125, 215], OYc = 230;
    txt(g, 170, 20, 'Shor’s code, 9 qubits', 'lb-s');
    BX.forEach((x, b) => { mk('rect', { class: 'f-panel s-line', x: x - 26, y: 56, width: 52, height: 148, rx: 12, 'stroke-width': 1.5 }, g); txt(g, x, 44, 'block ' + (b + 1), 'lb-xs'); });
    OXs.forEach((x, k) => { mk('line', { class: 's-line', x1: x, y1: OYc, x2: BX[k], y2: 204, 'stroke-width': 1.5 }, g); mk('line', { class: 's-line', x1: x, y1: OYc, x2: BX[k + 1], y2: 204, 'stroke-width': 1.5 }, g); });
    const inner = BX.map(x => [105, 155].map(y => diamond(g, x, y, 6.5, 'f-panel s-ink3')));
    const outer = OXs.map(x => diamond(g, x, OYc, 8, 'f-panel s-ink3'));
    txt(g, 106, OYc, 'block checks', 'lb-xs', 'end');
    const qs = BX.map(x => QY.map(y => mk('circle', { class: 'f-surface s-ink3', cx: x, cy: y, r: 14, 'stroke-width': 2 }, g)));
    // the counting chart
    const GX = n => 392 + (n - 1) * 32, BY = 212, SC = 140 / 40;
    mk('rect', { class: 'f-ink3', x: 372, y: 31, width: 10, height: 10, rx: 2 }, g); txt(g, 388, 36, 'cases to tell apart', 'lb-xs', 'start');
    mk('rect', { class: 'f-violet', x: 512, y: 31, width: 10, height: 10, rx: 2 }, g); txt(g, 528, 36, 'answer patterns', 'lb-xs', 'start');
    mk('line', { class: 's-ink3', x1: 372, y1: BY, x2: 664, y2: BY, 'stroke-width': 1 }, g);
    const grp = [];
    for (let n = 1; n <= 9; n++) {
      const x = GX(n), C = 1 + 3 * n, P = Math.pow(2, n - 1), hc = Math.min(40, C) * SC, hp = Math.min(40, P) * SC;
      const gc = mk('rect', { class: 'f-ink3', x: x - 12, y: BY - hc, width: 11, height: hc, rx: 2 }, g);
      const gp = mk('rect', { class: 'f-violet', x: x + 1, y: BY - hp, width: 11, height: hp, rx: 2 }, g);
      const brk = P > 40 ? mk('rect', { class: 'f-surface', x: x, y: BY - hp + 8, width: 13, height: 3 }, g) : null;
      let yc = BY - hc - 9, yp = BY - hp - 9;
      if (Math.abs(yc - yp) < 13) { if (yp <= yc) yp = yc - 13; else yc = yp - 13; }
      const lc = txt(g, x - 6.5, yc, String(C), 'lb-xs'), lp = txt(g, x + 6.5, yp, String(P), 'lb-xs tc-violet');
      txt(g, x, BY + 13, String(n), 'lb-m');
      grp.push({ gc, gp, brk, lc, lp });
    }
    txt(g, 520, 242, 'qubits n', 'lb-xs');
    const R0 = mul(10);
    let T = 0, ev = null, demo = !reduceMotion, nT = 0;
    const newEv = () => { ev = { k: R0() < 0.5 ? 'X' : 'Z', b: Math.floor(R0() * 3), r: Math.floor(R0() * 3) }; };
    newEv();
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        T += dt; if (T >= 1.6) { T = 0; newEv(); }
        if (demo) { nT += dt; if (nT > 1.3) { nT = 0; sl.value = String(Number(sl.value) % 9 + 1); } }
      },
      draw() {
        const on = reduceMotion || (T >= 0.15 && T < 1.25);
        qs.forEach((col, b) => col.forEach((c, r) => c.setAttribute('class', on && ev.b === b && ev.r === r ? (ev.k === 'X' ? 'f-ice s-ice' : 'f-heat s-heat') : 'f-surface s-ink3')));
        const litIn = on && ev.k === 'X' ? (ev.r === 0 ? [0] : ev.r === 1 ? [0, 1] : [1]) : [];
        const litOut = on && ev.k === 'Z' ? (ev.b === 0 ? [0] : ev.b === 1 ? [0, 1] : [1]) : [];
        inner.forEach((pair, b) => pair.forEach((dm, k) => dm.setAttribute('class', b === ev.b && litIn.includes(k) ? 'f-ice s-ice' : 'f-panel s-ink3')));
        outer.forEach((dm, k) => dm.setAttribute('class', litOut.includes(k) ? 'f-heat s-heat' : 'f-panel s-ink3'));
        setText(r1, on ? (ev.k === 'X' ? 'A bit flip hit block ' + (ev.b + 1) + ', and checks inside that block lit up.' : 'A phase flip hit block ' + (ev.b + 1) + ', and the block checks beside it lit up.') : 'Fixed. Every check is quiet again.');
        const n = Number(sl.value), C = 1 + 3 * n, P = Math.pow(2, n - 1);
        grp.forEach((o, i) => { const s = i + 1 === n; op(o.gc, s ? 1 : 0.35); op(o.gp, s ? 1 : 0.35); op(o.lc, s ? 1 : 0); op(o.lp, s ? 1 : 0); if (o.brk) op(o.brk, s ? 1 : 0.35); });
        const k = n - 1;
        setText(r2, 'With n = ' + n + ', ' + (k === 1 ? '1 check gives ' : k + ' checks give ') + (P === 1 ? '1 answer pattern' : P + ' answer patterns') + ' for ' + C + ' cases, ' + (P >= C ? 'enough.' : 'too few.'));
        out.textContent = String(n);
      }
    };
  });

  /* fig-11: distance as a path of flips */
  addAnim('fig-11', () => {
    const g = $('a11-g'), r1 = $('a11-r1'), r2 = $('a11-r2'), btns = [0, 1, 2, 3].map(i => $('a11-k' + i)), sl = $('a11-v'), out = $('a11-out');
    const DS = [3, 5, 7, 9], PY = 132, X0 = 70, X1 = 610;
    mk('line', { class: 's-ink3', x1: 340, y1: 104, x2: 340, y2: 158, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, g);
    txt(g, 340, 170, 'halfway', 'lb-xs');
    const lay = mk('g', {}, g);
    const snap = mk('path', { fill: 'none', 'stroke-width': 2.5 }, g), head = mk('path', {}, g), snapT = txt(g, 0, 0, '', 'lb-xs');
    const mkr = mk('circle', { class: 's-violet', r: 15, fill: 'none', 'stroke-width': 3 }, g);
    const stT = txt(g, 340, 206, '', 'lb-m');
    let di = 2, d = 7, demo = !reduceMotion, T = 0, cur = Number(sl.value), stepped = false;
    const XK = k => X0 + k * (X1 - X0) / d;
    const build = () => {
      clear(lay); d = DS[di];
      mk('line', { class: 's-line', x1: X0, y1: PY, x2: X1, y2: PY, 'stroke-width': 3 }, lay);
      for (let k = 0; k <= d; k++) {
        const x = XK(k);
        if (k === 0) mk('circle', { class: 'f-green s-green', cx: x, cy: PY, r: 11 }, lay);
        else if (k === d) mk('circle', { class: 'f-gold s-gold', cx: x, cy: PY, r: 11 }, lay);
        else mk('circle', { class: 'f-panel s-ink3', cx: x, cy: PY, r: 5, 'stroke-width': 1.5 }, lay);
      }
      txt(lay, X0, PY + 30, '0'.repeat(d), 'lb-m'); txt(lay, X0, PY + 46, 'true state', 'lb-xs');
      txt(lay, X1, PY + 30, '1'.repeat(d), 'lb-m'); txt(lay, X1, PY + 46, 'other valid state', 'lb-xs');
      sl.max = String(d); if (Number(sl.value) > d) sl.value = String(d);
    };
    build();
    btns.forEach((b, i) => b.addEventListener('click', () => { di = i; pressed(btns, i); demo = false; build(); }));
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        stepped = true;
        if (demo) { T += dt; if (T > 1.4) { T = 0; sl.value = String((Number(sl.value) + 1) % (d + 1)); } }
        const t = Number(sl.value); cur += (t - cur) * Math.min(1, 9 * dt);
      },
      draw() {
        const t = Math.min(d, Number(sl.value));
        if (!stepped) cur = t; stepped = false;
        const mx = X0 + cur * (X1 - X0) / d;
        pos(mkr, mx, PY);
        setText(stT, 'state now ' + '1'.repeat(t) + '0'.repeat(d - t));
        const right = t > d - t, ex = right ? X1 : X0, good = !right;
        const show = t > 0 && t < d;
        if (show) {
          const sx = mx, sy = PY - 17, eY = PY - 14, cx = (sx + ex) / 2, cy = PY - 86;
          snap.setAttribute('d', `M${sx.toFixed(1)} ${sy} Q${cx.toFixed(1)} ${cy} ${ex} ${eY}`);
          const ux = ex - cx, uy = eY - cy, L = Math.hypot(ux, uy) || 1, nx = ux / L, ny = uy / L;
          head.setAttribute('d', `M${ex} ${eY} L${(ex - 11 * nx - 6 * ny).toFixed(1)} ${(eY - 11 * ny + 6 * nx).toFixed(1)} L${(ex - 11 * nx + 6 * ny).toFixed(1)} ${(eY - 11 * ny - 6 * nx).toFixed(1)} Z`);
          snap.setAttribute('class', good ? 's-green' : 's-heat'); head.setAttribute('class', good ? 'f-green' : 'f-heat');
          snapT.setAttribute('x', (0.25 * sx + 0.5 * cx + 0.25 * ex).toFixed(1)); snapT.setAttribute('y', (0.25 * sy + 0.5 * cy + 0.25 * eY - 12).toFixed(1));
          snapT.setAttribute('class', 'lb-xs ' + (good ? 'tc-green' : 'tc-heat')); setText(snapT, 'the decoder snaps here');
        }
        op(snap, show ? 1 : 0); op(head, show ? 1 : 0); op(snapT, show ? 1 : 0);
        if (t === 0) { setText(r1, 'No mistakes. The state is the true state.'); setText(r2, 'Nothing to fix. Distance ' + d + ' fixes up to ' + (d - 1) / 2 + '.'); }
        else if (t === d) { setText(r1, 'All ' + d + ' qubits flipped, so this is the other valid state.'); setText(r2, 'No check can notice, and the stored value has changed.'); }
        else {
          setText(r1, t + (t === 1 ? ' mistake leaves' : ' mistakes leave') + ' the state ' + t + ' from the true state and ' + (d - t) + ' from the other.');
          setText(r2, good ? 'The true state is nearer, so the fix lands in the right place.' : 'The other valid state is nearer, so the fix lands in the wrong place.');
        }
        out.textContent = String(t);
      }
    };
  });

  /* fig-12: the threshold rule as a plot */
  addAnim('fig-12', () => {
    const ax = $('a12-ax'), cv = $('a12-c'), dg = $('a12-dots'), r1 = $('a12-r1'), r2 = $('a12-r2'), sl = $('a12-v'), out = $('a12-out'), wb = $('a12-w');
    const X = d => 70 + (d - 3) / 28 * 520, Y = lg => 44 + (-lg) / 15 * 176;
    mk('line', { class: 's-ink3', x1: 70, y1: 220, x2: 600, y2: 220, 'stroke-width': 1 }, ax);
    mk('line', { class: 's-ink3', x1: 70, y1: 220, x2: 70, y2: 44, 'stroke-width': 1 }, ax);
    for (let k = 0; k <= 15; k++) mk('line', { class: 's-ink3', x1: 65, y1: Y(-k), x2: 70, y2: Y(-k), 'stroke-width': 1 }, ax);
    [0, 3, 6, 9, 12, 15].forEach(k => txt(ax, 61, Y(-k), k ? '10⁻' + sup(k) : '1', 'lb', 'end'));
    for (let d = 3; d <= 31; d += 4) txt(ax, X(d), 229, String(d), 'lb-m');
    mk('line', { class: 's-gold', x1: 70, y1: Y(-9), x2: 600, y2: Y(-9), 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, ax);
    txt(ax, 78, Y(-9) + 11, '1 in a billion', 'lb-xs', 'start');
    const dots = []; for (let d = 3; d <= 31; d += 2) dots.push(mk('circle', { class: 'f-violet', r: 5 }, dg));
    const S0 = Math.log(0.08), S1 = Math.log(1.5), P = 18;
    const f0 = (Math.log(Number(sl.value)) - S0) / (S1 - S0);
    let T = Math.acos(clamp(1 - 2 * f0, -1, 1)) / TAU * P, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    wb.addEventListener('click', () => { demo = false; sl.value = '0.467'; });
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = Math.exp(lerp(S0, S1, (1 - Math.cos(TAU * T / P)) / 2)).toFixed(3); },
      draw() {
        const r = Number(sl.value), lr = Math.log10(r), l3 = Math.log10(0.03);
        const pts = []; for (let d = 3; d <= 31.001; d += 0.25) pts.push([X(d), Y(l3 + (d + 1) / 2 * lr)]);
        cv.setAttribute('d', clipY(pts, 44, 220));
        dots.forEach((c, k) => { const d = 3 + 2 * k, y = Y(l3 + (d + 1) / 2 * lr); pos(c, X(d), clamp(y, 0, 300)); op(c, y >= 43.9 && y <= 220.1 ? 1 : 0); });
        const L = 1 / r;
        if (r < 0.995) {
          const k = Math.ceil(Math.log(1e-9 / 0.03) / Math.log(r)), dn = Math.max(3, 2 * k - 1);
          setText(r1, 'Λ = ' + fx(L, 2) + '. Each step up in distance divides failures by ' + fx(L, 2) + '.');
          setText(r2, 'Reaching 1 in a billion takes distance ' + fmt(dn) + ', or ' + fmt(2 * dn * dn - 1) + ' qubits per logical qubit.');
        } else if (r <= 1.005) {
          setText(r1, 'Λ = 1.00. At the threshold, bigger codes neither help nor hurt.');
          setText(r2, 'No code size reaches 1 in a billion here.');
        } else {
          setText(r1, 'Λ = ' + fx(L, 2) + '. Above the threshold, each step up multiplies failures by ' + fx(r, 2) + '.');
          setText(r2, 'No code size reaches 1 in a billion, because bigger codes fail more.');
        }
        out.textContent = r.toFixed(2);
      }
    };
  });

  /* fig-13: a surface code patch */
  addAnim('fig-13', () => {
    const g = $('a13-g'), rs = [1, 2, 3, 4].map(i => $('a13-r' + i)), btns = [0, 1, 2].map(i => $('a13-k' + i)), sl = $('a13-v'), out = $('a13-out');
    const DS = [3, 5, 7], CX = 210, CY = 135;
    mk('rect', { class: 'f-ice-soft s-ice', x: 420, y: 212, width: 14, height: 14, rx: 3, 'stroke-width': 1.2 }, g); txt(g, 442, 219, 'bit-flip check', 'lb-xs', 'start');
    mk('rect', { class: 'f-heat-soft s-heat', x: 420, y: 234, width: 14, height: 14, rx: 3, 'stroke-width': 1.2 }, g); txt(g, 442, 241, 'phase-flip check', 'lb-xs', 'start');
    const lay = mk('g', {}, g);
    const R0 = mul(13);
    let di = 1, d = 5, plaq = [], data = [], ex = [], ez = [], lit = [], T = 0, rq = 6;
    const newRound = () => {
      const p = Number(sl.value);
      ex = data.map(() => R0() < p); ez = data.map(() => R0() < p);
      lit = plaq.map(pq => pq.corners.reduce((s, c) => s ^ ((pq.type === 0 ? ex[c] : ez[c]) ? 1 : 0), 0) === 1);
      T = 0;
    };
    const build = () => {
      clear(lay); d = DS[di];
      const s = Math.min(60, 230 / d), x0 = CX - (d - 1) * s / 2, y0 = CY - (d - 1) * s / 2, h = s / 2;
      const P = (i, j) => [x0 + i * s, y0 + j * s], q = (i, j) => j * d + i;
      plaq = [];
      const add = (type, path, corners) => plaq.push({ el: mk('path', { d: path, 'stroke-width': 1.2 }, lay), type, corners });
      for (let i = -1; i < d; i++) for (let j = -1; j < d; j++) {
        const type = ((i + j) % 2 + 2) % 2, inI = i >= 0 && i <= d - 2, inJ = j >= 0 && j <= d - 2;
        if (inI && inJ) { const [ax, ay] = P(i, j), [bx, by] = P(i + 1, j + 1); add(type, `M${ax} ${ay} H${bx} V${by} H${ax} Z`, [q(i, j), q(i + 1, j), q(i, j + 1), q(i + 1, j + 1)]); }
        else if (inI && j === -1 && type === 1) { const [ax, ay] = P(i, 0), [bx] = P(i + 1, 0); add(type, `M${ax} ${ay} A${h} ${h} 0 0 1 ${bx} ${ay} Z`, [q(i, 0), q(i + 1, 0)]); }
        else if (inI && j === d - 1 && type === 1) { const [ax, ay] = P(i, d - 1), [bx] = P(i + 1, d - 1); add(type, `M${bx} ${ay} A${h} ${h} 0 0 1 ${ax} ${ay} Z`, [q(i, d - 1), q(i + 1, d - 1)]); }
        else if (inJ && i === -1 && type === 0) { const [ax, ay] = P(0, j), by = P(0, j + 1)[1]; add(type, `M${ax} ${by} A${h} ${h} 0 0 1 ${ax} ${ay} Z`, [q(0, j), q(0, j + 1)]); }
        else if (inJ && i === d - 1 && type === 0) { const [ax, ay] = P(d - 1, j), by = P(d - 1, j + 1)[1]; add(type, `M${ax} ${ay} A${h} ${h} 0 0 1 ${ax} ${by} Z`, [q(d - 1, j), q(d - 1, j + 1)]); }
      }
      data = [];
      rq = Math.max(4, s * 0.17);
      for (let j = 0; j < d; j++) for (let i = 0; i < d; i++) { const [x, y] = P(i, j); data.push(mk('circle', { cx: x, cy: y, r: rq, 'stroke-width': 1.5 }, lay)); }
      newRound();
    };
    build();
    btns.forEach((b, i) => b.addEventListener('click', () => { di = i; pressed(btns, i); build(); }));
    sl.addEventListener('input', () => newRound());
    return {
      step(dt) { T += dt; if (T >= 1.8) newRound(); },
      draw() {
        const on = reduceMotion || T >= 0.3;
        plaq.forEach((pq, k) => pq.el.setAttribute('class', on && lit[k] ? (pq.type === 0 ? 'f-ice s-ice' : 'f-heat s-heat') : (pq.type === 0 ? 'f-ice-soft s-ice' : 'f-heat-soft s-heat')));
        let nm = 0;
        data.forEach((c, k) => { const a = ex[k], b = ez[k]; nm += (a ? 1 : 0) + (b ? 1 : 0); c.setAttribute('class', a && b ? 'f-violet s-ink' : a ? 'f-ice-strong s-ink' : b ? 'f-heat s-ink' : 'f-surface s-ink3'); c.setAttribute('r', (a || b ? rq * 1.45 : rq).toFixed(1)); });
        const nl = lit.filter(Boolean).length;
        setText(rs[0], 'Distance ' + d);
        setText(rs[1], d * d + ' data qubits + ' + (d * d - 1) + ' checks');
        setText(rs[2], (2 * d * d - 1) + ' qubits in all, which is 2d² − 1');
        setText(rs[3], 'This round, ' + (nm === 1 ? '1 mistake lit ' : nm + ' mistakes lit ') + (nl === 1 ? '1 check.' : nl + ' checks.'));
        out.textContent = Math.round(100 * Number(sl.value)) + '%';
      }
    };
  });

  /* minimum-weight matching for a few lit checks, exact for up to 18 and greedy beyond */
  const matchUp = (pts, W) => {
    const n = pts.length, bc = pts.map(p => Math.min(p.c + 1, W - p.c));
    const dist = (a, b) => Math.abs(pts[a].c - pts[b].c) + Math.abs(pts[a].r - pts[b].r);
    if (n === 0) return [];
    if (n > 18) {
      const left = new Set(pts.map((_, i) => i)), out = [];
      while (left.size) {
        let best = Infinity, bi = -1, bj = -1;
        for (const i of left) { if (bc[i] < best) { best = bc[i]; bi = i; bj = -1; } for (const j of left) if (j > i) { const v = dist(i, j); if (v < best) { best = v; bi = i; bj = j; } } }
        out.push([bi, bj]); left.delete(bi); if (bj >= 0) left.delete(bj);
      }
      return out;
    }
    const N = 1 << n, f = new Float64Array(N), ch = new Int8Array(N);
    for (let m = 1; m < N; m++) {
      let i = 0; while (!((m >> i) & 1)) i++;
      const m1 = m & ~(1 << i);
      let best = bc[i] + f[m1], bj = -1;
      for (let j = i + 1; j < n; j++) if ((m1 >> j) & 1) { const v = dist(i, j) + f[m1 & ~(1 << j)]; if (v < best) { best = v; bj = j; } }
      f[m] = best; ch[m] = bj;
    }
    const out = []; let m = N - 1;
    while (m) { let i = 0; while (!((m >> i) & 1)) i++; const j = ch[m]; out.push([i, j]); m &= ~(1 << i); if (j >= 0) m &= ~(1 << j); }
    return out;
  };

  /* fig-14: the decoder pairs lit checks */
  addAnim('fig-14', () => {
    const g = $('a14-g'), r1 = $('a14-r1'), r2 = $('a14-r2'), sl = $('a14-v'), out = $('a14-out'), nb = $('a14-n');
    const W = 6, H = 5, NX = c => 60 + (c + 1) * 80, NY = r => 50 + 42 * r;
    const NH = H * (W + 1), NE = NH + (H - 1) * W, eH = (r, h) => r * (W + 1) + h, eV = (r, c) => NH + r * W + c;
    const ends = [];
    for (let r = 0; r < H; r++) for (let h = 0; h <= W; h++) ends[eH(r, h)] = [NX(h - 1), NY(r), NX(h), NY(r)];
    for (let r = 0; r < H - 1; r++) for (let c = 0; c < W; c++) ends[eV(r, c)] = [NX(c), NY(r), NX(c), NY(r + 1)];
    [60, 620].forEach((x, k) => { mk('line', { class: 's-ink3', x1: x, y1: 34, x2: x, y2: 234, 'stroke-width': 5, 'stroke-linecap': 'round' }, g); txt(g, x, 20, k ? 'right edge' : 'left edge', 'lb-xs'); });
    ends.forEach(e => mk('line', { class: 's-line', x1: e[0], y1: e[1], x2: e[2], y2: e[3], 'stroke-width': 1.5 }, g));
    const errL = ends.map(e => mk('line', { class: 's-heat', x1: e[0], y1: e[1], x2: e[2], y2: e[3], 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 }, g));
    const corL = ends.map(e => mk('line', { class: 's-violet', x1: e[0], y1: e[1], x2: e[2], y2: e[3], 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0 }, g));
    const nodes = [];
    for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) nodes.push(mk('circle', { cx: NX(c), cy: NY(r), r: 8, 'stroke-width': 1.8 }, g));
    const incident = (r, c) => { const a = [eH(r, c), eH(r, c + 1)]; if (r > 0) a.push(eV(r - 1, c)); if (r < H - 1) a.push(eV(r, c)); return a; };
    const R0 = mul(5), START = reduceMotion ? 3.2 : 0;
    let E = new Uint8Array(NE), C = new Uint8Array(NE), def = [], defSet = new Set(), logical = false, ne = 0, nc = 0, T = START, counted = false, nR = 0, nF = 0, nL = 0, lastP = Number(sl.value), id = 0, key = '';
    const newRound = () => {
      const p = Number(sl.value);
      E = new Uint8Array(NE); C = new Uint8Array(NE);
      for (let e = 0; e < NE; e++) E[e] = R0() < p ? 1 : 0;
      def = []; defSet = new Set();
      for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { let k = 0; for (const e of incident(r, c)) k ^= E[e]; if (k) { def.push({ r, c }); defSet.add(r * W + c); } }
      for (const [i, j] of matchUp(def, W)) {
        const a = def[i];
        if (j < 0) { if (a.c + 1 <= W - a.c) { for (let h = 0; h <= a.c; h++) C[eH(a.r, h)] ^= 1; } else { for (let h = a.c + 1; h <= W; h++) C[eH(a.r, h)] ^= 1; } }
        else { const b = def[j]; for (let h = Math.min(a.c, b.c) + 1; h <= Math.max(a.c, b.c); h++) C[eH(a.r, h)] ^= 1; for (let r = Math.min(a.r, b.r); r < Math.max(a.r, b.r); r++) C[eV(r, b.c)] ^= 1; }
      }
      let par = 0; for (let r = 0; r < H; r++) par ^= E[eH(r, 0)] ^ C[eH(r, 0)];
      logical = par === 1; ne = E.reduce((s, v) => s + v, 0); nc = C.reduce((s, v) => s + v, 0);
      counted = false; T = START; id++;
    };
    newRound();
    nb.addEventListener('click', () => newRound());
    return {
      step(dt) {
        T += dt;
        if (!counted && T >= 3.0) { counted = true; nR++; if (logical) nL++; else nF++; }
        if (T >= 6.4) newRound();
      },
      draw() {
        const p = Number(sl.value);
        if (p !== lastP) { lastP = p; nR = 0; nF = 0; nL = 0; newRound(); }
        const ph = T < 0.3 ? 0 : T < 1.5 ? 1 : T < 3.0 ? 2 : 3, k2 = id + ':' + ph;
        if (k2 !== key) {
          key = k2;
          nodes.forEach((nd, i) => nd.setAttribute('class', ph >= 1 && defSet.has(i) ? 'f-heat s-heat' : 'f-panel s-ink3'));
          errL.forEach((l, e) => op(l, ph >= 3 && E[e] ? 0.8 : 0));
          corL.forEach((l, e) => op(l, ph >= 2 && C[e] ? 1 : 0));
        }
        const nd = def.length;
        if (ph === 0) setText(r1, 'A new round begins.');
        else if (ph === 1) setText(r1, nd ? nd + (nd === 1 ? ' check lit up.' : ' checks lit up.') + ' The mistakes behind them stay hidden.' : 'No checks lit up this round.');
        else if (ph === 2) setText(r1, nd ? 'The guess uses ' + nc + (nc === 1 ? ' link' : ' links') + ', the shortest way to pair every lit check.' : 'Nothing to pair this round.');
        else setText(r1, 'Revealed. ' + (logical ? 'Guess plus mistakes cross edge to edge, a logical error.' : 'Guess plus mistakes never cross edge to edge. Fixed.'));
        setText(r2, 'Rounds ' + nR + ', fixed ' + nF + ', logical errors ' + nL + ', at a mistake rate of ' + Math.round(100 * p) + '%.');
        out.textContent = Math.round(100 * p) + '%';
      }
    };
  });

  /* fig-15: changes in space and time */
  addAnim('fig-15', () => {
    const g = $('a15-g'), r1 = $('a15-r1'), r2 = $('a15-r2'), bd = $('a15-d'), bm = $('a15-m');
    const NC = 8, NT = 8, X = c => 110 + 58 * c, Y = t => 220 - 24 * t;
    for (let c = 0; c < NC; c++) for (let t = 0; t < NT; t++) mk('circle', { class: 'f-ink3', cx: X(c), cy: Y(t), r: 2.5, opacity: 0.5 }, g);
    for (let t = 0; t < NT; t++) txt(g, 88, Y(t), 'round ' + (t + 1), 'lb-xs', 'end');
    for (let c = 0; c < NC; c++) txt(g, X(c), 240, String(c + 1), 'lb-m');
    txt(g, 88, 240, 'check', 'lb-xs', 'end');
    mk('line', { class: 's-ink3', x1: 28, y1: 222, x2: 28, y2: 58, 'stroke-width': 1.5 }, g);
    mk('path', { class: 'f-ink3', d: 'M22 62 L34 62 L28 50 Z' }, g);
    txt(g, 28, 38, 'time', 'lb-xs');
    // legend
    mk('line', { class: 's-violet', x1: 548, y1: 96, x2: 572, y2: 96, 'stroke-width': 3 }, g);
    mk('circle', { class: 'f-heat', cx: 548, cy: 96, r: 5 }, g); mk('circle', { class: 'f-heat', cx: 572, cy: 96, r: 5 }, g);
    txt(g, 582, 90, 'data mistake', 'lb-xs', 'start'); txt(g, 582, 106, 'across space', 'lb-xs', 'start');
    mk('line', { class: 's-violet', x1: 560, y1: 146, x2: 560, y2: 170, 'stroke-width': 3 }, g);
    mk('circle', { class: 'f-heat', cx: 560, cy: 146, r: 5 }, g); mk('circle', { class: 'f-heat', cx: 560, cy: 170, r: 5 }, g);
    txt(g, 582, 150, 'check glitch', 'lb-xs', 'start'); txt(g, 582, 166, 'across time', 'lb-xs', 'start');
    const lay = mk('g', {}, g);
    const R0 = mul(8), evs = [];
    let demo = !reduceMotion, T = 0, last = null;
    const cellsOf = e => (e.k === 'd' ? [[e.q - 1, e.t], [e.q, e.t]] : [[e.c, e.t], [e.c, e.t + 1]]);
    const add = kind => {
      const used = new Set(); evs.forEach(e => cellsOf(e).forEach(([c, t]) => { for (let dc = -1; dc <= 1; dc++) for (let dt = -1; dt <= 1; dt++) used.add((c + dc) + ',' + (t + dt)); }));
      let e = null;
      for (let tries = 0; tries < 40 && !e; tries++) {
        const cand = kind === 'd' ? { k: 'd', q: 1 + Math.floor(R0() * (NC - 1)), t: Math.floor(R0() * NT) } : { k: 'g', c: Math.floor(R0() * NC), t: Math.floor(R0() * (NT - 1)) };
        if (cellsOf(cand).every(([c, t]) => !used.has(c + ',' + t))) e = cand;
      }
      if (!e) { const old = evs.shift(); if (old) lay.removeChild(old.g); return add(kind); }
      const [[c1, t1], [c2, t2]] = cellsOf(e), gr = mk('g', {}, lay);
      e.ln = mk('line', { class: 's-violet', x1: X(c1), y1: Y(t1), x2: X(c1), y2: Y(t1), 'stroke-width': 3.5, 'stroke-linecap': 'round' }, gr);
      e.d1 = mk('circle', { class: 'f-heat', cx: X(c1), cy: Y(t1), r: 0 }, gr); e.d2 = mk('circle', { class: 'f-heat', cx: X(c2), cy: Y(t2), r: 0 }, gr);
      e.lab = e.k === 'd' ? txt(gr, (X(c1) + X(c2)) / 2, Y(t1) - 13, 'mistake', 'lb-xs tc-violet') : txt(gr, X(c1) + 12, (Y(t1) + Y(t2)) / 2, 'glitch', 'lb-xs tc-violet', 'start');
      e.g = gr; e.age = reduceMotion ? 1.2 : 0; e.p = [X(c1), Y(t1), X(c2), Y(t2)];
      evs.push(e); last = e;
    };
    add('d'); add('g'); evs.forEach(e => { e.age = 1.4; });
    bd.addEventListener('click', () => { demo = false; add('d'); });
    bm.addEventListener('click', () => { demo = false; add('g'); });
    return {
      step(dt) {
        evs.forEach(e => { e.age += dt; });
        while (evs.length && evs[0].age > 9) { lay.removeChild(evs[0].g); evs.shift(); }
        if (demo) { T += dt; if (T > 2) { T = 0; add(R0() < 0.5 ? 'd' : 'g'); } }
      },
      draw() {
        evs.forEach(e => {
          const a = e.age, rr = 6.5 * sm(clamp(a / 0.3, 0, 1)), f = sm(clamp((a - 0.5) / 0.5, 0, 1)), fade = 1 - clamp((a - 8) / 1, 0, 1);
          e.d1.setAttribute('r', rr.toFixed(2)); e.d2.setAttribute('r', rr.toFixed(2));
          const [x1, y1, x2, y2] = e.p; line(e.ln, x1, y1, lerp(x1, x2, f), lerp(y1, y2, f));
          op(e.lab, f); op(e.g, fade);
        });
        if (!last) { setText(r1, 'No changes yet.'); }
        else if (last.k === 'd') setText(r1, 'A data mistake between checks ' + last.q + ' and ' + (last.q + 1) + ' in round ' + (last.t + 1) + ' made two changes side by side.');
        else setText(r1, 'A glitch at check ' + (last.c + 1) + ' made two changes, in rounds ' + (last.t + 1) + ' and ' + (last.t + 2) + '.');
        setText(r2, 'The decoder joins each pair with the shortest line, across space or across time.');
      }
    };
  });

  /* fig-16: a magic state factory, 15 in and 1 out */
  addAnim('fig-16', () => {
    const g = $('a16-g'), r1 = $('a16-r1'), r2 = $('a16-r2'), sl = $('a16-v'), out = $('a16-out');
    const GX = [60, 95, 130, 165, 200], GY = [80, 130, 180], BXc = 330, BYc = 130;
    txt(g, 130, 44, 'a batch of 15 inputs', 'lb-xs');
    mk('rect', { class: 'f-panel s-ink3', x: 260, y: 92, width: 140, height: 76, rx: 12, 'stroke-width': 1.5 }, g);
    txt(g, BXc, 110, 'checking circuit', 'lb-xs');
    const verdict = txt(g, BXc, 144, '', 'lb-s');
    mk('line', { class: 's-line', x1: 400, y1: BYc, x2: 450, y2: BYc, 'stroke-width': 2 }, g);
    mk('line', { class: 's-line', x1: BXc, y1: 168, x2: BXc, y2: 200, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g);
    mk('circle', { class: 's-line', cx: 470, cy: BYc, r: 17, fill: 'none', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, g);
    txt(g, 470, 100, 'output', 'lb-xs');
    mk('path', { class: 'f-panel s-ink3', d: 'M300 204 L360 204 L354 238 L306 238 Z', 'stroke-width': 1.5 }, g);
    txt(g, 372, 222, 'bin', 'lb-xs', 'start');
    const ins = []; for (let k = 0; k < 15; k++) ins.push(mk('circle', { r: 9, 'stroke-width': 1.5 }, g));
    const outD = mk('circle', { r: 14, 'stroke-width': 2 }, g);
    const CL = ['batches checked', 'share that passed', 'faulty outputs', '35p³ predicts'], cv = [];
    CL.forEach((s, i) => { txt(g, 524, 56 + 48 * i, s, 'lb-xs', 'start'); cv.push(txt(g, 524, 74 + 48 * i, '', 'lb-m', 'start')); });
    const RV = mul(41), RB = mul(9);
    let T = 0, faults = [], xr = 0, nf = 0, acc = false, bad = false, n = 0, nAcc = 0, nBad = 0, lastP = -1;
    const newBatch = p => { faults = []; xr = 0; nf = 0; for (let i = 1; i <= 15; i++) { const f = RV() < p; faults.push(f); if (f) { xr ^= i; nf++; } } acc = xr === 0; bad = acc && (nf & 1) === 1; };
    const batches = (p, k) => { for (let b = 0; b < k; b++) { let x = 0, c = 0; for (let i = 1; i <= 15; i++) if (RB() < p) { x ^= i; c++; } n++; if (x === 0) { nAcc++; if (c & 1) nBad++; } } };
    newBatch(Number(sl.value));
    if (reduceMotion) T = 1.4;
    return {
      step(dt) { const p = Number(sl.value); T += dt; if (T >= 1.9) { T = 0; newBatch(p); } batches(p, 1200); },
      draw() {
        const p = Number(sl.value);
        if (p !== lastP) { lastP = p; n = 0; nAcc = 0; nBad = 0; batches(p, 30000); }
        const fIn = sm(clamp((T - 0.25) / 0.45, 0, 1)), appear = clamp(T / 0.25, 0, 1);
        ins.forEach((c, k) => {
          const gx = GX[k % 5], gy = GY[Math.floor(k / 5)], jx = BXc - 40 + (k % 5) * 20, jy = BYc - 14 + Math.floor(k / 5) * 14;
          let x = lerp(gx, jx, fIn), y = lerp(gy, jy, fIn), r = lerp(9, 3.5, fIn), o = appear;
          if (T >= 0.7 && T < 1.0) o = 0;
          if (T >= 1.0) { if (acc) o = 0; else { const fd = sm(clamp((T - 1.0) / 0.5, 0, 1)); x = lerp(BXc - 18 + (k % 5) * 9, BXc - 18 + (k % 5) * 9, fd); y = lerp(176, 222 - Math.floor(k / 5) * 7, fd); r = 3; o = 1; } }
          pos(c, x, y); c.setAttribute('r', r.toFixed(2)); op(c, o);
          c.setAttribute('class', faults[k] ? 'f-heat s-heat' : 'f-violet-soft s-violet');
        });
        const fo = sm(clamp((T - 1.0) / 0.4, 0, 1));
        pos(outD, lerp(404, 470, fo), BYc); op(outD, acc && T >= 1.0 ? 1 : 0);
        outD.setAttribute('class', bad ? 'f-heat s-heat' : 'f-violet s-violet');
        setText(verdict, T < 0.7 ? '' : T < 0.85 ? 'checking' : acc ? 'all quiet' : 'complaint');
        verdict.setAttribute('class', 'lb-s ' + (T < 0.85 ? '' : acc ? 'tc-green' : 'tc-heat'));
        setText(cv[0], fmt(n)); setText(cv[1], pctS(n ? nAcc / n : 0));
        setText(cv[2], nBad ? sciWords(nBad / nAcc) : 'none yet'); setText(cv[3], sciWords(35 * p * p * p));
        let m;
        if (T < 0.85) m = 'A new batch of 15 goes in, with ' + (nf === 0 ? 'no faulty inputs.' : nf === 1 ? '1 faulty input.' : nf + ' faulty inputs.');
        else if (!acc) m = 'With ' + (nf === 1 ? '1 fault' : nf + ' faults') + ', a check complained, so this batch went in the bin.';
        else if (nf === 0) m = 'No faults, so the batch passed with a clean output.';
        else m = bad ? 'These ' + nf + ' faults formed a sneaky group, so a faulty output got through.' : 'These ' + nf + ' faults cancel out, so the output is still clean.';
        setText(r1, m);
        setText(r2, nBad ? 'Inputs fail ' + pctS(p) + ' of the time, and passed outputs about ' + fmt(sig(p / (nBad / nAcc), 2)) + ' times less often.' : 'No faulty outputs yet among ' + fmt(nAcc) + ' passed batches.');
        out.textContent = (100 * p).toFixed(1) + '%';
      }
    };
  });

  /* fig-17: what protection costs */
  addAnim('fig-17', () => {
    const g = $('a17-g'), r1 = $('a17-r1'), r2 = $('a17-r2'), sp = $('a17-p'), st = $('a17-t'), sk = $('a17-k'), po = $('a17-po'), to = $('a17-to'), ko = $('a17-ko');
    const bigW = v => v < 1e6 ? fmt(sig(v, 2)) : v < 1e9 ? sig(v / 1e6, 2) + ' million' : v < 1e12 ? sig(v / 1e9, 2) + ' billion' : v < 1e15 ? sig(v / 1e12, 2) + ' trillion' : sig(v / 1e15, 2) + ' quadrillion';
    const lay = mk('g', {}, g), PCX = 170, PCY = 126;
    const note = txt(g, PCX, 240, '', 'lb-xs');
    const LBL = ['distance needed', 'physical qubits per logical qubit', '', 'magic state factories come on top'];
    const lab = LBL.map((s, i) => txt(g, 380, [42, 102, 162, 222][i], s, 'lb-xs', 'start'));
    const val = [0, 1, 2].map(i => txt(g, 380, [68, 128, 188][i], '', 'lb-xl', 'start'));
    let builtD = -1, demo = !reduceMotion;
    const S0 = 2.3, S1 = 5, P = 20, f0 = (Number(sp.value) - S0) / (S1 - S0);
    let T = Math.acos(clamp(1 - 2 * f0, -1, 1)) / TAU * P;
    [sp, st, sk].forEach(s => s.addEventListener('input', () => { demo = false; }));
    const drawPatch = d => {
      clear(lay); builtD = d;
      if (d <= 21) {
        const s = 9.5, x0 = PCX - (d - 1) * s / 2, y0 = PCY - (d - 1) * s / 2;
        for (let i = -1; i < d; i++) for (let j = -1; j < d; j++) {
          const type = ((i + j) % 2 + 2) % 2, inI = i >= 0 && i <= d - 2, inJ = j >= 0 && j <= d - 2;
          const ok = (inI && inJ) || (inI && (j === -1 || j === d - 1) && type === 1) || (inJ && (i === -1 || i === d - 1) && type === 0);
          if (ok) mk('circle', { class: 'f-violet', cx: x0 + (i + 0.5) * s, cy: y0 + (j + 0.5) * s, r: 1.9 }, lay);
        }
        for (let j = 0; j < d; j++) for (let i = 0; i < d; i++) mk('circle', { class: 'f-ice-strong', cx: x0 + i * s, cy: y0 + j * s, r: 2.6 }, lay);
        setText(note, d <= 5 ? 'one dot per qubit' : 'blue dots for data, purple for checks');
      } else {
        const S = 192, x0 = PCX - S / 2, y0 = PCY - S / 2;
        mk('rect', { class: 'f-ice-soft s-ice', x: x0, y: y0, width: S, height: S, rx: 4, 'stroke-width': 1.5 }, lay);
        for (let k = 1; k < d - 1; k++) { const o = k * S / (d - 1); mk('line', { class: 's-ice', x1: x0 + o, y1: y0, x2: x0 + o, y2: y0 + S, 'stroke-width': 0.6, opacity: 0.6 }, lay); mk('line', { class: 's-ice', x1: x0, y1: y0 + o, x2: x0 + S, y2: y0 + o, 'stroke-width': 0.6, opacity: 0.6 }, lay); }
        setText(note, 'too many to draw, so shown as a grid');
      }
    };
    return {
      step(dt) { if (!demo) return; T += dt; sp.value = (S0 + (S1 - S0) * (1 - Math.cos(TAU * T / P)) / 2).toFixed(2); },
      draw() {
        const p = Math.pow(10, -Number(sp.value)), tv = Number(st.value), tgt = Math.pow(10, -tv), N = sig(Math.pow(10, Number(sk.value)), 2), r = p / 0.01;
        po.textContent = '1 in ' + bigW(1 / p); to.textContent = '1 in 10' + sup(tv); ko.textContent = fmt(N);
        if (r >= 1) { clear(lay); builtD = -1; val.forEach(v => setText(v, '')); setText(r1, 'This error rate is above the 1% threshold, so no code size works.'); setText(r2, 'Bigger codes would fail more often.'); return; }
        const k = Math.max(2, Math.ceil(Math.log(tgt / 0.03) / Math.log(r))), d = 2 * k - 1, per = 2 * d * d - 1, tot = N * per, got = 0.03 * Math.pow(r, k);
        if (d !== builtD) drawPatch(d);
        setText(val[0], String(d)); setText(val[1], fmt(per)); setText(val[2], tot < 1e6 ? fmt(tot) : tot < 1e9 ? sig(tot / 1e6, 3) + ' million' : sig(tot / 1e9, 3) + ' billion');
        setText(lab[2], 'total for ' + fmt(N) + ' logical qubits');
        const L = 1 / r, Lw = L >= 1000 ? fmt(sig(L, 2)) : String(sig(L, 2));
        setText(r1, 'At 1 in ' + bigW(1 / p) + ' per operation, Λ = ' + Lw + ', so failures shrink ' + Lw + ' times per step.');
        setText(r2, 'Distance ' + d + ' fails about 1 in ' + bigW(1 / got) + ' rounds, within the target.');
      }
    };
  });

  /* fig-18: wiring decides the code */
  addAnim('fig-18', () => {
    const g = $('a18-g'), r1 = $('a18-r1'), r2 = $('a18-r2'), btns = [0, 1].map(i => $('a18-k' + i));
    const GXs = [[60, 120, 180, 240], [300, 360, 420, 480]], GYs = [74, 122, 170, 218];
    txt(g, 150, 40, 'neighbors only', 'lb-s'); txt(g, 390, 40, 'with long links', 'lb-s');
    const grids = [0, 1].map(k => mk('g', {}, g));
    const links = [[], []];
    const P = (k, c, r) => [GXs[k][c], GYs[r]];
    for (let k = 0; k < 2; k++) for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      if (c < 3) links[k].push({ a: P(k, c, r), b: P(k, c + 1, r), q: null });
      if (r < 3) links[k].push({ a: P(k, c, r), b: P(k, c, r + 1), q: null });
    }
    const LONG = [[[0, 0], [3, 1]], [[0, 1], [2, 3]], [[1, 0], [3, 3]], [[0, 3], [3, 2]], [[1, 2], [3, 0]]];
    LONG.forEach(([u, v]) => { const a = P(1, u[0], u[1]), b = P(1, v[0], v[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); links[1].push({ a, b, q: [mx - dy / L * 26, my + dx / L * 26], long: true }); });
    links.forEach((ls, k) => ls.forEach(l => { if (l.q) mk('path', { class: 's-violet', d: `M${l.a[0]} ${l.a[1]} Q${l.q[0].toFixed(1)} ${l.q[1].toFixed(1)} ${l.b[0]} ${l.b[1]}`, fill: 'none', 'stroke-width': 2, opacity: 0.75 }, grids[k]); else mk('line', { class: 's-line', x1: l.a[0], y1: l.a[1], x2: l.b[0], y2: l.b[1], 'stroke-width': 2 }, grids[k]); }));
    for (let k = 0; k < 2; k++) for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) mk('circle', { class: 'f-ice-soft s-ice', cx: GXs[k][c], cy: GYs[r], r: 9, 'stroke-width': 2 }, grids[k]);
    // bars
    txt(g, 592, 26, 'qubits for 12 logical qubits', 'lb-xs'); txt(g, 592, 42, 'at distance 12', 'lb-xs');
    const BY = 218, bars = [[555, 3444, 'surface'], [628, 288, 'gross code']].map(([x, v, nm]) => { const h = 150 * v / 3444; const b = mk('rect', { class: v > 1000 ? 'f-ink3' : 'f-violet', x: x - 20, y: BY - h, width: 40, height: h, rx: 3 }, g); const tv = txt(g, x, BY - h - 11, fmt(v), 'lb-m'); txt(g, x, BY + 13, nm, 'lb-xs'); return { b, tv }; });
    mk('line', { class: 's-ink3', x1: 524, y1: BY, x2: 664, y2: BY, 'stroke-width': 1 }, g);
    const pulses = [0, 1, 2, 3, 4, 5].map(() => ({ el: mk('circle', { class: 'f-violet', r: 4.5 }, g), l: null, t: 0, sp: 1 }));
    const R0 = mul(18);
    let sel = 0, demo = !reduceMotion, T = 0;
    const pick = pu => { const ls = links[sel], longs = ls.filter(l => l.long); pu.l = sel === 1 && longs.length && R0() < 0.6 ? longs[Math.floor(R0() * longs.length)] : ls[Math.floor(R0() * ls.length)]; pu.t = -R0() * 0.6; pu.sp = pu.l.long ? 0.8 : 1.4; };
    pulses.forEach(pick);
    btns.forEach((b, i) => b.addEventListener('click', () => { sel = i; pressed(btns, i); demo = false; pulses.forEach(pick); }));
    return {
      step(dt) {
        if (demo) { T += dt; if (T > 4.5) { T = 0; sel = 1 - sel; pressed(btns, sel); pulses.forEach(pick); } }
        pulses.forEach(pu => { pu.t += dt * pu.sp; if (pu.t >= 1) pick(pu); });
      },
      draw() {
        grids.forEach((gr, k) => op(gr, k === sel ? 1 : 0.3));
        bars.forEach((o, k) => { op(o.b, k === sel ? 1 : 0.4); op(o.tv, k === sel ? 1 : 0.5); });
        pulses.forEach(pu => {
          const t = clamp(pu.t, 0, 1), l = pu.l; let x, y;
          if (l.q) { const u = 1 - t; x = u * u * l.a[0] + 2 * u * t * l.q[0] + t * t * l.b[0]; y = u * u * l.a[1] + 2 * u * t * l.q[1] + t * t * l.b[1]; } else { x = lerp(l.a[0], l.b[0], t); y = lerp(l.a[1], l.b[1], t); }
          pos(pu.el, x, y); op(pu.el, pu.t < 0 ? 0 : Math.sin(Math.PI * t) * 0.9 + 0.1);
        });
        setText(r1, sel === 0 ? 'Neighbors only. Each check reaches only qubits right beside it.' : 'With long links. Some checks reach across the chip.');
        setText(r2, sel === 0 ? 'A distance-12 surface code needs 287 qubits per logical qubit, so 3,444 for 12.' : 'IBM’s gross code holds 12 logical qubits in 288 qubits, about 12 times fewer.');
      }
    };
  });

  /* fig-19: hidden mistakes against erasures */
  addAnim('fig-19', () => {
    const g = $('a19-g'), r1 = $('a19-r1'), r2 = $('a19-r2'), btns = [0, 1].map(i => $('a19-k' + i)), sl = $('a19-v'), out = $('a19-out');
    const QX = [160, 250, 340, 430, 520], QY = 100, R = 28, BX = 340, BYb = 190;
    const lines = QX.map(x => mk('line', { class: 's-line', x1: x, y1: QY + R + 4, x2: BX + (x - BX) * 0.25, y2: BYb - 24, 'stroke-width': 2 }, g));
    const rings = QX.map(x => mk('circle', { class: 's-heat', cx: x, cy: QY, r: R + 7, fill: 'none', 'stroke-width': 3 }, g));
    const qc = QX.map(x => mk('circle', { cx: x, cy: QY, r: R, 'stroke-width': 2.5 }, g));
    const qt = QX.map(x => txt(g, x, QY, '0', 'lb-xl'));
    QX.forEach((x, i) => txt(g, x, QY - R - 16, 'qubit ' + (i + 1), 'lb-xs'));
    const box = mk('rect', { x: BX - 120, y: BYb - 24, width: 240, height: 48, rx: 12, 'stroke-width': 2 }, g);
    const bt = txt(g, BX, BYb - 7, '', 'lb-s'), bs = txt(g, BX, BYb + 11, '', 'lb-xs');
    const R0 = mul(3);
    let mode = 0, set = [], demo = !reduceMotion, T = 0, lastKey = '';
    const shuffle = () => { const a = [0, 1, 2, 3, 4]; for (let i = 4; i > 0; i--) { const j = Math.floor(R0() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const reroll = () => { set = shuffle().slice(0, Number(sl.value)); };
    reroll();
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); demo = false; reroll(); }));
    sl.addEventListener('input', () => { demo = false; reroll(); });
    return {
      step(dt) {
        if (!demo) return; T += dt;
        if (T > 2.3) { T = 0; let t = Number(sl.value) + 1; if (t > 4) { t = 0; mode = 1 - mode; pressed(btns, mode); } sl.value = String(t); reroll(); }
      },
      draw() {
        const t = Number(sl.value), hit = i => set.includes(i);
        if (set.length !== t) reroll();
        QX.forEach((x, i) => {
          const h = hit(i);
          if (mode === 0) { qc[i].setAttribute('class', h ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice'); qc[i].removeAttribute('stroke-dasharray'); setText(qt[i], h ? '1' : '0'); op(rings[i], h ? 1 : 0); op(lines[i], 1); }
          else { qc[i].setAttribute('class', h ? 'f-panel s-ink3' : 'f-ice-soft s-ice'); if (h) qc[i].setAttribute('stroke-dasharray', '5 4'); else qc[i].removeAttribute('stroke-dasharray'); setText(qt[i], h ? '?' : '0'); op(rings[i], 0); op(lines[i], h ? 0.15 : 1); }
        });
        const zeros = 5 - t, ones = t;
        if (mode === 0) {
          const res = ones > zeros ? 1 : 0, ok = res === 0;
          box.setAttribute('class', ok ? 'f-green-soft s-green' : 'f-heat-soft s-heat');
          setText(bt, 'the vote says ' + res); bt.setAttribute('class', 'lb-s ' + (ok ? 'tc-green' : 'tc-heat'));
          setText(bs, zeros + (zeros === 1 ? ' vote' : ' votes') + ' for 0, ' + ones + ' for 1');
          setText(r1, cap1(zeros === 1 ? 'one says 0' : NUMW[zeros] + ' say 0') + ' and ' + (ones === 0 ? 'none say 1' : ones === 1 ? 'one says 1' : NUMW[ones] + ' say 1') + ', so the vote says ' + res + '.');
          setText(r2, ok ? 'Right. A distance-5 code fixes up to 2 hidden mistakes.' : 'Wrong. ' + cap1(NUMW[t]) + ' hidden mistakes outvote the rest.');
        } else {
          box.setAttribute('class', 'f-green-soft s-green');
          setText(bt, 'the answer is 0'); bt.setAttribute('class', 'lb-s tc-green');
          setText(bs, t ? 'ignores ' + t + ' marked, reads ' + (5 - t) + ' clean' : 'reads all 5');
          setText(r1, t === 0 ? 'No erasures. All five say 0, so the answer is 0.' : 'The decoder ignores the ' + t + ' marked ' + (t === 1 ? 'qubit' : 'qubits') + ' and reads 0 from the other ' + (5 - t) + '.');
          setText(r2, 'Right. A distance-5 code fixes up to 4 erasures.');
        }
        out.textContent = String(t);
      }
    };
  });

  /* fig-20: the ladder of milestones */
  addAnim('fig-20', () => {
    const g = $('a20-g'), rs = [1, 2, 3, 4].map(i => $('a20-r' + i));
    const RY = [220, 184, 148, 112, 76, 40], XL = 64, XR = 320;
    const RUNGS = [
      ['Detect mistakes', 'First small tests ran in 1998.', 'Nearly every platform does it now.', 'Spotting mistakes is easier than fixing them.'],
      ['Beat break-even', 'Yale, 2023, a GKP qubit, 2.27 times', 'Google, 2024, a surface code, 2.4 times', 'A protected qubit outlasts its best part.'],
      ['Bigger code, fewer failures', 'Google, Dec 2024, 2.14 times per step', 'Harvard-led team, Nov 2025, neutral atoms', 'The sign of working below the threshold.'],
      ['Protected operations win', 'Quantinuum, 2026, about 4 times', 'better than unprotected operations', 'Reported in a preprint.'],
      ['Logical magic states', 'QuEra and Harvard, Jul 2025, distilled', 'Google, Oct 2026, cultivated, 99.99%', 'The ingredient for T gates.'],
      ['A long, useful program', 'Nobody yet, as of October 2026.', 'Roadmaps point to around 2029.', 'This rung stays gray for now.']
    ];
    mk('line', { class: 's-ink3', x1: XL, y1: 22, x2: XL, y2: 238, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    mk('line', { class: 's-ink3', x1: XR, y1: 22, x2: XR, y2: 238, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    const rung = RY.map((y, i) => { const r = mk('rect', { x: XL + 6, y: y - 13, width: XR - XL - 12, height: 26, rx: 6, 'stroke-width': 1.5 }, g); const t = txt(g, (XL + XR) / 2, y, RUNGS[i][0], 'lb-xs'); txt(g, XL - 16, y, String(i + 1), 'lb-m'); return { r, t }; });
    rung[5].r.setAttribute('stroke-dasharray', '5 4');
    const mkr = mk('circle', { class: 'f-violet', r: 9 }, g);
    let k = 0, T = 0, y = RY[0];
    return {
      step(dt) { T += dt; if (T > 2.6) { T = 0; k = (k + 1) % 6; } y += (RY[k] - y) * Math.min(1, 7 * dt); },
      draw() {
        if (reduceMotion) y = RY[k];
        pos(mkr, XR + 22, y);
        rung.forEach((o, i) => {
          const top = i === 5, cls = top ? 'f-panel s-line' : i === k ? 'f-violet-soft s-violet' : i < k ? 'f-green-soft s-green' : 'f-panel s-line';
          o.r.setAttribute('class', cls); o.t.setAttribute('class', 'lb-xs' + (top ? '' : i === k ? ' tc-violet' : ''));
        });
        const R = RUNGS[k];
        setText(rs[0], 'Rung ' + (k + 1) + ', ' + R[0].charAt(0).toLowerCase() + R[0].slice(1));
        setText(rs[1], R[1]); setText(rs[2], R[2]); setText(rs[3], R[3]);
      }
    };
  });


  /* helpers for the error-source figures */
  const bigNum = v => v < 1e6 ? fmt(sig(v, 2)) : v < 1e9 ? sig(v / 1e6, 2) + ' million' : v < 1e12 ? sig(v / 1e9, 2) + ' billion' : sig(v / 1e12, 2) + ' trillion';
  const erfc = x => { const z = Math.abs(x), t = 1 / (1 + 0.5 * z); const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; };
  const Phi = x => 0.5 * erfc(-x / Math.SQRT2);
  const tempW = T => T < 0.995 ? sig(T * 1000, 2) + ' mK' : sig(T, 2) + ' K';
  const usW = v => v < 999.5 ? sig(v, 2) + ' µs' : sig(v / 1000, 2) + ' ms';
  const plotAxes = (g, x0, x1, y0, y1) => { mk('line', { class: 's-ink3', x1: x0, y1: y0, x2: x1, y2: y0, 'stroke-width': 1 }, g); mk('line', { class: 's-ink3', x1: x0, y1: y0, x2: x0, y2: y1, 'stroke-width': 1 }, g); };

  /* fig-e1: energy leaks away */
  addAnim('fig-e1', () => {
    const g = $('e1-g'), r1 = $('e1-r1'), r2 = $('e1-r2'), sl = $('e1-v'), out = $('e1-out'), nb = $('e1-n');
    const NQ = 60, COLS = 10, GX0 = 56, GY0 = 74, GS = 20;
    txt(g, GX0 + (COLS - 1) * GS / 2, 40, '60 qubits that started in 1', 'lb-xs');
    const qs = []; for (let k = 0; k < NQ; k++) qs.push(mk('circle', { cx: GX0 + (k % COLS) * GS, cy: GY0 + Math.floor(k / COLS) * GS, r: 7, 'stroke-width': 1.5 }, g));
    mk('circle', { class: 'f-gold-soft s-gold', cx: GX0, cy: 208, r: 6, 'stroke-width': 1.5 }, g); txt(g, GX0 + 12, 208, 'still 1', 'lb-xs', 'start');
    mk('circle', { class: 'f-ice-soft s-ice', cx: GX0 + 90, cy: 208, r: 6, 'stroke-width': 1.5 }, g); txt(g, GX0 + 102, 208, 'dropped to 0', 'lb-xs', 'start');
    const PX0 = 320, PX1 = 650, PY0 = 220, PY1 = 50, TMAX = 300;
    const X = t => PX0 + t / TMAX * (PX1 - PX0), Y = f => PY0 - f * (PY0 - PY1);
    plotAxes(g, PX0, PX1, PY0, PY1);
    [0, 0.5, 1].forEach(f => txt(g, PX0 - 6, Y(f), Math.round(100 * f) + '%', 'lb-m', 'end'));
    [0, 100, 200, 300].forEach(t => txt(g, X(t), PY0 + 12, String(t), 'lb-m'));
    txt(g, PX0, 34, 'share still in 1', 'lb-xs', 'start');
    txt(g, (PX0 + PX1) / 2, 246, 'time in microseconds', 'lb-xs');
    const smooth = mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, g);
    const jag = mk('path', { class: 's-violet', fill: 'none', 'stroke-width': 2.5 }, g);
    const vline = mk('line', { class: 's-ink3', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, g);
    const mark = mk('circle', { class: 'f-gold', r: 5 }, g), markT = txt(g, 0, 0, 'one T1, 37%', 'lb-xs', 'start');
    const R0 = mul(51);
    let u = [], T = reduceMotion ? 68 : 0;
    const reseed = () => { u = qs.map(() => R0()); };
    reseed();
    nb.addEventListener('click', () => { reseed(); T = reduceMotion ? Number(sl.value) : 0; });
    return {
      step(dt) { T += dt * 40; if (T > TMAX + 45) T = 0; },
      draw() {
        const T1 = Number(sl.value), t = Math.min(T, TMAX);
        const taus = u.map(v => -T1 * Math.log(1 - v));
        let alive = 0;
        qs.forEach((c, k) => { const on = taus[k] > t; if (on) alive++; c.setAttribute('class', on ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice'); });
        const sorted = taus.slice().sort((a, b) => a - b);
        let d = 'M' + X(0).toFixed(1) + ' ' + Y(1).toFixed(1), n = NQ;
        for (const tau of sorted) { if (tau > t) break; d += ' H' + X(tau).toFixed(1); n--; d += ' V' + Y(n / NQ).toFixed(1); }
        d += ' H' + X(t).toFixed(1);
        jag.setAttribute('d', d);
        const pts = []; for (let s = 0; s <= TMAX; s += 3) pts.push([X(s), Y(Math.exp(-s / T1))]);
        smooth.setAttribute('d', pathOf(pts));
        line(vline, X(t), PY1, X(t), PY0);
        pos(mark, X(T1), Y(Math.exp(-1))); markT.setAttribute('x', (X(T1) + 9).toFixed(1)); markT.setAttribute('y', (Y(Math.exp(-1)) - 12).toFixed(1));
        setText(r1, 'After ' + Math.round(t) + ' µs, ' + alive + ' of the 60 qubits are still in 1.');
        setText(r2, 'The smooth curve predicts ' + Math.round(NQ * Math.exp(-t / T1)) + '. Each T1 of waiting leaves about 37% of those that were left.');
        out.textContent = T1 + ' µs';
      }
    };
  });

  /* fig-e2: heat kicks it up */
  addAnim('fig-e2', () => {
    const g = $('e2-g'), r1 = $('e2-r1'), r2 = $('e2-r2'), st = $('e2-t'), sf = $('e2-f'), to = $('e2-to'), fo = $('e2-fo');
    const L0 = -2.3, L1 = 2.48, AX0 = 60, AX1 = 620, AY = 56;
    const XL = lt => AX0 + (lt - L0) / (L1 - L0) * (AX1 - AX0);
    txt(g, AX0, 16, 'temperature, each tick ten times warmer', 'lb-xs', 'start');
    mk('line', { class: 's-ink3', x1: AX0, y1: AY, x2: AX1, y2: AY, 'stroke-width': 2 }, g);
    for (let k = -2; k <= 2; k++) mk('line', { class: 's-ink3', x1: XL(k), y1: AY - 5, x2: XL(k), y2: AY + 5, 'stroke-width': 1 }, g);
    [[-2, '10 mK', 'fridge'], [Math.log10(4), '4 K', 'liquid helium'], [Math.log10(77), '77 K', 'liquid nitrogen'], [Math.log10(300), '300 K', 'room']].forEach(([lt, a, b]) => { mk('circle', { class: 'f-ink3', cx: XL(lt), cy: AY, r: 3.5 }, g); txt(g, XL(lt), AY + 16, a, 'lb-m'); txt(g, XL(lt), AY + 31, b, 'lb-xs'); });
    const tri = mk('path', { class: 'f-violet' }, g), triT = txt(g, 0, AY - 22, '', 'lb-xs tc-violet');
    txt(g, 128, 109, '100 qubits, redrawn each moment', 'lb-xs');
    const qs = []; for (let k = 0; k < 100; k++) qs.push(mk('circle', { cx: 70 + (k % 10) * 13, cy: 122 + Math.floor(k / 10) * 13, r: 5, 'stroke-width': 1.2 }, g));
    const BX = [300, 380], BYb = 226, BH = 100;
    const bars = BX.map((x, i) => { mk('rect', { class: 'track', x: x - 22, y: BYb - BH, width: 44, height: BH, rx: 4 }, g); txt(g, x, BYb + 12, i ? 'chance of 1' : 'chance of 0', 'lb-xs'); return { r: mk('rect', { class: i ? 'f-gold' : 'f-ice', x: x - 22, width: 44, rx: 4 }, g), v: txt(g, x, 0, '', 'lb-xs') }; });
    txt(g, 545, 126, 'E ÷ kT', 'lb-xs'); const ek = txt(g, 545, 152, '', 'lb-xl');
    const ekW = txt(g, 545, 178, '', 'lb-xs');
    const R0 = mul(66);
    let states = qs.map(() => 0), T = 0, demo = !reduceMotion, lastKey = '';
    const P0 = 24, f0 = (Number(st.value) - L0) / (L1 - L0);
    let ph = Math.acos(clamp(1 - 2 * f0, -1, 1)) / TAU * P0, Tr = 0;
    st.addEventListener('input', () => { demo = false; }); sf.addEventListener('input', () => { demo = false; });
    const prob = () => { const Tk = Math.pow(10, Number(st.value)), f = Number(sf.value), x = 0.048 * f / Tk, r = Math.exp(-x); return { Tk, f, x, p: r / (1 + r) }; };
    const redraw = p => { states = qs.map(() => (R0() < p ? 1 : 0)); };
    redraw(prob().p);
    return {
      step(dt) {
        if (demo) { ph += dt; st.value = (L0 + (L1 - L0) * (1 - Math.cos(TAU * ph / P0)) / 2).toFixed(2); }
        Tr += dt; if (Tr > 0.45) { Tr = 0; redraw(prob().p); }
      },
      draw() {
        const { Tk, f, x, p } = prob(), lt = Number(st.value), key = lt + ':' + f;
        if (key !== lastKey && !demo) { lastKey = key; redraw(p); }
        const xm = XL(lt);
        tri.setAttribute('d', `M${(xm - 7).toFixed(1)} ${AY - 16} L${(xm + 7).toFixed(1)} ${AY - 16} L${xm.toFixed(1)} ${AY - 5} Z`);
        triT.setAttribute('x', clamp(xm, 90, 600).toFixed(1)); setText(triT, tempW(Tk));
        qs.forEach((c, k) => c.setAttribute('class', states[k] ? 'f-gold s-gold' : 'f-ice-soft s-ice'));
        [1 - p, p].forEach((v, i) => { const h = BH * v; bars[i].r.setAttribute('y', (BYb - h).toFixed(1)); bars[i].r.setAttribute('height', Math.max(0.5, h).toFixed(1)); bars[i].v.setAttribute('y', BYb - BH - 10); setText(bars[i].v, v > 0 && v < 0.001 ? '1 in ' + bigNum(1 / v) : pctS(v)); });
        setText(ek, x >= 10 ? fx(x, 1) : x >= 0.1 ? fx(x, 2) : fx(x, 4));
        setText(ekW, x > 7 ? 'kicks almost never happen' : x > 1.5 ? 'kicks happen now and then' : 'close to a coin toss');
        setText(r1, 'At ' + tempW(Tk) + ', a ' + fx(f, 1) + ' GHz qubit sits in 1 ' + (p < 0.001 ? 'about 1 time in ' + bigNum(1 / p) : pctS(p) + ' of the time') + '.');
        setText(r2, x > 7 ? 'Heat almost never gives it a big enough jiggle.' : x > 1.5 ? 'Heat jiggles lift it now and then, so it needs resetting.' : 'Heat lifts it about as often as it falls, so it holds no information.');
        to.textContent = tempW(Tk); fo.textContent = fx(f, 1) + ' GHz';
      }
    };
  });

  /* fig-e3: the phase drifts, and an echo can undo slow drift */
  addAnim('fig-e3', () => {
    const g = $('e3-g'), r1 = $('e3-r1'), r2 = $('e3-r2'), btns = [0, 1].map(i => $('e3-k' + i)), eb = $('e3-e'), sl = $('e3-v'), out = $('e3-out');
    const CX = 150, CY = 138, RR = 90, NR = 200, NV = 24, TEND = 100, H = 0.5;
    mk('circle', { class: 's-line', cx: CX, cy: CY, r: RR, fill: 'none', 'stroke-width': 1.5 }, g);
    mk('line', { class: 's-ink3', x1: CX - RR - 6, y1: CY, x2: CX + RR + 6, y2: CY, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, g);
    txt(g, CX + RR + 12, CY, 'plus', 'lb-s', 'start'); txt(g, CX - RR - 12, CY, 'minus', 'lb-s', 'end');
    txt(g, CX, CY - RR - 18, 'one hand per run', 'lb-xs');
    const hands = []; for (let k = 0; k < NV; k++) hands.push({ l: mk('line', { class: 's-violet', 'stroke-width': 1.6, opacity: 0.5 }, g), d: mk('circle', { class: 'f-violet', r: 3, opacity: 0.85 }, g) });
    const PX0 = 340, PX1 = 650, PY0 = 220, PY1 = 60;
    const X = t => PX0 + t / TEND * (PX1 - PX0), Y = c => PY0 - c / 0.5 * (PY0 - PY1);
    plotAxes(g, PX0, PX1, PY0, PY1);
    [0, 0.25, 0.5].forEach(c => txt(g, PX0 - 6, Y(c), Math.round(100 * c) + '%', 'lb-m', 'end'));
    [0, 50, 100].forEach(t => txt(g, X(t), PY0 + 12, String(t), 'lb-m'));
    txt(g, PX0 - 30, 34, 'chance a check finds a phase flip', 'lb-xs', 'start');
    txt(g, (PX0 + PX1) / 2, 246, 'time in microseconds', 'lb-xs');
    const echoL = mk('line', { class: 's-gold', x1: X(50), y1: PY1, x2: X(50), y2: PY0, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, g), echoT = txt(g, X(50), PY1 - 10, 'echo', 'lb-xs');
    const curve = mk('path', { class: 's-violet', fill: 'none', 'stroke-width': 2.5 }, g);
    const R0 = mul(23);
    let mode = 0, echo = false, t = 0, acc = 0, hold = 0, pts = [], lastV = -1;
    const phi = new Float64Array(NR), df = new Float64Array(NR);
    const avgFlip = () => { let s = 0; for (let k = 0; k < NR; k++) s += (1 - Math.cos(phi[k] * Math.PI / 180)) / 2; return s / NR; };
    const advance = h => { const s = Number(sl.value), D = Math.pow(0.36 * s * TEND, 2) / TEND; for (let k = 0; k < NR; k++) phi[k] += mode === 0 ? 0.36 * df[k] * h : gaussR(R0) * Math.sqrt(D * h); };
    const run = dtUs => {
      acc += dtUs;
      while (acc >= H && t < TEND - 1e-9) {
        const before = t; advance(H); t += H; acc -= H;
        if (echo && before < 50 && t >= 50 - 1e-9) for (let k = 0; k < NR; k++) phi[k] = -phi[k];
        pts.push([X(t), Y(avgFlip())]);
      }
    };
    const restart = () => { const s = Number(sl.value); for (let k = 0; k < NR; k++) { phi[k] = 0; df[k] = gaussR(R0) * s; } t = 0; acc = 0; hold = 0; pts = [[X(0), Y(0)]]; lastV = s; if (reduceMotion) run(TEND); };
    restart();
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); restart(); }));
    eb.addEventListener('click', () => { echo = !echo; eb.setAttribute('aria-pressed', echo ? 'true' : 'false'); restart(); });
    return {
      step(dt) { if (t < TEND - 1e-9) run(dt * 16.7); else { hold += dt; if (hold > 1.6) restart(); } },
      draw() {
        if (Number(sl.value) !== lastV) restart();
        for (let k = 0; k < NV; k++) { const a = phi[k] * Math.PI / 180, x = CX + RR * Math.cos(a), y = CY - RR * Math.sin(a); line(hands[k].l, CX, CY, x, y); pos(hands[k].d, x, y); }
        curve.setAttribute('d', pathOf(pts));
        op(echoL, echo ? 1 : 0); op(echoT, echo ? 1 : 0);
        setText(r1, 'After ' + Math.round(t) + ' µs, a check would find a phase flip ' + pctS(avgFlip()) + ' of the time.');
        let m;
        if (!echo) m = mode === 0 ? 'Each run turns at its own steady speed, so the hands fan out.' : 'Each hand takes random steps, so the spread grows like the square root of time.';
        else if (t < 50) m = 'Halfway through, the echo will mirror every hand.';
        else m = mode === 0 ? 'After the echo, each hand retraces its path, so slow wobbles unwind by the end.' : 'Fast wobbles keep changing, so the echo can’t unwind them.';
        setText(r2, m);
        out.textContent = fx(Number(sl.value), 1) + ' kHz';
      }
    };
  });

  /* fig-e4: steady overshoot against random overshoot */
  addAnim('fig-e4', () => {
    const g = $('e4-g'), r1 = $('e4-r1'), r2 = $('e4-r2'), btns = [0, 1].map(i => $('e4-k' + i)), sl = $('e4-v'), out = $('e4-out');
    const OX = 150, OY = 138, RR = 80, NMAX = 40;
    planeAxes(g, OX, OY, RR);
    txt(g, OX - RR - 24, OY, '0', 'lb-s'); txt(g, OX, OY + RR + 18, '1', 'lb-s');
    const ghost = mk('line', { class: 's-ink3', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, g);
    const arr = mk('line', { class: 's-violet', 'stroke-width': 4, 'stroke-linecap': 'round' }, g), tip = mk('circle', { class: 'f-violet', r: 6 }, g);
    const cnt = txt(g, 40, 22, '', 'lb-xs', 'start');
    const PX0 = 340, PX1 = 650, PY0 = 220, PY1 = 50;
    const X = n => PX0 + n / NMAX * (PX1 - PX0), Yu = p => PY0 - (Math.log10(p) + 5) / 5 * (PY0 - PY1);
    plotAxes(g, PX0, PX1, PY0, PY1);
    for (let k = 0; k <= 5; k++) mk('line', { class: 's-ink3', x1: PX0 - 4, y1: Yu(Math.pow(10, -k)), x2: PX0, y2: Yu(Math.pow(10, -k)), 'stroke-width': 1 }, g);
    [[1, '100%'], [0.01, '1%'], [1e-4, '0.01%']].forEach(([p, s]) => txt(g, PX0 - 7, Yu(p), s, 'lb-m', 'end'));
    [0, 10, 20, 30, 40].forEach(n => txt(g, X(n), PY0 + 12, String(n), 'lb-m'));
    txt(g, PX0 - 40, 34, 'chance a reading is wrong, each step ten times more', 'lb-xs', 'start');
    txt(g, (PX0 + PX1) / 2, 246, 'number of flips', 'lb-xs');
    mk('line', { class: 's-heat', x1: PX0 + 170, y1: 186, x2: PX0 + 190, y2: 186, 'stroke-width': 2.5 }, g); txt(g, PX0 + 196, 186, 'steady overshoot', 'lb-xs', 'start');
    mk('line', { class: 's-ice', x1: PX0 + 170, y1: 204, x2: PX0 + 190, y2: 204, 'stroke-width': 2.5 }, g); txt(g, PX0 + 196, 204, 'random overshoot', 'lb-xs', 'start');
    const cS = mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 2.2 }, g), cR = mk('path', { class: 's-ice', fill: 'none', 'stroke-width': 2.2 }, g);
    const dot = mk('circle', { r: 6, 'stroke-width': 2 }, g);
    const R0 = mul(17);
    let mode = 0, n = 0, err = 0, aAng = 0, gAng = 0, from = 0, gFrom = 0, anim = 1, T = 0, hold = 0;
    const reset = () => { n = 0; err = 0; aAng = 0; gAng = 0; from = 0; gFrom = 0; anim = 1; T = 0; hold = 0; if (reduceMotion) { while (n < NMAX) flip(); anim = 1; } };
    const flip = () => { const d = Number(sl.value) / 100 * 90, e = mode === 0 ? d : (R0() < 0.5 ? d : -d); from = aAng; gFrom = gAng; aAng += 90 + e; gAng += 90; err += e; n++; anim = 0; };
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); reset(); }));
    sl.addEventListener('input', () => reset());
    reset();
    return {
      step(dt) {
        if (anim < 1) anim = Math.min(1, anim + dt / 0.22);
        if (n < NMAX) { T += dt; if (T >= 0.35) { T = 0; flip(); } } else { hold += dt; if (hold > 1.8) reset(); }
      },
      draw() {
        const f = sm(anim), a = lerp(from, aAng, f) * Math.PI / 180, ga = lerp(gFrom, gAng, f) * Math.PI / 180;
        line(arr, OX, OY, OX + RR * Math.cos(a), OY - RR * Math.sin(a)); pos(tip, OX + RR * Math.cos(a), OY - RR * Math.sin(a));
        line(ghost, OX, OY, OX + RR * Math.cos(ga), OY - RR * Math.sin(ga));
        setText(cnt, 'flips so far ' + n);
        const dr = Number(sl.value) / 100 * Math.PI / 2, ps = [], pr = [];
        for (let k = 1; k <= NMAX; k++) { ps.push([X(k), Yu(Math.pow(Math.sin(k * dr), 2))]); pr.push([X(k), Yu((1 - Math.pow(Math.cos(2 * dr), k)) / 2)]); }
        cS.setAttribute('d', clipY(ps, PY1, PY0)); cR.setAttribute('d', clipY(pr, PY1, PY0));
        const pw = Math.pow(Math.sin(err * Math.PI / 180), 2);
        pos(dot, X(n), clamp(Yu(Math.max(pw, 1e-5)), PY1, PY0)); op(dot, n > 0 ? 1 : 0); dot.setAttribute('class', mode === 0 ? 'f-heat s-surface' : 'f-ice s-surface');
        setText(r1, n === 0 ? 'Each flip should turn the arrow exactly 90°.' : 'After ' + n + (n === 1 ? ' flip' : ' flips') + ', the arrow is off by ' + fx(Math.abs(err), 1) + '°, so a reading is wrong ' + pctS(pw) + ' of the time.');
        setText(r2, mode === 0 ? 'A steady overshoot adds up every flip, so the error grows like n².' : 'Random overshoots partly cancel, so on average the error grows only like n.');
        out.textContent = fx(Number(sl.value), 1) + '%';
      }
    };
  });

  /* fig-e5: reading a qubit, and the best listening time */
  addAnim('fig-e5', () => {
    const g = $('e5-g'), r1 = $('e5-r1'), r2 = $('e5-r2'), sl = $('e5-v'), out = $('e5-out'), st = $('e5-t'), sto = $('e5-to');
    const MX0 = 40, MX1 = 440, XS = 12, MY0 = 228, MY1 = 58, MC = (MX0 + MX1) / 2;
    const XM = x => MC + x / XS * (MX1 - MX0) / 2, YMu = f => MY0 - (Math.log10(f) + 5) / 5 * (MY0 - MY1);
    for (let k = 0; k <= 5; k++) mk('line', { class: 's-line', x1: MX0, y1: YMu(Math.pow(10, -k)), x2: MX1, y2: YMu(Math.pow(10, -k)), 'stroke-width': 1, opacity: 0.7 }, g);
    mk('line', { class: 's-ink3', x1: MX0, y1: MY0, x2: MX1, y2: MY0, 'stroke-width': 1 }, g);
    mk('line', { class: 's-ink2', x1: MC, y1: 36, x2: MC, y2: MY0, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, g);
    txt(g, MC - 8, 26, 'read as 0', 'lb-xs', 'end'); txt(g, MC + 8, 26, 'read as 1', 'lb-xs', 'start');
    txt(g, MC, 242, 'the number one measurement gives', 'lb-xs');
    const bad0 = mk('path', { class: 'f-heat', opacity: 0.5 }, g), bad1 = mk('path', { class: 'f-heat', opacity: 0.5 }, g);
    const c0 = mk('path', { class: 's-ice', fill: 'none', 'stroke-width': 2.4 }, g), c1 = mk('path', { class: 's-gold', fill: 'none', 'stroke-width': 2.4 }, g);
    const l0 = txt(g, 0, 46, 'held 0', 'lb-xs'), l1 = txt(g, 0, 46, 'held 1', 'lb-xs');
    const IX0 = 490, IX1 = 650, IY0 = 200, IY1 = 70;
    const XI = t => IX0 + (t - 0.1) / 1.9 * (IX1 - IX0), YIu = p => IY0 - (Math.log10(p) + 4) / 3 * (IY0 - IY1);
    plotAxes(g, IX0, IX1, IY0, IY1);
    [[1e-3, '0.1%'], [1e-2, '1%'], [0.1, '10%']].forEach(([p, s]) => { txt(g, IX0 - 6, YIu(p), s, 'lb-xs', 'end'); mk('line', { class: 's-line', x1: IX0, y1: YIu(p), x2: IX1, y2: YIu(p), 'stroke-width': 1, opacity: 0.7 }, g); });
    [[0.1, '0.1'], [1, '1'], [2, '2 µs']].forEach(([t, s]) => txt(g, XI(t), IY0 + 12, s, 'lb-xs'));
    txt(g, (IX0 + IX1) / 2, 52, 'total readout error', 'lb-xs');
    const ic = mk('path', { class: 's-violet', fill: 'none', 'stroke-width': 2.2 }, g), idot = mk('circle', { class: 'f-violet', r: 5 }, g);
    const best = mk('path', { class: 'f-green' }, g), bestT = txt(g, 0, 0, 'best', 'lb-xs tc-green');
    const model = (t, T1) => { const m = 4.25 * Math.sqrt(t), pd = 1 - Math.exp(-t / T1), q = Phi(-m); const noise = (q + (1 - pd) * q) / 2, decay = pd / 4; return { m, pd, q, noise, decay, avg: noise + decay }; };
    let demo = !reduceMotion, T = 0;
    const P0 = 16, f0 = (Number(sl.value) - 0.1) / 1.9;
    T = Math.acos(clamp(1 - 2 * f0, -1, 1)) / TAU * P0;
    sl.addEventListener('input', () => { demo = false; }); st.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = (0.1 + 1.9 * (1 - Math.cos(TAU * T / P0)) / 2).toFixed(2); },
      draw() {
        const t = Number(sl.value), T1 = Number(st.value), M = model(t, T1), m = M.m, pd = M.pd, K = Math.sqrt(2 * Math.PI);
        const f0 = x => Math.exp(-(x + m) * (x + m) / 2);
        const f1 = x => (1 - pd) * Math.exp(-(x - m) * (x - m) / 2) + pd * K * (Phi(x + m) - Phi(x - m)) / (2 * m);
        const p0 = [], p1 = [];
        for (let x = -XS; x <= XS + 1e-9; x += 0.06) { p0.push([XM(x), YMu(f0(x))]); p1.push([XM(x), YMu(f1(x))]); }
        c0.setAttribute('d', clipY(p0, 0, MY0)); c1.setAttribute('d', clipY(p1, 0, MY0));
        const area = (f, a, b) => { let d = 'M' + XM(a).toFixed(1) + ' ' + MY0, lastX = a; for (let x = a; (b > a ? x <= b + 1e-9 : x >= b - 1e-9); x += (b > a ? 0.06 : -0.06)) { const y = YMu(f(x)); if (!(y <= MY0)) break; d += ' L' + XM(x).toFixed(1) + ' ' + y.toFixed(1); lastX = x; } return d + ' L' + XM(lastX).toFixed(1) + ' ' + MY0 + ' Z'; };
        bad0.setAttribute('d', area(f0, 0, XS)); bad1.setAttribute('d', area(f1, 0, -XS));
        l0.setAttribute('x', XM(-m).toFixed(1)); l1.setAttribute('x', XM(m).toFixed(1));
        const ip = []; let bt = 0.1, bv = 1;
        for (let s = 0.1; s <= 2.0001; s += 0.01) { const v = model(s, T1).avg; ip.push([XI(s), YIu(v)]); if (v < bv) { bv = v; bt = s; } }
        ic.setAttribute('d', clipY(ip, IY1, IY0));
        pos(idot, XI(t), clamp(YIu(M.avg), IY1, IY0));
        const bx = XI(bt), by = clamp(YIu(bv), IY1, IY0);
        best.setAttribute('d', `M${bx.toFixed(1)} ${(by - 7).toFixed(1)} L${(bx - 5).toFixed(1)} ${(by - 15).toFixed(1)} L${(bx + 5).toFixed(1)} ${(by - 15).toFixed(1)} Z`);
        bestT.setAttribute('x', bx.toFixed(1)); bestT.setAttribute('y', (by - 24).toFixed(1));
        setText(r1, 'Listening ' + fx(t, 2) + ' µs, noise misreads ' + pctS(M.noise) + ' and decay ' + pctS(M.decay) + ', so ' + pctS(M.avg) + ' in all.');
        setText(r2, 'The best listening time here is about ' + fx(bt, 2) + ' µs. A longer T1 makes it longer and better.');
        out.textContent = fx(t, 2) + ' µs'; sto.textContent = T1 + ' µs';
      }
    };
  });

  /* fig-e6: an error budget, and the simple model codes use */
  addAnim('fig-e6', () => {
    const g = $('e6-g'), r1 = $('e6-r1'), r2 = $('e6-r2'), sa = $('e6-a'), sb = $('e6-b'), sc = $('e6-c'), sd = $('e6-d'), ao = $('e6-ao'), bo = $('e6-bo'), co = $('e6-co'), dout = $('e6-do');
    const BX0 = 60, BX1 = 620, BY = 72, BH = 30;
    txt(g, BX0, 24, 'error budget for one operation', 'lb-xs', 'start');
    mk('rect', { class: 'track', x: BX0, y: BY, width: BX1 - BX0, height: BH, rx: 4 }, g);
    const CLS = ['f-gold', 'f-ice', 'f-violet'];
    const segs = CLS.map(c => mk('rect', { class: c, y: BY, height: BH }, g));
    const ticksG = mk('g', {}, g);
    const m1 = mk('line', { class: 's-heat', y1: BY - 10, y2: BY + BH + 6, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g), m1t = txt(g, 0, BY - 18, 'threshold, 1%', 'lb-xs');
    const m2 = mk('line', { class: 's-green', y1: BY - 10, y2: BY + BH + 6, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g), m2t = txt(g, 0, BY - 18, '10 times below', 'lb-xs');
    const NAMES = ['energy loss, t ÷ 2T1', 'phase drift, t ÷ 2T2', 'pulse error, overshoot²'];
    const vals = NAMES.map((s, i) => { const y = 152 + 24 * i; mk('rect', { class: CLS[i], x: BX0, y: y - 6, width: 12, height: 12, rx: 2 }, g); txt(g, BX0 + 20, y, s, 'lb-xs', 'start'); return txt(g, 330, y, '', 'lb-m', 'end'); });
    txt(g, 535, 140, 'the simple model, counts from the last second', 'lb-xs');
    const KN = ['no mistake', 'bit flip', 'phase flip', 'both at once'];
    const kv = KN.map((s, i) => { const y = 164 + 19 * i; txt(g, 425, y, s, 'lb-xs', 'start'); return txt(g, 650, y, '', 'lb-m', 'end'); });
    const R0 = mul(29), cur = [0, 0, 0, 0], shown = [0, 0, 0, 0];
    let demo = !reduceMotion, T = 0, S = -1, win = 0;
    const P0 = 18, f0 = (Number(sa.value) - 1) / 1.7;
    T = Math.acos(clamp(1 - 2 * f0, -1, 1)) / TAU * P0;
    [sa, sb, sc, sd].forEach(s => s.addEventListener('input', () => { demo = false; }));
    const calc = () => { const tn = Math.pow(10, Number(sa.value)), T1 = Math.pow(10, Number(sb.value)), T2 = Math.pow(10, Number(sc.value)), T2e = Math.min(T2, 2 * T1), dr = Number(sd.value) / 100 * Math.PI / 2; const E = tn / 1000 / (2 * T1), P = tn / 1000 / (2 * T2e), C = dr * dr; return { tn, T1, T2, T2e, E, P, C, tot: E + P + C, capped: T2 > 2 * T1 }; };
    const XB = v => BX0 + v / S * (BX1 - BX0);
    return {
      step(dt) {
        if (demo) { T += dt; sa.value = (1 + 1.7 * (1 - Math.cos(TAU * T / P0)) / 2).toFixed(2); }
        const p = calc().tot, N = Math.min(50000, Math.round(1e6 * dt));
        for (let i = 0; i < N; i++) { if (R0() < p) cur[1 + Math.floor(R0() * 3)]++; else cur[0]++; }
        win += dt; if (win >= 1) { win = 0; for (let i = 0; i < 4; i++) { shown[i] = cur[i]; cur[i] = 0; } }
      },
      draw() {
        const c = calc();
        const S2 = [0.002, 0.004, 0.008, 0.012, 0.02, 0.04, 0.08, 0.2, 0.4].find(v => v >= c.tot * 1.1) || 1;
        if (S2 !== S) { S = S2; clear(ticksG); for (let k = 0; k <= 4; k++) { const v = S * k / 4, x = XB(v); mk('line', { class: 's-ink3', x1: x, y1: BY + BH, x2: x, y2: BY + BH + 5, 'stroke-width': 1 }, ticksG); txt(ticksG, x, BY + BH + 16, pctS(v), 'lb-xs'); } }
        let x = BX0; [c.E, c.P, c.C].forEach((v, i) => { const w = Math.max(0, XB(v) - BX0); segs[i].setAttribute('x', x.toFixed(1)); segs[i].setAttribute('width', w.toFixed(1)); x += w; });
        const v1 = 0.01 <= S, v2 = 0.001 <= S;
        m1.setAttribute('x1', XB(0.01).toFixed(1)); m1.setAttribute('x2', XB(0.01).toFixed(1)); op(m1, v1 ? 1 : 0); m1t.setAttribute('x', XB(0.01).toFixed(1)); op(m1t, v1 ? 1 : 0);
        m2.setAttribute('x1', XB(0.001).toFixed(1)); m2.setAttribute('x2', XB(0.001).toFixed(1)); op(m2, v2 ? 1 : 0); m2t.setAttribute('x', clamp(XB(0.001), 100, 600).toFixed(1)); op(m2t, v2 ? 1 : 0);
        [c.E, c.P, c.C].forEach((v, i) => setText(vals[i], pctS(v)));
        const tot = shown[0] + shown[1] + shown[2] + shown[3];
        kv.forEach((el, i) => setText(el, tot ? fmt(shown[i]) : ''));
        setText(r1, 'Total about ' + pctS(c.tot) + (c.tot < 0.001 ? ', more than ten times below the 1% threshold.' : c.tot < 0.01 ? ', below the 1% threshold.' : ', above the 1% threshold, so codes can’t help yet.'));
        setText(r2, c.capped ? 'T2 can’t be longer than 2 × T1, so it’s capped at ' + usW(2 * c.T1) + '.' : 'Codes model this as three kinds of mistake, each with chance ' + pctS(c.tot / 3) + (tot ? ', and the counts agree.' : '.'));
        ao.textContent = sig(c.tn, 2) + ' ns'; bo.textContent = usW(c.T1); co.textContent = usW(c.T2); dout.textContent = fx(Number(sd.value), 1) + '%';
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-0": {"steps": [[15, 15], [15, 28], [43, 45], [64, 65]]},
    "fig-1": {"steps": [[2, 2], [8, 57], [84, 137], [164, 197]], "acts": [{"turn": "a1-n", "at": 0, "to": 2, "goal": 2.0}, {"turn": "a1-n", "at": 3, "to": 62, "goal": 3.0}, {"turn": "a1-n", "at": 81, "to": 140, "goal": 5.0}, {"turn": "a1-p", "at": 161, "to": 200, "goal": 4.0}]},
    "fig-e1": {"steps": [[0, 0], [0, 34], [34, 148], [148, 323, 2]], "acts": [{"turn": "e1-v", "at": 149, "to": 152, "goal": 180.0}]},
    "fig-e2": {"steps": [[2, 2], [63, 196], [201, 299]], "acts": [{"turn": "e2-t", "at": 0, "to": 2, "goal": -2.0}, {"turn": "e2-f", "at": 0, "to": 2, "goal": 5.0}, {"turn": "e2-t", "at": 61, "to": 180, "goal": 2.46}, {"turn": "e2-t", "at": 201, "to": 224, "goal": -1.2}, {"turn": "e2-f", "at": 201, "to": 300, "goal": 1.0}], "careful": 1},
    "fig-e3": {"steps": [[0, 0], [0, 120], [124, 244], [272, 392]], "acts": [{"press": "e3-k0", "at": 0}, {"press": "e3-k1", "at": 125}, {"press": "e3-k0", "at": 273}, {"press": "e3-e", "at": 273}]},
    "fig-e4": {"steps": [[0, 0], [6, 100], [100, 280, 2], [280, 564, 3]], "acts": [{"press": "e4-k0", "at": 0}, {"press": "e4-k1", "at": 281}]},
    "fig-e5": {"steps": [[2, 2], [63, 138], [162, 199]], "acts": [{"turn": "e5-v", "at": 0, "to": 2, "goal": 0.5}, {"turn": "e5-v", "at": 61, "to": 140, "goal": 1.9}, {"turn": "e5-v", "at": 161, "to": 200, "goal": 0.75}]},
    "fig-e6": {"steps": [[2, 2], [19, 80], [99, 160], [162, 240]], "acts": [{"turn": "e6-a", "at": 0, "to": 2, "goal": 1.48}, {"turn": "e6-b", "at": 161, "to": 200, "goal": 2.9}, {"turn": "e6-c", "at": 161, "to": 200, "goal": 3.2}, {"turn": "e6-d", "at": 161, "to": 200, "goal": 0.3}]},
    "fig-2": {"steps": [[0, 0], [0, 27], [27, 240, 3], [240, 480, 3]], "acts": [{"turn": "a2-v", "at": 241, "to": 248, "goal": 0.4}], "careful": 1},
    "fig-3": {"steps": [[2, 2], [86, 135], [164, 217], [244, 277]], "acts": [{"turn": "a3-v", "at": 0, "to": 2, "goal": 0.1}, {"turn": "a3-v", "at": 81, "to": 140, "goal": 0.3}, {"turn": "a3-v", "at": 161, "to": 220, "goal": 0.7}, {"turn": "a3-v", "at": 241, "to": 280, "goal": 0.5}]},
    "fig-4": {"steps": [[2, 2], [7, 58], [83, 146], [160, 161]], "acts": [{"turn": "a4-v", "at": 0, "to": 2, "goal": 30.0}, {"turn": "a4-v", "at": 3, "to": 62, "goal": 60.0}, {"turn": "a4-v", "at": 81, "to": 148, "goal": -30.0}, {"press": "a4-m", "at": 161}]},
    "fig-5": {"steps": [[2, 2], [84, 137], [163, 226]], "acts": [{"turn": "a5-v", "at": 0, "to": 2, "goal": 45.0}, {"turn": "a5-v", "at": 81, "to": 140, "goal": 0.0}, {"turn": "a5-v", "at": 161, "to": 228, "goal": 90.0}]},
    "fig-6": {"steps": [[0, 0], [0, 12], [30, 42], [60, 72]], "acts": [{"press": "a6-k0", "at": 0}, {"press": "a6-k1", "at": 1}, {"press": "a6-k2", "at": 31}, {"press": "a6-k3", "at": 61}]},
    "fig-7": {"steps": [[0, 0], [0, 16], [36, 52], [68, 84]], "acts": [{"press": "a7-r", "at": 0}, {"press": "a7-z", "at": 1}, {"press": "a7-r", "at": 37}, {"press": "a7-x", "at": 69}]},
    "fig-8": {"steps": [[0, 0], [0, 22], [22, 280, 3], [280, 680, 5], [680, 1120, 5]], "acts": [{"turn": "a8-v", "at": 681, "to": 684, "goal": 0.08}], "careful": 1},
    "fig-9": {"steps": [[0, 0], [10, 24], [30, 31], [50, 51], [70, 93], [99, 130], [148, 150], [168, 170], [179, 192]], "acts": [{"press": "a9-k1", "at": 0}, {"press": "a9-k4", "at": 100}]},
    "fig-10": {"steps": [[0, 0], [1, 3], [24, 26], [35, 78], [89, 103], [121, 165], [186, 219]], "acts": [{"turn": "a10-v", "at": 90, "to": 105, "goal": 1.0}, {"turn": "a10-v", "at": 121, "to": 172, "goal": 4.0}, {"turn": "a10-v", "at": 181, "to": 200, "goal": 5.0}]},
    "fig-11": {"steps": [[2, 2], [2, 37], [60, 75], [110, 127]], "acts": [{"press": "a11-k2", "at": 0}, {"turn": "a11-v", "at": 0, "to": 2, "goal": 0.0}, {"turn": "a11-v", "at": 3, "to": 30, "goal": 2.0}, {"turn": "a11-v", "at": 51, "to": 70, "goal": 3.0}, {"turn": "a11-v", "at": 101, "to": 120, "goal": 4.0}], "careful": 1},
    "fig-12": {"steps": [[2, 2], [4, 61], [81, 140], [160, 161]], "acts": [{"turn": "a12-v", "at": 0, "to": 2, "goal": 0.7}, {"turn": "a12-v", "at": 3, "to": 62, "goal": 0.25}, {"turn": "a12-v", "at": 81, "to": 140, "goal": 1.4}, {"press": "a12-w", "at": 161}]},
    "fig-13": {"steps": [[0, 0], [4, 6], [36, 115], [144, 262]], "acts": [{"turn": "a13-v", "at": 145, "to": 148, "goal": 0.11}]},
    "fig-14": {"steps": [[0, 0], [4, 6], [30, 31], [60, 61], [128, 191]], "acts": [{"turn": "a14-v", "at": 129, "to": 130, "goal": 0.16}], "careful": 1},
    "fig-15": {"steps": [[0, 0], [0, 20], [50, 70]], "acts": [{"press": "a15-d", "at": 1}, {"press": "a15-m", "at": 51}]},
    "fig-16": {"steps": [[6, 6], [6, 12], [12, 34], [113, 149], [149, 488, 4], [488, 880, 5]]},
    "fig-17": {"steps": [[2, 2], [6, 59], [92, 111]], "acts": [{"turn": "a17-p", "at": 0, "to": 2, "goal": 2.5}, {"turn": "a17-p", "at": 3, "to": 62, "goal": 4.5}, {"turn": "a17-t", "at": 81, "to": 140, "goal": 14.0}]},
    "fig-18": {"steps": [[0, 0], [0, 120], [120, 240]], "acts": [{"press": "a18-k0", "at": 0}, {"press": "a18-k1", "at": 121}]},
    "fig-19": {"steps": [[2, 2], [9, 22], [40, 52], [80, 82], [120, 132]], "acts": [{"press": "a19-k0", "at": 0}, {"turn": "a19-v", "at": 0, "to": 2, "goal": 0.0}, {"turn": "a19-v", "at": 3, "to": 22, "goal": 2.0}, {"turn": "a19-v", "at": 41, "to": 52, "goal": 3.0}, {"press": "a19-k1", "at": 81}, {"turn": "a19-v", "at": 81, "to": 82, "goal": 3.0}, {"turn": "a19-v", "at": 121, "to": 132, "goal": 4.0}]},
    "fig-20": {"steps": [[52, 52], [52, 70], [104, 123], [156, 175], [209, 227], [261, 280]]}
  });
})();
