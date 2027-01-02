// The drawings of lesson Q2, "Turning Ising into QUBO, and back". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, circ, lerp, line, lineEl, minus, mk, op, pathEl, pos, pressed, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager;

  // number with a real minus sign and at most 2 decimals
  const Q2f = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const Q2p = v => (Math.round(v * 100) < 0 ? '(' + Q2f(v) + ')' : Q2f(v));
  const SUB = '₁₂₃₄';
  // a spin is a circle with an arrow inside; up is blue, down is grey (the shared look of I1 to Q4)
  const Q2spin = (g, x, y, r) => {
    const gr = mk('g', {}, g);
    const c = circ(gr, 'f-ice-soft s-ice', x, y, r, { 'stroke-width': 2 });
    const a = mk('path', { class: 'f-ice' }, gr);
    const o = { g: gr, set(s) {
      const k = s > 0 ? -1 : 1, sw = r * 0.12, hw = r * 0.4, tip = y + k * r * 0.68, base = y + k * r * 0.02, tail = y - k * r * 0.6;
      const P = [[x - sw, tail], [x + sw, tail], [x + sw, base], [x + hw, base], [x, tip], [x - hw, base], [x - sw, base]];
      a.setAttribute('d', 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z');
      setAttr(c, 'class', s > 0 ? 'f-ice-soft s-ice' : 'f-panel s-ink2'); setAttr(a, 'class', s > 0 ? 'f-ice' : 'f-ink2');
      return o; } };
    return o.set(1);
  };
  // a bond between two spins: ok = happy (green), bad = unhappy (orange dashes), hl = highlighted (gold), ice, off
  const Q2bond = (g, x1, y1, x2, y2) => {
    const ln = lineEl(g, 's-dot', 2.5, { x1, y1, x2, y2, 'stroke-linecap': 'round' });
    return { ln, set(st) {
      setAttr(ln, 'class', st === 'ok' ? 's-green' : st === 'bad' ? 's-heat' : st === 'hl' ? 's-gold' : st === 'ice' ? 's-ice' : 's-dot');
      setAttr(ln, 'stroke-dasharray', st === 'bad' ? '7 5' : 'none'); setAttr(ln, 'stroke-width', st === 'off' ? 2 : 3.5); } };
  };
  // a small label sitting on a link, with a background so the line passes behind it
  const Q2tag = (g, x, y, cls, bg) => {
    const gr = mk('g', {}, g);
    const b = rectEl(gr, bg || 'f-surface', x - 14, y - 9, 28, 18, { rx: 4 });
    const t = txt(gr, x, y, '', cls || 'lb-m tc-ink');
    return { g: gr, set(v) { setText(t, v); const w = Math.max(22, v.length * 7.6 + 8); setAttr(b, 'x', (x - w / 2).toFixed(1)); setAttr(b, 'width', w.toFixed(1)); } };
  };
  // the QUBO table: n by n boxes, the lower triangle left empty
  const Q2table = (g, x0, y0, n, c) => {
    const cells = [];
    for (let i = 0; i < n; i++) {
      txt(g, x0 + c * i + c / 2, y0 - 12, 'x' + SUB[i], 'lb');
      txt(g, x0 - 13, y0 + c * i + c / 2, 'x' + SUB[i], 'lb');
      const row = [];
      for (let j = 0; j < n; j++) {
        const r = rectEl(g, j >= i ? 'f-surface s-line' : 'f-panel s-line', x0 + c * j, y0 + c * i, c, c, { 'stroke-width': 1 });
        row.push({ r, t: txt(g, x0 + c * j + c / 2, y0 + c * i + c / 2, j >= i ? '' : '0', j >= i ? 'lb-m tc-ink' : 'lb-m tc-ink3'), up: j >= i });
      }
      cells.push(row);
    }
    return cells;
  };
  const arr = s => s.map(v => (v > 0 ? '↑' : '↓')).join('');
  const bits = s => s.map(v => (v > 0 ? '1' : '0')).join('');

  /* fig-Q2-m: the converter */
  addAnim('fig-Q2-m', () => {
    const g = $('Q2m-g'), r1 = $('Q2m-r1'), r2 = $('Q2m-r2');
    const ids = ['j12', 'j13', 'j23', 'h1', 'h2', 'h3'], sl = {}, out = {};
    ids.forEach(k => { sl[k] = $('Q2m-' + k); out[k] = $('Q2m-' + k + 'o'); });
    const bN = [$('Q2m-n2'), $('Q2m-n3')], opt3 = [$('Q2m-o13'), $('Q2m-o23'), $('Q2m-o3')];
    txt(g, 105, 18, 'Ising, minus-sign form', 'lb-s'); txt(g, 105, 36, 'J on each link, h by each spin', 'lb-xs');
    txt(g, 302, 18, 'QUBO table', 'lb-s');
    txt(g, 529, 18, 'every arrangement', 'lb-s');
    const HY = 44;
    [['spins', 410], ['bits', 452], ['E Ising', 506], ['E QUBO', 566], ['E QUBO + C', 634]].forEach(([s, x]) => txt(g, x, HY, s, 'lb-xs'));
    lineEl(g, 's-line', 1, { x1: 386, y1: HY + 11, x2: 674, y2: HY + 11 });
    const modes = [2, 3].map(n => {
      const gr = mk('g', {}, g);
      const P = n === 2 ? [[50, 140], [160, 140]] : [[45, 205], [165, 205], [105, 100]];
      const L = n === 2 ? [[0, 1]] : [[0, 1], [0, 2], [1, 2]];
      const bonds = L.map(([a, b]) => Q2bond(gr, P[a][0], P[a][1], P[b][0], P[b][1]));
      const tags = L.map(([a, b]) => Q2tag(gr, (P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2));
      const spins = P.map(([x, y]) => Q2spin(gr, x, y, 16));
      const hl = P.map(([x, y], i) => txt(gr, x, n === 3 && i === 2 ? y - 33 : y + 34, '', 'lb-xs tc-ink'));
      const cells = Q2table(gr, 240, 66, n, 42);
      const cT = txt(gr, 240 + 21 * n, 66 + 42 * n + 26, '', 'lb-s tc-gold');
      const hlRow = rectEl(gr, 'f-gold-soft', 386, 0, 288, 22, { rx: 5 });
      const rows = [];
      for (let k = 0; k < (1 << n); k++) {
        const s = []; for (let i = 0; i < n; i++) s.push((k >> (n - 1 - i)) & 1 ? -1 : 1);
        const y = n === 2 ? 78 + 30 * k : 70 + 24 * k;
        rows.push({ s, y, tI: txt(gr, 506, y, '', 'lb-m tc-gold'), tQ: txt(gr, 566, y, '', 'lb-m'), tC: txt(gr, 634, y, '', 'lb-m tc-gold') });
        txt(gr, 410, y, arr(s), 'lb-m tc-ink'); txt(gr, 452, y, bits(s), 'lb-m');
      }
      return { n, gr, L, bonds, tags, spins, hl, cells, cT, hlRow, rows };
    });
    let n = 2, row = 0, tRow = 0;
    const setN = k => { n = k; pressed(bN, k - 2); opt3.forEach(o => { o.hidden = k === 2; }); row = 0; tRow = 0; };
    bN.forEach((b, i) => b.addEventListener('click', () => setN(i + 2)));
    return {
      step(dt) { tRow += dt; if (tRow > 1.9) { tRow = 0; row = (row + 1) % (1 << n); } },
      draw() {
        const v = {}; ids.forEach(k => { v[k] = Number(sl[k].value); setText(out[k], Q2f(v[k])); });
        const M = modes[n - 2];
        show(modes[0].gr, n === 2); show(modes[1].gr, n === 3);
        const J = n === 2 ? [v.j12] : [v.j12, v.j13, v.j23], h = n === 2 ? [v.h1, v.h2] : [v.h1, v.h2, v.h3];
        const Q = []; for (let i = 0; i < n; i++) Q.push(new Array(n).fill(0));
        M.L.forEach(([a, b], li) => { Q[a][b] = -4 * J[li]; Q[a][a] += 2 * J[li]; Q[b][b] += 2 * J[li]; });
        for (let i = 0; i < n; i++) Q[i][i] += -2 * h[i];
        const C = h.reduce((p, q) => p + q, 0) - J.reduce((p, q) => p + q, 0);
        const eI = s => -M.L.reduce((p, [a, b], li) => p + J[li] * s[a] * s[b], 0) - h.reduce((p, hv, i) => p + hv * s[i], 0);
        const eQ = x => { let e = 0; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) e += Q[i][j] * x[i] * x[j]; return e; };
        const cur = M.rows[row], xs = cur.s.map(q => (q > 0 ? 1 : 0));
        M.spins.forEach((sp, i) => sp.set(cur.s[i]));
        M.bonds.forEach((b, li) => { const [a, c] = M.L[li]; b.set(J[li] === 0 ? 'off' : J[li] * cur.s[a] * cur.s[c] > 0 ? 'ok' : 'bad'); });
        M.tags.forEach((t, li) => t.set(Q2f(J[li])));
        M.hl.forEach((t, i) => setText(t, 'h' + SUB[i] + ' = ' + Q2f(h[i])));
        for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { const c = M.cells[i][j]; setText(c.t, Q2f(Q[i][j])); setAttr(c.r, 'class', xs[i] && xs[j] ? 'f-gold-soft s-gold' : 'f-surface s-line'); }
        setText(M.cT, 'C = ' + Q2f(C));
        M.rows.forEach(r => { const x = r.s.map(q => (q > 0 ? 1 : 0)), ei = eI(r.s), eq = eQ(x); setText(r.tI, Q2f(ei)); setText(r.tQ, Q2f(eq)); setText(r.tC, Q2f(eq + C) + (Math.abs(eq + C - ei) < 1e-9 ? ' ✔' : ' ✘')); });
        setAttr(M.hlRow, 'y', (cur.y - 11).toFixed(1));
        if (n === 2) setText(r1, 'Q₁₂ = −4J₁₂ = ' + Q2f(Q[0][1]) + ', Q₁₁ = ' + Q2f(Q[0][0]) + ', Q₂₂ = ' + Q2f(Q[1][1]) + ', and C = ' + Q2f(C) + '.');
        else { const qs = M.L.map(([a, b]) => 'Q' + SUB[a] + SUB[b] + ' = ' + Q2f(Q[a][b])); for (let i = 0; i < n; i++) qs.push('Q' + SUB[i] + SUB[i] + ' = ' + Q2f(Q[i][i])); setText(r1, qs.join(', ') + ', and C = ' + Q2f(C) + '.'); }
        const ei = eI(cur.s), eq = eQ(xs);
        setText(r2, 'Row ' + arr(cur.s) + ' ↔ ' + xs.join('') + ' has E Ising = ' + Q2f(ei) + ', and E QUBO + C = ' + Q2f(eq) + ' + ' + Q2p(C) + ' = ' + Q2f(eq + C) + ' ✔');
      }
    };
  });

  /* fig-Q2-s1: up ↔ 1 and down ↔ 0, so s = 2x − 1 */
  addAnim('fig-Q2-s1', () => {
    const g = $('Q2s1-g'), r1 = $('Q2s1-r1'), r2 = $('Q2s1-r2');
    const S = stager('Q2s1', 5, [4.4, 4.8, 4.8, 4.6, 6.6]);
    const X = v => 250 + v * 92, LY = [52, 122, 192], NAMES = ['bit x', '2x', 's = 2x − 1'];
    LY.forEach((y, i) => {
      lineEl(g, 's-ink3', 1.2, { x1: X(-1.4), y1: y, x2: X(2.4), y2: y });
      [-1, 0, 1, 2].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: y - 4, x2: X(v), y2: y + 4 }); txt(g, X(v), y + 17, i === 2 && v === 1 ? '+1' : Q2f(v), 'lb-m'); });
      txt(g, 18, y, NAMES[i], 'lb-s', 'start');
    });
    pathEl(g, 's-line', 1.4, { d: `M${X(0)} ${LY[0]} L${X(0)} ${LY[1]} L${X(-1)} ${LY[2]}`, 'stroke-dasharray': '3 4' });
    pathEl(g, 's-line', 1.4, { d: `M${X(1)} ${LY[0]} L${X(2)} ${LY[1]} L${X(1)} ${LY[2]}`, 'stroke-dasharray': '3 4' });
    const aD1 = arrowEl(g, 'gold', 2, 9).set(492, LY[0] + 10, 492, LY[1] - 10), aD2 = arrowEl(g, 'gold', 2, 9).set(492, LY[1] + 10, 492, LY[2] - 10);
    const aU1 = arrowEl(g, 'green', 2, 9).set(492, LY[1] - 10, 492, LY[0] + 10), aU2 = arrowEl(g, 'green', 2, 9).set(492, LY[2] - 10, 492, LY[1] + 10);
    const tD1 = txt(g, 502, (LY[0] + LY[1]) / 2, '× 2', 'lb-m tc-gold', 'start'), tD2 = txt(g, 502, (LY[1] + LY[2]) / 2, '− 1', 'lb-m tc-gold', 'start');
    const tU1 = txt(g, 502, (LY[0] + LY[1]) / 2, '÷ 2', 'lb-m tc-green', 'start'), tU2 = txt(g, 502, (LY[1] + LY[2]) / 2, '+ 1', 'lb-m tc-green', 'start');
    Q2spin(g, 600, 70, 16).set(1); txt(g, 600, 102, 'up ↔ 1', 'lb-xs tc-ink');
    Q2spin(g, 600, 158, 16).set(-1); txt(g, 600, 190, 'down ↔ 0', 'lb-xs tc-ink');
    const d1 = circ(g, 'f-ice s-ice', X(1), LY[0], 8, { 'stroke-width': 2 }), d0 = circ(g, 'f-surface s-ink3', X(0), LY[0], 8, { 'stroke-width': 2.6 });
    const c1 = txt(g, X(1), LY[2] - 22, '✔', 'lb-s tc-green'), c0 = txt(g, X(-1), LY[2] - 22, '✔', 'lb-s tc-green');
    const P1 = [[X(1), LY[0]], [X(2), LY[1]], [X(1), LY[2]]], P0 = [[X(0), LY[0]], [X(0), LY[1]], [X(-1), LY[2]]];
    const at = (P, a, b, f) => [lerp(P[a][0], P[b][0], f), lerp(P[a][1], P[b][1], f)];
    const R1 = ['Bits are 0 or 1. Spins are −1 or +1.', 'Multiply by 2 to stretch the jump.', 'Take away 1 to slide both down.', 'Check both bits.', 'The way back undoes both moves.'];
    const R2 = ['We match the bit 1 with up and the bit 0 with down.', '0 × 2 = 0 and 1 × 2 = 2. The jump is now 2, the same as from −1 to +1.', '0 − 1 = −1, which is down, and 2 − 1 = +1, which is up. So s = 2x − 1.', 'x = 1 gives 2 × 1 − 1 = +1 ✔, and x = 0 gives 2 × 0 − 1 = −1 ✔', 'Add 1, then halve, so x = (s + 1) ÷ 2. +1 gives 2 ÷ 2 = 1 ✔ and −1 gives 0 ÷ 2 = 0 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        let p1, p0;
        if (k === 0) { p1 = P1[0]; p0 = P0[0]; }
        else if (k === 1) { const f = S.e(1.8); p1 = at(P1, 0, 1, f); p0 = at(P0, 0, 1, f); }
        else if (k === 2) { const f = S.e(1.8); p1 = at(P1, 1, 2, f); p0 = at(P0, 1, 2, f); }
        else if (k === 3) { p1 = P1[2]; p0 = P0[2]; }
        else { const fa = sm(S.t / 1.8), fb = sm((S.t - 2.6) / 1.8); if (fb <= 0) { p1 = at(P1, 2, 1, fa); p0 = at(P0, 2, 1, fa); } else { p1 = at(P1, 1, 0, fb); p0 = at(P0, 1, 0, fb); } }
        pos(d1, p1[0], p1[1]); pos(d0, p0[0], p0[1]);
        const down = k >= 1 && k <= 3;
        op(aD1.g, down ? (k === 1 ? 1 : 0.35) : 0); op(tD1, down ? (k === 1 ? 1 : 0.5) : 0);
        op(aD2.g, k === 2 || k === 3 ? (k === 2 ? 1 : 0.35) : 0); op(tD2, k === 2 || k === 3 ? (k === 2 ? 1 : 0.5) : 0);
        show(aU1.g, k === 4); show(aU2.g, k === 4); show(tU1, k === 4); show(tU2, k === 4);
        op(c1, k === 3 ? 1 : 0); op(c0, k === 3 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* a 2 × 2 multiplication grid that fills box by box (steps 4 and 13) */
  const Q2gridFig = (fid, p, cfg) => addAnim(fid, () => {
    const g = $(p + '-g'), r1 = $(p + '-r1'), r2 = $(p + '-r2');
    const S = stager(p, 6, [4.2, 4.4, 4.4, 4.4, 4.8, 5.8]);
    const GX = 150, GY = 66, CW = 120, CH = 62;
    txt(g, GX - 30, GY - 18, '×', 'lb-s');
    cfg.top.forEach((s, j) => txt(g, GX + CW * j + CW / 2, GY - 18, s, 'lb-mth tc-ice'));
    cfg.side.forEach((s, i) => txt(g, GX - 30, GY + CH * i + CH / 2, s, 'lb-mth tc-ice'));
    const cells = [];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const r = rectEl(g, 'f-panel s-line', GX + CW * j, GY + CH * i, CW, CH, { 'stroke-width': 1.2, rx: 3 });
      cells.push({ r, t: txt(g, GX + CW * j + CW / 2, GY + CH * i + CH / 2, cfg.boxes[2 * i + j], 'lb-mth tc-ink') });
    }
    const PX = 428;
    txt(g, PX, 80, cfg.head, 'lb-mth', 'start');
    const sum = txt(g, PX, 114, '', 'lb-mth tc-gold', 'start'), note = txt(g, PX, 154, '', 'lb tc-ink', 'start'), note2 = txt(g, PX, 180, '', 'lb-xs', 'start');
    txt(g, GX + CW, GY + 2 * CH + 26, cfg.foot, 'lb-xs');
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        cells.forEach((c, i) => { const on = k >= i + 1; op(c.t, on ? (k === i + 1 ? S.e(0.8) : 1) : 0); setAttr(c.r, 'class', k === i + 1 || k === 5 ? 'f-gold-soft s-gold' : on ? 'f-surface s-line' : 'f-panel s-line'); });
        setText(sum, cfg.sums[k]); setText(note, cfg.signs[k]); setText(note2, cfg.notes[k]);
        setText(r1, cfg.R1[k]); setText(r2, cfg.R2[k]); S.label();
      }
    };
  });
  Q2gridFig('fig-Q2-s4', 'Q2s4', {
    top: ['2xⱼ', '−1'], side: ['2xᵢ', '−1'], boxes: ['4xᵢxⱼ', '−2xᵢ', '−2xⱼ', '+1'], head: '(2xᵢ − 1)(2xⱼ − 1)', foot: 'each box = side × top',
    sums: ['', '= 4xᵢxⱼ', '= 4xᵢxⱼ − 2xᵢ', '= 4xᵢxⱼ − 2xᵢ − 2xⱼ', '= 4xᵢxⱼ − 2xᵢ − 2xⱼ + 1', '= 4xᵢxⱼ − 2xᵢ − 2xⱼ + 1'],
    signs: ['four boxes to fill', '2xᵢ × 2xⱼ = 4xᵢxⱼ', '2xᵢ × (−1) = −2xᵢ', '(−1) × 2xⱼ = −2xⱼ', '(−1) × (−1) = +1', 'four boxes, four pieces'],
    notes: ['', 'plus times plus is plus', 'plus times minus is minus', 'minus times plus is minus', 'minus times minus is plus', 'this is equation (4)'],
    R1: ['Multiply (2xᵢ − 1) by (2xⱼ − 1) in a grid.', 'Top left box, 2xᵢ × 2xⱼ = 4xᵢxⱼ.', 'Top right box, 2xᵢ × (−1) = −2xᵢ.', 'Bottom left box, (−1) × 2xⱼ = −2xⱼ.', 'Bottom right box, (−1) × (−1) = +1.', 'Add the four boxes.'],
    R2: ['Each box holds the piece at its side times the piece on top.', '2 × 2 = 4, and the two bits sit side by side.', 'A plus times a minus gives a minus.', 'A minus times a plus gives a minus.', 'A minus times a minus gives a plus, the sign rule from Lesson I1.', '(2xᵢ − 1)(2xⱼ − 1) = 4xᵢxⱼ − 2xᵢ − 2xⱼ + 1, which is (4).']
  });
  Q2gridFig('fig-Q2-s13', 'Q2s13', {
    top: ['sⱼ', '+1'], side: ['sᵢ', '+1'], boxes: ['sᵢsⱼ', '+sᵢ', '+sⱼ', '+1'], head: '(sᵢ + 1)(sⱼ + 1)', foot: 'each box = side × top',
    sums: ['', '= sᵢsⱼ', '= sᵢsⱼ + sᵢ', '= sᵢsⱼ + sᵢ + sⱼ', '= sᵢsⱼ + sᵢ + sⱼ + 1', '= sᵢsⱼ + sᵢ + sⱼ + 1'],
    signs: ['four boxes to fill', 'sᵢ × sⱼ = sᵢsⱼ', 'sᵢ × (+1) = +sᵢ', '(+1) × sⱼ = +sⱼ', '(+1) × (+1) = +1', 'then multiply by Qᵢⱼ ÷ 4'],
    notes: ['', 'no minus signs this time', 'plus times plus is plus', 'plus times plus is plus', 'plus times plus is plus', 'that gives equation (14)'],
    R1: ['Multiply (sᵢ + 1) by (sⱼ + 1) in a grid.', 'Top left box, sᵢ × sⱼ = sᵢsⱼ.', 'Top right box, sᵢ × (+1) = +sᵢ.', 'Bottom left box, (+1) × sⱼ = +sⱼ.', 'Bottom right box, (+1) × (+1) = +1.', 'Add the four boxes.'],
    R2: ['Each box holds the piece at its side times the piece on top.', 'This is the pair piece. It keeps both spins.', 'Every box is plus, because both brackets hold +1.', 'A single spin again, this time sⱼ.', 'The plain number.', '(sᵢ + 1)(sⱼ + 1) = sᵢsⱼ + sᵢ + sⱼ + 1. Times Qᵢⱼ ÷ 4 this gives (14).']
  });

  /* fig-Q2-s5: the minus sign in front flips every piece */
  addAnim('fig-Q2-s5', () => {
    const g = $('Q2s5-g'), r1 = $('Q2s5-r1'), r2 = $('Q2s5-r2');
    const S = stager('Q2s5', 8, [4.4, 4.6, 4.6, 4.6, 4.8, 4.8, 4.8, 5.8]);
    const TW = 112, TH = 36, RY = [72, 166];
    txt(g, 24, 30, 'one pair, the four pieces of (4)', 'lb-xs', 'start'); txt(g, 24, 124, 'one field, the two pieces of 2xᵢ − 1', 'lb-xs', 'start');
    txt(g, 102, RY[0], '−Jᵢⱼ ×', 'lb-mth tc-heat', 'end'); txt(g, 102, RY[1], '−hᵢ ×', 'lb-mth tc-heat', 'end');
    const T = [[170, 0, '4xᵢxⱼ', '−4Jᵢⱼxᵢxⱼ', '(−) × (+) = (−)'], [292, 0, '−2xᵢ', '+2Jᵢⱼxᵢ', '(−) × (−) = (+)'], [414, 0, '−2xⱼ', '+2Jᵢⱼxⱼ', '(−) × (−) = (+)'], [536, 0, '+1', '−Jᵢⱼ', '(−) × (+) = (−)'], [170, 1, '2xᵢ', '−2hᵢxᵢ', '(−) × (+) = (−)'], [292, 1, '−1', '+hᵢ', '(−) × (−) = (+)']].map(([x, r, a, b, nt]) => {
      const y = RY[r];
      return { rc: rectEl(g, 'f-panel s-line', x - TW / 2, y - TH / 2, TW, TH, { rx: 6, 'stroke-width': 1.2 }), a: txt(g, x, y, a, 'lb-mth tc-ink'), b: txt(g, x, y, b, 'lb-mth tc-ink'), n: txt(g, x, y + 31, nt, 'lb-xs') };
    });
    const eq5 = txt(g, 626, RY[0], 'is (5)', 'lb-m tc-gold'), eq6 = txt(g, 392, RY[1], 'is (6)', 'lb-m tc-gold');
    const fin = txt(g, 340, 226, '', 'lb tc-ink');
    const R1 = ['The minus J in front multiplies every piece.', 'First piece, −Jᵢⱼ × 4xᵢxⱼ = −4Jᵢⱼxᵢxⱼ.', 'Second piece, −Jᵢⱼ × (−2xᵢ) = +2Jᵢⱼxᵢ.', 'Third piece, −Jᵢⱼ × (−2xⱼ) = +2Jᵢⱼxⱼ.', 'Fourth piece, −Jᵢⱼ × (+1) = −Jᵢⱼ.', 'Now one field, −hᵢ × 2xᵢ = −2hᵢxᵢ.', 'And −hᵢ × (−1) = +hᵢ.', 'Every piece has changed sign.'];
    const R2 = ['Watch the sign of each piece as it is multiplied.', 'A minus times a plus gives a minus.', 'A minus times a minus gives a plus.', 'A minus times a minus gives a plus again.', 'A minus times a plus gives a minus. The row now reads (5).', 'The field term −hᵢsᵢ becomes −hᵢ(2xᵢ − 1), and the −hᵢ multiplies both pieces.', 'The row now reads (6), −hᵢsᵢ = −2hᵢxᵢ + hᵢ.', 'That is what the minus signs of the Ising energy do here. Dropping one of them gives a wrong QUBO.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        T.forEach((t, i) => {
          const st = i + 1, now = k === st, done = k >= st, p = now ? S.e(1.3) : done ? 1 : 0;
          op(t.a, 1 - 2 * p); op(t.b, 2 * p - 1); op(t.n, done ? (now ? S.e(0.9) : 0.9) : 0);
          setAttr(t.rc, 'class', now || k === 7 ? 'f-gold-soft s-gold' : done ? 'f-surface s-line' : 'f-panel s-line');
        });
        op(eq5, k >= 4 ? 1 : 0); op(eq6, k >= 6 ? 1 : 0);
        setText(fin, k === 7 ? 'every piece changed sign' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* pieces drop into three bins (steps 8 and 15). Text never moves; a chip flies and the text appears where it lands. */
  const KC = ['tc-ice', 'tc-green', 'tc-violet'], KF = ['f-ice-soft s-ice', 'f-green-soft s-green', 'f-violet-soft s-violet'];
  const Q2binsFig = (fid, p, cfg) => addAnim(fid, () => {
    const g = $(p + '-g'), r1 = $(p + '-r1'), r2 = $(p + '-r2');
    const S = stager(p, 5, [5, 5.2, 6.6, 5.4, 6.4]);
    cfg.groups.forEach(([x, y, s]) => txt(g, x, y, s, 'lb-xs', 'start'));
    const BINS = [{ x: 10, w: 150, title: 'pair pieces', c: 's-ice' }, { x: 170, w: 330, title: 'single pieces', c: 's-green' }, { x: 510, w: 160, title: 'plain numbers', c: 's-violet' }];
    BINS.forEach(b => { rectEl(g, 'f-panel ' + b.c, b.x, 118, b.w, 172, { rx: 10, 'stroke-width': 1.6 }); txt(g, b.x + b.w / 2, 136, b.title, 'lb-xs tc-ink'); });
    const rl = cfg.rowLabels.map(([x, y, s]) => txt(g, x, y, s, 'lb tc-ink'));
    const cnt = [0, 0, 0];
    const P = cfg.pieces.map(([t, kind, sx, sy, dx, dy]) => {
      const w = t.length * 7.4 + 10;
      return { kind, idx: cnt[kind]++, sx, sy, dx, dy, src: txt(g, sx, sy, t, 'lb ' + KC[kind]), dst: txt(g, dx, dy, t, 'lb ' + KC[kind]), chip: rectEl(g, KF[kind], -w / 2, -9, w, 18, { rx: 5, 'stroke-width': 1 }) };
    });
    const tot = cfg.totals.map(([x, y, s, a]) => txt(g, x, y, s, 'lb tc-gold', a));
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        P.forEach(pc => {
          const st = pc.kind + 1, f = k > st ? 1 : k < st ? 0 : sm((S.t - pc.idx * 0.24) / 1.3);
          const fly = f > 0.001 && f < 0.999;
          show(pc.chip, fly);
          if (fly) setAttr(pc.chip, 'transform', `translate(${lerp(pc.sx, pc.dx, f).toFixed(1)} ${lerp(pc.sy, pc.dy, f).toFixed(1)})`);
          op(pc.src, f > 0.001 ? 0.28 : 1); op(pc.dst, f >= 0.999 ? 1 : 0);
        });
        rl.forEach(t => op(t, k >= 2 ? 1 : 0.3));
        tot.forEach(t => op(t, k === 4 ? S.e(1) : 0));
        setText(r1, cfg.R1[k]); setText(r2, cfg.R2[k]); S.label();
      }
    };
  });
  {
    // step 8: three spins in a triangle; source slots for a pair are 74, 58, 58, 40 wide, for a field 56, 34
    const pairAt = (x0, y, a, b) => { const A = SUB[a], B = SUB[b], c = [x0 + 37, x0 + 107, x0 + 169, x0 + 222]; return [['−4J' + A + B + 'x' + A + 'x' + B, 0, c[0], y], ['+2J' + A + B + 'x' + A, 1, c[1], y], ['+2J' + A + B + 'x' + B, 1, c[2], y], ['−J' + A + B, 2, c[3], y]]; };
    const fieldAt = (x0, y, a) => [['−2h' + SUB[a] + 'x' + SUB[a], 1, x0 + 28, y], ['+h' + SUB[a], 2, x0 + 75, y]];
    const src = [].concat(pairAt(16, 50, 0, 1), pairAt(276, 50, 0, 2), fieldAt(540, 50, 0), pairAt(16, 94, 1, 2), fieldAt(276, 94, 1), fieldAt(392, 94, 2));
    const RY = [166, 194, 222], SX = [245, 312, 379];
    const dest = {
      '−4J₁₂x₁x₂': [85, RY[0]], '−4J₁₃x₁x₃': [85, RY[1]], '−4J₂₃x₂x₃': [85, RY[2]],
      '+2J₁₂x₁': [SX[0], RY[0]], '+2J₁₃x₁': [SX[1], RY[0]], '−2h₁x₁': [SX[2], RY[0]],
      '+2J₁₂x₂': [SX[0], RY[1]], '+2J₂₃x₂': [SX[1], RY[1]], '−2h₂x₂': [SX[2], RY[1]],
      '+2J₁₃x₃': [SX[0], RY[2]], '+2J₂₃x₃': [SX[1], RY[2]], '−2h₃x₃': [SX[2], RY[2]],
      '−J₁₂': [560, RY[0]], '−J₁₃': [560, RY[1]], '−J₂₃': [560, RY[2]], '+h₁': [625, RY[0]], '+h₂': [625, RY[1]], '+h₃': [625, RY[2]]
    };
    // fly the single pieces bit by bit
    const order = ['−4J₁₂x₁x₂', '−4J₁₃x₁x₃', '−4J₂₃x₂x₃', '+2J₁₂x₁', '+2J₁₃x₁', '−2h₁x₁', '+2J₁₂x₂', '+2J₂₃x₂', '−2h₂x₂', '+2J₁₃x₃', '+2J₂₃x₃', '−2h₃x₃', '−J₁₂', '−J₁₃', '−J₂₃', '+h₁', '+h₂', '+h₃'];
    const pieces = order.map(t => { const s = src.find(q => q[0] === t); return [t, s[1], s[2], s[3], dest[t][0], dest[t][1]]; });
    Q2binsFig('fig-Q2-s8', 'Q2s8', {
      groups: [[16, 30, 'pair (1, 2)'], [276, 30, 'pair (1, 3)'], [540, 30, 'field 1'], [16, 74, 'pair (2, 3)'], [276, 74, 'field 2'], [392, 74, 'field 3']],
      rowLabels: [[192, RY[0], 'x₁'], [192, RY[1], 'x₂'], [192, RY[2], 'x₃']],
      pieces,
      totals: [[85, 266, 'Qᵢⱼ = −4Jᵢⱼ'], [455, RY[0], '= Q₁₁x₁'], [455, RY[1], '= Q₂₂x₂'], [455, RY[2], '= Q₃₃x₃'], [335, 266, 'Qᵢᵢ = −2hᵢ + 2ΣJᵢⱼ'], [590, 266, 'sum = C']],
      R1: ['Three spins in a triangle make 3 pairs and 3 fields.', 'Pieces with two bits go to the pair bin.', 'Pieces with one bit go to the single bin, sorted by bit.', 'Pieces with no bit go to the plain-number bin.', 'Each bin is one part of the QUBO.'],
      R2: ['Each pair gives 4 pieces by (5) and each field gives 2 pieces by (6), 18 pieces in all.', 'There is one for each pair. Each becomes a box above the diagonal of Q.', 'Each bit collects +2J from both of its pairs and −2h from its own field. Each row becomes a diagonal box.', 'Each pair leaves −J and each field leaves +h. Together they make C.', 'Pair bin Qᵢⱼ = −4Jᵢⱼ, single bin Qᵢᵢ = −2hᵢ + 2Σⱼ≠ᵢJᵢⱼ, and the plain bin adds up to C = Σhᵢ − ΣJᵢⱼ.']
    });
    // step 15: a two-bit QUBO back to spins
    const RY2 = [166, 194, 222];
    Q2binsFig('fig-Q2-s15', 'Q2s15', {
      groups: [[16, 30, 'pair box Q₁₂x₁x₂, by (14)'], [300, 30, 'box Q₁₁x₁, by (15)'], [460, 30, 'box Q₂₂x₂, by (15)']],
      rowLabels: [[192, RY2[0], 's₁'], [192, RY2[1], 's₂']],
      pieces: [['¼Q₁₂s₁s₂', 0, 53, 50, 85, RY2[0]], ['¼Q₁₂s₁', 1, 123, 50, 312, RY2[0]], ['½Q₁₁s₁', 1, 329, 50, 245, RY2[0]], ['¼Q₁₂s₂', 1, 185, 50, 312, RY2[1]], ['½Q₂₂s₂', 1, 489, 50, 245, RY2[1]], ['¼Q₁₂', 2, 241, 50, 590, RY2[0]], ['½Q₁₁', 2, 384, 50, 590, RY2[1]], ['½Q₂₂', 2, 544, 50, 590, RY2[2]]],
      totals: [[85, 266, '= −J₁₂s₁s₂'], [380, RY2[0], '= −h₁s₁', 'start'], [380, RY2[1], '= −h₂s₂', 'start'], [335, 266, '½Qᵢᵢ + ¼ΣQᵢⱼ = −hᵢ'], [590, 266, 'sum = C′']],
      R1: ['A two-bit QUBO has boxes Q₁₁, Q₂₂ and Q₁₂.', 'The piece with two spins goes to the pair bin.', 'Pieces with one spin go to the single bin, sorted by spin.', 'Pieces with no spin go to the plain-number bin.', 'Match each bin with the minus-sign form.'],
      R2: ['The pair box gives 4 pieces by (14) and each diagonal box gives 2 pieces by (15).', 'It is ¼Q₁₂s₁s₂, and it must equal −J₁₂s₁s₂.', 'Spin 1 collects ½Q₁₁ from its own box and ¼Q₁₂ from the pair box. Spin 2 does the same.', 'They add up to C′ = ½(Q₁₁ + Q₂₂) + ¼Q₁₂.', 'So J₁₂ = −¼Q₁₂ and hᵢ = −½Qᵢᵢ − ¼ΣQᵢⱼ, which are (16) and (17). The plain bin is C′, which is (18).']
    });
  }

  /* fig-Q2-s9: bit 2 collects a 2J from every pair it is in */
  addAnim('fig-Q2-s9', () => {
    const g = $('Q2s9-g'), r1 = $('Q2s9-r1'), r2 = $('Q2s9-r2');
    const S = stager('Q2s9', 6, [4.4, 4.6, 4.6, 4.6, 4.6, 6.6]);
    const P = [[70, 58], [190, 128], [80, 208], [300, 208]], L = [[0, 1], [1, 2], [1, 3], [2, 3]], NM = ['J₁₂', 'J₂₃', 'J₂₄', 'J₃₄'];
    const bonds = L.map(([a, b]) => Q2bond(g, P[a][0], P[a][1], P[b][0], P[b][1]));
    const mids = L.map(([a, b]) => [(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2]);
    L.forEach((l, i) => Q2tag(g, mids[i][0], mids[i][1], 'lb tc-ink').set(NM[i]));
    circ(g, 's-gold', P[1][0], P[1][1], 24, { fill: 'none', 'stroke-width': 2.4 });
    P.forEach(([x, y]) => Q2spin(g, x, y, 15).set(1));
    [[40, 58, '1'], [190, 94, '2'], [50, 208, '3'], [330, 208, '4']].forEach(([x, y, s]) => txt(g, x, y, s, 'lb-s'));
    txt(g, 222, 128, 'h₂', 'lb tc-ink', 'start');
    const TX = 396, TY = [72, 102, 132, 162, 192];
    txt(g, TX, 38, 'bit x₂ collects', 'lb-s', 'start');
    const LINES = ['+2J₁₂ from pair (1, 2)', '+2J₂₃ from pair (2, 3)', '+2J₂₄ from pair (2, 4)', 'nothing from pair (3, 4)', '−2h₂ from its own field'];
    const tl = LINES.map((s, i) => txt(g, TX, TY[i], s, i === 3 ? 'lb tc-ink3' : 'lb tc-ink', 'start'));
    const total = txt(g, TX, 226, '= −2h₂ + 2(J₁₂ + J₂₃ + J₂₄)', 'lb tc-gold', 'start');
    const chip = rectEl(g, 'f-gold-soft s-gold', -22, -9, 44, 18, { rx: 5, 'stroke-width': 1 });
    const from = [mids[0], mids[1], mids[2], mids[3], [236, 128]];
    const R1 = ['Which pieces land on bit x₂?', 'Pair (1, 2) gives x₂ a +2J₁₂.', 'Pair (2, 3) gives x₂ a +2J₂₃.', 'Pair (2, 4) gives x₂ a +2J₂₄.', 'Pair (3, 4) gives x₂ nothing.', 'Its own field adds −2h₂.'];
    const R2 = ['Spin 2 has three links, to spins 1, 3 and 4. Spins 3 and 4 are linked to each other too.', 'In (5) with i = 1 and j = 2, spin 2 is the second spin, and its piece is +2J₁₂x₂.', 'Here spin 2 is the first spin, and its piece is +2J₂₃x₂.', 'Every link of spin 2 hands it one 2J, whichever end spin 2 sits at.', 'Spin 2 is not in that pair, so those pieces land on x₃ and x₄.', 'So x₂ collects −2h₂ + 2(J₁₂ + J₂₃ + J₂₄) = −2h₂ + 2Σⱼ≠₂J₂ⱼ, which is (8). Here J₁₂ counts as J₂₁.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k >= 1 ? S.e(1.5) : 0;
        bonds.forEach((b, i) => b.set(k === i + 1 ? (i === 3 ? 'ice' : 'hl') : (k > i + 1 && i < 3) ? 'hl' : 'off'));
        tl.forEach((t, i) => op(t, k > i + 1 ? 1 : k === i + 1 ? (f > 0.95 ? 1 : 0) : 0));
        const fly = k >= 1 && k !== 4 && f > 0.001 && f < 0.95;
        show(chip, fly);
        if (fly) { const a = from[k - 1], b = [TX + 22, TY[k - 1]]; setAttr(chip, 'transform', `translate(${lerp(a[0], b[0], f).toFixed(1)} ${lerp(a[1], b[1], f).toFixed(1)})`); }
        op(total, k === 5 ? sm((S.t - 2) / 1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q2-e1: one friendly pair, J = 1 */
  addAnim('fig-Q2-e1', () => {
    const g = $('Q2e1-g'), r1 = $('Q2e1-r1'), r2 = $('Q2e1-r2');
    const S = stager('Q2e1', 8, [4.4, 4.6, 4.8, 4.6, 5, 5, 5, 5.6], 'Q2-ex1-w');
    const bond = Q2bond(g, 60, 128, 170, 128);
    const sp = [Q2spin(g, 60, 128, 18), Q2spin(g, 170, 128, 18)];
    txt(g, 115, 104, 'J₁₂ = 1', 'lb tc-ink'); txt(g, 60, 164, 's₁', 'lb'); txt(g, 170, 164, 's₂', 'lb'); txt(g, 115, 196, 'no fields', 'lb-xs');
    const cells = Q2table(g, 252, 70, 2, 46);
    const cT = txt(g, 298, 190, 'C = −1', 'lb-s tc-gold');
    const HY = 50;
    [['spins', 410], ['bits', 454], ['E Ising', 508], ['E QUBO', 566], ['E QUBO + C', 632]].forEach(([s, x]) => txt(g, x, HY, s, 'lb-xs'));
    lineEl(g, 's-line', 1, { x1: 388, y1: HY + 11, x2: 674, y2: HY + 11 });
    const ROWS = [[1, 1], [1, -1], [-1, 1], [-1, -1]], EI = [-1, 1, 1, -1], EQ = [0, 2, 2, 0];
    const hlR = rectEl(g, 'f-gold-soft', 388, 0, 286, 24, { rx: 5 });
    const rows = ROWS.map((s, k) => { const y = 84 + 34 * k; txt(g, 410, y, arr(s), 'lb-m tc-ink'); txt(g, 454, y, bits(s), 'lb-m'); return { y, t: [txt(g, 508, y, Q2f(EI[k]), 'lb-m tc-gold'), txt(g, 566, y, Q2f(EQ[k]), 'lb-m'), txt(g, 632, y, Q2f(EQ[k] - 1) + ' ✔', 'lb-m tc-green')] }; });
    const foot = txt(g, 530, 236, 'E QUBO + C equals E Ising in every row', 'lb-xs');
    const R1 = ['Two spins with J₁₂ = 1 and no fields.', 'Pair rule (9) gives Q₁₂ = −4 × 1 = −4.', 'Single rule (10) gives Q₁₁ = Q₂₂ = 2.', 'Shift (11) gives C = 0 − 1 = −1.', '↑↑ ↔ 11 gives E Ising = −1.', '↑↓ ↔ 10 gives E Ising = +1.', '↓↑ ↔ 01 gives E Ising = +1.', '↓↓ ↔ 00 gives E Ising = −1.'];
    const R2 = ['The energy is E = −1 × s₁s₂. Follow the working below, one line at a time.', 'The pair box is negative, so switching both bits on lowers the QUBO energy.', 'Each spin is in one pair, so each bit collects one 2J = 2. There are no fields to add.', 'C is the plain number left over. It is the same for every arrangement.', 'All three boxes count, so E QUBO = 2 + 2 − 4 = 0, and 0 + (−1) = −1 ✔', 'Only box Q₁₁ counts, so E QUBO = 2, and 2 − 1 = 1 ✔', 'Only box Q₂₂ counts, so E QUBO = 2, and 2 − 1 = 1 ✔', 'No box counts, so E QUBO = 0, and 0 − 1 = −1 ✔ All four rows match.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, rk = k >= 4 ? k - 4 : -1, st = rk >= 0 ? ROWS[rk] : [1, 1], xs = st.map(v => (v > 0 ? 1 : 0));
        sp.forEach((s, i) => { s.set(st[i]); op(s.g, rk >= 0 ? 1 : 0.5); });
        bond.set(rk >= 0 ? (st[0] * st[1] > 0 ? 'ok' : 'bad') : 'off');
        setText(cells[0][1].t, k >= 1 ? '−4' : ''); setText(cells[0][0].t, k >= 2 ? '2' : ''); setText(cells[1][1].t, k >= 2 ? '2' : '');
        [[0, 0], [0, 1], [1, 1]].forEach(([i, j]) => setAttr(cells[i][j].r, 'class', (rk >= 0 && xs[i] && xs[j]) || (k === 1 && i !== j) || (k === 2 && i === j) ? 'f-gold-soft s-gold' : 'f-surface s-line'));
        op(cT, k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0);
        rows.forEach((r, i) => r.t.forEach(t => op(t, k >= 4 + i ? 1 : 0)));
        show(hlR, rk >= 0); if (rk >= 0) setAttr(hlR, 'y', (rows[rk].y - 12).toFixed(1));
        op(foot, k === 7 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q2-e2: the QUBO of Lesson Q1 back to spins */
  addAnim('fig-Q2-e2', () => {
    const g = $('Q2e2-g'), r1 = $('Q2e2-r1'), r2 = $('Q2e2-r2');
    const S = stager('Q2e2', 7, [4.6, 4.4, 4.8, 5, 5, 5.4, 5.4], 'Q2-ex2-w');
    txt(g, 120, 30, 'QUBO from Lesson Q1', 'lb-xs');
    const cells = Q2table(g, 70, 76, 2, 50);
    setText(cells[0][0].t, '−1'); setText(cells[0][1].t, '2'); setText(cells[1][1].t, '−1');
    arrowEl(g, 'ink2', 2, 9).set(194, 126, 252, 126); txt(g, 223, 106, '(16) to (18)', 'lb-xs');
    const bond = Q2bond(g, 300, 126, 420, 126);
    const sp = [Q2spin(g, 300, 126, 18), Q2spin(g, 420, 126, 18)];
    const tJ = txt(g, 360, 98, 'J₁₂ = −0.5', 'lb tc-ink'), tH1 = txt(g, 300, 164, 'h₁ = 0', 'lb tc-ink'), tH2 = txt(g, 420, 164, 'h₂ = 0', 'lb tc-ink'), tC = txt(g, 360, 204, 'C′ = −0.5', 'lb-s tc-gold');
    const PX = 474, L = [70, 100, 130, 160].map((y, i) => txt(g, PX, y, '', i === 3 ? 'lb tc-gold' : 'lb tc-ink', 'start'));
    const LT = [['', '', '', ''], ['Q₁₁ = −1', 'Q₂₂ = −1', 'Q₁₂ = 2', ''], ['J₁₂ = −Q₁₂ ÷ 4', '= −2 ÷ 4', '', 'J₁₂ = −0.5'], ['h₁ = −Q₁₁ ÷ 2 − ¼Q₁₂', '= 0.5 − 0.5', 'h₂ the same way', 'h₁ = h₂ = 0'], ['C′ = ½(Q₁₁ + Q₂₂) + ¼Q₁₂', '= ½ × (−2) + ¼ × 2', '= −1 + 0.5', 'C′ = −0.5'], ['bits 10 ↔ ↑↓', 'E QUBO = Q₁₁ = −1', 'E Ising = −0.5', '−0.5 + C′ = −1 ✔'], ['bits 11 ↔ ↑↑', 'E QUBO = −1 − 1 + 2 = 0', 'E Ising = +0.5', '0.5 + C′ = 0 ✔']];
    const R1 = ['The QUBO from Lesson Q1.', 'Read the table, Q₁₁ = −1, Q₂₂ = −1 and Q₁₂ = 2.', 'Pair rule back (16) gives J₁₂ = −2 ÷ 4 = −0.5.', 'Single rule back (17) gives h₁ = h₂ = 0.', 'Shift back (18) gives C′ = −0.5.', 'Check 10 ↔ ↑↓.', 'Check 11 ↔ ↑↑.'];
    const R2 = ['Its best answers are 10 and 01, exactly one bit on. What does it look like with spins?', 'The box below the diagonal stays empty, since each pair is stored once.', 'A negative J in the minus-sign form means the pair likes to disagree.', 'h₁ = −(−1) ÷ 2 − ¼ × 2 = 0.5 − 0.5 = 0, and the same for h₂.', 'C′ = ½ × (−1 − 1) + ¼ × 2 = −1 + 0.5 = −0.5.', 'E QUBO = −1, and E Ising + C′ = −0.5 + (−0.5) = −1 ✔ The pair disagrees, so its bond is happy.', 'E QUBO = −1 − 1 + 2 = 0, and E Ising + C′ = 0.5 − 0.5 = 0 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, st = k === 6 ? [1, 1] : [1, -1];
        sp.forEach((s, i) => { s.set(st[i]); op(s.g, k >= 5 ? 1 : 0.5); });
        bond.set(k >= 5 ? (-0.5 * st[0] * st[1] > 0 ? 'ok' : 'bad') : 'off');
        const lit = k === 2 ? [[0, 1]] : k === 5 ? [[0, 0]] : k >= 1 ? [[0, 0], [0, 1], [1, 1]] : [];
        [[0, 0], [0, 1], [1, 1]].forEach(([i, j]) => setAttr(cells[i][j].r, 'class', lit.some(q => q[0] === i && q[1] === j) ? 'f-gold-soft s-gold' : 'f-surface s-line'));
        op(tJ, k >= 2 ? 1 : 0); op(tH1, k >= 3 ? 1 : 0); op(tH2, k >= 3 ? 1 : 0); op(tC, k >= 4 ? 1 : 0);
        L.forEach((t, i) => setText(t, LT[k][i]));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q2-e3: a triangle with fields */
  addAnim('fig-Q2-e3', () => {
    const g = $('Q2e3-g'), r1 = $('Q2e3-r1'), r2 = $('Q2e3-r2');
    const S = stager('Q2e3', 8, [4.6, 4.8, 5, 5, 5, 5, 5.4, 5.8], 'Q2-ex3-w');
    const P = [[60, 196], [210, 196], [135, 86]], L = [[0, 1], [0, 2], [1, 2]], JV = [1, -1, 2], ST = [1, -1, 1];
    const bonds = L.map(([a, b]) => Q2bond(g, P[a][0], P[a][1], P[b][0], P[b][1]));
    L.forEach(([a, b], i) => Q2tag(g, (P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2, 'lb-m tc-ink', 'f-panel').set(Q2f(JV[i])));
    const sp = P.map(([x, y], i) => Q2spin(g, x, y, 18).set(ST[i]));
    txt(g, 60, 234, 'h₁ = 1', 'lb tc-ink'); txt(g, 210, 234, 'h₂ = −0.5', 'lb tc-ink'); txt(g, 135, 50, 'h₃ = 0', 'lb tc-ink');
    const cells = Q2table(g, 292, 70, 3, 42);
    const QV = [[-2, -4, 4], [0, 7, -8], [0, 0, 2]];
    const cT = txt(g, 355, 222, 'C = −1.5', 'lb-s tc-gold');
    const PX = 446, LN = [70, 100, 130, 160].map((y, i) => txt(g, PX, y, '', i === 3 ? 'lb tc-gold' : 'lb tc-ink', 'start'));
    const LT = [['', '', '', ''], ['Q₁₂ = −4 × 1 = −4', 'Q₁₃ = −4 × (−1) = +4', 'Q₂₃ = −4 × 2 = −8', ''], ['spin 1 · pairs 12 and 13', '−2h₁ = −2 × 1 = −2', '2(J₁₂ + J₁₃) = 2 × 0 = 0', 'Q₁₁ = −2 + 0 = −2'], ['spin 2 · pairs 12 and 23', '−2h₂ = −2 × (−0.5) = 1', '2(J₁₂ + J₂₃) = 2 × 3 = 6', 'Q₂₂ = 1 + 6 = 7'], ['spin 3 · pairs 13 and 23', '−2h₃ = −2 × 0 = 0', '2(J₁₃ + J₂₃) = 2 × 1 = 2', 'Q₃₃ = 0 + 2 = 2'], ['Σh = 1 − 0.5 + 0 = 0.5', 'ΣJ = 1 − 1 + 2 = 2', '', 'C = 0.5 − 2 = −1.5'], ['state (+1, −1, +1)', 'pairs −(−1 − 1 − 2) = +4', 'fields −(1 + 0.5 + 0) = −1.5', 'E Ising = 4 − 1.5 = 2.5'], ['bits (1, 0, 1)', 'boxes Q₁₁ + Q₃₃ + Q₁₃', '= −2 + 2 + 4 = 4', '4 + C = 4 − 1.5 = 2.5 ✔']];
    const SHOWN = [[], [[0, 1], [0, 2], [1, 2]], [[0, 0]], [[1, 1]], [[2, 2]]];
    const R1 = ['A triangle of three spins with fields.', 'Pair rule (9) fills the boxes above the diagonal.', 'Spin 1 collects from pairs (1, 2) and (1, 3).', 'Spin 2 collects from pairs (1, 2) and (2, 3).', 'Spin 3 collects from pairs (1, 3) and (2, 3).', 'Shift (11) gives C = −1.5.', 'The Ising energy of (+1, −1, +1) is 2.5.', 'The QUBO energy plus C is 2.5 too ✔'];
    const R2 = ['J₁₂ = 1, J₁₃ = −1, J₂₃ = 2, h₁ = 1, h₂ = −0.5 and h₃ = 0.', 'Q₁₂ = −4, Q₁₃ = +4 and Q₂₃ = −8. A negative J gives a positive box.', 'Q₁₁ = −2 × 1 + 2 × (1 + (−1)) = −2. Its two couplings cancel.', 'Q₂₂ = −2 × (−0.5) + 2 × (1 + 2) = 1 + 6 = 7.', 'Q₃₃ = −2 × 0 + 2 × (−1 + 2) = 2.', 'C = (1 − 0.5 + 0) − (1 − 1 + 2) = 0.5 − 2 = −1.5.', 'All three bonds are unhappy here, so the pairs give +4, and the fields give −1.5.', 'Only Q₁₁, Q₃₃ and Q₁₃ have both bits on, so E QUBO = −2 + 2 + 4 = 4, and 4 − 1.5 = 2.5.'];
    const HL = [[], [0, 1, 2], [0, 1], [0, 2], [1, 2]];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        bonds.forEach((b, i) => { if (k >= 6) { const [a, c] = L[i]; b.set(JV[i] * ST[a] * ST[c] > 0 ? 'ok' : 'bad'); } else b.set(k >= 1 && k <= 4 && HL[k].indexOf(i) >= 0 ? (k === 1 ? 'ice' : 'hl') : 'off'); });
        sp.forEach(s => op(s.g, k >= 6 ? 1 : 0.55));
        for (let i = 0; i < 3; i++) for (let j = i; j < 3; j++) {
          const c = cells[i][j], when = i === j ? i + 2 : 1;
          setText(c.t, k >= when ? Q2f(QV[i][j]) : '');
          const lit = (k <= 4 && (SHOWN[k] || []).some(q => q[0] === i && q[1] === j)) || (k === 7 && ST[i] > 0 && ST[j] > 0);
          setAttr(c.r, 'class', lit ? 'f-gold-soft s-gold' : 'f-surface s-line');
        }
        op(cT, k >= 5 ? 1 : 0);
        LN.forEach((t, i) => setText(t, LT[k][i]));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-Q2-m": {"steps": [[0, 0], [37, 39], [75, 77], [113, 115], [121, 154], [164, 203]], "acts": [{"turn": "Q2m-j12", "at": 116, "to": 147, "goal": -2.0}, {"press": "Q2m-n3", "at": 165}]},
    "fig-Q2-s1": {"steps": [[87, 87], [88, 124], [184, 221], [280, 281], [373, 461]]},
    "fig-Q2-s4": {"steps": [[83, 83], [84, 101], [172, 189], [260, 277], [349, 366], [444, 446]]},
    "fig-Q2-s5": {"steps": [[87, 87], [88, 115], [180, 207], [272, 299], [365, 392], [461, 488], [557, 584], [653, 655]]},
    "fig-Q2-s8": {"steps": [[99, 99], [100, 136], [204, 269], [337, 387], [445, 466]], "careful": 1},
    "fig-Q2-s9": {"steps": [[87, 87], [88, 115], [180, 207], [272, 299], [365, 392], [457, 518]], "careful": 1},
    "fig-Q2-s13": {"steps": [[83, 83], [84, 101], [172, 189], [260, 277], [349, 366], [444, 446]]},
    "fig-Q2-s15": {"steps": [[99, 99], [100, 126], [204, 245], [337, 373], [445, 466]], "careful": 1},
    "fig-Q2-e1": {"steps": [[87, 87], [88, 89], [180, 181], [276, 293], [368, 370], [468, 470], [568, 570], [669, 671]]},
    "fig-Q2-e2": {"steps": [[91, 91], [92, 93], [180, 181], [276, 277], [376, 378], [476, 478], [584, 586]]},
    "fig-Q2-e3": {"steps": [[91, 91], [92, 93], [188, 189], [288, 289], [388, 390], [488, 490], [588, 590], [697, 699]]}
  });
})();
