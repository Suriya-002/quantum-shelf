// The drawings of lesson Q1, "Bits, and the QUBO energy". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, circ, line, lineEl, minus, mk, op, pressed, rectEl, setAttr, setText, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // numbers with a true minus sign and no trailing zeros
  const Q1n = v => { const r = Math.round(v * 100) / 100; return Math.abs(r) < 1e-9 ? '0' : minus(String(r)); };
  const Q1SUB = '₀₁₂₃₄₅₆₇₈₉';
  const Q1sub = n => String(n).split('').map(c => Q1SUB[+c]).join('');
  const Q1big = (el, px) => { el.setAttribute('style', 'font-size:' + px + 'px'); return el; };
  // a bit: a filled circle when it is 1, a hollow circle when it is 0
  const Q1bit = (g, x, y, r) => {
    const gr = mk('g', {}, g);
    const c = circ(gr, 'f-ice s-ice', x, y, r, { 'stroke-width': 2 });
    const t = txt(gr, x, y, '1', 'lb-s');
    const o = { g: gr, v: -1, set(v) { if (v === o.v) return o; o.v = v; setAttr(c, 'class', v ? 'f-ice s-ice' : 'f-surface s-ink3'); setText(t, String(v)); setAttr(t, 'style', v ? 'fill: var(--c-onmetal)' : 'fill: var(--c-ink2)'); return o; } };
    return o.set(1);
  };
  // a spin (for comparison only): a circle with a down arrow
  const Q1spinDown = (g, x, y, r) => {
    circ(g, 'f-panel s-ink2', x, y, r, { 'stroke-width': 2 });
    const L = r * 0.64, hh = r * 0.5, w = r * 0.42, sw = r * 0.13, f = v => v.toFixed(1);
    mk('path', { class: 'f-ink2', d: `M${f(x)} ${f(y + L)} L${f(x + w)} ${f(y + L - hh)} L${f(x + sw)} ${f(y + L - hh)} L${f(x + sw)} ${f(y - L)} L${f(x - sw)} ${f(y - L)} L${f(x - sw)} ${f(y + L - hh)} L${f(x - w)} ${f(y + L - hh)} Z` }, g);
  };
  // the Q table: n × n boxes from (x0, y0); vals[i][j] with 0 below the diagonal; labels(i, j) for symbols
  const Q1grid = (g, x0, y0, cw, ch, vals, labels) => {
    const n = vals.length, cells = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = x0 + j * cw, y = y0 + i * ch, low = j < i;
      const r = rectEl(g, 'f-surface s-line', x, y, cw, ch, { 'stroke-width': 1.2 });
      const t = txt(g, x + cw / 2, y + ch / 2, labels ? labels(i, j) : Q1n(vals[i][j]), labels ? (low ? 'lb-mth tc-ink3' : 'lb-mth') : (low ? 'lb-s tc-ink3' : 'lb-s'));
      cells.push({ i, j, r, t, v: vals[i][j], low, x, y });
    }
    return cells;
  };
  // light the boxes whose row bit and column bit are both 1
  const Q1light = (cells, bits) => cells.forEach(c => {
    const lit = bits[c.i] === 1 && bits[c.j] === 1;
    setAttr(c.r, 'class', lit ? (c.low ? 'f-gold-soft s-line' : 'f-gold-soft s-gold') : 'f-surface s-line');
    setAttr(c.r, 'stroke-width', lit && !c.low ? 2 : 1.2);
  });
  const Q1E = (Q, x) => { let e = 0; for (let i = 0; i < Q.length; i++) for (let j = 0; j < Q.length; j++) e += x[i] * Q[i][j] * x[j]; return e; };
  // numbers written as a sum, e.g. "−2 + 1 − 3"
  const Q1sum = vs => vs.length ? vs.map((v, i) => i === 0 ? Q1n(v) : (v < 0 ? ' − ' + Q1n(-v) : ' + ' + Q1n(v))).join('') : '0';
  const Q1name = (i, j) => 'Q' + Q1sub(i + 1) + Q1sub(j + 1);
  const Q1and = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  /* fig-Q1-m: three bits light up the boxes that count */
  addAnim('fig-Q1-m', () => {
    const g = $('Q1m-g'), r1 = $('Q1m-r1'), r2 = $('Q1m-r2');
    const btn = [$('Q1m-b1'), $('Q1m-b2'), $('Q1m-b3')];
    const Q = [[-2, 3, 1], [0, -1, 2], [0, 0, -3]];
    const X0 = 110, Y0 = 70, CW = 70, CH = 50;
    const cells = Q1grid(g, X0, Y0, CW, CH, Q);
    const colB = [], rowB = [];
    for (let i = 0; i < 3; i++) {
      txt(g, X0 + (i + 0.5) * CW, 16, 'x' + Q1sub(i + 1), 'lb-mth');
      colB.push(Q1bit(g, X0 + (i + 0.5) * CW, 44, 14));
      txt(g, 42, Y0 + (i + 0.5) * CH, 'x' + Q1sub(i + 1), 'lb-mth');
      rowB.push(Q1bit(g, 76, Y0 + (i + 0.5) * CH, 14));
    }
    txt(g, X0 + 1.5 * CW, 240, 'diagonal = single costs', 'lb-xs tc-ice');
    txt(g, X0 + 1.5 * CW, 258, 'above = pair costs · below = 0', 'lb-xs');
    // the energy
    txt(g, 515, 22, 'energy = sum of the lit boxes', 'lb-xs');
    const sumT = Q1big(txt(g, 515, 54, '', 'lb-mth'), 20), eT = txt(g, 515, 90, '', 'lb-xl tc-gold');
    // all 8 patterns
    const P = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const ZY = 150, KY = 20, BX = k => 386 + 38 * k;
    txt(g, 515, 128, 'energy of all 8 patterns', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: 368, y1: ZY, x2: 662, y2: ZY });
    lineEl(g, 's-line', 1, { x1: 368, y1: ZY + 4 * KY, x2: 662, y2: ZY + 4 * KY, 'stroke-dasharray': '3 4' });
    txt(g, 360, ZY, '0', 'lb-m', 'end'); txt(g, 360, ZY + 4 * KY, '−4', 'lb-m', 'end');
    const bars = P.map((x, k) => {
      const e = Q1E(Q, x);
      return { e, x, r: rectEl(g, 'f-dot', BX(k) - 11, ZY, 22, Math.max(0, -e * KY)), z: e === 0 ? lineEl(g, 's-dot', 3, { x1: BX(k) - 11, y1: ZY, x2: BX(k) + 11, y2: ZY }) : null, lab: txt(g, BX(k), ZY + 4 * KY + 18, x.join(''), 'lb-m') };
    });
    txt(g, BX(5), ZY + 4 * KY + 36, 'lowest', 'lb-xs tc-gold');
    const bits = [1, 0, 1];
    const ORDER = [5, 0, 1, 4, 7, 6, 3, 2];
    let demo = !reduceMotion, dd = 0, di = 0;
    btn.forEach((b, i) => b.addEventListener('click', () => { demo = false; bits[i] = 1 - bits[i]; }));
    return {
      step(dt) {
        if (!demo) return;
        dd += dt;
        if (dd > 3) { dd = 0; di = (di + 1) % ORDER.length; P[ORDER[di]].forEach((v, i) => { bits[i] = v; }); }
      },
      draw() {
        btn.forEach((b, i) => { setAttr(b, 'aria-pressed', bits[i] ? 'true' : 'false'); setText(b, 'x' + Q1sub(i + 1) + ' = ' + bits[i]); });
        colB.forEach((b, i) => b.set(bits[i])); rowB.forEach((b, i) => b.set(bits[i]));
        Q1light(cells, bits);
        const lit = cells.filter(c => !c.low && bits[c.i] && bits[c.j]), vals = lit.map(c => c.v), E = Q1E(Q, bits);
        setText(sumT, lit.length ? Q1sum(vals) : 'no box is lit');
        setText(eT, 'E = ' + Q1n(E));
        const k = P.findIndex(p => p.join('') === bits.join(''));
        bars.forEach((b, i) => { setAttr(b.r, 'class', i === k ? 'f-gold' : 'f-dot'); if (b.z) setAttr(b.z, 'class', i === k ? 's-gold' : 's-dot'); setAttr(b.lab, 'class', i === k ? 'lb-m tc-gold' : 'lb-m'); });
        const names = lit.map(c => Q1name(c.i, c.j) + ' = ' + Q1n(c.v));
        const lowLit = cells.filter(c => c.low && bits[c.i] && bits[c.j]).length;
        const lowS = lowLit === 0 ? '' : lowLit === 1 ? ' The lit box below the diagonal holds 0.' : ' The lit boxes below the diagonal hold 0.';
        setText(r1, 'x = (' + bits.join(', ') + '). ' + (lit.length === 0 ? 'No box is lit.' : lit.length === 1 ? 'The lit box is ' + names[0] + '.' : 'The lit boxes are ' + Q1and(names) + '.') + lowS);
        setText(r2, (lit.length === 0 ? 'E = 0. Nothing is on, so nothing is paid.' : 'E = ' + Q1sum(vals) + (lit.length > 1 ? ' = ' + Q1n(E) : '') + '.') + (E === -4 ? ' This is the lowest of all 8 patterns.' : ' The lowest of all 8 patterns is 101, at −4.'));
      }
    };
  });

  /* fig-Q1-s2: squaring a bit gives the bit back */
  addAnim('fig-Q1-s2', () => {
    const g = $('Q1s2-g'), r1 = $('Q1s2-r1'), r2 = $('Q1s2-r2');
    const S = stager('Q1s2', 4, [3.6, 4, 5.2, 5.2]);
    const RY = [40, 86, 132, 178];
    const bands = RY.map(y => rectEl(g, 'f-gold-soft', 16, y - 20, 648, 40, { rx: 8 }));
    const rows = RY.map(() => mk('g', {}, g));
    Q1bit(rows[0], 56, RY[0], 14).set(0); Q1bit(rows[1], 56, RY[1], 14).set(1);
    Q1spinDown(rows[2], 56, RY[2], 14);
    rectEl(rows[3], 'f-panel s-ink3', 42, RY[3] - 14, 28, 28, { rx: 6, 'stroke-width': 1.5 }); txt(rows[3], 56, RY[3], '2', 'lb-s');
    const LAB = ['x = 0', 'x = 1', 's = −1', 'the number 2'], PROD = ['0 × 0 = 0', '1 × 1 = 1', '(−1) × (−1) = +1', '2 × 2 = 4'];
    const VER = [['same as x ✔', 'lb-s tc-green'], ['same as x ✔', 'lb-s tc-green'], ['s² = 1 for spins', 'lb-s tc-heat'], ['4 ≠ 2 ✗', 'lb-s tc-heat']];
    RY.forEach((y, i) => {
      Q1big(txt(rows[i], 90, y, LAB[i], 'lb-mth', 'start'), 18);
      Q1big(txt(rows[i], 340, y, PROD[i], 'lb-mth'), 20);
      txt(rows[i], 560, y, VER[i][0], VER[i][1]);
    });
    const R1 = ['A bit that is off, x = 0.', 'A bit that is on, x = 1.', 'Compare a spin that is down, s = −1.', 'Compare an ordinary number, 2.'];
    const R2 = ['0 × 0 = 0, so x² = x ✔', '1 × 1 = 1, so x² = x ✔ Both bit values square to themselves.', '(−1) × (−1) = +1. A spin always squares to 1, so a down spin does not give itself back. That is the spin rule s² = 1 from Lesson I1.', '2 × 2 = 4, which is far from 2. The rule x² = x works only for 0 and 1, so it is a rule just for bits.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        rows.forEach((r, i) => op(r, i < k ? 0.6 : i === k ? S.e(0.8) : 0));
        bands.forEach((b, i) => op(b, i === k ? 0.85 : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q1-s3: two switches on one wire, the lamp lights only when both are on */
  addAnim('fig-Q1-s3', () => {
    const g = $('Q1s3-g'), r1 = $('Q1s3-r1'), r2 = $('Q1s3-r2');
    const S = stager('Q1s3', 4, [3.6, 3.6, 3.6, 4.8]);
    const TY = 46, BY = 150, LX = 70, RX = 600, LY = 98;
    const w = (x1, y1, x2, y2) => lineEl(g, 's-ink2', 2.4, { x1, y1, x2, y2, 'stroke-linecap': 'round' });
    w(LX, TY, LX, 88); w(LX, 100, LX, BY); w(LX, BY, RX, BY); w(RX, BY, RX, LY + 18); w(RX, LY - 18, RX, TY);
    w(LX, TY, 220, TY); w(280, TY, 380, TY); w(440, TY, RX, TY);
    lineEl(g, 's-ink', 2.4, { x1: LX - 16, y1: 88, x2: LX + 16, y2: 88 }); lineEl(g, 's-ink', 5, { x1: LX - 8, y1: 100, x2: LX + 8, y2: 100 });
    txt(g, LX + 24, 94, 'battery', 'lb-xs', 'start');
    const glow = circ(g, 'f-gold-soft', RX, LY, 32);
    const bulb = circ(g, 'f-surface s-ink3', RX, LY, 18, { 'stroke-width': 2 });
    lineEl(g, 's-ink3', 1.6, { x1: RX - 9, y1: LY - 9, x2: RX + 9, y2: LY + 9 }); lineEl(g, 's-ink3', 1.6, { x1: RX + 9, y1: LY - 9, x2: RX - 9, y2: LY + 9 });
    txt(g, RX - 40, LY, 'lamp', 'lb-xs', 'end');
    const SW = [220, 380], levers = SW.map(x => { circ(g, 'f-ink2', x, TY, 4); circ(g, 'f-ink2', x + 60, TY, 4); return lineEl(g, 's-ink', 3, { x1: x, y1: TY, x2: x + 60, y2: TY, 'stroke-linecap': 'round' }); });
    const bits = SW.map((x, i) => { txt(g, x + 30, 128, 'switch ' + (i + 1) + ' · x' + Q1sub(i + 1), 'lb-xs'); return Q1bit(g, x + 30, 96, 14); });
    const prod = Q1big(txt(g, 340, 188, '', 'lb-mth'), 19);
    const PAT = [[0, 0], [1, 0], [0, 1], [1, 1]];
    const ang = [0.5, 0.5];
    const R1 = ['00, both switches open.', '10, only switch 1 closed.', '01, only switch 2 closed.', '11, both switches closed.'];
    const R2 = ['x₁x₂ = 0 × 0 = 0. The lamp stays dark.', 'x₁x₂ = 1 × 0 = 0. The gap at switch 2 still stops the current.', 'x₁x₂ = 0 × 1 = 0. The gap at switch 1 stops the current.', 'x₁x₂ = 1 × 1 = 1. Only now does the lamp light, so the product is a both-on detector.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, p = PAT[k];
        levers.forEach((lv, i) => {
          const tgt = p[i] ? 0 : 0.5;
          ang[i] += (tgt - ang[i]) * (reduceMotion ? 1 : 0.2); if (Math.abs(tgt - ang[i]) < 0.002) ang[i] = tgt;
          lv.setAttribute('x2', (SW[i] + 60 * Math.cos(ang[i])).toFixed(1)); lv.setAttribute('y2', (TY - 60 * Math.sin(ang[i])).toFixed(1));
          bits[i].set(p[i]);
        });
        const on = p[0] * p[1] === 1;
        setAttr(bulb, 'class', on ? 'f-gold s-gold' : 'f-surface s-ink3'); op(glow, on ? 0.9 : 0);
        setText(prod, 'x₁ × x₂ = ' + p[0] + ' × ' + p[1] + ' = ' + p[0] * p[1]);
        setAttr(prod, 'class', on ? 'lb-mth tc-gold' : 'lb-mth');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q1-s9: cross out the rows and columns whose bit is 0 (pattern 110) */
  addAnim('fig-Q1-s9', () => {
    const g = $('Q1s9-g'), r1 = $('Q1s9-r1'), r2 = $('Q1s9-r2');
    const S = stager('Q1s9', 5, [4.2, 4.8, 4.2, 4.2, 5.6]);
    const X0 = 150, Y0 = 62, CW = 74, CH = 50, bitsV = [1, 1, 0];
    const Z = [[1, 1, 1], [0, 1, 1], [0, 0, 1]];
    const cells = Q1grid(g, X0, Y0, CW, CH, Z.map(r => r.map(() => 0)), (i, j) => j < i ? '0' : Q1name(i, j));
    for (let i = 0; i < 3; i++) {
      txt(g, X0 + (i + 0.5) * CW, 14, 'x' + Q1sub(i + 1), 'lb-mth'); Q1bit(g, X0 + (i + 0.5) * CW, 40, 13).set(bitsV[i]);
      txt(g, 92, Y0 + (i + 0.5) * CH, 'x' + Q1sub(i + 1), 'lb-mth'); Q1bit(g, 122, Y0 + (i + 0.5) * CH, 13).set(bitsV[i]);
    }
    const ring = rectEl(g, 's-gold', X0 + CW + 2, Y0 + 2, CW - 4, CH - 4, { fill: 'none', 'stroke-width': 2.6, rx: 4 });
    const rowX = lineEl(g, 's-heat', 3, { x1: X0 - 6, y1: Y0 + 2.5 * CH, x2: X0 + 3 * CW + 6, y2: Y0 + 2.5 * CH, 'stroke-linecap': 'round' });
    const colX = lineEl(g, 's-heat', 3, { x1: X0 + 2.5 * CW, y1: Y0 - 6, x2: X0 + 2.5 * CW, y2: Y0 + 3 * CH + 6, 'stroke-linecap': 'round' });
    const t1 = txt(g, 404, 70, 'box (1, 2) gives', 'lb-xs', 'start'), t2 = Q1big(txt(g, 404, 96, 'x₁ × Q₁₂ × x₂ = Q₁₂', 'lb-mth', 'start'), 17);
    const t3 = txt(g, 404, 136, 'x₃ = 0, so row 3 adds 0', 'lb tc-heat', 'start'), t4 = txt(g, 404, 162, 'x₃ = 0, so column 3 adds 0', 'lb tc-heat', 'start');
    const t5 = Q1big(txt(g, 404, 204, 'xᵀQx = Q₁₁ + Q₁₂ + 0 + Q₂₂', 'lb-mth tc-gold', 'start'), 17);
    const R1 = ['The pattern x = 110 along the top and down the side.', 'Each box multiplies its number by its row bit and its column bit.', 'x₃ = 0, so every box in row 3 is multiplied by 0.', 'x₃ = 0, so every box in column 3 is multiplied by 0 too.', 'The boxes left are the ones that count.'];
    const R2 = ['The rows carry the bits x₁, x₂, x₃, and so do the columns.', 'Box (1, 2) gives x₁ × Q₁₂ × x₂ = 1 × Q₁₂ × 1 = Q₁₂.', 'Cross out row 3. Whatever its boxes hold, they add 0.', 'Cross out column 3 as well.', 'xᵀQx = Q₁₁ + Q₁₂ + 0 + Q₂₂, the boxes whose row bit and column bit are both 1.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        if (k === 4) Q1light(cells, bitsV); else cells.forEach(c => { setAttr(c.r, 'class', 'f-surface s-line'); setAttr(c.r, 'stroke-width', 1.2); });
        cells.forEach(c => op(c.t, (k >= 2 && c.i === 2) || (k >= 3 && c.j === 2) ? 0.3 : 1));
        op(ring, k === 1 ? 1 : 0);
        op(rowX, k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0); op(colX, k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0);
        op(t1, k === 1 ? 1 : k > 1 ? 0.5 : 0); op(t2, k === 1 ? 1 : k > 1 ? 0.5 : 0);
        op(t3, k >= 2 ? 1 : 0); op(t4, k >= 3 ? 1 : 0); op(t5, k === 4 ? S.e(1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q1-e1: two bits, all four patterns */
  addAnim('fig-Q1-e1', () => {
    const g = $('Q1e1-g'), r1 = $('Q1e1-r1'), r2 = $('Q1e1-r2');
    const S = stager('Q1e1', 8, [4.4, 4.8, 4, 3.8, 4, 4, 4.6, 5.4], 'Q1-ex1-w');
    const Q = [[-1, 2], [0, -1]], X0 = 130, Y0 = 70, CW = 80, CH = 56;
    const cells = Q1grid(g, X0, Y0, CW, CH, Q);
    const colB = [], rowB = [];
    for (let i = 0; i < 2; i++) {
      txt(g, X0 + (i + 0.5) * CW, 16, 'x' + Q1sub(i + 1), 'lb-mth'); colB.push(Q1bit(g, X0 + (i + 0.5) * CW, 44, 14));
      txt(g, 66, Y0 + (i + 0.5) * CH, 'x' + Q1sub(i + 1), 'lb-mth'); rowB.push(Q1bit(g, 100, Y0 + (i + 0.5) * CH, 14));
    }
    const tag1 = txt(g, X0 + CW, 200, 'diagonal = single costs', 'lb-xs tc-ice'), tag2 = txt(g, X0 + CW, 216, 'above = pair cost · below = 0', 'lb-xs tc-violet');
    const form = Q1big(txt(g, X0 + CW, 234, 'E = −x₁ − x₂ + 2x₁x₂', 'lb-mth'), 18);
    // bars
    const P = [[0, 0], [1, 0], [0, 1], [1, 1]], BXs = [410, 475, 540, 605], ZY = 100, KY = 60;
    txt(g, 508, 40, 'energy of each pattern', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: 380, y1: ZY, x2: 640, y2: ZY });
    lineEl(g, 's-line', 1, { x1: 380, y1: ZY + KY, x2: 640, y2: ZY + KY, 'stroke-dasharray': '3 4' });
    txt(g, 372, ZY, '0', 'lb-m', 'end'); txt(g, 372, ZY + KY, '−1', 'lb-m', 'end');
    const bars = P.map((x, k) => {
      const e = Q1E(Q, x), gr = mk('g', {}, g);
      const r = e < 0 ? rectEl(gr, 'f-dot', BXs[k] - 17, ZY, 34, -e * KY) : lineEl(gr, 's-dot', 4, { x1: BXs[k] - 17, y1: ZY, x2: BXs[k] + 17, y2: ZY });
      txt(gr, BXs[k], 176, Q1n(e), 'lb-m'); txt(gr, BXs[k], 196, x.join(''), 'lb-s');
      return { gr, r, e };
    });
    const lows = [txt(g, BXs[1], 214, 'lowest', 'lb-xs tc-gold'), txt(g, BXs[2], 214, 'lowest', 'lb-xs tc-gold')];
    const BITS = [null, null, null, [0, 0], [1, 0], [0, 1], [1, 1], null];
    const R1 = ['A 2-bit table, Q₁₁ = −1, Q₁₂ = 2, Q₂₂ = −1.', 'Read the table.', 'Write the energy.', '00 gives E = 0.', '10 gives E = −1.', '01 gives E = −1.', '11 gives E = −1 − 1 + 2 = 0.', 'The lowest energy is −1, at 10 and at 01.'];
    const R2 = ['The box below the diagonal holds 0. Which pattern of two bits has the lowest energy?', 'Q₁₁ = −1 and Q₂₂ = −1 on the diagonal are single costs. Q₁₂ = 2 above it is the pair cost.', 'E = −x₁ − x₂ + 2x₁x₂, with a plus sign in front of the pair term.', 'No bit is on, so no box is lit and nothing is paid.', 'Only box (1, 1) is lit. Bit 1 alone earns −1.', 'Only box (2, 2) is lit. Bit 2 alone earns −1.', 'All four boxes are lit. The pair cost +2 cancels the two rewards, and the box below adds 0.', 'Each bit alone earns −1, and switching on both adds the pair cost +2, so exactly one bit on is best.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const b = BITS[k] || (k === 7 ? (Math.floor(S.t / 1.4) % 2 ? [0, 1] : [1, 0]) : [0, 0]);
        colB.forEach((c, i) => c.set(b[i])); rowB.forEach((c, i) => c.set(b[i]));
        if (k === 1 || k === 2) cells.forEach(c => { setAttr(c.r, 'class', c.low ? 'f-panel s-line' : c.i === c.j ? 'f-ice-soft s-ice' : 'f-violet-soft s-violet'); setAttr(c.r, 'stroke-width', 1.4); });
        else if (k >= 3) Q1light(cells, b);
        else cells.forEach(c => { setAttr(c.r, 'class', 'f-surface s-line'); setAttr(c.r, 'stroke-width', 1.2); });
        op(tag1, k === 1 ? 1 : 0); op(tag2, k === 1 ? 1 : 0); op(form, k >= 2 ? (k === 2 ? S.e(1) : 1) : 0);
        bars.forEach((br, i) => {
          op(br.gr, k >= 3 + i || k === 7 ? 1 : 0);
          const cur = (k >= 3 && k <= 6 && i === k - 3) || (k === 7 && (i === 1 || i === 2));
          setAttr(br.r, 'class', br.e < 0 ? (cur ? 'f-gold' : 'f-dot') : (cur ? 's-gold' : 's-dot'));
        });
        lows.forEach(l => op(l, k === 7 ? 1 : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q1-e2: three bits, all eight patterns */
  addAnim('fig-Q1-e2', () => {
    const g = $('Q1e2-g'), r1 = $('Q1e2-r1'), r2 = $('Q1e2-r2');
    const S = stager('Q1e2', 9, [4.4, 5, 3.8, 6, 4.2, 4.2, 4.2, 4.6, 5], 'Q1-ex2-w');
    const Q = [[-2, 3, 1], [0, -1, 2], [0, 0, -3]], X0 = 112, Y0 = 62, CW = 60, CH = 44;
    const cells = Q1grid(g, X0, Y0, CW, CH, Q);
    const colB = [], rowB = [];
    for (let i = 0; i < 3; i++) {
      txt(g, X0 + (i + 0.5) * CW, 14, 'x' + Q1sub(i + 1), 'lb-mth'); colB.push(Q1bit(g, X0 + (i + 0.5) * CW, 40, 12));
      txt(g, 60, Y0 + (i + 0.5) * CH, 'x' + Q1sub(i + 1), 'lb-mth'); rowB.push(Q1bit(g, 88, Y0 + (i + 0.5) * CH, 12));
    }
    const sumT = txt(g, X0 + 1.5 * CW, 222, '', 'lb-m');
    const form = Q1big(txt(g, 300, 252, 'E = −2x₁ − x₂ − 3x₃ + 3x₁x₂ + x₁x₃ + 2x₂x₃', 'lb-mth'), 16);
    const P = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const ZY = 70, KY = 30, BX = k => 372 + 39 * k;
    txt(g, 510, 40, 'energy of each pattern', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: 352, y1: ZY, x2: 660, y2: ZY });
    lineEl(g, 's-line', 1, { x1: 352, y1: ZY + 4 * KY, x2: 660, y2: ZY + 4 * KY, 'stroke-dasharray': '3 4' });
    txt(g, 346, ZY, '0', 'lb-m', 'end'); txt(g, 346, ZY + 4 * KY, '−4', 'lb-m', 'end');
    const bars = P.map((x, k) => {
      const e = Q1E(Q, x), gr = mk('g', {}, g);
      const r = e < 0 ? rectEl(gr, 'f-dot', BX(k) - 12, ZY, 24, -e * KY) : lineEl(gr, 's-dot', 4, { x1: BX(k) - 12, y1: ZY, x2: BX(k) + 12, y2: ZY });
      txt(gr, BX(k), 206, Q1n(e), 'lb-m'); txt(gr, BX(k), 224, x.join(''), 'lb-m');
      return { gr, r, e };
    });
    const lowT = txt(g, BX(5), 242, 'lowest', 'lb-xs tc-gold');
    const one = ['100 → −2', '010 → −1', '001 → −3'];
    const SUM = ['', '', '000 → 0', '', '110 → −2 − 1 + 3 = 0', '101 → −2 − 3 + 1 = −4', '011 → −1 − 3 + 2 = −2', '111 → −2 − 1 − 3 + 3 + 1 + 2 = 0', '101 → −4, the lowest'];
    const PAT = [null, null, 0, null, 4, 5, 6, 7, 5];
    const R1 = ['3 bits with the table of costs Q.', 'Write E from the table.', '000 has nothing on, so E = 0.', 'One bit on, only its own cost counts.', '110 → −2 − 1 + 3 = 0.', '101 → −2 − 3 + 1 = −4.', '011 → −1 − 3 + 2 = −2.', '111 → −2 − 1 − 3 + 3 + 1 + 2 = 0.', 'The lowest is 101 at −4.'];
    const R2 = ['Diagonal −2, −1, −3 and above it 3, 1, 2. Which of the 8 patterns is lowest?', 'E = −2x₁ − x₂ − 3x₃ + 3x₁x₂ + x₁x₃ + 2x₂x₃, with a plus sign in front of every pair term.', 'No box is lit.', '100 → −2, 010 → −1, 001 → −3. Only one diagonal box is lit each time.', 'Boxes (1, 1), (1, 2), (2, 1), (2, 2) are lit, and (2, 1) holds 0. The pair cost 3 cancels both rewards.', 'Boxes (1, 1), (1, 3), (3, 1), (3, 3) are lit, and (3, 1) holds 0. The pair cost between bits 1 and 3 is only 1.', 'Boxes (2, 2), (2, 3), (3, 2), (3, 3) are lit, and (3, 2) holds 0.', 'All 9 boxes are lit, and the 3 below the diagonal hold 0. The three pair costs add up to 6 and cancel the rewards.', 'Bits 1 and 3 have big rewards and the smallest pair cost between them.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const oi = k === 3 ? Math.min(2, Math.floor(S.t / 2)) : -1;
        const pi = k === 3 ? 1 + oi : PAT[k];
        const b = pi === null || pi === undefined ? [0, 0, 0] : P[pi];
        colB.forEach((c, i) => c.set(b[i])); rowB.forEach((c, i) => c.set(b[i]));
        if (k >= 2) Q1light(cells, b); else cells.forEach(c => { setAttr(c.r, 'class', 'f-surface s-line'); setAttr(c.r, 'stroke-width', 1.2); });
        op(form, k >= 1 ? (k === 1 ? S.e(1) : 1) : 0);
        setText(sumT, k === 3 ? one[oi] : SUM[k]); setAttr(sumT, 'class', k === 8 ? 'lb-m tc-gold' : 'lb-m');
        const seen = i => k >= 8 || (i === 0 && k >= 2) || (i >= 1 && i <= 3 && (k > 3 || (k === 3 && i - 1 <= oi))) || (i >= 4 && k >= i);
        bars.forEach((br, i) => {
          op(br.gr, seen(i) ? 1 : 0);
          const cur = i === pi && k >= 2;
          setAttr(br.r, 'class', br.e < 0 ? (cur ? 'f-gold' : 'f-dot') : (cur ? 's-gold' : 's-dot'));
        });
        op(lowT, k === 8 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q1-e3: xᵀQx for x = 101 by crossing out row 2 and column 2 */
  addAnim('fig-Q1-e3', () => {
    const g = $('Q1e3-g'), r1 = $('Q1e3-r1'), r2 = $('Q1e3-r2');
    const S = stager('Q1e3', 7, [4.4, 4.2, 4.2, 4.2, 4.6, 4.6, 5.4], 'Q1-ex3-w');
    const Q = [[-2, 3, 1], [0, -1, 2], [0, 0, -3]], X0 = 170, Y0 = 64, CW = 70, CH = 48, bitsV = [1, 0, 1];
    const cells = Q1grid(g, X0, Y0, CW, CH, Q);
    const bitG = mk('g', {}, g);
    for (let i = 0; i < 3; i++) {
      txt(g, X0 + (i + 0.5) * CW, 14, 'x' + Q1sub(i + 1), 'lb-mth'); Q1bit(bitG, X0 + (i + 0.5) * CW, 40, 13).set(bitsV[i]);
      txt(g, 112, Y0 + (i + 0.5) * CH, 'x' + Q1sub(i + 1), 'lb-mth'); Q1bit(bitG, 142, Y0 + (i + 0.5) * CH, 13).set(bitsV[i]);
    }
    const rowX = lineEl(g, 's-heat', 3, { x1: X0 - 6, y1: Y0 + 1.5 * CH, x2: X0 + 3 * CW + 6, y2: Y0 + 1.5 * CH, 'stroke-linecap': 'round' });
    const colX = lineEl(g, 's-heat', 3, { x1: X0 + 1.5 * CW, y1: Y0 - 6, x2: X0 + 1.5 * CW, y2: Y0 + 3 * CH + 6, 'stroke-linecap': 'round' });
    Q1big(txt(g, X0 + 1.5 * CW, 238, 'x = (1, 0, 1)', 'lb-mth'), 17);
    const notes = [['row 2 crossed out', 'lb tc-heat', 76], ['column 2 crossed out', 'lb tc-heat', 102], ['boxes left −2, 1, 0, −3', 'lb', 136], ['−2 + 1 + 0 − 3 = −4', 'lb-s tc-gold', 170], ['formula −2 − 3 + 1 = −4 ✔', 'lb-s tc-green', 204]].map(([s, c, y]) => txt(g, 412, y, s, c, 'start'));
    const R1 = ['The table Q from worked example 2, and x = (1, 0, 1).', 'Write the bits along the top and down the side.', 'Row 2 has x₂ = 0. Cross it out.', 'Column 2 has x₂ = 0 too. Cross it out.', 'Four boxes are left.', 'Add them, −2 + 1 + 0 − 3 = −4.', 'Check with formula (6), −2 − 3 + 1 = −4 ✔'];
    const R2 = ['xᵀQx asks for every box times its row bit and its column bit.', 'Row 1 and column 1 get the bit x₁, and so on for 2 and 3.', 'Every box in row 2 is multiplied by x₂ = 0, so the whole row adds 0.', 'Every box in column 2 is multiplied by x₂ = 0 as well.', 'Boxes (1, 1), (1, 3), (3, 1), (3, 3) hold −2, 1, 0, −3.', 'The box below the diagonal holds 0, so it changes nothing.', 'Q₁₁ + Q₃₃ + Q₁₃ = −2 − 3 + 1 = −4, the same energy, and the lowest of the 8 patterns.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(bitG, k >= 1 ? (k === 1 ? S.e(0.8) : 1) : 0);
        if (k >= 4) Q1light(cells, bitsV); else cells.forEach(c => { setAttr(c.r, 'class', 'f-surface s-line'); setAttr(c.r, 'stroke-width', 1.2); });
        cells.forEach(c => op(c.t, (k >= 2 && c.i === 1) || (k >= 3 && c.j === 1) ? 0.3 : 1));
        op(rowX, k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0); op(colX, k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0);
        notes.forEach((n, i) => op(n, k >= i + 2 ? (k === i + 2 ? S.e(0.8) : 1) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-Q1-m": {"steps": [[0, 0], [59, 61], [119, 121], [179, 181], [240, 242], [300, 302], [360, 362], [421, 423]]},
    "fig-Q1-s2": {"steps": [[71, 71], [72, 89], [152, 169], [256, 273]]},
    "fig-Q1-s3": {"steps": [[71, 71], [72, 97], [144, 169], [216, 241]], "careful": 1},
    "fig-Q1-s9": {"steps": [[83, 83], [84, 85], [180, 197], [264, 281], [349, 370]]},
    "fig-Q1-e1": {"steps": [[87, 87], [88, 89], [184, 205], [264, 265], [340, 342], [420, 422], [500, 502], [594, 679]]},
    "fig-Q1-e2": {"steps": [[87, 87], [88, 109], [188, 189], [264, 346], [384, 386], [468, 470], [552, 554], [637, 639], [729, 731]]},
    "fig-Q1-e3": {"steps": [[87, 87], [88, 105], [172, 189], [256, 273], [341, 358], [433, 450], [526, 542]]}
  });
})();
