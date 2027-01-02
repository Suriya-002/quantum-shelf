// The drawings of lesson 19, "Real blackbodies, from the Sun to the sky's leftover glow". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, TAU, areaPath, arrowEl, bbColor, circ, clamp, fmt, lerp, line, lineEl, mk, op, pathClip, pathEl, pathOf, planckF, pressed, rainbowGrad, rectEl, rgbCss, sciN, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // glow per m² per metre of wavelength, (c/4) × Lesson 16's curve, with the sum constants used in the text
  const L19h = 6.626e-34, L19k = 1.381e-23, L19c = 3.00e8, L19b = 2.898e-3, L19sig = 5.670e-8;
  const L19M = (lam, T) => 2 * Math.PI * L19h * L19c * L19c / Math.pow(lam, 5) / Math.expm1(L19h * L19c / (lam * L19k * T));
  const L19peak = l => { const r2 = v => (Math.round(v * 100 + 1e-7) / 100).toFixed(2); return l >= 1e-3 ? r2(l * 1e3) + ' mm' : l >= 1e-6 ? r2(l * 1e6) + ' µm' : Math.round(l * 1e9) + ' nm'; };

  /* fig-L19-m: glow curves of real objects */
  addAnim('fig-L19-m', () => {
    const g = $('L19m-g'), svg = g.ownerSVGElement, r1 = $('L19m-r1'), r2 = $('L19m-r2');
    const btns = [0, 1, 2, 3, 4, 5].map(i => $('L19m-b' + i));
    const OB = [
      { n: 'Microwave sky', T: 2.72548, ts: '2.725 K', r1: 'The microwave sky, 2.725 K. Its glow peaks at 1.06 mm, in the microwaves.', r2: 'Each square meter gives out only 3.13 × 10⁻⁶ W. This is the leftover glow of the young universe.' },
      { n: 'A person', T: 310, ts: '310 K', r1: 'A person, 310 K. The glow peaks at 9.35 µm, in the infrared.', r2: 'Each square meter gives out about 524 W. Eyes can’t see this glow, but thermal cameras can.' },
      { n: 'First red glow', T: 798, ts: '798 K', r1: 'The first red glow, 798 K. The peak is at 3.63 µm, still in the infrared.', r2: 'Only the faint short tail of the curve reaches red light, so a body this hot glows dull red in the dark.' },
      { n: 'Bulb filament', T: 2800, ts: '2,800 K', r1: 'A bulb filament, 2,800 K. The peak is at 1.04 µm, just past red.', r2: 'Only about 6% of its glow is visible light (Worked example 1), so it looks warm yellow-white.' },
      { n: 'The Sun', T: 5772, ts: '5,772 K', r1: 'The Sun, 5,772 K. Its glow peaks at 502 nm, blue-green light.', r2: 'Each square meter gives out σT⁴ = 6.29 × 10⁷ W. To our eyes the mix of all its colors looks white.' },
      { n: 'Sirius', T: 9850, ts: '9,850 K', r1: 'Sirius, 9,850 K. The peak is at 294 nm, in the ultraviolet.', r2: 'Its visible part is strongest at the blue end, so it looks blue-white.' }
    ];
    const X0 = 60, X1 = 520, D = 92, Y0 = 222, H = 168, L0 = 1e-7;
    const X = l => X0 + D * Math.log10(l / L0);
    mk('rect', { x: X(4e-7), y: Y0 - H - 6, width: X(7e-7) - X(4e-7), height: H + 6, fill: rainbowGrad(svg, X(4e-7), X(7e-7), 400, 700), opacity: 0.22 }, g);
    mk('rect', { x: X(4e-7), y: Y0 + 2, width: X(7e-7) - X(4e-7), height: 8, fill: rainbowGrad(svg, X(4e-7), X(7e-7), 400, 700) }, g);
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 });
    [[1e-7, '0.1 µm'], [1e-6, '1 µm'], [1e-5, '10 µm'], [1e-4, '100 µm'], [1e-3, '1 mm'], [1e-2, '10 mm']].forEach(([l, s]) => { lineEl(g, 's-ink3', 1, { x1: X(l), y1: Y0, x2: X(l), y2: Y0 + 14 }); txt(g, X(l), Y0 + 24, s, 'lb-m'); });
    txt(g, (X(4e-7) + X(7e-7)) / 2, 266, 'visible', 'lb-xs'); txt(g, X(1e-5), 266, 'infrared', 'lb-xs'); txt(g, X(3e-3), 266, 'microwave', 'lb-xs');
    const area = mk('path', { class: 'f-heat-soft', opacity: 0.75 }, g), curve = pathEl(g, 's-heat', 2.6);
    const pk = lineEl(g, 's-ink2', 1.2, { 'stroke-dasharray': '4 3' }), pkl = txt(g, 0, 40, '', 'lb-xs tc-ink');
    // right column
    const CX = 600, nm = txt(g, CX, 64, '', 'lb-s'), tm = txt(g, CX, 86, '', 'lb-m');
    const sw = circ(g, 'f-panel s-line', CX, 140, 30, { 'stroke-width': 1.2 }), swc = txt(g, CX, 186, '', 'lb-xs');
    txt(g, CX, 212, 'σT⁴ per m²', 'lb-xs'); const pw = txt(g, CX, 232, '', 'lb-m');
    let cur = 4, Tfrom = 5772, tt = 1, demo = !reduceMotion, hold = 0;
    const pick = i => { if (i === cur) return; Tfrom = Tshow(); cur = i; tt = 0; pressed(btns, i); };
    let Tnow = 5772; const Tshow = () => Tnow;
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; pick(i); }));
    pressed(btns, 4);
    return {
      step(dt) { tt = Math.min(1, tt + dt / 0.9); if (demo) { hold += dt; if (hold > 4.6) { hold = 0; pick((cur + 1) % OB.length); } } },
      draw() {
        const o = OB[cur], f = sm(tt);
        Tnow = Math.exp(lerp(Math.log(Tfrom), Math.log(o.T), f));
        const T = Tnow, lp = L19b / T, top = L19M(lp, T), pts = [];
        for (let i = 0; i <= 320; i++) { const l = L0 * Math.pow(10, 5 * i / 320); const v = L19M(l, T) / top; pts.push([X(l), Y0 - H * (isFinite(v) ? v : 0)]); }
        curve.setAttribute('d', pathOf(pts)); area.setAttribute('d', areaPath(pts, Y0));
        const px = X(lp); line(pk, px, Y0, px, Y0 - H - 6);
        setAttr(pkl, 'x', clamp(px, X0 + 36, X1 - 36).toFixed(1)); setText(pkl, 'peak ' + L19peak(lp));
        setText(nm, o.n); setText(tm, o.ts);
        if (o.T >= 790) { const c = bbColor(o.T); setAttr(sw, 'style', 'fill:' + rgbCss(c.rgb, o.T < 1000 ? 0.55 : 1)); setText(swc, 'glow color'); }
        else { setAttr(sw, 'style', ''); setText(swc, 'no visible glow'); }
        setText(pw, sciN(L19sig * Math.pow(o.T, 4), 2).replace(' × 10⁰', '') + ' W');
        setText(r1, o.r1); setText(r2, o.r2);
      }
    };
  });

  /* fig-L19-s3: a gray body is a blackbody curve scaled by ε */
  addAnim('fig-L19-s3', () => {
    const g = $('L19s3-g'), r1 = $('L19s3-r1'), r2 = $('L19s3-r2'), sl = $('L19s3-e'), out = $('L19s3-eo');
    const btns = [0, 1, 2, 3, 4].map(i => $('L19s3-b' + i));
    const PR = [[0.02, 'polished silver'], [0.03, 'aluminium foil'], [0.9, 'paint'], [0.98, 'human skin'], [1, 'a blackbody']];
    const T = 310, X0 = 70, X1 = 470, Y0 = 212, H = 162, LM = 30e-6;
    const X = l => X0 + (X1 - X0) * l / LM, lp = L19b / T, top = L19M(lp, T), BB = L19sig * Math.pow(T, 4);
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 });
    [0, 5, 10, 15, 20, 25, 30].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v * 1e-6), y1: Y0, x2: X(v * 1e-6), y2: Y0 + 4 }); txt(g, X(v * 1e-6), Y0 + 14, String(v), 'lb-m'); });
    txt(g, (X0 + X1) / 2, Y0 + 36, 'wavelength in µm · a surface at 310 K', 'lb-xs');
    const bpts = []; for (let i = 0; i <= 200; i++) { const l = Math.max(0.3e-6, LM * i / 200); bpts.push([X(l), Y0 - H * L19M(l, T) / top]); }
    const fill = mk('path', { class: 'f-ice-soft' }, g), gray = pathEl(g, 's-ice', 2.6);
    pathEl(g, 's-ink2', 1.6, { 'stroke-dasharray': '6 4', d: pathOf(bpts) });
    lineEl(g, 's-ink3', 1, { x1: X(lp), y1: Y0, x2: X(lp), y2: Y0 - H - 6, 'stroke-dasharray': '3 4' }); txt(g, X(lp), Y0 - H - 16, 'peak 9.35 µm', 'lb-xs');
    txt(g, X(19e-6), Y0 - H * L19M(19e-6, T) / top - 14, 'blackbody', 'lb-xs', 'start');
    const RX = 500, eT = txt(g, RX, 72, '', 'lb-xl', 'start'), nT = txt(g, RX, 102, '', 'lb-s', 'start');
    txt(g, RX, 140, 'glow per m²', 'lb-xs', 'start'); const gT = txt(g, RX, 164, '', 'lb-s', 'start'); const bT = txt(g, RX, 190, 'blackbody 524 W/m²', 'lb-xs', 'start');
    let demo = !reduceMotion, di = 3, hold = 0;
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; sl.value = String(PR[i][0]); }));
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (demo) { hold += dt; if (hold > 3.6) { hold = 0; di = (di + 1) % PR.length; sl.value = String(PR[di][0]); } } },
      draw() {
        const e = Number(sl.value), pi = PR.findIndex(p => Math.abs(p[0] - e) < 1e-9);
        btns.forEach((b, i) => setAttr(b, 'aria-pressed', i === pi ? 'true' : 'false'));
        const pts = bpts.map(([x, y]) => [x, Y0 - (Y0 - y) * e]);
        gray.setAttribute('d', pathOf(pts)); fill.setAttribute('d', areaPath(pts, Y0));
        const glow = e * BB, gs = glow >= 100 ? String(Math.round(glow)) : glow.toFixed(1);
        setText(out, e.toFixed(2)); setText(eT, 'ε = ' + e.toFixed(2)); setText(nT, pi >= 0 ? PR[pi][1] : 'your surface'); setText(gT, gs + ' W/m²');
        setText(r1, 'ε = ' + e.toFixed(2) + (pi >= 0 ? ', ' + PR[pi][1] : '') + '. Glow = ' + e.toFixed(2) + ' × 523.6 = ' + gs + ' W/m².');
        setText(r2, 'The curve keeps its shape and its peak at 9.35 µm. It is just ' + e.toFixed(2) + ' times as tall everywhere.');
      }
    };
  });

  /* fig-L19-s6: a star's power is its area times σT⁴ */
  addAnim('fig-L19-s6', () => {
    const g = $('L19s6-g'), r1 = $('L19s6-r1'), r2 = $('L19s6-r2');
    const S = stager('L19s6', 4, [4.5, 5, 5, 5.5]);
    const CX = 180, CY = 130, R = 92;
    circ(g, 'f-gold-soft s-gold', CX, CY, R, { 'stroke-width': 2 });
    const grid = mk('g', {}, g);
    [-55, -25, 0, 25, 55].forEach(d => { const a = d * Math.PI / 180, y = CY - R * Math.sin(a), w = R * Math.cos(a); mk('ellipse', { class: 's-gold', fill: 'none', cx: CX, cy: y, rx: w, ry: w * 0.16, 'stroke-width': 1 }, grid); });
    [0.35, 0.72].forEach(f => mk('ellipse', { class: 's-gold', fill: 'none', cx: CX, cy: CY, rx: R * f, ry: R, 'stroke-width': 1 }, grid));
    lineEl(grid, 's-gold', 1, { x1: CX, y1: CY - R, x2: CX, y2: CY + R });
    const rad = mk('g', {}, g); const ra = -0.6;
    lineEl(rad, 's-ink', 2, { x1: CX, y1: CY, x2: CX + R * Math.cos(ra), y2: CY + R * Math.sin(ra) }); circ(rad, 'f-ink', CX, CY, 3);
    txt(rad, CX + 0.5 * R * Math.cos(ra) - 8, CY + 0.5 * R * Math.sin(ra) - 12, 'R', 'lb-s');
    const patch = mk('path', { class: 'f-heat', d: `M${CX + 84} ${CY - 34} L${CX + 92} ${CY - 26} L${CX + 92} ${CY - 6} L${CX + 84} ${CY - 12} Z` }, g);
    const pAr = [-30, -18, -6].map(dy => arrowEl(g, 'heat', 2, 8).set(CX + 96, CY + dy, CX + 136, CY + dy));
    const all = mk('g', {}, g), allA = [];
    for (let i = 0; i < 16; i++) { const a = i * TAU / 16; allA.push({ a, ar: arrowEl(all, 'heat', 2, 8) }); }
    const TX = 360, eqs = ['1 m² gives out σT⁴', 'area = 4πR²', 'L = 4πR² × σT⁴', 'T⁴ = L ÷ (4πR² × σ)'].map((s, i) => txt(g, TX, 64 + i * 48, s, 'lb-mth', 'start'));
    const R1 = ['One square meter of the star’s surface gives out σT⁴.', 'The whole surface is 4πR² square meters.', 'Total power L = 4πR² × σT⁴.', 'Turn it around, T⁴ = L ÷ (4πR² × σ).'];
    const R2 = ['Every square meter at the same temperature gives out the same amount.', 'R is the star’s radius. The surface of a ball is 4πR² (Toolkit A4).', 'Add up the glow of every square meter. The total is the star’s luminosity.', 'Measure L and R, and the temperature follows. Step 8 undoes the fourth power.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(grid, k === 0 ? 0.15 : k === 1 ? 0.15 + 0.6 * e : 0.75); show(rad, k >= 1); op(rad, k === 1 ? e : 1);
        show(patch, k <= 1); pAr.forEach(a => show(a.g, k <= 1));
        show(all, k >= 2);
        if (k >= 2) { const pulse = 6 * (0.5 + 0.5 * Math.sin(t * 3)); allA.forEach(o => { const c = Math.cos(o.a), s = Math.sin(o.a); o.ar.set(CX + (R + 6) * c, CY + (R + 6) * s, CX + (R + 26 + pulse) * c, CY + (R + 26 + pulse) * s); }); op(all, k === 2 ? e : 1); }
        eqs.forEach((el, i) => { op(el, i > k ? 0 : i === k ? Math.max(0.2, e) : 0.45); setAttr(el, 'class', i === k ? 'lb-mth tc-ink' : 'lb-mth'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L19-s9: only 2.725 K fits the measured sky */
  addAnim('fig-L19-s9', () => {
    const g = $('L19s9-g'), r1 = $('L19s9-r1'), r2 = $('L19s9-r2'), sl = $('L19s9-t'), out = $('L19s9-to');
    const TM = 2.72548, X0 = 70, X1 = 500, F1 = 700e9, Y0 = 214, HU = 120;
    const X = f => X0 + (X1 - X0) * f / F1;
    const fs = []; for (let i = 1; i <= 220; i++) fs.push(F1 * i / 220);
    const um = fs.map(f => planckF(f, TM)), pk = Math.max(...um);
    rectEl(g, 'f-panel', X(60e9), 40, X(630e9) - X(60e9), Y0 - 40);
    txt(g, (X(60e9) + X(630e9)) / 2, 30, 'FIRAS measured here, 60 to 630 GHz', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 });
    [0, 100, 200, 300, 400, 500, 600, 700].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v * 1e9), y1: Y0, x2: X(v * 1e9), y2: Y0 + 4 }); txt(g, X(v * 1e9), Y0 + 14, String(v), 'lb-m'); });
    txt(g, (X0 + X1) / 2, Y0 + 36, 'frequency in GHz', 'lb-xs');
    const meas = pathEl(g, 's-gold', 4.5), trial = pathEl(g, 's-ice', 2.2);
    meas.setAttribute('d', pathClip(fs.map((f, i) => [X(f), Y0 - HU * um[i] / pk]), 40, Y0));
    const RX = 522, tT = txt(g, RX, 84, '', 'lb-xl', 'start'), mT = txt(g, RX, 140, '', 'lb-s', 'start');
    txt(g, RX, 62, 'trial', 'lb-xs', 'start'); txt(g, RX, 118, 'misses by up to', 'lb-xs', 'start');
    lineEl(g, 's-gold', 4.5, { x1: RX, y1: 186, x2: RX + 20, y2: 186, 'stroke-linecap': 'round' }); txt(g, RX + 28, 186, 'measured', 'lb-xs', 'start'); txt(g, RX + 28, 202, '2.72548 K', 'lb-xs', 'start');
    lineEl(g, 's-ice', 2.2, { x1: RX, y1: 226, x2: RX + 20, y2: 226, 'stroke-linecap': 'round' }); txt(g, RX + 28, 226, 'trial', 'lb-xs', 'start');
    const demoList = [2.8, 2.6, 2.95, 2.7, 2.725];
    let demo = !reduceMotion, di = 0, hold = 0, tv = 2.8;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (!demo) return; hold += dt; if (hold > (di === demoList.length - 1 ? 4.5 : 2.8)) { hold = 0; di = (di + 1) % demoList.length; } tv += (demoList[di] - tv) * Math.min(1, dt * 4); if (Math.abs(tv - demoList[di]) < 0.0025) tv = demoList[di]; sl.value = (Math.round(tv / 0.005) * 0.005).toFixed(3); },
      draw() {
        const T = Number(sl.value), ut = fs.map(f => planckF(f, T));
        trial.setAttribute('d', pathClip(fs.map((f, i) => [X(f), Y0 - HU * ut[i] / pk]), 40, Y0));
        let dev = 0; ut.forEach((u, i) => { dev = Math.max(dev, Math.abs(u - um[i])); }); dev /= pk;
        const ds = dev < 0.01 ? (100 * dev).toFixed(2) : (100 * dev).toFixed(1);
        setText(out, T.toFixed(3) + ' K'); setText(tT, T.toFixed(3) + ' K'); setText(mT, ds + '% of peak');
        setText(r1, dev < 0.0015 ? 'A trial curve at ' + T.toFixed(3) + ' K lies on the measured curve, within ' + ds + '% of its peak.' : 'A trial curve at ' + T.toFixed(3) + ' K misses the measured curve by up to ' + ds + '% of its peak.');
        setText(r2, 'The typical (rms) gap between FIRAS’s measurements and the gold curve is under 50 parts per million of its peak, far closer than the line is thick.');
      }
    };
  });

  /* fig-L19-e1: how much of a filament's glow is visible */
  addAnim('fig-L19-e1', () => {
    const g = $('L19e1-g'), svg = g.ownerSVGElement, r1 = $('L19e1-r1'), r2 = $('L19e1-r2');
    const S = stager('L19e1', 8, [4.5, 4.8, 5.5, 6.5, 7, 5, 5, 5.5], 'L19-ex1-w');
    const T = 2800, X0 = 70, X1 = 520, LM = 2500, Y0 = 214, YM = 2400, H = 170;
    const X = nmv => X0 + (X1 - X0) * nmv / LM, Y = v => Y0 - H * v / YM, Mn = nmv => L19M(nmv * 1e-9, T) * 1e-9;
    const pts = []; for (let i = 1; i <= 250; i++) { const n = LM * i / 250; pts.push([X(n), Y(Mn(n))]); }
    const whole = mk('path', { class: 'f-heat-soft', d: areaPath(pts, Y0) }, g);
    mk('rect', { x: X(400), y: Y0 + 1, width: X(700) - X(400), height: 8, fill: rainbowGrad(svg, X(400), X(700), 400, 700) }, g);
    const strips = [450, 550, 650].map(c => rectEl(g, 'f-gold', X(c - 50), Y(Mn(c)), X(c + 50) - X(c - 50), Y0 - Y(Mn(c)), { opacity: 0.85 }));
    const probes = [450, 550, 650].map(c => { const gr = mk('g', {}, g); lineEl(gr, 's-ink', 1.4, { x1: X(c), y1: Y0, x2: X(c), y2: Y(Mn(c)) }); circ(gr, 'f-ink', X(c), Y(Mn(c)), 3.5); return gr; });
    pathEl(g, 's-heat', 2.6, { d: pathOf(pts) });
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 }); lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X0, y2: Y(YM) });
    [0, 500, 1000, 1500, 2000, 2500].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: Y0 + 9, x2: X(v), y2: Y0 + 13 }); txt(g, X(v), Y0 + 23, fmt(v), 'lb-m'); });
    [0, 1000, 2000].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X0 - 4, y1: Y(v), x2: X0, y2: Y(v) }); txt(g, X0 - 7, Y(v), fmt(v), 'lb-m', 'end'); });
    txt(g, (X0 + X1) / 2, Y0 + 44, 'wavelength in nm', 'lb-xs'); txt(g, 12, 32, 'W/m² per nm', 'lb-xs', 'start');
    const lpk = 1e9 * L19b / T, pkg = mk('g', {}, g);
    lineEl(pkg, 's-ink2', 1.2, { x1: X(lpk), y1: Y0, x2: X(lpk), y2: Y(Mn(lpk)) - 6, 'stroke-dasharray': '4 3' }); txt(pkg, X(lpk), Y(Mn(lpk)) - 16, 'peak 1.04 µm', 'lb-xs tc-ink');
    const BX = 440, bl = [[56, 'lb-s'], [78, 'lb-m'], [97, 'lb-m'], [116, 'lb-m'], [134, 'lb-xs']].map(([y, c]) => txt(g, BX, y, '', c, 'start'));
    const BL = [
      ['filament at 2,800 K', '', '', '', ''],
      ['λpeak = b ÷ T', '= 1.035 × 10⁻⁶ m', '', '', 'infrared, just past red'],
      ['curve height', 'glow per m² per nm', '', '', 'Lesson 16 curve × c ÷ 4'],
      ['at 550 nm', 'hc = 1.9878 × 10⁻²⁵', 'x = 9.347', 'eˣ ≈ 11,460', 'x = hc ÷ (λkT)'],
      ['curve heights', '450 nm   222', '550 nm   650', '650 nm   1,187', 'in W/m² per nm'],
      ['3 strips, 100 nm wide', '= 205,900 W/m²', '', '', 'the visible glow'],
      ['all the glow, σT⁴', '= 3.485 × 10⁶ W/m²', '', '', 'the whole shaded area'],
      ['visible share', '205,900 ÷ 3,485,000', '= 0.059, about 6%', '', '']
    ];
    const R1 = ['A bulb filament at about 2,800 K.', 'Peak at 1.04 µm, in the infrared.', 'The height of the curve is the glow per m² for each nm of wavelength.', 'At 550 nm, x = 9.347 and eˣ ≈ 11,460.', 'At 450, 550 and 650 nm the heights are 222, 650 and 1,187 W/m² per nm.', 'Three strips give 205,900 W/m² of visible glow.', 'All the glow is σT⁴ = 3.485 × 10⁶ W/m².', 'Visible share = 205,900 ÷ 3,485,000 ≈ 6%.'];
    const R2 = ['The curve shows how much it glows at each wavelength. The rainbow marks what eyes can see.', 'λpeak = 2.898 × 10⁻³ ÷ 2,800 = 1.035 × 10⁻⁶ m, well to the right of the rainbow.', 'It is 2πhc² ÷ λ⁵ ÷ (eˣ − 1), Lesson 16’s curve times c ÷ 4. Lesson 17’s c ÷ 4 argument works for each slice separately.', 'hc = 6.626 × 10⁻³⁴ × 3.00 × 10⁸ = 1.9878 × 10⁻²⁵, and x = 1.9878 × 10⁻²⁵ ÷ (5.5 × 10⁻⁷ × 1.381 × 10⁻²³ × 2,800) = 9.347.', '2πhc² ÷ λ⁵ = 7.445 × 10¹⁵, and 7.445 × 10¹⁵ ÷ 11,460 = 6.50 × 10¹¹ W/m² per meter, which is 650 per nm. The others work the same way.', 'Each strip is height × 100 nm, and (222 + 650 + 1,187) × 100 = 205,900.', 'That is the area under the whole curve, from Lesson 17.', 'The other 94% is infrared heat, which is why old bulbs waste so much power.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(whole, k >= 6 ? (k === 6 ? 0.15 + 0.6 * e : 0.75) : 0.15);
        strips.forEach(s => op(s, k >= 5 ? (k === 5 ? 0.85 * e : 0.85) : 0));
        probes.forEach((p, i) => { show(p, k >= 2 && k <= 4); op(p, k === 2 ? (i === 1 ? e : 0.25) : k === 3 ? (i === 1 ? 1 : 0.25) : k === 4 ? 1 : 0); });
        show(pkg, k >= 1); op(pkg, k === 1 ? e : 1);
        BL[k].forEach((s, i) => setText(bl[i], s));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L19-e2: the microwave sky's peaks and energy */
  addAnim('fig-L19-e2', () => {
    const g = $('L19e2-g'), r1 = $('L19e2-r1'), r2 = $('L19e2-r2');
    const S = stager('L19e2', 6, [4.5, 5, 5.5, 4.5, 5, 6], 'L19-ex2-w');
    const T = 2.72548, Y0 = 170, H = 120;
    // left, per wavelength 0..5 mm
    const LX0 = 50, LX1 = 300, LX = mm => LX0 + (LX1 - LX0) * mm / 5;
    const lpk = 1e3 * L19b / T, ltop = L19M(lpk * 1e-3, T), lp = [];
    for (let i = 1; i <= 200; i++) { const mm = 5 * i / 200; lp.push([LX(mm), Y0 - H * L19M(mm * 1e-3, T) / ltop]); }
    mk('path', { class: 'f-ice-soft', d: areaPath(lp, Y0) }, g); pathEl(g, 's-ice', 2.4, { d: pathOf(lp) });
    lineEl(g, 's-ink3', 1, { x1: LX0, y1: Y0, x2: LX1, y2: Y0 });
    [0, 1, 2, 3, 4, 5].forEach(v => { lineEl(g, 's-ink3', 1, { x1: LX(v), y1: Y0, x2: LX(v), y2: Y0 + 4 }); txt(g, LX(v), Y0 + 14, String(v), 'lb-m'); });
    txt(g, (LX0 + LX1) / 2, Y0 + 32, 'per wavelength, in mm', 'lb-xs');
    // right, per frequency 0..600 GHz
    const RX0 = 380, RX1 = 630, RXf = gz => RX0 + (RX1 - RX0) * gz / 600;
    const fpk = 5.879e10 * T, ftop = planckF(fpk, T), rp = [];
    for (let i = 1; i <= 200; i++) { const gz = 600 * i / 200; rp.push([RXf(gz), Y0 - H * planckF(gz * 1e9, T) / ftop]); }
    mk('path', { class: 'f-ice-soft', d: areaPath(rp, Y0) }, g); pathEl(g, 's-ice', 2.4, { d: pathOf(rp) });
    lineEl(g, 's-ink3', 1, { x1: RX0, y1: Y0, x2: RX1, y2: Y0 });
    [0, 200, 400, 600].forEach(v => { lineEl(g, 's-ink3', 1, { x1: RXf(v), y1: Y0, x2: RXf(v), y2: Y0 + 4 }); txt(g, RXf(v), Y0 + 14, String(v), 'lb-m'); });
    txt(g, (RX0 + RX1) / 2, Y0 + 32, 'per frequency, in GHz', 'lb-xs');
    const mk1 = mk('g', {}, g); lineEl(mk1, 's-heat', 1.6, { x1: LX(lpk), y1: Y0, x2: LX(lpk), y2: Y0 - H - 6, 'stroke-dasharray': '4 3' }); txt(mk1, LX(lpk), Y0 - H - 16, '1.06 mm', 'lb-xs tc-heat');
    const mk2 = mk('g', {}, g); lineEl(mk2, 's-heat', 1.6, { x1: RXf(fpk / 1e9), y1: Y0, x2: RXf(fpk / 1e9), y2: Y0 - H - 6, 'stroke-dasharray': '4 3' }); txt(mk2, RXf(fpk / 1e9), Y0 - H - 16, '160 GHz', 'lb-xs tc-heat');
    const l187 = 1e3 * L19c / fpk, mk3 = mk('g', {}, g);
    lineEl(mk3, 's-violet', 1.6, { x1: LX(l187), y1: Y0, x2: LX(l187), y2: Y0 - H * L19M(l187 * 1e-3, T) / ltop - 14, 'stroke-dasharray': '2 3' }); txt(mk3, LX(l187) + 6, Y0 - H * L19M(l187 * 1e-3, T) / ltop - 22, '1.87 mm', 'lb-xs tc-violet', 'start');
    const b1 = txt(g, 340, 228, '', 'lb-mth'), b2 = txt(g, 340, 252, '', 'lb-xs');
    const cmpG = mk('g', {}, g), LGX = v => 120 + (Math.log10(v) + 14) * 48.9;
    lineEl(cmpG, 's-ink3', 1, { x1: 120, y1: 240, x2: 560, y2: 240 });
    [[4.17e-14, 'sky', '4.17 × 10⁻¹⁴ J/m³', 'f-ice'], [6.13e-6, 'room, 300 K', '6.13 × 10⁻⁶ J/m³', 'f-heat']].forEach(([v, a1, a2, c]) => { circ(cmpG, c, LGX(v), 240, 6); txt(cmpG, LGX(v), 222, a1, 'lb-xs'); txt(cmpG, LGX(v), 258, a2, 'lb-m'); });
    arrowEl(cmpG, 'ink2', 1.6, 8).set(LGX(4.17e-14) + 12, 240, LGX(6.13e-6) - 12, 240);
    txt(cmpG, 340, 226, '1.47 × 10⁸ times more', 'lb-s');
    const B1 = ['the microwave sky, 2.72548 K', 'λpeak = 2.898 × 10⁻³ ÷ 2.72548 = 1.063 mm', 'fpeak = 5.879 × 10¹⁰ × 2.72548 = 160 GHz', 'T⁴ = 2.72548⁴ = 55.18', 'U = aT⁴ = 4.17 × 10⁻¹⁴ J/m³', 'a room at 300 K holds 6.13 × 10⁻⁶ J/m³'];
    const B2 = ['', 'Wien’s law per wavelength', 'its wavelength c ÷ f = 1.87 mm is not the same peak', '', '7.566 × 10⁻¹⁶ × 55.18', '(300 ÷ 2.72548)⁴ = 1.47 × 10⁸ times more'];
    const R1 = ['The microwave sky, a blackbody at 2.72548 K.', 'λpeak = 1.063 × 10⁻³ m, about 1.06 mm.', 'fpeak = 1.602 × 10¹¹ Hz, which is 160 GHz.', 'T⁴ = 2.72548⁴ = 55.18 K⁴.', 'U = aT⁴ = 4.17 × 10⁻¹⁴ J in each cubic meter.', 'About 150 million times less than the glow in a room.'];
    const R2 = ['The left curve counts its glow per wavelength, the right one per frequency.', 'The left curve peaks here, by λpeak = b ÷ T.', 'The violet mark shows c ÷ 160 GHz = 1.87 mm on the left curve. Equal slices of frequency are not equal slices of wavelength, so the two peaks differ.', 'Multiply 2.72548 by itself four times.', 'This is Lesson 17’s total, with a = 7.566 × 10⁻¹⁶ J/(m³·K⁴).', 'A room at 300 K holds 6.13 × 10⁻⁶ J/m³, which is (300 ÷ 2.72548)⁴ = 1.47 × 10⁸ times more.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(mk1, k >= 1); op(mk1, k === 1 ? e : 1); show(mk2, k >= 2); op(mk2, k === 2 ? e : 1); show(mk3, k === 2); op(mk3, e);
        setText(b1, k === 5 ? '' : B1[k]); setText(b2, k === 5 ? '' : B2[k]); show(cmpG, k === 5); if (k === 5) op(cmpG, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L19-e3: the Sun's temperature from its power and size */
  addAnim('fig-L19-e3', () => {
    const g = $('L19e3-g'), r1 = $('L19e3-r1'), r2 = $('L19e3-r2');
    const S = stager('L19e3', 6, [4.5, 5, 5, 5, 6.5, 5.5], 'L19-ex3-w');
    const CX = 140, CY = 120, R = 80;
    const glow = mk('g', {}, g), rays = [];
    for (let i = 0; i < 14; i++) { const a = i * TAU / 14; rays.push({ a, ar: arrowEl(glow, 'heat', 1.8, 7) }); }
    circ(g, 'f-gold-soft s-gold', CX, CY, R, { 'stroke-width': 2 });
    const rad = mk('g', {}, g); const ra = -0.75;
    lineEl(rad, 's-ink', 2, { x1: CX, y1: CY, x2: CX + R * Math.cos(ra), y2: CY + R * Math.sin(ra) }); circ(rad, 'f-ink', CX, CY, 3);
    txt(rad, CX + 0.5 * R * Math.cos(ra) - 12, CY + 0.5 * R * Math.sin(ra) - 10, 'R', 'lb-s');
    txt(g, CX, 250, 'R = 6.957 × 10⁸ m', 'lb-m'); txt(g, CX, 268, 'L = 3.828 × 10²⁶ W', 'lb-m');
    const TX = 270, TW = 380, RY = [44, 82, 120, 158, 196, 234];
    const LAB = ['area, 4πR²', 'per m², L ÷ area', 'T⁴ = per m² ÷ σ', '√ once', '√ twice, T', 'check, b ÷ T'];
    const VAL = ['6.082 × 10¹⁸ m²', '6.294 × 10⁷ W/m²', '1.110 × 10¹⁵ K⁴', '3.332 × 10⁷', '5,772 K', '502 nm'];
    const rows = RY.map((y, i) => { const r = rectEl(g, 'f-panel s-line', TX, y - 15, TW, 30, { rx: 8, 'stroke-width': 1 }); txt(g, TX + 12, y, LAB[i], 'lb-s', 'start'); const v = txt(g, TX + TW - 12, y, '', 'lb-m', 'end'); return { r, v }; });
    const ROW = [[], [0], [1], [2], [3, 4], [5]];
    const R1 = ['The Sun, with power L = 3.828 × 10²⁶ W and radius R = 6.957 × 10⁸ m.', 'Area 4πR² = 6.082 × 10¹⁸ m².', 'Glow per m² = 3.828 × 10²⁶ ÷ (6.082 × 10¹⁸) = 6.294 × 10⁷ W/m².', 'T⁴ = 6.294 × 10⁷ ÷ (5.670 × 10⁻⁸) = 1.110 × 10¹⁵ K⁴.', 'Two square roots, 3.332 × 10⁷ and then 5,772 K.', 'Check λpeak = 2.898 × 10⁻³ ÷ 5,772 = 502 nm.'];
    const R2 = ['Nobody can put a thermometer on it, but these two numbers are enough.', '4π = 12.566 and R² = 4.840 × 10¹⁷, so the area is 12.566 × 4.840 × 10¹⁷.', 'Share the total power equally over every square meter.', 'Each square meter gives out σT⁴, so divide by σ to get T⁴.', 'A fourth root is a square root taken twice.', 'Blue-green light, the same peak Lesson 16 found for 5,772 K.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(glow, k >= 2); const pulse = 5 * (0.5 + 0.5 * Math.sin(t * 3));
        if (k >= 2) rays.forEach(o => { const c = Math.cos(o.a), s = Math.sin(o.a); o.ar.set(CX + (R + 5) * c, CY + (R + 5) * s, CX + (R + 20 + pulse) * c, CY + (R + 20 + pulse) * s); });
        show(rad, k >= 1);
        rows.forEach((o, i) => {
          const done = ROW.slice(1, k + 1).some(a => a.includes(i)), now = ROW[k].includes(i);
          const later = i === 4 && k === 4 && S.t < 2.5;
          setAttr(o.r, 'class', now && !later ? 'f-gold-soft s-gold' : 'f-panel s-line');
          setText(o.v, done && !later ? VAL[i] : '');
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L19-m": {"steps": [[0, 0], [92, 111], [184, 203], [276, 295], [369, 388], [461, 480]]},
    "fig-L19-s3": {"steps": [[0, 0], [71, 73], [143, 145], [215, 217], [288, 290]]},
    "fig-L19-s6": {"steps": [[89, 89], [90, 111], [190, 289], [290, 399]]},
    "fig-L19-s9": {"steps": [[0, 0], [56, 78], [112, 137], [168, 191], [225, 237]]},
    "fig-L19-e1": {"steps": [[89, 89], [90, 111], [186, 207], [296, 297], [426, 428], [567, 588], [667, 688], [767, 769]]},
    "fig-L19-e2": {"steps": [[89, 89], [90, 111], [190, 211], [300, 321], [391, 412], [491, 512]]},
    "fig-L19-e3": {"steps": [[89, 89], [90, 91], [190, 289], [290, 389], [390, 519], [520, 629]]}
  });
})();
