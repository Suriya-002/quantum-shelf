// The drawings of lesson 7, "How much energy sits in each slice of frequency?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, NS, axes, circ, clear, lerp, line, lineEl, mk, op, pathEl, pathOf, planckF, rectEl, sciN, setAttr, setText, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // energy per m³ between a and b (Hz) in a box at temperature T, by midpoint strips
  const L7slice = (a, b, T, n) => { const m = n || 24, d = (b - a) / m; let s = 0; for (let i = 0; i < m; i++) s += planckF(a + (i + 0.5) * d, T) * d; return s; };
  const L7gc = f => 8 * Math.PI * f * f / 2.7e25;   // wave count with c = 3.00 × 10⁸, as in the sums

  /* fig-L7-m: bars of the spectrum turning into a smooth curve */
  addAnim('fig-L7-m', () => {
    const g = $('L7m-g'), sl = $('L7m-n'), out = $('L7m-no'), r1 = $('L7m-r1'), r2 = $('L7m-r2');
    const T = 300, X0 = 80, X1 = 620, YB = 250, YT = 50;
    const X = f => X0 + f / 80e12 * (X1 - X0), Y = u => YB - u / 2.5e-19 * (YB - YT);
    const bars = mk('g', {}, g);
    axes(g, { x0: X0, x1: X1 + 6, y0: YB, y1: YT - 8, X, Y, xt: [0, 20, 40, 60, 80].map(v => [v * 1e12, String(v)]), yt: [[0, '0'], [1e-19, '1'], [2e-19, '2']] });
    txt(g, (X0 + X1) / 2, 284, 'frequency, THz', 'lb-xs'); txt(g, X0, 28, 'u(f), × 10⁻¹⁹ J per m³ per Hz', 'lb-xs', 'start');
    const cp = []; for (let i = 1; i <= 200; i++) { const f = 80e12 * i / 200; cp.push([X(f), Y(planckF(f, T))]); }
    cp.unshift([X(0), Y(0)]);
    pathEl(g, 's-ink2', 2, { d: pathOf(cp) });
    const COUNTS = [4, 5, 8, 10, 16, 20, 40, 80];
    let t = 0, demo = !reduceMotion, dd = 0, last = -1;
    sl.addEventListener('input', () => { demo = false; });
    const rebuild = idx => {
      clear(bars);
      const n = COUNTS[idx], w = 80e12 / n;
      for (let i = 0; i < n; i++) {
        const a = i * w, b = a + w, avg = L7slice(a, b, T) / w, xa = X(a), xb = X(b);
        rectEl(bars, 'f-ice-soft s-ice', xa + 0.4, Y(avg), Math.max(0.6, xb - xa - 0.8), YB - Y(avg), { 'stroke-width': 0.8 });
      }
      setText(out, n + ' slices');
      setText(r1, n + ' slices, each ' + (w / 1e12) + ' THz wide.');
      setText(r2, 'Each bar’s height is its slice’s energy ÷ its width, so the bars hug the curve. Their total area stays about 6.1 × 10⁻⁶ J per m³.');
    };
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 2.6) { dd = 0; sl.value = String((Number(sl.value) + 1) % COUNTS.length); } } },
      draw() { const idx = Number(sl.value); if (idx !== last) { last = idx; rebuild(idx); } }
    };
  });

  /* fig-L7-s3: coins in jars, total = number × average */
  addAnim('fig-L7-s3', () => {
    const g = $('L7s3-g'), r1 = $('L7s3-r1'), r2 = $('L7s3-r2');
    const S = stager('L7s3', 4, [3.6, 3.8, 4.6, 4.8]);
    const JX = [120, 230, 340, 450, 560], JT = 70, JB = 206, JW = 76;
    JX.forEach(x => { rectEl(g, 'f-panel', x - JW / 2, JT, JW, JB - JT); pathEl(g, 's-ink3', 2.2, { d: `M${x - JW / 2} ${JT} V${JB} H${x + JW / 2} V${JT}` }); });
    const START = [3, 7, 2, 5, 3];
    const moves = { '1,6': [0, 3], '1,5': [2, 2], '1,4': [2, 3], '3,4': [4, 3] };
    const coins = [];
    START.forEach((n, a) => { for (let l = 0; l < n; l++) { const to = moves[a + ',' + l] || [a, l]; coins.push({ el: mk('ellipse', { class: 'f-gold s-gold', rx: 27, ry: 7, 'stroke-width': 1.2 }, g), a, l, b: to[0], m: to[1] }); } });
    const cy = l => JB - 9 - l * 16;
    const labs = JX.map((x, i) => txt(g, x, 226, String(START[i]), 'lb-m'));
    const top = txt(g, 340, 40, '', 'lb-s');
    const R1 = ['Five jars hold different numbers of coins.', 'Altogether there are 3 + 7 + 2 + 5 + 3 = 20 coins.', 'Share the coins out evenly, 20 ÷ 5 = 4 per jar.', '5 jars × 4 coins = 20, the same total.'];
    const R2 = ['Think of each jar as a wave and each coin as a bit of energy.', 'That’s the total energy of all the waves in the slice.', '4 is the average, like ⟨E⟩ for the waves.', 'So total energy = number of waves × average energy, which is ΔE = ΔN × ⟨E⟩.'];
    const TOP = ['', '3 + 7 + 2 + 5 + 3 = 20', '20 ÷ 5 = 4 each', '5 jars × 4 coins = 20 coins'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k < 2 ? 0 : k === 2 ? S.e(2.4) : 1;
        coins.forEach(c => {
          const moving = c.a !== c.b || c.l !== c.m;
          const x = lerp(JX[c.a], JX[c.b], f), y = lerp(cy(c.l), cy(c.m), f) - (moving ? 46 * Math.sin(Math.PI * f) : 0);
          c.el.setAttribute('cx', x.toFixed(1)); c.el.setAttribute('cy', y.toFixed(1));
        });
        labs.forEach((l, i) => setText(l, f > 0.5 ? '4' : String(START[i])));
        setText(top, TOP[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-s7: why we divide by the slice width */
  addAnim('fig-L7-s7', () => {
    const g = $('L7s7-g'), r1 = $('L7s7-r1'), r2 = $('L7s7-r2');
    const S = stager('L7s7', 4, [4.2, 4.2, 4.2, 4.8]);
    const YB = 210, LX0 = 70, LX1 = 300, RX0 = 390, RX1 = 620;
    const hL = v => v / 6.6 * 150, hR = v => v / 4 * 120;
    [[LX0, LX1], [RX0, RX1]].forEach(([a, b]) => { lineEl(g, 's-ink3', 1.2, { x1: a, y1: YB, x2: b, y2: YB }); lineEl(g, 's-ink3', 1.2, { x1: a, y1: YB, x2: a, y2: YB - 160 }); txt(g, a, YB + 13, '0', 'lb-m'); txt(g, (a + b) / 2, YB + 13, '1', 'lb-m'); txt(g, b, YB + 13, '2 THz', 'lb-m'); });
    [[0, '0'], [3, '3'], [6, '6']].forEach(([v, l]) => txt(g, LX0 - 7, YB - hL(v), l, 'lb-m', 'end'));
    [[0, '0'], [3, '3']].forEach(([v, l]) => txt(g, RX0 - 7, YB - hR(v), l, 'lb-m', 'end'));
    txt(g, (LX0 + LX1) / 2, 30, 'energy in each slice', 'lb-s'); txt(g, (RX0 + RX1) / 2, 30, 'energy ÷ slice width', 'lb-s');
    txt(g, (LX0 + LX1) / 2, 246, 'units of 10⁻⁷ J per m³', 'lb-xs'); txt(g, (RX0 + RX1) / 2, 246, 'units of 10⁻¹⁹ J per m³ per Hz', 'lb-xs');
    const lb = mk('g', {}, g), rb = mk('g', {}, g);
    const NS = [1, 2, 4, 8];
    let shown = -1, lEls = [], rEls = [];
    const build = n => {
      clear(lb); clear(rb); lEls = []; rEls = [];
      const wl = (LX1 - LX0) / n, wr = (RX1 - RX0) / n;
      for (let i = 0; i < n; i++) {
        lEls.push(rectEl(lb, 'f-heat-soft s-heat', LX0 + i * wl + 1, YB, Math.max(1, wl - 2), 0, { 'stroke-width': 1 }));
        rEls.push(rectEl(rb, 'f-ice-soft s-ice', RX0 + i * wr + 1, YB - hR(3), Math.max(1, wr - 2), hR(3), { 'stroke-width': 1 }));
      }
    };
    const R1 = ['1 slice, 2 THz wide, holding 6 × 10⁻⁷ J per m³.', '2 slices, each 1 THz wide, holding 3 × 10⁻⁷ J per m³.', '4 slices, each 0.5 THz wide, holding 1.5 × 10⁻⁷ J per m³.', '8 slices, each 0.25 THz wide, holding 0.75 × 10⁻⁷ J per m³.'];
    const R2 = ['Left bar 6 × 10⁻⁷ J per m³. Right bar (6 × 10⁻⁷) ÷ (2 × 10¹²) = 3 × 10⁻¹⁹ J per m³ per Hz.', 'Left bars 3 × 10⁻⁷ J per m³. Right bars (3 × 10⁻⁷) ÷ (1 × 10¹²) = 3 × 10⁻¹⁹ J per m³ per Hz.', 'Left bars 1.5 × 10⁻⁷ J per m³. Right bars (1.5 × 10⁻⁷) ÷ (5 × 10¹¹) = 3 × 10⁻¹⁹, unchanged.', 'Left bars 0.75 × 10⁻⁷ J per m³, right bars still 3 × 10⁻¹⁹. Only the right picture stays put, so that’s the one we draw.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, n = NS[k];
        if (n !== shown) { shown = n; build(n); }
        const prev = k === 0 ? 6 : 6 / NS[k - 1], v = lerp(prev, 6 / n, S.e(1.2));
        lEls.forEach(r => { r.setAttribute('y', (YB - hL(v)).toFixed(1)); r.setAttribute('height', hL(v).toFixed(1)); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-s9: adding up the slices gives the area under the curve */
  addAnim('fig-L7-s9', () => {
    const g = $('L7s9-g'), r1 = $('L7s9-r1'), r2 = $('L7s9-r2');
    const T = 300, X0 = 80, X1 = 620, YB = 246, YT = 50;
    const X = f => X0 + f / 80e12 * (X1 - X0), Y = u => YB - u / 2.5e-19 * (YB - YT);
    const N = 16, W = 5e12, E = [], bars = [];
    for (let i = 0; i < N; i++) E.push(L7slice(i * W, (i + 1) * W, T, 60));
    const bg = mk('g', {}, g);
    for (let i = 0; i < N; i++) { const avg = E[i] / W, xa = X(i * W), xb = X((i + 1) * W); bars.push(rectEl(bg, 'f-panel s-line', xa + 0.6, Y(avg), xb - xa - 1.2, YB - Y(avg), { 'stroke-width': 1 })); }
    axes(g, { x0: X0, x1: X1 + 6, y0: YB, y1: YT - 8, X, Y, xt: [0, 20, 40, 60, 80].map(v => [v * 1e12, String(v)]), yt: [[0, '0'], [1e-19, '1'], [2e-19, '2']] });
    txt(g, (X0 + X1) / 2, 280, 'frequency, THz', 'lb-xs'); txt(g, X0, 28, 'u(f), × 10⁻¹⁹ J per m³ per Hz', 'lb-xs', 'start');
    const cp = [[X(0), Y(0)]]; for (let i = 1; i <= 200; i++) { const f = 80e12 * i / 200; cp.push([X(f), Y(planckF(f, T))]); }
    pathEl(g, 's-ink2', 2, { d: pathOf(cp) });
    txt(g, 620, 46, 'total so far', 'lb-xs', 'end'); const vt = txt(g, 620, 72, '', 'lb-xl', 'end');
    let t = reduceMotion ? 99 : 0;
    const STEP = 0.45, HOLD = 3.6;
    return {
      step(dt) { t += dt; if (t > N * STEP + HOLD) t = 0; },
      draw() {
        const lit = Math.min(N, Math.floor(t / STEP + 1e-9));
        let tot = 0;
        bars.forEach((b, i) => { const on = i < lit; setAttr(b, 'class', on ? 'f-gold-soft s-gold' : 'f-panel s-line'); if (on) tot += E[i]; });
        setText(vt, lit ? sciN(tot, 1) + ' J/m³' : '0 J/m³');
        if (lit < N) {
          setText(r1, 'Added ' + lit + ' of 16 slices.');
          setText(r2, 'Each bar’s area, height × width, is the energy per m³ in its slice. Total so far ' + (lit ? sciN(tot, 1) : '0') + ' J per m³.');
        } else {
          setText(r1, 'All 16 slices added.');
          setText(r2, 'The area under the curve is about 6.1 × 10⁻⁶ J in every m³ of a box at room temperature.');
        }
      }
    };
  });

  /* fig-L7-e1: 838 waves, each with 4.14 × 10⁻²¹ J */
  addAnim('fig-L7-e1', () => {
    const g = $('L7e1-g'), r1 = $('L7e1-r1'), r2 = $('L7e1-r2');
    const S = stager('L7e1', 4, [4, 4.4, 5.2, 5.6], 'L7-ex1-w');
    const X = f => 70 + f / 60e12 * 260, Y = v => 230 - v / 3500 * 180;
    axes(g, { x0: 70, x1: 336, y0: 230, y1: 44, X, Y, xt: [[0, '0'], [30e12, '30'], [60e12, '60']], yt: [[0, '0'], [1000, '1,000'], [2000, '2,000'], [3000, '3,000']] });
    txt(g, 200, 262, 'frequency, THz', 'lb-xs'); txt(g, 70, 28, 'g(f), waves per m³ per Hz', 'lb-xs', 'start');
    const cp = []; for (let i = 0; i <= 120; i++) { const f = 60e12 * i / 120; cp.push([X(f), Y(L7gc(f))]); }
    pathEl(g, 's-ice', 2.6, { d: pathOf(cp) });
    const g30 = L7gc(3e13), px = X(3e13), py = Y(g30);
    const mk1 = mk('g', {}, g);
    circ(mk1, 'f-heat', px, 230, 4);
    lineEl(mk1, 's-heat', 1.2, { x1: px, y1: 230, x2: px, y2: py, 'stroke-dasharray': '3 3' });
    const mk2 = mk('g', {}, g);
    lineEl(mk2, 's-heat', 1.2, { x1: 70, y1: py, x2: px, y2: py, 'stroke-dasharray': '3 3' });
    circ(mk2, 'f-heat', px, py, 4.5);
    txt(mk2, px - 9, py - 14, 'g = 838', 'lb-xs tc-heat', 'end');
    const BX = 430, BY = 40, SP = 7.25, dots = [];
    for (let i = 0; i < 838; i++) { const c = i % 29, r = Math.floor(i / 29); dots.push(circ(g, 'f-dot', BX + c * SP, BY + r * SP, 2.3)); }
    const bl = txt(g, BX + 14 * SP, 258, '', 'lb-xs');
    const R1 = ['Light at 30 THz, with 4.14 × 10⁻²¹ J in each wave.', 'f² = (3.0 × 10¹³)² = 9.0 × 10²⁶.', 'g = 25.13 × 9.0 × 10²⁶ ÷ (2.70 × 10²⁵) = 838.', 'u = 838 × 4.14 × 10⁻²¹ = 3.47 × 10⁻¹⁸ J per m³ per Hz.'];
    const R2 = ['The master formula needs two numbers, the wave count and the energy per wave.', 'Square the 3 to get 9, and double the power 13 to get 26.', 'So every cubic meter holds 838 waves for each hertz of frequency here, one dot each.', 'Each of the 838 waves brings its 4.14 × 10⁻²¹ J, the gold coin on each dot.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(mk1, k >= 1 ? 1 : 0); op(mk2, k >= 2 ? 1 : 0);
        const fi = k === 2 ? S.e(2) : k > 2 ? 1 : 0, fg = k === 3 ? S.e(2.2) : 0;
        dots.forEach((d, i) => { const q = i / 838; const cls = (k === 3 && q < fg) ? 'f-gold' : (k >= 2 && q < fi) || k === 3 ? 'f-ice' : 'f-dot'; setAttr(d, 'class', cls); op(d, cls === 'f-dot' ? 0.3 : 1); });
        setText(bl, k === 2 ? '838 waves, one dot each' : k === 3 ? 'each holds 4.14 × 10⁻²¹ J' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-e2: the energy in one slice is height × width */
  addAnim('fig-L7-e2', () => {
    const g = $('L7e2-g'), r1 = $('L7e2-r1'), r2 = $('L7e2-r2');
    const S = stager('L7e2', 5, [4, 4.6, 5, 4.6, 5.4], 'L7-ex2-w');
    const EW = 4.14e-21, uf = f => L7gc(f) * EW;
    const X = f => 70 + f / 60e12 * 260, Y = v => 230 - v / 1.5e-17 * 180;
    axes(g, { x0: 70, x1: 336, y0: 230, y1: 44, X, Y, xt: [[0, '0'], [30e12, '30'], [60e12, '60']], yt: [[0, '0'], [5e-18, '5'], [1e-17, '10'], [1.5e-17, '15']] });
    txt(g, 200, 262, 'frequency, THz', 'lb-xs'); txt(g, 70, 28, 'u(f), × 10⁻¹⁸ J per m³ per Hz', 'lb-xs', 'start');
    const cp = []; for (let i = 0; i <= 120; i++) { const f = 60e12 * i / 120; cp.push([X(f), Y(uf(f))]); }
    pathEl(g, 's-ice', 2.6, { d: pathOf(cp) });
    const strip = rectEl(g, 'f-gold', X(29.5e12), Y(uf(3e13)), X(30.5e12) - X(29.5e12), 230 - Y(uf(3e13)));
    rectEl(g, 's-ink2', X(28e12), Y(5e-18), X(32e12) - X(28e12), 230 - Y(5e-18), { fill: 'none', 'stroke-dasharray': '3 3', 'stroke-width': 1 });
    const IX0 = 440, IX1 = 650, FX = f => IX0 + (f - 28e12) / 4e12 * (IX1 - IX0), IY = v => 230 - v / 5e-18 * 170;
    lineEl(g, 's-ink3', 1, { x1: X(32e12), y1: Y(5e-18), x2: IX0, y2: IY(5e-18), 'stroke-dasharray': '3 3' });
    lineEl(g, 's-ink3', 1, { x1: X(32e12), y1: 230, x2: IX0, y2: 230, 'stroke-dasharray': '3 3' });
    rectEl(g, 's-line', IX0, IY(5e-18), IX1 - IX0, 230 - IY(5e-18), { fill: 'none', 'stroke-width': 1 });
    [[28e12, '28'], [30e12, '30'], [32e12, '32']].forEach(([f, l]) => txt(g, FX(f), 243, l, 'lb-m'));
    [[0, '0'], [2.5e-18, '2.5']].forEach(([v, l]) => txt(g, IX0 - 7, IY(v), l, 'lb-m', 'end'));
    txt(g, (IX0 + IX1) / 2, 262, 'zoom, 28 to 32 THz', 'lb-xs');
    const ip = []; for (let i = 0; i <= 40; i++) { const f = 28e12 + 4e12 * i / 40; ip.push([FX(f), IY(uf(f))]); }
    const u30 = uf(3e13);
    const bar = rectEl(g, 'f-gold s-gold', FX(29.5e12), IY(u30), FX(30.5e12) - FX(29.5e12), 230 - IY(u30), { 'stroke-width': 1 });
    pathEl(g, 's-ice', 2.4, { d: pathOf(ip) });
    const hl = txt(g, FX(29.5e12) - 6, (IY(u30) + 230) / 2, '3.47 × 10⁻¹⁸', 'lb-xs tc-ink', 'end');
    const wl = txt(g, (FX(29.5e12) + FX(30.5e12)) / 2, 220, '1 THz', 'lb-xs tc-ink');
    const a1 = txt(g, (IX0 + IX1) / 2, 72, '', 'lb-xs tc-ink'), a2 = txt(g, (IX0 + IX1) / 2, 87, '', 'lb-xs tc-ink');
    const R1 = ['A 1 THz slice of the light from example 1, in a box of 1 m³.', 'The slice is 1 THz = 1.0 × 10¹² Hz wide, and V = 1 m³.', 'u × Δf = 3.47 × 10⁻¹⁸ × 1.0 × 10¹² = 3.47 × 10⁻⁶ J per m³.', 'Multiply by V = 1 m³ to get 3.47 × 10⁻⁶ J.', 'Check, 8.38 × 10¹⁴ waves × 4.14 × 10⁻²¹ J = 3.47 × 10⁻⁶ J ✔'];
    const R2 = ['At 30 THz, u = 3.47 × 10⁻¹⁸ J per m³ per Hz.', 'It runs from 29.5 to 30.5 THz, the gold strip. The zoom on the right blows it up.', 'Over this thin slice the curve is almost flat, so the energy is the bar’s height × width.', 'The box holds exactly one cubic meter, so the joules per m³ are the joules in the box.', 'Counting the waves and giving each its energy gives the same answer.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(strip, k >= 1 ? 1 : 0.35);
        op(bar, k >= 1 ? (k === 1 ? S.e(1) * 0.5 : 1) : 0);
        op(hl, k >= 2 ? 1 : 0); op(wl, k >= 1 ? 1 : 0);
        setText(a1, k === 2 ? 'area = 3.47 × 10⁻⁶ J per m³' : k === 3 ? '3.47 × 10⁻⁶ J in 1 m³' : k === 4 ? '8.38 × 10¹⁴ waves' : '');
        setText(a2, k === 4 ? '× 4.14 × 10⁻²¹ J each' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-e3: twice the frequency, four times the waves */
  addAnim('fig-L7-e3', () => {
    const g = $('L7e3-g'), r1 = $('L7e3-r1'), r2 = $('L7e3-r2');
    const S = stager('L7e3', 4, [4, 4.6, 5.2, 5.2], 'L7-ex3-w');
    const X = f => 80 + f / 70e12 * 520, Y = v => 236 - v / 4600 * 186;
    axes(g, { x0: 80, x1: 606, y0: 236, y1: 44, X, Y, xt: [[0, '0'], [15e12, '15'], [30e12, '30'], [45e12, '45'], [60e12, '60']], yt: [[0, '0'], [1000, '1,000'], [2000, '2,000'], [3000, '3,000'], [4000, '4,000']] });
    txt(g, 340, 266, 'frequency, THz', 'lb-xs'); txt(g, 80, 30, 'g(f), waves per m³ per Hz', 'lb-xs', 'start');
    const cp = []; for (let i = 0; i <= 140; i++) { const f = 70e12 * i / 140; cp.push([X(f), Y(L7gc(f))]); }
    const bars = mk('g', {}, g);
    const g30 = L7gc(3e13), g60 = L7gc(6e13);
    const b30 = rectEl(bars, 'f-ice-soft s-ice', X(29e12), Y(g30), X(31e12) - X(29e12), 236 - Y(g30), { 'stroke-width': 1.2 });
    const b60 = rectEl(bars, 'f-gold-soft s-gold', X(59e12), Y(g60), X(61e12) - X(59e12), 236 - Y(g60), { 'stroke-width': 1.2 });
    pathEl(g, 's-ice', 2.4, { d: pathOf(cp) });
    const l30 = txt(g, X(30e12), Y(g30) - 22, '838', 'lb-m tc-ink'), l60 = txt(g, X(61e12) + 8, Y(g60) + 12, '3,351', 'lb-m tc-ink', 'start');
    const div = mk('g', {}, g);
    [1, 2, 3].forEach(q => lineEl(div, 's-ink', 1.4, { x1: X(59e12), y1: Y(q * g30), x2: X(61e12), y2: Y(q * g30), 'stroke-dasharray': '3 2' }));
    txt(div, X(61e12) + 10, Y(2 * g30), '4 pieces, each 838', 'lb-xs tc-ink', 'start');
    const echo = lineEl(g, 's-ice', 1.2, { x1: X(31e12), y1: Y(g30), x2: X(59e12), y2: Y(g30), 'stroke-dasharray': '4 4' });
    const chk = txt(g, X(60e12) - 18, Y(g60) - 34, '3,351 ÷ 838 = 4.0', 'lb-xs tc-green', 'end');
    const R1 = ['Two slices of the same width, at 30 THz and at 60 THz.', 'In g(60 THz) ÷ g(30 THz), the 8π and the c³ cancel.', '60² ÷ 30² = 3,600 ÷ 900 = 4.', 'Check, g(60 THz) = 3,351 and 3,351 ÷ 838 = 4.0 ✔'];
    const R2 = ['The number of waves in a slice is set by the wave count g(f).', 'Both bars have the same width, so only their heights matter.', 'The 60 THz bar splits into exactly 4 pieces as tall as the 30 THz bar.', 'Twice the frequency gives 2² = 4 times the waves per slice.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(bars, k >= 1 ? 1 : 0.3); op(l30, k >= 1 ? 1 : 0); op(l60, k >= 1 ? 1 : 0);
        op(div, k >= 2 ? (k === 2 ? S.e(1.2) : 1) : 0); op(echo, k >= 2 ? 1 : 0);
        op(chk, k === 3 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L7-m": {"steps": [[0, 0], [51, 53], [103, 105], [155, 157], [208, 210], [260, 262]]},
    "fig-L7-s3": {"steps": [[71, 71], [72, 73], [148, 197], [240, 241]]},
    "fig-L7-s7": {"steps": [[83, 83], [84, 108], [168, 193], [252, 277]]},
    "fig-L7-s9": {"steps": [[0, 0], [8, 36], [44, 72], [80, 144]]},
    "fig-L7-e1": {"steps": [[79, 79], [80, 81], [168, 208], [272, 317]]},
    "fig-L7-e2": {"steps": [[79, 79], [80, 100], [172, 173], [272, 273], [364, 366]]},
    "fig-L7-e3": {"steps": [[79, 79], [80, 81], [172, 197], [276, 277]]}
  });
})();
