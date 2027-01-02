// The drawings of lesson 14, "Planck's average energy". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, KB, TAU, areaPath, axes, circ, clear, fmt, headPath, line, lineEl, mk, mul, op, pathEl, pathOf, pctS, pos, rectEl, setAttr, setText, share, show, sig, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L14sh = x => x < 1e-9 ? 1 : x / Math.expm1(x);
  // readouts that need superscripts are written as trusted HTML from this file
  const L14html = (el, s) => { if (el && el._h !== s) { el._h = s; el.innerHTML = s; } };
  // SVG text with tspans, for small formulas inside pictures
  const L14mt = (g, x, y, html, cls, anchor) => { const e = mk('text', { class: cls || 'lb-mth', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g); e.innerHTML = html; return e; };
  const L14i = s => '<tspan font-style="italic">' + s + '</tspan>';
  const L14sup = (s, d) => '<tspan dy="' + (-(d || 6)) + '" font-size="70%">' + s + '</tspan><tspan dy="' + (d || 6) + '">​</tspan>';
  const L14gold = s => '<tspan style="fill: var(--c-gold)">' + s + '</tspan>';
  const L14frac = (g, cx, cy, topH, botH, cls) => {
    const gr = mk('g', {}, g);
    const t = L14mt(gr, cx, cy - 12, topH, cls), b = L14mt(gr, cx, cy + 14, botH, cls);
    const bar = lineEl(gr, 's-ink', 1.3, {});
    const fit = () => { let w = 24; try { w = Math.max(t.getBBox().width, b.getBBox().width) + 10; } catch (e) { /* not laid out yet */ } line(bar, cx - w / 2, cy, cx + w / 2, cy); };
    fit();
    return { g: gr, fit };
  };

  /* fig-L14-m: the share of kT against frequency, with a temperature slider */
  addAnim('fig-L14-m', () => {
    const g = $('L14m-g'), sl = $('L14m-T'), out = $('L14m-To'), r1 = $('L14m-r1'), r2 = $('L14m-r2');
    const X0 = 76, X1 = 640, Y0 = 214, Y1 = 58, FMAX = 90;
    const FX = f => X0 + f / FMAX * (X1 - X0), SY = s => Y0 - s * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 12, X: FX, Y: SY, xt: [0, 15, 30, 45, 60, 75, 90].map(v => [v, String(v)]), yt: [[0, '0'], [0.25, '0.25'], [0.5, '0.5'], [0.75, '0.75'], [1, '1']] });
    txt(g, (X0 + X1) / 2, Y0 + 32, 'frequency in THz', 'lb-xs');
    txt(g, 30, 28, 'share of kT', 'lb-xs', 'start');
    lineEl(g, 's-ink3', 1.4, { x1: X0, y1: SY(1), x2: X1, y2: SY(1), 'stroke-dasharray': '6 5' });
    txt(g, X1, SY(1) - 12, 'classical physics, every wave gets kT', 'lb-xs tc-ink3', 'end');
    const fill = mk('path', { class: 'f-ice-soft' }, g);
    const curve = pathEl(g, 's-ice', 3);
    const vHalf = lineEl(g, 's-gold', 1.5, { 'stroke-dasharray': '4 4' }), dHalf = circ(g, 'f-gold', 0, 0, 6), lHalf = txt(g, 0, 0, '', 'lb-xs tc-gold');
    const d30 = circ(g, 'f-heat', FX(30), Y0, 6);
    txt(g, X1 - 4, Y0 - 14, 'orange dot, the 30 THz wave', 'lb-xs tc-heat', 'end');
    let t = 0, demo = !reduceMotion, ph = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { ph += dt; const T = 1650 - 1350 * Math.cos(TAU * ph / 18); sl.value = String(50 * Math.round(T / 50)); } },
      draw() {
        const T = Number(sl.value), kT = KB * T;
        setText(out, fmt(T) + ' K');
        const pts = []; for (let f = 0; f <= FMAX + 1e-9; f += 0.5) pts.push([FX(f), SY(L14sh(H * f * 1e12 / kT))]);
        curve.setAttribute('d', pathOf(pts)); fill.setAttribute('d', areaPath(pts, Y0));
        const fh = 1.2564312 * kT / H / 1e12, xh = FX(Math.min(fh, FMAX)), on = fh <= FMAX;
        show(vHalf, on); show(dHalf, on); show(lHalf, on);
        if (on) {
          line(vHalf, xh, Y0, xh, SY(1)); pos(dHalf, xh, SY(0.5));
          setAttr(lHalf, 'x', (xh > 470 ? xh - 7 : xh + 7).toFixed(1)); setAttr(lHalf, 'text-anchor', xh > 470 ? 'end' : 'start'); setAttr(lHalf, 'y', (SY(1) + 16).toFixed(1));
          setText(lHalf, 'half of kT at ' + sig(fh, 3) + ' THz');
        }
        const s30 = L14sh(H * 3e13 / kT), y30 = SY(s30);
        pos(d30, FX(30), y30);
        const pc = s30 >= 0.1 ? Math.round(s30 * 100) + '%' : pctS(s30);
        setText(r1, 'At ' + fmt(T) + ' K the 30 THz wave gets ' + pc + ' of kT.');
        setText(r2, 'The share drops to one half at ' + sig(fh, 3) + ' THz. A hotter box moves that point up in step with T.');
      }
    };
  });

  /* fig-L14-s3: s becomes hf in the ladder and in the formula */
  addAnim('fig-L14-s3', () => {
    const g = $('L14s3-g'), r1 = $('L14s3-r1'), r2 = $('L14s3-r2');
    const S = stager('L14s3', 3, [4.4, 4.8, 6]);
    const RL = 84, RR = 164, B = 194, SP = 46;
    lineEl(g, 's-ink2', 3, { x1: RL, y1: B + 6, x2: RL, y2: B - 3 * SP - 18 }); lineEl(g, 's-ink2', 3, { x1: RR, y1: B + 6, x2: RR, y2: B - 3 * SP - 18 });
    for (let k = 0; k <= 3; k++) lineEl(g, k ? 's-ink2' : 's-ink', k ? 3 : 4, { x1: RL, y1: B - k * SP, x2: RR, y2: B - k * SP });
    const labA = mk('g', {}, g), labB = mk('g', {}, g);
    ['0', L14i('s'), '2' + L14i('s'), '3' + L14i('s')].forEach((s, k) => L14mt(labA, RL - 12, B - k * SP, s, 'lb-mth', 'end'));
    ['0', L14i('hf'), '2' + L14i('hf'), '3' + L14i('hf')].forEach((s, k) => L14mt(labB, RL - 12, B - k * SP, s, 'lb-mth', 'end'));
    mk('path', { class: 's-gold', fill: 'none', 'stroke-width': 1.6, d: `M${RR + 8} ${B} H${RR + 14} V${B - SP} H${RR + 8}` }, g);
    const stA = L14mt(g, RR + 22, B - SP / 2, 'step ' + L14i('s'), 'lb-mth tc-gold', 'start');
    const stB = L14mt(g, RR + 22, B - SP / 2, 'step ' + L14i('hf'), 'lb-mth tc-gold', 'start');
    const tag = L14mt(g, 330, 38, 'Lesson 13 says ' + L14i('s') + ' = ' + L14i('hf'), 'lb-mth tc-gold', 'start');
    const fg = mk('g', { transform: 'translate(300 124) scale(1.45)' }, g);
    L14mt(fg, 0, 0, '⟨' + L14i('E') + '⟩ =', 'lb-mth', 'start');
    const den = (a) => 'e' + L14sup(a + '/' + L14i('kT')) + ' − 1';
    const A0 = L14frac(fg, 102, 0, L14i('s'), den(L14i('s'))), A1 = L14frac(fg, 102, 0, L14gold(L14i('s')), den(L14gold(L14i('s')))), Bf = L14frac(fg, 102, 0, L14i('hf'), den(L14i('hf')));
    const num3 = L14mt(fg, 172, 0, '(3)', 'lb-m', 'start');
    const R1 = ['Lesson 10’s ladder has rungs s apart.', 'Lesson 13 says the rungs of a wave are hf apart.', 'Write hf wherever s was.'];
    const R2 = ['Its average energy is equation (1).', 'So s = hf. The letter s appears twice in the formula, shown in gold.', 'That gives Planck’s average energy, equation (3).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, t = S.t, fo = 1 - sm(t / 0.35), fi = sm((t - 0.35) / 0.35);
        [A0, A1, Bf].forEach(f => f.fit());
        op(A0.g, k === 0 ? 1 : 0);
        op(A1.g, k === 1 ? 1 : k === 2 ? fo : 0);
        op(Bf.g, k === 2 ? fi : 0);
        A1.g.setAttribute('transform', k === 2 ? `translate(0 ${(-8 * (1 - fo)).toFixed(2)})` : '');
        Bf.g.setAttribute('transform', k === 2 ? `translate(0 ${(8 * (1 - fi)).toFixed(2)})` : '');
        op(labA, k === 2 ? fo : 1); op(labB, k === 2 ? fi : 0);
        op(stA, k === 2 ? fo : 1); op(stB, k === 2 ? fi : 0);
        op(tag, k === 0 ? 0 : k === 1 ? sm(t / 0.6) : 1); op(num3, k === 2 ? fi : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-s6: e^x − 1 against x near zero */
  addAnim('fig-L14-s6', () => {
    const g = $('L14s6-g'), sl = $('L14s6-x'), out = $('L14s6-xo'), r1 = $('L14s6-r1'), r2 = $('L14s6-r2');
    const X0 = 80, X1 = 620, Y0 = 214, Y1 = 40, XM = 1.2, YM = 2.4;
    const PX = x => X0 + x / XM * (X1 - X0), PY = y => Y0 - y / YM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: PX, Y: PY, xt: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2].map(v => [v, String(v)]), yt: [[0, '0'], [1, '1'], [2, '2']] });
    txt(g, (X0 + X1) / 2, Y0 + 32, 'x = hf ÷ kT', 'lb-xs');
    const ex = [], ln = []; for (let i = 0; i <= 120; i++) { const x = XM * i / 120; ex.push([PX(x), PY(Math.expm1(x))]); ln.push([PX(x), PY(x)]); }
    pathEl(g, 's-gold', 2.4, { d: pathOf(ln), 'stroke-dasharray': '7 5' });
    pathEl(g, 's-ice', 3, { d: pathOf(ex) });
    L14mt(g, 548, 50, 'e' + L14sup(L14i('x')) + ' − 1', 'lb-mth tc-ice', 'end');
    txt(g, 588, 170, 'x itself', 'lb-xs tc-gold');
    const vm = lineEl(g, 's-ink3', 1.2, { 'stroke-dasharray': '3 3' }), dE = circ(g, 'f-ice', 0, 0, 5.5), dX = circ(g, 'f-gold', 0, 0, 5.5);
    let demo = !reduceMotion, ph = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (demo) { ph += dt; const x = 0.61 - 0.59 * Math.cos(TAU * ph / 14); sl.value = String((0.02 * Math.round(x / 0.02)).toFixed(2)); } },
      draw() {
        const x = Number(sl.value), em = Math.expm1(x), s = x / em;
        setText(out, x.toFixed(2));
        line(vm, PX(x), Y0, PX(x), PY(em)); pos(dE, PX(x), PY(em)); pos(dX, PX(x), PY(x));
        L14html(r1, 'At x = ' + x.toFixed(2) + ', e<sup>x</sup> − 1 = ' + em.toFixed(3) + ' and x = ' + x.toFixed(3) + '.');
        L14html(r2, 'Share = x ÷ (e<sup>x</sup> − 1) = ' + s.toFixed(3) + ', so the wave gets ' + Math.round(100 * s) + '% of kT.');
      }
    };
  });

  /* fig-L14-s7: tall rungs freeze a wave out */
  addAnim('fig-L14-s7', () => {
    const g = $('L14s7-g'), sl = $('L14s7-x'), out = $('L14s7-xo'), r1 = $('L14s7-r1'), r2 = $('L14s7-r2');
    const RL = 84, RR = 168, B = 226, TOP = 40, KH = 20, CX = (RL + RR) / 2;
    lineEl(g, 's-ink2', 3, { x1: RL, y1: B + 4, x2: RL, y2: TOP }); lineEl(g, 's-ink2', 3, { x1: RR, y1: B + 4, x2: RR, y2: TOP });
    lineEl(g, 's-ink', 4, { x1: RL - 10, y1: B, x2: RR + 10, y2: B });
    const rg = mk('g', {}, g);
    const firstL = txt(g, RR + 10, B, 'first rung', 'lb-xs', 'start');
    const ball = circ(g, 'f-ice', CX, B - 8, 8);
    rectEl(g, 'f-heat', 250, B - KH, 18, KH, { rx: 2 });
    txt(g, 259, B + 14, 'kick kT', 'lb-xs tc-heat');
    txt(g, CX, B + 14, 'the wave’s ladder', 'lb-xs');
    txt(g, 480, 30, 'chance of each rung', 'lb-xs');
    const BX = [360, 440, 520, 600], bars = BX.map(x => rectEl(g, 'f-violet', x - 20, B, 40, 0, { rx: 2 })), bl = BX.map((x, i) => { txt(g, x, B + 14, 'rung ' + i, 'lb-xs'); return txt(g, x, B - 10, '', 'lb-xs tc-violet'); });
    lineEl(g, 's-ink3', 1, { x1: 330, y1: B, x2: 630, y2: B });
    const R = mul(14);
    let t = 0, acc = 0, n = 0, jig = 0, yb = B - 8, demo = !reduceMotion, dd = 0, di = 0, lastX = -1;
    const demoList = [5, 8, 3, 1, 2];
    sl.addEventListener('input', () => { demo = false; });
    const pcb = v => v > 0.99 ? (100 * v).toFixed(2) + '%' : Math.round(100 * v) + '%';
    return {
      step(dt) {
        t += dt; acc += dt;
        if (demo) { dd += dt; if (dd > 5) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } }
        const x = Number(sl.value), r = Math.exp(-x), nmax = Math.floor((B - TOP - 12) / (x * KH));
        while (acc > 0.16) { acc -= 0.16; if (R() < 0.5) { if (R() < r && n < nmax) n++; else jig = 1; } else if (n > 0) n--; }
        if (n > nmax) n = nmax;
        jig = Math.max(0, jig - dt * 5);
        const target = B - 8 - n * x * KH;
        yb += (target - yb) * Math.min(1, dt * 14);
      },
      draw() {
        const x = Number(sl.value), r = Math.exp(-x), HH = x * KH, s = L14sh(x), ap = x * Math.exp(-x);
        setText(out, x.toFixed(1) + ' kT');
        if (x !== lastX) {
          lastX = x; clear(rg);
          for (let k = 1; B - k * HH >= TOP + 4; k++) lineEl(rg, 's-ink2', 2.4, { x1: RL, y1: B - k * HH, x2: RR, y2: B - k * HH });
          setAttr(firstL, 'y', (B - HH).toFixed(1));
        }
        ball.setAttribute('cy', (yb - Math.min(0.45 * HH, 0.5 * KH) * Math.sin(Math.PI * jig)).toFixed(1));
        BX.forEach((bx, i) => { const p = (1 - r) * Math.pow(r, i), hgt = 160 * p; setAttr(bars[i], 'y', (B - hgt).toFixed(1)); setAttr(bars[i], 'height', hgt.toFixed(1)); setAttr(bl[i], 'y', (B - hgt - 10).toFixed(1)); setText(bl[i], pctS(p)); });
        L14html(r1, 'With rungs ' + x.toFixed(1) + ' kT apart, the wave spends ' + pcb(1 - r) + ' of its time on the bottom rung.');
        L14html(r2, 'Share of kT = ' + s.toFixed(x >= 5 ? 4 : 3) + '. The tall-rung rule x·e<sup>−x</sup> gives ' + ap.toFixed(x >= 5 ? 4 : 3) + (x >= 4 ? ', very close.' : ', which only works once the rungs are tall.'));
      }
    };
  });

  /* fig-L14-s8: guess and improve for e^x = 1 + 2x */
  addAnim('fig-L14-s8', () => {
    const g = $('L14s8-g'), r1 = $('L14s8-r1'), r2 = $('L14s8-r2');
    const S = stager('L14s8', 5, [4.4, 4.4, 4.4, 4.4, 6]);
    const X0 = 84, X1 = 620, Y0 = 206, Y1 = 40, XA = 0.8, XB = 1.6, YA = 2, YB = 5.2;
    const PX = x => X0 + (x - XA) / (XB - XA) * (X1 - X0), PY = y => Y0 - (y - YA) / (YB - YA) * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: PX, Y: PY, xt: [0.8, 1, 1.2, 1.4, 1.6].map(v => [v, String(v)]), yt: [[2, '2'], [3, '3'], [4, '4'], [5, '5']] });
    txt(g, (X0 + X1) / 2, Y0 + 32, 'x', 'lb-xs');
    const ce = [], cl = []; for (let i = 0; i <= 100; i++) { const x = XA + (XB - XA) * i / 100; ce.push([PX(x), PY(Math.exp(x))]); cl.push([PX(x), PY(1 + 2 * x)]); }
    pathEl(g, 's-gold', 2.6, { d: pathOf(cl) });
    pathEl(g, 's-ice', 3, { d: pathOf(ce) });
    L14mt(g, PX(1.42), PY(Math.exp(1.42)) - 14, 'e' + L14sup(L14i('x')), 'lb-mth tc-ice', 'end');
    txt(g, PX(1.55) + 4, PY(4.1) + 18, '1 + 2x', 'lb-xs tc-gold', 'start');
    const GX = [1, 1.5, 1.25, 1.26];
    const guess = GX.map(x => {
      const gr = mk('g', {}, g), ye = PY(Math.exp(x)), yl = PY(1 + 2 * x);
      lineEl(gr, 's-ink3', 1.2, { x1: PX(x), y1: Y0, x2: PX(x), y2: Math.min(ye, yl) - 4, 'stroke-dasharray': '3 3' });
      circ(gr, 'f-ice', PX(x), ye, 5); circ(gr, 'f-gold', PX(x), yl, 5);
      const lab = txt(gr, PX(x), Math.min(ye, yl) - 16, 'try ' + x, 'lb-xs tc-ink');
      return { gr, lab };
    });
    const fin = mk('g', {}, g);
    circ(fin, 'f-green', PX(1.25643), PY(Math.exp(1.25643)), 6);
    txt(fin, PX(1.25643) + 12, PY(Math.exp(1.25643)) + 18, 'x = 1.256', 'lb-s tc-green', 'start');
    const R1 = ['Equation (8) asks where e<sup>x</sup> meets 1 + 2x.', 'Try x = 1. e<sup>x</sup> = 2.718 and 1 + 2x = 3.', 'Try x = 1.5. e<sup>x</sup> = 4.482 and 1 + 2x = 4.', 'Try x = 1.25. e<sup>x</sup> = 3.490 and 1 + 2x = 3.500.', 'Try x = 1.26. e<sup>x</sup> = 3.525 and 1 + 2x = 3.520.'];
    const R2 = ['Blue is e<sup>x</sup> and gold is 1 + 2x. They cross once in this range.', 'Blue is below gold, so x must be bigger.', 'Now blue is above gold, so the answer is between 1 and 1.5.', 'Blue is just below gold. Very close.', 'Just above, so the crossing lies between 1.25 and 1.26. Closer guesses, 1.256 and 1.257, pin it at x = 1.256.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.6);
        guess.forEach((q, i) => { const cur = i === k - 1, past = i < k - 1; op(q.gr, cur ? e : past ? 0.28 : 0); show(q.lab, cur); });
        op(fin, k === 4 ? S.e(1.6) : 0);
        L14html(r1, R1[k]); L14html(r2, R2[k]); S.label();
      }
    };
  });

  /* worked examples: rung against kick, the ladder, and the share */
  const L14ex = (P, figId, listId, d) => addAnim(figId, () => {
    const g = $(P + '-g'), r1 = $(P + '-r1'), r2 = $(P + '-r2');
    const S = stager(P, 7, [4.4, 4.6, 4.6, 5, 5, 5.6, 6.2], listId);
    const B = 228, KH = d.KH, HH = d.x * d.KH, LR = 300, RR = 384, TOP = 34;
    // stage 0: the setup
    const setup = mk('g', {}, g);
    rectEl(setup, 'f-heat-soft s-heat', 40, 70, 200, 132, { rx: 10, 'stroke-width': 1.4 });
    const wv = []; for (let i = 0; i <= 90; i++) { const u = i / 90; wv.push([62 + 156 * u, 132 - 22 * Math.sin(TAU * u * d.cycles)]); }
    pathEl(setup, 's-ice', 3, { d: pathOf(wv) });
    txt(setup, 140, 54, d.box, 'lb-s tc-heat'); txt(setup, 140, 182, d.wave, 'lb-s tc-ice');
    // stages 1 to 3: the rung, the kick and how many kicks fit in a rung
    const hfG = mk('g', {}, g);
    rectEl(hfG, 'f-ice', 62, B - HH, 40, HH, { rx: 2 });
    txt(hfG, 82, B + 14, 'rung hf', 'lb-xs tc-ice');
    const ktG = mk('g', {}, g);
    rectEl(ktG, 'f-heat', 176, B - KH, 40, KH, { rx: 2 });
    txt(ktG, 196, B + 14, 'kick kT', 'lb-xs tc-heat');
    const stG = mk('g', {}, g);
    for (let yb = B, k = 0; B - yb < HH - 0.01; k++) { const h = Math.min(KH, HH - (B - yb)); rectEl(stG, k % 2 ? 'f-heat-soft s-heat' : 'f-heat s-heat', 110, yb - h, 16, h, { 'stroke-width': 0.8 }); yb -= h; }
    txt(stG, 118, B - HH - 12, 'x = ' + d.xs, 'lb-xs tc-heat');
    // the wave's ladder, with a ball kicked by the heat
    const lad = mk('g', {}, g);
    lineEl(lad, 's-ink2', 3, { x1: LR, y1: B + 4, x2: LR, y2: TOP }); lineEl(lad, 's-ink2', 3, { x1: RR, y1: B + 4, x2: RR, y2: TOP });
    lineEl(lad, 's-ink', 4, { x1: LR - 10, y1: B, x2: RR + 10, y2: B });
    const nmax = Math.floor((B - TOP - 10) / HH);
    for (let k = 1; k <= nmax; k++) lineEl(lad, 's-ink2', 2.2, { x1: LR, y1: B - k * HH, x2: RR, y2: B - k * HH });
    txt(lad, (LR + RR) / 2, B + 14, 'rungs hf apart', 'lb-xs');
    const BR = Math.min(7, HH * 0.45), ball = circ(lad, 'f-ice', (LR + RR) / 2, B - BR - 1, BR);
    const upA = mk('path', { class: 'f-ice', d: headPath((LR + RR) / 2, TOP - 6, -Math.PI / 2, 10) }, lad);
    const yAvg = B - d.share * KH;
    const avgG = mk('g', {}, g);
    lineEl(avgG, 's-gold', 2.4, { x1: LR - 8, y1: yAvg, x2: RR + 8, y2: yAvg, 'stroke-dasharray': '6 4' });
    L14mt(avgG, RR + 16, Math.min(yAvg, B - 10), '⟨' + L14i('E') + '⟩', 'lb-mth tc-gold', 'start');
    // the right-hand panel
    const ra = L14mt(g, 556, 92, '', 'lb-s'), rb = L14mt(g, 556, 116, '', 'lb-xs');
    const meter = mk('g', {}, g);
    txt(meter, 556, 140, 'share of kT', 'lb-xs');
    rectEl(meter, 'f-panel s-ink3', 486, 152, 140, 18, { rx: 3, 'stroke-width': 1 });
    const mfill = rectEl(meter, 'f-gold', 486, 152, 0, 18, { rx: 3 });
    txt(meter, 556, 194, d.pc, 'lb-xl');
    const R = mul(d.seed);
    let acc = 0, n = 0, jig = 0, yb = B - BR - 1;
    return {
      step(dt) {
        S.step(dt); acc += dt;
        const r = Math.exp(-d.x);
        while (acc > 0.16) { acc -= 0.16; if (R() < 0.5) { if (R() < r) n++; else jig = 1; } else if (n > 0) n--; }
        jig = Math.max(0, jig - dt * 5);
        yb += (B - BR - 1 - Math.min(n, nmax) * HH - yb) * Math.min(1, dt * 14);
      },
      draw() {
        const k = S.k, e = S.e(0.7);
        op(setup, k === 0 ? 1 : 0);
        op(hfG, k >= 1 ? (k === 1 ? e : 1) : 0);
        op(ktG, k >= 2 ? (k === 2 ? e : 1) : 0);
        op(stG, k >= 3 ? (k === 3 ? e : 1) : 0);
        op(lad, k >= 1 ? (k === 1 ? e : 1) : 0);
        op(avgG, k >= 5 ? (k === 5 ? e : 1) : 0);
        op(meter, k === 6 ? e : 0);
        setAttr(mfill, 'width', (140 * d.share * (k === 6 ? S.e(1.4) : 0)).toFixed(1));
        ball.setAttribute('cy', (yb - Math.min(0.45 * HH, 0.5 * KH) * Math.sin(Math.PI * jig)).toFixed(1));
        show(upA, n > nmax);
        L14html(ra, d.RA[k]); L14html(rb, d.RB[k]);
        L14html(r1, d.R1[k]); L14html(r2, d.R2[k]); S.label();
      }
    };
  });
  L14ex('L14e1', 'fig-L14-e1', 'L14-ex1-w', {
    x: 4.798, KH: 10, share: 0.0399, xs: '4.80', pc: '4.0%', cycles: 3, seed: 3, box: 'box at 300 K', wave: '30 THz wave',
    RA: ['Find ⟨' + L14i('E') + '⟩', L14i('hf') + ' = 1.988 × 10⁻²⁰ J', L14i('kT') + ' = 4.143 × 10⁻²¹ J', L14i('x') + ' = 4.80', 'e' + L14sup('4.80') + ' − 1 = 120.5', '⟨' + L14i('E') + '⟩ = 1.65 × 10⁻²² J', 'share = 0.040'],
    RB: ['and its share of kT', 'the height of one rung', 'the size of one kick', 'one rung is 4.8 kicks tall', 'a big number on the bottom', 'just above the floor', ''],
    R1: ['A 30 THz wave in a box at 300 K.', 'Planck’s step, hf = 1.988 × 10⁻²⁰ J.', 'Heat kick, kT = 4.143 × 10⁻²¹ J.', 'x = hf ÷ kT = 4.80.', 'e<sup>4.80</sup> = 121.5, so e<sup>x</sup> − 1 = 120.5.', '⟨E⟩ = 1.988 × 10⁻²⁰ ÷ 120.5 = 1.65 × 10⁻²² J.', 'Share = 4.80 ÷ 120.5 = 0.040, which is 4.0% of kT.'],
    R2: ['How much energy does it hold on average? Follow the working below, one line at a time.', 'This is the height of one rung of the wave’s ladder.', 'This is the typical size of one kick from the hot walls.', 'One rung is as tall as 4.8 kicks stacked up, so the kicks rarely lift the wave.', 'A big number on the bottom of the fraction means a small average.', 'The ball almost never leaves the bottom rung, so its average sits just above zero.', 'Classical physics promised the full kT. Planck’s ladder gives this wave only 4%.']
  });
  L14ex('L14e2', 'fig-L14-e2', 'L14-ex2-w', {
    x: 0.15993, KH: 60, share: 0.9222, xs: '0.160', pc: '92%', cycles: 1, seed: 5, box: 'box at 300 K', wave: '1 THz wave',
    RA: ['Find its share of ' + L14i('kT'), L14i('hf') + ' = 6.626 × 10⁻²² J', L14i('kT') + ' = 4.143 × 10⁻²¹ J', L14i('x') + ' = 0.160', 'e' + L14sup('0.160') + ' − 1 = 0.1735', 'share = 0.922', '⟨' + L14i('E') + '⟩ = 3.82 × 10⁻²¹ J'],
    RB: ['and its average energy', 'a short rung', 'drawn 6 times bigger than in Example 1', 'one rung is 0.16 of a kick', 'very close to x itself', 'the ball roams many rungs', ''],
    R1: ['A 1 THz wave in the same box at 300 K.', 'Planck’s step, hf = 6.626 × 10⁻²² J.', 'Heat kick, kT = 4.143 × 10⁻²¹ J.', 'x = hf ÷ kT = 0.160.', 'e<sup>0.160</sup> = 1.1735, so e<sup>x</sup> − 1 = 0.1735.', 'Share = 0.160 ÷ 0.1735 = 0.922.', '⟨E⟩ = 0.922 × 4.143 × 10⁻²¹ = 3.82 × 10⁻²¹ J.'],
    R2: ['Thirty times lower in frequency than Example 1.', 'A rung only about a sixth as tall as a heat kick.', 'Same box, so the same kick as Example 1.', 'The kicks are much bigger than the rungs, so the wave climbs easily.', 'Close to x = 0.160 itself, just as the small-x rule says.', 'The ball wanders over many rungs, and its average sits near kT.', '92% of kT, almost the classical answer. Low frequencies behave classically.']
  });
  L14ex('L14e3', 'fig-L14-e3', 'L14-ex3-w', {
    x: 0.47980, KH: 100, share: 0.7792, xs: '0.480', pc: '78%', cycles: 3, seed: 9, box: 'box at 3,000 K', wave: '30 THz wave',
    RA: ['Find its share of ' + L14i('kT'), L14i('hf') + ' = 1.988 × 10⁻²⁰ J', L14i('kT') + ' = 4.143 × 10⁻²⁰ J', L14i('x') + ' = 0.480', 'e' + L14sup('0.480') + ' − 1 = 0.616', 'share = 0.779', '⟨' + L14i('E') + '⟩ = 3.23 × 10⁻²⁰ J'],
    RB: ['and its average energy', 'the same rung as Example 1', 'ten times the kick at 300 K', 'one kick is about two rungs', 'not far from x', 'the ball hops up often', ''],
    R1: ['The 30 THz wave from Example 1, in a box at 3,000 K.', 'Planck’s step, hf = 1.988 × 10⁻²⁰ J.', 'Heat kick, kT = 4.143 × 10⁻²⁰ J.', 'x = hf ÷ kT = 0.480.', 'e<sup>0.480</sup> = 1.616, so e<sup>x</sup> − 1 = 0.616.', 'Share = 0.480 ÷ 0.616 = 0.779.', '⟨E⟩ = 0.779 × 4.143 × 10⁻²⁰ = 3.23 × 10⁻²⁰ J.'],
    R2: ['Same wave, a box ten times hotter.', 'The rungs are just as tall as in Example 1.', 'Ten times bigger than at 300 K.', 'Now one kick is about twice as tall as a rung.', 'Not far from x, so the share will be well above one half.', 'The ball now hops up a rung or two quite often.', 'From 4% of kT at 300 K to 78% at 3,000 K. Heat wakes the wave up.']
  });

  Object.assign(Drawings.films, {
    "fig-L14-m": {"steps": [[2, 2], [8, 49], [85, 124], [165, 204]], "acts": [{"turn": "L14m-T", "at": 0, "to": 2, "goal": 300.0}, {"turn": "L14m-T", "at": 3, "to": 54, "goal": 1000.0}, {"turn": "L14m-T", "at": 81, "to": 128, "goal": 2000.0}, {"turn": "L14m-T", "at": 161, "to": 208, "goal": 3000.0}]},
    "fig-L14-s3": {"steps": [[87, 87], [88, 101], [184, 199]]},
    "fig-L14-s6": {"steps": [[2, 2], [7, 46], [85, 136]], "acts": [{"turn": "L14s6-x", "at": 0, "to": 2, "goal": 0.1}, {"turn": "L14s6-x", "at": 3, "to": 50, "goal": 0.5}, {"turn": "L14s6-x", "at": 81, "to": 140, "goal": 1.2}]},
    "fig-L14-s7": {"steps": [[2, 2], [3, 97, 2], [102, 220, 2], [220, 340, 2], [340, 455, 2]], "acts": [{"turn": "L14s7-x", "at": 0, "to": 2, "goal": 1.0}, {"turn": "L14s7-x", "at": 103, "to": 112, "goal": 3.0}, {"turn": "L14s7-x", "at": 223, "to": 232, "goal": 5.0}, {"turn": "L14s7-x", "at": 343, "to": 352, "goal": 8.0}]},
    "fig-L14-s8": {"steps": [[87, 87], [88, 101], [176, 189], [264, 277], [353, 385]]},
    "fig-L14-e1": {"steps": [[87, 87], [88, 174], [180, 271], [272, 363], [372, 468], [473, 577], [585, 707]]},
    "fig-L14-e2": {"steps": [[87, 87], [88, 168], [180, 271], [272, 371], [372, 471], [472, 583], [584, 707]]},
    "fig-L14-e3": {"steps": [[87, 87], [88, 174], [180, 271], [272, 371], [372, 471], [472, 583], [584, 707]]}
  });
})();
