// The drawings of lesson 10, "The average energy on an energy ladder". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, axes, circ, clamp, clear, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pctS, pos, rectEl, setAttr, setText, share, show, sig, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // text with superscript parts: parts = [['e', ''], ['4.80', 'sup'], [' = 121.5', '']]
  const L10sup = (g, x, y, parts, cls, anchor) => {
    const e = mk('text', { class: cls || 'lb-m', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g);
    parts.forEach(([s, kind]) => { const t = mk('tspan', kind === 'sup' ? { 'baseline-shift': 'super', 'font-size': '72%' } : {}, e); t.textContent = s; });
    return e;
  };
  // an energy axis with ticks every kT
  const L10axis = (g, AX, EY, emax, title, ty) => {
    lineEl(g, 's-ink3', 1, { x1: AX, y1: EY(0), x2: AX, y2: EY(emax) - 4 });
    for (let e = 0; e <= emax; e++) { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: EY(e), x2: AX, y2: EY(e) }); txt(g, AX - 8, EY(e), e === 0 ? '0' : e + ' kT', 'lb-m', 'end'); }
    txt(g, AX, ty, title || 'energy', 'lb-xs');
  };
  const L10rails = (g, RL, RR, y0, y1) => { lineEl(g, 's-ink3', 2.2, { x1: RL, y1: y0, x2: RL, y2: y1 }); lineEl(g, 's-ink3', 2.2, { x1: RR, y1: y0, x2: RR, y2: y1 }); };
  const f3 = v => v.toFixed(3);

  /* fig-L10-m: a ball on an energy ladder, kicked by heat */
  addAnim('fig-L10-m', () => {
    const g = $('L10m-g'), sl = $('L10m-s'), out = $('L10m-so'), r1 = $('L10m-r1'), r2 = $('L10m-r2');
    const AX = 110, Y0 = 252, PX = 35, EMAX = 6, EY = e => Y0 - PX * e;
    const RL = 134, RR = 198, BX = 166, B0 = 216, BL = 280, LX = 506;
    L10axis(g, AX, EY, EMAX, 'energy', 24);
    txt(g, B0, 24, 'chance of each rung, from Boltzmann’s rule', 'lb-xs', 'start');
    L10rails(g, RL, RR, Y0 + 6, EY(EMAX) - 6);
    const rungG = mk('g', {}, g), barG = mk('g', {}, g), markG = mk('g', {}, g);
    const kLine = lineEl(g, 's-green', 1.4, { 'stroke-dasharray': '5 4' });
    const aLine = lineEl(g, 's-gold', 2.2, { 'stroke-dasharray': '7 4' });
    const kLab = txt(g, LX, 0, 'kT', 'lb-xs tc-green', 'start'), aLab = txt(g, LX, 0, 'average ⟨E⟩', 'lb-xs tc-gold', 'start');
    const ball = circ(g, 'f-heat', BX, Y0 - 9, 8);
    const R = mul(31);
    let s = -1, r = 0, nMax = 0, nSim = 0, counts = [], total = 0, sumE = 0, n = 0, yBall = Y0, hopT = 0, t = 0;
    const marks = [];
    const rebuild = () => {
      s = Number(sl.value); r = Math.exp(-s); nMax = Math.floor(EMAX / s + 1e-9); nSim = Math.floor(2 * EMAX / s + 1e-9);
      clear(rungG); clear(barG); clear(markG); marks.length = 0;
      const th = clamp(PX * s * 0.6, 1.6, 12);
      for (let k = 0; k <= nMax; k++) {
        const y = EY(k * s);
        lineEl(rungG, 's-ink2', k === 0 ? 3 : 2.4, { x1: RL, y1: y, x2: RR, y2: y });
        rectEl(barG, 'f-violet-soft s-violet', B0, y - th / 2, Math.max(0.6, BL * Math.pow(r, k)), th, { 'stroke-width': 0.8 });
        marks.push({ el: lineEl(markG, 's-violet', 2, { x1: B0, y1: y - th / 2 - 3, x2: B0, y2: y + th / 2 + 3 }), y, th });
      }
      counts = new Array(nSim + 1).fill(0); total = 0; sumE = 0; n = 0; yBall = Y0;
    };
    const demoList = [1, 0.3, 2.5, 0.6, 4, 1.6];
    let demo = !reduceMotion, di = 0, dd = 0;
    sl.addEventListener('input', () => { demo = false; });
    rebuild();
    return {
      step(dt) {
        t += dt;
        if (demo) { dd += dt; if (dd > 9) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } }
        if (Math.abs(Number(sl.value) - s) > 1e-9) rebuild();
        hopT += dt;
        while (hopT > 0.1) {
          hopT -= 0.1;
          if (R() < 0.5) { if (n < nSim && R() < r) n++; } else if (n > 0) n--;
          counts[n]++; total++; sumE += n * s;
        }
        yBall += (EY(Math.min(n * s, EMAX + 0.25)) - yBall) * Math.min(1, dt * 14);
      },
      draw() {
        if (Math.abs(Number(sl.value) - s) > 1e-9) rebuild();
        setText(out, 's = ' + s.toFixed(1) + ' kT');
        const avg = share(s), yK = EY(1), yA = EY(avg);
        line(kLine, AX, yK, B0 + BL + 4, yK); line(aLine, AX, yA, B0 + BL + 4, yA);
        kLab.setAttribute('y', (yK - 7).toFixed(1)); aLab.setAttribute('y', Math.max(yA + 7, yK + 9).toFixed(1));
        pos(ball, BX, yBall - 9);
        marks.forEach((m, k) => { const f = total ? counts[k] / total : 0, x = Math.min(B0 + BL * 1.1, B0 + BL * f / (1 - r)); line(m.el, x, m.y - m.th / 2 - 3, x, m.y + m.th / 2 + 3); show(m.el, total > 80 && f > 0); });
        setText(r1, 'Step s = ' + s.toFixed(1) + ' kT, so the average energy is ⟨E⟩ = ' + avg.toFixed(2) + ' kT.');
        setText(r2, 'The ball sits on the bottom rung ' + pctS(1 - r) + ' of the time. Its running average so far is ' + (total > 30 ? (sumE / total).toFixed(2) + ' kT' : 'still settling') + '.');
      }
    };
  });

  /* fig-L10-s6: weights r^n become chances that add to 1 */
  addAnim('fig-L10-s6', () => {
    const g = $('L10s6-g'), r1 = $('L10s6-r1'), r2 = $('L10s6-r2');
    const S = stager('L10s6', 4, [4.4, 4.4, 4.8, 5.6]);
    const r = Math.exp(-1), N = 6, BW = 44, XB = n => 80 + 72 * n, Y0 = 226, HS = 120, SX = 556, SW = 56;
    const W = Array.from({ length: N }, (_, n) => Math.pow(r, n)), CH = W.map(w => w * (1 - r));
    lineEl(g, 's-ink3', 1, { x1: 60, y1: Y0, x2: 640, y2: Y0 });
    const cls = n => n % 2 ? 'f-violet-soft s-violet' : 'f-violet s-violet';
    const bars = W.map((w, n) => rectEl(g, cls(n), XB(n), Y0 - w * HS, BW, w * HS, { 'stroke-width': 1 }));
    const vals = W.map((w, n) => txt(g, XB(n) + BW / 2, 0, '', 'lb-m'));
    W.forEach((w, n) => txt(g, XB(n) + BW / 2, Y0 + 16, 'rung ' + n, 'lb-xs'));
    const facs = [0, 1, 2, 3, 4].map(n => txt(g, XB(n) + BW / 2 + 36, Y0 + 38, '× 0.368', 'lb-xs tc-violet'));
    const stack = mk('g', {}, g);
    const segs = W.map((w, n) => rectEl(stack, cls(n), SX, 0, SW, 0, { 'stroke-width': 1 }));
    const ref = mk('g', {}, g);
    lineEl(ref, 's-gold', 1.6, { x1: SX - 8, y1: Y0 - HS, x2: SX + SW + 8, y2: Y0 - HS, 'stroke-dasharray': '5 4' });
    txt(ref, SX + SW + 14, Y0 - HS, '1', 'lb-m tc-gold', 'start');
    const tot = txt(g, SX + SW / 2, 0, '', 'lb-s'), under = txt(g, SX + SW / 2, Y0 + 16, 'added up', 'lb-xs');
    const R1 = ['Boltzmann’s rule gives each rung a weight rⁿ.', 'Each weight is r = 0.368 times the one below it.', 'The weights add up to 1 ÷ (1 − r) = 1.58.', 'Divide each weight by 1.58, which is the same as multiplying by 1 − r = 0.632.'];
    const R2 = ['With s = kT, r = 0.368, so the weights are 1, 0.368, 0.135, 0.050 and so on.', 'Going up one rung always costs the same factor, 0.368.', 'That is the first endless sum from Toolkit A6. The column on the right stacks all the bars.', 'Now the chances are 0.632, 0.233, 0.086, 0.031 and so on, and the column is exactly 1 tall.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k === 3 ? lerp(1, 1 - r, S.e(1.4)) : 1;
        const useCh = k === 3 && S.t > 1.4;
        W.forEach((w, n) => {
          const h = w * HS * f;
          bars[n].setAttribute('y', (Y0 - h).toFixed(1)); bars[n].setAttribute('height', h.toFixed(1));
          vals[n].setAttribute('y', (Y0 - h - 10).toFixed(1));
          setText(vals[n], n === 0 && !useCh ? '1' : f3(useCh ? CH[n] : w));
        });
        facs.forEach((e, n) => op(e, k === 1 ? sm(S.t * 1.5 - n * 0.3) : 0));
        show(stack, k >= 2); show(ref, k >= 2); show(under, k >= 2);
        let y = Y0;
        W.forEach((w, n) => { const h = w * HS * f, vis = k === 3 || (k === 2 && S.t > 0.35 * n); segs[n].setAttribute('y', (y - h).toFixed(1)); segs[n].setAttribute('height', h.toFixed(1)); op(segs[n], vis ? 1 : 0); if (vis) y -= h; });
        tot.setAttribute('y', (y - 12).toFixed(1));
        setText(tot, k < 2 ? '' : useCh ? 'total 1' : 'total ' + (k === 2 && S.t < 2.1 ? '…' : '1.58'));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L10-s7: the average is the balance point of the chances */
  addAnim('fig-L10-s7', () => {
    const g = $('L10s7-g'), r1 = $('L10s7-r1'), r2 = $('L10s7-r2');
    const S = stager('L10s7', 4, [4.4, 5, 4.6, 6.2]);
    const r = Math.exp(-1), P = Array.from({ length: 7 }, (_, n) => (1 - r) * Math.pow(r, n)), AVG = r / (1 - r);
    const EX = e => 90 + 80 * e, BY = 196, HS = 150, XF0 = 1.5;
    txt(g, EX(0), 22, 'energy × chance, in units of s', 'lb-xs', 'start');
    const prods = P.slice(0, 6).map((p, n) => txt(g, EX(n), 44, n === 0 ? '0' : f3(n * p), 'lb-m tc-gold'));
    const dots = txt(g, EX(6), 44, '+ …', 'lb-m tc-gold');
    const sum = txt(g, 640, 68, 'sum = 0.582', 'lb-s tc-gold', 'end');
    const beam = mk('g', {}, g);
    lineEl(beam, 's-ink2', 4, { x1: EX(0) - 20, y1: BY, x2: EX(6) + 20, y2: BY, 'stroke-linecap': 'round' });
    for (let n = 0; n <= 6; n++) { lineEl(beam, 's-ink2', 1.4, { x1: EX(n), y1: BY + 2, x2: EX(n), y2: BY + 8 }); txt(beam, EX(n), BY + 18, n === 0 ? '0' : n === 1 ? 's' : n + 's', 'lb-m'); }
    P.slice(0, 6).forEach((p, n) => { const h = Math.max(2, p * HS); rectEl(beam, 'f-violet s-violet', EX(n) - 15, BY - 2 - h, 30, h, { 'stroke-width': 1, rx: 2 }); txt(beam, EX(n), BY - 2 - h - 10, f3(p), 'lb-m tc-violet'); });
    const ful = mk('path', { class: 'f-ink3' }, g);
    const bal = txt(g, 0, BY + 48, 'balance point', 'lb-xs'), balV = txt(g, 0, BY + 64, '0.582 s', 'lb-s tc-gold');
    const R1 = ['Put each rung’s chance on a beam, at that rung’s energy.', 'Multiply each energy by its chance.', 'Adding them gives 0.233 + 0.171 + 0.094 + 0.046 + … = 0.582.', 'The beam balances at 0.582 s.'];
    const R2 = ['With s = kT there is a big weight at 0 (chance 0.632) and smaller ones at s, 2s, 3s and so on. Balanced on 1.5 s, the beam tips left.', '0 × 0.632 = 0, 1 × 0.233 = 0.233, 2 × 0.086 = 0.171, 3 × 0.031 = 0.094 and so on, in units of s.', 'That sum is the average, ⟨E⟩ = 0.582 s.', 'The average energy is the balance point of the chances, ⟨E⟩ = 0.582 kT.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const xfE = k === 3 ? lerp(XF0, AVG, S.e(1.8)) : XF0, xf = EX(xfE);
        const th = clamp(6 * (AVG - xfE), -5, 5);
        beam.setAttribute('transform', `rotate(${th.toFixed(2)} ${xf.toFixed(1)} ${BY})`);
        ful.setAttribute('d', `M${xf.toFixed(1)} ${BY + 4} L${(xf - 15).toFixed(1)} ${BY + 32} L${(xf + 15).toFixed(1)} ${BY + 32} Z`);
        prods.forEach((e, n) => op(e, k === 0 ? 0 : k === 1 ? sm(S.t * 1.6 - n * 0.45) : 1));
        op(dots, k === 0 ? 0 : k === 1 ? sm(S.t * 1.6 - 2.7) : 1);
        op(sum, k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0);
        const showB = k === 3 && S.t > 1.8;
        bal.setAttribute('x', xf.toFixed(1)); balV.setAttribute('x', xf.toFixed(1));
        op(bal, showB ? 1 : 0); op(balV, showB ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L10-s14: both ends of the formula */
  addAnim('fig-L10-s14', () => {
    const g = $('L10s14-g'), sl = $('L10s14-x'), out = $('L10s14-xo'), r1 = $('L10s14-r1'), r2 = $('L10s14-r2');
    const X = x => 90 + 85 * x, Y = y => 228 - 170 * y;
    axes(g, { x0: 90, x1: 610, y0: 228, y1: 40, X, Y, xt: [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5 kT'], [1, '1 kT']], xl: 'rung spacing s, in units of kT', xly: 258, yl: 'average ⟨E⟩', yly: 30 });
    const ex = [], be = [];
    for (let x = 0.02; x <= 6.001; x += 0.02) { ex.push([X(x), Y(share(x))]); be.push([X(x), Y(x * Math.exp(-x))]); }
    lineEl(g, 's-green', 2, { x1: X(0), y1: Y(1), x2: X(6), y2: Y(1), 'stroke-dasharray': '7 5' });
    pathEl(g, 's-heat', 2, { d: pathOf(be), 'stroke-dasharray': '7 5' });
    pathEl(g, 's-ice', 3, { d: pathOf([[X(0), Y(1)]].concat(ex)) });
    const LGX = 400;
    lineEl(g, 's-green', 2, { x1: LGX, y1: 92, x2: LGX + 24, y2: 92, 'stroke-dasharray': '7 5' }); txt(g, LGX + 32, 92, 'tiny-rung rule, ⟨E⟩ ≈ kT', 'lb-xs', 'start');
    lineEl(g, 's-heat', 2, { x1: LGX, y1: 112, x2: LGX + 24, y2: 112, 'stroke-dasharray': '7 5' }); L10sup(g, LGX + 32, 112, [['big-rung rule, ⟨E⟩ ≈ s e', ''], ['−s/kT', 'sup']], 'lb-xs', 'start');
    lineEl(g, 's-ice', 3, { x1: LGX, y1: 132, x2: LGX + 24, y2: 132 }); L10sup(g, LGX + 32, 132, [['exact, s ÷ (e', ''], ['s/kT', 'sup'], [' − 1)', '']], 'lb-xs', 'start');
    const guide = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' });
    const dG = circ(g, 'f-green', 0, 0, 5), dH = circ(g, 'f-heat', 0, 0, 5), dE = circ(g, 'f-ice', 0, 0, 6.5);
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    const fa = v => v >= 0.1 ? v.toFixed(3) : String(sig(v, 3));
    return {
      step(dt) { t += dt; if (demo) sl.value = String(Math.max(0.05, 0.05 * Math.round((3.025 - 2.975 * Math.cos(TAU * t / 24)) / 0.05))); },
      draw() {
        const x = Number(sl.value), e = share(x), b = x * Math.exp(-x);
        setText(out, x.toFixed(2) + ' kT');
        line(guide, X(x), Y(0), X(x), Y(1.06));
        pos(dG, X(x), Y(1)); pos(dH, X(x), Y(b)); pos(dE, X(x), Y(e));
        setText(r1, 'For s = ' + x.toFixed(2) + ' kT the exact average is ' + fa(e) + ' kT.');
        if (x <= 0.6) setText(r2, 'The tiny-rung rule says 1 kT, which is off by ' + pctS((1 - e) / e) + '.');
        else if (x >= 2.5) setText(r2, 'The big-rung rule says ' + fa(b) + ' kT, which is off by ' + pctS((e - b) / e) + '.');
        else setText(r2, 'Here neither rule is close, so use the exact formula.');
      }
    };
  });

  /* fig-L10-e1: rungs exactly kT apart */
  addAnim('fig-L10-e1', () => {
    const g = $('L10e1-g'), r1 = $('L10e1-r1'), r2 = $('L10e1-r2');
    const S = stager('L10e1', 5, [4.2, 4.8, 5.2, 5.2, 5.6], 'L10-ex1-w');
    const r = Math.exp(-1), AX = 84, Y0 = 236, PX = 34, EY = e => Y0 - PX * e, RL = 106, RR = 158, BX = 132, B0 = 176, BL = 220, NM = 5;
    L10axis(g, AX, EY, NM, 'energy', 46);
    L10rails(g, RL, RR, Y0 + 6, EY(NM) - 6);
    for (let n = 0; n <= NM; n++) lineEl(g, 's-ink2', n === 0 ? 3 : 2.4, { x1: RL, y1: EY(n), x2: RR, y2: EY(n) });
    const brk = mk('g', {}, g);
    mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 1.4, d: `M${RR + 4} ${EY(0)} H${RR + 9} V${EY(1)} H${RR + 4}` }, brk);
    txt(brk, RR + 14, (EY(0) + EY(1)) / 2, 's = kT', 'lb-xs tc-heat', 'start');
    const title = txt(g, B0, 46, '', 'lb-xs', 'start');
    const bars = [], vals = [];
    for (let n = 0; n <= NM; n++) {
      const len = BL * Math.pow(r, n);
      bars.push(rectEl(g, 'f-violet-soft s-violet', B0, EY(n) - 7, Math.max(0.8, len), 14, { 'stroke-width': 0.8 }));
      vals.push(txt(g, B0 + len + 8, EY(n), '', 'lb-m', 'start'));
    }
    const facs = [0, 1, 2, 3, 4].map(n => txt(g, 470, (EY(n) + EY(n + 1)) / 2, '× 0.368', 'lb-xs tc-violet', 'start'));
    const aLine = lineEl(g, 's-gold', 2.2, { x1: AX, y1: EY(0.582), x2: 460, y2: EY(0.582), 'stroke-dasharray': '7 4' });
    const aLab = txt(g, 466, EY(0.582) + 8, '⟨E⟩ = 0.582 kT', 'lb-xs tc-gold', 'start');
    const fm1 = txt(g, 560, 98, 'kT ÷ (e − 1)', 'lb-mth'), fm2 = txt(g, 560, 124, '= kT ÷ 1.718 = 0.582 kT', 'lb-m tc-gold');
    const ball = circ(g, 'f-heat', BX, Y0 - 9, 7.5);
    const R = mul(7);
    let n = 0, yB = Y0, hop = 0;
    const W = [1, 0.368, 0.135, 0.050, 0.018, 0.007], C = [0.632, 0.233, 0.086, 0.031, 0.012, 0.004];
    const R1 = ['A ladder whose rungs are exactly kT apart.', 'r = e to the power −1 = 0.368.', 'The chances are 0.632, 0.233, 0.086, 0.031 and so on.', '⟨E⟩ = kT × 0.368 ÷ 0.632 = 0.582 kT.', 'Check kT ÷ (e − 1) = kT ÷ 1.718 = 0.582 kT ✔'];
    const R2 = ['So s = kT. Follow the working below, one line at a time.', 'Each rung’s weight is 0.368 times the weight of the rung below.', 'They are the weights times 1 − r = 0.632, so they add to 1.', 'The gold line is the average. It sits below the first rung, and below kT.', 'Rungs as big as kT already cut the average by 42%.'];
    return {
      step(dt) {
        S.step(dt); hop += dt;
        while (hop > 0.12) { hop -= 0.12; if (R() < 0.5) { if (n < NM && R() < r) n++; } else if (n > 0) n--; }
        yB += (EY(n) - yB) * Math.min(1, dt * 14);
      },
      draw() {
        const k = S.k;
        pos(ball, BX, yB - 9);
        bars.forEach(b => op(b, k >= 1 ? (k === 1 ? S.e(0.8) : 1) : 0));
        vals.forEach((v, i) => { setText(v, k === 0 ? '' : k === 1 ? (i === 0 ? '1' : f3(W[i])) : f3(C[i])); });
        setText(title, k === 0 ? '' : k === 1 ? 'weight of each rung, rⁿ' : 'chance of each rung, Pₙ');
        facs.forEach((f, i) => op(f, k === 1 ? sm(S.t * 1.5 - i * 0.3) : 0));
        const showA = k >= 3;
        op(brk, k >= 3 ? 0 : 1);
        op(aLine, showA ? (k === 3 ? S.e(1) : 1) : 0); op(aLab, showA ? (k === 3 ? S.e(1) : 1) : 0);
        op(fm1, k === 4 ? S.e(0.8) : 0); op(fm2, k === 4 ? S.e(1.4) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L10-e2: a 30 THz wave at 300 K */
  addAnim('fig-L10-e2', () => {
    const g = $('L10e2-g'), r1 = $('L10e2-r1'), r2 = $('L10e2-r2');
    const S = stager('L10e2', 7, [4.4, 4.8, 4.6, 5.2, 5.2, 5.2, 5.6], 'L10-ex2-w');
    const XK = 4.80, AX = 70, Y0 = 236, PX = 36, EY = e => Y0 - PX * e, RL = 92, RR = 140, BX = 116, KX = 230, KW = 36;
    L10axis(g, AX, EY, 5, 'energy', 40);
    L10rails(g, RL, RR, Y0 + 6, EY(5) - 4);
    lineEl(g, 's-ink2', 3, { x1: RL, y1: EY(0), x2: RR, y2: EY(0) });
    lineEl(g, 's-ink2', 2.4, { x1: RL, y1: EY(XK), x2: RR, y2: EY(XK) });
    txt(g, RR + 8, EY(0) + 13, 'rung 0', 'lb-xs', 'start');
    const rl1 = txt(g, RR + 8, EY(XK), 'rung 1', 'lb-xs', 'start');
    const ball = circ(g, 'f-heat', BX, Y0 - 9, 7.5);
    // the stack of heat kicks, each kT tall
    const kicks = [];
    for (let i = 0; i < 5; i++) { const h = i < 4 ? PX : PX * (XK - 4); kicks.push(rectEl(g, 'f-heat-soft s-heat', KX, EY(i) - h, KW, h, { 'stroke-width': 1 })); }
    const kOne = txt(g, KX + KW / 2, EY(0.5), 'kT', 'lb-xs tc-heat');
    const kLab1 = txt(g, KX + KW + 8, EY(0.5), 'a typical heat kick, kT', 'lb-xs tc-heat', 'start');
    const kLab2 = txt(g, KX + KW + 8, EY(XK) + 6, '4.8 kT', 'lb-xs tc-heat', 'start');
    // the average line and the comparison bars
    const aLine = lineEl(g, 's-gold', 2.2, { x1: AX, y1: EY(0.0399), x2: 300, y2: EY(0.0399), 'stroke-dasharray': '7 4' });
    const aLab = txt(g, 306, EY(0.0399) - 10, '⟨E⟩ = 0.04 kT', 'lb-xs tc-gold', 'start');
    const cmp = mk('g', {}, g);
    rectEl(cmp, 'f-green-soft s-green', 360, 171, 250, 14, { 'stroke-width': 1 });
    rectEl(cmp, 'f-gold s-gold', 360, 199, 10, 14, { 'stroke-width': 1 });
    txt(cmp, 352, 178, 'kT', 'lb-xs tc-green', 'end'); txt(cmp, 352, 206, '⟨E⟩', 'lb-xs tc-gold', 'end');
    txt(cmp, 485, 161, '4.14 × 10⁻²¹ J', 'lb-m'); txt(cmp, 378, 206, '1.65 × 10⁻²² J, 4% of kT', 'lb-m', 'start');
    // the sums for each line of working, on the right
    const MX = 495, panes = [];
    const pane = lines => { const p = mk('g', {}, g); lines.forEach(([y, parts, cls]) => L10sup(p, MX, y, parts, cls)); panes.push(p); return p; };
    pane([]);
    pane([[86, [['s = h × f', '']], 'lb-mth'], [112, [['= 6.626 × 10⁻³⁴ × 3.0 × 10¹³', '']], 'lb-m'], [138, [['= 1.99 × 10⁻²⁰ J', '']], 'lb-s']]);
    pane([[86, [['kT = k × T', '']], 'lb-mth'], [112, [['= 1.381 × 10⁻²³ × 300', '']], 'lb-m'], [138, [['= 4.14 × 10⁻²¹ J', '']], 'lb-s']]);
    pane([[86, [['s ÷ kT', '']], 'lb-mth'], [112, [['= 1.99 × 10⁻²⁰ ÷ (4.14 × 10⁻²¹)', '']], 'lb-m'], [138, [['= 4.80', '']], 'lb-s']]);
    pane([[86, [['e', ''], ['4.80', 'sup'], [' = 121.5', '']], 'lb-mth'], [116, [['e', ''], ['s/kT', 'sup'], [' − 1 = 120.5', '']], 'lb-s']]);
    pane([[86, [['⟨E⟩ = s ÷ (e', ''], ['s/kT', 'sup'], [' − 1)', '']], 'lb-mth'], [112, [['= 1.99 × 10⁻²⁰ ÷ 120.5', '']], 'lb-m'], [138, [['= 1.65 × 10⁻²² J', '']], 'lb-s']]);
    pane([[86, [['⟨E⟩ ÷ kT', '']], 'lb-mth'], [112, [['= 1.65 × 10⁻²² ÷ (4.14 × 10⁻²¹)', '']], 'lb-m'], [138, [['= 0.040', '']], 'lb-s']]);
    const R1 = ['A 30 THz infrared wave in a box at 300 K.', 's = hf = 1.99 × 10⁻²⁰ J.', 'kT = 4.14 × 10⁻²¹ J.', 's ÷ kT = 4.80.', 'e to the power 4.80 = 121.5, so the bottom of (11) is 120.5.', '⟨E⟩ = 1.99 × 10⁻²⁰ ÷ 120.5 = 1.65 × 10⁻²² J.', '⟨E⟩ ÷ kT = 0.040.'];
    const R2 = ['How big are its rungs compared with a typical heat kick of about kT? Follow the working below.', 'That is the height of the first rung.', 'That is the size of a typical heat kick, the orange block.', 'The first rung is 4.8 kT up, a very hard climb for kicks of about kT.', 'A big number on the bottom makes the average small.', 'The gold line sits just above the bottom rung.', 'This wave gets only 4% of kT.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k;
        op(rl1, k >= 1 ? 1 : 0.5);
        const shown = k <= 1 ? 0 : k === 2 ? 1 : k === 3 ? 1 + 4 * S.e(1.8) : 5;
        const dim = k >= 5 ? 0.22 : 1;
        kicks.forEach((b, i) => op(b, clamp(shown - i, 0, 1) * dim));
        op(kOne, k >= 2 ? dim : 0); op(kLab1, k === 2 ? S.e(0.6) : 0); op(kLab2, k >= 3 ? (k === 3 ? clamp(S.t - 1.6, 0, 1) : dim) : 0);
        op(aLine, k >= 5 ? (k === 5 ? S.e(1) : 1) : 0); op(aLab, k >= 5 ? (k === 5 ? S.e(1) : 1) : 0);
        show(cmp, k === 6); op(cmp, k === 6 ? S.e(0.8) : 0);
        panes.forEach((p, i) => { show(p, i === k); op(p, i === k ? S.e(0.6) : 0); });
        // the ball sits on the bottom rung, with a rare small hop
        const hopUp = (Math.sin(t * 0.9) > 0.995) ? 1 : 0;
        pos(ball, BX, EY(hopUp ? XK : 0) - 9);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L10-e3: how often the 30 THz wave holds nothing */
  addAnim('fig-L10-e3', () => {
    const g = $('L10e3-g'), r1 = $('L10e3-r1'), r2 = $('L10e3-r2');
    const S = stager('L10e3', 5, [4.4, 4.8, 4.8, 6.4, 6], 'L10-ex3-w');
    const XK = 4.80, AX = 70, Y0 = 236, PX = 36, EY = e => Y0 - PX * e, RL = 92, RR = 140, BX = 116;
    L10axis(g, AX, EY, 5, 'energy', 40);
    L10rails(g, RL, RR, Y0 + 6, EY(5) - 4);
    lineEl(g, 's-ink2', 3, { x1: RL, y1: EY(0), x2: RR, y2: EY(0) });
    lineEl(g, 's-ink2', 2.4, { x1: RL, y1: EY(XK), x2: RR, y2: EY(XK) });
    txt(g, RR + 8, EY(0), 'rung 0', 'lb-xs', 'start'); txt(g, RR + 8, EY(XK), 'rung 1', 'lb-xs', 'start');
    const ball = circ(g, 'f-heat', BX, Y0 - 9, 7.5);
    // 1000 moments
    const GX = 300, GY = 32, P = 8.5, CS = 7, COLS = 40, ROWS = 25;
    const grid = mk('g', {}, g);
    const title = txt(grid, GX + (COLS * P - (P - CS)) / 2, 18, '1,000 moments, one square each', 'lb-xs');
    const Rr = mul(12), lit = new Set();
    while (lit.size < 8) lit.add(Math.floor(Rr() * 1000));
    const cells = [];
    for (let i = 0; i < 1000; i++) cells.push(rectEl(grid, lit.has(i) ? 'f-heat' : 'f-dot', GX + (i % COLS) * P, GY + Math.floor(i / COLS) * P, CS, CS, { rx: 1 }));
    const rings = mk('g', {}, grid);
    lit.forEach(i => circ(rings, 's-heat', GX + (i % COLS) * P + CS / 2, GY + Math.floor(i / COLS) * P + CS / 2, 7, { fill: 'none', 'stroke-width': 2 }));
    const leg = mk('g', {}, grid);
    rectEl(leg, 'f-dot', GX, 252, 10, 10, { rx: 1 }); txt(leg, GX + 16, 257, 'on rung 0, 992 moments', 'lb-xs', 'start');
    rectEl(leg, 'f-heat', GX + 190, 252, 10, 10, { rx: 1 }); txt(leg, GX + 206, 257, 'on rung 1, 8 moments', 'lb-xs tc-heat', 'start');
    const MX = 470, panes = [mk('g', {}, g)];
    const pane = lines => { const p = mk('g', {}, g); lines.forEach(([y, parts, cls]) => L10sup(p, MX, y, parts, cls)); panes.push(p); };
    pane([[110, [['P₀ = (1 − r) × r', ''], ['0', 'sup'], [' = 1 − r', '']], 'lb-mth'], [140, [['because r', ''], ['0', 'sup'], [' = 1', '']], 'lb-xs']]);
    pane([[110, [['r = e', ''], ['−4.80', 'sup'], [' = 0.00823', '']], 'lb-mth'], [140, [['a climb of 4.8 kT is rare', '']], 'lb-xs']]);
    const R1 = ['The same 30 THz wave at 300 K, so s ÷ kT = 4.80.', 'From (6) with n = 0, P₀ = (1 − r) × r⁰ = 1 − r.', 'r = e to the power −4.80 = 0.00823.', 'P₀ = 1 − 0.00823 = 0.9918, so 99.2%.', 'P₁ = 0.9918 × 0.00823 = 0.0082, under 1%.'];
    const R2 = ['How often does it sit on the bottom rung, holding no energy?', 'Any number to the power 0 is 1 (Toolkit A2).', 'A climb of 4.80 kT is very hard for heat kicks to make.', 'Out of 1,000 moments, about 992 find the wave on rung 0. Watch the squares fill.', 'The 8 orange squares are the moments on rung 1. Rung 2 almost never happens.'];
    let up = 0;
    return {
      step(dt) { const k0 = S.k, t0 = S.t; S.step(dt); up = Math.max(0, up - dt); if (S.k === 3 && k0 === 3) { const a = Math.floor(t0 / 0.004), b = Math.floor(S.t / 0.004); for (let i = a + 1; i <= b && i < 1000; i++) if (lit.has(i)) up = 0.3; } },
      draw() {
        const k = S.k;
        show(grid, k >= 3);
        const nFill = k === 3 ? Math.min(1000, Math.floor(S.t / 0.004)) : k > 3 ? 1000 : 0;
        cells.forEach((c, i) => setAttr(c, 'opacity', i < nFill ? 1 : 0.12));
        show(rings, k === 4); op(rings, k === 4 ? S.e(0.6) : 0);
        op(leg, k === 4 ? 1 : k === 3 ? (S.t > 4 ? 1 : 0) : 0);
        op(title, 1);
        panes.forEach((p, i) => { show(p, i === k); op(p, i === k ? S.e(0.6) : 0); });
        pos(ball, BX, EY(up > 0 ? XK : 0) - 9);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L10-m": {"steps": [[0, 0], [2, 99], [100, 230, 2], [230, 408, 2], [408, 588, 2]]},
    "fig-L10-s6": {"steps": [[87, 87], [88, 118], [176, 219], [273, 302]]},
    "fig-L10-s7": {"steps": [[87, 87], [88, 135], [188, 205], [281, 318]]},
    "fig-L10-s14": {"steps": [[2, 2], [8, 37], [85, 124], [164, 205], [244, 289]], "acts": [{"turn": "L10s14-x", "at": 0, "to": 2, "goal": 0.1}, {"turn": "L10s14-x", "at": 3, "to": 42, "goal": 0.5}, {"turn": "L10s14-x", "at": 81, "to": 128, "goal": 1.5}, {"turn": "L10s14-x", "at": 161, "to": 208, "goal": 3.0}, {"turn": "L10s14-x", "at": 241, "to": 292, "goal": 5.0}]},
    "fig-L10-e1": {"steps": [[83, 83], [84, 177], [180, 283], [284, 387], [388, 498]]},
    "fig-L10-e2": {"steps": [[87, 87], [88, 177], [184, 197], [276, 329], [381, 457], [485, 506], [589, 606]]},
    "fig-L10-e3": {"steps": [[87, 87], [88, 101], [184, 197], [280, 363], [409, 422]]}
  });
})();
