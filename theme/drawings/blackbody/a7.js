// The drawings of toolkit lesson A7, "Chance and averages". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, circ, fmt, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pressed, rectEl, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a die face drawn as a rounded square with seven pips that can be shown or hidden
  const A7die = (g, x, y, s) => {
    const gr = mk('g', {}, g);
    rectEl(gr, 'f-surface s-ink2', x, y, s, s, { rx: s * 0.17, 'stroke-width': 1.8 });
    const r = s * 0.09, a = s * 0.26, b = s * 0.5, c = s * 0.74;
    const spots = [[a, a], [c, a], [a, b], [b, b], [c, b], [a, c], [c, c]].map(([px, py]) => circ(gr, 'f-ink', x + px, y + py, r));
    const faces = { 0: [], 1: [3], 2: [0, 6], 3: [0, 3, 6], 4: [0, 1, 5, 6], 5: [0, 1, 3, 5, 6], 6: [0, 1, 2, 4, 5, 6] };
    return { g: gr, set(v) { const on = faces[v] || []; spots.forEach((p, i) => show(p, on.indexOf(i) >= 0)); } };
  };

  /* fig-A7-m: roll a die many times */
  addAnim('fig-A7-m', () => {
    const g = $('A7m-g'), r1 = $('A7m-r1'), r2 = $('A7m-r2');
    const btns = [$('A7m-b0'), $('A7m-b1')], reset = $('A7m-reset');
    const die = A7die(g, 40, 40, 58); die.set(0);
    txt(g, 69, 112, 'latest roll', 'lb-xs');
    // bar chart of fractions
    const BX0 = 140, BX1 = 330, BY0 = 228, BTOP = 48, Yb = p => BY0 - Math.min(p, 0.4) / 0.4 * (BY0 - BTOP);
    lineEl(g, 's-ink3', 1, { x1: BX0, y1: BY0, x2: BX1, y2: BY0 }); lineEl(g, 's-ink3', 1, { x1: BX0, y1: BY0, x2: BX0, y2: BTOP });
    [0, 0.1, 0.2, 0.3, 0.4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: BX0 - 4, y1: Yb(v), x2: BX0, y2: Yb(v) }); txt(g, BX0 - 7, Yb(v), String(v), 'lb-m', 'end'); });
    txt(g, BX0, 34, 'fraction of rolls', 'lb-xs', 'start');
    lineEl(g, 's-gold', 1.6, { x1: BX0, y1: Yb(1 / 6), x2: BX1, y2: Yb(1 / 6), 'stroke-dasharray': '5 4' });
    txt(g, BX1 + 6, Yb(1 / 6), '1/6', 'lb-xs tc-gold', 'start');
    const bars = [], tops = [];
    for (let i = 0; i < 6; i++) {
      const cx = BX0 + 16 + i * 31;
      bars.push(rectEl(g, 'f-violet-soft s-violet', cx - 11, BY0, 22, 0, { 'stroke-width': 1.2 }));
      tops.push(mk('path', { class: 'f-violet', d: `M${cx - 6} ${BTOP + 2} L${cx + 6} ${BTOP + 2} L${cx} ${BTOP - 7} Z` }, g));
      txt(g, cx, BY0 + 14, String(i + 1), 'lb-m');
    }
    txt(g, (BX0 + BX1) / 2, BY0 + 30, 'face', 'lb-xs');
    // running average against the number of rolls (log scale)
    const AX0 = 400, AX1 = 640, NMAX = 3000, X = n => AX0 + Math.log10(n) / Math.log10(NMAX) * (AX1 - AX0), Ya = v => BY0 - (v - 1) / 5 * (BY0 - BTOP);
    lineEl(g, 's-ink3', 1, { x1: AX0, y1: BY0, x2: AX1, y2: BY0 }); lineEl(g, 's-ink3', 1, { x1: AX0, y1: BY0, x2: AX0, y2: BTOP });
    [1, 2, 3, 4, 5, 6].forEach(v => { lineEl(g, 's-ink3', 1, { x1: AX0 - 4, y1: Ya(v), x2: AX0, y2: Ya(v) }); txt(g, AX0 - 7, Ya(v), String(v), 'lb-m', 'end'); });
    [[1, '1'], [10, '10'], [100, '100'], [1000, '1,000']].forEach(([n, l]) => { lineEl(g, 's-ink3', 1, { x1: X(n), y1: BY0, x2: X(n), y2: BY0 + 4 }); txt(g, X(n), BY0 + 14, l, 'lb-m'); });
    txt(g, AX0, 34, 'running average', 'lb-xs', 'start');
    txt(g, (AX0 + AX1) / 2, BY0 + 30, 'number of rolls', 'lb-xs');
    lineEl(g, 's-gold', 1.6, { x1: AX0, y1: Ya(3.5), x2: AX1, y2: Ya(3.5), 'stroke-dasharray': '5 4' });
    txt(g, AX1 + 6, Ya(3.5), '3.5', 'lb-xs tc-gold', 'start');
    const avgPath = pathEl(g, 's-violet', 2), dot = circ(g, 'f-violet', AX0, Ya(3.5), 4);
    let R, counts, n, sum, last, acc, hold, pts, rate = 120, runs = 0;
    const start = () => { R = mul(4172 + 31 * runs++); counts = [0, 0, 0, 0, 0, 0]; n = 0; sum = 0; last = 0; acc = 0; hold = 0; pts = []; };
    const roll = () => {
      const f = 1 + Math.floor(R() * 6);
      counts[f - 1]++; n++; sum += f; last = f;
      const x = X(n), y = Ya(sum / n);
      if (pts.length && n > 30 && x - pts[pts.length - 1][0] < 0.7) pts[pts.length - 1] = [pts[pts.length - 1][0], y]; else pts.push([x, y]);
    };
    start();
    if (reduceMotion) for (let k = 0; k < 600; k++) roll();
    btns.forEach((b, i) => b.addEventListener('click', () => { rate = i === 0 ? 3 : 120; pressed(btns, i); }));
    reset.addEventListener('click', () => start());
    return {
      step(dt) {
        if (n >= NMAX) { hold += dt; if (hold > 4) start(); return; }
        acc += dt * rate;
        while (acc >= 1 && n < NMAX) { roll(); acc -= 1; }
      },
      draw() {
        die.set(last);
        for (let i = 0; i < 6; i++) {
          const p = n ? counts[i] / n : 0, y = Yb(p);
          bars[i].setAttribute('y', y.toFixed(1)); bars[i].setAttribute('height', (BY0 - y).toFixed(1));
          show(tops[i], p > 0.4);
        }
        avgPath.setAttribute('d', pts.length ? pathOf(pts) : 'M0 0');
        show(dot, n > 0);
        if (n) { const lp = pts[pts.length - 1]; dot.setAttribute('cx', lp[0].toFixed(1)); dot.setAttribute('cy', lp[1].toFixed(1)); }
        if (!n) {
          setText(r1, 'No rolls yet.');
          setText(r2, 'Each face should come up about 1/6 of the time, and the average should head for 3.5.');
        } else {
          setText(r1, 'After ' + fmt(n) + (n === 1 ? ' roll' : ' rolls') + ', the six faces came up ' + counts.map(fmt).join(', ') + ' times.');
          setText(r2, 'Running average ' + (sum / n).toFixed(2) + '. ' + (n < 150 ? 'Still jumping around, because there are only a few rolls.' : 'Each face is close to 1/6 = 0.167 of the rolls, and the average is close to 3.5.'));
        }
      }
    };
  });

  /* fig-A7-s5: marks sorted into piles, and the balance point */
  addAnim('fig-A7-s5', () => {
    const g = $('A7s5-g'), r1 = $('A7s5-r1'), r2 = $('A7s5-r2');
    const S = stager('A7s5', 4, [4.4, 4.6, 5, 6.4]);
    const marks = [6, 8, 8, 9, 6, 8, 10, 8, 9, 8];
    const MX = m => 100 + (m - 5) * 100, AY = 216;
    lineEl(g, 's-ink3', 1.4, { x1: 80, y1: AY, x2: 620, y2: AY });
    const tickLab = {};
    for (let m = 5; m <= 10; m++) { lineEl(g, 's-ink3', 1, { x1: MX(m), y1: AY, x2: MX(m), y2: AY + 5 }); tickLab[m] = txt(g, MX(m), AY + 16, String(m), 'lb-m'); }
    const seen = {};
    const toks = marks.map((m, i) => {
      const k = seen[m] || 0; seen[m] = k + 1;
      const gr = mk('g', {}, g);
      circ(gr, 'f-ice-soft s-ice', 0, 0, 17, { 'stroke-width': 1.6 });
      txt(gr, 0, 0, String(m), 'lb-s');
      return { gr, ax: 70 + i * 60, ay: 52, bx: MX(m), by: 192 - k * 36 };
    });
    const pileTop = { 6: 156, 8: 48, 9: 156, 10: 192 }, cnt = { 6: 2, 8: 5, 9: 2, 10: 1 };
    const pl = [6, 8, 9, 10].map(m => ({ m, t: txt(g, MX(m), pileTop[m] - 30, '', 'lb-s tc-gold') }));
    const fulcrum = mk('path', { class: 'f-heat', d: `M${MX(8)} ${AY + 2} L${MX(8) - 11} ${AY + 22} L${MX(8) + 11} ${AY + 22} Z` }, g);
    const fLab = txt(g, MX(8) + 18, AY + 30, 'balances at 8', 'lb-xs tc-heat', 'start');
    const R1 = ['Ten students’ marks.', 'Sort the equal marks into piles.', 'Total = 6 × 2 + 8 × 5 + 9 × 2 + 10 × 1 = 80.', 'Average = 6 × 2/10 + 8 × 5/10 + 9 × 2/10 + 10 × 1/10 = 8.'];
    const R2 = ['Plain average = (6 + 8 + 8 + 9 + 6 + 8 + 10 + 8 + 9 + 8) ÷ 10 = 80 ÷ 10 = 8.', 'Two 6s, five 8s, two 9s and one 10.', 'Adding 8 five times is the same as 8 × 5, so the piles give the same total.', 'Each mark counts as much as the fraction of the class that got it. The piles balance at 8.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        toks.forEach((o, i) => {
          const f = k === 0 ? 0 : k === 1 ? sm((S.t - i * 0.14) / 1.1) : 1;
          o.gr.setAttribute('transform', `translate(${lerp(o.ax, o.bx, f).toFixed(1)} ${lerp(o.ay, o.by, f).toFixed(1)})`);
        });
        pl.forEach(p => { setText(p.t, k === 2 ? p.m + ' × ' + cnt[p.m] : k === 3 ? cnt[p.m] + '/10' : ''); op(p.t, k >= 2 ? S.e(0.8) : 0); });
        show(fulcrum, k === 3); show(fLab, k === 3); op(fulcrum, S.e(0.8)); op(fLab, S.e(0.8));
        show(tickLab[8], k !== 3);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A7-s7: the coin and die grid */
  addAnim('fig-A7-s7', () => {
    const g = $('A7s7-g'), r1 = $('A7s7-r1'), r2 = $('A7s7-r2');
    const S = stager('A7s7', 4, [4.4, 4.2, 4.2, 6.2]);
    const X0 = 190, Y0 = 62, CW = 62, CH = 46;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) rectEl(g, 'f-surface s-line', X0 + c * CW, Y0 + r * CH, CW, CH, { 'stroke-width': 1.2 });
    const rowHi = rectEl(g, 'f-ice-soft', X0, Y0, 6 * CW, CH);
    const colHi = rectEl(g, 'f-gold-soft', X0 + 5 * CW, Y0, CW, 2 * CH);
    const cross = rectEl(g, 'f-green-soft s-green', X0 + 5 * CW, Y0, CW, CH, { 'stroke-width': 2.4 });
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) txt(g, X0 + c * CW + CW / 2, Y0 + r * CH + CH / 2, (r ? 'T' : 'H') + (c + 1), 'lb-m');
    txt(g, X0 - 10, Y0 + CH / 2, 'heads', 'lb', 'end'); txt(g, X0 - 10, Y0 + 1.5 * CH, 'tails', 'lb', 'end');
    for (let c = 0; c < 6; c++) txt(g, X0 + c * CW + CW / 2, Y0 - 14, String(c + 1), 'lb-m');
    txt(g, X0 + 3 * CW, Y0 - 36, 'die face', 'lb-xs');
    const eq = txt(g, X0 + 3 * CW, 196, '', 'lb-mth');
    const EQ = ['2 × 6 = 12 equally likely pairs', 'P(heads) = 6/12 = 1/2', 'P(six) = 2/12 = 1/6', 'P(heads and six) = 1/12 = 1/2 × 1/6'];
    const R1 = ['A coin and a die together give 2 × 6 = 12 pairs.', 'Heads is 6 of the 12 pairs, so P(heads) = 1/2.', 'A six is 2 of the 12 pairs, so P(six) = 1/6.', 'Heads and six is 1 pair out of 12, so its chance is 1/12.'];
    const R2 = ['Each pair is just as likely as any other.', 'The heads row is half of the grid.', 'The six column is one sixth of the grid.', 'And 1/2 × 1/6 = 1/12. When two things don’t affect each other, their chances multiply.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.7);
        op(rowHi, k === 1 ? e : k === 3 ? 0.6 : 0);
        op(colHi, k === 2 ? e : k === 3 ? 0.6 : 0);
        op(cross, k === 3 ? e : 0);
        setText(eq, EQ[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A7-s9: weights stacked, then divided by their total */
  addAnim('fig-A7-s9', () => {
    const g = $('A7s9-g'), r1 = $('A7s9-r1'), r2 = $('A7s9-r2');
    const S = stager('A7s9', 4, [4.4, 4.6, 4.8, 5.8]);
    const BASE = 214, U = 24, H = [4 * U, 2 * U, U];
    const A = H.map((h, i) => ({ x: 110 + i * 90, w: 56, y: BASE - h, h }));
    const B = [{ x: 470, w: 60, y: BASE - H[0], h: H[0] }, { x: 470, w: 60, y: BASE - H[0] - H[1], h: H[1] }, { x: 470, w: 60, y: BASE - H[0] - H[1] - H[2], h: H[2] }];
    const cls = ['f-ice-soft s-ice', 'f-gold-soft s-gold', 'f-heat-soft s-heat'];
    lineEl(g, 's-ink3', 1.2, { x1: 80, y1: BASE, x2: 360, y2: BASE });
    const elab = ['0 J', '1 J', '2 J'].map((s, i) => txt(g, A[i].x + 28, BASE + 16, s, 'lb'));
    const pieces = H.map((h, i) => ({ r: rectEl(g, cls[i], 0, 0, 10, 10, { 'stroke-width': 1.6 }), t: txt(g, 0, 0, '', 'lb-s'), top: txt(g, 0, 0, '', 'lb-s tc-violet') }));
    const jar = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4, d: `M${548} ${BASE} H${556} M${552} ${BASE} V${BASE - 7 * U} M${548} ${BASE - 7 * U} H${556}` }, g);
    const jarT = txt(g, 566, BASE - 3.5 * U, '', 'lb-xl', 'start'), jar0 = txt(g, 562, BASE, '0', 'lb-m', 'start');
    const eq = txt(g, 500, 28, '', 'lb-mth');
    const LAB = [['4', '2', '1'], ['4', '2', '1'], ['4/7', '2/7', '1/7'], ['4/7', '2/7', '1/7']];
    const TOP = ['0.571', '0.286', '0.143'];
    const R1 = ['Weights 4, 2 and 1 for the energies 0, 1 and 2 J.', 'Stack the weights, and they make 4 + 2 + 1 = 7.', 'Divide every piece by 7.', 'The chances are 4/7, 2/7 and 1/7.'];
    const R2 = ['They give the ratio of the chances, but they add up to 7, not 1.', 'Chances must stack up to exactly 1.', 'Now the stack is 4/7 + 2/7 + 1/7 = 7/7 = 1, so C = 1/7.', 'In decimals 0.571, 0.286 and 0.143, still in the ratio 4 : 2 : 1.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const f = k === 0 ? 0 : k === 1 ? S.e(1.4) : k === 2 ? 1 : 1 - S.e(1.4);
        pieces.forEach((p, i) => {
          const x = lerp(A[i].x, B[i].x, f), y = lerp(A[i].y, B[i].y, f), w = lerp(A[i].w, B[i].w, f), h = A[i].h;
          p.r.setAttribute('x', x.toFixed(1)); p.r.setAttribute('y', y.toFixed(1)); p.r.setAttribute('width', w.toFixed(1)); p.r.setAttribute('height', h.toFixed(1));
          setText(p.t, LAB[k][i]); p.t.setAttribute('x', (x + w / 2).toFixed(1)); p.t.setAttribute('y', (y + h / 2).toFixed(1));
          setText(p.top, k === 3 ? TOP[i] : ''); p.top.setAttribute('x', (x + w / 2).toFixed(1)); p.top.setAttribute('y', (y - 12).toFixed(1));
          op(p.top, k === 3 ? sm((S.t - 1.4) / 0.6) : 0);
        });
        elab.forEach(t => op(t, 1 - f));
        const jarOn = k === 1 || k === 2;
        show(jar, jarOn); show(jarT, jarOn); show(jar0, jarOn);
        op(jar, k === 1 ? S.e(1.4) : 1); op(jarT, k === 1 ? S.e(1.4) : 1);
        setText(jarT, k === 2 ? '1' : '7');
        setText(eq, k === 1 ? '4 + 2 + 1 = 7' : k === 2 ? '4/7 + 2/7 + 1/7 = 1' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A7-e1: the average score of a die */
  addAnim('fig-A7-e1', () => {
    const g = $('A7e1-g'), r1 = $('A7e1-r1'), r2 = $('A7e1-r2');
    const S = stager('A7e1', 5, [4.2, 4.6, 5.4, 5.2, 5.8], 'A7-ex1-w');
    const X = v => 100 + (v - 1) * 90, AY = 198;
    lineEl(g, 's-ink3', 1.4, { x1: 70, y1: AY, x2: 580, y2: AY });
    const dice = [], bars = [], bl = [], prod = [];
    for (let v = 1; v <= 6; v++) {
      const d = A7die(g, X(v) - 19, 40, 38); d.set(v); dice.push(d);
      bars.push(rectEl(g, 'f-violet-soft s-violet', X(v) - 17, AY - 2, 34, 0, { 'stroke-width': 1.2 }));
      bl.push(txt(g, X(v), AY - 74, '1/6', 'lb-xs tc-violet'));
      lineEl(g, 's-ink3', 1, { x1: X(v), y1: AY, x2: X(v), y2: AY + 5 });
      txt(g, X(v), AY + 16, String(v), 'lb-m');
      prod.push(txt(g, X(v), AY + 34, v + ' × 1/6', 'lb-xs'));
    }
    const sumT = txt(g, 325, 22, '', 'lb-mth');
    const fulcrum = mk('path', { class: 'f-heat', d: `M${X(3.5)} ${AY + 2} L${X(3.5) - 10} ${AY + 20} L${X(3.5) + 10} ${AY + 20} Z` }, g);
    const fLab = txt(g, X(3.5), AY + 52, 'balance point 3.5', 'lb-xs tc-heat');
    const R1 = ['A fair die has six faces.', 'Each face has chance 1/6.', 'Each score times its chance.', 'Take out the 1/6, giving (1 + 2 + 3 + 4 + 5 + 6) × 1/6 = 21 × 1/6.', '21 ÷ 6 = 3.5'];
    const R2 = ['Each face is equally likely. What is the average score?', 'Six equal chances, and 6 × 1/6 = 1.', '1 × 1/6, 2 × 1/6, 3 × 1/6, 4 × 1/6, 5 × 1/6 and 6 × 1/6, all added up.', 'The six scores add up to 21.', 'Six equal bars balance exactly halfway, at 3.5.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const hb = k === 0 ? 0 : k === 1 ? 60 * S.e(1) : 60;
        bars.forEach(b => { b.setAttribute('y', (AY - 2 - hb).toFixed(1)); b.setAttribute('height', hb.toFixed(1)); });
        bl.forEach(t => op(t, k >= 1 ? (k === 1 ? S.e(1) : 1) : 0));
        prod.forEach((t, i) => op(t, k >= 2 ? (k === 2 ? sm(S.t * 1.4 - i * 0.35) : 1) : 0));
        setText(sumT, k === 3 ? '(1 + 2 + 3 + 4 + 5 + 6) × 1/6 = 21 × 1/6' : k === 4 ? '21 ÷ 6 = 3.5' : '');
        op(sumT, k >= 3 ? S.e(0.8) : 0);
        show(fulcrum, k === 4); show(fLab, k === 4); op(fulcrum, S.e(0.8)); op(fLab, S.e(0.8));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A7-e2: chances in the ratio 4 : 2 : 1, and the average energy */
  addAnim('fig-A7-e2', () => {
    const g = $('A7e2-g'), r1 = $('A7e2-r1'), r2 = $('A7e2-r2');
    const S = stager('A7e2', 6, [4.4, 4.4, 4.8, 4.8, 5.2, 5.8], 'A7-ex2-w');
    const EY = E => 210 - E * 72, BX = 150;
    lineEl(g, 's-ink3', 1.6, { x1: 60, y1: 48, x2: 60, y2: 224 }); lineEl(g, 's-ink3', 1.6, { x1: 130, y1: 48, x2: 130, y2: 224 });
    [0, 1, 2].forEach(E => { lineEl(g, 's-ink2', 3, { x1: 60, y1: EY(E), x2: 130, y2: EY(E), 'stroke-linecap': 'round' }); txt(g, 48, EY(E), E + ' J', 'lb', 'end'); });
    const W = [4, 2, 1], P = ['4/7', '2/7', '1/7'], PD = ['0.571', '0.286', '0.143'];
    const bars = W.map((w, i) => rectEl(g, 'f-violet-soft s-violet', BX, EY(i) - 13, 0, 26, { 'stroke-width': 1.2 }));
    const labs = W.map((w, i) => txt(g, BX, EY(i), '', 'lb-s', 'start'));
    const avg = lineEl(g, 's-gold', 2, { x1: 50, y1: EY(4 / 7), x2: 140, y2: EY(4 / 7), 'stroke-dasharray': '6 4' });
    const avgT = txt(g, BX, EY(4 / 7), 'average 0.571 J', 'lb-xs tc-gold', 'start');
    // the "adds to 1" stack on the right
    const stk = mk('g', {}, g), SB = 214, SU = 24, scls = ['f-ice-soft s-ice', 'f-gold-soft s-gold', 'f-heat-soft s-heat'];
    let yy = SB;
    W.forEach((w, i) => { const h = w * SU; yy -= h; rectEl(stk, scls[i], 572, yy, 54, h, { 'stroke-width': 1.4 }); txt(stk, 599, yy + h / 2, P[i], 'lb-xs tc-ink'); });
    txt(stk, 599, SB + 16, 'adds to 1', 'lb-xs');
    const eq = txt(g, 360, 26, '', 'lb-mth');
    const R1 = ['Energies 0, 1 and 2 J, with chances in the ratio 4 : 2 : 1.', 'The chances are 4C, 2C and C.', '4C + 2C + C = 7C = 1, so C = 1/7.', 'The chances are 4/7, 2/7 and 1/7.', '⟨E⟩ = 0 × 4/7 + 1 × 2/7 + 2 × 1/7 = 4/7 J', '4/7 = 0.571 J'];
    const R2 = ['Find the chances and the average energy.', 'Proportional means a fixed number C times.', 'The chances must add up to 1.', 'That’s 0.571, 0.286 and 0.143, and they stack up to exactly 1.', 'Each energy times its chance, all added up.', 'The average sits below the middle energy 1 J, because 0 J is the most likely.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const grow = k === 0 ? S.e(1.2) : 1;
        bars.forEach((b, i) => { const L = W[i] * 50 * grow; b.setAttribute('width', L.toFixed(1)); labs[i].setAttribute('x', (BX + L + 8).toFixed(1)); });
        labs.forEach((t, i) => setText(t, k === 0 ? String(W[i]) : k <= 2 ? (W[i] === 1 ? 'C' : W[i] + 'C') : k === 4 ? i + ' × ' + P[i] + ' = ' + ['0', '2/7', '2/7'][i] : P[i] + ' = ' + PD[i]));
        show(stk, k >= 3); op(stk, k === 3 ? S.e(1) : 1);
        show(avg, k === 5); show(avgT, k === 5); op(avg, S.e(0.8)); op(avgT, S.e(0.8));
        setText(eq, k === 2 ? '4C + 2C + C = 7C = 1' : k === 4 ? '⟨E⟩ = 0 + 2/7 + 2/7 = 4/7 J' : k === 5 ? '⟨E⟩ = 4/7 = 0.571 J' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A7-e3: two coins and a die */
  addAnim('fig-A7-e3', () => {
    const g = $('A7e3-g'), r1 = $('A7e3-r1'), r2 = $('A7e3-r2');
    const S = stager('A7e3', 5, [4.4, 4.8, 6.6, 4.8, 6], 'A7-ex3-w');
    const X0 = 200, Y0 = 52, CW = 58, CH = 34, rows = ['HH', 'HT', 'TH', 'TT'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) rectEl(g, 'f-surface s-line', X0 + c * CW, Y0 + r * CH, CW, CH, { 'stroke-width': 1.2 });
    const half = rectEl(g, 'f-ice-soft', X0, Y0, 6 * CW, 2 * CH), quarter = rectEl(g, 'f-ice-soft s-ice', X0, Y0, 6 * CW, CH, { 'stroke-width': 1.6 });
    const cell = rectEl(g, 'f-green-soft s-green', X0 + 5 * CW, Y0, CW, CH, { 'stroke-width': 2.4 });
    const nums = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) nums.push(txt(g, X0 + c * CW + CW / 2, Y0 + r * CH + CH / 2, String(r * 6 + c + 1), 'lb-m'));
    rows.forEach((s, r) => txt(g, X0 - 10, Y0 + r * CH + CH / 2, s, 'lb', 'end'));
    for (let c = 0; c < 6; c++) txt(g, X0 + c * CW + CW / 2, Y0 - 12, String(c + 1), 'lb-m');
    txt(g, X0 - 10, Y0 - 12, 'coins', 'lb-xs', 'end'); txt(g, X0 + 3 * CW, Y0 - 32, 'die face', 'lb-xs');
    txt(g, X0, 246, 'H means heads and T means tails', 'lb-xs', 'start');
    const eq = txt(g, X0 + 3 * CW, 214, '', 'lb-mth');
    const R1 = ['Two coins and a die, thrown together.', 'Heads is 1/2 on each coin, and a six is 1/6.', 'Multiply, 1/2 × 1/2 × 1/6.', '1/2 × 1/2 × 1/6 = 1/24', 'Check by counting, 2 × 2 × 6 = 24 results.'];
    const R2 = ['Find the chance of heads, heads and a six.', 'None of the three affects the others.', 'Heads on the first coin keeps half the grid, heads on the second keeps half of that, and a six keeps a sixth of that.', 'About 0.042, a little over 4 in every 100 throws.', 'Only heads, heads, six works, so the chance is 1/24 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, t = S.t;
        const sub = k === 2 ? (t < 2 ? 0 : t < 4 ? 1 : 2) : -1;
        op(half, k === 2 ? (sub === 0 ? sm(t / 0.8) : 0.55) : 0);
        op(quarter, k === 2 ? (sub >= 1 ? sm((t - 2) / 0.8) : 0) : 0);
        op(cell, (k === 2 && sub === 2) ? sm((t - 4) / 0.8) : k >= 3 ? 1 : 0);
        nums.forEach((n, i) => op(n, k === 4 ? sm((t - i * 0.12) / 0.3) : 0));
        setText(eq, k === 1 ? 'P = 1/2 and 1/2 and 1/6' : k === 2 ? (sub === 0 ? '1/2' : sub === 1 ? '1/2 × 1/2 = 1/4' : '1/4 × 1/6 = 1/24') : k === 3 ? '1/2 × 1/2 × 1/6 = 1/24' : k === 4 ? '24 results, and 1 works' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A7-m": {"steps": [[0, 0], [6, 80], [82, 180], [180, 580, 3]], "acts": [{"press": "A7m-b0", "at": 0}, {"press": "A7m-b1", "at": 83}]},
    "fig-A7-s5": {"steps": [[87, 87], [88, 136], [180, 197], [280, 297]]},
    "fig-A7-s7": {"steps": [[87, 87], [88, 103], [172, 187], [256, 271]]},
    "fig-A7-s9": {"steps": [[87, 87], [88, 117], [180, 181], [276, 317]]},
    "fig-A7-e1": {"steps": [[83, 83], [84, 105], [176, 216], [284, 301], [389, 406]]},
    "fig-A7-e2": {"steps": [[87, 87], [88, 105], [176, 193], [272, 293], [369, 386], [473, 490]]},
    "fig-A7-e3": {"steps": [[87, 87], [88, 89], [184, 281], [316, 317], [413, 475]]}
  });
})();
