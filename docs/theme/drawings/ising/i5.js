// The drawings of lesson I5, "The plus-sign form, as D-Wave writes it". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, bracket, circ, clamp, lerp, line, lineEl, minus, mk, op, pathEl, pos, rectEl, setAttr, setText, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // numbers with a true minus sign and no trailing zeros: −0.5, 1.25, 0
  const I5n = v => { const r = Math.round(v * 100) / 100; return Math.abs(r) < 1e-9 ? '0' : minus(String(r)); };
  const I5P = v => '(' + I5n(v) + ')';
  const I5S = s => s > 0 ? '(+1)' : '(−1)';
  const I5A = s => s > 0 ? '↑' : '↓';
  const I5big = (el, px) => { el.setAttribute('style', 'font-size:' + px + 'px'); return el; };
  // an arrow inside a spin circle, pointing up or down
  const I5arrowPath = (x, y, r, up) => {
    const u = up ? 1 : -1, L = r * 0.64, hh = r * 0.5, w = r * 0.42, sw = r * 0.13;
    const ty = y - u * L, by = y - u * (L - hh), ey = y + u * L, f = v => v.toFixed(1);
    return `M${f(x)} ${f(ty)} L${f(x + w)} ${f(by)} L${f(x + sw)} ${f(by)} L${f(x + sw)} ${f(ey)} L${f(x - sw)} ${f(ey)} L${f(x - sw)} ${f(by)} L${f(x - w)} ${f(by)} Z`;
  };
  // a spin: a circle with an arrow; up is blue, down is grey
  const I5spin = (g, x, y, r) => {
    const gr = mk('g', {}, g);
    const c = circ(gr, 'f-ice-soft s-ice', x, y, r, { 'stroke-width': 2 });
    const ar = mk('path', { class: 'f-ice' }, gr);
    const o = { g: gr, s: 0, set(s) { if (s === o.s) return o; o.s = s; setAttr(c, 'class', s > 0 ? 'f-ice-soft s-ice' : 'f-panel s-ink2'); setAttr(ar, 'class', s > 0 ? 'f-ice' : 'f-ink2'); ar.setAttribute('d', I5arrowPath(x, y, r, s > 0)); return o; } };
    return o.set(1);
  };
  // a bond: green when the pair is in the state it likes, orange dashes when not
  const I5bond = (ln, happy) => { setAttr(ln, 'class', happy ? 's-green' : 's-heat'); setAttr(ln, 'stroke-dasharray', happy ? 'none' : '6 4'); };

  /* fig-I5-m: two control panels, the plus-sign numbers follow with opposite signs */
  addAnim('fig-I5-m', () => {
    const g = $('I5m-g'), slJ = $('I5m-J'), sl1 = $('I5m-h1'), sl2 = $('I5m-h2');
    const oJ = $('I5m-Jo'), o1 = $('I5m-h1o'), o2 = $('I5m-h2o'), r1 = $('I5m-r1'), r2 = $('I5m-r2');
    const b1 = $('I5m-s1'), b2 = $('I5m-s2');
    rectEl(g, 'f-panel s-line', 4, 6, 312, 146, { rx: 10, 'stroke-width': 1 });
    rectEl(g, 'f-panel s-line', 364, 6, 312, 146, { rx: 10, 'stroke-width': 1 });
    txt(g, 160, 24, 'Minus-sign form', 'lb-s'); txt(g, 520, 24, 'Plus-sign form, as D-Wave', 'lb-s');
    txt(g, 160, 50, 'E = −J₁₂s₁s₂ − h₁s₁ − h₂s₂', 'lb-mth'); txt(g, 520, 50, 'E′ = h′₁s₁ + h′₂s₂ + J′₁₂s₁s₂', 'lb-mth');
    const ROWS = [82, 108, 134], K = 120 / 6;
    const mkGauge = (x0, y, lab) => {
      txt(g, x0 - 32, y, lab, 'lb-mth', 'start');
      lineEl(g, 's-ink3', 1, { x1: x0, y1: y, x2: x0 + 120, y2: y });
      lineEl(g, 's-ink3', 1.2, { x1: x0 + 60, y1: y - 10, x2: x0 + 60, y2: y + 10 });
      return { z: x0 + 60, bar: rectEl(g, 'f-green', x0 + 60, y - 7, 0, 14, { rx: 3 }), val: txt(g, x0 + 126, y, '', 'lb-m', 'start'), mean: txt(g, x0 + 167, y, '', 'lb-xs', 'start') };
    };
    const L = [mkGauge(46, ROWS[0], 'J₁₂'), mkGauge(46, ROWS[1], 'h₁'), mkGauge(46, ROWS[2], 'h₂')];
    const R = [mkGauge(406, ROWS[0], 'J′₁₂'), mkGauge(406, ROWS[1], 'h′₁'), mkGauge(406, ROWS[2], 'h′₂')];
    ROWS.forEach(y => { txt(g, 340, y - 9, '× (−1)', 'lb-xs'); arrowEl(g, 'ink3', 1.4, 7).set(322, y + 5, 358, y + 5); });
    // meaning of a number: kind 0 = pair, 1 = field; agreeOrUp = the number says "agree" or "up"
    const meanOf = (kind, v, likesWhenPositive) => {
      if (Math.abs(v) < 1e-9) return { t: kind === 0 ? 'not linked' : 'no pull', c: 'f-dot' };
      const pos = (v > 0) === likesWhenPositive;
      if (kind === 0) return pos ? { t: 'likes to agree', c: 'f-green' } : { t: 'likes to disagree', c: 'f-heat' };
      return pos ? { t: 'likes up', c: 'f-ice' } : { t: 'likes down', c: 'f-violet' };
    };
    const TC = { 'f-green': 'lb-xs tc-green', 'f-heat': 'lb-xs tc-heat', 'f-ice': 'lb-xs tc-ice', 'f-violet': 'lb-xs tc-violet', 'f-dot': 'lb-xs tc-ink3' };
    const setGauge = (G, kind, vShow, vTrue, likesWhenPositive) => {
      const w = Math.abs(vShow) * K;
      G.bar.setAttribute('x', (vShow >= 0 ? G.z : G.z - w).toFixed(1)); G.bar.setAttribute('width', w.toFixed(1));
      const m = meanOf(kind, vTrue, likesWhenPositive);
      setAttr(G.bar, 'class', m.c); setText(G.val, I5n(vTrue)); setText(G.mean, m.t); setAttr(G.mean, 'class', TC[m.c]);
    };
    // the table of all four states
    const COLX = [220, 340, 460, 580], ST = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    const hl = rectEl(g, 'f-gold-soft', 166, 162, 108, 100, { rx: 8 });
    txt(g, 14, 178, 'state', 'lb-xs', 'start'); txt(g, 14, 206, 'E, minus-sign form', 'lb-xs', 'start');
    txt(g, 14, 230, 'E′, plus-sign form', 'lb-xs', 'start'); txt(g, 14, 254, 'equal?', 'lb-xs', 'start');
    const cols = ST.map(([a, b], i) => {
      const x = COLX[i];
      I5spin(g, x - 13, 178, 10).set(a); I5spin(g, x + 13, 178, 10).set(b);
      return { e: txt(g, x, 206, '', 'lb-m'), ep: txt(g, x, 230, '', 'lb-m'), ok: txt(g, x, 254, '✔', 'lb-g tc-green'), low: txt(g, x, 276, 'lowest', 'lb-xs tc-gold') };
    });
    const En = (J, h1, h2, a, b) => -J * a * b - h1 * a - h2 * b;
    const Ep = (Jp, h1p, h2p, a, b) => h1p * a + h2p * b + Jp * a * b;
    let s1 = 1, s2 = 1, demo = !reduceMotion, dd = 0, di = 0;
    const cur = [1, 0.5, 0];
    const DEMO = [[1, 0.5, 0, 1, 1], [-2, 0, 0, 1, -1], [2, -1, 0, 1, -1], [1, 0.5, -0.25, 1, 1], [0, 1.5, -1, -1, 1], [-1, 2, 2, 1, 1]];
    const stop = () => { demo = false; };
    [slJ, sl1, sl2].forEach(s => s.addEventListener('input', stop));
    b1.addEventListener('click', () => { stop(); s1 = -s1; });
    b2.addEventListener('click', () => { stop(); s2 = -s2; });
    return {
      step(dt) {
        if (!demo) return;
        dd += dt;
        if (dd > 4.2) { dd = 0; di = (di + 1) % DEMO.length; const p = DEMO[di]; slJ.value = String(p[0]); sl1.value = String(p[1]); sl2.value = String(p[2]); s1 = p[3]; s2 = p[4]; }
      },
      draw() {
        const J = Number(slJ.value), h1 = Number(sl1.value), h2 = Number(sl2.value), tgt = [J, h1, h2];
        setText(oJ, I5n(J)); setText(o1, I5n(h1)); setText(o2, I5n(h2));
        for (let i = 0; i < 3; i++) { cur[i] += (tgt[i] - cur[i]) * (reduceMotion ? 1 : 0.22); if (Math.abs(tgt[i] - cur[i]) < 0.005) cur[i] = tgt[i]; }
        setGauge(L[0], 0, cur[0], J, true); setGauge(L[1], 1, cur[1], h1, true); setGauge(L[2], 1, cur[2], h2, true);
        setGauge(R[0], 0, -cur[0], -J, false); setGauge(R[1], 1, -cur[1], -h1, false); setGauge(R[2], 1, -cur[2], -h2, false);
        const es = ST.map(([a, b]) => En(J, h1, h2, a, b)), lo = Math.min(...es);
        cols.forEach((c, i) => {
          const [a, b] = ST[i];
          setText(c.e, I5n(es[i])); setText(c.ep, I5n(Ep(-J, -h1, -h2, a, b)));
          op(c.low, Math.abs(es[i] - lo) < 1e-9 ? 1 : 0);
        });
        const k = ST.findIndex(([a, b]) => a === s1 && b === s2);
        hl.setAttribute('x', String(COLX[k] - 54));
        const names = ST.filter((st, i) => Math.abs(es[i] - lo) < 1e-9).map(([a, b]) => I5A(a) + I5A(b));
        const lowS = names.length === 4 ? 'All four states tie at 0 in both forms.' : names.length === 1 ? 'The lowest state is ' + names[0] + ' in both forms.' : 'The lowest states are ' + names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] + ' in both forms.';
        setText(r1, 'State ' + I5A(s1) + I5A(s2) + '. Minus-sign form, E = −' + I5P(J) + I5S(s1) + I5S(s2) + ' − ' + I5P(h1) + I5S(s1) + ' − ' + I5P(h2) + I5S(s2) + ' = ' + I5n(es[k]));
        setText(r2, 'Plus-sign form, E′ = ' + I5P(-h1) + I5S(s1) + ' + ' + I5P(-h2) + I5S(s2) + ' + ' + I5P(-J) + I5S(s1) + I5S(s2) + ' = ' + I5n(Ep(-J, -h1, -h2, s1, s2)) + ', the same ✔ ' + lowS);
      }
    };
  });

  /* fig-I5-s5: the minus sign hops into the number */
  addAnim('fig-I5-s5', () => {
    const g = $('I5s5-g'), r1 = $('I5s5-r1'), r2 = $('I5s5-r2');
    const S = stager('I5s5', 4, [3.6, 4.4, 4.6, 5.4]);
    const Y = 62;
    txt(g, 100, Y, 'J₁₂ = 2', 'lb-s');
    const mi = I5big(txt(g, 232, Y, '−', 'lb-mth'), 30);
    const jj = I5big(txt(g, 292, Y, 'J₁₂', 'lb-mth'), 28);
    I5big(txt(g, 352, Y, 's₁', 'lb-mth'), 28); I5big(txt(g, 392, Y, 's₂', 'lb-mth'), 28);
    const bl = I5big(txt(g, 254, Y, '(', 'lb-mth'), 30), br = I5big(txt(g, 330, Y, ')', 'lb-mth'), 30);
    const brace = pathEl(g, 's-gold', 1.6);
    brace.setAttribute('d', `M252 86 Q252 94 262 94 L284 94 Q292 94 292 101 Q292 94 300 94 L322 94 Q332 94 332 86`);
    const nameL = txt(g, 292, 116, 'call it J′₁₂ = −2', 'lb-s tc-gold');
    const eqR = mk('g', {}, g);
    I5big(txt(eqR, 446, Y, '=', 'lb-mth'), 28); I5big(txt(eqR, 500, Y, 'J′₁₂', 'lb-mth tc-gold'), 28);
    I5big(txt(eqR, 560, Y, 's₁', 'lb-mth'), 28); I5big(txt(eqR, 600, Y, 's₂', 'lb-mth'), 28);
    const tab = mk('g', {}, g);
    txt(tab, 90, 148, 'state', 'lb-xs'); txt(tab, 270, 148, 'minus sign in front', 'lb-xs'); txt(tab, 480, 148, 'minus sign on the number', 'lb-xs'); txt(tab, 620, 148, 'same?', 'lb-xs');
    lineEl(tab, 's-line', 1, { x1: 40, y1: 160, x2: 650, y2: 160 });
    [[1, 176, '−(2)(+1)(+1) = −2', '(−2)(+1)(+1) = −2'], [-1, 204, '−(2)(+1)(−1) = +2', '(−2)(+1)(−1) = +2']].forEach(([b, y, a1, a2]) => {
      I5spin(tab, 78, y, 9).set(1); I5spin(tab, 102, y, 9).set(b);
      txt(tab, 270, y, a1, 'lb-m'); txt(tab, 480, y, a2, 'lb-m'); txt(tab, 620, y, '✔', 'lb-g tc-green');
    });
    const R1 = ['One pair’s term in the minus-sign form, with J₁₂ = 2.', 'The minus sign hops onto J₁₂.', 'The bracket gets its own name, J′₁₂.', 'Check on two states.'];
    const R2 = ['The minus sign stands in front, outside the number J₁₂.', 'By rule (2), −(a × b) = (−a) × b, so the minus sign can sit on any one factor.', 'J′₁₂ = −J₁₂ = −2, so the term is now J′₁₂s₁s₂ with nothing in front.', 'Both ways give −2 for ↑↑ and +2 for ↑↓ ✔ The value never changed.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = k === 1 ? S.e(1.6) : k > 1 ? 1 : 0;
        const x = lerp(232, 272, e), y = Y - 34 * Math.sin(Math.PI * e);
        mi.setAttribute('x', x.toFixed(1)); mi.setAttribute('y', y.toFixed(1));
        jj.setAttribute('x', lerp(292, 300, e).toFixed(1));
        op(bl, e); op(br, e);
        const e2 = k === 2 ? S.e(1.2) : k > 2 ? 1 : 0;
        op(brace, e2); op(nameL, e2); op(eqR, e2);
        op(tab, k === 3 ? S.e(1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I5-s9: the meaning table, one sign flipping at a time */
  addAnim('fig-I5-s9', () => {
    const g = $('I5s9-g'), r1 = $('I5s9-r1'), r2 = $('I5s9-r2');
    const S = stager('I5s9', 6, [4.2, 5, 5, 5, 5, 5.4]);
    const RY = [62, 102, 142, 182], XM = 330, XP = 560;
    txt(g, 110, 24, 'meaning', 'lb-xs'); txt(g, XM, 24, 'minus-sign form', 'lb-s'); txt(g, XP, 24, 'plus-sign form', 'lb-s');
    lineEl(g, 's-line', 1, { x1: 16, y1: 38, x2: 664, y2: 38 });
    const bands = RY.map(y => rectEl(g, 'f-gold-soft', 16, y - 19, 648, 38, { rx: 8, opacity: 0 }));
    const MEAN = ['likes to agree', 'likes to disagree', 'likes up', 'likes down'];
    const MINUS = ['J > 0', 'J < 0', 'h > 0', 'h < 0'], PLUS = ['J′ < 0', 'J′ > 0', 'h′ < 0', 'h′ > 0'];
    const WHY = ['adds J′ × (+1)', 'adds J′ × (−1)', 'adds h′ × (+1)', 'adds h′ × (−1)'];
    RY.forEach((y, i) => {
      if (i < 2) { I5spin(g, 30, y, 9).set(1); I5spin(g, 52, y, 9).set(i === 0 ? 1 : -1); }
      else I5spin(g, 41, y, 9).set(i === 2 ? 1 : -1);
      txt(g, 72, y, MEAN[i], 'lb', 'start');
      I5big(txt(g, XM, y, MINUS[i], 'lb-mth'), 21);
    });
    const qs = RY.map(y => txt(g, XP, y, '?', 'lb-s tc-ink3'));
    const pl = RY.map((y, i) => I5big(txt(g, XP, y, PLUS[i], 'lb-mth tc-gold'), 21));
    const why = RY.map((y, i) => txt(g, XP, y + 16, WHY[i], 'lb-xs'));
    const mover = I5big(txt(g, XM, RY[0], '', 'lb-mth tc-gold'), 21), flipL = txt(g, 445, RY[0] - 14, '× (−1)', 'lb-xs tc-heat');
    const capt = txt(g, 340, 226, 'same meanings, opposite signs', 'lb-s tc-gold');
    const R1 = ['The minus-sign column, from Lessons I1 and I2.', 'Likes to agree. J > 0 becomes J′ < 0.', 'Likes to disagree. J < 0 becomes J′ > 0.', 'Likes up. h > 0 becomes h′ < 0.', 'Likes down. h < 0 becomes h′ > 0.', 'Same meanings, opposite signs.'];
    const R2 = ['J > 0 likes to agree and h > 0 likes up, because of the minus signs in front of the sums.', 'In the plus-sign form an agreeing pair adds J′ × (+1) = J′, which is low only when J′ is negative.', 'A disagreeing pair adds J′ × (−1) = −J′, which is low only when J′ is positive.', 'A spin pointing up adds h′ × (+1) = h′, which is low only when h′ is negative.', 'A spin pointing down adds h′ × (−1) = −h′, which is low only when h′ is positive.', 'Each row keeps its meaning, and only the sign of the number flips, because J′ = −J and h′ = −h.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, row = k - 1, e = (k >= 1 && k <= 4) ? S.e(2) : 1;
        RY.forEach((y, i) => {
          const done = k === 5 || i < row || (i === row && e >= 1);
          op(pl[i], done ? 1 : 0); op(qs[i], (k === 5 || i <= row) ? 0 : 1);
          op(why[i], k === 5 ? 0.85 : i === row ? (e >= 1 ? 1 : 0) : i < row ? 0.55 : 0);
          op(bands[i], k === 5 ? 0.9 : i === row ? 0.9 : 0);
        });
        const moving = k >= 1 && k <= 4 && e < 1;
        show(mover, moving); show(flipL, moving);
        if (moving) {
          const y = RY[row];
          mover.setAttribute('x', lerp(XM, XP, e).toFixed(1)); mover.setAttribute('y', y.toFixed(1));
          setText(mover, e < 0.5 ? MINUS[row] : PLUS[row]);
          flipL.setAttribute('y', (y - 17).toFixed(1));
        }
        op(capt, k === 5 ? S.e(1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I5-s11: how to tell which form a book or program uses */
  addAnim('fig-I5-s11', () => {
    const g = $('I5s11-g'), r1 = $('I5s11-r1'), r2 = $('I5s11-r2');
    const S = stager('I5s11', 3, [4.6, 4.6, 6]);
    const X = [12, 236, 460], W = 208, FY = 92;
    const cards = X.map((x, i) => {
      const c = mk('g', {}, g);
      rectEl(c, 'f-panel s-line', x, 14, W, 196, { rx: 12, 'stroke-width': 1.2 });
      txt(c, x + W / 2, 38, ['a physics book', 'D-Wave’s pages', 'a test with one pair'][i], 'lb-s');
      return c;
    });
    const rings = [];
    // card 1: E = −ΣJss − Σhs, ring on the minus in front of the J sum
    txt(cards[0], X[0] + 40, FY, 'E =', 'lb-mth', 'end'); txt(cards[0], X[0] + 58, FY, '−', 'lb-mth'); txt(cards[0], X[0] + 75, FY, 'ΣJᵢⱼsᵢsⱼ − Σhᵢsᵢ', 'lb-mth', 'start');
    rings.push(circ(cards[0], 's-gold', X[0] + 58, FY, 11, { fill: 'none', 'stroke-width': 2.4 }));
    txt(cards[0], X[0] + W / 2, 128, 'minus sign in front', 'lb-xs'); txt(cards[0], X[0] + W / 2, 148, 'its J is our J', 'lb-xs'); txt(cards[0], X[0] + W / 2, 172, 'J > 0 likes to agree', 'lb-s tc-green');
    // card 2: E = Σhs + ΣJss, ring on the plus
    txt(cards[1], X[1] + 98, FY, 'E = Σhᵢsᵢ', 'lb-mth', 'end'); txt(cards[1], X[1] + 116, FY, '+', 'lb-mth'); txt(cards[1], X[1] + 133, FY, 'ΣJᵢⱼsᵢsⱼ', 'lb-mth', 'start');
    rings.push(circ(cards[1], 's-gold', X[1] + 116, FY, 11, { fill: 'none', 'stroke-width': 2.4 }));
    txt(cards[1], X[1] + W / 2, 128, 'plus sign in front', 'lb-xs'); txt(cards[1], X[1] + W / 2, 148, 'its J is our J′', 'lb-xs'); txt(cards[1], X[1] + W / 2, 172, 'J′ < 0 likes to agree', 'lb-s tc-green');
    // card 3: one pair, J = 1, both up
    I5spin(cards[2], X[2] + 64, 76, 13).set(1); I5spin(cards[2], X[2] + 104, 76, 13).set(1);
    lineEl(cards[2], 's-ink3', 2, { x1: X[2] + 78, y1: 76, x2: X[2] + 90, y2: 76 });
    txt(cards[2], X[2] + 150, 76, 'J = 1', 'lb-m');
    txt(cards[2], X[2] + W / 2, 112, 'minus-sign form gives −1', 'lb-xs');
    txt(cards[2], X[2] + W / 2, 134, 'plus-sign form gives +1', 'lb-xs');
    txt(cards[2], X[2] + W / 2, 166, 'dimod returns 1.0', 'lb-s tc-gold');
    txt(cards[2], X[2] + W / 2, 188, 'so dimod uses plus signs', 'lb-xs');
    const R1 = ['A physics book has a minus sign in front of the J sum.', 'D-Wave’s pages have a plus sign in front of the J sum.', 'No formula in sight? Test one pair.'];
    const R2 = ['So it is the minus-sign form. Its J is our J, and a positive J likes to agree.', 'So it is the plus-sign form. Its J is our J′, and a negative J′ likes to agree.', 'With J = 1 and both spins up, the minus-sign form gives −1 and the plus-sign form gives +1. dimod returns 1.0, so dimod uses the plus-sign form.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        cards.forEach((c, i) => op(c, i === k ? 1 : i < k ? 0.55 : 0.22));
        rings.forEach((r, i) => { op(r, i === k ? 0.5 + 0.5 * Math.abs(Math.sin(S.t * 2.4)) : i < k ? 0.6 : 0); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I5-s12: the i ≠ j list counts every pair twice */
  addAnim('fig-I5-s12', () => {
    const g = $('I5s12-g'), r1 = $('I5s12-r1'), r2 = $('I5s12-r2');
    const S = stager('I5s12', 5, [4.2, 4.6, 5, 5.6, 6]);
    const X0 = 96, Y0 = 52, CW = 72, CH = 52;
    txt(g, X0 + 1.5 * CW, 22, 'j', 'lb-mth'); txt(g, 30, Y0 + 1.5 * CH, 'i', 'lb-mth');
    const PAIRCLS = { '12': 'f-green-soft', '13': 'f-ice-soft', '23': 'f-violet-soft' };
    const cells = [];
    for (let i = 0; i < 3; i++) {
      txt(g, X0 + (i + 0.5) * CW, 40, String(i + 1), 'lb-m'); txt(g, X0 - 14, Y0 + (i + 0.5) * CH, String(i + 1), 'lb-m');
      for (let j = 0; j < 3; j++) {
        const x = X0 + j * CW, y = Y0 + i * CH;
        const r = rectEl(g, 'f-surface s-line', x, y, CW, CH, { 'stroke-width': 1.2 });
        const t = txt(g, x + CW / 2, y + CH / 2, '(' + (i + 1) + ', ' + (j + 1) + ')', 'lb-m');
        const key = String(Math.min(i, j) + 1) + String(Math.max(i, j) + 1);
        cells.push({ i, j, r, t, key });
      }
    }
    const cross = mk('g', {}, g);
    for (let d = 0; d < 3; d++) { const x = X0 + d * CW, y = Y0 + d * CH; lineEl(cross, 's-heat', 2, { x1: x + 8, y1: y + 8, x2: x + CW - 8, y2: y + CH - 8 }); lineEl(cross, 's-heat', 2, { x1: x + CW - 8, y1: y + 8, x2: x + 8, y2: y + CH - 8 }); }
    const notes = [
      txt(g, 350, 60, 'i = j is not a pair', 'lb tc-heat', 'start'),
      txt(g, 350, 96, 'above the diagonal, i < j, 3 pairs', 'lb tc-green', 'start'),
      txt(g, 350, 132, 'below, the same 3, mirrored', 'lb', 'start'),
      txt(g, 350, 168, 'i ≠ j list, 6 = 2 × 3', 'lb-s', 'start'),
      txt(g, 350, 204, '½ × Σ over i ≠ j = Σ over i < j', 'lb-s tc-gold', 'start')
    ];
    const mirror = txt(g, 350, 238, 'J₂₁s₂s₁ = J₁₂s₁s₂', 'lb-mth', 'start');
    const R1 = ['With 3 spins, i and j can each be 1, 2 or 3.', 'Cross out the diagonal, where i = j.', 'The boxes above the diagonal have i < j.', 'The boxes below are mirror copies.', 'So the i ≠ j list counts every pair twice.'];
    const R2 = ['That makes 3 × 3 = 9 boxes, one for each choice of i and j.', 'A spin is never paired with itself, so the boxes (1, 1), (2, 2), (3, 3) hold no pair.', 'These are the 3 pairs (1, 2), (1, 3), (2, 3), each once. This is the list for the i < j sum.', 'The box (2, 1) holds J₂₁s₂s₁, which equals J₁₂s₁s₂ because J₂₁ = J₁₂ and s₂s₁ = s₁s₂. Same color, same term.', 'The i ≠ j sum has 6 terms, twice the 3 of the i < j sum, so ½ of the i ≠ j sum equals the i < j sum.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        cells.forEach(c => {
          const diag = c.i === c.j, up = c.j > c.i;
          let cls = 'f-surface s-line';
          if (!diag && k >= 2 && up) cls = PAIRCLS[c.key] + ' s-line';
          if (!diag && k >= 3 && !up) cls = PAIRCLS[c.key] + ' s-line';
          setAttr(c.r, 'class', cls);
          op(c.t, diag && k >= 1 ? 0.35 : 1);
        });
        op(cross, k >= 1 ? (k === 1 ? S.e(1) : 1) : 0);
        op(notes[0], k >= 1 ? 1 : 0); op(notes[1], k >= 2 ? 1 : 0); op(notes[2], k >= 3 ? 1 : 0); op(notes[3], k >= 4 ? 1 : 0); op(notes[4], k >= 4 ? S.e(1.4) : 0);
        op(mirror, k === 3 ? S.e(1) : k === 4 ? 0.5 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I5-e1: one pair in both forms, as two stacked energy bars */
  addAnim('fig-I5-e1', () => {
    const g = $('I5e1-g'), r1 = $('I5e1-r1'), r2 = $('I5e1-r2');
    const S = stager('I5e1', 7, [4.4, 4.6, 4.6, 4, 4.6, 5.4, 5.2], 'I5-ex1-w');
    const Y = e => 250 - e * 40;
    txt(g, 130, 22, 'minus-sign form', 'lb-s'); txt(g, 550, 22, 'plus-sign form', 'lb-s');
    txt(g, 130, 46, 'J₁₂ = 2 · h₁ = −1 · h₂ = 0', 'lb-mth');
    const rightNums = txt(g, 550, 46, 'J′₁₂ = −2 · h′₁ = 1 · h′₂ = 0', 'lb-mth');
    const bond = lineEl(g, 's-heat', 3, { x1: 318, y1: 56, x2: 362, y2: 56 });
    I5bond(bond, false);
    I5spin(g, 300, 56, 18).set(1); I5spin(g, 380, 56, 18).set(-1);
    txt(g, 300, 24, 's₁ = +1', 'lb-xs'); txt(g, 380, 24, 's₂ = −1', 'lb-xs');
    // energy scale
    lineEl(g, 's-ink3', 1, { x1: 90, y1: Y(0), x2: 590, y2: Y(0) });
    [1, 2, 3].forEach(e => { lineEl(g, 's-line', 1, { x1: 90, y1: Y(e), x2: 590, y2: Y(e), 'stroke-dasharray': '3 4' }); txt(g, 82, Y(e), String(e), 'lb-m', 'end'); });
    txt(g, 82, Y(0), '0', 'lb-m', 'end');
    const lp = rectEl(g, 'f-gold', 110, Y(0), 60, 0), lf = rectEl(g, 'f-gold-soft s-gold', 110, Y(2), 60, 0, { 'stroke-width': 1.4 });
    const rf = rectEl(g, 'f-gold-soft s-gold', 510, Y(0), 60, 0, { 'stroke-width': 1.4 }), rp = rectEl(g, 'f-gold', 510, Y(1), 60, 0);
    const lpL = txt(g, 180, Y(1), 'pair +2', 'lb-xs', 'start'), lfL = txt(g, 180, Y(2.5), 'field +1', 'lb-xs', 'start');
    const rfL = txt(g, 500, Y(0.5), 'field +1', 'lb-xs', 'end'), rpL = txt(g, 500, Y(2), 'pair +2', 'lb-xs', 'end');
    const tL = txt(g, 140, Y(3) - 16, 'E = 3', 'lb-s tc-gold'), tR = txt(g, 540, Y(3) - 16, 'E′ = 3', 'lb-s tc-gold');
    const flip = pathEl(g, 's-ink3', 1.4, { 'stroke-dasharray': '5 4' });
    flip.setAttribute('d', 'M236 62 Q340 160 444 62');
    const flipL = txt(g, 340, 122, 'flip each sign', 'lb-xs tc-heat');
    const same = lineEl(g, 's-gold', 2, { x1: 110, y1: Y(3), x2: 570, y2: Y(3), 'stroke-dasharray': '6 4' });
    const sameL = txt(g, 340, Y(3) - 12, 'both 3 ✔', 'lb-s tc-green');
    const grow = (r, base, top, f) => { const y0 = Y(base), y1 = Y(base + (top - base) * f); r.setAttribute('y', y1.toFixed(1)); r.setAttribute('height', (y0 - y1).toFixed(1)); };
    const R1 = ['Spin 1 is up and spin 2 is down, with J₁₂ = 2, h₁ = −1, h₂ = 0.', 'Pair term, −(2)(+1)(−1) = +2.', 'Field terms, −(−1)(+1) − (0)(−1) = +1.', 'Minus-sign form, E = 2 + 1 = 3.', 'Flip each number, J′₁₂ = −2, h′₁ = 1, h′₂ = 0.', 'Plus-sign form, E′ = 1 + 0 + 2 = 3.', 'Both forms give 3 ✔'];
    const R2 = ['J₁₂ > 0 wants the pair to agree, and h₁ < 0 wants spin 1 down. This state goes against both.', 'The pair disagrees while J₁₂ > 0 wants it to agree, so the bond costs +2 (orange dashes).', 'Spin 1 points up while h₁ < 0 pulls it down, so it costs +1. Spin 2 feels no field.', 'Stack the two pieces, 2 + 1 = 3.', 'Each primed number is the old number times −1.', 'Field piece (1)(+1) = 1, then pair piece (−2)(+1)(−1) = +2.', 'The pieces come in a different order, and each one is the same size, so the two bars are equally tall.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        grow(lp, 0, 2, k === 1 ? S.e(1.4) : k > 1 ? 1 : 0); op(lpL, k >= 1 ? 1 : 0);
        grow(lf, 2, 3, k === 2 ? S.e(1.4) : k > 2 ? 1 : 0); op(lfL, k >= 2 ? 1 : 0);
        op(tL, k >= 3 ? 1 : 0);
        op(rightNums, k >= 4 ? (k === 4 ? S.e(1.2) : 1) : 0.0);
        op(flip, k === 4 ? S.e(1) : 0); op(flipL, k === 4 ? S.e(1) : 0);
        const f5 = k === 5 ? S.t / 3.6 : k > 5 ? 1 : 0;
        grow(rf, 0, 1, clamp(f5 * 2, 0, 1)); grow(rp, 1, 3, clamp(f5 * 2 - 1, 0, 1));
        op(rfL, k >= 5 ? 1 : 0); op(rpL, k >= 5 && f5 >= 0.5 ? 1 : 0); op(tR, k >= 5 && f5 >= 1 ? 1 : 0);
        op(same, k === 6 ? S.e(1) : 0); op(sameL, k === 6 ? S.e(1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I5-e2: a D-Wave-style problem on an energy ladder */
  addAnim('fig-I5-e2', () => {
    const g = $('I5e2-g'), r1 = $('I5e2-r1'), r2 = $('I5e2-r2');
    const S = stager('I5e2', 8, [4.4, 5.2, 4.6, 4.6, 4.6, 4.6, 4.8, 6], 'I5-ex2-w');
    const hp = [-0.5, 0.25], Jp = -1, ST = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    const Ep = (a, b) => hp[0] * a + hp[1] * b + Jp * a * b;
    // the given numbers and their meanings
    const nums = [['h′₁ = −0.5', 'spin 1 likes up', 'lb-xs tc-ice'], ['h′₂ = 0.25', 'spin 2 likes down, a little', 'lb-xs tc-violet'], ['J′₁₂ = −1', 'the pair likes to agree', 'lb-xs tc-green']];
    const means = nums.map(([a, b, c], i) => { txt(g, 30, 30 + 26 * i, a, 'lb-mth', 'start'); return txt(g, 132, 30 + 26 * i, b, c, 'start'); });
    const minusL = txt(g, 30, 116, 'minus-sign form · J₁₂ = 1 · h₁ = 0.5 · h₂ = −0.25', 'lb-xs tc-gold', 'start');
    // the current state
    const bond = lineEl(g, 's-green', 3, { x1: 132, y1: 170, x2: 168, y2: 170 });
    const sp = [I5spin(g, 110, 170, 22), I5spin(g, 190, 170, 22)];
    const sumT = txt(g, 150, 220, '', 'lb-mth'), resT = txt(g, 150, 244, '', 'lb-s tc-gold');
    // the ladder
    const Y = e => 250 - (e + 1.5) * 50;
    lineEl(g, 's-ink3', 1.2, { x1: 420, y1: Y(-1.5), x2: 420, y2: Y(2) });
    [-1, 0, 1, 2].forEach(e => { lineEl(g, 's-ink3', 1, { x1: 416, y1: Y(e), x2: 424, y2: Y(e) }); txt(g, 410, Y(e), minus(String(e)), 'lb-m', 'end'); });
    txt(g, 420, Y(2) - 16, 'energy E′', 'lb-xs');
    const rungs = ST.map(([a, b]) => {
      const e = Ep(a, b), y = Y(e), gr = mk('g', {}, g);
      const ln = lineEl(gr, 's-dot', 3, { x1: 430, y1: y, x2: 520, y2: y, 'stroke-linecap': 'round' });
      I5spin(gr, 545, y, 9).set(a); I5spin(gr, 567, y, 9).set(b);
      txt(gr, 590, y, I5n(e), 'lb-m', 'start');
      return { gr, ln, e };
    });
    const lowL = txt(g, 475, Y(-1.25) + 15, 'lowest', 'lb-xs tc-gold');
    const SUM = ['−0.5 + 0.25 − 1', '−0.5 − 0.25 + 1', '0.5 + 0.25 + 1', '0.5 − 0.25 − 1'];
    const R1 = ['A D-Wave-style problem, h′₁ = −0.5, h′₂ = 0.25, J′₁₂ = −1.', 'Read the signs.', '↑↑ gives −0.5 + 0.25 − 1 = −1.25.', '↑↓ gives −0.5 − 0.25 + 1 = 0.25.', '↓↑ gives 0.5 + 0.25 + 1 = 1.75.', '↓↓ gives 0.5 − 0.25 − 1 = −0.75.', 'The lowest is ↑↑ at −1.25.', 'The same problem in the minus-sign form.'];
    const R2 = ['D-Wave uses the plus-sign form, so each number’s own sign tells what it wants.', 'Plus signs in front, so J′ < 0 likes to agree and h′₁ < 0 likes up. h′₂ > 0 likes down a little.', 'The pair agrees, which J′ likes, and spin 1 is up, which h′₁ likes. Only h′₂ is unhappy.', 'Now the pair disagrees, so the pair term turns from −1 into +1.', 'Everything goes against its wish, so this is the highest rung.', 'The pair agrees again, and spin 1 points down against h′₁.', 'The pair agrees and spin 1 points up. Spin 2 gives up its small wish to point down.', 'Flip every number, J₁₂ = 1, h₁ = 0.5, h₂ = −0.25. Then E(↑↑) = −1 − 0.5 + 0.25 = −1.25 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, si = k >= 2 && k <= 5 ? k - 2 : 0, [a, b] = ST[si];
        means.forEach(m => op(m, k >= 1 ? 1 : 0));
        op(minusL, k === 7 ? S.e(1) : 0);
        sp[0].set(a); sp[1].set(b); I5bond(bond, a === b);
        const showSum = k >= 2;
        setText(sumT, showSum ? 'E′ = ' + SUM[si] : ''); setText(resT, showSum ? '= ' + I5n(Ep(a, b)) : '');
        rungs.forEach((r, i) => {
          const seen = k >= 6 || (k >= 2 && i <= k - 2), now = k >= 2 && k <= 5 && i === k - 2;
          op(r.gr, seen ? (now ? S.e(0.8) : k >= 6 ? (i === 0 ? 1 : 0.45) : 0.75) : 0);
          setAttr(r.ln, 'class', (k >= 6 && i === 0) || now ? 's-gold' : 's-dot');
        });
        op(lowL, k >= 6 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I5-e3: the counting-twice trap with numbers */
  addAnim('fig-I5-e3', () => {
    const g = $('I5e3-g'), r1 = $('I5e3-r1'), r2 = $('I5e3-r2');
    const S = stager('I5e3', 8, [4.4, 4.6, 5, 4.6, 4.4, 5.2, 4.8, 5.4], 'I5-ex3-w');
    const X0 = 100, Y0 = 64, CW = 64, CH = 46, sp = [1, -1, 1];
    const J = [[0, 2, -1], [2, 0, 1], [-1, 1, 0]];
    for (let i = 0; i < 3; i++) {
      I5spin(g, X0 + (i + 0.5) * CW, 40, 11).set(sp[i]); I5spin(g, X0 - 22, Y0 + (i + 0.5) * CH, 11).set(sp[i]);
    }
    txt(g, X0 + 1.5 * CW, 16, 'spins s₁ s₂ s₃', 'lb-xs');
    const cells = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const x = X0 + j * CW, y = Y0 + i * CH;
      const r = rectEl(g, 'f-surface s-line', x, y, CW, CH, { 'stroke-width': 1.2 });
      const jt = txt(g, x + CW / 2, y + CH / 2, i === j ? '' : 'J = ' + minus(String(J[i][j])), 'lb-xs');
      const tv = txt(g, x + CW / 2, y + CH / 2, i === j ? '' : I5n(J[i][j] * sp[i] * sp[j]), 'lb-s');
      cells.push({ i, j, r, jt, tv });
    }
    const cross = mk('g', {}, g);
    for (let d = 0; d < 3; d++) { const x = X0 + d * CW, y = Y0 + d * CH; lineEl(cross, 's-heat', 2, { x1: x + 10, y1: y + 9, x2: x + CW - 10, y2: y + CH - 9 }); lineEl(cross, 's-heat', 2, { x1: x + CW - 10, y1: y + 9, x2: x + 10, y2: y + CH - 9 }); }
    const sumSix = txt(g, X0 + 1.5 * CW, 230, '−2 − 2 − 1 − 1 − 1 − 1 = −8', 'lb-m');
    const ROWS = [['Σ over i ≠ j', '−8', 'lb-s'], ['times −½', '+4', 'lb-s'], ['−Σ over i < j', '+4 ✔', 'lb-s tc-green'], ['add −h₁s₁ = −0.5', 'E = 3.5', 'lb-s tc-gold'], ['forget the ½', '7.5 ✗', 'lb-s tc-heat']];
    const rows = ROWS.map(([a, b, c], i) => { const gr = mk('g', {}, g); txt(gr, 350, 60 + 40 * i, a, 'lb', 'start'); txt(gr, 660, 60 + 40 * i, b, c, 'end'); return gr; });
    const R1 = ['The triangle of Lesson I3 in the state (+1, −1, +1).', 'List every i ≠ j, six boxes.', 'Work out each box’s term, J times its two spins.', 'Add all six, −8.', 'Multiply by −½, +4.', 'The i < j form uses the 3 boxes above the diagonal.', 'Add the field part, E = 3.5.', 'Forgetting the ½ gives 7.5, which is wrong.'];
    const R2 = ['The book adds over every i ≠ j and puts −½ in front.', 'The diagonal boxes have i = j and are crossed out. The other six are the i ≠ j list.', '(1, 2) and (2, 1) give (2)(+1)(−1) = −2. The other four give −1 each.', '−2 − 2 − 1 − 1 − 1 − 1 = −8.', '−½ × (−8) = +4, the pair part of the energy.', 'Its sum is −2 − 1 − 1 = −4, and −(−4) = +4 ✔ The same pair part.', '−h₁s₁ = −(0.5)(+1) = −0.5, so E = 4 − 0.5 = 3.5, as in Lesson I3.', '−(−8) − 0.5 = 7.5. Every pair was counted twice, so the ½ is needed.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        cells.forEach(c => {
          const diag = c.i === c.j, up = c.j > c.i;
          let cls = 'f-surface s-line';
          if (!diag && k >= 1) cls = 'f-ice-soft s-line';
          if (!diag && k >= 5 && up) cls = 'f-green-soft s-green';
          setAttr(c.r, 'class', cls);
          op(c.r, !diag && k >= 5 && !up ? 0.35 : 1);
          op(c.jt, k < 2 ? 1 : 0);
          op(c.tv, k >= 2 ? (k >= 5 && !up ? 0.35 : 1) : 0);
        });
        op(cross, k >= 1 ? 1 : 0);
        op(sumSix, k >= 3 ? (k >= 5 ? 0.45 : 1) : 0);
        rows.forEach((r, i) => op(r, k >= i + 3 ? (k === i + 3 ? S.e(0.9) : 1) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-I5-m": {"steps": [[2, 2], [10, 58], [87, 127], [167, 202], [243, 245]], "acts": [{"turn": "I5m-J", "at": 0, "to": 2, "goal": 1.0}, {"turn": "I5m-J", "at": 3, "to": 46, "goal": -2.0}, {"turn": "I5m-h1", "at": 81, "to": 116, "goal": -1.0}, {"turn": "I5m-h2", "at": 161, "to": 192, "goal": 1.0}, {"press": "I5m-s2", "at": 245}], "careful": 1},
    "fig-I5-s5": {"steps": [[71, 71], [72, 104], [160, 185], [253, 273]]},
    "fig-I5-s9": {"steps": [[83, 83], [84, 125], [184, 225], [284, 325], [385, 426], [485, 506]], "careful": 1},
    "fig-I5-s11": {"steps": [[91, 91], [92, 183], [184, 185]]},
    "fig-I5-s12": {"steps": [[83, 83], [84, 105], [176, 177], [276, 297], [389, 417]]},
    "fig-I5-e1": {"steps": [[87, 87], [88, 116], [180, 209], [272, 273], [353, 378], [445, 518], [554, 574]]},
    "fig-I5-e2": {"steps": [[87, 87], [88, 89], [192, 209], [284, 301], [377, 394], [469, 486], [560, 562], [658, 679]]},
    "fig-I5-e3": {"steps": [[87, 87], [88, 89], [180, 181], [280, 299], [373, 392], [461, 480], [566, 584], [662, 681]]}
  });
})();
