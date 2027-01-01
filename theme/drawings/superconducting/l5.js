// The drawings of lesson 5, "Quantum tunneling". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, EV, H, TAU, arrowEl, bracket, circ, clear, fmt, lerp, line, lineEl, minus, mk, mul, op, pathEl, pathOf, pos, pressed, rectEl, sciN, setAttr, setText, share, show, sig, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // fade rate in per nm for an electron short of the top by s eV: kappa = sqrt(2 m s) / hbar
  const L5K = s => Math.sqrt(2 * 9.1093837e-31 * s * EV) / (H / TAU) * 1e-9;
  const L5wall = (g, x, y, w, h) => rectEl(g, 'f-heat-soft s-heat', x, y, w, h, { 'stroke-width': 1.2 });
  // a curve from x0 to x1 (step 2 px) with height f(x)
  const L5curve = (x0, x1, f) => { const pts = []; for (let x = x0; x <= x1 + 0.01; x += 2) pts.push([x, f(x)]); return pathOf(pts); };
  // chance as a readable number, "1 in N" as words
  const L5ch = P => (P >= 0.001 ? String(sig(P, 3)) : sciN(P, 2));
  const L5N = N => (N < 10 ? String(sig(N, 2)) : N < 1e6 ? fmt(sig(N, 3)) : N < 1e9 ? sig(N / 1e6, 3) + ' million' : N < 1e12 ? sig(N / 1e9, 3) + ' billion' : sciN(N, 1));
  const L5mag = k => (k <= 6 ? fmt(Math.pow(10, k)) : '10' + supS(k));
  // superscript digits for readouts, e.g. L5sup('−10.25') = '⁻¹⁰·²⁵'
  const L5SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '.': '·', '−': '⁻', '-': '⁻' };
  const L5sup = s => String(s).split('').map(c => L5SUP[c] || c).join('');
  // SVG text with raised parts: parts are strings, and a part that starts with ^ is raised
  const L5parts = (t, parts, fs) => {
    const key = parts.join('|');
    if (t.L5k === key) return;
    t.L5k = key; clear(t);
    let up = false; const sh = Math.round(fs * 0.42);
    parts.forEach(p => {
      const sup = p[0] === '^', s = sup ? p.slice(1) : p;
      const ts = mk('tspan', {}, t);
      if (sup) ts.setAttribute('font-size', (fs * 0.72).toFixed(1));
      if (sup !== up) { ts.setAttribute('dy', sup ? -sh : sh); up = sup; }
      ts.textContent = s;
    });
  };
  const L5tx = (g, x, y, parts, cls, anchor, fs) => { const t = txt(g, x, y, '', cls, anchor); L5parts(t, parts, fs || 12.5); return t; };
  const L5vbr = (g, cls) => mk('path', { class: cls || 's-ink2', fill: 'none', 'stroke-width': 1.4 }, g);
  // a wave that arrives from the left, fades inside a wall from xl to xr (kpx per pixel) and leaves on the right,
  // drawn M times bigger from xb on; c is the time factor, ph the travelling phase
  const L5wave = (x0, xl, xr, xb, x1, yc, A, kpx, M, ph, kw) => {
    const size = Math.exp(-kpx * (xr - xl)), c = Math.cos(ph);
    return L5curve(x0, x1, x => {
      if (x < xl) return yc - A * Math.cos(kw * (x - xl) - ph);
      if (x <= xr) return yc - A * c * Math.exp(-kpx * (x - xl));
      const m = x >= xb ? M : 1;
      return yc - A * size * m * Math.cos(kw * (x - xr) - ph);
    });
  };

  /* fig-L5-m: a wave at a wall, sliders for thickness and shortfall */
  addAnim('fig-L5-m', () => {
    const g = $('L5m-g'), sd = $('L5m-d'), ss = $('L5m-s'), od = $('L5m-do'), os = $('L5m-so'), r1 = $('L5m-r1'), r2 = $('L5m-r2');
    const YC = 96, A = 40, WL = 230, PX = 80, X0 = 24, X1 = 656, KW = TAU / 58;
    const wall = L5wall(g, WL, 44, 80, 104);
    const br = bracket(g, 's-ink3', 'lb-xs');
    txt(g, 118, 26, 'arriving wave', 'lb-xs tc-ice');
    const env = [pathEl(g, 's-ice', 1.2, { 'stroke-dasharray': '4 4', opacity: 0.7 }), pathEl(g, 's-ice', 1.2, { 'stroke-dasharray': '4 4', opacity: 0.7 })];
    lineEl(g, 's-line', 1, { x1: X0, y1: YC, x2: X1, y2: YC, 'stroke-dasharray': '3 4' });
    const box = rectEl(g, 's-ink3', 0, 46, 10, 100, { fill: 'none', 'stroke-width': 1.2, 'stroke-dasharray': '5 4', rx: 8 });
    const wave = pathEl(g, 's-ice', 3);
    const boxT = txt(g, 0, 162, '', 'lb-xs');
    // energy inset, bottom left
    const FL = 280, EY = 246, IW0 = 170;
    lineEl(g, 's-ink3', 1.2, { x1: 30, y1: FL, x2: 300, y2: FL });
    const iw = L5wall(g, IW0, 200, 28, FL - 200);
    lineEl(g, 's-ink2', 1.2, { x1: 30, y1: EY, x2: 300, y2: EY, 'stroke-dasharray': '5 4' });
    circ(g, 'f-gold s-ink', 64, EY - 8, 8, { 'stroke-width': 1 });
    txt(g, 30, EY + 13, 'electron’s energy E', 'lb-xs', 'start');
    const topT = txt(g, 0, 0, 'top of the wall V', 'lb-xs tc-heat');
    const sb = L5vbr(g, 's-ink2'), sbT = txt(g, 0, 0, '', 'lb-xs', 'start');
    // chance scale, bottom right
    const SX0 = 380, SX1 = 640, SY = 250, SX = P => SX0 + Math.min(20, -Math.log10(P)) / 20 * (SX1 - SX0);
    txt(g, 510, 184, 'chance of getting through', 'lb-xs');
    const big = txt(g, 510, 207, '', 'lb-xl');
    const form = L5tx(g, 510, 229, [''], 'lb-m', 'middle', 12.5);
    const bar = rectEl(g, 'f-violet-soft', SX0, SY - 5, 10, 10);
    lineEl(g, 's-ink3', 1.2, { x1: SX0, y1: SY, x2: SX1, y2: SY });
    [0, 5, 10, 15, 20].forEach(p => { const x = SX0 + p / 20 * (SX1 - SX0); lineEl(g, 's-ink3', 1, { x1: x, y1: SY - 4, x2: x, y2: SY + 4 }); L5tx(g, x, SY + 15, p ? ['10', '^−' + p] : ['1'], 'lb-m', 'middle', 12.5); });
    const mkr = mk('path', { class: 'f-violet' }, g);
    const demoList = [[1, 1], [0.5, 1], [2, 1], [1, 2], [0.3, 0.5], [1.5, 1], [1, 0.3], [2.5, 3]];
    let t = 0, demo = !reduceMotion, di = 0, dd = 0, dS = 1, sS = 1;
    [sd, ss].forEach(el => el.addEventListener('input', () => { demo = false; }));
    return {
      step(dt) {
        t += dt;
        if (demo) {
          dd += dt;
          if (dd > 3.6) { dd = 0; di = (di + 1) % demoList.length; }
          const [td, ts] = demoList[di];
          dS += (td - dS) * Math.min(1, dt * 4); sS += (ts - sS) * Math.min(1, dt * 4);
          sd.value = String(Math.round(dS * 10) / 10); ss.value = String(Math.round(sS * 10) / 10);
        }
      },
      draw() {
        const d = Number(sd.value), s = Number(ss.value), kap = L5K(s), x2 = 2 * kap * d, P = Math.exp(-x2), size = Math.exp(-kap * d);
        const k = Math.max(0, Math.floor(Math.log10(1 / size) + 1e-9)), M = Math.pow(10, k);
        setText(od, d.toFixed(1) + ' nm'); setText(os, s.toFixed(1) + ' eV');
        const WR = WL + d * PX, XB = k ? WR + 14 : WR, kpx = kap / PX, ph = TAU * 0.8 * t;
        setAttr(wall, 'width', (d * PX).toFixed(1));
        br.set(WL, WR, 34, 'd = ' + d.toFixed(1) + ' nm');
        wave.setAttribute('d', L5wave(X0, WL, WR, XB, X1, YC, A, kpx, M, ph, KW));
        const envF = sg => x => (x < WL ? YC - sg * A : x <= WR ? YC - sg * A * Math.exp(-kpx * (x - WL)) : x < XB ? YC - sg * A * size : YC - sg * A * size * M);
        env[0].setAttribute('d', L5curve(X0, X1, envF(1))); env[1].setAttribute('d', L5curve(X0, X1, envF(-1)));
        show(box, k > 0); setAttr(box, 'x', (XB - 2).toFixed(1)); setAttr(box, 'width', (X1 - XB + 2).toFixed(1));
        boxT.setAttribute('x', ((XB + X1) / 2).toFixed(1));
        setText(boxT, k ? 'far side, drawn ' + L5mag(k) + ' times bigger' : 'far side, true size');
        const top = EY - s * 20, wr = IW0 + d * 28;
        setAttr(iw, 'y', top.toFixed(1)); setAttr(iw, 'height', (FL - top).toFixed(1)); setAttr(iw, 'width', (d * 28).toFixed(1));
        topT.setAttribute('x', (IW0 + d * 14).toFixed(1)); topT.setAttribute('y', (top - 9).toFixed(1));
        sb.setAttribute('d', `M${(wr + 4).toFixed(1)} ${top.toFixed(1)} H${(wr + 10).toFixed(1)} V${EY} H${(wr + 4).toFixed(1)}`);
        sbT.setAttribute('x', (wr + 15).toFixed(1)); sbT.setAttribute('y', (EY - top >= 26 ? (top + EY) / 2 : EY + 12).toFixed(1));
        setText(sbT, 'short by ' + s.toFixed(1) + ' eV');
        setText(big, '1 in ' + L5N(1 / P));
        L5parts(form, ['e', '^−' + x2.toFixed(2), ' = ' + L5ch(P)], 12.5);
        const px = SX(P);
        setAttr(bar, 'width', Math.max(0.5, px - SX0).toFixed(1));
        mkr.setAttribute('d', `M${px.toFixed(1)} ${SY - 3} L${(px - 6).toFixed(1)} ${SY - 13} L${(px + 6).toFixed(1)} ${SY - 13} Z`);
        setText(r1, 'A ' + d.toFixed(1) + ' nm wall, and an electron ' + s.toFixed(1) + ' eV short of the top. κ = ' + kap.toFixed(2) + ' per nm, so 2κd = ' + x2.toFixed(2) + '.');
        setText(r2, 'The chance of getting through is e' + L5sup('−' + x2.toFixed(2)) + ' = ' + L5ch(P) + ', about 1 in ' + L5N(1 / P) + '. The leftover wave is ' + L5ch(size) + ' of the size that arrived, ' + (k ? 'drawn ' + L5mag(k) + ' times bigger on the right.' : 'drawn to true size.'));
      }
    };
  });

  /* fig-L5-s1: a ball bounces back, a wave leaks through */
  addAnim('fig-L5-s1', () => {
    const g = $('L5s1-g'), r1 = $('L5s1-r1'), r2 = $('L5s1-r2'), btns = [$('L5s1-b0'), $('L5s1-b1')];
    const YE = 132, WL = 300, WR = 360, TOP = 60, A = 34, KP = Math.log(1 / 0.3) / (WR - WL), KW = TAU / 56;
    L5wall(g, WL, TOP, WR - WL, 200 - TOP);
    lineEl(g, 's-ink3', 1.2, { x1: 30, y1: YE, x2: 650, y2: YE, 'stroke-dasharray': '5 4' });
    txt(g, 646, YE + 26, 'particle’s energy E', 'lb-xs', 'end');
    txt(g, (WL + WR) / 2, TOP - 12, 'top of the wall V', 'lb-xs tc-heat');
    mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4, d: `M${WR + 4} ${TOP} H${WR + 10} V${YE} H${WR + 4}` }, g);
    txt(g, WR + 16, (TOP + YE) / 2, 'short by V − E', 'lb-xs', 'start');
    const ballG = mk('g', {}, g), waveG = mk('g', {}, g);
    const ball = circ(ballG, 'f-gold s-ink', 60, YE - 11, 11, { 'stroke-width': 1 });
    const bArrow = arrowEl(ballG, 'ink2', 1.8, 8);
    txt(ballG, 545, 92, 'nothing ever gets here', 'lb-xs tc-heat');
    const env = [pathEl(waveG, 's-ice', 1.1, { 'stroke-dasharray': '4 4', opacity: 0.7 }), pathEl(waveG, 's-ice', 1.1, { 'stroke-dasharray': '4 4', opacity: 0.7 })];
    const envF = sg => x => (x < WL ? YE - sg * A : x <= WR ? YE - sg * A * Math.exp(-KP * (x - WL)) : YE - sg * A * 0.3);
    env[0].setAttribute('d', L5curve(30, 650, envF(1))); env[1].setAttribute('d', L5curve(30, 650, envF(-1)));
    const wave = pathEl(waveG, 's-ice', 3);
    txt(waveG, 545, 92, 'a small wave gets through', 'lb-xs tc-ice');
    let mode = 0, t = 0, demo = !reduceMotion, dm = 0;
    const setMode = k => { mode = k; pressed(btns, k); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    return {
      step(dt) { t += dt; if (demo) { dm += dt; if (dm > 6.5) { dm = 0; setMode(1 - mode); } } },
      draw() {
        show(ballG, mode === 0); show(waveG, mode === 1);
        if (mode === 0) {
          const u = (t % 3.2) / 3.2, f = 1 - Math.abs(1 - 2 * u), x = 60 + (WL - 11 - 60) * f;
          pos(ball, x, YE - 11);
          const dir = u < 0.5 ? 1 : -1;
          bArrow.set(x - dir * 34, YE - 34, x + dir * 6, YE - 34);
          setText(r1, 'A ball with too little energy bounces back every time.');
          setText(r2, 'Its energy line is below the top of the wall, so its chance of getting past is exactly 0.');
        } else {
          wave.setAttribute('d', L5wave(30, WL, WR, WR, 650, YE, A, KP, 1, TAU * 0.7 * t, KW));
          setText(r1, 'A wave leaks into the wall and shrinks as it goes.');
          setText(r2, 'A small piece is still left at the far side, and it keeps going. Its size, squared, gives the chance that the particle turns up there.');
        }
      }
    };
  });

  /* fig-L5-s3: each 0.1 nm slice keeps 0.6 of the size */
  addAnim('fig-L5-s3', () => {
    const g = $('L5s3-g'), r1 = $('L5s3-r1'), r2 = $('L5s3-r2');
    const S = stager('L5s3', 6, [4, 4.4, 4.6, 4.6, 5.2, 5.6]);
    const X0 = 120, SW = 96, BASE = 200, H0 = 140, X = j => X0 + SW * j;
    L5wall(g, X0, 40, 5 * SW, BASE - 40);
    bracket(g, 's-ink3', 'lb-xs').set(X0, X(5), 30, 'inside the wall, 0.5 nm deep');
    arrowEl(g, 'ice', 2, 9).set(28, 120, 106, 120);
    txt(g, 64, 104, 'wave arrives', 'lb-xs tc-ice');
    lineEl(g, 's-ink3', 1.2, { x1: X0 - 8, y1: BASE, x2: X(5) + 8, y2: BASE });
    ['0', '0.1 nm', '0.2 nm', '0.3 nm', '0.4 nm', '0.5 nm'].forEach((s, j) => { lineEl(g, 's-ink3', 1, { x1: X(j), y1: BASE, x2: X(j), y2: BASE + 4 }); txt(g, X(j), BASE + 14, s, 'lb-m'); });
    const SZ = [1, 0.6, 0.36, 0.216, 0.13, 0.078], LB = ['1', '0.6', '0.36', '0.216', '0.13', '0.078'];
    const bars = SZ.map((v, j) => { const top = BASE - H0 * v; return { r: rectEl(g, 'f-ice', X(j) - 7, top, 14, BASE - top, { rx: 2 }), t: j === 0 ? txt(g, X(j) - 13, top + 8, LB[j], 'lb-m tc-ink', 'end') : j === 5 ? txt(g, X(j) + 12, top - 2, LB[j], 'lb-m tc-ink', 'start') : txt(g, X(j), top - 11, LB[j], 'lb-m tc-ink') }; });
    const tim = [0, 1, 2, 3, 4].map(j => txt(g, X(j) + SW / 2, BASE + 34, '× 0.6', 'lb-xs tc-gold'));
    const KP = Math.log(1 / 0.6) / SW;
    const curve = pathEl(g, 's-gold', 2.4, { d: L5curve(X0, X(5), x => BASE - H0 * Math.exp(-KP * (x - X0))) });
    const cT = txt(g, 470, 118, 'one smooth curve through every top', 'lb-xs tc-gold');
    const R1 = ['The wave arrives at the wall’s front face with size 1.', 'After the first 0.1 nm the size is 0.6.', 'The next slice keeps 0.6 again, 0.6 × 0.6 = 0.36.', 'Another slice, 0.36 × 0.6 = 0.216 after 0.3 nm.', 'Two more slices leave 0.13, then 0.078.', 'One smooth curve passes through every bar top.'];
    const R2 = ['We cut the wall into slices 0.1 nm thick and follow the size through them.', 'This slice keeps 0.6 of the size that reached it. That is the share for an electron 1 eV short of the top.', 'Each slice keeps the same share of whatever reaches it, so the bars shrink by the same factor at every step.', 'Taking away the same share each time makes the drops smaller and smaller, and the size never quite reaches 0.', 'After 5 slices the size is 0.6⁵ = 0.078. That is rule (3), ψ = ψ₀ × rⁿ.', 'Keeping the same share for every equal step gives the shape of e to a minus power, as Step 4 shows.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8), last = k >= 4 ? 5 : k;
        bars.forEach((b, j) => { const on = j <= last, cur = (j === k && k < 4) || (k === 4 && j >= 4); show(b.r, on); show(b.t, on); op(b.r, cur ? e : 1); op(b.t, cur ? e : 1); });
        [1, 2].forEach(j => { setAttr(bars[j].t, 'x', k === 5 ? X(j) + 12 : X(j)); setAttr(bars[j].t, 'text-anchor', k === 5 ? 'start' : 'middle'); });
        tim.forEach((tm, j) => { const on = j + 1 <= last; show(tm, on); op(tm, (j + 1 === k && k < 4) || (k === 4 && j >= 3) ? e : 1); });
        show(curve, k === 5); show(cT, k === 5); op(curve, S.e(1.2)); op(cT, S.e(1.2));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-s5: the chance is the size squared */
  addAnim('fig-L5-s5', () => {
    const g = $('L5s5-g'), r1 = $('L5s5-r1'), r2 = $('L5s5-r2');
    const S = stager('L5s5', 4, [4.4, 5, 5, 6]);
    const YC = 125, QX = 300, QY = 45, QS = 160;
    lineEl(g, 's-line', 1, { x1: 30, y1: YC, x2: 270, y2: YC, 'stroke-dasharray': '3 4' });
    const wave = pathEl(g, 's-ice', 3);
    const wl = L5tx(g, 150, 34, ['size 1'], 'lb-s', 'middle', 14);
    const amp = L5vbr(g, 's-gold');
    rectEl(g, 's-ink3', QX, QY, QS, QS, { fill: 'none', 'stroke-width': 1.4 });
    const grid = mk('g', {}, g);
    const fillQ = rectEl(g, 'f-violet-soft s-violet', QX, QY, QS, QS, { 'stroke-width': 2 });
    txt(g, QX + QS / 2, QY + QS + 16, 'side = size of the wave', 'lb-xs');
    txt(g, 480, 66, 'chance = size × size', 'lb-s', 'start');
    const v1 = L5tx(g, 480, 96, [''], 'lb-mth', 'start', 15), v2 = L5tx(g, 480, 122, [''], 'lb-mth', 'start', 15), v3 = txt(g, 480, 150, '', 'lb-xs tc-violet', 'start');
    const SZ = [1, 0.5, 0.1, 0.22];
    const R1 = ['A wave of size 1 gives a chance of 1 × 1 = 1.', 'Halve the size and the chance falls to ½ × ½ = ¼.', 'Size 0.1 gives a chance of 0.1 × 0.1 = 0.01.', 'Squaring the far-side size gives rule (5).'];
    const R2 = ['Think of the chance as a square whose side is the size. A side of 1 gives an area of 1.', 'A square with half the side fits 4 times into the big one, so its area is a quarter.', 'A hundred small squares fill the big one. A wave ten times smaller is found a hundred times less often.', 'The size at the far side is ψ₀ times e to the power −κd. Squaring it doubles the power, so the chance is e to the power −2κd. That is where the 2 comes from.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, sz = SZ[k], e = S.e(1);
        const shown = k === 0 ? 1 : lerp(SZ[k - 1] === undefined ? 1 : SZ[k - 1], sz, e);
        wave.setAttribute('d', L5curve(30, 270, x => YC - 70 * shown * Math.cos(TAU * (x - 30) / 60 - TAU * 0.6 * t)));
        amp.setAttribute('d', `M276 ${YC} H284 V${(YC - 70 * shown).toFixed(1)} H276`);
        L5parts(wl, k === 3 ? ['size e', '^−κd'] : ['size ' + ['1', '½', '0.1'][k]], 14);
        setAttr(fillQ, 'width', (QS * shown).toFixed(1)); setAttr(fillQ, 'height', (QS * shown).toFixed(1));
        clear(grid);
        const n = k === 1 ? 2 : k === 2 ? 10 : 0;
        for (let i = 1; i < n; i++) { const p = QX + QS * i / n, q = QY + QS * i / n; lineEl(grid, 's-line', 1, { x1: p, y1: QY, x2: p, y2: QY + QS }); lineEl(grid, 's-line', 1, { x1: QX, y1: q, x2: QX + QS, y2: q }); }
        op(grid, e);
        if (k === 0) { L5parts(v1, ['1 × 1 = 1'], 15); L5parts(v2, [''], 15); setText(v3, 'the whole square'); }
        else if (k === 1) { L5parts(v1, ['½ × ½ = ¼'], 15); L5parts(v2, [''], 15); setText(v3, '1 of 4 equal squares'); }
        else if (k === 2) { L5parts(v1, ['0.1 × 0.1 = 0.01'], 15); L5parts(v2, [''], 15); setText(v3, '1 of 100 equal squares'); }
        else { L5parts(v1, ['size e', '^−κd'], 15); L5parts(v2, ['chance (e', '^−κd', ')² = e', '^−2κd'], 15); setText(v3, 'the 2 comes from squaring'); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-s9: three walls, 0.5, 1 and 2 nm */
  addAnim('fig-L5-s9', () => {
    const g = $('L5s9-g'), r1 = $('L5s9-r1'), r2 = $('L5s9-r2');
    const S = stager('L5s9', 4, [5, 5, 5, 6.4]);
    const Y = [64, 140, 216], D = [0.5, 1, 2], A = 22, WL = 170, PX = 80, XE = 460, X0 = 90, KW = TAU / 40, kap = L5K(1);
    txt(g, 575, 16, 'chance of getting through', 'lb-xs');
    const rows = D.map((d, i) => {
      const y = Y[i], WR = WL + d * PX, size = Math.exp(-kap * d), P = size * size, k = Math.max(0, Math.floor(Math.log10(1 / size))), XB = WR + 12;
      const gr = mk('g', {}, g);
      txt(gr, 22, y, d + ' nm', 'lb-s', 'start');
      L5wall(gr, WL, y - 30, d * PX, 60);
      rectEl(gr, 's-ink3', XB - 2, y - 28, XE - XB + 2, 56, { fill: 'none', 'stroke-width': 1.1, 'stroke-dasharray': '5 4', rx: 7 });
      txt(gr, (XB + XE) / 2, y - 36, 'drawn ' + L5mag(k) + ' times bigger', 'lb-xs');
      lineEl(gr, 's-line', 1, { x1: X0, y1: y, x2: XE, y2: y, 'stroke-dasharray': '3 4' });
      const w = pathEl(gr, 's-ice', 2.6);
      const tg = mk('g', {}, g);
      txt(tg, 575, y - 9, '1 in ' + L5N(1 / P), 'lb-s');
      L5tx(tg, 575, y + 12, ['e', '^−' + (2 * kap * d).toFixed(d < 2 ? 3 : 2), ' = ' + L5ch(P)], 'lb-m', 'middle', 12.5);
      return { gr, tg, w, y, WR, XB, kpx: kap / PX, M: Math.pow(10, k) };
    });
    const q1 = txt(g, 575, 102, '÷ 168 for the extra 0.5 nm', 'lb-xs tc-gold'), q2 = txt(g, 575, 178, '÷ 28,200 for the extra 1 nm', 'lb-xs tc-gold');
    const R1 = ['A 0.5 nm wall · 2κd = 5.123, and the chance is e⁻⁵·¹²³ = 0.00596, about 1 in 168.', 'A 1 nm wall · 2κd = 10.246, and the chance is e⁻¹⁰·²⁴⁶ = 3.55 × 10⁻⁵, about 1 in 28,200.', 'A 2 nm wall · 2κd = 20.49, and the chance is e⁻²⁰·⁴⁹ = 1.26 × 10⁻⁹, about 1 in 794 million.', 'Thicker walls let through far fewer.'];
    const R2 = ['The leftover wave is 0.0772 of the size that arrived, drawn 10 times bigger.', 'The leftover wave is 0.00596 of the size that arrived, drawn 100 times bigger.', 'The leftover wave is 3.55 × 10⁻⁵ of the size that arrived, drawn 10,000 times bigger.', 'Adding 0.5 nm divides the chance by 168, and adding 1 nm divides it by 28,200. In round numbers the walls let through 1 in 170, 1 in 28,000 and 1 in 800 million.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        rows.forEach((r, i) => {
          r.w.setAttribute('d', L5wave(X0, WL, r.WR, r.XB, XE, r.y, A, r.kpx, r.M, TAU * 0.7 * t, KW));
          const seen = k === 3 || i <= k;
          op(r.gr, k === 3 ? 1 : i === k ? lerp(0.3, 1, e) : i < k ? 0.6 : 0.3);
          show(r.tg, seen); op(r.tg, k === 3 ? 1 : i === k ? e : 0.6);
        });
        show(q1, k === 3); show(q2, k === 3); op(q1, S.e(1)); op(q2, S.e(1.6));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-s12: Cooper pairs and their shared wave cross the oxide */
  addAnim('fig-L5-s12', () => {
    const g = $('L5s12-g');
    const XA = 40, OX0 = 322, OX1 = 354, XB = 640, YT = 52, YB = 178, YC = 115;
    rectEl(g, 'f-metal s-ink3', XA, YT, OX0 - XA, YB - YT, { 'stroke-width': 1 });
    rectEl(g, 'f-metal s-ink3', OX1, YT, XB - OX1, YB - YT, { 'stroke-width': 1 });
    L5wall(g, OX0, YT, OX1 - OX0, YB - YT);
    txt(g, (XA + OX0) / 2, 36, 'aluminum', 'lb-xs');
    txt(g, (OX0 + OX1) / 2, 36, 'aluminum oxide', 'lb-xs tc-heat');
    txt(g, (OX1 + XB) / 2, 36, 'aluminum', 'lb-xs');
    bracket(g, 's-heat', 'lb-xs tc-heat').set(OX0, OX1, YB + 10, '1 to 2 nm', true);
    txt(g, 120, YB + 22, 'Cooper pairs', 'lb-xs tc-ice');
    txt(g, 540, YB + 22, 'one shared wave', 'lb-xs tc-ice');
    const KO = 0.11, MID = (OX0 + OX1) / 2, HALF = (OX1 - OX0) / 2, A = 24;
    const envA = x => (x < OX0 || x > OX1 ? A : A * Math.cosh(KO * (x - MID)) / Math.cosh(KO * HALF));
    const edge = pathEl(g, 's-edge', 5), wave = pathEl(g, 's-ice', 2.6);
    const pairs = [];
    const R = mul(5);
    for (let i = 0; i < 12; i++) {
      const gr = mk('g', {}, g);
      pairs.push({ gr, off: R() * 600, lane: i % 2 ? 76 : 154, ph: R() * TAU, a: circ(gr, 'f-ice edged', 0, 0, 4), b: circ(gr, 'f-ice edged', 0, 0, 4) });
    }
    let t = 0;
    return {
      step(dt) { t += dt; },
      draw() {
        [edge, wave].forEach(w => w.setAttribute('d', L5curve(XA + 4, XB - 4, x => YC - envA(x) * Math.cos(TAU * (x - XA) / 64 - TAU * 0.5 * t))));
        pairs.forEach(p => {
          const x = XA + 10 + ((p.off + 40 * t) % (XB - XA - 20)), an = 3 * t + p.ph;
          const dx = 6 * Math.cos(an), dy = 3 * Math.sin(an);
          pos(p.a, x + dx, p.lane + dy); pos(p.b, x - dx, p.lane - dy);
          const near = Math.min(1, (x - XA - 10) / 14, (XB - 10 - x) / 14);
          op(p.gr, Math.max(0, near) * (x > OX0 - 4 && x < OX1 + 4 ? 0.35 : 1));
        });
      }
    };
  });

  /* fig-L5-e1: the 1 nm wall, worked through */
  addAnim('fig-L5-e1', () => {
    const g = $('L5e1-g'), r1 = $('L5e1-r1'), r2 = $('L5e1-r2');
    const S = stager('L5e1', 6, [4.4, 4.6, 4.6, 5, 5, 6], 'L5-ex1-w');
    const YC = 78, A = 32, WL = 210, WR = 310, XB = 324, X0 = 30, X1 = 520, KW = TAU / 50, kap = L5K(1), kpx = kap / 100;
    L5wall(g, WL, 38, WR - WL, 80);
    const br = bracket(g, 's-ink3', 'lb-xs').set(WL, WR, 28, 'd = 1 nm');
    txt(g, 110, 28, 'arriving wave', 'lb-xs tc-ice');
    rectEl(g, 's-ink3', XB - 2, 40, X1 - XB + 2, 76, { fill: 'none', 'stroke-width': 1.1, 'stroke-dasharray': '5 4', rx: 7 });
    txt(g, (XB + X1) / 2, 28, 'far side, drawn 100 times bigger', 'lb-xs');
    lineEl(g, 's-line', 1, { x1: X0, y1: YC, x2: X1, y2: YC, 'stroke-dasharray': '3 4' });
    const wave = pathEl(g, 's-ice', 2.8);
    const szb = L5vbr(g, 's-gold'), szT = txt(g, 536, YC - 10, 'size 0.00596', 'lb-xs tc-gold', 'start');
    const line1 = L5tx(g, 340, 150, [''], 'lb-xl', 'middle', 20);
    const line2 = txt(g, 340, 180, '', 'lb-s');
    // chance scale
    const SX0 = 90, SX1 = 610, SY = 236, SX = P => SX0 + (-Math.log10(P)) / 10 * (SX1 - SX0);
    txt(g, 24, SY, 'chance', 'lb-xs', 'start');
    const sc = mk('g', {}, g);
    lineEl(sc, 's-ink3', 1.2, { x1: SX0, y1: SY, x2: SX1, y2: SY });
    [0, 2, 4, 6, 8, 10].forEach(p => { const x = SX0 + p / 10 * (SX1 - SX0); lineEl(sc, 's-ink3', 1, { x1: x, y1: SY - 4, x2: x, y2: SY + 4 }); L5tx(sc, x, SY + 16, p ? ['10', '^−' + p] : ['1'], 'lb-m', 'middle', 12.5); });
    const P1 = Math.exp(-2 * kap), px = SX(P1);
    const mkG = mk('g', {}, g);
    mk('path', { class: 'f-violet', d: `M${px.toFixed(1)} ${SY - 3} L${(px - 6).toFixed(1)} ${SY - 13} L${(px + 6).toFixed(1)} ${SY - 13} Z` }, mkG);
    txt(mkG, px, SY - 24, '3.55 × 10⁻⁵', 'lb-m tc-violet');
    const L1 = [[''], ['2κ = 2 × 5.123 = 10.246 per nm'], ['2κd = 10.246 × 1 = 10.246'], ['P = e', '^−10.246', ' = 3.55 × 10⁻⁵'], ['1 ÷ (3.55 × 10⁻⁵) = 28,200'], ['0.00596² = 3.55 × 10⁻⁵ ✔']];
    const L2 = ['an electron 1 eV short of the top', 'the fade rate from rule (7), doubled', 'times the thickness, a plain number', 'the chance, rule (5)', 'about 1 in 28,000', 'the leftover size, squared, rule (2)'];
    const R1 = ['An electron 1 eV short of the top of a 1 nm wall.', '2κ = 2 × 5.123 = 10.246 per nm.', '2κd = 10.246 per nm × 1 nm = 10.246.', 'P = e⁻¹⁰·²⁴⁶ = 1 ÷ 28,200 = 3.55 × 10⁻⁵.', '1 ÷ (3.55 × 10⁻⁵) = 28,200, about 1 in 28,000.', 'Check · the leftover size is e⁻⁵·¹²³ = 0.00596, and 0.00596² = 3.55 × 10⁻⁵ ✔'];
    const R2 = ['What is its chance of getting through? Follow the working below, one line at a time.', 'κ comes from rule (7). The 2 is there because the chance is the size squared.', 'The nm units cancel, so the power of e is a plain number, as it must be.', 'The violet mark shows where this chance sits on the scale.', 'So about one electron in every 28,000 gets through.', 'The size squared gives the same chance, so the working holds together.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        wave.setAttribute('d', L5wave(X0, WL, WR, XB, X1, YC, A, kpx, 100, TAU * 0.7 * t, KW));
        setAttr(br.g.firstChild, 'class', k === 2 ? 's-gold' : 's-ink3'); setAttr(br.t, 'class', k === 2 ? 'lb-xs tc-gold' : 'lb-xs');
        L5parts(line1, L1[k], 20); op(line1, k ? e : 0);
        setText(line2, L2[k]); op(line2, e);
        show(mkG, k >= 3); op(mkG, k === 3 ? e : 1);
        const ds = A * 0.596;
        show(szb, k === 5); show(szT, k === 5);
        szb.setAttribute('d', `M524 ${YC} H530 V${(YC - ds).toFixed(1)} H524`);
        op(szb, e); op(szT, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-e2: 1 nm against 2 nm, and one more nanometer */
  addAnim('fig-L5-e2', () => {
    const g = $('L5e2-g'), r1 = $('L5e2-r1'), r2 = $('L5e2-r2');
    const S = stager('L5e2', 5, [4.4, 4.8, 4.8, 5.6, 6], 'L5-ex2-w');
    const Y = [62, 142, 222], D = [1, 2, 3], A = 20, WL = 150, PX = 60, XE = 440, X0 = 64, KW = TAU / 40, kap = L5K(1);
    const rows = D.map((d, i) => {
      const y = Y[i], WR = WL + d * PX, size = Math.exp(-kap * d), k = Math.max(0, Math.floor(Math.log10(1 / size))), XB = WR + 10;
      const gr = mk('g', {}, g);
      txt(gr, 22, y, d + ' nm', 'lb-s', 'start');
      L5wall(gr, WL, y - 28, d * PX, 56);
      rectEl(gr, 's-ink3', XB - 2, y - 26, XE - XB + 2, 52, { fill: 'none', 'stroke-width': 1.1, 'stroke-dasharray': '5 4', rx: 7 });
      txt(gr, (XB + XE) / 2, y - 34, '× ' + L5mag(k), 'lb-xs');
      lineEl(gr, 's-line', 1, { x1: X0, y1: y, x2: XE, y2: y, 'stroke-dasharray': '3 4' });
      return { gr, w: pathEl(gr, 's-ice', 2.4), y, WR, XB, M: Math.pow(10, k) };
    });
    // vertical chance scale
    const VX = 480, VY = P => 40 + (-Math.log10(P) - 3) / 12 * 210;
    txt(g, 560, 18, 'chance of getting through', 'lb-xs');
    lineEl(g, 's-ink3', 1.2, { x1: VX, y1: VY(1e-3), x2: VX, y2: VY(1e-15) });
    L5tx(g, VX + 8, VY(1e-3), ['10', '^−3'], 'lb-m', 'start', 12.5); L5tx(g, VX + 8, VY(1e-15), ['10', '^−15'], 'lb-m', 'start', 12.5);
    const PS = D.map(d => Math.exp(-2 * kap * d)), LS = ['3.55 × 10⁻⁵', '1.26 × 10⁻⁹', '4.47 × 10⁻¹⁴'];
    const marks = PS.map((P, i) => { const gr = mk('g', {}, g); circ(gr, 'f-violet', VX, VY(P), 6); txt(gr, VX + 12, VY(P), D[i] + ' nm · ' + LS[i], 'lb-m tc-ink', 'start'); return gr; });
    const steps = [0, 1].map(i => { const gr = mk('g', {}, g); const y0 = VY(PS[i]) + 8, y1 = VY(PS[i + 1]) - 8; arrowEl(gr, 'gold', 2, 8).set(664, y0, 664, y1); txt(gr, 656, (y0 + y1) / 2, '÷ 28,200', 'lb-xs tc-gold', 'end'); return gr; });
    const R1 = ['Two walls, 1 nm and 2 nm thick, and an electron 1 eV short.', '2 nm · 2κd = 20.49, so P = e⁻²⁰·⁴⁹ = 1.26 × 10⁻⁹.', '3.55 × 10⁻⁵ ÷ (1.26 × 10⁻⁹) = 28,200.', 'With powers, the 2 nm power takes away the 1 nm power and leaves e¹⁰·²⁴⁶ = 28,200.', 'A 3 nm wall is another 28,200 times harder, 1.26 × 10⁻⁹ ÷ 28,200 = 4.47 × 10⁻¹⁴.'];
    const R2 = ['From Worked example 1, the 1 nm wall lets through 3.55 × 10⁻⁵ of them.', 'The 2 nm wall lets through about 1 in 794 million.', 'The thinner wall is 28,200 times easier to get through.', 'Only the extra 1 nm is left in the power, whatever thickness you start from.', 'Every extra nanometer is another equal step down the chance scale, as rule (8) says.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        rows.forEach((r, i) => {
          r.w.setAttribute('d', L5wave(X0, WL, r.WR, r.XB, XE, r.y, A, kap / PX, r.M, TAU * 0.7 * t, KW));
          op(r.gr, i < 2 ? 1 : k === 4 ? lerp(0.25, 1, e) : 0.25);
        });
        marks.forEach((m, i) => { const on = i === 0 || (i === 1 && k >= 1) || (i === 2 && k === 4); show(m, on); op(m, (i === 1 && k === 1) || (i === 2 && k === 4) ? e : 1); });
        show(steps[0], k >= 2); op(steps[0], k === 2 ? e : 1);
        show(steps[1], k === 4); op(steps[1], e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-e3: a current from a tiny chance */
  addAnim('fig-L5-e3', () => {
    const g = $('L5e3-g'), r1 = $('L5e3-r1'), r2 = $('L5e3-r2');
    const S = stager('L5e3', 5, [4.6, 5, 5.4, 5.4, 5.6], 'L5-ex3-w');
    const WL = 290, WR = 330, YT = 44, YB = 168;
    L5wall(g, WL, YT, WR - WL, YB - YT);
    txt(g, (WL + WR) / 2, 30, '1 nm wall', 'lb-xs tc-heat');
    const inT = L5tx(g, 150, 22, ['10', '^15', ' arrive each second'], 'lb-xs', 'middle', 11.5);
    const outT = txt(g, 410, 186, 'a few get through', 'lb-xs tc-ice');
    const R = mul(11), dots = [];
    for (let i = 0; i < 26; i++) dots.push({ c: circ(g, 'f-ice', 0, 0, 3.6), x: 20 + R() * 260, y: YT + 8 + R() * (YB - YT - 16), v: (R() < 0.5 ? 1 : -1) * (90 + R() * 50) });
    const thru = [];
    for (let i = 0; i < 4; i++) thru.push({ c: circ(g, 'f-ice', 0, 0, 3.6), x: WR + 4 + i * 36, y: YT + 20 + R() * (YB - YT - 40) });
    // the meter
    const MX = 590, MY = 112, MR = 52;
    txt(g, MX, 24, 'current', 'lb-xs');
    mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.6, d: `M${MX - MR * Math.sin(1.1)} ${MY - MR * Math.cos(1.1)} A${MR} ${MR} 0 0 1 ${MX + MR * Math.sin(1.1)} ${MY - MR * Math.cos(1.1)}` }, g);
    [0, 5, 10].forEach(v => { const a = -1.1 + 2.2 * v / 10; lineEl(g, 's-ink3', 1.2, { x1: MX + (MR - 6) * Math.sin(a), y1: MY - (MR - 6) * Math.cos(a), x2: MX + MR * Math.sin(a), y2: MY - MR * Math.cos(a) }); txt(g, MX + (MR + 12) * Math.sin(a), MY - (MR + 12) * Math.cos(a), v + '', 'lb-m'); });
    txt(g, MX, MY + 18, 'nA', 'lb-xs');
    const needle = lineEl(g, 's-heat', 2.4, { 'stroke-linecap': 'round' });
    circ(g, 'f-ink2', MX, MY, 4);
    const val = txt(g, MX, MY + 44, '', 'lb-xl');
    lineEl(g, 's-wire', 2, { x1: 470, y1: MY, x2: MX - MR - 4, y2: MY });
    const mline = L5tx(g, 300, 214, [''], 'lb-m tc-ink', 'middle', 12.5), sub = txt(g, 300, 240, '', 'lb-xs');
    const ML = [[''], ['chance for each one = 3.55 × 10⁻⁵'], ['10', '^15', ' × 3.55 × 10⁻⁵ = 3.55 × 10¹⁰ per second'], ['I = 3.55 × 10¹⁰ × 1.602 × 10⁻¹⁹ = 5.69 × 10⁻⁹ A'], ['I = 5.7 nA']];
    const SB = ['each one gets its own try', 'about 1 in 28,000, from Worked example 1', 'powers of ten add, 15 + (−5) = 10', 'charge per second, 1.602 × 10⁻¹⁹ C for each electron', 'one nanoampere is 10⁻⁹ A'];
    const R1 = ['10¹⁵ electrons hit a 1 nm wall every second.', 'Each one gets through with chance 3.55 × 10⁻⁵.', '10¹⁵ × 3.55 × 10⁻⁵ = 3.55 × 10¹⁰ get through each second.', 'I = 3.55 × 10¹⁰ × 1.602 × 10⁻¹⁹ = 5.69 × 10⁻⁹ A.', 'That is 5.7 nA.'];
    const R2 = ['Each one gets its own try. How many make it, and what current do they carry?', 'That is the 1 nm chance from Worked example 1. Nearly every electron bounces back.', 'The dots on the right stand for these few, drawn far fewer than the real number.', 'Current is charge per second, and each electron carries 1.602 × 10⁻¹⁹ C.', 'A chance of 1 in 28,000 still makes a current that a meter can read.'];
    let t = 0;
    return {
      step(dt) {
        t += dt; S.step(dt);
        dots.forEach(d => { d.x += d.v * dt; if (d.x > WL - 4) { d.x = WL - 4; d.v = -Math.abs(d.v); } if (d.x < 16) { d.x = 16; d.v = Math.abs(d.v); } });
        thru.forEach(d => { d.x += 70 * dt; if (d.x > 466) { d.x = WR + 4; d.y = YT + 20 + R() * (YB - YT - 40); } });
      },
      draw() {
        const k = S.k, e = S.e(0.9);
        dots.forEach(d => pos(d.c, d.x, d.y));
        thru.forEach(d => { pos(d.c, d.x, d.y); show(d.c, k >= 2); });
        show(outT, k >= 2);
        op(inT, 1);
        L5parts(mline, ML[k], 12.5); op(mline, k ? e : 0);
        setAttr(mline, 'class', k === 4 ? 'lb-xl' : 'lb-m tc-ink');
        setText(sub, SB[k]);
        const f = k >= 3 ? (k === 3 ? S.e(1.6) : 1) : 0, a = -1.1 + 2.2 * 0.569 * f;
        line(needle, MX, MY, MX + (MR - 10) * Math.sin(a), MY - (MR - 10) * Math.cos(a));
        setText(val, k === 4 ? '5.7 nA' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-q1: your question, how tunneling happens and what is still open */
  addAnim('fig-L5-q1', () => {
    const g = $('L5q1-g'), r1 = $('L5q1-r1'), r2 = $('L5q1-r2');
    const S = stager('L5q1', 6, [4.4, 4.6, 5, 6, 6.4, 7]);
    const YC = 84, A = 32, WL = 250, WR = 330, XB = 344, X0 = 30, X1 = 650, KW = TAU / 52, kap = L5K(1), kpx = kap / 80;
    const top = mk('g', {}, g);
    L5wall(top, WL, 40, WR - WL, 88);
    txt(top, (WL + WR) / 2, 28, 'wall, 1 nm', 'lb-xs tc-heat');
    lineEl(top, 's-line', 1, { x1: X0, y1: YC, x2: X1, y2: YC, 'stroke-dasharray': '3 4' });
    const box = rectEl(top, 's-ink3', XB - 2, 42, X1 - XB + 2, 84, { fill: 'none', 'stroke-width': 1.1, 'stroke-dasharray': '5 4', rx: 7 });
    const boxT = txt(top, (XB + X1) / 2, 28, 'small piece keeps going, drawn 100 times bigger', 'lb-xs');
    const wave = pathEl(top, 's-ice', 2.8);
    const paths = mk('g', {}, g);
    [[-24, 9], [2, -11], [22, 7]].forEach(([dy, w], i) => { pathEl(paths, 's-violet', 1.8, { 'stroke-dasharray': '3 4', d: `M${WL - 6} ${YC + dy} C${WL + 20} ${YC + dy - w * 2} ${WR - 20} ${YC + dy + w * 2} ${WR + 6} ${YC + dy}` }); txt(paths, WL + 26 + i * 14, YC + dy - 12, '?', 'lb-s tc-violet'); });
    txt(paths, 160, 150, 'a path inside? the theory gives none', 'lb-xs tc-violet');
    txt(paths, 500, 150, 'every reading predicts the same results', 'lb-xs');
    // stage 3, the three walls on a "1 in" scale
    const sc = mk('g', {}, g);
    const NX = n => 60 + Math.log10(n) / 10 * 560, NY = 206;
    arrowEl(sc, 'ink3', 1.2, 8).set(60, NY, 630, NY);
    txt(sc, 60, NY + 18, '1 in 1', 'lb-m');
    txt(sc, 630, NY - 14, 'rarer', 'lb-xs', 'end');
    [[168, '0.5 nm', '1 in 168'], [28200, '1 nm', '1 in 28,200'], [7.94e8, '2 nm', '1 in 794 million']].forEach(([n, a, b]) => { circ(sc, 'f-violet', NX(n), NY, 6); txt(sc, NX(n), NY - 16, a, 'lb-s'); txt(sc, NX(n), NY + 18, b, 'lb-m tc-violet'); });
    // stage 5, the two timing experiments on a time scale
    const tm = mk('g', {}, g);
    const TX = s => 60 + (Math.log10(s) + 18) / 15 * 560, TY = 214;
    lineEl(tm, 's-ink3', 1.2, { x1: TX(1e-18), y1: TY, x2: TX(1e-3), y2: TY });
    [-18, -15, -12, -9, -6, -3].forEach(p => { const x = TX(Math.pow(10, p)); lineEl(tm, 's-ink3', 1, { x1: x, y1: TY - 4, x2: x, y2: TY + 4 }); L5tx(tm, x, TY + 16, ['10', '^' + (p < 0 ? '−' + (-p) : p), ' s'], 'lb-m', 'middle', 12.5); });
    const gx = TX(1.8e-18), tx = TX(6.1e-4);
    circ(tm, 'f-green', gx, TY, 6); circ(tm, 'f-gold', tx, TY, 6);
    txt(tm, gx - 4, TY - 40, 'Griffith 2019 · hydrogen', 'lb-xs', 'start'); txt(tm, gx - 4, TY - 22, 'under 1.8 attoseconds', 'lb-m tc-green', 'start');
    txt(tm, tx + 4, TY - 40, 'Toronto 2020 · rubidium', 'lb-xs', 'end'); txt(tm, tx + 4, TY - 22, 'about 0.61 ms', 'lb-m tc-gold', 'end');
    txt(tm, 340, TY - 31, 'more than 10¹⁴ times apart', 'lb-xs tc-ink');
    const rule = L5tx(g, 340, 196, [''], 'lb-s', 'middle', 14);
    const RULE = [['chance of finding it = size × size'], ['the same share is kept for every equal step'], ['chance of getting through ≈ e', '^−2κd']];
    const R1 = ['A particle arrives at the wall as a wave.', 'The wave leaks into the wall and shrinks as it goes.', 'A small piece is left at the far side, and it keeps going.', 'Thicker walls leave much less.', 'Still open · what does the particle do inside the wall?', 'Still open · how long does the crossing take?'];
    const R2 = ['The wave’s size at each spot, squared, gives the chance of finding the particle there.', 'It shrinks by the same factor for every equal step, as Steps 3 and 4 show.', 'Its size squared is the chance that the particle turns up there. Here it is drawn 100 times bigger so you can see it.', 'For an electron 1 eV short, 0.5 nm lets through about 1 in 170, 1 nm about 1 in 28,000 and 2 nm about 1 in 800 million.', 'The theory gives the wave and the chances, and no path. Some readings say there is no path to describe, others that a real particle rides along with the wave. All of them predict the same measurements.', 'Toronto (2020) timed rubidium atoms inside a laser barrier at about 0.61 ms. Griffith (2019) found electrons leaving hydrogen atoms with no delay it could measure, under 1.8 attoseconds. They timed very different particles crossing very different walls.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4), ph = TAU * 0.7 * t;
        const xEnd = k === 0 ? WL : k === 1 ? lerp(WL, WR, e) : k === 2 ? lerp(WR, X1, e) : X1;
        const full = L5wave(X0, WL, WR, XB, X1, YC, A, kpx, 100, ph, KW);
        wave.setAttribute('d', k >= 2 && xEnd >= X1 ? full : L5curve(X0, Math.max(X0 + 2, xEnd), x => {
          if (x < WL) return YC - A * Math.cos(KW * (x - WL) - ph);
          if (x <= WR) return YC - A * Math.cos(ph) * Math.exp(-kpx * (x - WL));
          const s = Math.exp(-kpx * (WR - WL)), m = x >= XB ? 100 : 1;
          return YC - A * s * m * Math.cos(KW * (x - WR) - ph);
        }));
        show(box, k >= 2); show(boxT, k >= 2); op(box, k === 2 ? e : 1); op(boxT, k === 2 ? e : 1);
        op(top, k >= 4 ? 0.55 : 1);
        show(sc, k === 3); op(sc, e);
        show(paths, k === 4); op(paths, e);
        show(tm, k === 5); op(tm, e);
        show(rule, k <= 2); if (k <= 2) { L5parts(rule, RULE[k], 14); op(rule, e); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L5-m": {"steps": [[2, 2], [2, 60], [60, 120], [120, 220], [220, 320]], "acts": [{"turn": "L5m-d", "at": 0, "to": 2, "goal": 1.0}, {"turn": "L5m-s", "at": 0, "to": 2, "goal": 1.0}, {"turn": "L5m-d", "at": 121, "to": 160, "goal": 2.0}, {"turn": "L5m-d", "at": 221, "to": 260, "goal": 0.5}]},
    "fig-L5-s1": {"steps": [[0, 0], [0, 120], [120, 240]], "acts": [{"press": "L5s1-b0", "at": 0}, {"press": "L5s1-b1", "at": 121}]},
    "fig-L5-s3": {"steps": [[79, 79], [80, 105], [168, 193], [260, 285], [353, 378], [457, 482]]},
    "fig-L5-s5": {"steps": [[87, 87], [88, 187], [188, 287], [288, 407]]},
    "fig-L5-s9": {"steps": [[99, 99], [100, 199], [200, 299], [300, 427]]},
    "fig-L5-s12": {"steps": [[0, 0], [0, 80], [80, 160]]},
    "fig-L5-e1": {"steps": [[87, 87], [88, 179], [180, 271], [272, 371], [372, 471], [472, 591]]},
    "fig-L5-e2": {"steps": [[87, 87], [88, 183], [184, 279], [280, 391], [392, 511]]},
    "fig-L5-e3": {"steps": [[91, 91], [92, 191], [192, 299], [300, 407], [408, 519]]},
    "fig-L5-q1": {"steps": [[87, 87], [88, 179], [180, 279], [280, 399], [400, 527], [528, 667]]}
  });
})();
