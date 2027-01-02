// The drawings of lesson 2, "What did the experiments measure?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, SIGMA, TAU, WIEN_B, WIEN_F, areaPath, arrowEl, bbColor, circ, clamp, clear, fmt, line, lineEl, mk, op, pathEl, pathOf, planckF, planckL, pos, pressed, rainbowGrad, rectEl, rgbCss, sciN, setAttr, setText, show, sm, txt, waveRGB } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L2fp = T => WIEN_F * T;                 // peak frequency per slice of frequency, Hz
  const L2lp = T => WIEN_B / T;                 // peak wavelength per slice of wavelength, m
  const L2pts = (fn, a, b, X, Y, n) => { const pts = []; const N = n || 160; for (let i = 0; i <= N; i++) { const v = a + (b - a) * i / N; pts.push([X(v), Y(fn(v))]); } return pts; };
  // a rainbow strip for visible light, 380 to 750 nm, along the wavelength axis
  const L2rainbow = (g, svg, x0, x1, y, h) => mk('rect', { x: x0, y, width: x1 - x0, height: h, fill: rainbowGrad(svg, x0, x1, 380, 750) }, g);

  /* fig-L2-m: the measured curves, per frequency or per wavelength */
  addAnim('fig-L2-m', () => {
    const g = $('L2m-g'), svg = g.ownerSVGElement, sl = $('L2m-t'), out = $('L2m-to'), r1 = $('L2m-r1'), r2 = $('L2m-r2');
    const btns = [$('L2m-b0'), $('L2m-b1')];
    const XA = 70, XB = 640, YB = 222, YT = 46;
    const views = [
      { top: 300e12, X: f => XA + f / 300e12 * (XB - XA), fn: planckF, peak: L2fp, ticks: [[0, '0'], [100e12, '100'], [200e12, '200'], [300e12, '300 THz']], name: 'frequency' },
      { top: 6e-6, X: l => XA + l / 6e-6 * (XB - XA), fn: (l, T) => planckL(Math.max(l, 1e-8), T), peak: L2lp, ticks: [[0, '0'], [1e-6, '1'], [2e-6, '2'], [3e-6, '3'], [4e-6, '4'], [5e-6, '5'], [6e-6, '6 µm']], name: 'wavelength' }
    ];
    views.forEach(v => { v.umax = v.fn(v.peak(1800), 1800) * 1.08; v.Y = u => YB - u / v.umax * (YB - YT); });
    const layers = views.map((v, i) => {
      const L = mk('g', {}, g);
      lineEl(L, 's-ink3', 1, { x1: XA, y1: YB, x2: XB, y2: YB }); lineEl(L, 's-ink3', 1, { x1: XA, y1: YB, x2: XA, y2: YT - 8 });
      v.ticks.forEach(([val, s]) => { const x = v.X(val); lineEl(L, 's-ink3', 1, { x1: x, y1: YB, x2: x, y2: YB + 4 }); txt(L, x, YB + 14, s, 'lb-m'); });
      txt(L, XA + 6, YT - 14, 'energy per slice of ' + v.name, 'lb-xs', 'start');
      [1000, 1400, 1800].forEach(T => pathEl(L, 's-ink3', 1.3, { opacity: 0.4, d: pathOf(L2pts(x => v.fn(x, T), v.top * 0.002, v.top, v.X, v.Y)) }));
      if (i === 1) { L2rainbow(L, svg, v.X(380e-9), v.X(750e-9), YB + 2, 6); txt(L, v.X(565e-9), YB + 30, 'visible', 'lb-xs'); }
      else txt(L, XB, YB + 30, 'visible light starts at 430 THz, off to the right', 'lb-xs', 'end');
      txt(L, (XA + XB) / 2, YB + 48, i === 0 ? 'frequency of the slice' : 'wavelength of the slice', 'lb-xs');
      return L;
    });
    const area = mk('path', { class: 'f-heat-soft', opacity: 0.75 }, g);
    const cur = pathEl(g, 's-heat', 3);
    const pk = lineEl(g, 's-heat', 1.2, { 'stroke-dasharray': '3 3' });
    const pkDot = circ(g, 'f-heat', 0, 0, 5);
    const pkLab = txt(g, 0, 0, '', 'lb-xs tc-heat');
    let mode = 0, t = 0, demo = !reduceMotion;
    const setMode = k => { mode = k; pressed(btns, k); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        t += dt;
        if (demo) { const T = 1400 - 400 * Math.cos(TAU * t / 14); sl.value = String(10 * Math.round(T / 10)); const m = Math.floor(t / 14) % 2; if (m !== mode) setMode(m); }
      },
      draw() {
        const T = Number(sl.value), v = views[mode];
        setText(out, fmt(T) + ' K');
        layers.forEach((L, i) => show(L, i === mode));
        const pts = L2pts(x => v.fn(x, T), v.top * 0.002, v.top, v.X, v.Y);
        cur.setAttribute('d', pathOf(pts)); area.setAttribute('d', areaPath(pts, YB));
        const p = v.peak(T), xp = v.X(p), yp = v.Y(v.fn(p, T));
        line(pk, xp, YB, xp, yp); pos(pkDot, xp, yp);
        setAttr(pkLab, 'x', xp.toFixed(1)); setAttr(pkLab, 'y', (yp - 13).toFixed(1));
        const tot = sciN(SIGMA * Math.pow(T, 4), 2);
        if (mode === 0) {
          const fT = p / 1e12;
          setText(pkLab, 'peak ' + fT.toFixed(1) + ' THz');
          setText(r1, fmt(T) + ' K · peak at ' + fT.toFixed(1) + ' THz · total glow ' + tot + ' W per m²');
          setText(r2, 'Peak frequency ÷ T = ' + (p / T / 1e9).toFixed(1) + ' GHz per kelvin, the same at every temperature.');
        } else {
          const lm = p * 1e6;
          setText(pkLab, 'peak ' + lm.toFixed(2) + ' µm');
          setText(r1, fmt(T) + ' K · peak at ' + lm.toFixed(2) + ' µm · total glow ' + tot + ' W per m²');
          setText(r2, 'Peak wavelength × T = ' + lm.toFixed(3) + ' µm × ' + fmt(T) + ' K ≈ ' + fmt(lm * T) + ' µm·K = 2.898 mm·K, the same at every temperature.');
        }
      }
    };
  });

  /* fig-L2-s1: a prism spreads the glow and a detector measures each slice */
  addAnim('fig-L2-s1', () => {
    const g = $('L2s1-g'), svg = g.ownerSVGElement, r1 = $('L2s1-r1'), r2 = $('L2s1-r2');
    const hot = bbColor(1500);
    rectEl(g, 'f-sub', 20, 96, 50, 48, { rx: 4 });
    rectEl(g, '', 66, 113, 7, 14, { fill: rgbCss(hot.rgb, 1) });
    txt(g, 45, 160, 'hot box', 'lb-xs'); txt(g, 45, 174, 'at 1,500 K', 'lb-xs');
    lineEl(g, 's-gold', 3, { x1: 74, y1: 120, x2: 152, y2: 120 });
    mk('path', { class: 'f-ice-soft s-ice', 'stroke-width': 1.4, d: 'M140 152 L198 152 L169 96 Z' }, g);
    txt(g, 169, 168, 'prism', 'lb-xs');
    const SX = 300, Ys = l => 40 + (l - 0.4) / 4.8 * 170;
    for (let l = 0.4; l <= 0.701; l += 0.02) lineEl(g, '', 1.3, { x1: 186, y1: 123, x2: SX, y2: Ys(l), stroke: waveRGB(l * 1000) });
    for (let l = 0.8; l <= 5.21; l += 0.4) lineEl(g, 's-heat', 1, { x1: 186, y1: 123, x2: SX, y2: Ys(l), opacity: 0.35, 'stroke-dasharray': '3 3' });
    lineEl(g, 's-ink3', 1.4, { x1: SX + 2, y1: 34, x2: SX + 2, y2: 214 });
    txt(g, SX + 2, 24, 'visible', 'lb-xs'); txt(g, SX + 2, 228, 'infrared', 'lb-xs tc-heat');
    const det = rectEl(g, 'f-ink', SX - 6, 0, 16, 12, { rx: 2 });
    // bar chart
    const BX0 = 380, BW = 270, BY = 200, BH = 150, N = 12;
    const vals = [];
    for (let i = 0; i < N; i++) { let s = 0; for (let j = 0; j < 40; j++) s += planckL((0.4 + 0.4 * i + 0.4 * (j + 0.5) / 40) * 1e-6, 1500); vals.push(s / 40); }
    const vmax = Math.max(...vals);
    txt(g, BX0 + BW / 2, 30, 'energy in each slice', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: BX0, y1: BY, x2: BX0 + BW, y2: BY });
    const bars = vals.map((v, i) => rectEl(g, 'f-heat', BX0 + i * BW / N + 2, BY, BW / N - 4, 0));
    [[0.4, '0.4'], [1.6, '1.6'], [2.8, '2.8'], [4.0, '4.0'], [5.2, '5.2']].forEach(([l, s]) => { const x = BX0 + (l - 0.4) / 4.8 * BW; lineEl(g, 's-ink3', 1, { x1: x, y1: BY, x2: x, y2: BY + 4 }); txt(g, x, BY + 14, s, 'lb-m'); });
    txt(g, BX0 + BW / 2, BY + 32, 'slices of wavelength in µm', 'lb-xs');
    const STEP = 0.8, HOLD = 3;
    let t = 0;
    return {
      step(dt) { t += dt; if (t > N * STEP + HOLD) t = 0; },
      draw() {
        const i = Math.min(N - 1, Math.floor(t / STEP)), done = t >= N * STEP;
        const lc = 0.6 + 0.4 * i;
        det.setAttribute('y', (Ys(done ? 5.0 : lc) - 6).toFixed(1));
        op(det, done ? 0.35 : 1);
        bars.forEach((b, k) => { const f = done ? 1 : k < i ? 1 : k === i ? sm((t - k * STEP) / 0.5) : 0; const h = BH * vals[k] / vmax * f; b.setAttribute('y', (BY - h).toFixed(1)); b.setAttribute('height', Math.max(0, h).toFixed(1)); setAttr(b, 'class', k === i && !done ? 'f-gold' : 'f-heat'); });
        if (done) { setText(r1, 'The bars trace a hump, the spectrum of the glow at 1,500 K.'); setText(r2, 'Most of the energy is infrared. Only about 0.06% of it is visible light, all inside the first bar.'); }
        else { setText(r1, 'The detector sits in the slice from ' + (0.4 + 0.4 * i).toFixed(1) + ' to ' + (0.8 + 0.4 * i).toFixed(1) + ' µm.'); setText(r2, i === 0 ? 'This slice holds all the visible light, and at 1,500 K it gets very little energy.' : 'It warms up by an amount that shows the energy arriving each second.'); }
      }
    };
  });

  /* fig-L2-s5: stretch the 1,000 K curve onto the 2,000 K curve */
  addAnim('fig-L2-s5', () => {
    const g = $('L2s5-g'), r1 = $('L2s5-r1'), r2 = $('L2s5-r2');
    const S = stager('L2s5', 4, [4, 4.8, 4.8, 5.6]);
    const XA = 70, XB = 640, YB = 208, YT = 46, X = f => XA + f / 300e12 * (XB - XA);
    const umax = planckF(L2fp(2000), 2000) * 1.08, Y = u => YB - u / umax * (YB - YT);
    lineEl(g, 's-ink3', 1, { x1: XA, y1: YB, x2: XB, y2: YB }); lineEl(g, 's-ink3', 1, { x1: XA, y1: YB, x2: XA, y2: YT - 8 });
    [[0, '0'], [100e12, '100'], [200e12, '200'], [300e12, '300 THz']].forEach(([f, s]) => { lineEl(g, 's-ink3', 1, { x1: X(f), y1: YB, x2: X(f), y2: YB + 4 }); txt(g, X(f), YB + 14, s, 'lb-m'); });
    txt(g, XA + 6, YT - 16, 'energy per slice of frequency', 'lb-xs', 'start');
    const lo = pathEl(g, 's-ice', 2.6, { d: pathOf(L2pts(f => planckF(f, 1000), 3e11, 300e12, X, Y)) });
    const hi = pathEl(g, 's-heat', 2.6, { 'stroke-dasharray': '7 5', d: pathOf(L2pts(f => planckF(f, 2000), 3e11, 300e12, X, Y)) });
    const fl = L2fp(1000), fh = L2fp(2000);
    circ(g, 'f-ice', X(fl), Y(planckF(fl, 1000)), 4.5); circ(g, 'f-heat', X(fh), Y(planckF(fh, 2000)), 4.5);
    txt(g, X(fl) + 6, Y(planckF(fl, 1000)) - 14, '1,000 K', 'lb-xs tc-ice', 'start');
    txt(g, X(fh) + 12, Y(planckF(fh, 2000)) - 14, '2,000 K', 'lb-xs tc-heat', 'start');
    txt(g, X(fl), YB + 30, '58.8', 'lb-m tc-ice'); txt(g, X(fh), YB + 30, '117.6', 'lb-m tc-heat');
    const cp = pathEl(g, 's-gold', 3.4);
    const cpDot = circ(g, 'f-gold', 0, 0, 5.5);
    const note = txt(g, XB, 70, '', 'lb-s', 'end');
    const R1 = ['Two measured curves, at 1,000 K and at 2,000 K.', 'Stretch the copy 2 times wider.', 'Now stretch it 8 times taller.', 'It lands exactly on the 2,000 K curve.'];
    const R2 = ['Watch a copy of the 1,000 K curve, in gold, get stretched.', 'Its peak slides from 58.8 THz to 117.6 THz, but the copy is still too short.', 'Every point is multiplied by 8, because 2³ = 8.', 'Double the temperature, and the curve becomes 2 times wider and 8 times taller. The peak doubled, from 58.8 to 117.6 THz.'];
    const NOTE = ['', 'stretch 2 times wider', 'stretch 8 times taller', 'a perfect match'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const sx = k === 0 ? 1 : k === 1 ? 1 + S.e(2.6) : 2, sy = k <= 1 ? 1 : k === 2 ? 1 + 7 * S.e(2.6) : 8;
        show(cp, k >= 1); show(cpDot, k >= 1);
        if (k >= 1) {
          cp.setAttribute('d', pathOf(L2pts(f => sy * planckF(f / sx, 1000), 3e11, 300e12, X, Y)));
          pos(cpDot, X(fl * sx), Y(sy * planckF(fl, 1000)));
        }
        op(hi, k === 3 ? 0.55 : 1);
        setText(note, NOTE[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-s8: stretching 2 wide and 8 tall multiplies an area by 16 */
  addAnim('fig-L2-s8', () => {
    const g = $('L2s8-g'), r1 = $('L2s8-r1'), r2 = $('L2s8-r2');
    const S = stager('L2s8', 4, [4, 4.4, 4.4, 6.4]);
    // squares
    const U = 16, OX = 90, OY = 214;
    txt(g, 120, 30, 'a square', 'lb-xs');
    const rect = rectEl(g, 'f-gold-soft s-gold', OX, OY - U, U, U, { 'stroke-width': 1.5 });
    const grid = mk('g', {}, g);
    const nums = mk('g', {}, g);
    const sqLab = txt(g, OX + U, OY + 18, '', 'lb-s');
    // a hump, the 1,000 K curve, small
    const HX = 300, HW = 160, HH = 18, HY = 214;
    const shape = u => { const f = u * 250e12; return planckF(Math.max(f, 1e9), 1000) / planckF(L2fp(1000), 1000); };
    lineEl(g, 's-ink3', 1, { x1: HX, y1: HY, x2: 650, y2: HY });
    const ghost = pathEl(g, 's-ice', 1.6, { 'stroke-dasharray': '4 3' });
    const humpA = mk('path', { class: 'f-heat-soft' }, g), humpL = pathEl(g, 's-heat', 2.4);
    const hLab = txt(g, 470, 30, '', 'lb-xs');
    const ptsFor = (sx, sy) => { const pts = []; for (let i = 0; i <= 140; i++) { const u = i / 140; pts.push([HX + u * HW * sx, HY - HH * sy * shape(u)]); } return pts; };
    ghost.setAttribute('d', pathOf(ptsFor(1, 1)));
    const R1 = ['One square, and the curve at 1,000 K.', 'Stretch both 2 times wider.', 'Now stretch both 8 times taller.', 'The area grew 16 times, and 16 = 2⁴.'];
    const R2 = ['Now double the temperature and stretch both the same way.', 'The square becomes 2 squares, and the curve’s area doubles.', 'The square has become 2 × 8 = 16 squares.', 'The curve is made of tiny squares, and each one grew 16 times. So its area, the total glow, grew 16 times too.'];
    let lastK = -1;
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const sx = k === 0 ? 1 : k === 1 ? 1 + S.e(2.4) : 2, sy = k <= 1 ? 1 : k === 2 ? 1 + 7 * S.e(2.4) : 8;
        rect.setAttribute('y', (OY - U * sy).toFixed(1)); rect.setAttribute('width', (U * sx).toFixed(1)); rect.setAttribute('height', (U * sy).toFixed(1));
        if (k !== lastK) {
          lastK = k; clear(grid); clear(nums);
          if (k === 3) { for (let i = 0; i < 2; i++) for (let j = 0; j < 8; j++) { rectEl(grid, 's-gold', OX + i * U, OY - (j + 1) * U, U, U, { fill: 'none', 'stroke-width': 1 }); txt(nums, OX + i * U + U / 2, OY - (j + 0.5) * U, String(j * 2 + i + 1), 'lb-xs'); } }
        }
        if (k === 3) { Array.from(nums.childNodes).forEach((n, i) => op(n, clamp(S.t * 4 - i * 0.25, 0, 1))); }
        setText(sqLab, k === 0 ? 'area 1' : k === 1 ? 'area ' + (Math.round(sx * 10) / 10) : 'area ' + (k === 3 ? 16 : Math.round(sx * sy)));
        sqLab.setAttribute('x', (OX + U * sx / 2).toFixed(1));
        const pts = ptsFor(sx, sy);
        humpL.setAttribute('d', pathOf(pts)); humpA.setAttribute('d', areaPath(pts, HY));
        op(ghost, k >= 1 ? 1 : 0);
        setText(hLab, k === 0 ? 'the curve at 1,000 K, area A' : k === 3 ? 'the curve at 2,000 K, area 16 A' : 'stretching the curve');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-e1: the peak moves from 2.9 µm to 1.45 µm */
  addAnim('fig-L2-e1', () => {
    const g = $('L2e1-g'), svg = g.ownerSVGElement, r1 = $('L2e1-r1'), r2 = $('L2e1-r2');
    const S = stager('L2e1', 5, [4, 4.6, 4.6, 5.4, 5], 'L2-ex1-w');
    const XA = 70, XB = 640, YB = 200, YT = 52, X = l => XA + l / 6e-6 * (XB - XA);
    const norm = T => planckL(L2lp(T), T), Y = v => YB - v * (YB - YT);
    lineEl(g, 's-ink3', 1, { x1: XA, y1: YB, x2: XB, y2: YB });
    for (let i = 0; i <= 6; i++) { lineEl(g, 's-ink3', 1, { x1: X(i * 1e-6), y1: YB, x2: X(i * 1e-6), y2: YB + 4 }); txt(g, X(i * 1e-6), YB + 14, i === 6 ? '6 µm' : String(i), 'lb-m'); }
    L2rainbow(g, svg, X(380e-9), X(750e-9), YB + 2, 5);
    txt(g, X(565e-9), YB + 34, 'visible', 'lb-xs');
    txt(g, XB, YB + 36, 'each curve scaled to the same height', 'lb-xs', 'end');
    const mkCurve = (T, cls) => pathEl(g, cls, 2.8, { d: pathOf(L2pts(l => planckL(Math.max(l, 1e-8), T) / norm(T), 6e-6 * 0.004, 6e-6, X, Y)) });
    const c1 = mkCurve(1000, 's-ice'), c2 = mkCurve(2000, 's-heat');
    const p1 = X(2.9e-6), p2 = X(1.45e-6);
    const m1 = lineEl(g, 's-ice', 1.2, { x1: p1, y1: YB, x2: p1, y2: YT, 'stroke-dasharray': '3 3' }), m2 = lineEl(g, 's-heat', 1.2, { x1: p2, y1: YB, x2: p2, y2: YT, 'stroke-dasharray': '3 3' });
    const l1 = txt(g, p1 + 8, YT - 10, 'peak 2.9 µm at 1,000 K', 'lb-xs tc-ice', 'start'), l2 = txt(g, p2 - 8, YT - 10, '1.45 µm at 2,000 K', 'lb-xs tc-heat', 'end');
    const arr = arrowEl(g, 'heat', 2, 9);
    const note = txt(g, 355, 22, '', 'lb-s');
    const NOTE = ['', 'peak wavelength × T stays the same', '2.9 µm × 1,000 K = 2,900 µm·K', '2,900 ÷ 2,000 = 1.45 µm', '1.45 × 2,000 = 2,900 ✔'];
    const R1 = ['At 1,000 K the glow peaks at 2.9 µm.', 'Wien’s law says peak wavelength × T stays the same.', 'At 1,000 K the product is 2.9 µm × 1,000 K = 2,900 µm·K.', 'At 2,000 K the peak is 2,900 ÷ 2,000 = 1.45 µm.', 'Check, 1.45 µm × 2,000 K = 2,900 µm·K ✔'];
    const R2 = ['Where is the peak at 2,000 K? Follow the working below.', 'Heat it up, and the peak wavelength must shrink to keep the product fixed.', 'This number stays the same at every temperature.', 'Doubling the temperature halved the peak wavelength.', 'The new peak is still infrared, but closer to visible light.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(c2, k >= 3 ? S.e(1) * (k > 3 ? 1 : 1) : 0); op(m2, k >= 3 ? 1 : 0); op(l2, k >= 3 ? 1 : 0);
        show(arr.g, k >= 3); if (k >= 3) arr.set(p1 - 6, YT + 30, p1 - 6 - (p1 - p2 - 18) * (k === 3 ? S.e(1.4) : 1), YT + 30);
        setText(note, NOTE[k]);
        op(c1, 1); op(m1, 1); op(l1, 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-e2: a stove ring at 600 K and a room at 300 K */
  addAnim('fig-L2-e2', () => {
    const g = $('L2e2-g'), r1 = $('L2e2-r1'), r2 = $('L2e2-r2');
    const S = stager('L2e2', 5, [4, 4.4, 5.4, 5, 5.6], 'L2-ex2-w');
    rectEl(g, 'f-panel s-ink3', 40, 104, 100, 80, { rx: 6, 'stroke-width': 1 });
    rectEl(g, 'f-sub', 180, 104, 100, 80, { rx: 6 });
    txt(g, 90, 200, 'room wall', 'lb-xs'); txt(g, 90, 216, '300 K', 'lb-m');
    txt(g, 230, 200, 'stove ring', 'lb-xs'); txt(g, 230, 216, '600 K', 'lb-m');
    const law = txt(g, 160, 30, '', 'lb-s');
    // infrared wiggles leaving each tile: 1 for the room, 16 for the stove
    const wig = (x0, x1, n) => { const arr = []; for (let i = 0; i < n; i++) arr.push(pathEl(g, 's-heat', 1.3, { opacity: 0 })); return { arr, x0, x1, n }; };
    const wr = wig(40, 140, 1), ws = wig(180, 280, 16);
    const chain = txt(g, 160, 60, '', 'lb-s tc-heat');
    // bars
    const BY = 186, BH = 140, vR = 459.27, vS = 7348.3;
    lineEl(g, 's-ink3', 1, { x1: 400, y1: BY, x2: 640, y2: BY });
    const bR = rectEl(g, 'f-ice', 430, BY, 60, 0), bS = rectEl(g, 'f-heat', 540, BY, 60, 0);
    const tR = txt(g, 460, BY, '', 'lb-m'), tS = txt(g, 570, BY, '', 'lb-m');
    txt(g, 460, BY + 14, 'room', 'lb-xs'); txt(g, 570, BY + 14, 'stove', 'lb-xs');
    txt(g, 520, BY + 32, 'glow per square meter, in W', 'lb-xs');
    const blocks = mk('g', {}, g);
    for (let i = 0; i < 16; i++) rectEl(blocks, i % 2 ? 'f-heat' : 'f-gold', 540, BY - (i + 1) * BH / 16, 60, BH / 16);
    const blabel = txt(g, 570, 36, '', 'lb-m');
    let t = 0;
    const R1 = ['A room wall at 300 K and a stove ring at 600 K.', 'Stefan’s law, glow per square meter = σ × T⁴.', 'The ratio is (600 ÷ 300)⁴ = 2⁴ = 16.', 'Room 459 W/m², stove 7,348 W/m².', 'Check, 7,348 ÷ 459 = 16.0 ✔'];
    const R2 = ['The stove is twice as hot. How much more does it glow?', 'Both are treated as blackbodies, so the same σ = 5.67 × 10⁻⁸ works for both.', 'Doubling four times gives 1, 2, 4, 8, 16. Each wiggle is the room’s whole glow.', 'σ × 300⁴ = 5.67 × 10⁻⁸ × 8.1 × 10⁹ and σ × 600⁴ = 5.67 × 10⁻⁸ × 1.296 × 10¹¹.', 'Sixteen blocks of 459.27 W stack up to the stove’s 7,348 W.'];
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k;
        setText(law, k >= 1 ? 'glow per m² = σ × T⁴' : '');
        const showW = k >= 2;
        [wr, ws].forEach(w => w.arr.forEach((p, i) => {
          const n = w.n, x = w.x0 + 8 + (w.x1 - w.x0 - 16) * (n === 1 ? 0.5 : i / (n - 1)), pts = [];
          for (let j = 0; j <= 16; j++) { const y = 98 - j * 1.6; pts.push([x + (n === 1 ? 2.6 : 1.5) * Math.sin(j * 0.8 - t * 5 + i), y]); }
          p.setAttribute('d', pathOf(pts));
          const shown = showW && (w.n === 1 || k > 2 || i < Math.floor(1 + 15 * S.e(3.6)));
          op(p, shown ? 0.85 : 0);
        }));
        setText(chain, k === 2 ? ['1', '1 × 2 = 2', '2 × 2 = 4', '4 × 2 = 8', '8 × 2 = 16'][Math.min(4, Math.floor(S.t / 1))] : '');
        const showB = k >= 3, f = k === 3 ? S.e(1.4) : 1;
        const hR = showB ? BH * vR / vS * f : 0, hS = showB ? BH * f : 0;
        bR.setAttribute('y', (BY - hR).toFixed(1)); bR.setAttribute('height', hR.toFixed(1));
        bS.setAttribute('y', (BY - hS).toFixed(1)); bS.setAttribute('height', hS.toFixed(1));
        setAttr(tR, 'y', (BY - hR - 10).toFixed(1)); setAttr(tS, 'y', (BY - hS - 10).toFixed(1));
        setText(tR, showB ? '459' : ''); setText(tS, showB && k !== 4 ? '7,348' : '');
        show(blocks, k === 4); show(bS, k !== 4);
        setText(blabel, k === 4 ? '16 × 459.27 = 7,348' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-e3: the Sun's temperature from its peak */
  addAnim('fig-L2-e3', () => {
    const g = $('L2e3-g'), svg = g.ownerSVGElement, r1 = $('L2e3-r1'), r2 = $('L2e3-r2');
    const S = stager('L2e3', 5, [4, 4.6, 4.6, 5.4, 5.4], 'L2-ex3-w');
    const XA = 70, XB = 470, YB = 200, YT = 52, X = l => XA + l / 2e-6 * (XB - XA);
    const T0 = 5773, nrm = planckL(502e-9, T0), Y = v => YB - v * (YB - YT);
    const pts = L2pts(l => planckL(Math.max(l, 1e-8), T0) / nrm, 2e-6 * 0.02, 2e-6, X, Y, 200);
    // visible part of the area, in rainbow colors
    const vis = pts.filter(p => p[0] >= X(380e-9) && p[0] <= X(750e-9));
    mk('path', { d: areaPath(vis, YB), fill: rainbowGrad(svg, X(380e-9), X(750e-9), 380, 750), opacity: 0.45 }, g);
    lineEl(g, 's-ink3', 1, { x1: XA, y1: YB, x2: XB, y2: YB });
    [[0, '0'], [0.5e-6, '0.5'], [1e-6, '1.0'], [1.5e-6, '1.5'], [2e-6, '2.0 µm']].forEach(([l, s]) => { lineEl(g, 's-ink3', 1, { x1: X(l), y1: YB, x2: X(l), y2: YB + 4 }); txt(g, X(l), YB + 14, s, 'lb-m'); });
    L2rainbow(g, svg, X(380e-9), X(750e-9), YB + 2, 5);
    txt(g, X(565e-9), YB + 36, 'visible', 'lb-xs');
    pathEl(g, 's-gold', 2.8, { d: pathOf(pts) });
    const xp = X(502e-9);
    lineEl(g, 's-gold', 1.2, { x1: xp, y1: YB, x2: xp, y2: YT, 'stroke-dasharray': '3 3' });
    txt(g, xp + 8, YT - 8, 'peak near 502 nm', 'lb-xs tc-gold', 'start');
    txt(g, XB, 24, 'the Sun’s glow per slice of wavelength', 'lb-xs', 'end');
    const note = txt(g, 300, 76, '', 'lb-xs tc-ink', 'start');
    // thermometer, 0 to 6,000 K
    const TX = 580, TY = T => 196 - T / 6000 * 150;
    rectEl(g, 'f-panel s-ink3', TX - 7, 40, 14, 160, { rx: 7, 'stroke-width': 1 });
    circ(g, 'f-heat', TX, 206, 10);
    const merc = rectEl(g, 'f-heat', TX - 4, 196, 8, 0, { rx: 3 });
    [0, 2000, 4000, 6000].forEach(T => { lineEl(g, 's-ink3', 1, { x1: TX - 12, y1: TY(T), x2: TX - 7, y2: TY(T) }); txt(g, TX - 16, TY(T), fmt(T), 'lb-m', 'end'); });
    const tLab = txt(g, TX + 14, TY(5773), '', 'lb-s', 'start'), mLab = txt(g, TX, 234, '', 'lb-xs tc-green');
    const NOTE = ['', 'T = b ÷ peak wavelength', '502 nm = 5.02 × 10⁻⁷ m', 'T = 2.898 × 10⁻³ ÷ (5.02 × 10⁻⁷) = 5,773 K', 'measured another way, 5,772 K'];
    const R1 = ['The Sun’s glow peaks near 502 nm.', 'Turn Wien’s law around, T = b ÷ peak wavelength.', 'Change 502 nm into meters, 5.02 × 10⁻⁷ m.', 'T = 2.898 × 10⁻³ ÷ (5.02 × 10⁻⁷) = 5,773 K.', 'Compare, 5,772 K from the Sun’s power and size.'];
    const R2 = ['Use Wien’s law backwards to find the temperature.', 'b = 2.898 × 10⁻³ m·K, so we only need the peak wavelength in meters.', '1 nm is 10⁻⁹ m, so 502 nm = 502 × 10⁻⁹ m.', 'The thermometer fills to the Sun’s surface temperature.', 'The two numbers agree, so the peak really works as a thermometer.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        setText(note, NOTE[k]);
        const T = k >= 3 ? 5773 * (k === 3 ? S.e(1.8) : 1) : 0, h = 196 - TY(T);
        merc.setAttribute('y', (196 - h).toFixed(1)); merc.setAttribute('height', Math.max(0, h).toFixed(1));
        setText(tLab, k >= 3 ? fmt(T) + ' K' : '');
        setText(mLab, k === 4 ? 'measured 5,772 K' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L2-m": {"steps": [[2, 2], [6, 51], [84, 129], [163, 165], [243, 298]], "acts": [{"turn": "L2m-t", "at": 0, "to": 2, "goal": 1000.0}, {"turn": "L2m-t", "at": 3, "to": 54, "goal": 1400.0}, {"turn": "L2m-t", "at": 81, "to": 132, "goal": 1800.0}, {"press": "L2m-b1", "at": 165}, {"turn": "L2m-t", "at": 241, "to": 300, "goal": 1000.0}]},
    "fig-L2-s1": {"steps": [[0, 0], [0, 26], [32, 90], [96, 192]]},
    "fig-L2-s5": {"steps": [[79, 79], [80, 133], [176, 229], [272, 273]]},
    "fig-L2-s8": {"steps": [[79, 79], [80, 129], [168, 217], [256, 281]]},
    "fig-L2-e1": {"steps": [[79, 79], [80, 81], [172, 173], [264, 293], [373, 394]]},
    "fig-L2-e2": {"steps": [[79, 79], [80, 167], [168, 275], [276, 375], [376, 487]]},
    "fig-L2-e3": {"steps": [[79, 79], [80, 81], [172, 173], [264, 301], [372, 374]]}
  });
})();
