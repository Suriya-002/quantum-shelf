// The drawings of lesson I1, "Spins, and why the energy has a minus sign". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, axes, bracket, circ, clamp, lerp, line, lineEl, minus, mk, num, op, pathEl, pos, rectEl, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a spin is a circle with an arrow inside; set(a) turns the arrow, a = 0 points up and a = 180 points down
  const I1spin = (g, x, y, r) => {
    const gr = mk('g', {}, g);
    const c = circ(gr, 'f-ice-soft s-ice', x, y, r, { 'stroke-width': r > 20 ? 2.4 : 1.8 });
    const inner = mk('g', {}, gr);
    const ln = mk('line', { class: 's-ice', 'stroke-width': Math.max(2.2, r * 0.12).toFixed(1), 'stroke-linecap': 'round', x1: x, y1: (y + r * 0.6).toFixed(1), x2: x, y2: (y - r * 0.2).toFixed(1) }, inner);
    const hd = mk('path', { class: 'f-ice', d: `M${x} ${(y - r * 0.68).toFixed(1)} L${(x - r * 0.32).toFixed(1)} ${(y - r * 0.16).toFixed(1)} L${(x + r * 0.32).toFixed(1)} ${(y - r * 0.16).toFixed(1)} Z` }, inner);
    const o = {
      g: gr, a: 0,
      set(a) {
        o.a = a;
        inner.setAttribute('transform', `rotate(${a.toFixed(1)} ${x} ${y})`);
        const up = a < 90;
        setAttr(c, 'class', up ? 'f-ice-soft s-ice' : 'f-panel s-ink2');
        setAttr(ln, 'class', up ? 's-ice' : 's-ink2');
        setAttr(hd, 'class', up ? 'f-ice' : 'f-ink2');
        return o;
      }
    };
    return o.set(0);
  };
  // a bond between two spins: 'ok' is green, 'bad' is orange dashed, 'off' is a grey dotted line
  const I1bond = (g, x1, x2, y) => {
    const ln = lineEl(g, 's-green', 4, { x1, y1: y, x2, y2: y, 'stroke-linecap': 'round' });
    return {
      ln,
      set(st) {
        setAttr(ln, 'class', st === 'ok' ? 's-green' : st === 'bad' ? 's-heat' : 's-dot');
        setAttr(ln, 'stroke-width', st === 'ok' ? 4 : st === 'bad' ? 3 : 2);
        setAttr(ln, 'stroke-dasharray', st === 'ok' ? 'none' : st === 'bad' ? '7 5' : '2 6');
      }
    };
  };
  // numbers: I1n always shows a sign (+1.5, −2, 0), I1u shows a sign only when negative (1.5, −2)
  const I1r = v => Math.round(v * 100) / 100;
  const I1n = v => { const r = I1r(v); return r === 0 ? '0' : (r > 0 ? '+' : '−') + Math.abs(r); };
  const I1u = v => { const r = I1r(v); return r < 0 ? '−' + Math.abs(r) : String(r); };
  const I1jt = J => (J < 0 ? '−(' + I1u(J) + ')' : '−' + I1u(J)); // the "−J" of the formula, with J's value put in
  // a vertical energy scale at x with ticks at vals (lowest first); Y maps an energy to a height
  const I1scale = (g, x, Y, vals, top) => {
    lineEl(g, 's-ink3', 1.2, { x1: x, y1: Y(vals[0]) + 10, x2: x, y2: Y(vals[vals.length - 1]) - 10 });
    vals.forEach(v => { lineEl(g, 's-ink3', 1, { x1: x - 4, y1: Y(v), x2: x, y2: Y(v) }); txt(g, x - 8, Y(v), I1n(v), 'lb-m', 'end'); });
    txt(g, x, top, 'energy E', 'lb-xs');
  };
  // a vertical bracket at x from y1 to y2, with its label to the right
  const I1vbr = (g, cls, tcls) => {
    const gr = mk('g', {}, g);
    const p = mk('path', { class: cls, fill: 'none', 'stroke-width': 1.6 }, gr);
    const t = txt(gr, 0, 0, '', tcls, 'start');
    return { g: gr, set(x, y1, y2, s) { p.setAttribute('d', `M${x - 6} ${y1.toFixed(1)} H${x} V${y2.toFixed(1)} H${x - 6}`); t.setAttribute('x', x + 8); t.setAttribute('y', ((y1 + y2) / 2).toFixed(1)); setText(t, s); return this; } };
  };

  /* fig-I1-m: two spins, flip buttons and a J slider */
  addAnim('fig-I1-m', () => {
    const g = $('I1m-g'), sl = $('I1m-J'), out = $('I1m-Jo'), r1 = $('I1m-r1'), r2 = $('I1m-r2');
    const X1 = 96, X2 = 276, YS = 106, R = 34, XM = (X1 + X2) / 2;
    const bond = I1bond(g, X1 + R + 6, X2 - R - 6, YS);
    const sp = [I1spin(g, X1, YS, R), I1spin(g, X2, YS, R)];
    txt(g, X1, 46, 'spin 1', 'lb-xs'); txt(g, X2, 46, 'spin 2', 'lb-xs');
    const jLab = txt(g, XM, YS - 18, '', 'lb-m'), bLab = txt(g, XM, YS + 20, '', 'lb-xs');
    const vLab = [txt(g, X1, YS + R + 20, '', 'lb-m'), txt(g, X2, YS + R + 20, '', 'lb-m')];
    const w1 = txt(g, XM, 208, '', 'lb-m'), w2 = txt(g, XM, 234, '', 'lb-m tc-gold');
    const AX = 430, Y = E => 130 - E * 28;
    I1scale(g, AX, Y, [-3, -2, -1, 0, 1, 2, 3], 22);
    const lvA = lineEl(g, 's-green', 4, { 'stroke-linecap': 'round' }), lvD = lineEl(g, 's-dot', 3, { 'stroke-linecap': 'round' });
    const tA = txt(g, AX + 122, 0, '', 'lb-xs', 'start'), tD = txt(g, AX + 122, 0, '', 'lb-xs', 'start');
    const dot = circ(g, 'f-gold s-ink', AX + 67, Y(0), 7, { 'stroke-width': 1.2 });
    const s = [1, 1], ang = [0, 0];
    const demoList = [[1, 1, 1], [1, 1, -1], [1, -1, -1], [-2, -1, -1], [-2, -1, 1], [0.5, -1, 1], [0.5, 1, 1], [0, 1, -1], [3, 1, -1], [3, 1, 1]];
    let demo = !reduceMotion, di = 0, dd = 0, ran = false;
    sl.addEventListener('input', () => { demo = false; });
    $('I1m-f1').addEventListener('click', () => { demo = false; s[0] = -s[0]; });
    $('I1m-f2').addEventListener('click', () => { demo = false; s[1] = -s[1]; });
    return {
      step(dt) {
        ran = true;
        if (demo) { dd += dt; if (dd > 2.6) { dd = 0; di = (di + 1) % demoList.length; const d = demoList[di]; sl.value = String(d[0]); s[0] = d[1]; s[1] = d[2]; } }
        for (let i = 0; i < 2; i++) { const tg = s[i] > 0 ? 0 : 180; ang[i] += (tg - ang[i]) * Math.min(1, dt * 7); if (Math.abs(tg - ang[i]) < 0.5) ang[i] = tg; }
      },
      draw() {
        if (!ran) for (let i = 0; i < 2; i++) ang[i] = s[i] > 0 ? 0 : 180;
        ran = false;
        const J = Number(sl.value), p = s[0] * s[1], E = -J * p;
        setText(out, I1u(J));
        sp[0].set(ang[0]); sp[1].set(ang[1]);
        const happy = (J > 0 && p > 0) || (J < 0 && p < 0);
        bond.set(J === 0 ? 'off' : happy ? 'ok' : 'bad');
        setText(jLab, 'J = ' + I1u(J));
        setText(bLab, J === 0 ? 'not connected' : happy ? 'preferred' : 'not preferred');
        setAttr(bLab, 'class', 'lb-xs ' + (J === 0 ? 'tc-ink3' : happy ? 'tc-green' : 'tc-heat'));
        setText(vLab[0], 's₁ = ' + I1n(s[0])); setText(vLab[1], 's₂ = ' + I1n(s[1]));
        setText(w1, 's₁s₂ = (' + I1n(s[0]) + ') × (' + I1n(s[1]) + ') = ' + I1n(p));
        setText(w2, 'E = −J s₁s₂ = ' + I1jt(J) + ' × (' + I1n(p) + ') = ' + I1n(E));
        const yA = Y(-J), yD = Y(J);
        line(lvA, AX + 22, yA, AX + 112, yA); line(lvD, AX + 22, yD, AX + 112, yD);
        show(lvD, J !== 0); show(tD, J !== 0);
        setAttr(lvA, 'class', J > 0 ? 's-green' : 's-dot'); setAttr(lvA, 'stroke-width', J > 0 ? 4 : 3);
        setAttr(lvD, 'class', J < 0 ? 's-green' : 's-dot'); setAttr(lvD, 'stroke-width', J < 0 ? 4 : 3);
        tA.setAttribute('y', yA.toFixed(1)); tD.setAttribute('y', yD.toFixed(1));
        setText(tA, J === 0 ? 'all four states 0' : 'agree ' + I1n(-J)); setText(tD, 'disagree ' + I1n(J));
        setAttr(tA, 'class', 'lb-xs' + (J > 0 ? ' tc-green' : '')); setAttr(tD, 'class', 'lb-xs' + (J < 0 ? ' tc-green' : ''));
        dot.setAttribute('cy', Y(E).toFixed(1));
        setText(r1, (p > 0 ? 'The spins agree, so s₁s₂ = +1' : 'The spins disagree, so s₁s₂ = −1') + ' and E = ' + I1jt(J) + ' × (' + I1n(p) + ') = ' + I1n(E) + '.');
        const gap = I1u(2 * Math.abs(J));
        if (J > 0) setText(r2, 'J = ' + I1u(J) + ' is above 0, so this pair likes to agree. ' + (p > 0 ? 'Agreeing is its low state, ' + gap + ' below disagreeing.' : 'Disagreeing is its high state, ' + gap + ' above agreeing.'));
        else if (J < 0) setText(r2, 'J = ' + I1u(J) + ' is below 0, so this pair likes to disagree. ' + (p < 0 ? 'Disagreeing is now its low state, ' + gap + ' below agreeing.' : 'Agreeing is now its high state, ' + gap + ' above disagreeing.'));
        else setText(r2, 'J = 0 means the two spins are not connected. Every state has E = 0.');
      }
    };
  });

  /* fig-I1-s2: the sign table for s1 × s2 */
  addAnim('fig-I1-s2', () => {
    const g = $('I1s2-g'), r1 = $('I1s2-r1'), r2 = $('I1s2-r2');
    const S = stager('I1s2', 6, [3.6, 3.8, 4.8, 4, 4, 5.6]);
    const GX = 190, GY = 66, BW = 112, BH = 74, sg = [1, -1];
    txt(g, GX - 56, GY - 26, 's₁ × s₂', 'lb-m tc-ink');
    sg.forEach((v, j) => { const cx = GX + BW * (j + 0.5); I1spin(g, cx - 34, GY - 26, 12).set(v > 0 ? 0 : 180); txt(g, cx + 10, GY - 26, 's₂ = ' + I1n(v), 'lb-m'); });
    sg.forEach((v, i) => { const cy = GY + BH * (i + 0.5); I1spin(g, GX - 92, cy, 12).set(v > 0 ? 0 : 180); txt(g, GX - 12, cy, 's₁ = ' + I1n(v), 'lb-m', 'end'); });
    const order = [[0, 0], [1, 1], [0, 1], [1, 0]];
    const cells = order.map(([i, j]) => {
      const x = GX + BW * j, y = GY + BH * i, v = sg[i] * sg[j];
      const bx = rectEl(g, 'f-surface s-ink3', x, y, BW, BH, { 'stroke-width': 1.2 });
      return { bx, v, num: txt(g, x + BW / 2, y + BH / 2 - 7, I1n(v), 'lb-xl'), wd: txt(g, x + BW / 2, y + BH / 2 + 21, v > 0 ? 'same' : 'different', 'lb-xs') };
    });
    const PX = 560;
    const ps1 = I1spin(g, PX - 50, 104, 22), ps2 = I1spin(g, PX + 50, 104, 22), times = txt(g, PX, 104, '×', 'lb-xl');
    const pr = txt(g, PX, 158, '', 'lb-m tc-ink'), pw = txt(g, PX, 182, '', 'lb-xs');
    const sum1 = txt(g, PX, 96, 'same → +1', 'lb-s tc-green'), sum2 = txt(g, PX, 132, 'different → −1', 'lb-s tc-heat');
    const R1 = ['Two spins, and four ways to set them.', '(+1) × (+1) = +1', '(−1) × (−1) = +1', '(+1) × (−1) = −1', '(−1) × (+1) = −1', 'Same direction gives +1. Opposite directions give −1.'];
    const R2 = ['Each box will hold s₁ × s₂ for its row and its column.', 'Plus times plus is plus. Both spins point up.', 'Multiplying by −1 means turning around. Turn around twice and you face the way you started.', 'One turn-around is left over, so the answer is −1.', 'The order doesn’t matter. There is still one turn-around, so the answer is still −1.', 'So the product of two spins is a same-or-different detector.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        cells.forEach((c, i) => {
          const cur = k >= 1 && k <= 4 && i === k - 1, shown = k === 5 || i < k;
          op(c.num, shown ? (cur ? e : 1) : 0);
          op(c.wd, k === 5 ? S.e(1) : 0);
          setAttr(c.bx, 'class', k === 5 ? (c.v > 0 ? 'f-green-soft s-green' : 'f-heat-soft s-heat') : cur ? 'f-gold-soft s-gold' : 'f-surface s-ink3');
          setAttr(c.bx, 'stroke-width', cur ? 2.4 : 1.2);
        });
        const showP = k >= 1 && k <= 4;
        [ps1.g, ps2.g, times, pr, pw].forEach(el => show(el, showP));
        show(sum1, k === 5); show(sum2, k === 5);
        if (showP) {
          const [i, j] = order[k - 1], a = sg[i], b = sg[j];
          ps1.set(a > 0 ? 0 : 180); ps2.set(b > 0 ? 0 : 180);
          setText(pr, '(' + I1n(a) + ') × (' + I1n(b) + ') = ' + I1n(a * b));
          setText(pw, a * b > 0 ? 'same direction' : 'different directions');
          op(pr, e); op(pw, e);
        }
        if (k === 5) { op(sum1, S.e(1)); op(sum2, S.e(1.4)); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I1-s7: two energy ladders, without and with the minus sign (J = 1) */
  addAnim('fig-I1-s7', () => {
    const g = $('I1s7-g'), r1 = $('I1s7-r1'), r2 = $('I1s7-r2');
    const S = stager('I1s7', 5, [4, 4.4, 5.4, 4.8, 6]);
    const Y = E => 146 - E * 60, PX = [78, 446];
    const lad = PX.map((x, i) => {
      txt(g, x + 90, 20, i ? 'with the minus sign' : 'without the minus sign', 'lb-s');
      txt(g, x + 90, 42, i ? 'E = −J s₁s₂' : 'E = +J s₁s₂', 'lb-m');
      lineEl(g, 's-ink3', 1.2, { x1: x, y1: Y(-1.4), x2: x, y2: Y(1.4) });
      [1, 0, -1].forEach(v => { lineEl(g, 's-ink3', 1, { x1: x - 4, y1: Y(v), x2: x, y2: Y(v) }); txt(g, x - 8, Y(v), I1n(v), 'lb-m', 'end'); });
      const mkLv = () => ({ ln: lineEl(g, 's-ink2', 4, { 'stroke-linecap': 'round' }), t: txt(g, x + 104, 0, '', 'lb-xs', 'start') });
      return { x, ag: mkLv(), dis: mkLv(), verdict: txt(g, x + 90, 252, i ? '✔ right order' : '✘ wrong order', 'lb-s ' + (i ? 'tc-green' : 'tc-heat')) };
    });
    const setLv = (lv, x, E, s, cls) => { line(lv.ln, x + 16, Y(E), x + 86, Y(E)); lv.t.setAttribute('y', Y(E).toFixed(1)); setText(lv.t, s); setAttr(lv.ln, 'class', cls); };
    setLv(lad[0].ag, PX[0], 1, 'agree, E = +1', 's-ink2'); setLv(lad[0].dis, PX[0], -1, 'disagree, E = −1', 's-ink2');
    setLv(lad[1].ag, PX[1], -1, 'agree, E = −1', 's-green'); setLv(lad[1].dis, PX[1], 1, 'disagree, E = +1', 's-ink2');
    const aA = arrowEl(g, 'gold', 2, 10), aD = arrowEl(g, 'gold', 2, 10);
    const flipT = txt(g, 361, 112, '× (−1)', 'lb-m tc-gold');
    const br = I1vbr(g, 's-gold', 'lb-xs tc-gold').set(PX[1] + 96, Y(1), Y(-1), 'gap 2J = 2');
    const R1 = ['Two energy ladders, both with J = 1.', 'Without the minus sign, agreeing gives E = +1 × (+1) = +1.', 'Disagreeing gives E = +1 × (−1) = −1.', 'A minus sign in front swaps high and low.', 'With the minus sign, agreeing gives −1 and disagreeing gives +1 ✔'];
    const R2 = ['The left one uses E = +J s₁s₂, with no minus sign. The right one puts a minus sign in front.', 'That puts the agreeing pair at the top of the ladder.', 'So the pair would rather disagree. That is the wrong order for a bond that likes to agree ✘', '−(+1) = −1 and −(−1) = +1, so the two rungs trade places.', 'Agreeing is now the bottom rung, 2J = 2 below disagreeing.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        const L = lad[0], Rt = lad[1];
        show(L.ag.ln, k >= 1); show(L.ag.t, k >= 1); op(L.ag.ln, k === 1 ? e : 1); op(L.ag.t, k === 1 ? e : 1);
        show(L.dis.ln, k >= 2); show(L.dis.t, k >= 2); op(L.dis.ln, k === 2 ? e : 1); op(L.dis.t, k === 2 ? e : 1);
        setAttr(L.ag.ln, 'class', k >= 2 ? 's-heat' : 's-ink2'); setAttr(L.dis.ln, 'class', k >= 2 ? 's-heat' : 's-ink2');
        show(L.verdict, k >= 2); op(L.verdict, k === 2 ? S.e(1.6) : 1);
        const arrOn = k === 3, pr = S.e(1.8);
        show(aA.g, arrOn); show(aD.g, arrOn); show(flipT, arrOn);
        if (arrOn) { aA.set(274, Y(1), lerp(274, 456, pr), lerp(Y(1), Y(-1), pr)); aD.set(274, Y(-1), lerp(274, 456, pr), lerp(Y(-1), Y(1), pr)); op(flipT, S.e(0.8)); }
        const rOn = k >= 3, rOp = k === 3 ? sm((S.t - 1.8) / 1) : 1;
        [Rt.ag.ln, Rt.ag.t, Rt.dis.ln, Rt.dis.t].forEach(el => { show(el, rOn); op(el, rOp); });
        show(Rt.verdict, k === 4); show(br.g, k === 4);
        if (k === 4) { op(Rt.verdict, S.e(1.2)); op(br.g, S.e(1.6)); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I1-s10: energy against J, agree and disagree lines crossing at 0 */
  addAnim('fig-I1-s10', () => {
    const g = $('I1s10-g'), r1 = $('I1s10-r1'), r2 = $('I1s10-r2');
    const S = stager('I1s10', 4, [4.6, 5, 4.6, 6.4]);
    const X = J => 330 + J * 76, Y = E => 132 - E * 27;
    const x0 = X(-3), x1 = X(3), y0 = Y(-3.5), y1 = Y(3.5);
    rectEl(g, 'f-violet-soft', x0, y1, X(0) - x0, y0 - y1, { opacity: 0.5 });
    rectEl(g, 'f-ice-soft', X(0), y1, x1 - X(0), y0 - y1, { opacity: 0.5 });
    axes(g, { x0, x1, y0, y1, X, Y, xt: [-3, -2, -1, 0, 1, 2, 3].map(v => [v, I1u(v)]), yt: [-3, -2, -1, 0, 1, 2, 3].map(v => [v, I1n(v)]), xl: 'coupling J', yl: 'energy E' });
    lineEl(g, 's-ink3', 1, { x1: x0, y1: Y(0), x2: x1, y2: Y(0), 'stroke-dasharray': '3 4' });
    lineEl(g, 's-ink3', 1, { x1: X(0), y1, x2: X(0), y2: y0, 'stroke-dasharray': '3 4' });
    txt(g, X(-1.5), Y(3.1), 'J < 0 · likes to disagree', 'lb-xs tc-violet');
    txt(g, X(1.5), Y(3.1), 'J > 0 · likes to agree', 'lb-xs tc-ice');
    lineEl(g, 's-ice', 3, { x1: X(-3), y1: Y(3), x2: X(3), y2: Y(-3), 'stroke-linecap': 'round' });
    lineEl(g, 's-violet', 3, { x1: X(-3), y1: Y(-3), x2: X(3), y2: Y(3), 'stroke-linecap': 'round' });
    txt(g, X(3) + 8, Y(-3), 'agree, −J', 'lb-xs tc-ice', 'start'); txt(g, X(3) + 8, Y(3), 'disagree, +J', 'lb-xs tc-violet', 'start');
    const mkr = lineEl(g, 's-ink2', 1.2, { y1: Y(2.75), y2: y0, 'stroke-dasharray': '4 4' });
    const ring = circ(g, 's-green', 0, 0, 11, { fill: 'none', 'stroke-width': 2.6 });
    const dA = circ(g, 'f-ice', 0, 0, 6), dD = circ(g, 'f-violet', 0, 0, 6);
    const TG = [1, -2, 0];
    const R1 = ['J = 1 · agreeing gives −J = −1 and disagreeing gives +J = +1.', 'J = −2 · agreeing gives −J = +2 and disagreeing gives +J = −2.', 'J = 0 · agreeing and disagreeing both give 0.', 'Sweep J from −3 to 3.'];
    const R2 = ['J is above 0, so the agree line is the lower one. The pair likes to agree.', 'J is below 0, so the lines have swapped. The disagree line is lower, and the pair likes to disagree.', 'The lines cross at J = 0. The spins aren’t connected, so the pair has no preference.', 'Left of 0 the disagree line is lower, and right of 0 the agree line is lower. The minus sign in front never moved. Only the sign of J changed.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const J = k < 3 ? lerp(k === 0 ? 3 : TG[k - 1], TG[k], S.e(1.4)) : -3 + 6 * clamp(S.t / 5.4, 0, 1);
        line(mkr, X(J), Y(2.75), X(J), y0);
        pos(dA, X(J), Y(-J)); pos(dD, X(J), Y(J));
        const lowA = -J < J;
        show(ring, Math.abs(J) > 0.05); pos(ring, X(J), lowA ? Y(-J) : Y(J));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I1-s11: the two signs and their two jobs */
  addAnim('fig-I1-s11', () => {
    const g = $('I1s11-g'), r1 = $('I1s11-r1'), r2 = $('I1s11-r2');
    const S = stager('I1s11', 5, [3.8, 4.6, 4.8, 5.2, 5.6]);
    const FY = 60;
    const hiM = circ(g, 'f-gold-soft s-gold', 300, FY, 19, { 'stroke-width': 2 });
    const hiJ = rectEl(g, 'f-ice-soft s-ice', 323, FY - 19, 38, 38, { rx: 9, 'stroke-width': 2 });
    txt(g, 272, FY, 'E =', 'lb-xl', 'end'); txt(g, 300, FY, '−', 'lb-xl'); txt(g, 342, FY, 'J', 'lb-xl'); txt(g, 368, FY, 's₁s₂', 'lb-xl', 'start');
    const aM = arrowEl(g, 'gold', 1.8, 9), aJ = arrowEl(g, 'ice', 1.8, 9);
    aM.set(292, FY + 24, 214, 118); aJ.set(350, FY + 24, 468, 118);
    const cM = [txt(g, 190, 136, 'fixed, part of the rule', 'lb-s tc-gold'), txt(g, 190, 158, 'always in front', 'lb-xs')];
    const cJ = [txt(g, 490, 136, 'J’s own sign', 'lb-s tc-ice'), txt(g, 490, 158, 'chosen by the problem, + or −', 'lb-xs')];
    const c1 = txt(g, 340, 200, 'J = +2 · −J = −(+2) = −2 · agreeing is low', 'lb-m tc-ink');
    const c2 = txt(g, 340, 226, 'J = −2 · −J = −(−2) = +2 · agreeing is high', 'lb-m tc-ink');
    const R1 = ['The pair energy has two signs in it.', 'The minus sign in front is part of the rule.', 'The sign of J is chosen by the problem.', 'J = +2 · −J = −(+2) = −2, so agreeing is low.', 'J = −2 · −J = −(−2) = +2, so agreeing is high.'];
    const R2 = ['One is the minus sign in front. The other hides inside the number J.', 'It is always there, whatever the problem. It is what makes J > 0 mean likes to agree.', 'A problem that wants a pair to agree uses a positive J. A problem that wants it to disagree uses a negative J.', 'The rule’s minus sign meets J’s plus sign and gives −2 for agreeing pairs.', 'Now two minus signs meet and make a plus. The rule didn’t change, only the number J did.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        const vis = (els, on, fade) => els.forEach(el => { show(el, on); op(el, fade); });
        vis([hiM, aM.g, ...cM], k >= 1, k === 1 ? e : 1);
        vis([hiJ, aJ.g, ...cJ], k >= 2, k === 2 ? e : 1);
        vis([c1], k >= 3, k === 3 ? e : 1);
        vis([c2], k >= 4, k === 4 ? e : 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  // worked examples 1 and 2 share one layout: two spins on the left, an energy scale on the right
  const I1pairFig = (p, J) => {
    const g = $(p + '-g');
    const X1 = 86, X2 = 246, YS = 104, R = 30, XM = (X1 + X2) / 2;
    const o = { g };
    o.bond = I1bond(g, X1 + R + 6, X2 - R - 6, YS);
    o.sp1 = I1spin(g, X1, YS, R); o.sp2 = I1spin(g, X2, YS, R);
    txt(g, X1, 52, 'spin 1', 'lb-xs'); txt(g, X2, 52, 'spin 2', 'lb-xs');
    txt(g, XM, YS - 18, 'J = ' + I1u(J), 'lb-m');
    o.bLab = txt(g, XM, YS + 20, '', 'lb-xs');
    o.v1 = txt(g, X1, YS + R + 18, 's₁ = +1', 'lb-m'); o.v2 = txt(g, X2, YS + R + 18, '', 'lb-m');
    o.w1 = txt(g, XM, 200, '', 'lb-m'); o.w2 = txt(g, XM, 226, '', 'lb-m tc-gold');
    const AX = 420, Y = E => 130 - E * 34;
    o.Y = Y;
    I1scale(g, AX, Y, [-2, -1, 0, 1, 2], 30);
    const mkLv = (E, s) => { const ln = lineEl(g, E < 0 ? 's-green' : 's-dot', 4, { x1: AX + 20, y1: Y(E), x2: AX + 100, y2: Y(E), 'stroke-linecap': 'round' }); const t = txt(g, AX + 110, Y(E), s, 'lb-xs' + (E < 0 ? ' tc-green' : ''), 'start'); return [ln, t]; };
    o.lvA = mkLv(-J, 'agree ' + I1n(-J)); o.lvD = mkLv(J, 'disagree ' + I1n(J));
    o.dot = circ(g, 'f-gold s-ink', AX + 60, Y(0), 7, { 'stroke-width': 1.2 });
    o.br = I1vbr(g, 's-gold', 'lb-xs tc-gold');
    // put the spins and bond in a state; a2 is spin 2's angle
    o.state = a2 => {
      o.sp2.set(a2);
      const s2 = a2 < 90 ? 1 : -1, happy = (J > 0 && s2 > 0) || (J < 0 && s2 < 0);
      o.bond.set(happy ? 'ok' : 'bad');
      setText(o.bLab, happy ? 'preferred' : 'not preferred'); setAttr(o.bLab, 'class', 'lb-xs ' + (happy ? 'tc-green' : 'tc-heat'));
      setText(o.v2, 's₂ = ' + I1n(s2));
    };
    o.lv = (lv, on, f) => lv.forEach(el => { show(el, on); op(el, f); });
    return o;
  };

  /* fig-I1-e1: J = 1, both up, then one flipped */
  addAnim('fig-I1-e1', () => {
    const r1 = $('I1e1-r1'), r2 = $('I1e1-r2');
    const S = stager('I1e1', 6, [4.2, 4.4, 4.6, 4.6, 4.6, 5.6], 'I1-ex1-w');
    const F = I1pairFig('I1e1', 1), Y = F.Y;
    F.br.set(610, Y(1), Y(-1), '2J = 2');
    const W1 = ['', 's₁s₂ = (+1) × (+1) = +1', 's₁s₂ = +1', 's₁s₂ = (+1) × (−1) = −1', 's₁s₂ = −1', 'gap = (+1) − (−1) = 2'];
    const W2 = ['', '', 'E = −1 × (+1) = −1', '', 'E = −1 × (−1) = +1', '2J = 2 × 1 = 2 ✔'];
    const R1 = ['A pair with J = 1, both spins up.', 'Both up, s₁s₂ = (+1) × (+1) = +1.', 'E = −J s₁s₂ = −1 × (+1) = −1.', 'Flip spin 2 down, so s₁s₂ = (+1) × (−1) = −1.', 'E = −1 × (−1) = +1.', 'Gap = (+1) − (−1) = 2 = 2J ✔'];
    const R2 = ['Find the energy before and after one flip, and the gap. Follow the working below, one line at a time.', 'Both spins point the same way, so they agree.', 'The minus sign puts this agreeing pair low, at −1 (gold dot).', 'Now the spins point opposite ways, so they disagree.', 'The disagreeing pair sits high, at +1.', 'Flipping one spin of this friendly pair costs 2 energy units.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        F.state(k <= 2 ? 0 : k === 3 ? 180 * S.e(1) : 180);
        setText(F.w1, W1[k]); setText(F.w2, W2[k]);
        F.lv(F.lvA, k >= 2, k === 2 ? e : 1); F.lv(F.lvD, k >= 4, k === 4 ? e : 1);
        show(F.dot, k >= 2); op(F.dot, k === 2 ? e : 1);
        F.dot.setAttribute('cy', (k <= 3 ? Y(-1) : k === 4 ? lerp(Y(-1), Y(1), S.e(1.2)) : Y(1)).toFixed(1));
        show(F.br.g, k === 5); op(F.br.g, S.e(1));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I1-e2: J = −2, the pair prefers to disagree */
  addAnim('fig-I1-e2', () => {
    const r1 = $('I1e2-r1'), r2 = $('I1e2-r2');
    const S = stager('I1e2', 6, [4.2, 4.4, 4.8, 4.8, 4.6, 5.2], 'I1-ex2-w');
    const F = I1pairFig('I1e2', -2), Y = F.Y;
    F.br.set(610, Y(2), Y(-2), 'gap 4');
    const W1 = ['', 'J = −2, so −J = −(−2) = +2', '↑↑ · s₁s₂ = +1', '↑↓ · s₁s₂ = −1', '−2 is lower than +2', 'gap = (+2) − (−2) = 4'];
    const W2 = ['', '', 'E = −(−2) × (+1) = +2', 'E = −(−2) × (−1) = −2', 'it prefers to disagree', 'twice the size of J'];
    const R1 = ['A pair with J = −2.', 'J = −2 is below 0, so −J = −(−2) = +2.', 'Agree, ↑↑ · E = −(−2) × (+1) = +2.', 'Disagree, ↑↓ · E = −(−2) × (−1) = −2.', '−2 is lower than +2, so the pair prefers to disagree.', 'Gap = (+2) − (−2) = 4.'];
    const R2 = ['Find the energy when the spins agree and when they disagree, and which the pair prefers.', 'Two minus signs make a plus.', 'With a negative J, agreeing sits high. The bond is orange because the pair doesn’t like this state.', 'Disagreeing sits low, and the bond turns green.', 'A negative J is antiferromagnetic, rule (10).', 'That is 2 × 2, twice the size of J.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        F.state(k <= 2 ? 0 : k === 3 ? 180 * S.e(1) : 180);
        setText(F.w1, W1[k]); setText(F.w2, W2[k]);
        F.lv(F.lvA, k >= 2, k === 2 ? e : 1); F.lv(F.lvD, k >= 3, k === 3 ? e : 1);
        show(F.dot, k >= 2); op(F.dot, k === 2 ? e : 1);
        F.dot.setAttribute('cy', (k === 2 ? Y(2) : k === 3 ? lerp(Y(2), Y(-2), S.e(1.4)) : Y(-2)).toFixed(1));
        show(F.br.g, k === 5); op(F.br.g, S.e(1));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I1-e3: J = 0.5, all four states */
  addAnim('fig-I1-e3', () => {
    const g = $('I1e3-g'), r1 = $('I1e3-r1'), r2 = $('I1e3-r2');
    const S = stager('I1e3', 6, [3.8, 4.6, 4.6, 4.2, 4.2, 6.4], 'I1-ex3-w');
    const J = 0.5, CX = [96, 246, 396, 546], ST = [[1, 1], [1, -1], [-1, 1], [-1, -1]], YS = 90, R = 15;
    const YE = E => 212 - E * 56;
    const hi = CX.map(cx => rectEl(g, 'f-gold-soft', cx - 66, 64, 132, 104, { rx: 12 }));
    const guide = [0.5, -0.5].map(E => { const l = lineEl(g, 's-line', 1.2, { x1: 56, y1: YE(E), x2: 622, y2: YE(E), 'stroke-dasharray': '3 4' }); txt(g, 48, YE(E), I1n(E), 'lb-m', 'end'); return l; });
    txt(g, 640, YE(0.5), 'high', 'lb-xs', 'start'); const lowT = txt(g, 640, YE(-0.5), 'low', 'lb-xs', 'start');
    const cards = CX.map((cx, i) => {
      const [a, b] = ST[i], p = a * b, E = -J * p;
      const bd = I1bond(g, cx - 28 + R + 3, cx + 28 - R - 3, YS); bd.set(p > 0 ? 'ok' : 'bad');
      I1spin(g, cx - 28, YS, R).set(a > 0 ? 0 : 180); I1spin(g, cx + 28, YS, R).set(b > 0 ? 0 : 180);
      const pr = txt(g, cx, 130, '(' + I1n(a) + ') × (' + I1n(b) + ') = ' + I1n(p), 'lb-m');
      const et = txt(g, cx, 154, 'E = ' + I1n(E), 'lb-s');
      const sh = lineEl(g, 's-gold', 5, { x1: cx - 34, y1: YE(E), x2: cx + 34, y2: YE(E), 'stroke-linecap': 'round' });
      return { pr, et, sh, E };
    });
    const arcs = mk('g', {}, g);
    pathEl(arcs, 's-ink2', 1.6, { d: `M${CX[0]} 66 Q321 -8 ${CX[3]} 66`, 'stroke-dasharray': '5 4' });
    pathEl(arcs, 's-ink2', 1.6, { d: `M${CX[1]} 66 Q321 36 ${CX[2]} 66`, 'stroke-dasharray': '5 4' });
    txt(arcs, 321, 16, 'flip both spins', 'lb-xs tc-ink');
    const R1 = ['A pair with J = 0.5, and its four states.', '↑↑ · s₁s₂ = (+1) × (+1) = +1, so E = −0.5 × (+1) = −0.5.', '↑↓ · s₁s₂ = (+1) × (−1) = −1, so E = −0.5 × (−1) = +0.5.', '↓↑ · s₁s₂ = (−1) × (+1) = −1, so E = +0.5.', '↓↓ · s₁s₂ = (−1) × (−1) = +1, so E = −0.5.', 'The lowest energy, −0.5, is shared by ↑↑ and ↓↓.'];
    const R2 = ['Find the energy of each one and the lowest.', 'The spins agree, so this state sits on the low shelf.', 'The spins disagree, so this state sits on the high shelf.', 'Another disagreeing state, also on the high shelf.', 'Both spins point down, and they still agree. Low shelf.', 'Flipping both spins turns (+1) × (+1) into (−1) × (−1). The product stays +1, so the energy can’t change.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        cards.forEach((c, i) => {
          const on = k === 5 || i < k, cur = i === k - 1 && k <= 4;
          [c.pr, c.et, c.sh].forEach(el => op(el, on ? (cur ? e : 1) : 0));
          const low = k === 5 && c.E < 0;
          setAttr(hi[i], 'class', low ? 'f-green-soft' : 'f-gold-soft');
          op(hi[i], cur ? e : low ? S.e(1) : 0);
        });
        setAttr(guide[1], 'class', k === 5 ? 's-green' : 's-line');
        setAttr(lowT, 'class', 'lb-xs' + (k === 5 ? ' tc-green' : ''));
        show(arcs, k === 5); op(arcs, S.e(1.4));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-I1-m": {"steps": [[2, 2], [6, 22], [56, 72], [109, 140], [184, 200], [237, 256]], "acts": [{"turn": "I1m-J", "at": 0, "to": 2, "goal": 1.0}, {"press": "I1m-f2", "at": 7}, {"press": "I1m-f1", "at": 57}, {"turn": "I1m-J", "at": 101, "to": 148, "goal": -2.0}, {"press": "I1m-f2", "at": 185}, {"turn": "I1m-J", "at": 231, "to": 262, "goal": 0.0}]},
    "fig-I1-s2": {"steps": [[71, 71], [72, 89], [148, 165], [244, 261], [325, 342], [405, 434]]},
    "fig-I1-s7": {"steps": [[79, 79], [80, 99], [168, 201], [276, 333], [373, 405]]},
    "fig-I1-s10": {"steps": [[91, 91], [92, 121], [192, 221], [284, 393]]},
    "fig-I1-s11": {"steps": [[75, 75], [76, 95], [168, 187], [264, 283], [369, 388]]},
    "fig-I1-e1": {"steps": [[83, 83], [84, 105], [172, 193], [264, 285], [357, 381], [449, 470]]},
    "fig-I1-e2": {"steps": [[83, 83], [84, 105], [172, 193], [268, 297], [365, 386], [457, 478]]},
    "fig-I1-e3": {"steps": [[75, 75], [76, 104], [168, 197], [260, 289], [345, 373], [429, 458]]}
  });
})();
