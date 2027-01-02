// The drawings of lesson 17, "The Stefan–Boltzmann law, the total glow". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, AREAD, SIGMA, TAU, WIEN_F, X3, areaPath, arrowEl, axes, bbColor, circ, fmt, hatch, headPath, line, lineEl, mk, mul, num, op, pathEl, pathOf, planckF, pos, rectEl, rgbCss, sciN, setAttr, setText, share, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L17yMax = Math.pow(X3, 3) / Math.expm1(X3);                       // top of x³/(eˣ − 1)
  const L17shape = x => (x > 700 || x <= 0) ? 0 : x * x * x / Math.expm1(x);
  const L17bump = (x, j) => x * x * x * Math.exp(-j * x);
  const L17p = T => planckF(WIEN_F * T, T);                                  // height of the peak at T

  /* fig-L17-m: the area under the curve and the T⁴ climb */
  addAnim('fig-L17-m', () => {
    const g = $('L17m-g'), sl = $('L17m-T'), out = $('L17m-To'), r1 = $('L17m-r1'), r2 = $('L17m-r2');
    const AX0 = 56, AX1 = 356, AY0 = 236, AY1 = 60, FM = 1200e12;
    const AX = f => AX0 + f / FM * (AX1 - AX0);
    const UMAX = L17p(6000) * 1.06, AY = u => AY0 - u / UMAX * (AY0 - AY1);
    axes(g, { x0: AX0, x1: AX1, y0: AY0, y1: AY1 - 10, X: v => AX(v * 1e12), Y: AY, xt: [0, 400, 800, 1200].map(v => [v, fmt(v)]), xl: 'frequency in THz', xly: AY0 + 30 });
    txt(g, AX0 + 4, AY1 - 22, 'energy per slice, u(f)', 'lb-xs', 'start');
    const gp = []; for (let i = 1; i <= 240; i++) { const f = FM * i / 240; gp.push([AX(f), AY(planckF(f, 6000))]); }
    pathEl(g, 's-ink3', 1.3, { 'stroke-dasharray': '4 4' }).setAttribute('d', pathOf([[AX0, AY0]].concat(gp)));
    txt(g, AX(WIEN_F * 6000) - 12, AY(L17p(6000)) - 4, '6,000 K', 'lb-xs', 'end');
    const area = mk('path', { class: 'f-heat-soft', opacity: 0.85 }, g), curve = pathEl(g, 's-heat', 3);
    const BX0 = 440, BX1 = 640, BY0 = 236, BY1 = 60, TM = 6000, UM = AREAD * Math.pow(6000, 4) * 1.06;
    const BX = T => BX0 + T / TM * (BX1 - BX0), BY = U => BY0 - U / UM * (BY0 - BY1);
    axes(g, { x0: BX0, x1: BX1, y0: BY0, y1: BY1 - 10, X: BX, Y: BY, xt: [[0, '0'], [2000, '2,000'], [4000, '4,000'], [6000, '6,000']], yt: [[0.5, '0.5'], [1, '1.0']], xl: 'temperature in K', xly: BY0 + 30 });
    txt(g, BX0 + 4, BY1 - 22, 'total U, in J per m³', 'lb-xs', 'start');
    const tp = []; for (let i = 0; i <= 120; i++) { const T = TM * i / 120; tp.push([BX(T), BY(AREAD * Math.pow(T, 4))]); }
    pathEl(g, 's-ink2', 2).setAttribute('d', pathOf(tp));
    const dv = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 3' }), dh = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 3' });
    const dot = circ(g, 'f-heat', BX0, BY0, 6);
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { const T = 4000 + 2000 * Math.sin(TAU * t / 16); sl.value = String(100 * Math.round(T / 100)); } },
      draw() {
        const T = Number(sl.value);
        setText(out, fmt(T) + ' K');
        const pts = [[AX0, AY0]];
        for (let i = 1; i <= 240; i++) { const f = FM * i / 240; pts.push([AX(f), AY(planckF(f, T))]); }
        curve.setAttribute('d', pathOf(pts)); area.setAttribute('d', areaPath(pts, AY0));
        const U = AREAD * Math.pow(T, 4), P = SIGMA * Math.pow(T, 4);
        pos(dot, BX(T), BY(U)); line(dv, BX(T), BY(U), BX(T), BY0); line(dh, BX0, BY(U), BX(T), BY(U));
        setText(r1, 'At ' + fmt(T) + ' K the box holds U = aT⁴ = ' + num(U, 3) + ' J in every m³.');
        setText(r2, 'A hole lets out σT⁴ = ' + sciN(P, 2) + ' W from every m². At half this temperature it would be only one sixteenth as much.');
      }
    };
  });

  /* fig-L17-s3: the same curve on two rulers */
  addAnim('fig-L17-s3', () => {
    const g = $('L17s3-g'), sl = $('L17s3-T'), out = $('L17s3-To'), r1 = $('L17s3-r1'), r2 = $('L17s3-r2');
    const LX0 = 50, LX1 = 320, RX0 = 386, RX1 = 650, Y0 = 200, Y1 = 66, FM = 1200e12, XM = 12;
    const LX = f => LX0 + f / FM * (LX1 - LX0), RX = x => RX0 + x / XM * (RX1 - RX0);
    const UMAX = L17p(6000) * 1.06, YMX = L17yMax * 1.06;
    const LY = u => Y0 - u / UMAX * (Y0 - Y1), RY = y => Y0 - y / YMX * (Y0 - Y1);
    axes(g, { x0: LX0, x1: LX1, y0: Y0, y1: Y1 - 8, X: v => LX(v * 1e12), Y: LY, xt: [0, 400, 800, 1200].map(v => [v, fmt(v)]), xl: 'frequency in THz', xly: Y0 + 30 });
    axes(g, { x0: RX0, x1: RX1, y0: Y0, y1: Y1 - 8, X: RX, Y: RY, xt: [0, 4, 8, 12].map(v => [v, String(v)]), xl: 'x = hf ÷ kT', xly: Y0 + 30 });
    txt(g, LX0, 36, 'in hertz, changes with T', 'lb-s tc-heat', 'start');
    txt(g, RX0, 36, 'in x units, never changes', 'lb-s tc-ice', 'start');
    const rp = [[RX0, Y0]]; for (let i = 1; i <= 200; i++) { const x = XM * i / 200; rp.push([RX(x), RY(L17shape(x))]); }
    mk('path', { class: 'f-ice-soft', opacity: 0.8, d: areaPath(rp, Y0) }, g);
    pathEl(g, 's-ice', 3).setAttribute('d', pathOf(rp));
    const la = mk('path', { class: 'f-heat-soft', opacity: 0.8 }, g), lc = pathEl(g, 's-heat', 3);
    const sR = rectEl(g, 'f-gold', 0, 0, 0, 0, { opacity: 0.85 }), sL = rectEl(g, 'f-gold', 0, 0, 0, 0, { opacity: 0.85 });
    const DX = 0.6;
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { const T = 4500 + 1500 * Math.sin(TAU * t / 15); sl.value = String(100 * Math.round(T / 100)); } },
      draw() {
        const T = Number(sl.value), u1 = 1.381e-23 * T / 6.626e-34;   // the doc's rounded k and h, as in the text
        setText(out, fmt(T) + ' K');
        const lp = [[LX0, Y0]]; for (let i = 1; i <= 220; i++) { const f = FM * i / 220; lp.push([LX(f), LY(planckF(f, T))]); }
        lc.setAttribute('d', pathOf(lp)); la.setAttribute('d', areaPath(lp, Y0));
        const xs = 0.4 + 3.8 * (1 - Math.cos(TAU * t / 9)), xm = xs + DX / 2;
        const hR = RY(L17shape(xm)), hL = LY(planckF(xm * u1, T));
        sR.setAttribute('x', RX(xs).toFixed(1)); sR.setAttribute('width', (RX(xs + DX) - RX(xs)).toFixed(1)); sR.setAttribute('y', hR.toFixed(1)); sR.setAttribute('height', (Y0 - hR).toFixed(1));
        sL.setAttribute('x', LX(xs * u1).toFixed(1)); sL.setAttribute('width', (LX((xs + DX) * u1) - LX(xs * u1)).toFixed(1)); sL.setAttribute('y', hL.toFixed(1)); sL.setAttribute('height', (Y0 - hL).toFixed(1));
        setText(r1, 'At ' + fmt(T) + ' K, one unit of x is kT ÷ h = ' + (u1 / 1e12).toFixed(u1 >= 1e14 ? 0 : 1) + ' THz wide.');
        setText(r2, 'Each strip in hertz is kT ÷ h times wider than its partner in x, and its height carries T³. So every strip’s area carries T⁴.');
      }
    };
  });

  /* fig-L17-s6: piling up the bumps x³e⁻ʲˣ */
  addAnim('fig-L17-s6', () => {
    const g = $('L17s6-g'), r1 = $('L17s6-r1'), r2 = $('L17s6-r2');
    const S = stager('L17s6', 6, [4, 3.8, 3.8, 3.8, 3.8, 5]);
    const X0 = 60, X1 = 420, Y0 = 220, Y1 = 58, XM = 10, YM = 1.5;
    const X = x => X0 + x / XM * (X1 - X0), Y = y => Y0 - y / YM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 8, X, Y, xt: [0, 2, 4, 6, 8, 10].map(v => [v, String(v)]), yt: [[0.5, '0.5'], [1, '1.0'], [1.5, '1.5']], xl: 'x', xly: Y0 + 30 });
    const N = 200, xsN = []; for (let i = 0; i <= N; i++) xsN.push(XM * i / N);
    const partial = (x, n) => { let s = 0; for (let j = 1; j <= n; j++) s += L17bump(x, j); return s; };
    const bands = [];
    for (let j = 1; j <= 5; j++) {
      const top = xsN.map(x => [X(x), Y(j === 5 ? L17shape(x) : partial(x, j))]);
      const bot = xsN.map(x => [X(x), Y(partial(x, j - 1))]).reverse();
      bands.push(mk('path', { class: j % 2 ? 'f-ice-soft' : 'f-gold-soft', d: pathOf(top) + ' L' + bot.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z' }, g));
    }
    const sum = pathEl(g, 's-ice', 2.6);
    pathEl(g, 's-ink2', 2, { 'stroke-dasharray': '6 4' }).setAttribute('d', pathOf(xsN.map(x => [X(x), Y(L17shape(x))])));
    txt(g, X(5.4), Y(1.02), 'x³ ÷ (eˣ − 1)', 'lb-xs', 'start');
    const LX = 452;
    txt(g, LX, 32, 'area of bump j', 'lb-xs', 'start');
    const LT = ['j = 1 · 6 ÷ 1⁴ = 6.000', 'j = 2 · 6 ÷ 2⁴ = 0.375', 'j = 3 · 6 ÷ 3⁴ = 0.074', 'j = 4 · 6 ÷ 4⁴ = 0.023'];
    const lines = LT.map((s, i) => txt(g, LX, 62 + 26 * i, s, 'lb-m', 'start'));
    const tot = txt(g, LX, 176, '', 'lb-s', 'start');
    const fin = txt(g, LX, 208, 'all bumps, π⁴ ÷ 15 = 6.494', 'lb-s tc-green', 'start');
    const TOT = ['', 'total so far 6.000', 'total so far 6.375', 'total so far 6.449', 'total so far 6.473', ''];
    const R1 = ['The area under x³ ÷ (eˣ − 1) is the number we need.', 'The first bump, x³e⁻ˣ, has area 3! ÷ 1⁴ = 6.', 'The second bump, x³e⁻²ˣ, adds 6 ÷ 2⁴ = 0.375.', 'The third bump adds 6 ÷ 3⁴ = 0.074.', 'The fourth bump adds 6 ÷ 4⁴ = 0.023.', 'All the bumps together give 6 × π⁴ ÷ 90 = π⁴ ÷ 15 = 6.494.'];
    const R2 = ['Split it into bumps x³e⁻ʲˣ, one for each j = 1, 2, 3, …', 'It already covers most of the dashed curve.', 'Total so far 6.375.', 'Total so far 6.449.', 'Total so far 6.473. The bumps shrink fast.', 'The solid line now sits right on the dashed curve.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, n = k === 5 ? 5 : k;
        bands.forEach((b, i) => op(b, i < n ? (i === n - 1 && k < 5 ? S.e(1) : 1) * 0.9 : 0));
        if (n === 0) sum.setAttribute('d', 'M0 0');
        else sum.setAttribute('d', pathOf(xsN.map(x => [X(x), Y(k === 5 ? L17shape(x) : partial(x, n))])));
        op(sum, n === 0 ? 0 : 1);
        lines.forEach((el, i) => { op(el, i < Math.min(n, 4) || k === 5 ? 1 : 0); setAttr(el, 'class', i === k - 1 ? 'lb-s' : 'lb-m'); });
        setText(tot, TOT[k]); show(fin, k === 5);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L17-s11: light leaving a hole, and the average outward share */
  addAnim('fig-L17-s11', () => {
    const g = $('L17s11-g'), r1 = $('L17s11-r1'), r2 = $('L17s11-r2'), rs = $('L17s11-reset');
    const WX = 250, HY0 = 116, HY1 = 144, HC = (HY0 + HY1) / 2, HX = WX + 12;
    const Rin = mul(11);
    for (let i = 0; i < 11; i++) { const x = 60 + Rin() * 160, y = 54 + Rin() * 150, a = Rin() * TAU; arrowEl(g, 'ink3', 1.4, 7).set(x, y, x + 26 * Math.cos(a), y + 26 * Math.sin(a)); }
    rectEl(g, 'f-metal s-ink3', WX, 34, 12, HY0 - 34, { 'stroke-width': 1 }); rectEl(g, 'f-metal s-ink3', WX, HY1, 12, 226 - HY1, { 'stroke-width': 1 });
    txt(g, 140, 30, 'inside the hot box', 'lb-xs');
    txt(g, 140, 236, 'half heads out, half heads in', 'lb-xs');
    txt(g, 310, 30, 'outside', 'lb-xs');
    const rays = []; for (let i = 0; i < 14; i++) rays.push(arrowEl(g, 'ice', 2, 8));
    const outPart = arrowEl(g, 'gold', 3.4, 9);
    // histogram of outward shares
    const HX0 = 376, HX1 = 636, HB = 206, LV = 64, NB = 10;
    const bars = []; for (let b = 0; b < NB; b++) bars.push(rectEl(g, 'f-ice', HX0 + b * (HX1 - HX0) / NB + 2, HB, (HX1 - HX0) / NB - 4, 0));
    lineEl(g, 's-ink3', 1.2, { x1: HX0, y1: HB, x2: HX1, y2: HB });
    [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(([v, s]) => { const x = HX0 + v * (HX1 - HX0); lineEl(g, 's-ink3', 1, { x1: x, y1: HB, x2: x, y2: HB + 4 }); txt(g, x, HB + 15, s, 'lb-m'); });
    txt(g, (HX0 + HX1) / 2, HB + 36, 'outward share of the speed', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: HX0, y1: HB - LV, x2: HX1, y2: HB - LV, 'stroke-dasharray': '4 4' });
    txt(g, HX1 + 6, HB - LV, 'level', 'lb-xs', 'start');
    const mean = lineEl(g, 's-green', 2.4), meanL = txt(g, 0, 50, '', 'lb-s tc-green');
    const R = mul(5);
    let counts, n, sumU, shown, acc = 0;
    const reset = () => { counts = new Array(NB).fill(0); n = 0; sumU = 0; shown = []; };
    const add = () => { const u = R(), s = R() < 0.5 ? -1 : 1; counts[Math.min(NB - 1, Math.floor(u * NB))]++; n++; sumU += u; shown.push({ a: s * Math.acos(u), u }); if (shown.length > rays.length) shown.shift(); };
    reset(); for (let i = 0; i < 240; i++) add();
    rs.addEventListener('click', () => reset());
    return {
      step(dt) { acc += dt; while (acc > 0.09) { acc -= 0.09; add(); if (n > 3000) reset(); } },
      draw() {
        rays.forEach((r, i) => { const s = shown[i]; if (!s) { show(r.g, false); return; } show(r.g, true); op(r.g, 0.15 + 0.85 * (i + 1) / shown.length); r.set(HX, HC, HX + 84 * Math.cos(s.a), HC + 84 * Math.sin(s.a)); });
        const last = shown[shown.length - 1];
        show(outPart.g, !!last); if (last) outPart.set(HX, HC, HX + Math.max(10, 84 * last.u), HC);
        const exp = n / NB;
        bars.forEach((b, i) => { const h = exp > 0 ? Math.min(140, LV * counts[i] / exp) : 0; b.setAttribute('y', (HB - h).toFixed(1)); b.setAttribute('height', h.toFixed(1)); });
        const m = n ? sumU / n : 0.5, mx = HX0 + m * (HX1 - HX0);
        show(mean, n > 0); show(meanL, n > 0);
        line(mean, mx, HB, mx, HB - 146); meanL.setAttribute('x', mx.toFixed(1)); setText(meanL, 'average ' + m.toFixed(2));
        if (n === 0) { setText(r1, '0 outward directions so far.'); setText(r2, 'Watch the bars. Directions spread evenly over a sphere give outward shares spread evenly between 0 and 1.'); }
        else { setText(r1, fmt(n) + ' outward directions so far. Their average outward share is ' + m.toFixed(2) + '.'); setText(r2, 'The bars come out level, because directions spread evenly over a sphere give outward shares spread evenly between 0 and 1 (Toolkit A4). Level bars from 0 to 1 average ½.'); }
      }
    };
  });

  /* fig-L17-e1: the power of the Sun */
  addAnim('fig-L17-e1', () => {
    const g = $('L17e1-g'), r1 = $('L17e1-r1'), r2 = $('L17e1-r2');
    const S = stager('L17e1', 5, [4.2, 4.8, 5.2, 5.2, 6.2], 'L17-ex1-w');
    const CX = 156, CY = 136, RS = 90;
    const rays = []; for (let i = 0; i < 16; i++) rays.push(lineEl(g, 's-gold', 2.4, { 'stroke-linecap': 'round', opacity: 0.75 }));
    circ(g, 's-gold', CX, CY, RS, { fill: rgbCss(bbColor(5772).rgb, 1), 'stroke-width': 2 });
    const ring = circ(g, 's-ice', CX, CY, RS + 1, { fill: 'none', 'stroke-width': 4 });
    const PXp = CX + 52, PYp = CY - 52;
    const patch = rectEl(g, 's-ink', PXp - 7, PYp - 7, 14, 14, { fill: 'none', 'stroke-width': 2.2 });
    const pg = mk('g', {}, g);
    lineEl(pg, 's-ink', 1.2, { x1: PXp + 8, y1: PYp - 6, x2: 282, y2: 66 });
    txt(pg, 286, 56, 'one square meter', 'lb-xs', 'start');
    txt(pg, 286, 76, '6.294 × 10⁷ W', 'lb-s', 'start');
    const LX = 432;
    const L = [
      txt(g, LX, 52, 'T = 5,772 K', 'lb-s', 'start'),
      txt(g, LX, 86, 'T⁴ = 1.110 × 10¹⁵', 'lb-m', 'start'),
      txt(g, LX, 120, '6.294 × 10⁷ W per m²', 'lb-m', 'start'),
      txt(g, LX, 154, 'area 6.082 × 10¹⁸ m²', 'lb-m', 'start'),
      txt(g, LX, 190, 'total', 'lb-xs', 'start'),
      txt(g, LX, 214, '3.828 × 10²⁶ W', 'lb-xl', 'start'),
      txt(g, LX, 242, 'measured 3.828 × 10²⁶ W', 'lb-xs', 'start')
    ];
    const SHOW = [0, 1, 2, 3, 4, 4, 4];
    const R1 = ['The Sun’s surface is at 5,772 K, and its radius is 6.957 × 10⁸ m.', 'T⁴ = 5,772⁴ = 1.110 × 10¹⁵ K⁴.', 'Each square meter gives σT⁴ = 5.670 × 10⁻⁸ × 1.110 × 10¹⁵ = 6.294 × 10⁷ W.', 'The surface area is 4πR² = 4 × 3.1416 × (6.957 × 10⁸)² = 6.082 × 10¹⁸ m².', 'Total power = 6.082 × 10¹⁸ × 6.294 × 10⁷ = 3.828 × 10²⁶ W.'];
    const R2 = ['How much power does it give out?', 'Raise the temperature to the fourth power first.', 'About 63 million watts from every square meter.', 'A sphere’s surface is 4πr² (Toolkit A4).', 'The Sun’s power measured from Earth is 3.828 × 10²⁶ W.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k;
        rays.forEach((r, i) => { const a = TAU * i / 16, d = (t * 14) % 16; line(r, CX + (RS + 8 + d) * Math.cos(a), CY + (RS + 8 + d) * Math.sin(a), CX + (RS + 18 + d) * Math.cos(a), CY + (RS + 18 + d) * Math.sin(a)); op(r, k >= 4 ? 0.95 : 0.55); });
        op(ring, k === 3 ? 0.5 + 0.5 * Math.sin(t * 5) : 0);
        op(patch, k >= 2 ? 1 : 0); op(pg, k === 2 ? S.e(0.8) : (k > 2 ? 0.55 : 0));
        L.forEach((el, i) => op(el, SHOW[i] <= k ? 1 : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L17-e2: skin glowing out, walls glowing back */
  addAnim('fig-L17-e2', () => {
    const g = $('L17e2-g'), r1 = $('L17e2-r1'), r2 = $('L17e2-r2'), svg = g.ownerSVGElement;
    const S = stager('L17e2', 5, [4.2, 4.4, 5, 5, 5.6], 'L17-ex2-w');
    rectEl(g, 'f-heat-soft s-heat', 60, 60, 110, 150, { rx: 10, 'stroke-width': 1.5 });
    txt(g, 115, 128, 'skin', 'lb-s'); txt(g, 115, 146, '310 K', 'lb-m');
    mk('rect', { x: 392, y: 50, width: 14, height: 170, fill: hatch(svg), class: 's-ink3', 'stroke-width': 1 }, g);
    txt(g, 399, 36, 'wall 293 K', 'lb-xs');
    const t4 = txt(g, 115, 234, '310⁴ = 9.235 × 10⁹', 'lb-m');
    const Lout = 196, Lin = 196 * 417.88 / 523.64;
    const outs = [96, 136, 176].map(y => ({ y, p: pathEl(g, 's-heat', 3, { 'stroke-dasharray': '9 6' }), h: mk('path', { class: 'f-heat' }, g) }));
    const ins = [116, 156, 196].map(y => ({ y, p: pathEl(g, 's-ice', 3, { 'stroke-dasharray': '9 6' }), h: mk('path', { class: 'f-ice' }, g) }));
    const BB = 214, BH = 150 / 523.64;
    const bars = [[470, 523.64, 'f-heat', '524', 'out'], [530, 417.88, 'f-ice', '418', 'back in'], [590, 105.76, 'f-green', '106', 'net loss']].map(([x, v, c, s, lab]) => {
      const gr = mk('g', {}, g);
      rectEl(gr, c, x, BB - v * BH, 44, v * BH, { rx: 2 });
      txt(gr, x + 22, BB - v * BH - 10, s, 'lb-s');
      txt(gr, x + 22, BB + 14, lab, 'lb-xs');
      return gr;
    });
    const unit = txt(g, 556, 250, 'W per m²', 'lb-xs');
    const R1 = ['A body at 310 K (37 °C) in a room at 293 K (20 °C).', 'T⁴ = 310⁴ = 9.235 × 10⁹ K⁴.', 'Out from the skin, σT⁴ = 5.670 × 10⁻⁸ × 9.235 × 10⁹ = 524 W per m².', 'Back from the walls, σ × 293⁴ = 418 W per m².', 'Net loss = 524 − 418 = 106 W per m².'];
    const R2 = ['How much does each square meter of skin give out, and how much comes back?', 'First the fourth power.', 'More than five 100-watt bulbs’ worth from every square meter.', 'The walls are warm too, so they glow back at the skin.', 'Skin is a few degrees cooler than 37 °C, so the real numbers are a little smaller.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, off = (t * 30) % 15;
        outs.forEach(o => { const x1 = 176, x2 = 176 + Lout; o.p.setAttribute('d', `M${x1} ${o.y} L${x2 - 8} ${o.y}`); o.p.setAttribute('stroke-dashoffset', (-off).toFixed(1)); o.h.setAttribute('d', headPath(x2, o.y, 0, 11)); });
        ins.forEach(o => { const x1 = 386, x2 = 386 - Lin; o.p.setAttribute('d', `M${x1} ${o.y} L${x2 + 8} ${o.y}`); o.p.setAttribute('stroke-dashoffset', (-off).toFixed(1)); o.h.setAttribute('d', headPath(x2, o.y, Math.PI, 11)); });
        const ko = k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0, ki = k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0;
        outs.forEach(o => { op(o.p, ko); op(o.h, ko); }); ins.forEach(o => { op(o.p, ki); op(o.h, ki); });
        op(t4, k >= 1 ? 1 : 0);
        op(bars[0], ko); op(bars[1], ki); op(bars[2], k >= 4 ? S.e(0.8) : 0); op(unit, k >= 2 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L17-e3: double the temperature, sixteen times the glow */
  addAnim('fig-L17-e3', () => {
    const g = $('L17e3-g'), r1 = $('L17e3-r1'), r2 = $('L17e3-r2');
    const S = stager('L17e3', 5, [4.2, 5, 5, 4.6, 6.2], 'L17-ex3-w');
    const X0 = 100, X1 = 430, Y0 = 222, Y1 = 64, FM = 120e12;
    const X = f => X0 + f / FM * (X1 - X0), UM = L17p(600) * 1.06, Y = u => Y0 - u / UM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 8, X: v => X(v * 1e12), Y, xt: [0, 40, 80, 120].map(v => [v, String(v)]), xl: 'frequency in THz', xly: Y0 + 30 });
    const curveG = T => { const pts = [[X0, Y0]]; for (let i = 1; i <= 220; i++) { const f = FM * i / 220; pts.push([X(f), Y(planckF(f, T))]); } const gr = mk('g', {}, g); mk('path', { class: T === 300 ? 'f-ice-soft' : 'f-heat-soft', opacity: T === 300 ? 0.95 : 0.6, d: areaPath(pts, Y0) }, gr); pathEl(gr, T === 300 ? 's-ice' : 's-heat', 3).setAttribute('d', pathOf(pts)); return gr; };
    const c6 = curveG(600), c3 = curveG(300);
    const f3 = WIEN_F * 300, f6 = WIEN_F * 600;
    const l3 = txt(g, X(f3) + 8, Y(L17p(300)) - 10, '300 K', 'lb-xs tc-ice', 'start'), l6 = txt(g, X(f6) - 12, Y(L17p(600)) - 8, '600 K', 'lb-xs tc-heat', 'end');
    const br = mk('g', {}, g);
    mk('path', { class: 's-ink', fill: 'none', 'stroke-width': 1.4, d: `M${X(f3).toFixed(1)} 50 V42 H${X(f6).toFixed(1)} V50` }, br);
    txt(br, (X(f3) + X(f6)) / 2, 30, '× 2 wider', 'lb-s');
    lineEl(br, 's-ink3', 1, { x1: X(f3), y1: Y(L17p(300)), x2: X0 + 6, y2: Y(L17p(300)), 'stroke-dasharray': '3 3' });
    lineEl(br, 's-ink3', 1, { x1: X(f6), y1: Y(L17p(600)), x2: X0 + 6, y2: Y(L17p(600)), 'stroke-dasharray': '3 3' });
    mk('path', { class: 's-ink', fill: 'none', 'stroke-width': 1.4, d: `M${X0 + 14} ${Y(L17p(300)).toFixed(1)} H${X0 + 8} V${Y(L17p(600)).toFixed(1)} H${X0 + 14}` }, br);
    txt(br, X0 - 8, (Y(L17p(300)) + Y(L17p(600))) / 2, '× 8 taller', 'lb-s', 'end');
    const BB = 214, BH = 150 / 7348.32;
    const bar = (x, v, c, s, lab) => { const gr = mk('g', {}, g); rectEl(gr, c, x, BB - v * BH, 50, v * BH, { rx: 2 }); txt(gr, x + 25, BB - v * BH - 10, s, 'lb-s'); txt(gr, x + 25, BB + 14, lab, 'lb-xs'); return gr; };
    const b3 = bar(488, 459.27, 'f-ice', '459', '300 K'), b6 = bar(576, 7348.32, 'f-heat', '7,348', '600 K');
    const unit = txt(g, 557, 250, 'W per m²', 'lb-xs');
    const x16 = txt(g, 532, 40, '× 16', 'lb-xl tc-heat');
    const R1 = ['Compare a hole at 300 K with one at 600 K.', 'At 300 K, σT⁴ = 5.670 × 10⁻⁸ × 8.1 × 10⁹ = 459 W per m².', 'At 600 K, σT⁴ = 5.670 × 10⁻⁸ × 1.296 × 10¹¹ = 7,348 W per m².', '7,348 ÷ 459 = 16 = 2⁴.', 'Why 16? The curve gets 2 times wider and 8 times taller.'];
    const R2 = ['Double the temperature. How much more does the hole glow?', 'The blue area is the energy at 300 K.', 'The orange area is the energy at 600 K.', 'Double the temperature, sixteen times the glow.', 'Area = width × height, so the area grows 2 × 8 = 16 times.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const a3 = k >= 1 ? (k === 1 ? S.e(1) : 1) : 0, a6 = k >= 2 ? (k === 2 ? S.e(1) : 1) : 0;
        op(c3, a3); op(l3, a3); op(b3, a3); op(c6, a6); op(l6, a6); op(b6, a6); op(unit, a3);
        op(x16, k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0); op(br, k === 4 ? S.e(1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L17-m": {"steps": [[2, 2], [8, 41], [86, 119], [166, 211]], "acts": [{"turn": "L17m-T", "at": 0, "to": 2, "goal": 2000.0}, {"turn": "L17m-T", "at": 3, "to": 46, "goal": 3000.0}, {"turn": "L17m-T", "at": 81, "to": 124, "goal": 4000.0}, {"turn": "L17m-T", "at": 161, "to": 216, "goal": 6000.0}]},
    "fig-L17-s3": {"steps": [[0, 0], [0, 87], [87, 237]]},
    "fig-L17-s6": {"steps": [[79, 79], [80, 101], [156, 177], [232, 253], [309, 330], [384, 386]]},
    "fig-L17-s11": {"steps": [[0, 0], [1, 60], [61, 260, 2], [261, 800, 5]], "acts": [{"press": "L17s11-reset", "at": 0}]},
    "fig-L17-e1": {"steps": [[83, 83], [84, 179], [180, 283], [284, 387], [388, 511]]},
    "fig-L17-e2": {"steps": [[83, 83], [84, 171], [172, 271], [272, 371], [372, 483]]},
    "fig-L17-e3": {"steps": [[83, 83], [84, 105], [184, 205], [285, 301], [377, 398]]}
  });
})();
