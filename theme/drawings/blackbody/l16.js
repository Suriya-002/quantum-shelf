// The drawings of lesson 16, "Wien's law, where the peak sits". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, CL, H, KB, TAU, WIEN_B, WIEN_F, X3, X5, areaPath, axes, bbColor, circ, clamp, fmt, line, lineEl, mk, op, pathEl, pathOf, pos, rainbowGrad, rectEl, rgbCss, sciN, setAttr, setText, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // the two curve shapes: per hertz x³/(eˣ − 1) and per meter of wavelength x⁵/(eˣ − 1), each scaled so its top is 1
  const L16yMax = Math.pow(X3, 3) / Math.expm1(X3), L16zMax = Math.pow(X5, 5) / Math.expm1(X5);
  const L16perHz = x => (x > 700 || x <= 0) ? 0 : x * x * x / Math.expm1(x) / L16yMax;
  const L16perLam = x => (x > 700 || x <= 0) ? 0 : Math.pow(x, 5) / Math.expm1(x) / L16zMax;
  const L16band = (g, X, l0, l1, y0, y1, op1) => rectEl(g, '', X(l0), y1, X(l1) - X(l0), y0 - y1, { fill: rainbowGrad(g.ownerSVGElement, X(l0), X(l1), 400, 700), opacity: op1 });

  /* fig-L16-m: the peak slides as the temperature changes */
  addAnim('fig-L16-m', () => {
    const g = $('L16m-g'), sl = $('L16m-T'), out = $('L16m-To'), r1 = $('L16m-r1'), r2 = $('L16m-r2');
    const X0 = 60, X1 = 590, Y0 = 214, Y1 = 62, LMAX = 4;
    const X = l => X0 + l / LMAX * (X1 - X0), Y = v => Y0 - v * (Y0 - Y1);
    L16band(g, X, 0.4, 0.7, Y0, Y1 - 8, 0.28);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 10, X, Y, xt: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map(v => [v, String(v)]), xl: 'wavelength in µm', xly: Y0 + 32 });
    txt(g, X0 - 8, Y1 - 4, 'glow', 'lb-xs', 'end');
    const area = mk('path', { class: 'f-heat-soft', opacity: 0.8 }, g);
    const curve = pathEl(g, 's-heat', 3);
    const pk = lineEl(g, 's-ink2', 1.4, { 'stroke-dasharray': '4 3' });
    const pkDot = circ(g, 'f-ink', X0, Y1, 4.5);
    const pkLab = txt(g, X0, Y1 - 18, '', 'lb-s');
    const sw = circ(g, 's-line', 634, 98, 22, { 'stroke-width': 1 });
    txt(g, 634, 134, 'glow color', 'lb-xs');
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { const T = 4750 + 2750 * Math.sin(TAU * t / 22); sl.value = String(50 * Math.round(T / 50)); } },
      draw() {
        const T = Number(sl.value);
        setText(out, fmt(T) + ' K');
        const pts = [[X(0), Y0]];
        for (let i = 1; i <= 260; i++) { const l = LMAX * i / 260; pts.push([X(l), Y(L16perLam(H * CL / (l * 1e-6 * KB * T)))]); }
        curve.setAttribute('d', pathOf(pts)); area.setAttribute('d', areaPath(pts, Y0));
        const lp = WIEN_B / T * 1e6, xp = X(lp);
        line(pk, xp, Y1, xp, Y0); pos(pkDot, xp, Y1);
        pkLab.setAttribute('x', clamp(xp, X0 + 52, X1 - 52).toFixed(1));
        const lps = lp.toFixed(lp < 1 ? 3 : 2);
        setText(pkLab, 'peak ' + lps + ' µm');
        sw.setAttribute('fill', rgbCss(bbColor(T).rgb, 1));
        setText(r1, 'At ' + fmt(T) + ' K the peak sits at ' + lps + ' µm (' + fmt(lp * 1000) + ' nm).');
        setText(r2, 'Peak wavelength × T = ' + sciN(lp * 1e-6, 3) + ' m × ' + fmt(T) + ' K = 2.898 × 10⁻³ m·K, the same at every temperature.');
      }
    };
  });

  /* fig-L16-s2: the top of the hill is flat */
  addAnim('fig-L16-s2', () => {
    const g = $('L16s2-g'), sl = $('L16s2-x'), out = $('L16s2-xo'), r1 = $('L16s2-r1'), r2 = $('L16s2-r2');
    const X0 = 70, X1 = 610, Y0 = 204, Y1 = 50, XM = 10, YM = 1.6;
    const PXX = (X1 - X0) / XM, PXY = (Y0 - Y1) / YM;
    const X = v => X0 + v * PXX, Y = v => Y0 - v * PXY;
    const yf = x => x * x * x / Math.expm1(x);
    const ys = x => (3 * x * x * Math.expm1(x) - x * x * x * Math.exp(x)) / Math.pow(Math.expm1(x), 2);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 8, X, Y, xt: [0, 2, 4, 6, 8, 10].map(v => [v, String(v)]), yt: [[0.5, '0.5'], [1, '1.0'], [1.5, '1.5']], xl: 'x = hf ÷ kT', xly: Y0 + 30 });
    txt(g, X1, Y1 - 14, 'y = x³ ÷ (eˣ − 1)', 'lb-xs tc-heat', 'end');
    const pts = []; for (let i = 1; i <= 250; i++) { const x = XM * i / 250; pts.push([X(x), Y(yf(x))]); }
    pathEl(g, 's-heat', 3).setAttribute('d', pathOf([[X0, Y0]].concat(pts)));
    const tan = lineEl(g, 's-ink2', 2.2, { 'stroke-linecap': 'round' });
    const dot = circ(g, 'f-ink', 0, 0, 6);
    const flat = txt(g, 0, 0, 'slope 0 here', 'lb-s tc-green');
    const stops = [1.0, 2.0, 2.82, 4.0, 6.0, 8.0, 2.82, 1.5];
    let xp = 1.5, demo = !reduceMotion, si = 0, hold = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        if (!demo) return;
        hold += dt;
        if (hold > 2.8) { hold = 0; si = (si + 1) % stops.length; }
        const target = stops[si];
        xp += (target - xp) * Math.min(1, dt * 3.2);
        if (Math.abs(target - xp) < 0.004) xp = target;
        sl.value = xp.toFixed(2);
      },
      draw() {
        const x = Number(sl.value), y = yf(x), s = ys(x);
        setText(out, x.toFixed(2));
        const cx = X(x), cy = Y(y), ms = -s * PXY / PXX, n = Math.hypot(1, ms), L = 72;
        line(tan, cx - L / n, cy - L * ms / n, cx + L / n, cy + L * ms / n);
        const isTop = Math.abs(s) < 0.02;
        setAttr(tan, 'class', isTop ? 's-green' : 's-ink2'); setAttr(tan, 'stroke-width', isTop ? 3.2 : 2.2);
        pos(dot, cx, cy);
        show(flat, isTop); flat.setAttribute('x', cx.toFixed(1)); flat.setAttribute('y', (cy - 18).toFixed(1));
        const xs = x.toFixed(2);
        if (Math.abs(s) < 0.005) setText(r1, 'At x = ' + xs + ' the slope is 0.00. The curve is flat, so this is the top.');
        else if (s > 0) setText(r1, 'At x = ' + xs + ' the slope is +' + s.toFixed(2) + ', so the curve still climbs.');
        else setText(r1, 'At x = ' + xs + ' the slope is −' + (-s).toFixed(2) + ', so the curve is coming down.');
        setText(r2, 'The slope is positive left of the top and negative right of it. Exactly at the top it is zero.');
      }
    };
  });

  /* fig-L16-s7: guess and improve, the staircase closing in on 2.8214 */
  addAnim('fig-L16-s7', () => {
    const g = $('L16s7-g'), r1 = $('L16s7-r1'), r2 = $('L16s7-r2');
    const S = stager('L16s7', 6, [3.8, 3.8, 3.6, 3.6, 3.6, 4.8]);
    const V0 = 2.75, V1 = 3.05, PX0 = 76, PY0 = 236, SZ = 214;
    const X = v => PX0 + (v - V0) / (V1 - V0) * SZ, Y = v => PY0 - (v - V0) / (V1 - V0) * SZ;
    const gf = x => 3 * (1 - Math.exp(-x));
    lineEl(g, 's-ink3', 1, { x1: PX0, y1: PY0, x2: PX0 + SZ, y2: PY0 });
    lineEl(g, 's-ink3', 1, { x1: PX0, y1: PY0, x2: PX0, y2: PY0 - SZ });
    [2.8, 2.9, 3.0].forEach(v => {
      lineEl(g, 's-ink3', 1, { x1: X(v), y1: PY0, x2: X(v), y2: PY0 + 4 }); txt(g, X(v), PY0 + 14, v.toFixed(1), 'lb-m');
      lineEl(g, 's-ink3', 1, { x1: PX0 - 4, y1: Y(v), x2: PX0, y2: Y(v) }); txt(g, PX0 - 8, Y(v), v.toFixed(1), 'lb-m', 'end');
    });
    lineEl(g, 's-ink3', 1.4, { x1: X(V0), y1: Y(V0), x2: X(V1), y2: Y(V1), 'stroke-dasharray': '5 4' });
    txt(g, X(3.035) + 8, Y(3.035), 'y = x', 'lb-xs', 'start');
    const cp = []; for (let i = 0; i <= 60; i++) { const v = V0 + (V1 - V0) * i / 60; cp.push([X(v), Y(gf(v))]); }
    pathEl(g, 's-heat', 2.6).setAttribute('d', pathOf(cp));
    txt(g, X(V1) + 8, Y(gf(V1)), '3(1 − e⁻ˣ)', 'lb-xs tc-heat', 'start');
    const xs = [3]; for (let i = 0; i < 6; i++) xs.push(gf(xs[i]));
    const web = pathEl(g, 's-ink', 1.8);
    const guess = circ(g, 'f-ice', X(3), PY0, 5);
    const root = 2.8214393721220787;
    const rd = circ(g, 'f-green', X(root), Y(root), 5.5), rl = txt(g, X(root) + 10, Y(root) + 16, 'crossing 2.8214', 'lb-xs tc-green', 'start');
    const LX = 392, LY = [58, 86, 114, 142, 170, 198, 228];
    txt(g, LX, 30, 'each answer is the next guess', 'lb-xs', 'start');
    const LT = ['start with x = 3', '3.0000 → 2.8506', '2.8506 → 2.8266', '2.8266 → 2.8224', '2.8224 → 2.8216', '2.8216 → 2.8215 → 2.8214', 'stops changing, x = 2.8214'];
    const lines = LT.map((s, i) => txt(g, LX, LY[i], s, i === 6 ? 'lb-s tc-green' : 'lb-m', 'start'));
    const R1 = ['Where do y = x and y = 3(1 − e⁻ˣ) cross?', 'Guess 3 gives 3(1 − e⁻³) = 2.8506.', 'Guess 2.8506 gives 2.8266.', 'Guess 2.8266 gives 2.8224.', 'Guess 2.8224 gives 2.8216.', '2.8216 gives 2.8215, then 2.8214, and it stops changing.'];
    const R2 = ['The crossing is the x we want. Start with a guess, x = 3.', 'Up to the orange curve, then across to the dashed line. That’s the next guess.', 'Down to the curve, across to the line. Each round lands closer to the crossing.', 'The steps shrink about five times each round.', 'Now the change is in the fourth decimal place.', 'So x = 2.821 solves x = 3(1 − e⁻ˣ).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        // build the staircase: move i goes from (xs[i], start) up or down to the curve, then across to the diagonal
        let d = `M${X(3).toFixed(1)} ${PY0.toFixed(1)}`;
        const moves = k === 5 ? 5 : k;
        for (let i = 0; i < moves; i++) {
          const f = (i === moves - 1 && k < 5) ? S.e(1.4) : 1;
          const y0 = i === 0 ? V0 : xs[i];
          const fu = Math.min(1, f * 2), fa = Math.max(0, f * 2 - 1);
          const yu = y0 + (xs[i + 1] - y0) * fu;
          d += ` L${X(xs[i]).toFixed(1)} ${Y(yu).toFixed(1)}`;
          if (fa > 0) d += ` L${X(xs[i] + (xs[i + 1] - xs[i]) * fa).toFixed(1)} ${Y(xs[i + 1]).toFixed(1)}`;
        }
        web.setAttribute('d', d);
        const gk = Math.min(k, 5), gfa = (k >= 1 && k < 5) ? Math.max(0, S.e(1.4) * 2 - 1) : 1;
        pos(guess, X(gk >= 1 ? xs[gk - 1] + (xs[gk] - xs[gk - 1]) * gfa : xs[0]), PY0);
        show(rd, k === 5); show(rl, k === 5);
        lines.forEach((el, i) => { op(el, i <= k || (k === 5 && i === 6) ? 1 : 0); setAttr(el, 'class', i === 6 ? 'lb-s tc-green' : (i === k ? 'lb-s' : 'lb-m')); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L16-s9: equal slices of wavelength are unequal slices of frequency */
  addAnim('fig-L16-s9', () => {
    const g = $('L16s9-g'), r1 = $('L16s9-r1'), r2 = $('L16s9-r2');
    const S = stager('L16s9', 6, 3.4);
    const XA = 80, XB = 600, YT = 66, YB = 172;
    const XL = l => XA + (l - 400) / 600 * (XB - XA);
    const XF = f => XA + (750 - f) / 450 * (XB - XA);
    const FQ = l => 3.00e8 / (l * 1e-9) / 1e12;
    txt(g, XA, 24, 'wavelength in nm, six equal slices of 100 nm', 'lb-xs', 'start');
    lineEl(g, 's-ink3', 1.2, { x1: XA, y1: YT, x2: XB, y2: YT });
    lineEl(g, 's-ink3', 1.2, { x1: XA, y1: YB, x2: XB, y2: YB });
    const FL = ['750', '600', '500', '429', '375', '333', '300'];
    for (let i = 0; i <= 6; i++) {
      const l = 400 + 100 * i;
      lineEl(g, 's-ink3', 1, { x1: XL(l), y1: YT - 5, x2: XL(l), y2: YT }); txt(g, XL(l), YT - 15, fmt(l), 'lb-m');
      lineEl(g, 's-ink3', 1, { x1: XF(FQ(l)), y1: YB, x2: XF(FQ(l)), y2: YB + 5 }); txt(g, XF(FQ(l)), YB + 15, FL[i], 'lb-m');
      lineEl(g, 's-line', 1.2, { x1: XL(l), y1: YT + 14, x2: XF(FQ(l)), y2: YB - 14 });
    }
    txt(g, XA, YB + 40, 'frequency in THz, higher to the left', 'lb-xs', 'start');
    const tb = [], bb = [];
    for (let i = 0; i < 6; i++) {
      const a = 400 + 100 * i, b = a + 100;
      tb.push(rectEl(g, i % 2 ? 'f-ice-soft' : 'f-panel', XL(a), YT, XL(b) - XL(a), 14));
      bb.push(rectEl(g, i % 2 ? 'f-ice-soft' : 'f-panel', XF(FQ(a)), YB - 14, XF(FQ(b)) - XF(FQ(a)), 14));
    }
    const poly = mk('path', { class: 'f-gold-soft', opacity: 0.75 }, g);
    const tHi = rectEl(g, 'f-gold', 0, YT, 0, 14), bHi = rectEl(g, 'f-gold', 0, YB - 14, 0, 14);
    const wLab = txt(g, 0, YB - 26, '', 'lb-s');
    const W = ['150', '100', '71', '54', '42', '33'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, a = 400 + 100 * k, b = a + 100, fa = FQ(a), fb = FQ(b);
        poly.setAttribute('d', `M${XL(a).toFixed(1)} ${YT + 14} L${XL(b).toFixed(1)} ${YT + 14} L${XF(fb).toFixed(1)} ${YB - 14} L${XF(fa).toFixed(1)} ${YB - 14} Z`);
        tHi.setAttribute('x', XL(a).toFixed(1)); tHi.setAttribute('width', (XL(b) - XL(a)).toFixed(1));
        bHi.setAttribute('x', XF(fa).toFixed(1)); bHi.setAttribute('width', (XF(fb) - XF(fa)).toFixed(1));
        op(poly, 0.35 + 0.4 * S.e(0.8));
        wLab.setAttribute('x', ((XF(fa) + XF(fb)) / 2).toFixed(1)); setText(wLab, W[k] + ' THz');
        setText(r1, 'The slice ' + fmt(a) + ' to ' + fmt(b) + ' nm holds the light from ' + FL[k] + ' to ' + FL[k + 1] + ' THz.');
        setText(r2, k === 5 ? 'That’s only 33 THz, less than a quarter of the first slice. Long-wavelength slices hold far fewer hertz.' : 'That’s ' + W[k] + ' THz of light in a slice 100 nm wide.');
        S.label();
      }
    };
  });

  /* fig-L16-e1: the Sun's two peaks */
  addAnim('fig-L16-e1', () => {
    const g = $('L16e1-g'), r1 = $('L16e1-r1'), r2 = $('L16e1-r2');
    const S = stager('L16e1', 5, [4.2, 5.2, 5.2, 5.2, 6], 'L16-ex1-w');
    const T = 5772, X0 = 60, X1 = 600, Y0 = 224, Y1 = 78, LM = 2500;
    const X = l => X0 + l / LM * (X1 - X0), Y = v => Y0 - v * (Y0 - Y1);
    L16band(g, X, 400, 700, Y0, Y1 - 8, 0.3);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 10, X, Y, xt: [0, 500, 1000, 1500, 2000, 2500].map(v => [v, fmt(v)]), xl: 'wavelength in nm', xly: Y0 + 30 });
    const pA = [[X(0), Y0]], pB = [[X(0), Y0]];
    for (let i = 1; i <= 260; i++) { const l = LM * i / 260, x = H * CL / (l * 1e-9 * KB * T); pA.push([X(l), Y(L16perLam(x))]); pB.push([X(l), Y(L16perHz(x))]); }
    const gA = mk('g', {}, g), gB = mk('g', {}, g);
    mk('path', { class: 'f-heat-soft', opacity: 0.6, d: areaPath(pA, Y0) }, gA);
    pathEl(gA, 's-heat', 3).setAttribute('d', pathOf(pA));
    pathEl(gB, 's-ice', 2.6, { 'stroke-dasharray': '7 4' }).setAttribute('d', pathOf(pB));
    txt(g, X(625), Y0 - 10, 'visible', 'lb-xs tc-ink');
    const lA = WIEN_B / T * 1e9, lB = CL / (WIEN_F * T) * 1e9;
    const mA = mk('g', {}, g), mB = mk('g', {}, g);
    lineEl(mA, 's-heat', 1.6, { x1: X(lA), y1: Y1, x2: X(lA), y2: Y0, 'stroke-dasharray': '4 3' }); circ(mA, 'f-heat', X(lA), Y1, 4.5);
    txt(mA, X(lA), 40, 'peak 502 nm', 'lb-s tc-heat');
    lineEl(mB, 's-ice', 1.6, { x1: X(lB), y1: Y1, x2: X(lB), y2: Y0, 'stroke-dasharray': '4 3' }); circ(mB, 'f-ice', X(lB), Y1, 4.5);
    const labB = txt(mB, X(lB), 58, 'peak 339 THz', 'lb-s tc-ice');
    const lg1 = txt(g, X1, 94, 'per nanometer', 'lb-xs tc-heat', 'end'), lg2 = txt(g, X1, 112, 'per hertz', 'lb-xs tc-ice', 'end');
    const R1 = ['The Sun’s surface is at 5,772 K.', 'Per wavelength the peak is at 2.898 × 10⁻³ ÷ 5,772 = 502 nm.', 'Per frequency the peak is at 5.879 × 10¹⁰ × 5,772 = 3.393 × 10¹⁴ Hz = 339 THz.', 'As a wavelength, 339 THz is 3.00 × 10⁸ ÷ (3.393 × 10¹⁴) = 884 nm.', 'Two peaks, 502 nm and 884 nm, for the same sunlight.'];
    const R2 = ['Where does its glow peak? It depends on how we slice the light.', 'That’s green-blue light, inside the rainbow strip.', 'The blue dashed curve is the same sunlight, counted in slices of equal hertz.', '884 nm is infrared, outside the rainbow strip.', 'Slices of equal nanometers and slices of equal hertz cut the light differently.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(gA, k >= 1 ? (k === 1 ? S.e(1) : 1) : 0); op(mA, k >= 1 ? (k === 1 ? S.e(1.2) : 1) : 0); op(lg1, k >= 1 ? 1 : 0);
        op(gB, k >= 2 ? (k === 2 ? S.e(1) : 1) : 0); op(mB, k >= 2 ? (k === 2 ? S.e(1.2) : 1) : 0); op(lg2, k >= 2 ? 1 : 0);
        setText(labB, k >= 3 ? '339 THz = 884 nm' : 'peak 339 THz');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L16-e2: a person's glow and a thermal camera */
  addAnim('fig-L16-e2', () => {
    const g = $('L16e2-g'), r1 = $('L16e2-r1'), r2 = $('L16e2-r2');
    const S = stager('L16e2', 4, [4.2, 5.2, 5.2, 5.8], 'L16-ex2-w');
    const T = 310, X0 = 60, X1 = 600, Y0 = 214, Y1 = 78, LM = 30;
    const X = l => X0 + l / LM * (X1 - X0), Y = v => Y0 - v * (Y0 - Y1);
    const cam = mk('g', {}, g);
    rectEl(cam, 'f-ice-soft', X(8), Y1 - 8, X(14) - X(8), Y0 - Y1 + 8, { opacity: 0.85 });
    txt(cam, (X(8) + X(14)) / 2, 40, 'thermal camera band, 8 to 14 µm', 'lb-xs tc-ice');
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 10, X, Y, xt: [0, 5, 10, 15, 20, 25, 30].map(v => [v, String(v)]), xl: 'wavelength in µm', xly: Y0 + 30 });
    const pts = [[X(0), Y0]];
    for (let i = 1; i <= 300; i++) { const l = LM * i / 300; pts.push([X(l), Y(L16perLam(H * CL / (l * 1e-6 * KB * T)))]); }
    const cg = mk('g', {}, g);
    mk('path', { class: 'f-heat-soft', opacity: 0.6, d: areaPath(pts, Y0) }, cg);
    pathEl(cg, 's-heat', 3).setAttribute('d', pathOf(pts));
    const lp = WIEN_B / T * 1e6;
    lineEl(cg, 's-heat', 1.6, { x1: X(lp), y1: Y1, x2: X(lp), y2: Y0, 'stroke-dasharray': '4 3' }); circ(cg, 'f-heat', X(lp), Y1, 4.5);
    txt(cg, X(lp), 60, 'peak 9.35 µm', 'lb-s tc-heat');
    const vis = mk('g', {}, g);
    L16band(vis, X, 0.4, 0.7, Y0, Y1 - 8, 0.9);
    lineEl(vis, 's-ink2', 1, { x1: X(0.7) + 2, y1: 132, x2: 82, y2: 118 });
    txt(vis, 86, 112, 'visible light', 'lb-xs', 'start');
    const R1 = ['A person is at about 310 K (37 °C).', 'Peak wavelength = 2.898 × 10⁻³ ÷ 310 = 9.35 × 10⁻⁶ m = 9.35 µm.', 'Visible light ends at about 0.7 µm, so 9.35 µm is about 13 times longer.', 'Thermal cameras look from about 8 to 14 µm, right on the peak.'];
    const R2 = ['Where does our own glow peak?', 'That’s far into the infrared.', 'On this scale, every color we can see fits in the thin sliver at the left.', 'That’s how they see body heat that our eyes can’t.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(cg, k >= 1 ? (k === 1 ? S.e(1) : 1) : 0);
        op(vis, k >= 2 ? (k === 2 ? S.e(1) : 1) : 0);
        op(cam, k >= 3 ? (k === 3 ? S.e(1) : 1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L16-e3: the sky's leftover glow, two peaks */
  addAnim('fig-L16-e3', () => {
    const g = $('L16e3-g'), r1 = $('L16e3-r1'), r2 = $('L16e3-r2');
    const S = stager('L16e3', 4, [4.2, 5.6, 5.2, 5.8], 'L16-ex3-w');
    const T = 2.725, X0 = 60, X1 = 600, Y0 = 214, Y1 = 78, FM = 800;
    const X = f => X0 + f / FM * (X1 - X0), Y = v => Y0 - v * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 10, X, Y, xt: [0, 200, 400, 600, 800].map(v => [v, String(v)]), xl: 'frequency in GHz', xly: Y0 + 30 });
    const pH = [[X(0), Y0]], pL = [[X(0), Y0]];
    for (let i = 1; i <= 260; i++) { const f = FM * i / 260, x = H * f * 1e9 / (KB * T); pH.push([X(f), Y(L16perHz(x))]); pL.push([X(f), Y(L16perLam(x))]); }
    const gH = mk('g', {}, g), gL = mk('g', {}, g);
    mk('path', { class: 'f-ice-soft', opacity: 0.7, d: areaPath(pH, Y0) }, gH);
    pathEl(gH, 's-ice', 3).setAttribute('d', pathOf(pH));
    pathEl(gL, 's-heat', 2.6, { 'stroke-dasharray': '7 4' }).setAttribute('d', pathOf(pL));
    const fL = CL / (WIEN_B / T) / 1e9, fH = WIEN_F * T / 1e9;
    const mL = mk('g', {}, g), mH = mk('g', {}, g);
    lineEl(mL, 's-heat', 1.6, { x1: X(fL), y1: Y1, x2: X(fL), y2: Y0, 'stroke-dasharray': '4 3' }); circ(mL, 'f-heat', X(fL), Y1, 4.5);
    txt(mL, X(fL), 40, 'peak 1.06 mm', 'lb-s tc-heat');
    lineEl(mH, 's-ice', 1.6, { x1: X(fH), y1: Y1, x2: X(fH), y2: Y0, 'stroke-dasharray': '4 3' }); circ(mH, 'f-ice', X(fH), Y1, 4.5);
    const labH = txt(mH, X(fH), 58, 'peak 160 GHz', 'lb-s tc-ice');
    const lg1 = txt(g, X1, 94, 'per hertz', 'lb-xs tc-ice', 'end'), lg2 = txt(g, X1, 112, 'per mm of wavelength', 'lb-xs tc-heat', 'end');
    const R1 = ['The sky’s leftover glow is at 2.725 K.', 'Per wavelength, the peak is at 2.898 × 10⁻³ ÷ 2.725 = 1.06 mm.', 'Per frequency, the peak is at 5.879 × 10¹⁰ × 2.725 = 1.602 × 10¹¹ Hz = 160 GHz.', 'As a wavelength, 160 GHz is 3.00 × 10⁸ ÷ (1.602 × 10¹¹) = 1.87 mm.'];
    const R2 = ['It comes from every direction in space. Where does it peak?', 'The orange dashed curve counts per millimeter of wavelength. On this frequency scale its peak sits at 282 GHz.', 'The blue curve counts the same glow per hertz.', 'Two different peaks again, 1.06 mm and 1.87 mm. Both are microwaves.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(gL, k >= 1 ? (k === 1 ? S.e(1) : 1) : 0); op(mL, k >= 1 ? (k === 1 ? S.e(1.2) : 1) : 0); op(lg2, k >= 1 ? 1 : 0);
        op(gH, k >= 2 ? (k === 2 ? S.e(1) : 1) : 0); op(mH, k >= 2 ? (k === 2 ? S.e(1.2) : 1) : 0); op(lg1, k >= 2 ? 1 : 0);
        setText(labH, k >= 3 ? '160 GHz = 1.87 mm' : 'peak 160 GHz');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L16-m": {"steps": [[2, 2], [6, 51], [84, 133], [163, 206]], "acts": [{"turn": "L16m-T", "at": 0, "to": 2, "goal": 1500.0}, {"turn": "L16m-T", "at": 3, "to": 54, "goal": 3000.0}, {"turn": "L16m-T", "at": 81, "to": 136, "goal": 5800.0}, {"turn": "L16m-T", "at": 161, "to": 208, "goal": 8000.0}]},
    "fig-L16-s2": {"steps": [[0, 0], [0, 29], [56, 89], [112, 144], [168, 202], [225, 262], [281, 318]]},
    "fig-L16-s7": {"steps": [[75, 75], [76, 105], [152, 181], [224, 252], [297, 321], [368, 370]]},
    "fig-L16-s9": {"steps": [[67, 67], [68, 85], [136, 153], [204, 221], [273, 290], [341, 358]]},
    "fig-L16-e1": {"steps": [[83, 83], [84, 109], [188, 213], [292, 293]]},
    "fig-L16-e2": {"steps": [[83, 83], [84, 105], [188, 209], [293, 313]]},
    "fig-L16-e3": {"steps": [[83, 83], [84, 109], [196, 221], [300, 301]]}
  });
})();
