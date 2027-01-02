// The drawings of lesson 13, "Why the energy steps must be hf". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, KB, X3, arrowEl, axes, circ, clear, fmt, line, lineEl, mk, mul, op, pathEl, pathOf, pctS, planckF, pos, rectEl, setAttr, setText, share, show, sig, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L13h = 6.626e-34, L13k = 1.381e-23, L13c = 3.00e8;
  const L13a = y => { const v = share(y); return v >= 0.095 ? v.toFixed(2) : String(sig(v, 2)); };   // average in kT, as text

  /* fig-L13-m: two ladders, small steps and tall steps */
  addAnim('fig-L13-m', () => {
    const g = $('L13m-g'), sl = $('L13m-s'), out = $('L13m-so'), r1 = $('L13m-r1'), r2 = $('L13m-r2');
    const AX = 70, FL = 252, KT = 30, EMAX = 6.5, sL = 0.2;
    const Ey = e => FL - e * KT;
    lineEl(g, 's-ink3', 1, { x1: AX, y1: FL, x2: AX, y2: Ey(EMAX) });
    for (let e = 0; e <= 6; e++) { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Ey(e), x2: AX, y2: Ey(e) }); txt(g, AX - 8, Ey(e), e === 0 ? '0' : e + ' kT', 'lb-m', 'end'); }
    txt(g, AX, 50, 'energy', 'lb-xs', 'start');
    lineEl(g, 's-ink3', 1, { x1: AX + 20, y1: Ey(1), x2: 610, y2: Ey(1), 'stroke-dasharray': '4 5' });
    lineEl(g, 's-ink2', 2, { x1: AX + 20, y1: FL, x2: 610, y2: FL });
    txt(g, 610, FL + 14, 'floor, energy 0', 'lb-xs', 'end');
    const mkLadder = (x0, x1) => {
      const gr = mk('g', {}, g);
      lineEl(gr, 's-ink2', 2, { x1: x0, y1: FL, x2: x0, y2: Ey(EMAX) }); lineEl(gr, 's-ink2', 2, { x1: x1, y1: FL, x2: x1, y2: Ey(EMAX) });
      const rg = mk('g', {}, gr);
      const avg = lineEl(gr, 's-gold', 2.6, { x1: x0 - 8, x2: x1 + 8 });
      return { x0, x1, rg, avg, n: 0, y: FL - 7, flash: 0 };
    };
    const A = mkLadder(150, 230), B = mkLadder(400, 480);
    const drawRungs = (L, s) => { clear(L.rg); for (let e = s; e <= EMAX + 1e-9; e += s) lineEl(L.rg, 's-ink3', s < 0.5 ? 1 : 2.2, { x1: L.x0, y1: Ey(e), x2: L.x1, y2: Ey(e) }); };
    drawRungs(A, sL);
    const ballA = circ(g, 'f-ice', 190, FL - 7, 7), ballB = circ(g, 'f-heat', 440, FL - 7, 7);
    const fA = pathEl(g, 's-ice', 1.6), fB = pathEl(g, 's-heat', 1.6);
    const tA = txt(g, 190, 24, 'low-frequency wave, step 0.2 kT', 'lb-s'), tB = txt(g, 440, 24, '', 'lb-s');
    const lA = txt(g, 240, 0, '', 'lb-xs tc-gold', 'start'), lB = txt(g, 490, 0, '', 'lb-xs tc-gold', 'start');
    const R = mul(13);
    let acc = 0, lastS = -1, demo = !reduceMotion, dd = 0, di = 0;
    const demoList = [3, 1, 0.5, 2, 4, 6];
    sl.addEventListener('input', () => { demo = false; });
    const hop = (L, s) => {
      if (R() < 0.5) { if (L.n > 0) L.n--; }
      else if ((L.n + 1) * s <= EMAX && R() < Math.exp(-s)) L.n++;
      else L.flash = 1;
    };
    return {
      step(dt) {
        if (demo) { dd += dt; if (dd > 6) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } }
        const s = Number(sl.value);
        acc += dt;
        while (acc > 0.14) { acc -= 0.14; for (let i = 0; i < 3; i++) hop(A, sL); hop(B, s); }
        [A, B].forEach(L => { const s2 = L === A ? sL : s; const ty = FL - 7 - L.n * s2 * KT; L.y += (ty - L.y) * Math.min(1, dt * 14); L.flash = Math.max(0, L.flash - dt * 4); });
      },
      draw() {
        const s = Number(sl.value);
        if (s !== lastS) { lastS = s; drawRungs(B, s); if (B.n * s > EMAX) B.n = Math.floor(EMAX / s); }
        setText(out, s.toFixed(1) + ' kT'); setText(tB, 'high-frequency wave, step ' + s.toFixed(1) + ' kT');
        pos(ballA, 190, A.y); pos(ballB, 440, B.y);
        fA.setAttribute('d', `M${183} ${(A.y - 12).toFixed(1)} Q190 ${(A.y - 20).toFixed(1)} 197 ${(A.y - 12).toFixed(1)}`); op(fA, A.flash * 0.8);
        fB.setAttribute('d', `M${433} ${(B.y - 12).toFixed(1)} Q440 ${(B.y - 20).toFixed(1)} 447 ${(B.y - 12).toFixed(1)}`); op(fB, B.flash * 0.8);
        const eA = share(sL), eB = share(s);
        line(A.avg, A.x0 - 8, Ey(eA), A.x1 + 8, Ey(eA)); line(B.avg, B.x0 - 8, Ey(eB), B.x1 + 8, Ey(eB));
        const ly = e => Ey(e) + (Math.abs(e - 1) < 0.35 ? 12 : -8);
        lA.setAttribute('y', ly(eA).toFixed(1)); lB.setAttribute('y', ly(eB).toFixed(1));
        setText(lA, 'average ' + L13a(sL) + ' kT'); setText(lB, 'average ' + L13a(s) + ' kT');
        setText(r1, 'Left wave, step 0.2 kT, holds ' + L13a(sL) + ' kT on average. Right wave, step ' + s.toFixed(1) + ' kT, holds ' + (s >= 2 ? 'only ' : '') + L13a(s) + ' kT.');
        setText(r2, 'The right wave sits on the floor ' + pctS(1 - Math.exp(-s)) + ' of the time.' + (s >= 2 ? ' Tall steps freeze a wave out.' : s <= 0.5 ? ' Small steps let it hold nearly kT.' : ''));
      }
    };
  });

  /* fig-L13-s1: stretch the 1,000 K curve onto the 2,000 K curve */
  addAnim('fig-L13-s1', () => {
    const g = $('L13s1-g'), r1 = $('L13s1-r1'), r2 = $('L13s1-r2');
    const S = stager('L13s1', 4, [4.4, 5, 5, 5.6]);
    const X0 = 70, X1 = 620, Y0 = 222, Y1 = 44, FM = 250e12;
    const FX = f => X0 + f / FM * (X1 - X0);
    const top = 1.15 * planckF(X3 * KB * 2000 / H, 2000), Y = u => Y0 - u / top * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: v => FX(v * 1e12), Y: v => v, xt: [0, 50, 100, 150, 200, 250].map(v => [v, String(v)]), xl: 'frequency in THz', xly: Y0 + 30 });
    txt(g, X0, 28, 'energy per slice', 'lb-xs', 'start');
    const curve = (T, sx, sy) => { const pts = []; for (let i = 0; i <= 200; i++) { const f = Math.max(1e9, FM * i / 200); pts.push([FX(f), Y(sy * planckF(f / sx, T))]); } return pathOf(pts); };
    pathEl(g, 's-ice', 2.6).setAttribute('d', curve(1000, 1, 1));
    const c2 = pathEl(g, 's-heat', 2.6, { 'stroke-dasharray': '7 5' }); c2.setAttribute('d', curve(2000, 1, 1));
    const mv = pathEl(g, 's-violet', 3.4);
    const fp1 = X3 * KB * 1000 / H, fp2 = 2 * fp1;
    txt(g, FX(fp1) - 24, Y(planckF(fp1, 1000)) - 12, '1,000 K', 'lb-xs tc-ice', 'end');
    txt(g, FX(fp2 * 1.5) + 8, Y(planckF(fp2 * 1.5, 2000)) - 10, '2,000 K', 'lb-xs tc-heat', 'start');
    const mvL = txt(g, 0, 0, 'stretched copy', 'lb-xs tc-violet', 'start');
    const same = txt(g, 480, 64, 'same shape, stretched', 'lb-s tc-violet', 'start');
    const R1 = ['The measured glow at 1,000 K and at 2,000 K.', 'Stretch the 1,000 K curve sideways by 2.', 'Now stretch it upward by 2³ = 8.', 'Same shape, stretched. That is the stretching rule, u(f, T) = T³ × F(f/T).'];
    const R2 = ['The hotter curve is taller and sits further right.', 'Every frequency doubles, so the peak moves from 59 THz to 118 THz.', 'It lands exactly on the 2,000 K curve.', 'Doubling T doubles every frequency and multiplies every height by 8.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const sx = k === 0 ? 1 : k === 1 ? 1 + S.e(2.2) : 2, sy = k <= 1 ? 1 : k === 2 ? 1 + 7 * S.e(2.2) : 8;
        mv.setAttribute('d', curve(1000, sx, sy)); op(mv, k === 0 ? 0 : 1);
        const fpk = fp1 * sx, ypk = Y(sy * planckF(fp1, 1000));
        mvL.setAttribute('x', (FX(fpk) + 12).toFixed(1)); mvL.setAttribute('y', (ypk - 10).toFixed(1));
        op(mvL, k === 1 || k === 2 ? 1 : 0); op(same, k === 3 ? S.e(0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-s7: the ladder average falls as the step grows */
  addAnim('fig-L13-s7', () => {
    const g = $('L13s7-g'), sl = $('L13s7-s'), out = $('L13s7-so'), r1 = $('L13s7-r1'), r2 = $('L13s7-r2');
    const X0 = 80, X1 = 440, Y0 = 214, Y1 = 50, SM = 6;
    const X = s => X0 + s / SM * (X1 - X0), Y = v => Y0 - v * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 6, X, Y, xt: [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'step, in units of kT', xly: Y0 + 30 });
    txt(g, X0, 28, 'average energy, in units of kT', 'lb-xs', 'start');
    const pts = []; for (let i = 0; i <= 200; i++) { const s = Math.max(1e-6, SM * i / 200); pts.push([X(s), Y(share(s))]); }
    pathEl(g, 's-violet', 3).setAttribute('d', pathOf(pts));
    const gx = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' }), gy = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' });
    const dot = circ(g, 'f-violet', 0, 0, 6);
    // the small ladder
    const LX0 = 530, LX1 = 600, FL = 214, KT = 28;
    lineEl(g, 's-ink2', 2, { x1: LX0, y1: FL, x2: LX0, y2: FL - 6 * KT }); lineEl(g, 's-ink2', 2, { x1: LX1, y1: FL, x2: LX1, y2: FL - 6 * KT });
    lineEl(g, 's-ink2', 2, { x1: LX0 - 14, y1: FL, x2: LX1 + 14, y2: FL });
    const rg = mk('g', {}, g);
    lineEl(g, 's-ink3', 1, { x1: LX0 - 14, y1: FL - KT, x2: LX1 + 14, y2: FL - KT, 'stroke-dasharray': '4 4' });
    txt(g, LX0 - 18, FL - KT, 'kT', 'lb-xs', 'end');
    const av = lineEl(g, 's-violet', 3, { x1: LX0 - 8, x2: LX1 + 8 });
    const avL = txt(g, LX1 + 12, 0, 'average', 'lb-xs tc-violet', 'start');
    txt(g, (LX0 + LX1) / 2, 28, 'the ladder', 'lb-xs');
    let t = 0, demo = !reduceMotion, lastS = -1;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { const u = (t % 18) / 18, w = u < 0.5 ? 2 * u : 2 - 2 * u; sl.value = (0.1 + 5.9 * sm(w)).toFixed(1); } },
      draw() {
        const s = Number(sl.value), v = share(s);
        setText(out, s.toFixed(1) + ' kT');
        pos(dot, X(s), Y(v)); line(gx, X(s), Y0, X(s), Y(v)); line(gy, X0, Y(v), X(s), Y(v));
        if (s !== lastS) { lastS = s; clear(rg); for (let e = s; e <= 6 + 1e-9; e += s) lineEl(rg, 's-ink3', s < 0.4 ? 1 : 2, { x1: LX0, y1: FL - e * KT, x2: LX1, y2: FL - e * KT }); }
        line(av, LX0 - 8, FL - v * KT, LX1 + 8, FL - v * KT); avL.setAttribute('y', (FL - v * KT - 2).toFixed(1));
        setText(r1, 'A step of ' + s.toFixed(1) + ' kT gives an average of ' + L13a(s) + ' kT.');
        setText(r2, 'Taller steps always give a smaller average, so one average goes with exactly one step.');
      }
    };
  });

  /* fig-L13-s8: doubling f and T forces the step to double */
  addAnim('fig-L13-s8', () => {
    const g = $('L13s8-g'), r1 = $('L13s8-r1'), r2 = $('L13s8-r2');
    const S = stager('L13s8', 5, [5, 5.4, 6, 6, 5.6]);
    const AX = 60, FL = 246, KT = 36, EM = 5;
    const Ey = e => FL - e * KT;
    lineEl(g, 's-ink3', 1, { x1: AX, y1: FL, x2: AX, y2: Ey(EM) });
    for (let e = 0; e <= EM; e++) { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Ey(e), x2: AX, y2: Ey(e) }); txt(g, AX - 8, Ey(e), e === 0 ? '0' : e + ' kT', 'lb-m', 'end'); }
    txt(g, AX, 50, 'energy, in the left box’s kT', 'lb-xs', 'start');
    lineEl(g, 's-ink2', 2, { x1: AX + 20, y1: FL, x2: 640, y2: FL });
    const ladder = (x0, x1) => { lineEl(g, 's-ink2', 2, { x1: x0, y1: FL, x2: x0, y2: Ey(EM) }); lineEl(g, 's-ink2', 2, { x1: x1, y1: FL, x2: x1, y2: Ey(EM) }); return mk('g', {}, g); };
    const LA = ladder(150, 230), LB = ladder(430, 510);
    for (let e = 1.2; e <= EM + 1e-9; e += 1.2) lineEl(LA, 's-ink2', 2.4, { x1: 150, y1: Ey(e), x2: 230, y2: Ey(e) });
    txt(g, 190, 24, 'wave f, box at T', 'lb-s'); txt(g, 470, 24, 'wave 2f, box at 2T', 'lb-s');
    const eA = share(1.2);
    lineEl(g, 's-violet', 3, { x1: 140, y1: Ey(eA), x2: 240, y2: Ey(eA) });
    txt(g, 246, Ey(eA) - 9, 'average 0.517 kT', 'lb-xs tc-violet', 'start');
    txt(g, 140, Ey(1.2) - 10, 'step 1.2 kT', 'lb-xs', 'end');
    // the hotter box's kT, the target and the trial ladders
    const hk = mk('g', {}, g); lineEl(hk, 's-ink3', 1, { x1: 420, y1: Ey(2), x2: 530, y2: Ey(2), 'stroke-dasharray': '4 4' }); txt(hk, 536, Ey(2), 'hotter box’s kT', 'lb-xs', 'start');
    const tg = mk('g', {}, g); lineEl(tg, 's-gold', 2.4, { x1: 420, y1: Ey(2 * eA), x2: 530, y2: Ey(2 * eA), 'stroke-dasharray': '6 4' }); txt(tg, 536, Ey(2 * eA), 'needed, 1.03 kT', 'lb-xs tc-gold', 'start');
    const q = txt(g, 470, Ey(2.5), '?', 'lb-xl');
    const avB = lineEl(g, 's-violet', 3, { x1: 420, x2: 520 });
    const avBL = txt(g, 424, 0, '', 'lb-xs tc-violet', 'end');
    const fin = txt(g, 470, 268, 's(2f) = 2 × s(f)', 'lb-s tc-green');
    const R1 = ['A wave of frequency f in a box at temperature T.', 'Now a wave of frequency 2f in a box at 2T.', 'Try the same step, 1.2 kT, on the right.', 'Try a step twice as tall, 2.4 kT.', 'Only the doubled step works, because the ladder average falls as the step grows.'];
    const R2 = ['Say its step is 1.2 kT. Then it holds 0.517 kT on average (Lesson 10).', 'The rule (4) says it must hold exactly twice as much, 2 × 0.517 = 1.03 kT.', 'In a box twice as hot, that step is only 0.6 of a kick, so the average is 1.46 kT. Too much.', 'That is 1.2 of the hotter box’s kick, just like the left, so the average is 2 × 0.517 = 1.03 kT. Exactly twice ✔', 'So s(2f) = 2 × s(f). Measured in each box’s own kT, the two ladders look the same.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(hk, k >= 1 ? 1 : 0); op(tg, k >= 1 ? (k === 1 ? S.e(0.8) : 1) : 0); op(q, k === 0 || k === 1 ? 1 : 0);
        clear(LB);
        const step = k === 2 ? 1.2 : k >= 3 ? 2.4 : 0;
        if (step) for (let e = step; e <= EM + 1e-9; e += step) lineEl(LB, 's-ink2', 2.4, { x1: 430, y1: Ey(e), x2: 510, y2: Ey(e), opacity: Math.min(1, S.t * 2 + (k > 3 ? 1 : 0)) });
        const avg = step ? 2 * share(step / 2) : 0;
        show(avB, !!step); show(avBL, !!step);
        if (step) { line(avB, 420, Ey(avg), 520, Ey(avg)); avBL.setAttribute('y', (Ey(avg) - 9).toFixed(1)); setText(avBL, 'average ' + avg.toFixed(2) + ' kT, ' + (k === 2 ? 'too much' : 'just right')); setAttr(avBL, 'class', k === 2 ? 'lb-xs tc-heat' : 'lb-xs tc-green'); }
        op(fin, k === 4 ? S.e(0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-e1: red light at 300 K, a rung 69 kT high */
  addAnim('fig-L13-e1', () => {
    const g = $('L13e1-g'), r1 = $('L13e1-r1'), r2 = $('L13e1-r2');
    const S = stager('L13e1', 5, [4, 4.6, 5, 4.6, 5.6], 'L13-ex1-w');
    const AX = 110, FL = 236, PK = 2.8, RUNG = 68.8;
    const Ey = e => FL - e * PK;
    lineEl(g, 's-ink3', 1, { x1: AX, y1: FL, x2: AX, y2: 34 });
    [0, 20, 40, 60].forEach(e => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Ey(e), x2: AX, y2: Ey(e) }); txt(g, AX - 8, Ey(e), e === 0 ? '0' : e + ' kT', 'lb-m', 'end'); });
    txt(g, AX, 22, 'energy, in kT', 'lb-xs', 'start');
    lineEl(g, 's-ink2', 2, { x1: AX + 10, y1: FL, x2: 380, y2: FL });
    lineEl(g, 's-ink2', 2, { x1: 200, y1: FL, x2: 200, y2: 34 }); lineEl(g, 's-ink2', 2, { x1: 280, y1: FL, x2: 280, y2: 34 });
    const rung = lineEl(g, 's-heat', 3.4, { x1: 200, y1: Ey(RUNG), x2: 280, y2: Ey(RUNG) });
    const rungL = txt(g, 290, Ey(RUNG), 'first rung, hf = 2.85 × 10⁻¹⁹ J', 'lb-xs tc-heat', 'start');
    const ktL = mk('g', {}, g); lineEl(ktL, 's-ice', 2.4, { x1: 196, y1: Ey(1), x2: 284, y2: Ey(1) }); txt(ktL, 290, Ey(1) - 10, 'one kick, kT', 'lb-xs tc-ice', 'start');
    const dim = mk('g', {}, g); const da = arrowEl(dim, 'ink', 1.6, 8); da.set(180, FL - 4, 180, Ey(RUNG) + 2); const db = arrowEl(dim, 'ink', 1.6, 8); db.set(180, Ey(RUNG) + 40, 180, FL - 2);
    txt(dim, 172, (FL + Ey(RUNG)) / 2, '68.8 kT', 'lb-s', 'end');
    const ball = circ(g, 'f-ice', 240, FL - 6, 6);
    // zoom on the floor
    const zm = mk('g', {}, g);
    rectEl(zm, 'f-surface s-ink3', 420, 108, 220, 136, { 'stroke-width': 1, rx: 6 });
    txt(zm, 530, 122, 'zoom on the floor, 20 times bigger', 'lb-xs');
    const ZF = 228, ZK = 56;
    lineEl(zm, 's-ink2', 2, { x1: 436, y1: ZF, x2: 624, y2: ZF });
    lineEl(zm, 's-ice', 1.4, { x1: 436, y1: ZF - ZK, x2: 624, y2: ZF - ZK, 'stroke-dasharray': '4 4' });
    txt(zm, 440, ZF - ZK - 9, 'kT', 'lb-xs tc-ice', 'start');
    const zb = circ(zm, 'f-ice', 530, ZF - 7, 7);
    const up = mk('g', {}, g); const ua = arrowEl(up, 'heat', 1.8, 9); ua.set(600, 104, 600, 64); txt(up, 592, 76, 'first rung 69 kT up', 'lb-xs tc-heat', 'end');
    const R = mul(5); let hop = 0, hv = 0, hy = 0;
    const R1 = ['Red light, 430 THz, in a box at 300 K.', 'Step hf = 6.626 × 10⁻³⁴ × 4.30 × 10¹⁴ = 2.85 × 10⁻¹⁹ J.', 'A heat kick is kT = 1.381 × 10⁻²³ × 300 = 4.14 × 10⁻²¹ J.', 'hf ÷ kT = 2.85 × 10⁻¹⁹ ÷ (4.14 × 10⁻²¹) = 68.8, about 69.', 'The first rung is e^(−68.8) = 1.3 × 10⁻³⁰ times as likely as the floor.'];
    const R2 = ['How tall is its first rung compared with a heat kick?', 'That is the height of the first rung of its ladder.', 'On this scale a kick is a tiny step above the floor. The zoom shows the ball’s kicks.', 'The first rung is about 69 kicks high.', 'So the wave almost never leaves the floor. It is frozen out.'];
    return {
      step(dt) {
        S.step(dt);
        // a ball on the zoomed floor, kicked up by random amounts of order kT
        hop -= dt; if (hop <= 0 && hy <= 0.01) { hv = Math.sqrt(2 * 900 * ZK * -Math.log(1 - 0.95 * R())); hop = 0.35 + 0.4 * R(); }
        hy += hv * dt; hv -= 900 * dt; if (hy < 0) { hy = 0; hv = 0; }
      },
      draw() {
        const k = S.k;
        op(rung, k >= 1 ? 1 : 0.25); op(rungL, k >= 1 ? 1 : 0); op(ktL, k >= 2 ? 1 : 0); op(zm, k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0); show(zm, k >= 2);
        op(dim, k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0); op(up, k >= 4 ? S.e(0.8) : 0);
        pos(zb, 530, ZF - 7 - Math.min(hy, 100)); pos(ball, 240, FL - 6 - Math.min(hy, 100) / 20);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-e2: an FM radio wave, rungs too fine to see */
  addAnim('fig-L13-e2', () => {
    const g = $('L13e2-g'), r1 = $('L13e2-r1'), r2 = $('L13e2-r2');
    const S = stager('L13e2', 5, [4, 4.6, 4.6, 6.4, 5.4], 'L13-ex2-w');
    const FL = 236, KT = 150, STEP = L13h * 1e8 / (L13k * 300);   // step in kT
    lineEl(g, 's-ink2', 2, { x1: 90, y1: FL, x2: 230, y2: FL });
    rectEl(g, 'f-ice-soft', 120, FL - 1.2 * KT, 80, 1.2 * KT);
    lineEl(g, 's-ink2', 2, { x1: 120, y1: FL, x2: 120, y2: FL - 1.2 * KT }); lineEl(g, 's-ink2', 2, { x1: 200, y1: FL, x2: 200, y2: FL - 1.2 * KT });
    lineEl(g, 's-ink3', 1.2, { x1: 104, y1: FL - KT, x2: 216, y2: FL - KT, 'stroke-dasharray': '4 4' });
    txt(g, 100, FL - KT, '1 kT', 'lb-xs', 'end');
    txt(g, 160, 40, 'at the scale of kT', 'lb-xs');
    const ball = circ(g, 'f-ice', 160, FL - 6, 6);
    const win = rectEl(g, 's-ink', 112, 0, 96, 0, { fill: 'none', 'stroke-width': 1.2 });
    const lead1 = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 3' }), lead2 = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 3' });
    // zoom panel
    const PX0 = 380, PX1 = 620, PY0 = 236, PY1 = 64;
    rectEl(g, 'f-surface s-ink3', PX0, PY1, PX1 - PX0, PY0 - PY1, { 'stroke-width': 1, rx: 4 });
    const pg = mk('g', {}, g);
    const zl = txt(g, (PX0 + PX1) / 2, 46, '', 'lb-s');
    const stepL = txt(g, (PX0 + PX1) / 2, 254, '', 'lb-xs');
    const R1 = ['An FM radio wave, 100 MHz, in a box at 300 K.', 'Step hf = 6.626 × 10⁻³⁴ × 1.00 × 10⁸ = 6.63 × 10⁻²⁶ J.', 'hf ÷ kT = 6.63 × 10⁻²⁶ ÷ (4.14 × 10⁻²¹) = 1.60 × 10⁻⁵.', 'About 62,500 rungs fit in one kT.', 'With steps this tiny, the ladder average (5) gives ⟨E⟩ = 0.999992 kT.'];
    const R2 = ['At the scale of one kT, its ladder looks like a smooth ramp.', 'That is a tiny fraction of one heat kick.', 'Each rung is only 0.000016 of one kT.', 'Zoom in 10,000 times and the separate rungs finally show.', 'That is kT for all practical purposes, just as classical physics says.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k;
        const Z = k < 3 ? 1 : k === 3 ? Math.pow(10, 4 * S.e(4.5)) : 1e4;
        const sp = STEP * KT * Z;                 // rung spacing in px inside the zoom panel
        clear(pg);
        if (sp < 2) rectEl(pg, 'f-ice-soft', PX0 + 20, PY1 + 10, PX1 - PX0 - 40, PY0 - PY1 - 20);
        else for (let y = PY0 - 10; y >= PY1 + 10; y -= sp) lineEl(pg, 's-ink2', sp > 8 ? 2.4 : 1, { x1: PX0 + 20, y1: y, x2: PX1 - 20, y2: y });
        setText(zl, 'zoom ×' + fmt(Z));
        setText(stepL, sp >= 2 ? 'each gap is one rung, 6.63 × 10⁻²⁶ J' : 'rungs too close to see');
        const wh = Math.max(1.5, (PY0 - PY1) / Z), wy = FL - 0.5 * KT - wh / 2;
        win.setAttribute('y', wy.toFixed(1)); win.setAttribute('height', wh.toFixed(1));
        line(lead1, 208, wy, PX0, PY1); line(lead2, 208, wy + wh, PX0, PY0);
        pos(ball, 160, FL - 6 - KT * 0.5 * (1 + Math.sin(t * 1.3)) * 0.9);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-e3: the frequency whose step is kT */
  addAnim('fig-L13-e3', () => {
    const g = $('L13e3-g'), r1 = $('L13e3-r1'), r2 = $('L13e3-r2');
    const S = stager('L13e3', 6, [4, 4.4, 4.4, 4.6, 4.6, 5.8], 'L13-ex3-w');
    const X0 = 70, X1 = 620, FL = 228, KT = 60, FM = 20;
    const FX = f => X0 + f / FM * (X1 - X0);
    lineEl(g, 's-ink2', 2, { x1: X0, y1: FL, x2: X1, y2: FL });
    [0, 5, 10, 15, 20].forEach(v => { lineEl(g, 's-ink3', 1, { x1: FX(v), y1: FL, x2: FX(v), y2: FL + 5 }); txt(g, FX(v), FL + 16, String(v), 'lb-m'); });
    txt(g, 450, FL + 34, 'frequency in THz (box at 300 K)', 'lb-xs');
    lineEl(g, 's-ink3', 1.2, { x1: X0, y1: FL - KT, x2: X1, y2: FL - KT, 'stroke-dasharray': '5 5' });
    txt(g, X1 + 6, FL - KT, 'kT', 'lb-xs', 'start');
    const fK = L13k * 300 / L13h / 1e12;            // 6.25 THz
    const lads = [2, fK, 15].map(f => {
      const x = FX(f), s = f / fK, gr = mk('g', {}, g);
      lineEl(gr, 's-ink2', 2, { x1: x - 18, y1: FL, x2: x - 18, y2: 44 }); lineEl(gr, 's-ink2', 2, { x1: x + 18, y1: FL, x2: x + 18, y2: 44 });
      const rungs = []; for (let e = s; e <= 3.05; e += s) rungs.push(lineEl(gr, 's-ink2', 2.2, { x1: x - 18, y1: FL - e * KT, x2: x + 18, y2: FL - e * KT }));
      const lab = txt(g, x, 30, 'step ' + s.toFixed(2) + ' kT', 'lb-xs');
      const v = share(s);
      const av = mk('g', {}, g); lineEl(av, 's-violet', 3, { x1: x - 24, y1: FL - v * KT, x2: x + 24, y2: FL - v * KT }); txt(av, x + 28, FL - v * KT, v.toFixed(2) + ' kT', 'lb-xs tc-violet', 'start');
      return { x, s, rungs, lab, av };
    });
    const mid = lads[1];
    const tick = mk('g', {}, g); lineEl(tick, 's-heat', 2, { x1: mid.x, y1: FL, x2: mid.x, y2: FL + 6 }); txt(tick, mid.x, FL + 16, '6.25', 'lb-m tc-heat');
    const lam = txt(g, mid.x, 262, 'λ = 48 µm', 'lb-xs tc-heat');
    const R1 = ['A box at 300 K, and three waves at 2, 6.25 and 15 THz.', 'Set the step equal to kT, hf = kT.', 'Divide both sides by h, f = kT ÷ h.', 'f = 4.143 × 10⁻²¹ ÷ (6.626 × 10⁻³⁴) = 6.25 × 10¹² Hz = 6.25 THz.', 'Its wavelength is c ÷ f = 3.00 × 10⁸ ÷ (6.25 × 10¹²) = 48 µm.', 'With s = kT the average is 0.58 kT.'];
    const R2 = ['The dashed line is one kT. Where does a wave’s first rung land exactly on it?', 'We want the ladder whose first rung sits exactly on the dashed kT line.', 'At 300 K, kT is 4.143 × 10⁻²¹ J, and h is 6.626 × 10⁻³⁴ J·s.', 'That is where the middle ladder stands.', 'That is deep in the infrared, about 70 times longer than red light’s 0.7 µm.', 'The 2 THz wave holds 0.85 kT and the 15 THz wave only 0.24 kT.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, pulse = 0.5 + 0.5 * Math.sin(S.t * 5);
        mid.rungs.forEach((r, i) => { setAttr(r, 'class', i === 0 && k >= 1 ? 's-heat' : 's-ink2'); setAttr(r, 'stroke-width', i === 0 && k >= 1 ? (k === 1 ? 3 + 1.5 * pulse : 3.4) : 2.2); });
        op(tick, k >= 3 ? 1 : 0); op(lam, k >= 4 ? 1 : 0);
        lads.forEach(L => op(L.av, k >= 5 ? S.e(0.8) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L13-m": {"steps": [[0, 0], [5, 118, 2], [118, 238, 2], [238, 358, 2], [358, 478, 2]]},
    "fig-L13-s1": {"steps": [[87, 87], [88, 133], [188, 233], [288, 305]]},
    "fig-L13-s7": {"steps": [[2, 2], [9, 36], [86, 123], [165, 220]], "acts": [{"turn": "L13s7-s", "at": 0, "to": 2, "goal": 0.3}, {"turn": "L13s7-s", "at": 3, "to": 42, "goal": 1.0}, {"turn": "L13s7-s", "at": 81, "to": 128, "goal": 2.5}, {"turn": "L13s7-s", "at": 161, "to": 224, "goal": 6.0}]},
    "fig-L13-s8": {"steps": [[99, 99], [100, 117], [208, 219], [328, 340], [449, 466]]},
    "fig-L13-e1": {"steps": [[79, 79], [80, 171], [172, 271], [272, 360], [365, 475]]},
    "fig-L13-e2": {"steps": [[79, 79], [80, 171], [172, 263], [264, 391], [392, 499]]},
    "fig-L13-e3": {"steps": [[79, 79], [80, 167], [168, 169], [256, 257], [348, 350], [441, 458]]}
  });
})();
