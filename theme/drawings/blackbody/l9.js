// The drawings of lesson 9, "Boltzmann's rule". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, axes, circ, clamp, gaussR, line, lineEl, mk, mul, op, pathEl, pathOf, pos, rectEl, setAttr, setText, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L9k = 1.381e-23, L9m = 4.65e-26, L9g = 9.81;

  /* fig-L9-m: a popcorn atmosphere, molecules leap from a warm floor and fall back */
  addAnim('fig-L9-m', () => {
    const g = $('L9m-g'), sl = $('L9m-T'), out = $('L9m-To'), r1 = $('L9m-r1');
    const X0 = 40, X1 = 320, FL = 272, TOP = 30, HMAX = FL - TOP, G = 420, NP = 150, NB = 11, BH = 22, BX = 345, PXM = 2.9;
    lineEl(g, 's-line', 1, { x1: X0, y1: TOP, x2: X0, y2: FL, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-line', 1, { x1: X1, y1: TOP, x2: X1, y2: FL, 'stroke-dasharray': '3 4' });
    txt(g, (X0 + X1) / 2, 16, 'molecules leap up and fall back', 'lb-xs');
    txt(g, BX, 16, 'how many sit at each height', 'lb-xs', 'start');
    txt(g, (X0 + X1) / 2, FL + 16, 'warm ground', 'lb-xs');
    const shl = lineEl(g, 's-heat', 1.4, { x1: X0, x2: X1, y1: 0, y2: 0, 'stroke-dasharray': '6 4' });
    const sht = txt(g, 640, 0, 'thinned by e here', 'lb-xs tc-heat', 'end');
    const bars = [];
    for (let b = 0; b < NB; b++) bars.push(rectEl(g, 'f-ice-soft s-ice', BX, FL - (b + 1) * BH + 2, 0, BH - 4, { 'stroke-width': 1 }));
    lineEl(g, 's-ink3', 1, { x1: BX, y1: TOP, x2: BX, y2: FL });
    const curve = pathEl(g, 's-heat', 2, { 'stroke-dasharray': '5 4' });
    lineEl(g, 's-ink2', 3, { x1: X0 - 6, y1: FL + 1.5, x2: X1 + 6, y2: FL + 1.5 });
    const R = mul(909);
    let T = Number(sl.value), Tp = T;
    const Hs = () => 72 * T / 300, sg = () => Math.sqrt(Hs() * G);
    const ps = [];
    for (let i = 0; i < NP; i++) { const s = sg(); ps.push({ x: X0 + R() * (X1 - X0), y: -Hs() * Math.log(1 - R()), vx: 0.6 * s * gaussR(R), vy: s * gaussR(R), el: circ(g, 'f-ice', 0, 0, 2.8) }); }
    const expected = () => { const h = Hs(), e = []; for (let b = 0; b < NB; b++) e.push(NP * (Math.exp(-b * BH / h) - Math.exp(-(b + 1) * BH / h))); return e; };
    const cnt = expected();
    const demoList = [300, 600, 150, 450];
    let demo = !reduceMotion, di = 0, dd = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        if (demo) { dd += dt; if (dd > 7) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } }
        T = Number(sl.value);
        if (T !== Tp) { const f = Math.sqrt(T / Tp); ps.forEach(p => { p.vx *= f; p.vy *= f; }); Tp = T; }
        const s = sg();
        ps.forEach(p => {
          p.vy -= G * dt; p.y += p.vy * dt; p.x += p.vx * dt;
          if (p.y < 0) { p.y = -p.y; p.vy = s * Math.sqrt(-2 * Math.log(1 - R())); p.vx = 0.6 * s * gaussR(R); }
          if (p.x < X0) p.x += X1 - X0;
          if (p.x > X1) p.x -= X1 - X0;
        });
        const c = new Array(NB).fill(0);
        ps.forEach(p => { const b = Math.floor(p.y / BH); if (b >= 0 && b < NB) c[b]++; });
        const a = Math.min(1, dt / 1.2);
        for (let b = 0; b < NB; b++) cnt[b] += (c[b] - cnt[b]) * a;
      },
      draw() {
        setText(out, T + ' K');
        ps.forEach(p => { const vis = p.y <= HMAX; show(p.el, vis); if (vis) pos(p.el, p.x, FL - p.y); });
        for (let b = 0; b < NB; b++) bars[b].setAttribute('width', clamp(cnt[b] * PXM, 0, 310).toFixed(1));
        const h = Hs(), k1 = 1 - Math.exp(-BH / h), pts = [];
        for (let yc = BH / 2; yc <= HMAX - BH / 2 + 0.01; yc += 3) pts.push([BX + NP * Math.exp(-(yc - BH / 2) / h) * k1 * PXM, FL - yc]);
        curve.setAttribute('d', pathOf(pts));
        const ys = FL - h;
        show(shl, h <= HMAX - 14); show(sht, h <= HMAX - 14);
        line(shl, X0, ys, 640, ys); sht.setAttribute('y', (ys - 10).toFixed(1));
        setText(r1, 'T = ' + T + ' K. Air made of nitrogen would thin by a factor e every kT ÷ mg = ' + (L9k * T / (L9m * L9g) / 1000).toFixed(1) + ' km.');
      }
    };
  });

  /* fig-L9-s2: a layer of air held up by the pressure difference */
  addAnim('fig-L9-s2', () => {
    const g = $('L9s2-g'), r1 = $('L9s2-r1'), r2 = $('L9s2-r2');
    const S = stager('L9s2', 4, [4.2, 4.4, 4.8, 5.8]);
    const CX0 = 110, CX1 = 300, CY0 = 30, CY1 = 240, LY0 = 128, LY1 = 152;
    rectEl(g, 'f-panel s-line', CX0, CY0, CX1 - CX0, CY1 - CY0, { 'stroke-width': 1 });
    const layer = rectEl(g, 'f-gold-soft s-gold', CX0, LY0, CX1 - CX0, LY1 - LY0, { 'stroke-width': 1.4 });
    txt(g, CX0 - 8, 134, 'layer', 'lb-xs tc-gold', 'end'); txt(g, CX0 - 8, 148, 'Δh thick', 'lb-xs tc-gold', 'end');
    const R = mul(222), dots = [];
    for (let i = 0; i < 95; i++) { const h = -70 * Math.log(1 - R() * 0.95); if (h > CY1 - CY0 - 8) continue; dots.push({ x: CX0 + 8 + R() * (CX1 - CX0 - 16), y: CY1 - 6 - h, p: R() * 6, el: circ(g, 'f-ice', 0, 0, 2.6) }); }
    lineEl(g, 's-ink2', 3, { x1: CX0 - 10, y1: CY1 + 1.5, x2: CX1 + 10, y2: CY1 + 1.5 });
    txt(g, (CX0 + CX1) / 2, CY1 + 15, 'ground, 1 m² of it', 'lb-xs');
    const wA = arrowEl(g, 'heat', 3.2, 11), upA = arrowEl(g, 'ice', 3.2, 11), dnA = arrowEl(g, 'ice', 3.2, 11);
    wA.set(220, 140, 220, 194); upA.set(270, 214, 270, 156); dnA.set(270, 70, 270, 124);
    const tW = txt(g, 308, 140, 'weight of the layer', 'lb-xs tc-heat', 'start');
    const tU = txt(g, 308, 186, 'push from below', 'lb-xs tc-ice', 'start'), tD = txt(g, 308, 96, 'push from above', 'lb-xs tc-ice', 'start');
    // balance bars
    const QX = 446;
    const lUp = txt(g, QX, 66, 'pushes up', 'lb', 'start'), lDn = txt(g, QX, 136, 'pushes down', 'lb', 'start');
    const bUp = rectEl(g, 'f-ice-soft s-ice', QX, 78, 200, 26, { 'stroke-width': 1.2, rx: 3 }), tUp = txt(g, QX + 100, 91, 'from below', 'lb-xs tc-ink');
    const bD1 = rectEl(g, 'f-ice-soft s-ice', QX, 148, 150, 26, { 'stroke-width': 1.2, rx: 3 }), tD1 = txt(g, QX + 75, 161, 'from above', 'lb-xs tc-ink');
    const bD2 = rectEl(g, 'f-heat-soft s-heat', QX + 150, 148, 50, 26, { 'stroke-width': 1.2, rx: 3 }), tD2 = txt(g, QX + 175, 161, 'weight', 'lb-xs tc-heat');
    const eqL = lineEl(g, 's-green', 2, { x1: QX + 200, y1: 70, x2: QX + 200, y2: 184, 'stroke-dasharray': '4 3' }), eqT = txt(g, QX + 200, 198, 'equal', 'lb-xs tc-green');
    const R1 = ['A thin layer of air, Δh thick, inside a tall column.', 'Gravity pulls every molecule in the layer down.', 'The air below pushes up, and the air above pushes down.', 'The layer floats, so push from below = push from above + weight.'];
    const R2 = ['Air is more crowded near the ground, so the air just below the layer is more crowded than just above it.', 'The layer’s weight is (molecules in it) × m g = n A Δh × m g.', 'The push from below is bigger, because the air below is more crowded and presses harder.', 'Per square meter, (pressure below) − (pressure above) = n m g Δh. That is equation (2).'];
    let t = 0;
    return {
      step(dt) { S.step(dt); t += dt; },
      draw() {
        const k = S.k, e = S.e(0.8);
        dots.forEach(d => pos(d.el, d.x + 1.8 * Math.sin(4 * t + d.p), d.y + 1.8 * Math.cos(3.3 * t + 2 * d.p)));
        op(layer, k === 0 ? S.e(0.8) : 1);
        show(wA.g, k >= 1); show(tW, k >= 1); op(wA.g, k === 1 ? e : 1); op(tW, k === 1 ? e : 1);
        [upA.g, dnA.g, tU, tD].forEach(el => { show(el, k >= 2); op(el, k === 2 ? e : 1); });
        [lDn, bD2, tD2].forEach(el => { show(el, k >= 1); op(el, k === 1 ? e : 1); });
        [lUp, bUp, tUp, bD1, tD1].forEach(el => { show(el, k >= 2); op(el, k === 2 ? e : 1); });
        show(eqL, k === 3); show(eqT, k === 3);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-s5: losing the same fraction at every step, staircase against e^(-x) */
  addAnim('fig-L9-s5', () => {
    const g = $('L9s5-g'), sl = $('L9s5-n'), out = $('L9s5-no'), r1 = $('L9s5-r1'), r2 = $('L9s5-r2');
    const X = u => 80 + u * 520, Y = f => 222 - f * 170;
    axes(g, { x0: 80, x1: 620, y0: 222, y1: 40, X, Y, xt: [[0, '0'], [0.5, '0.5'], [1, '1']], yt: [[0, '0'], [Math.exp(-1), '0.368'], [1, '1']] });
    txt(g, 620, 252, 'height climbed, in units of kT ÷ mg', 'lb-xs', 'end');
    txt(g, 86, 32, 'fraction of the crowd left', 'lb-xs', 'start');
    lineEl(g, 's-line', 1, { x1: X(0), y1: Y(Math.exp(-1)), x2: X(1), y2: Y(Math.exp(-1)), 'stroke-dasharray': '3 4' });
    const curve = pathEl(g, 's-heat', 2, { 'stroke-dasharray': '6 4' });
    { const pts = []; for (let u = 0; u <= 1.0001; u += 0.01) pts.push([X(u), Y(Math.exp(-u))]); curve.setAttribute('d', pathOf(pts)); }
    txt(g, X(0.3), Y(Math.exp(-0.3)) - 18, 'smooth curve e⁻ˣ', 'lb-xs tc-heat', 'start');
    const stair = pathEl(g, 's-ice', 3);
    const endDot = circ(g, 'f-ice', X(1), Y(0.25), 5);
    let demo = !reduceMotion, dd = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        if (demo) { dd += dt; const n = Number(sl.value), hold = n >= 50 ? 3 : n < 6 ? 1.2 : 0.35; if (dd > hold) { dd = 0; sl.value = String(n >= 50 ? 2 : n + 1); } }
      },
      draw() {
        const N = Number(sl.value), keep = 1 - 1 / N;
        let d = `M${X(0)} ${Y(1)}`, f = 1;
        for (let i = 0; i < N; i++) { const u1 = (i + 1) / N; d += ` L${X(u1).toFixed(1)} ${Y(f).toFixed(1)}`; f *= keep; d += ` L${X(u1).toFixed(1)} ${Y(f).toFixed(1)}`; }
        stair.setAttribute('d', d); pos(endDot, X(1), Y(f));
        setText(out, String(N));
        const ks = String(Number(keep.toFixed(3)));
        setText(r1, 'N = ' + N + ' steps, each keeps 1 − 1/' + N + ' = ' + ks + ' of the molecules.');
        setText(r2, 'After all ' + N + ' steps, ' + ks + supS(N) + ' = ' + f.toFixed(3) + ' is left. With more and more steps it heads to e⁻¹ = 0.368.');
      }
    };
  });

  /* fig-L9-s10: chances multiply while energies add */
  addAnim('fig-L9-s10', () => {
    const g = $('L9s10-g'), r1 = $('L9s10-r1'), r2 = $('L9s10-r2');
    const S = stager('L9s10', 4, [4.4, 4.8, 5.2, 8]);
    const r = 0.6, C0 = 150, R0 = 72, CW = 38, n = 5;
    const fv = v => v === 1 ? '1' : v >= 0.1 ? v.toFixed(2) : v.toFixed(3);
    txt(g, C0 + CW * n / 2, 40, 'energy of B', 'lb-xs');
    txt(g, 40, R0 + CW * n / 2, 'energy of A', 'lb-xs', 'start');
    for (let j = 0; j < n; j++) txt(g, C0 + CW * (j + 0.5), 60, String(j), 'lb-m');
    for (let i = 0; i < n; i++) txt(g, C0 - 12, R0 + CW * (i + 0.5), String(i), 'lb-m');
    const cells = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = Math.pow(r, i + j);
      rectEl(g, 'f-panel s-line', C0 + CW * j, R0 + CW * i, CW, CW, { 'stroke-width': 1 });
      const rc = rectEl(g, 'f-violet', C0 + CW * j + 2, R0 + CW * i + 2, CW - 4, CW - 4, { rx: 3, opacity: 0 });
      const fr = rectEl(g, 's-heat', C0 + CW * j + 2, R0 + CW * i + 2, CW - 4, CW - 4, { rx: 3, fill: 'none', 'stroke-width': 2.8 });
      const tx = txt(g, C0 + CW * (j + 0.5), R0 + CW * (i + 0.5), fv(v), 'lb-xs tc-ink');
      cells.push({ i, j, v, rc, fr, tx });
    }
    // the rule w(E) as bars
    const GBX = E => 430 + 24 * E, GB = 240, GHM = 150;
    txt(g, 530, 40, 'example rule w(E) with r = 0.6', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: 418, y1: GB, x2: 642, y2: GB });
    const gb = [];
    for (let E = 0; E <= 8; E++) { const h = GHM * Math.pow(r, E); gb.push(rectEl(g, 'f-violet', GBX(E) - 9, GB - h, 18, h, { rx: 2, opacity: 0.55 })); txt(g, GBX(E), GB + 13, String(E), 'lb-m'); }
    txt(g, 530, GB + 30, 'energy E', 'lb-xs');
    const gl = txt(g, 0, 0, '', 'lb-xs tc-heat');
    const R1 = ['Thing A can have energy 0, 1, 2, 3 or 4, and so can thing B.', 'Each square holds w(E₁) × w(E₂), the chance of both.', 'Every square with total energy 3 holds the same value, 0.216.', ''];
    const R2 = ['The bars on the right show an example chance rule w(E), here with r = 0.6.', 'That is the "and" rule. Darker squares are more likely.', '1 × 0.216 = 0.6 × 0.36 = 0.36 × 0.6 = 0.216 × 1, and that is w(3).', 'So w(E₁) × w(E₂) = w(E₁ + E₂). Chances multiply while energies add.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, tot = k === 2 ? 3 : k === 3 ? Math.min(8, Math.floor(S.t / 0.85)) : -1;
        cells.forEach(c => {
          const shown = k >= 1;
          op(c.rc, shown ? 0.45 * c.v * (k === 1 ? S.e(1) : 1) : 0);
          op(c.tx, shown ? (k === 1 ? S.e(1) : 1) : 0);
          op(c.fr, c.i + c.j === tot ? 1 : 0);
        });
        gb.forEach((b, E) => op(b, E === tot ? 1 : 0.55));
        show(gl, tot >= 0);
        if (tot >= 0) { const h = GHM * Math.pow(r, tot); gl.setAttribute('x', GBX(tot).toFixed(1)); gl.setAttribute('y', (GB - h - 12).toFixed(1)); setText(gl, 'w(' + tot + ')'); }
        setText(r1, k === 3 ? 'Total energy ' + tot + '. Every square on this slanted line holds w(' + tot + ') = ' + fv(Math.pow(r, tot)) + '.' : R1[k]);
        setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-e1: how thin the air is on Everest */
  addAnim('fig-L9-e1', () => {
    const g = $('L9e1-g'), r1 = $('L9e1-r1'), r2 = $('L9e1-r2');
    const S = stager('L9e1', 6, [4.2, 4.4, 4.4, 5.2, 5.2, 6.2], 'L9-ex1-w');
    const Y = h => 250 - h * 18.33, HS = 8.72, X = f => 400 + f * 230;
    for (let i = 0; i < 24; i++) { const h0 = i * 0.5, h1 = h0 + 0.5; rectEl(g, 'f-ice', 80, Y(h1), 260, Y(h0) - Y(h1), { opacity: (0.42 * Math.exp(-(h0 + 0.25) / HS)).toFixed(3) }); }
    mk('path', { class: 'f-ink3', opacity: 0.85, d: `M80 250 L150 170 L180 182 L230 ${Y(8.85).toFixed(1)} L262 140 L290 160 L340 250 Z` }, g);
    lineEl(g, 's-ink3', 1, { x1: 70, y1: Y(0), x2: 70, y2: Y(12) });
    [0, 2, 4, 6, 8, 10, 12].forEach(h => { lineEl(g, 's-ink3', 1, { x1: 66, y1: Y(h), x2: 70, y2: Y(h) }); txt(g, 62, Y(h), h === 12 ? '12 km' : String(h), 'lb-m', 'end'); });
    txt(g, 222, Y(8.85) - 10, 'summit 8.85 km', 'lb-xs', 'end');
    const info = txt(g, 90, 22, '', 'lb tc-ink', 'start');
    // graph of the crowd against height
    lineEl(g, 's-ink3', 1, { x1: X(0), y1: Y(0), x2: X(0), y2: Y(12) });
    lineEl(g, 's-ink3', 1, { x1: X(0), y1: Y(0), x2: X(1), y2: Y(0) });
    [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(([f, s]) => { lineEl(g, 's-ink3', 1, { x1: X(f), y1: Y(0), x2: X(f), y2: Y(0) + 4 }); txt(g, X(f), Y(0) + 13, s, 'lb-m'); });
    txt(g, X(0.5), 276, 'crowd compared with sea level', 'lb-xs');
    const cv = pathEl(g, 's-ice', 2.6);
    { const pts = []; for (let h = 0; h <= 12.001; h += 0.1) pts.push([X(Math.exp(-h / HS)), Y(h)]); cv.setAttribute('d', pathOf(pts)); }
    const hl = lineEl(g, 's-ink3', 1.2, { x1: X(0), y1: Y(HS), x2: X(Math.exp(-1)), y2: Y(HS), 'stroke-dasharray': '4 3' });
    const hd = circ(g, 'f-ice', X(Math.exp(-1)), Y(HS), 5), ht = txt(g, X(Math.exp(-1)) + 10, Y(HS) - 12, '8.72 km, 0.368 left', 'lb-xs tc-ice', 'start');
    const link = lineEl(g, 's-ink3', 1, { x1: 232, y1: Y(8.85), x2: X(0.362), y2: Y(8.85), 'stroke-dasharray': '3 4' });
    const md = circ(g, 'f-heat', X(0.362), Y(8.85), 5.5);
    const mt = txt(g, 0, 0, '', 'lb-xs tc-heat');
    const rd = circ(g, 'f-green', X(0.388), Y(8.85), 5.5), rt = txt(g, X(0.388) + 10, Y(8.85) + 14, 'real air, 39%', 'lb-xs tc-green', 'start');
    const R1 = ['The top of Everest is 8.85 km up. How thin is the air there?', 'One molecule weighs mg = 4.65 × 10⁻²⁶ × 9.81 = 4.562 × 10⁻²⁵ N.', 'kT = 1.381 × 10⁻²³ × 288 = 3.977 × 10⁻²¹ J.', 'kT ÷ mg = 8,720 m. Every 8.72 km, the air thins by a factor e.', 'At 8.85 km, n ÷ n(0) = e to the power −1.015, which is 0.362.', 'Real average air, the standard atmosphere, has about 39% there.'];
    const R2 = ['The model treats air as nitrogen, all at 288 K (15 °C).', 'That is the pull of gravity on one nitrogen molecule.', 'That is the energy scale of the heat kicks.', 'The curve shows the crowd falling by the same fraction for each step up.', 'The model leaves about 36% of the sea-level crowd at the summit.', 'Real air gets colder as you climb, so the one-temperature model is a little off, but close.'];
    const INFO = ['', 'one molecule weighs mg = 4.562 × 10⁻²⁵ N', 'heat kicks have energy scale kT = 3.977 × 10⁻²¹ J', '', '', ''];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        setText(info, INFO[k]); op(info, k === 1 || k === 2 ? S.e(0.6) : 0);
        show(cv, k >= 3); op(cv, k === 3 ? S.e(1.2) : 1);
        show(hl, k >= 3); show(hd, k >= 3); show(ht, k === 3); op(hl, k === 3 ? 1 : 0.45); op(hd, k === 3 ? 1 : 0.45);
        show(link, k >= 4); show(md, k >= 4); show(mt, k >= 4);
        if (k === 4) { mt.setAttribute('x', (X(0.362) + 10).toFixed(1)); mt.setAttribute('y', (Y(8.85) - 12).toFixed(1)); mt.setAttribute('text-anchor', 'start'); setText(mt, 'summit, 36%'); }
        if (k === 5) { mt.setAttribute('x', (X(0.362) - 8).toFixed(1)); mt.setAttribute('y', (Y(8.85) - 12).toFixed(1)); mt.setAttribute('text-anchor', 'end'); setText(mt, 'model, 36%'); }
        show(rd, k === 5); show(rt, k === 5);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-e2: chance of energy E compared with energy 0 */
  addAnim('fig-L9-e2', () => {
    const g = $('L9e2-g'), r1 = $('L9e2-r1'), r2 = $('L9e2-r2');
    const S = stager('L9e2', 4, [4.4, 4.6, 4.8, 6.4], 'L9-ex2-w');
    const BXf = E => 80 + 30 * E, BASE = 228, HM = 180;
    lineEl(g, 's-ink3', 1, { x1: 62, y1: BASE, x2: 398, y2: BASE });
    const bars = [];
    for (let E = 0; E <= 10; E++) { const h = HM * Math.exp(-E); bars.push(rectEl(g, 'f-violet', BXf(E) - 11, BASE - h, 22, Math.max(h, 0.6), { rx: 2 })); txt(g, BXf(E), BASE + 13, String(E), 'lb-m'); }
    txt(g, 230, BASE + 32, 'energy E, in units of kT', 'lb-xs');
    const lab0 = txt(g, BXf(0), BASE - HM - 10, '1', 'lb-s tc-violet'), lab1 = txt(g, BXf(1), BASE - HM * Math.exp(-1) - 10, '0.368', 'lb-s tc-violet');
    const ring = rectEl(g, 's-heat', BXf(10) - 15, BASE - 9, 30, 13, { fill: 'none', 'stroke-width': 1.8, rx: 3 });
    const Z = mk('g', {}, g);
    rectEl(Z, 'f-surface s-ink3', 450, 50, 190, 178, { 'stroke-width': 1.2, rx: 6 });
    txt(Z, 545, 68, 'E = 10kT, zoomed 10,000 times', 'lb-xs');
    const zh = HM * Math.exp(-10) * 10000;
    rectEl(Z, 'f-violet', 534, 210 - zh, 22, zh, { rx: 2 });
    lineEl(Z, 's-ink3', 1, { x1: 470, y1: 210, x2: 620, y2: 210 });
    txt(Z, 545, 210 - zh - 12, '0.0000454', 'lb-s tc-violet');
    txt(Z, 545, 92, 'about 1 in 22,000', 'lb-xs tc-ink');
    lineEl(Z, 's-ink3', 1, { x1: BXf(10) + 15, y1: BASE - 9, x2: 450, y2: 120, 'stroke-dasharray': '3 3' });
    lineEl(Z, 's-ink3', 1, { x1: BXf(10) + 15, y1: BASE + 4, x2: 450, y2: 210, 'stroke-dasharray': '3 3' });
    const R1 = ['The chance of each energy, compared with energy 0.', 'The ratio is e to the power (−E ÷ kT), because C cancels.', 'E = kT gives e⁻¹ = 0.368.', 'E = 10kT gives e⁻¹⁰ = 0.0000454, about 1 in 22,000.'];
    const R2 = ['Each bar shows how likely that energy is, compared with energy 0. Each step to the right costs one more kT.', 'Both chances have the same fixed number C in front, so dividing one by the other removes it.', 'One kT of extra energy makes a state 2.718 times less likely.', 'Far too small to see, so the box on the right zooms in 10,000 times.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, hi = k === 1 ? 0 : k === 2 ? 1 : k === 3 ? 10 : -1;
        bars.forEach((b, E) => op(b, hi < 0 || E === hi ? 1 : 0.3));
        show(lab0, k === 1); show(lab1, k === 2);
        show(ring, k === 3); show(Z, k === 3); op(Z, k === 3 ? S.e(0.9) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-e3: molecules hopping between a low and a high shelf */
  addAnim('fig-L9-e3', () => {
    const g = $('L9e3-g'), r1 = $('L9e3-r1'), r2 = $('L9e3-r2');
    const S = stager('L9e3', 5, [4.2, 4, 4.6, 6.6, 7.6], 'L9-ex3-w');
    const SX0 = 60, SX1 = 360, LOW = 232, HIGH = 110, NM = 200, EG = 1e-20, KD = 0.6;
    lineEl(g, 's-ink2', 3, { x1: SX0, y1: LOW, x2: SX1, y2: LOW }); lineEl(g, 's-ink2', 3, { x1: SX0, y1: HIGH, x2: SX1, y2: HIGH });
    txt(g, SX0, LOW + 16, 'low shelf, energy 0', 'lb-xs', 'start'); txt(g, SX0, HIGH + 16, 'high shelf', 'lb-xs', 'start');
    const gap = arrowEl(g, 'heat', 2, 9); gap.set(392, LOW - 2, 392, HIGH + 2);
    txt(g, 402, (LOW + HIGH) / 2 - 8, 'gap', 'lb-xs tc-heat', 'start'); txt(g, 402, (LOW + HIGH) / 2 + 8, '1 × 10⁻²⁰ J', 'lb-xs tc-heat', 'start');
    const tT = txt(g, 500, 40, 'T = 300 K', 'lb-s', 'start');
    txt(g, 500, 86, 'on the high shelf', 'lb-xs', 'start'); const nH = txt(g, 500, 110, '', 'lb-xl', 'start');
    txt(g, 500, 176, 'on the low shelf', 'lb-xs', 'start'); const nL = txt(g, 500, 200, '', 'lb-xl', 'start');
    const rat = txt(g, 500, 238, '', 'lb-m', 'start');
    const R = mul(4242), mols = [];
    const ratio = T => Math.exp(-EG / (L9k * T));
    const p0 = ratio(300) / (1 + ratio(300));
    for (let i = 0; i < NM; i++) { const s = R() < p0 ? 1 : 0; const o = 6 + R() * 26; mols.push({ s, x: SX0 + 6 + R() * (SX1 - SX0 - 12), o, y: (s ? HIGH : LOW) - o, y0: 0, y1: 0, f: 1, el: circ(g, s ? 'f-heat' : 'f-ice', 0, 0, 3) }); }
    const R1 = ['A low shelf, and a high shelf 1 × 10⁻²⁰ J higher.', 'At 300 K, kT = 4.14 × 10⁻²¹ J.', 'E ÷ kT = 1 × 10⁻²⁰ ÷ (4.14 × 10⁻²¹) = 2.415.', 'Chance ratio = e to the power −2.415 = 0.0894, about 1 in 11.', 'At 600 K, E ÷ kT = 1.21, and the ratio is e to the power −1.21 = 0.30.'];
    const R2 = ['Heat kicks molecules up and down between them. Which shelf is more crowded?', 'Compare the shelf gap with this energy.', 'The high shelf costs 2.415 kT of extra energy.', 'Out of 200 molecules, 200 × 0.0894 ÷ 1.0894 = 16.4 sit high, so about 16 high and 184 low. The live counts wobble around these.', 'Now 200 × 0.30 ÷ 1.30 = 46 sit high. Doubling T makes the high shelf more than 3 times as likely.'];
    return {
      step(dt) {
        S.step(dt);
        const T = S.k === 4 ? 600 : 300, ku = KD * ratio(T);
        mols.forEach(m => {
          if (m.f >= 1) {
            const flip = m.s ? R() < KD * dt : R() < ku * dt;
            if (flip) { m.y0 = m.y; m.s = 1 - m.s; m.y1 = (m.s ? HIGH : LOW) - m.o; m.f = 0; setAttr(m.el, 'class', m.s ? 'f-heat' : 'f-ice'); }
          } else { m.f = Math.min(1, m.f + dt / 0.4); m.y = m.y0 + (m.y1 - m.y0) * sm(m.f); }
        });
      },
      draw() {
        const k = S.k;
        let nh = 0; mols.forEach(m => { pos(m.el, m.x, m.y); if (m.s) nh++; });
        setText(tT, 'T = ' + (k === 4 ? 600 : 300) + ' K');
        setText(nH, String(nh)); setText(nL, String(NM - nh));
        setText(rat, nh + ' ÷ ' + (NM - nh) + ' = ' + (nh / Math.max(1, NM - nh)).toFixed(3));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L9-m": {"steps": [[0, 0], [0, 100], [100, 240, 2], [240, 380, 2]], "acts": [{"turn": "L9m-T", "at": 101, "to": 130, "goal": 600.0}, {"turn": "L9m-T", "at": 241, "to": 280, "goal": 150.0}], "careful": 1},
    "fig-L9-s2": {"steps": [[83, 83], [84, 171], [172, 267], [268, 383]]},
    "fig-L9-s5": {"steps": [[2, 2], [9, 16], [67, 94], [146, 215]], "acts": [{"turn": "L9s5-n", "at": 0, "to": 2, "goal": 2.0}, {"turn": "L9s5-n", "at": 3, "to": 22, "goal": 4.0}, {"turn": "L9s5-n", "at": 61, "to": 100, "goal": 10.0}, {"turn": "L9s5-n", "at": 141, "to": 220, "goal": 50.0}]},
    "fig-L9-s10": {"steps": [[87, 87], [88, 109], [184, 185], [288, 426]]},
    "fig-L9-e1": {"steps": [[83, 83], [84, 97], [172, 185], [260, 285], [364, 366], [468, 470]]},
    "fig-L9-e2": {"steps": [[87, 87], [88, 89], [180, 181], [276, 295]]},
    "fig-L9-e3": {"steps": [[83, 83], [84, 163], [164, 255], [256, 387], [388, 539]]}
  });
})();
