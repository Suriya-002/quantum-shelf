// The drawings of lesson 1, "Why the chip must be so cold". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, KB, arrowEl, bracket, circ, clamp, clear, fmt, lerp, line, lineEl, minus, mk, mul, op, pathEl, pos, rectEl, sciN, setAttr, setText, share, show, sig, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // x = hf ÷ kT for a qubit of f GHz (default 5) at T kelvin
  const L1x = (T, f) => H * (f || 5) * 1e9 / (KB * T);
  const L1fx = x => x < 0.01 ? x.toFixed(4) : x < 0.1 ? x.toFixed(3) : x.toPrecision(3);
  const L1fr = r => r > 0.995 ? r.toFixed(4) : r >= 0.1 ? r.toFixed(2) : r >= 0.001 ? r.toPrecision(2) : sciN(r, 1);
  const L1fn = n => n >= 100 ? fmt(sig(n, 3)) : n >= 1 ? n.toFixed(1) : n >= 0.001 ? n.toPrecision(2) : sciN(n, 1);
  const L1fk = v => v >= 100 ? fmt(sig(v, 3)) : v >= 1 ? v.toFixed(1) : v.toPrecision(2);
  const L1fT = T => String(T) + ' K';
  const L1pc = p => p >= 0.1 ? Math.round(p * 100) + '%' : p >= 0.00001 ? (p * 100).toPrecision(2) + '%' : sciN(p * 100, 1) + '%';
  // a log temperature scale: position a at 300 K and b at 0.01 K
  const L1lg = (a, b) => T => a + (Math.log10(300) - Math.log10(T)) / (Math.log10(300) + 2) * (b - a);
  // a vertical bracket at x from y1 to y2, label on the right
  const L1vbr = (g, cls, tcls) => {
    const gr = mk('g', {}, g);
    const p = mk('path', { class: cls, fill: 'none', 'stroke-width': 1.6 }, gr);
    const t = txt(gr, 0, 0, '', tcls, 'start');
    return { g: gr, t, set(x, y1, y2, s) { p.setAttribute('d', `M${x - 6} ${y1.toFixed(1)} H${x} V${y2.toFixed(1)} H${x - 6}`); t.setAttribute('x', x + 8); t.setAttribute('y', ((y1 + y2) / 2).toFixed(1)); setText(t, s); return this; } };
  };
  // hide or show a whole group (display, so children set visible on their own stay hidden too)
  const L1disp = (el, on) => setAttr(el, 'display', on ? 'inline' : 'none');
  // set SVG text with simple superscripts written as ^{...}
  const L1rich = (el, s) => {
    if (el.dataset.s === s) return;
    el.dataset.s = s; clear(el);
    s.split(/\^\{([^}]*)\}/).forEach((p, i) => { if (!p) return; const ts = mk('tspan', i % 2 ? { 'baseline-shift': 'super', 'font-size': '72%' } : {}, el); ts.textContent = p; });
  };

  /* fig-L1-m: the qubit's step against heat kicks, with a temperature slider */
  addAnim('fig-L1-m', () => {
    const g = $('L1m-g'), sl = $('L1m-T'), out = $('L1m-To'), r1 = $('L1m-r1'), r2 = $('L1m-r2');
    const TS = [300, 200, 100, 50, 20, 10, 4, 2, 1.2, 1, 0.7, 0.5, 0.35, 0.24, 0.2, 0.15, 0.1, 0.08, 0.06, 0.05, 0.04, 0.035, 0.03, 0.025, 0.02, 0.017, 0.015, 0.013, 0.012, 0.011, 0.01];
    const Y0 = 196, Y1 = 126, HF = Y0 - Y1, TOP = 40, LX0 = 78, LX1 = 180, BX = 238, BW = 30;
    lineEl(g, 's-ink', 3, { x1: LX0, y1: Y0, x2: LX1, y2: Y0, 'stroke-linecap': 'round' });
    lineEl(g, 's-ink', 3, { x1: LX0, y1: Y1, x2: LX1, y2: Y1, 'stroke-linecap': 'round' });
    txt(g, 58, Y0, '0', 'lb-xl'); txt(g, 58, Y1, '1', 'lb-xl');
    lineEl(g, 's-green', 1.4, { x1: LX1 + 6, y1: Y1, x2: BX + BW + 12, y2: Y1, 'stroke-dasharray': '4 4' });
    L1vbr(g, 's-ink2', 'lb-mth').set(204, Y1, Y0, 'hf');
    const bar = rectEl(g, 'f-heat-soft s-heat', BX, Y0 - 10, BW, 10, { 'stroke-width': 1.6, rx: 2 });
    const kTm = lineEl(g, 's-ink', 2, { x1: BX - 5, y1: Y0, x2: BX + BW + 5, y2: Y0, 'stroke-dasharray': '3 3' });
    const kTl = txt(g, BX + BW + 10, Y0, 'kT', 'lb-mth', 'start');
    const offA = arrowEl(g, 'heat', 2.2, 9), offT = txt(g, BX + BW / 2, 18, '', 'lb-xs tc-heat');
    txt(g, (LX0 + LX1) / 2, 218, 'the qubit', 'lb-xs'); txt(g, BX + BW / 2, 218, 'heat kick', 'lb-xs');
    const dot = circ(g, 'f-gold s-ink', 129, Y0, 9, { 'stroke-width': 1.2 });
    const RX = 344;
    const tT = txt(g, RX, 40, '', 'lb-xl', 'start');
    const tK = txt(g, RX, 76, '', 'lb-m', 'start'), tX = txt(g, RX, 100, '', 'lb-m', 'start');
    const tR = txt(g, RX, 124, '', 'lb-m tc-violet', 'start'), tN = txt(g, RX, 148, '', 'lb-m tc-ice', 'start');
    const tP = txt(g, RX, 172, '', 'lb-m tc-gold', 'start'), tQ = txt(g, RX, 202, '', 'lb-s', 'start');
    const SX = L1lg(60, 620), SY = 248;
    lineEl(g, 's-ink3', 1.2, { x1: 60, y1: SY, x2: 620, y2: SY });
    [[300, '300 K'], [4, '4 K'], [1.2, '1.2 K'], [0.1, '0.1 K'], [0.01, '0.01 K']].forEach(([T, s]) => { lineEl(g, 's-ink3', 1, { x1: SX(T), y1: SY - 4, x2: SX(T), y2: SY + 4 }); txt(g, SX(T), SY + 16, s, 'lb-xs'); });
    const ptr = mk('path', { class: 'f-gold s-ink', 'stroke-width': 1 }, g);
    const R = mul(11), DEMO = [0, 6, 8, 16, 24, 30];
    let tick = 0, kick = 1 / L1x(TS[Number(sl.value)]), kickShow = kick, st = 0, yDot = Y0, px = SX(TS[Number(sl.value)]);
    let demo = !reduceMotion, dd = 0, di = 0, ran = false;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        ran = true;
        const T = TS[Number(sl.value)], x = L1x(T);
        tick += dt;
        if (tick > 0.45) {
          tick = 0;
          kick = -Math.log(1 - R()) / x; // one heat kick, in units of the step hf (its average is kT ÷ hf)
          if (st === 0) { if (kick > 1 && R() < 0.5) st = 1; } else if (R() < 0.5) st = 0;
        }
        kickShow = kick * (1 - 0.55 * tick / 0.45);
        yDot += ((st ? Y1 : Y0) - yDot) * Math.min(1, dt * 9);
        px += (SX(T) - px) * Math.min(1, dt * 8);
        if (demo) { dd += dt; if (dd > (di < 3 ? 4.8 : 3.8)) { dd = 0; di = (di + 1) % DEMO.length; sl.value = String(DEMO[di]); } }
      },
      draw() {
        const T = TS[Number(sl.value)], x = Number(L1x(T).toPrecision(3)), r = Math.exp(-x), n = 1 / Math.expm1(x), share = r / (1 + r);
        if (!ran) { kickShow = 1 / x; st = 0; yDot = Y0; px = SX(T); }
        ran = false;
        setText(out, L1fT(T));
        const top = Math.max(TOP, Y0 - kickShow * HF), over = Y0 - kickShow * HF < Y1;
        bar.setAttribute('y', top.toFixed(1)); bar.setAttribute('height', Math.max(1, Y0 - top).toFixed(1));
        setAttr(bar, 'class', over ? 'f-heat s-heat' : 'f-heat-soft s-heat');
        const ym = Y0 - HF / x, onChart = ym >= TOP + 4;
        show(kTm, onChart); show(kTl, onChart);
        if (onChart) { line(kTm, BX - 5, ym, BX + BW + 5, ym); kTl.setAttribute('y', ym.toFixed(1)); }
        show(offA.g, !onChart); show(offT, !onChart);
        if (!onChart) { offA.set(BX + BW / 2, TOP + 16, BX + BW / 2, TOP - 8); setText(offT, 'kT = ' + L1fk(1 / x) + ' × hf'); }
        pos(dot, 129, yDot);
        setText(tT, 'T = ' + L1fT(T));
        setText(tK, 'kick ÷ step = kT ÷ hf = ' + L1fk(1 / x));
        setText(tX, 'x = hf ÷ kT = ' + L1fx(x));
        setText(tR, 'kick ratio e⁻ˣ = ' + L1fr(r));
        setText(tN, 'heat photons n̄ = ' + L1fn(n));
        setText(tP, 'share of time in 1 = ' + L1pc(share));
        const quiet = r <= 0.0011;
        setText(tQ, quiet ? '✔ quiet enough' : '✘ too noisy'); setAttr(tQ, 'class', 'lb-s ' + (quiet ? 'tc-green' : 'tc-heat'));
        ptr.setAttribute('d', `M${px.toFixed(1)} ${SY - 3} L${(px - 6).toFixed(1)} ${SY - 14} L${(px + 6).toFixed(1)} ${SY - 14} Z`);
        setText(r1, L1fT(T) + '. ' + (x < 1 ? 'A heat kick is about ' + L1fk(1 / x) + ' times the qubit’s step.' : 'A heat kick is only ' + L1fk(1 / x) + ' of the qubit’s step.'));
        const tail = share > 0.3 ? 'The qubit hops between 0 and 1 at random.' : r > 0.0011 ? 'Now and then a kick lifts the qubit, and it spends ' + L1pc(share) + ' of its time in 1.' : 'Heat kicks almost never reach the 1 rung, so the qubit stays on 0.';
        setText(r2, 'x = hf ÷ kT = ' + L1fx(x) + ', the kick ratio e⁻ˣ is ' + L1fr(r) + ' and a 5 GHz wire holds n̄ = ' + L1fn(n) + ' heat photons. ' + tail);
      }
    };
  });

  /* fig-L1-s10: building the 0.048 rule */
  addAnim('fig-L1-s10', () => {
    const g = $('L1s10-g'), r1 = $('L1s10-r1'), r2 = $('L1s10-r2');
    const S = stager('L1s10', 5, [4.4, 6, 5.6, 4.6, 5.6]);
    const hl = [[18, 32], [64, 74], [138, 30], [180, 32], [218, 30]].map(([y, h]) => rectEl(g, 'f-gold-soft', 96, y, 488, h, { rx: 8 }));
    const rows = [
      [txt(g, 340, 34, 'x = hf ÷ kT = (h ÷ k) × (f ÷ T)', 'lb-mth')],
      [txt(g, 340, 80, 'h ÷ k = 6.62607 × 10⁻³⁴ ÷ 1.380649 × 10⁻²³', 'lb-mth'), txt(g, 340, 104, '= 4.799 × 10⁻¹¹ kelvin for each hertz', 'lb-mth'), txt(g, 340, 126, 'front numbers 6.62607 ÷ 1.380649 = 4.799 · powers −34 + 23 = −11', 'lb-xs tc-ink')],
      [txt(g, 340, 153, 'f = (f in GHz) × 10⁹,  4.799 × 10⁻¹¹ × 10⁹ = 0.04799', 'lb-mth')],
      [txt(g, 340, 196, 'x ≈ 0.048 × (f in GHz) ÷ (T in K)', 'lb-xl tc-gold')],
      [txt(g, 340, 233, '5 GHz at 0.01 K gives 0.048 × 5 ÷ 0.01 = 24.0', 'lb-mth')]
    ];
    const R1 = ['x = hf ÷ kT holds two fixed numbers, h and k.', 'Divide the two constants.', 'Measure f in GHz.', 'The handy rule.', 'Try it on the bottom plate.'];
    const R2 = ['Split it into (h ÷ k) × (f ÷ T), so the fixed part sits by itself.', 'Front numbers give 6.62607 ÷ 1.380649 = 4.799. Powers of ten give 10⁻³⁴ ÷ 10⁻²³ = 10⁻³⁴⁺²³ = 10⁻¹¹.', 'A frequency in GHz is that many times 10⁹ Hz. Then 10⁻¹¹ × 10⁹ = 10⁻², and 4.799 × 10⁻² = 0.04799.', 'Rounded, x ≈ 0.048 × (f in GHz) ÷ (T in K), with no powers of ten left to handle.', '0.048 × 5 = 0.240, and 0.240 ÷ 0.01 = 24.0. The step is 24 times a typical heat kick.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        rows.forEach((els, i) => els.forEach(el => op(el, i < k ? 0.55 : i === k ? e : 0)));
        hl.forEach((h, i) => op(h, i === k ? e : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L1-s17: the two jobs as two thermometers */
  addAnim('fig-L1-s17', () => {
    const g = $('L1s17-g'), r1 = $('L1s17-r1'), r2 = $('L1s17-r2');
    const S = stager('L1s17', 5, [4.4, 6, 6, 5.6, 6]);
    const Y = L1lg(36, 236), AX = 96;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(300), x2: AX, y2: Y(0.01) });
    [[300, '300 K'], [4, '4 K'], [1.2, '1.2 K'], [0.15, '0.15 K'], [0.035, '0.035 K'], [0.01, '0.01 K']].forEach(([T, s]) => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(T), x2: AX, y2: Y(T) }); txt(g, AX - 9, Y(T), s, 'lb-m', 'end'); });
    const ptr = mk('path', { class: 'f-gold s-ink', 'stroke-width': 1 }, g);
    const TH = [{ x: 262, line: 0.15, name: 'job 1 · superconducting', lab: 'pairs stop breaking, 0.15 K' }, { x: 470, line: 0.035, name: 'job 2 · quiet', lab: 'kicks below 1 in 1,000' }].map(o => {
      txt(g, o.x, 16, o.name, 'lb-s');
      rectEl(g, 'f-surface s-ink3', o.x - 12, 30, 24, 222, { rx: 12, 'stroke-width': 1.4 });
      circ(g, 'f-surface s-ink3', o.x, 258, 15, { 'stroke-width': 1.4 });
      o.col = rectEl(g, 'f-heat', o.x - 6, 40, 12, 216, { rx: 6 });
      o.bulb = circ(g, 'f-heat', o.x, 258, 10);
      lineEl(g, 's-gold', 2, { x1: o.x - 24, y1: Y(o.line), x2: o.x + 24, y2: Y(o.line), 'stroke-dasharray': '5 3' });
      txt(g, o.x + 32, Y(o.line), o.lab, 'lb-xs tc-gold', 'start');
      o.st = txt(g, o.x + 32, 258, '', 'lb-s', 'start');
      return o;
    });
    // a faint mark on thermometer 1 where steady current starts to flow freely
    lineEl(g, 's-ink3', 1.6, { x1: 238, y1: Y(1.2), x2: 286, y2: Y(1.2), 'stroke-dasharray': '3 3' });
    txt(g, 294, Y(1.2), 'steady current, 1.2 K', 'lb-xs tc-ink3', 'start');
    const tF = txt(g, 660, 40, '', 'lb-m', 'end'), tR = txt(g, 660, 62, '', 'lb-m tc-violet', 'end');
    const TT = [300, 1.2, 0.15, 0.035, 0.01];
    const R1 = ['300 K. Neither job is done.', '1.2 K. Steady current now flows freely.', '0.15 K. Job 1 is done.', '0.035 K. Job 2 is done.', '0.01 K, the fridge’s bottom plate. Both jobs are done, with room to spare.'];
    const R2 = ['Both thermometers read the same fridge. Each job has its own finish line.', 'The qubit’s fast microwave currents still lose energy, because heat keeps breaking the aluminum’s electron pairs. The kick ratio is still 0.82.', 'Heat has stopped breaking the electron pairs, so the qubit’s microwave currents lose no energy. Job 2 is still waiting, because the kick ratio is 0.20.', 'The kick ratio is about 0.001, 1 in 1,000. That is 0.15 ÷ 0.035 = 4.3 times colder than job 1 needed.', 'The kick ratio is 3.8 × 10⁻¹¹. The spare cold covers a chip that runs a little warmer than its plate.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, a = k === 0 ? 300 : TT[k - 1], b = TT[k];
        const T = Math.pow(10, lerp(Math.log10(a), Math.log10(b), S.e(0.7)));
        const y = Y(T);
        TH.forEach(o => {
          const done = T <= o.line * 1.001;
          o.col.setAttribute('y', (y - 2).toFixed(1)); o.col.setAttribute('height', (258 - y).toFixed(1));
          setAttr(o.col, 'class', done ? 'f-green' : 'f-heat'); setAttr(o.bulb, 'class', done ? 'f-green' : 'f-heat');
          setText(o.st, done ? '✔ done' : 'not yet'); setAttr(o.st, 'class', 'lb-s ' + (done ? 'tc-green' : 'tc-heat'));
        });
        ptr.setAttribute('d', `M${AX + 2} ${y.toFixed(1)} L${AX + 13} ${(y - 6).toFixed(1)} L${AX + 13} ${(y + 6).toFixed(1)} Z`);
        setText(tF, 'fridge at ' + L1fT(sig(T, 2)));
        setText(tR, 'kick ratio ' + L1fr(Math.exp(-L1x(T))));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L1-q1: your question, the two jobs at their temperatures */
  addAnim('fig-L1-q1', () => {
    const g = $('L1q1-g'), r1 = $('L1q1-r1'), r2 = $('L1q1-r2');
    const S = stager('L1q1', 7, [4.6, 6.4, 5.4, 6, 5.6, 6, 7]);
    const Y = L1lg(34, 244), AX = 92, LX = 336;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(300), x2: AX, y2: Y(0.01) });
    [[300, '300 K'], [10, '10 K'], [1.2, '1.2 K'], [0.15, '0.15 K'], [0.01, '0.01 K']].forEach(([T, s]) => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(T), x2: AX, y2: Y(T) }); txt(g, AX - 9, Y(T), s, 'lb-m', 'end'); });
    const mkLine = (T, cls, tcls, s) => { const gr = mk('g', {}, g); lineEl(gr, cls, 2, { x1: AX, y1: Y(T), x2: LX, y2: Y(T), 'stroke-dasharray': '6 4' }); txt(gr, AX + 20, Y(T) - 10, s, 'lb-xs ' + tcls, 'start'); return gr; };
    const lNb = mkLine(9.5, 's-violet', 'tc-violet', 'reply cable superconducts, 9 to 10 K');
    const lAl = mkLine(1.2, 's-gold', 'tc-gold', 'steady current flows freely, 1.2 K');
    const lMw = mkLine(0.15, 's-gold', 'tc-gold', 'microwave currents lose nothing, 0.15 K');
    const lQ = mkLine(0.035, 's-green', 'tc-green', 'quiet, kicks below 1 in 1,000');
    const lB = mkLine(0.01, 's-ice', 'tc-ice', 'the fridge’s bottom plate');
    const ptr = mk('path', { class: 'f-gold s-ink', 'stroke-width': 1 }, g);
    const br = L1vbr(g, 's-heat', 'lb-xs tc-heat');
    const RX = 372;
    const tF = txt(g, RX, 30, '', 'lb-s', 'start'), tR = txt(g, RX, 54, '', 'lb-m tc-violet', 'start');
    const J = [['job 1 · steady current', 1.2], ['job 1 · microwave currents', 0.15], ['job 2 · quiet', 0.035]].map(([s, T], i) => ({ T, l: txt(g, RX, 86 + i * 24, s, 'lb-xs tc-ink', 'start'), st: txt(g, 664, 86 + i * 24, '', 'lb-s', 'end') }));
    const parts = mk('g', {}, g);
    txt(parts, RX, 166, 'which cables superconduct?', 'lb-s', 'start');
    [['chip · aluminum', '✔ yes, below 1.2 K', 'tc-green'], ['reply cable · niobium-titanium', '✔ yes, below 9 to 10 K', 'tc-green'], ['pulse cables · stainless steel', 'no, and that is fine', 'tc-ink3']].forEach(([a, b, c], i) => { txt(parts, RX, 192 + i * 26, a, 'lb-xs tc-ink', 'start'); txt(parts, 664, 192 + i * 26, b, 'lb-xs ' + c, 'end'); });
    const TT = [300, 1.2, 1.2, 0.15, 0.035, 0.01, 0.01];
    const R1 = ['Does the cold just let electricity flow freely?', 'At 1.2 K the chip’s aluminum superconducts for steady current.', 'Yet the noise meter still reads a kick ratio of 0.82.', 'Near 0.15 K heat stops breaking the aluminum’s electron pairs.', 'Near 0.035 K the kicks fall below 1 in 1,000.', 'The fridge goes on to 0.01 K, 120 times colder than 1.2 K.', 'And the cables? Only the reply cable needs to superconduct.'];
    const R2 = ['Follow the fridge down from room temperature and watch the two jobs get done at two different places.', 'Steady current now flows freely, so for steady current alone a 1 K fridge would be enough. The qubit’s microwave currents need about 0.15 K, and quiet needs colder again.', 'Heat kicks are still 5 times the step, so the qubit is in 1 about 45% of the time.', 'Now the qubit’s fast microwave currents lose no energy either, so job 1 is done. The kick ratio is still 0.20.', 'Job 2, quiet, is done, at about 4 times colder than job 1 needed.', 'Most of that extra cold is for quiet, with a margin, because the chip runs a little warmer than its plate.', 'Pulse cables are stainless steel, which leaks little heat and never superconducts. The reply cable is niobium-titanium, so the faint answer loses almost nothing.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, a = k === 0 ? 300 : TT[k - 1], b = TT[k];
        const T = Math.pow(10, lerp(Math.log10(a), Math.log10(b), S.e(0.7))), y = Y(T);
        ptr.setAttribute('d', `M${AX + 2} ${y.toFixed(1)} L${AX + 13} ${(y - 6).toFixed(1)} L${AX + 13} ${(y + 6).toFixed(1)} Z`);
        show(lNb, k === 6); op(lNb, k === 6 ? S.e(0.7) : 0);
        op(lAl, 1); op(lMw, k >= 1 ? 1 : 0.35); op(lQ, k >= 2 ? 1 : 0.35); op(lB, k >= 4 ? 1 : 0.35);
        J.forEach(j => { const d = T <= j.T * 1.001; setText(j.st, d ? '✔ done' : 'not yet'); setAttr(j.st, 'class', 'lb-s ' + (d ? 'tc-green' : 'tc-heat')); });
        setText(tF, 'fridge at ' + L1fT(sig(T, 2)));
        setText(tR, 'kick ratio ' + L1fr(Math.exp(-L1x(T))));
        const brOn = k === 5;
        show(br.g, brOn); if (brOn) { br.set(LX + 12, Y(1.2), Y(0.01), '120 times colder, most for quiet'); op(br.g, S.e(0.7)); }
        show(parts, k === 6); op(parts, k === 6 ? S.e(0.7) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  // a ladder of two rungs used by the example figures
  const L1lad = (g, x0, x1, y0, y1) => {
    lineEl(g, 's-ink', 3, { x1: x0, y1: y0, x2: x1, y2: y0, 'stroke-linecap': 'round' });
    lineEl(g, 's-ink', 3, { x1: x0, y1: y1, x2: x1, y2: y1, 'stroke-linecap': 'round' });
    txt(g, x0 - 16, y0, '0', 'lb-xl'); txt(g, x0 - 16, y1, '1', 'lb-xl');
  };

  /* fig-L1-e1: a 5 GHz qubit at 300 K */
  addAnim('fig-L1-e1', () => {
    const g = $('L1e1-g'), r1 = $('L1e1-r1'), r2 = $('L1e1-r2');
    const S = stager('L1e1', 6, [4.2, 4.8, 4.6, 6.4, 6, 6], 'L1-ex1-w');
    const Y0 = 196, Y1 = 132;
    txt(g, 132, 30, '300 K', 'lb-xl');
    L1lad(g, 66, 196, Y0, Y1);
    const kbar = rectEl(g, 'f-heat s-heat', 214, 54, 26, Y0 - 54, { rx: 2, 'stroke-width': 1.4 });
    const karr = arrowEl(g, 'heat', 2.2, 9); karr.set(227, 70, 227, 46);
    const klab = txt(g, 227, 214, 'kick', 'lb-xs tc-heat');
    const one = mk('g', {}, g); circ(one, 'f-gold s-ink', 131, Y0, 9, { 'stroke-width': 1.2 });
    const R = mul(5), cop = [];
    for (let i = 0; i < 20; i++) cop.push({ x: 74 + (i % 10) * 12.6, s: i % 2, el: circ(g, 'f-gold', 0, 0, 4.6) });
    const work = txt(g, 470, 30, '', 'lb-mth', 'middle');
    const GX = 290, GY = 66, NC = 50, NR = 25, SP = 7;
    const grid = mk('g', {}, g), dots = [];
    for (let i = 0; i < NC * NR; i++) dots.push(circ(grid, 'f-ice', GX + (i % NC) * SP, GY + Math.floor(i / NC) * SP, 2.3));
    const gLab = txt(g, GX + (NC - 1) * SP / 2, GY + NR * SP + 10, '', 'lb-xs tc-ink');
    const W = ['', 'x = 0.04799 × 5 ÷ 300 = 0.0008', 'e^{0.0008} ≈ 1 + 0.0008 = 1.0008', 'n̄ = 1 ÷ (1.0008 − 1) = 1,250', 'kick ratio 0.9992, share in 1 0.4998', 'kT ÷ hf = 1 ÷ x = 1,250 ✔'];
    const R1 = ['A 5 GHz qubit and its wire at 300 K.', 'x = 0.048 × 5 ÷ 300 = 0.0008.', 'e to the power 0.0008 is about 1 + 0.0008 = 1.0008.', 'n̄ = 1 ÷ (1.0008 − 1) = 1 ÷ 0.0008 = 1,250.', 'The kick ratio is e to the power −0.0008 = 0.9992, so the share in 1 is 0.4998.', 'Check with the warm shortcut, n̄ ≈ 1 ÷ x = kT ÷ hf = 1,250 ✔'];
    const R2 = ['Find x, the heat photons n̄ and the share of time in 1. Follow the working below, one line at a time.', 'The step is only 0.0008 of a typical heat kick. The kick bar runs far off the top.', 'x is tiny, so the shortcut e to the x ≈ 1 + x from doc 1, Toolkit A5 works well.', 'Each blue dot is one heat photon at 5 GHz. There are 1,250 of them in the wire, on average.', 'Twenty copies of the qubit hop at random, and about half of them sit in 1 at any moment.', 'Read the grid again, now as steps. One dot is one step hf, and a typical heat kick is 1,250 of them.'];
    let hop = 0;
    return {
      step(dt) { S.step(dt); hop += dt; if (hop > 0.5) { hop = 0; cop.forEach(c => { if (R() < 0.5) c.s = R() < 0.5 ? 1 : 0; }); } },
      draw() {
        const k = S.k, e = S.e(0.9);
        L1rich(work, W[k]); op(work, k ? e : 0);
        show(one, k !== 4); show(kbar, k !== 4); show(karr.g, k !== 4); show(klab, k !== 4);
        cop.forEach((c, i) => { show(c.el, k === 4); pos(c.el, c.x, (c.s ? Y1 : Y0) - 7 - (i >= 10 ? 11 : 0)); });
        const nOn = k === 3 ? Math.round(NC * NR * S.e(0.7)) : k >= 3 ? NC * NR : 0;
        L1disp(grid, k >= 3); op(grid, k === 4 ? 0.35 : 1);
        if (k >= 3) dots.forEach((d, i) => { show(d, i < nOn); setAttr(d, 'class', k === 5 ? 'f-heat' : 'f-ice'); });
        setText(gLab, k === 3 ? fmt(nOn) + ' heat photons' : k === 5 ? '1 dot = 1 step hf, so kT = 1,250 steps' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L1-e2: e to the minus 24 by squaring */
  addAnim('fig-L1-e2', () => {
    const g = $('L1e2-g'), r1 = $('L1e2-r1'), r2 = $('L1e2-r2');
    const S = stager('L1e2', 6, [4.2, 4.4, 6.4, 6.4, 5.6, 6], 'L1-ex2-w');
    const Y = p => 135 - p * 9.4, AX = 92;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(11.4), x2: AX, y2: Y(-11.6) });
    [[10, '10¹⁰'], [5, '10⁵'], [0, '1'], [-5, '10⁻⁵'], [-10, '10⁻¹⁰']].forEach(([p, s]) => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(p), x2: AX, y2: Y(p) }); txt(g, AX - 9, Y(p), s, 'lb-m', 'end'); });
    lineEl(g, 's-line', 1, { x1: AX, y1: Y(0), x2: 470, y2: Y(0), 'stroke-dasharray': '3 4' });
    const L = Math.log10(Math.E);
    const B = [
      { x: 150, p: 2 * L, nm: 'e²', v: '7.389' }, { x: 210, p: 4 * L, nm: 'e⁴', v: '54.60' }, { x: 270, p: 8 * L, nm: 'e⁸', v: '2,981' },
      { x: 350, p: 24 * L, nm: 'e²⁴', v: '2.649 × 10¹⁰' }, { x: 430, p: -24 * L, nm: 'e⁻²⁴', v: '3.8 × 10⁻¹¹' }
    ].map(b => {
      b.r = rectEl(g, b.p > 0 ? 'f-gold-soft s-gold' : 'f-violet-soft s-violet', b.x - 17, Y(0), 34, 1, { 'stroke-width': 1.4 });
      b.n = txt(g, b.x, b.p > 0 ? Y(0) + 14 : Y(0) - 14, b.nm, 'lb-m tc-ink');
      b.t = txt(g, b.x, b.p > 0 ? Y(b.p) - 11 : Y(b.p) + 12, b.v, 'lb-m');
      return b;
    });
    const seg = [0, 1, 2].map(i => lineEl(g, 's-ink', 1.4, { x1: 333, x2: 367, y1: Y(8 * L * (i + 1)), y2: Y(8 * L * (i + 1)) }));
    const sq = [arrowEl(g, 'ink3', 1.4, 7), arrowEl(g, 'ink3', 1.4, 7)];
    sq[0].set(160, Y(2 * L) - 22, 200, Y(4 * L) - 24); sq[1].set(220, Y(4 * L) - 24, 260, Y(8 * L) - 24);
    const flip = arrowEl(g, 'violet', 1.8, 9); flip.set(372, Y(6), 412, Y(-6));
    const RX = 500;
    const w1 = txt(g, RX, 60, '', 'lb-mth', 'start'), w2 = txt(g, RX, 86, '', 'lb-mth', 'start'), w3 = txt(g, RX, 112, '', 'lb-xs tc-ink', 'start');
    const W1 = ['', 'x = 0.048 × 5 ÷ 0.01', 'square, square again', 'e²⁴ = e⁸ × e⁸ × e⁸', 'e⁻²⁴ = 1 ÷ e²⁴', 'n̄ ≈ e⁻²⁴'];
    const W2 = ['', '= 24.0', 'e⁴ = 54.60, e⁸ = 2,981', '= 2.649 × 10¹⁰', '= 3.8 × 10⁻¹¹', '≈ 1 in 26 billion'];
    const W3 = ['', 'the step is 24 kicks tall', 'each squaring doubles the power', 'three e⁸ bars stacked end to end', 'flip the bar below 1', 'almost no heat photons'];
    const R1 = ['A 5 GHz qubit at 0.01 K.', 'x = 0.048 × 5 ÷ 0.01 = 24.0.', 'e² = 7.389, e⁴ = 7.389² = 54.60, e⁸ = 54.60² = 2,981.', 'e²⁴ = e⁸ × e⁸ × e⁸ = 2,981³ = 2.649 × 10¹⁰.', 'e⁻²⁴ = 1 ÷ (2.649 × 10¹⁰) = 3.8 × 10⁻¹¹.', 'n̄ ≈ e⁻²⁴ = 3.8 × 10⁻¹¹ too.'];
    const R2 = ['Find x and the kick ratio by squaring and multiplying. Follow the working below, one line at a time.', 'The scale on the left counts powers of ten, so each mark is 100,000 times the one below it.', 'On this scale, squaring a number doubles the height of its bar.', 'Multiplying adds heights, so the e²⁴ bar is three e⁸ bars end to end.', 'One over a number flips its bar to below the 1 line, just as far down.', 'Look at the qubit 26 billion times and heat will have kicked it up about once.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.6);
        B.forEach((b, i) => {
          const on = i < 3 ? k >= 2 : i === 3 ? k >= 3 : k >= 4;
          const grow = (i < 3 && k === 2) ? clamp((S.t - 0.15 * i) / 0.3, 0, 1) : (i === 3 && k === 3) || (i === 4 && k === 4) ? e : 1;
          const p = b.p * sm(grow);
          show(b.r, on); show(b.t, on); show(b.n, on);
          const y0 = Y(0), y1 = Y(p);
          b.r.setAttribute('y', Math.min(y0, y1).toFixed(1)); b.r.setAttribute('height', Math.max(1, Math.abs(y1 - y0)).toFixed(1));
          op(b.t, grow > 0.95 ? 1 : 0);
        });
        seg.forEach(s => { show(s, k >= 3); op(s, k === 3 ? e : 0.6); });
        sq.forEach(a => { show(a.g, k === 2); op(a.g, S.e(0.7)); });
        show(flip.g, k === 4); op(flip.g, S.e(1));
        setText(w1, W1[k]); setText(w2, W2[k]); setText(w3, W3[k]);
        [w1, w2, w3].forEach(w => op(w, k ? S.e(0.9) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L1-e3: a 5 GHz qubit at 1.2 K */
  addAnim('fig-L1-e3', () => {
    const g = $('L1e3-g'), r1 = $('L1e3-r1'), r2 = $('L1e3-r2');
    const S = stager('L1e3', 6, [4.2, 4.4, 5, 5.2, 6, 6.4], 'L1-ex3-w');
    const top = txt(g, 40, 30, '', 'lb-xl', 'start');
    // bars for the 0 and 1 rungs
    const bars = mk('g', {}, g);
    const b0 = rectEl(bars, 'f-ice-soft s-ice', 70, 70, 40, 120, { 'stroke-width': 1.4 }), b1 = rectEl(bars, 'f-violet-soft s-violet', 140, 70, 40, 120, { 'stroke-width': 1.4 });
    txt(bars, 90, 204, 'P₀', 'lb-mth'); txt(bars, 160, 204, 'P₁', 'lb-mth');
    const bl = txt(bars, 160, 0, '0.82 of P₀', 'lb-xs tc-violet');
    // twenty copies on two rungs
    const lad = mk('g', {}, g), Y0 = 196, Y1 = 126;
    L1lad(lad, 262, 452, Y0, Y1);
    for (let i = 0; i < 20; i++) { const up = i < 9; circ(lad, 'f-gold s-ink', up ? 272 + i * 20 : 272 + (i - 9) * 16.6, (up ? Y1 : Y0) - 9, 6, { 'stroke-width': 0.8 }); }
    txt(lad, 357, Y1 - 30, '9 of 20 in 1', 'lb-xs tc-ink'); txt(lad, 357, Y0 + 18, '11 of 20 in 0', 'lb-xs tc-ink');
    // a wire with heat photons
    const wire = mk('g', {}, g), WY = 236;
    lineEl(wire, 's-ink3', 2, { x1: 40, y1: WY, x2: 470, y2: WY });
    const pk = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(() => pathEl(wire, 's-ice', 2));
    txt(wire, 255, WY - 26, 'n̄ = 4.5 heat photons on average', 'lb-xs tc-ice');
    // the cooling still needed
    const Ys = T => 60 + (Math.log10(1.2) - Math.log10(T)) / (Math.log10(1.2) + 2) * 170, SX = 520;
    const cool = mk('g', {}, g);
    lineEl(cool, 's-ink3', 1.2, { x1: SX, y1: Ys(1.2) - 8, x2: SX, y2: Ys(0.01) + 8 });
    [[1.2, '1.2 K'], [0.15, '0.15 K'], [0.01, '0.01 K']].forEach(([T, s]) => { lineEl(cool, 's-ink3', 1, { x1: SX - 4, y1: Ys(T), x2: SX + 4, y2: Ys(T) }); txt(cool, SX - 10, Ys(T), s, 'lb-m', 'end'); });
    txt(cool, SX + 12, Ys(1.2), 'steady current ✔', 'lb-xs tc-green', 'start');
    const cmw = txt(cool, SX + 12, Ys(0.15), 'microwave currents ✔', 'lb-xs tc-green', 'start');
    const cq = txt(cool, SX + 12, Ys(0.01), 'quiet ✔', 'lb-xs tc-green', 'start');
    const carr = arrowEl(cool, 'ice', 2.2, 9), clab = txt(cool, SX + 12, (Ys(0.15) + Ys(0.01)) / 2, '÷ 120', 'lb-m tc-ice', 'start');
    // the step and a typical heat kick at 1.2 K
    const kick = mk('g', {}, g);
    lineEl(kick, 's-ink', 3, { x1: 200, y1: 214, x2: 280, y2: 214, 'stroke-linecap': 'round' });
    lineEl(kick, 's-ink', 3, { x1: 200, y1: 184, x2: 280, y2: 184, 'stroke-linecap': 'round' });
    txt(kick, 186, 214, '0', 'lb-m'); txt(kick, 186, 184, '1', 'lb-m');
    L1vbr(kick, 's-ink2', 'lb-xs').set(292, 184, 214, 'hf');
    rectEl(kick, 'f-heat s-heat', 322, 64, 24, 150, { rx: 2, 'stroke-width': 1.4 });
    txt(kick, 334, 230, 'heat kick', 'lb-xs');
    const kTl = txt(g, 354, 139, 'kT = 5 × hf', 'lb-m tc-heat', 'start');
    const W = ['5 GHz at 1.2 K', 'x = 0.200', 'e^{−0.200} = 0.82', 'share in 1 = 0.45', 'n̄ = 4.5', '1.2 ÷ 0.01 = 120'];
    const R1 = ['A 5 GHz qubit at 1.2 K, just superconducting.', 'x = 0.048 × 5 ÷ 1.2 = 0.200.', 'The kick ratio is e to the power −0.200 = 1 ÷ 1.2214 = 0.82.', 'Share in 1 = 0.82 ÷ 1.82 = 0.45.', 'n̄ = 1 ÷ (1.2214 − 1) = 4.5 heat photons.', '1.2 K ÷ 0.01 K = 120.'];
    const R2 = ['Is it quiet as well? Follow the working below, one line at a time.', 'A typical heat kick is 1 ÷ 0.200 = 5 times the step.', 'The 1 rung is 0.82 as full as the 0 rung, almost as full.', 'Out of 20 copies of the qubit, about 9 sit in 1. That is no use for storing a 0.', 'The wire still carries four or five heat photons at the qubit’s frequency.', 'Steady current already flows freely, yet the microwave currents need about 0.15 K and quiet needs far colder. The fridge must go about 100 times colder.'];
    let t = 0;
    return {
      step(dt) { S.step(dt); t += dt; },
      draw() {
        const k = S.k, e = S.e(0.7);
        L1rich(top, W[k]); op(top, k ? S.e(0.8) : 1);
        L1disp(kick, k <= 1); show(kTl, k === 1); op(kTl, k === 1 ? e : 0);
        show(bars, k === 2); if (k === 2) { const h1 = 120 * lerp(1, 0.8188, e); b1.setAttribute('y', (190 - h1).toFixed(1)); b1.setAttribute('height', h1.toFixed(1)); bl.setAttribute('y', (190 - h1 - 12).toFixed(1)); op(bl, e); }
        L1disp(lad, k === 3); op(lad, k === 3 ? S.e(0.7) : 0);
        L1disp(wire, k === 4);
        if (k === 4) pk.forEach((p, i) => { const x = 40 + ((i * 96 + t * 70) % 864); const on = x < 466; show(p, on); if (on) { let d = ''; for (let s = -12; s <= 12; s += 2) { const xx = x + s; if (xx < 40 || xx > 470) continue; d += (d ? ' L' : 'M') + xx.toFixed(1) + ' ' + (WY - 9 * Math.exp(-s * s / 40) * Math.sin(s * 0.9)).toFixed(1); } p.setAttribute('d', d || 'M0 0'); } });
        op(cool, k === 5 ? 1 : 0.4);
        const cp = k === 5 ? e : 0, f15 = (Ys(0.15) - Ys(1.2)) / (Ys(0.01) - Ys(1.2));
        show(carr.g, k === 5); show(clab, k === 5); show(cmw, k === 5); show(cq, k === 5);
        if (k === 5) { carr.set(SX + 3, Ys(1.2) + 4, SX + 3, lerp(Ys(1.2) + 10, Ys(0.01) - 2, cp)); op(clab, cp); op(cmw, cp > f15 ? 1 : 0); op(cq, cp > 0.95 ? 1 : 0); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L1-m": {"steps": [[0, 0], [46, 80], [80, 180], [180, 280], [280, 374]], "acts": [{"turn": "L1m-T", "at": 0, "to": 1, "goal": 0.0}, {"turn": "L1m-T", "at": 81, "to": 104, "goal": 8.0}, {"turn": "L1m-T", "at": 181, "to": 204, "goal": 16.0}, {"turn": "L1m-T", "at": 281, "to": 312, "goal": 30.0}], "careful": 1},
    "fig-L1-s10": {"steps": [[87, 87], [88, 107], [208, 227], [320, 339], [413, 432]]},
    "fig-L1-s17": {"steps": [[87, 87], [88, 103], [208, 223], [329, 343], [441, 456]]},
    "fig-L1-q1": {"steps": [[91, 91], [92, 107], [220, 221], [329, 343], [449, 464], [561, 576], [681, 696]]},
    "fig-L1-e1": {"steps": [[83, 83], [84, 176], [180, 269], [272, 393], [401, 465], [521, 631]]},
    "fig-L1-e2": {"steps": [[83, 83], [84, 105], [172, 193], [300, 321], [429, 450], [541, 562]]},
    "fig-L1-e3": {"steps": [[83, 83], [84, 101], [172, 189], [272, 289], [377, 495], [496, 514]], "careful": 1}
  });
})();
