// The drawings of toolkit lesson A6, "Endless sums that add up". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, axes, bracket, circ, clear, lerp, line, lineEl, mk, op, pos, pressed, rectEl, setAttr, setText, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // true while the figure is playing; when paused or with reduced motion, transitions show their end state
  const A6live = () => { let last = -1e9; return { tick() { last = Drawings.clock; }, on() { return Drawings.clock - last < 150; } }; };
  const A6r = v => String(Number(v.toFixed(2)));
  const A6s = v => { const a = Math.abs(v); return a >= 10 ? String(Number(v.toFixed(2))) : String(Number(v.toFixed(3))); };

  /* fig-A6-m: a square filled by pieces, and the bar 1 + r + r² + … */
  addAnim('fig-A6-m', () => {
    const g = $('A6m-g'), sl = $('A6m-r'), out = $('A6m-ro'), r1 = $('A6m-r1');
    const SX = 60, SY = 44, SW = 180;
    rectEl(g, 'f-panel s-ink3', SX, SY, SW, SW, { 'stroke-width': 1.2 });
    txt(g, SX + SW / 2, 30, 'one whole square', 'lb-xs');
    txt(g, SX + SW / 2, 244, 'each piece takes 1 − r of what is left', 'lb-xs');
    const pieces = mk('g', {}, g);
    const BX = 300, BW = 320, BY = 112, BH = 28;
    txt(g, BX + BW / 2, 88, '1 + r + r² + … added one piece at a time', 'lb-xs');
    rectEl(g, 'track', BX, BY, BW, BH, { rx: 3 });
    const segs = mk('g', {}, g);
    lineEl(g, 's-gold', 2, { x1: BX + BW, y1: BY - 10, x2: BX + BW, y2: BY + BH + 10, 'stroke-dasharray': '4 3' });
    const tgt = txt(g, BX + BW, 182, '', 'lb-s tc-gold', 'end');
    const sum = txt(g, BX, 160, '', 'lb-s', 'start');
    let t = 0, hold = 0, rPrev = -1;
    const MAXN = 16;
    sl.addEventListener('input', () => { t = 0; hold = 0; });
    return {
      step(dt) {
        const r = Number(sl.value);
        if (t < MAXN) t = Math.min(MAXN, t + dt / 0.6);
        else { hold += dt; if (hold > 2.6) { hold = 0; t = 0; } }
        if (r !== rPrev) { rPrev = r; }
      },
      draw() {
        const r = Number(sl.value), S = 1 / (1 - r), sc = BW / S;
        setText(out, 'r = ' + A6r(r));
        const nShow = reduceMotion && t === 0 ? MAXN : Math.floor(t + 1e-9);
        clear(pieces); clear(segs);
        let x = SX, y = SY, w = SW, h = SW, acc = 0;
        for (let k = 0; k < nShow; k++) {
          const newest = k === nShow - 1 && nShow < MAXN;
          const cls = newest ? 'f-heat-soft s-heat' : (k % 2 ? 'f-gold-soft s-ink3' : 'f-ice-soft s-ink3');
          if (k % 2 === 0) { const pw = (1 - r) * w; if (pw * h > 0.4) rectEl(pieces, cls, x, y, pw, h, { 'stroke-width': 0.8 }); x += pw; w *= r; }
          else { const ph = (1 - r) * h; if (ph * w > 0.4) rectEl(pieces, cls, x, y, w, ph, { 'stroke-width': 0.8 }); y += ph; h *= r; }
          const term = Math.pow(r, k), x0 = BX + acc * sc, wd = term * sc;
          if (wd > 0.3) rectEl(segs, newest ? 'f-heat-soft s-heat' : (k % 2 ? 'f-gold-soft s-ink3' : 'f-ice-soft s-ink3'), x0, BY, wd, BH, { 'stroke-width': 0.8 });
          acc += term;
        }
        setText(sum, nShow ? 'sum of the first ' + nShow + (nShow === 1 ? ' term' : ' terms') + ' = ' + acc.toFixed(4) : 'no terms yet');
        setText(tgt, '1 ÷ (1 − r) = ' + A6s(S));
        setText(r1, 'With r = ' + A6r(r) + ' the sum creeps up to 1 ÷ (1 − ' + A6r(r) + ') = ' + A6s(S) + '.');
      }
    };
  });

  /* fig-A6-s4: S and rS, shift and subtract */
  addAnim('fig-A6-s4', () => {
    const g = $('A6s4-g'), r1 = $('A6s4-r1'), r2 = $('A6s4-r2');
    const S = stager('A6s4', 4, [4, 4.6, 5, 5.8]), live = A6live();
    const BW = 64, BH = 38, X = i => 84 + i * 74, Y1 = 40, Y2 = 118;
    const P = ['1', 'r', 'r²', 'r³', 'r⁴', 'r⁵', '…'], V = ['1', '0.5', '0.25', '0.125', '0.0625', '0.03125', ''];
    txt(g, 70, Y1 + BH / 2, 'S =', 'lb-mth', 'end');
    const lab2 = txt(g, 70, Y2 + BH / 2, 'rS =', 'lb-mth', 'end');
    const row1 = P.map((s, i) => {
      const gr = mk('g', {}, g);
      const rc = rectEl(gr, i === 6 ? 'f-surface s-line' : 'f-ice-soft s-ice', X(i), Y1, BW, BH, { rx: 5, 'stroke-width': 1.2 });
      txt(gr, X(i) + BW / 2, Y1 + BH / 2, s, 'lb-mth');
      const v = txt(gr, X(i) + BW / 2, Y1 + BH + 13, V[i], 'lb-xs');
      const strike = lineEl(gr, 's-heat', 2, { x1: X(i) + 6, y1: Y1 + BH - 6, x2: X(i) + BW - 6, y2: Y1 + 6 });
      return { gr, rc, v, strike };
    });
    const row2 = [1, 2, 3, 4, 5, 6].map(i => {
      const gr = mk('g', {}, g);
      rectEl(gr, i === 6 ? 'f-surface s-line' : 'f-gold-soft s-gold', 0, 0, BW, BH, { rx: 5, 'stroke-width': 1.2 });
      const t = txt(gr, BW / 2, BH / 2, P[i], 'lb-mth');
      const strike = lineEl(gr, 's-heat', 2, { x1: 6, y1: BH - 6, x2: BW - 6, y2: 6 });
      return { gr, i, t, strike };
    });
    const res = txt(g, 340, 200, '', 'lb-mth');
    const R1 = ['Here is S = 1 + r + r² + r³ + … written as boxes.', 'Multiply every box by r. Each power goes up by one.', 'Take the bottom row away from the top row.', 'So S × (1 − r) = 1, which gives S = 1 ÷ (1 − r).'];
    const R2 = ['With r = ½ the boxes are worth 1, 0.5, 0.25, 0.125 and so on.', 'So rS = r + r² + r³ + … sits one box to the right, under the matching powers.', 'Every box from r onward is in both rows and cancels. Only the 1 is left, so S − rS = 1.', 'With r = ½, S = 1 ÷ ½ = 2.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, E = d => live.on() ? S.e(d) : 1;
        const mv = k === 1 ? E(1.6) : k > 1 ? 1 : 0;
        row2.forEach(b => {
          const x = lerp(X(b.i - 1), X(b.i), mv), y = lerp(Y1, Y2, mv);
          b.gr.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
          show(b.gr, k >= 1);
          op(b.gr, k >= 2 ? 1 - 0.7 * E(1) : 1);
          show(b.strike, k >= 2 && b.i < 6);
        });
        show(lab2, k >= 1);
        row1.forEach((b, i) => {
          show(b.v, k === 0);
          show(b.strike, k >= 2 && i >= 1 && i < 6);
          op(b.gr, k >= 2 && i >= 1 ? 1 - 0.7 * E(1) : 1);
          setAttr(b.rc, 'class', i === 0 && k >= 2 ? 'f-gold s-gold' : (i === 6 ? 'f-surface s-line' : 'f-ice-soft s-ice'));
        });
        setText(res, k === 2 ? 'S − rS = 1' : k === 3 ? 'S × (1 − r) = 1,  so  S = 1 ÷ (1 − r)' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A6-s6: running totals for r = 0.5, 0.9, 1 and 2 */
  addAnim('fig-A6-s6', () => {
    const g = $('A6s6-g'), r1 = $('A6s6-r1'), r2 = $('A6s6-r2');
    const btns = [0, 1, 2, 3].map(i => $('A6s6-b' + i)), RS = [0.5, 0.9, 1, 2];
    const X = N => 80 + (N - 1) / 29 * 520, Y = v => 230 - v / 12 * 180;
    axes(g, { x0: 70, x1: 610, y0: 230, y1: 46, X, Y,
      xt: [[1, '1'], [5, '5'], [10, '10'], [15, '15'], [20, '20'], [25, '25'], [30, '30']],
      yt: [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12']] });
    txt(g, 340, 262, 'number of terms added', 'lb-xs');
    txt(g, 70, 34, 'running total', 'lb-xs', 'start');
    const lim = lineEl(g, 's-gold', 1.6, { x1: 70, x2: 610, 'stroke-dasharray': '5 4' });
    const limL = txt(g, 604, 0, '', 'lb-s tc-gold', 'end');
    const dots = []; for (let N = 1; N <= 30; N++) dots.push(circ(g, 'f-ice', X(N), 230, 3.6));
    const off = arrowEl(g, 'heat', 2, 9), offL = txt(g, 0, 58, 'off the chart', 'lb-xs tc-heat', 'start');
    let mode = 0, t = 0, hold = 0, demo = !reduceMotion;
    const setMode = i => { mode = i; pressed(btns, i); t = 0; hold = 0; };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const SN = (r, N) => r === 1 ? N : (1 - Math.pow(r, N)) / (1 - r);
    const R1 = ['With r = 0.5 the totals level off at 2.', 'With r = 0.9 the totals creep up to 10.', 'With r = 1 the totals are 1, 2, 3, … and never level off.', 'With r = 2 the totals are 1, 3, 7, 15, … and explode.'];
    const R2 = ['The first N terms add to (1 − 0.5ᴺ) ÷ 0.5, and 0.5ᴺ shrinks to almost nothing.', '0.9ᴺ shrinks slowly, so it takes many terms to get close to 10.', 'The formula would divide by 1 − 1 = 0, which makes no sense.', 'The formula would give 1 ÷ (1 − 2) = −1, which is nonsense. The trick only works when r is between 0 and 1.'];
    return {
      step(dt) {
        if (t < 30) t = Math.min(30, t + dt / 0.12);
        else { hold += dt; if (hold > 2.4) { hold = 0; t = 0; if (demo) setMode((mode + 1) % 4); } }
      },
      draw() {
        const r = RS[mode], n = reduceMotion && t === 0 ? 30 : Math.floor(t + 1e-9);
        let offN = 0;
        dots.forEach((d, i) => {
          const N = i + 1, v = SN(r, N);
          if (N > n || v > 12) { show(d, false); if (N <= n && v > 12 && !offN) offN = N; return; }
          show(d, true); pos(d, X(N), Y(v));
        });
        show(lim, r < 1); show(limL, r < 1);
        if (r < 1) { const L = 1 / (1 - r); line(lim, 70, Y(L), 610, Y(L)); limL.setAttribute('y', (Y(L) - 12).toFixed(1)); setText(limL, 'closes in on ' + A6s(L)); }
        show(off.g, offN > 0); show(offL, offN > 0);
        if (offN) { off.set(X(offN), 92, X(offN), 52); offL.setAttribute('x', (X(offN) + 10).toFixed(1)); }
        setText(r1, R1[mode]); setText(r2, R2[mode]);
      }
    };
  });

  /* fig-A6-s10: the staircase that adds up Q */
  addAnim('fig-A6-s10', () => {
    const g = $('A6s10-g'), r1 = $('A6s10-r1'), r2 = $('A6s10-r2');
    const S = stager('A6s10', 4, [4.8, 5, 5.2, 6]), live = A6live();
    const TW = 60, TH = 30, CX = k => 120 + (k - 1) * 72, RY = i => 34 + (i - 1) * 38;
    const tiles = [];
    for (let i = 1; i <= 5; i++) for (let k = i; k <= 6; k++) {
      const gr = mk('g', {}, g);
      const rc = rectEl(gr, 'f-ice-soft s-ice', CX(k), RY(i), TW, TH, { rx: 4, 'stroke-width': 1 });
      txt(gr, CX(k) + TW / 2, RY(i) + TH / 2, 'r' + (k > 1 ? supS(k) : ''), 'lb-mth');
      tiles.push({ i, k, gr, rc });
    }
    const dots = [1, 2, 3, 4, 5].map(i => txt(g, 556, RY(i) + TH / 2, '…', 'lb-mth', 'start'));
    const rowL = [1, 2, 3, 4, 5].map(i => txt(g, 576, RY(i) + TH / 2, '= r' + (i > 1 ? supS(i) : '') + ' ÷ (1 − r)', 'lb-xs tc-gold', 'start'));
    const colL = [1, 2, 3, 4, 5, 6].map(k => txt(g, CX(k) + TW / 2, 238, (k > 1 ? k : '') + 'r' + (k > 1 ? supS(k) : ''), 'lb-mth tc-ice'));
    const plus = [1, 2, 3, 4, 5].map(k => txt(g, CX(k) + TW + 6, 238, '+', 'lb-mth'));
    const tl = txt(g, 82, 238, 'Q =', 'lb-mth', 'end');
    const fin = txt(g, 340, 266, 'Q = (r + r² + r³ + …) ÷ (1 − r) = r ÷ (1 − r)²', 'lb-mth tc-gold');
    const R1 = ['Stack the tiles so that column k holds k copies of rᵏ.', 'Now add the same tiles across the rows instead.', 'Each row is an endless sum that starts at a power of r.', 'Add the rows. Q = (r + r² + r³ + …) ÷ (1 − r).'];
    const R2 = ['Adding down the columns gives Q = r + 2r² + 3r³ + …', 'Row 1 is r + r² + r³ + …, row 2 starts at r², row 3 at r³, and so on.', 'Take out each row’s first term and use (5). Row 1 adds to r ÷ (1 − r), row 2 to r² ÷ (1 − r), row 3 to r³ ÷ (1 − r), and so on.', 'The bracket is r ÷ (1 − r) by (7) once more, so Q = r ÷ (1 − r)².'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, on = live.on();
        tiles.forEach(tl_ => {
          let o = 1;
          if (k === 0 && on) o = sm((S.t - (tl_.k - 1) * 0.45 - (tl_.i - 1) * 0.08) / 0.4);
          op(tl_.gr, o);
          let cls = 'f-ice-soft s-ice';
          if (k === 1) { const cur = on ? Math.min(5, 1 + Math.floor(S.t / 0.8)) : 5; if (tl_.i <= cur) cls = tl_.i === cur ? 'f-gold s-gold' : 'f-gold-soft s-gold'; }
          if (k >= 2) cls = tl_.i % 2 ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice';
          setAttr(tl_.rc, 'class', cls);
        });
        dots.forEach(d => show(d, k >= 1));
        rowL.forEach((l, i) => { show(l, k >= 2); op(l, k === 2 && on ? sm((S.t - i * 0.5) / 0.5) : 1); });
        colL.forEach(l => { show(l, true); op(l, k === 3 ? 0.35 : 1); });
        plus.forEach(p => op(p, k === 3 ? 0.35 : 1)); op(tl, k === 3 ? 0.35 : 1);
        show(fin, k === 3); if (k === 3) op(fin, on ? S.e(0.8) : 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A6-e1: S and Q for r = 1/2 */
  addAnim('fig-A6-e1', () => {
    const g = $('A6e1-g'), r1 = $('A6e1-r1'), r2 = $('A6e1-r2');
    const S = stager('A6e1', 5, [4, 4.4, 5.8, 4.4, 5.8], 'A6-ex1-w'), live = A6live();
    const X = v => 90 + v * 250, YS = 70, YT = 160, BH = 28;
    txt(g, 74, YS + BH / 2, 'S', 'lb-mth', 'end'); txt(g, 74, YT + BH / 2, 'Q', 'lb-mth', 'end');
    rectEl(g, 'track', X(0), YS, 500, BH, { rx: 3 }); rectEl(g, 'track', X(0), YT, 500, BH, { rx: 3 });
    lineEl(g, 's-ink3', 1, { x1: X(0), y1: 214, x2: X(2), y2: 214 });
    [0, 0.5, 1, 1.5, 2].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: 214, x2: X(v), y2: 218 }); txt(g, X(v), 230, String(v), 'lb-m'); });
    const tgt = lineEl(g, 's-gold', 2, { x1: X(2), y1: 50, x2: X(2), y2: 204, 'stroke-dasharray': '5 4' });
    const tgtL = txt(g, X(2), 38, '2', 'lb-s tc-gold');
    const sG = mk('g', {}, g), tG = mk('g', {}, g);
    const sTerms = [], tTerms = [];
    for (let k = 0; k < 12; k++) sTerms.push(Math.pow(0.5, k));
    for (let k = 1; k <= 12; k++) tTerms.push(k * Math.pow(0.5, k));
    const mkSegs = (grp, terms, y, c1, c2) => { let acc = 0; return terms.map((v, i) => { const r = rectEl(grp, i % 2 ? c2 : c1, X(acc), y, Math.max(0.6, v * 250), BH, { 'stroke-width': 0.8 }); acc += v; return r; }); };
    const sSeg = mkSegs(sG, sTerms, YS, 'f-ice s-ink3', 'f-ice-soft s-ink3'), tSeg = mkSegs(tG, tTerms, YT, 'f-gold s-ink3', 'f-gold-soft s-ink3');
    const sTot = txt(g, X(2) + 12, YS + BH / 2, '', 'lb-m', 'start'), tTot = txt(g, X(2) + 12, YT + BH / 2, '', 'lb-m', 'start');
    const sNote = txt(g, X(0), YS - 14, '', 'lb-xs', 'start'), tNote = txt(g, X(0), YT - 14, '', 'lb-xs', 'start');
    const R1 = ['Take r = ½.', 'S = 1 ÷ (1 − ½) = 1 ÷ ½ = 2.', 'Adding gives 1.9375 after 5 terms and 1.998 after 10.', 'Q = ½ ÷ (1 − ½)² = ½ ÷ ¼ = 2.', 'Adding gives 1.781 after 5 terms and 1.988 after 10.'];
    const R2 = ['Find S = 1 + r + r² + … and Q = r + 2r² + 3r³ + … Follow the working below.', 'So the S bar should end at the dashed line at 2.', 'It closes in on 2, just as the formula says.', 'The Q bar should end at 2 as well.', 'Q creeps up more slowly than S, but it closes in on 2 too.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k;
        const grow = () => live.on() ? Math.min(10, Math.floor(S.t / 0.42) + 1) : 10;
        const ns = k < 2 ? 0 : k === 2 ? grow() : 10;
        const nT = k < 4 ? 0 : grow();
        sSeg.forEach((r, i) => show(r, i < ns)); tSeg.forEach((r, i) => show(r, i < nT));
        const sAcc = sTerms.slice(0, ns).reduce((a, b) => a + b, 0), tAcc = tTerms.slice(0, nT).reduce((a, b) => a + b, 0);
        setText(sTot, ns ? sAcc.toFixed(4) : ''); setText(tTot, nT ? tAcc.toFixed(4) : '');
        setText(sNote, ns ? 'sum of the first ' + ns + ' terms' : (k >= 1 ? 'S should end at 2' : ''));
        setText(tNote, nT ? 'sum of the first ' + nT + ' terms' : (k >= 3 ? 'Q should end at 2' : ''));
        show(tgt, k >= 1); show(tgtL, k >= 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A6-e2: r = 0.9, the running total passes 9.9 at term 44 */
  addAnim('fig-A6-e2', () => {
    const g = $('A6e2-g'), r1 = $('A6e2-r1'), r2 = $('A6e2-r2');
    const S = stager('A6e2', 6, [4, 4.4, 5.4, 5, 6.4, 5.6], 'A6-ex2-w'), live = A6live();
    const SN = N => 10 * (1 - Math.pow(0.9, N));
    // main plot, N = 1..50
    const X = N => 80 + (N - 1) / 49 * 290, Y = v => 220 - v / 10.4 * 170;
    axes(g, { x0: 70, x1: 376, y0: 220, y1: 40, X, Y, xt: [[1, '1'], [10, '10'], [20, '20'], [30, '30'], [40, '40'], [50, '50']], yt: [[0, '0'], [5, '5'], [10, '10']] });
    txt(g, 223, 250, 'number of terms added', 'lb-xs');
    txt(g, 70, 28, 'running total', 'lb-xs', 'start');
    const lim = lineEl(g, 's-gold', 1.6, { x1: 70, y1: Y(10), x2: 376, y2: Y(10), 'stroke-dasharray': '5 4' });
    const md = []; for (let N = 1; N <= 50; N++) md.push(circ(g, 'f-ice', X(N), Y(SN(N)), 2.6));
    const l10 = txt(g, X(10) + 4, Y(SN(10)) - 12, '6.51', 'lb-xs', 'start'), l20 = txt(g, X(20) + 6, Y(SN(20)) + 14, '8.78', 'lb-xs', 'start');
    // zoom panel near 9.9, N = 40..46
    const ZX = N => 452 + (N - 40) / 6 * 176, ZY = v => 210 - (v - 9.86) / 0.06 * 160;
    const zoom = mk('g', {}, g);
    rectEl(zoom, 'f-surface s-line', 430, 44, 220, 172, { 'stroke-width': 1 });
    txt(zoom, 540, 30, 'zoom near 9.9, terms 41 to 45', 'lb-xs');
    const z99 = lineEl(zoom, 's-heat', 1.6, { x1: 430, y1: ZY(9.9), x2: 650, y2: ZY(9.9), 'stroke-dasharray': '5 4' });
    const z99L = txt(zoom, 424, ZY(9.9), '9.9', 'lb-m tc-heat', 'end');
    const zd = []; for (let N = 41; N <= 46; N++) { const v = SN(N); if (v <= 9.92) zd.push({ N, c: circ(zoom, 'f-ice', ZX(N), ZY(v), 4.5), l: txt(zoom, ZX(N), ZY(v) + (N === 44 ? -14 : 15), String(N), 'lb-xs') }); }
    const z43 = txt(zoom, ZX(43) + 12, ZY(SN(43)), '9.892', 'lb-m tc-heat', 'start'), z44 = txt(zoom, ZX(44) - 10, ZY(SN(44)) - 18, '9.903', 'lb-m tc-green', 'end');
    const R1 = ['Take r = 0.9.', 'S = 1 ÷ (1 − 0.9) = 1 ÷ 0.1 = 10.', 'The first N terms add to 10 × (1 − 0.9ᴺ).', 'To pass 9.9 we need 0.9ᴺ below 0.01.', '0.9⁴³ = 0.0108 is too big, but 0.9⁴⁴ = 0.0097 is small enough.', 'So it takes 44 terms.'];
    const R2 = ['Find S, and how many terms it takes for the total to pass 9.9.', 'The totals will close in on the dashed line at 10.', 'After 10 terms the total is 6.51, after 20 terms 8.78.', '10 × (1 − 0.9ᴺ) > 9.9 means 1 − 0.9ᴺ > 0.99, so 0.9ᴺ < 0.01.', 'Term 43 brings the total to 9.892, term 44 to 9.903.', 'When r is close to 1 the terms shrink slowly, so the total creeps up slowly.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, on = live.on();
        let n = 0;
        if (k === 2) n = on ? Math.min(20, Math.floor(S.t / 0.16) + 1) : 20;
        else if (k === 3) n = 20;
        else if (k === 4) n = on ? Math.min(44, 20 + Math.floor(S.t / 0.12)) : 44;
        else if (k === 5) n = 44;
        md.forEach((d, i) => { show(d, i < n); setAttr(d, 'class', (i + 1 === 43 || i + 1 === 44) && k >= 4 ? (i + 1 === 44 ? 'f-green' : 'f-heat') : 'f-ice'); });
        show(lim, k >= 1);
        show(l10, n >= 10 && k <= 3); show(l20, n >= 20 && k <= 3);
        show(zoom, k >= 3);
        zd.forEach(z => { const vis = k >= 4 && z.N <= n; show(z.c, vis); show(z.l, vis); setAttr(z.c, 'class', z.N === 44 ? 'f-green' : z.N === 43 ? 'f-heat' : 'f-ice'); });
        show(z43, k >= 4 && n >= 43); show(z44, k >= 4 && n >= 44);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A6-e3: the ratio r = e^-1 */
  addAnim('fig-A6-e3', () => {
    const g = $('A6e3-g'), r1 = $('A6e3-r1'), r2 = $('A6e3-r2');
    const S = stager('A6e3', 6, [4, 4.4, 5.2, 5.2, 5.4, 6.4], 'A6-ex3-w'), live = A6live();
    const r = Math.exp(-1), B = 196, K = 120;
    const XS = k => 70 + k * 38, XT = k => 380 + (k - 1) * 38, W = 26;
    lineEl(g, 's-ink3', 1, { x1: 50, y1: B, x2: 318, y2: B }); lineEl(g, 's-ink3', 1, { x1: 360, y1: B, x2: 628, y2: B });
    txt(g, 184, 52, 'terms of S, rᵏ', 'lb-xs'); const tLab = txt(g, 494, 118, 'terms of Q, k × rᵏ', 'lb-xs');
    const sv = [], tv = [];
    for (let k = 0; k <= 6; k++) sv.push(Math.pow(r, k));
    for (let k = 1; k <= 7; k++) tv.push(k * Math.pow(r, k));
    const fmt3 = v => v >= 1 ? '1' : v.toFixed(3).replace(/^0/, '');
    const sb = sv.map((v, k) => { txt(g, XS(k), B + 12, String(k), 'lb-m'); return { r: rectEl(g, 'f-ice s-ice', XS(k) - W / 2, B - v * K, W, v * K, { 'stroke-width': 1 }), l: txt(g, XS(k), B - v * K - 9, fmt3(v), 'lb-xs') }; });
    const tb = tv.map((v, i) => { txt(g, XT(i + 1), B + 12, String(i + 1), 'lb-m'); return { r: rectEl(g, 'f-gold s-gold', XT(i + 1) - W / 2, B - v * K, W, v * K, { 'stroke-width': 1 }), l: txt(g, XT(i + 1), B - v * K - 9, fmt3(v), 'lb-xs') }; });
    const sT = txt(g, 184, 234, 'S = 1.582', 'lb-s'), tT = txt(g, 494, 234, 'Q = 0.921', 'lb-s');
    const top = txt(g, 340, 26, '', 'lb-s');
    const R1 = ['Take r = e⁻¹, the number from Toolkit A5.', 'r = e⁻¹ = 1 ÷ 2.71828 = 0.3679.', 'S = 1 ÷ (1 − 0.3679) = 1 ÷ 0.6321 = 1.582.', 'Q = 0.3679 ÷ 0.6321² = 0.3679 ÷ 0.3996 = 0.921.', 'Q ÷ S = 0.921 ÷ 1.582 = 0.582, the same as r ÷ (1 − r).', 'With r = e⁻ˣ, r + r² + r³ + … = e⁻ˣ ÷ (1 − e⁻ˣ) = 1 ÷ (eˣ − 1).'];
    const R2 = ['Find S, Q and Q ÷ S.', 'Each term is about 37% of the one before.', 'The bars 1, 0.368, 0.135, 0.050, … add up to 1.582.', 'The bars 0.368, 0.271, 0.149, 0.073, … add up to 0.921.', 'Lesson 10 uses this ratio. When a ladder step is kT, the average energy is 0.582 of a step.', 'Here x = 1, so 0.368 + 0.135 + 0.050 + … = 1 ÷ (e − 1) = 0.582 again. Lesson 17 uses this.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, on = live.on();
        sb.forEach((b, i) => { const vis = k >= 2; show(b.r, vis); show(b.l, vis); if (vis) { const f = k === 2 && on ? sm((S.t - i * 0.3) / 0.5) : 1; const h = sv[i] * K * f; b.r.setAttribute('y', (B - h).toFixed(1)); b.r.setAttribute('height', h.toFixed(1)); }
          setAttr(b.r, 'class', k === 5 && i >= 1 ? 'f-heat s-heat' : 'f-ice s-ice'); op(b.r, k === 5 && i === 0 ? 0.35 : 1); });
        tb.forEach((b, i) => { const vis = k >= 3; show(b.r, vis); show(b.l, vis); if (vis) { const f = k === 3 && on ? sm((S.t - i * 0.3) / 0.5) : 1; const h = tv[i] * K * f; b.r.setAttribute('y', (B - h).toFixed(1)); b.r.setAttribute('height', h.toFixed(1)); } op(b.r, k === 5 ? 0.35 : 1); });
        show(tLab, k >= 3);
        show(sT, k >= 2); show(tT, k >= 3);
        setText(top, k === 0 ? '' : k <= 3 ? 'r = e⁻¹ = 0.3679' : k === 4 ? 'Q ÷ S = 0.582' : 'r + r² + r³ + … = 1 ÷ (e − 1) = 0.582');
        setAttr(top, 'class', k >= 4 ? 'lb-s tc-heat' : 'lb-s');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A6-m": {"steps": [[0, 0], [11, 120], [122, 229], [240, 373], [382, 561, 2]], "acts": [{"turn": "A6m-r", "at": 123, "to": 134, "goal": 0.2}, {"turn": "A6m-r", "at": 243, "to": 254, "goal": 0.7}, {"turn": "A6m-r", "at": 383, "to": 394, "goal": 0.9}]},
    "fig-A6-s4": {"steps": [[79, 79], [80, 112], [172, 193], [272, 293]]},
    "fig-A6-s6": {"steps": [[0, 0], [2, 72], [120, 193], [240, 272], [360, 371]]},
    "fig-A6-s10": {"steps": [[95, 95], [96, 161], [196, 247], [300, 317]]},
    "fig-A6-e1": {"steps": [[79, 79], [80, 81], [168, 245], [284, 285], [373, 449]]},
    "fig-A6-e2": {"steps": [[79, 79], [80, 81], [168, 230], [276, 277], [377, 435]]},
    "fig-A6-e3": {"steps": [[79, 79], [80, 81], [168, 213], [272, 319], [376, 378], [484, 486]]}
  });
})();
