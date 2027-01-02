// The drawings of lesson I2, "A spin in a field". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, axes, bracket, circ, lerp, line, lineEl, minus, mk, op, pathClip, pathEl, pathOf, pos, rectEl, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a spin is a circle with an arrow inside; set(a) turns the arrow, a = 0 points up and a = 180 points down
  const I2spin = (g, x, y, r) => {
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
  // a bond between two spins: 'ok' is green, 'bad' is orange dashed
  const I2bond = (g, x1, x2, y) => {
    const ln = lineEl(g, 's-green', 4, { x1, y1: y, x2, y2: y, 'stroke-linecap': 'round' });
    return { ln, set(st) { setAttr(ln, 'class', st === 'ok' ? 's-green' : 's-heat'); setAttr(ln, 'stroke-width', st === 'ok' ? 4 : 3); setAttr(ln, 'stroke-dasharray', st === 'ok' ? 'none' : '7 5'); } };
  };
  // numbers: I2n always shows a sign (+1.5, −2, 0), I2u shows a sign only when negative (1.5, −2)
  const I2r = v => Math.round(v * 100) / 100;
  const I2n = v => { const r = I2r(v); return r === 0 ? '0' : (r > 0 ? '+' : '−') + Math.abs(r); };
  const I2u = v => { const r = I2r(v); return r < 0 ? '−' + Math.abs(r) : String(r); };
  const I2ht = h => (h < 0 ? '−(' + I2u(h) + ')' : '−' + I2u(h)); // the "−h" of the formula, with h's value put in
  // a vertical energy scale at x with ticks at vals (lowest first); Y maps an energy to a height
  const I2scale = (g, x, Y, vals, top) => {
    lineEl(g, 's-ink3', 1.2, { x1: x, y1: Y(vals[0]) + 10, x2: x, y2: Y(vals[vals.length - 1]) - 10 });
    vals.forEach(v => { lineEl(g, 's-ink3', 1, { x1: x - 4, y1: Y(v), x2: x, y2: Y(v) }); txt(g, x - 8, Y(v), I2n(v), 'lb-m', 'end'); });
    txt(g, x, top, 'energy E', 'lb-xs');
  };
  // a vertical bracket at x from y1 to y2, with its label to the right
  const I2vbr = (g, cls, tcls) => {
    const gr = mk('g', {}, g);
    const p = mk('path', { class: cls, fill: 'none', 'stroke-width': 1.6 }, gr);
    const t = txt(gr, 0, 0, '', tcls, 'start');
    return { g: gr, set(x, y1, y2, s) { p.setAttribute('d', `M${x - 6} ${y1.toFixed(1)} H${x} V${y2.toFixed(1)} H${x - 6}`); t.setAttribute('x', x + 8); t.setAttribute('y', ((y1 + y2) / 2).toFixed(1)); setText(t, s); return this; } };
  };
  // two field arrows beside a spin, pointing up for h > 0 and down for h < 0
  const I2field = (g, xs, y) => {
    const arr = xs.map(() => arrowEl(g, 'violet', 3.2, 13));
    return { set(h) { const L = 14 + Math.abs(h) * 26, sg = Math.sign(h); arr.forEach((a, i) => { show(a.g, h !== 0); if (h !== 0) a.set(xs[i], y + sg * L / 2, xs[i], y - sg * L / 2); }); } };
  };

  /* fig-I2-m: one spin, an h slider and both energies */
  addAnim('fig-I2-m', () => {
    const g = $('I2m-g'), sl = $('I2m-h'), out = $('I2m-ho'), r1 = $('I2m-r1'), r2 = $('I2m-r2');
    const SX = 170, SY = 116, R = 40;
    const fld = I2field(g, [72, 268], SY);
    const sp = I2spin(g, SX, SY, R);
    const hLab = txt(g, SX, 34, '', 'lb-m tc-violet'), vLab = txt(g, SX, SY + R + 22, '', 'lb-m');
    const w1 = txt(g, SX, 210, '', 'lb-m'), w2 = txt(g, SX, 234, '', 'lb-m');
    const AX = 400, Y = E => 128 - E * 28;
    I2scale(g, AX, Y, [-3, -2, -1, 0, 1, 2, 3], 22);
    const lvU = lineEl(g, 's-green', 4, { 'stroke-linecap': 'round' }), lvD = lineEl(g, 's-dot', 3, { 'stroke-linecap': 'round' });
    const tU = txt(g, AX + 114, 0, '', 'lb-xs', 'start'), tD = txt(g, AX + 114, 0, '', 'lb-xs', 'start');
    const dot = circ(g, 'f-gold s-ink', AX + 61, Y(0), 7, { 'stroke-width': 1.2 });
    const br = I2vbr(g, 's-gold', 'lb-xs tc-gold');
    let s = 1, ang = 0, demo = !reduceMotion, di = 0, dd = 0, settled = true, ran = false;
    const demoList = [1.5, 3, 0.5, -1, -2.5, 0, 2, -3];
    sl.addEventListener('input', () => { demo = false; });
    $('I2m-flip').addEventListener('click', () => { demo = false; s = -s; });
    return {
      step(dt) {
        ran = true;
        if (demo) {
          dd += dt;
          if (dd > 1.5 && !settled) { const h = Number(sl.value); if (h !== 0) s = h > 0 ? 1 : -1; settled = true; }
          if (dd > 3.4) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); settled = false; }
        }
        const tg = s > 0 ? 0 : 180; ang += (tg - ang) * Math.min(1, dt * 7); if (Math.abs(tg - ang) < 0.5) ang = tg;
      },
      draw() {
        if (!ran) ang = s > 0 ? 0 : 180;
        ran = false;
        const h = Number(sl.value), Eu = -h, Ed = h, E = -h * s;
        setText(out, I2u(h));
        sp.set(ang); fld.set(h);
        setText(hLab, h === 0 ? 'h = 0 · no field' : 'field h = ' + I2u(h));
        setText(vLab, 's = ' + I2n(s));
        setText(w1, 'up · E = ' + I2ht(h) + ' × (+1) = ' + I2n(Eu)); setText(w2, 'down · E = ' + I2ht(h) + ' × (−1) = ' + I2n(Ed));
        setAttr(w1, 'class', 'lb-m' + (s > 0 ? ' tc-gold' : '')); setAttr(w2, 'class', 'lb-m' + (s < 0 ? ' tc-gold' : ''));
        line(lvU, AX + 18, Y(Eu), AX + 104, Y(Eu)); line(lvD, AX + 18, Y(Ed), AX + 104, Y(Ed));
        show(lvD, h !== 0); show(tD, h !== 0);
        setAttr(lvU, 'class', h > 0 ? 's-green' : 's-dot'); setAttr(lvU, 'stroke-width', h > 0 ? 4 : 3);
        setAttr(lvD, 'class', h < 0 ? 's-green' : 's-dot'); setAttr(lvD, 'stroke-width', h < 0 ? 4 : 3);
        tU.setAttribute('y', Y(Eu).toFixed(1)); tD.setAttribute('y', Y(Ed).toFixed(1));
        setText(tU, h === 0 ? 'up and down 0' : 'up ' + I2n(Eu)); setText(tD, 'down ' + I2n(Ed));
        setAttr(tU, 'class', 'lb-xs' + (h > 0 ? ' tc-green' : '')); setAttr(tD, 'class', 'lb-xs' + (h < 0 ? ' tc-green' : ''));
        dot.setAttribute('cy', Y(E).toFixed(1));
        show(br.g, h !== 0); if (h !== 0) br.set(600, Y(Math.abs(h)), Y(-Math.abs(h)), h > 0 ? '2h = ' + I2u(2 * h) : 'gap ' + I2u(-2 * h));
        setText(r1, 'Up gets E = −h × (+1) = ' + I2n(Eu) + ', and down gets E = −h × (−1) = ' + I2n(Ed) + '.');
        const gap = I2u(2 * Math.abs(h));
        if (h > 0) setText(r2, 'h = ' + I2u(h) + ' is above 0, so the field favors up. ' + (s > 0 ? 'The spin points up, its low state, ' + gap + ' below down.' : 'The spin points down, its high state, ' + gap + ' above up.'));
        else if (h < 0) setText(r2, 'h = ' + I2u(h) + ' is below 0, so the field favors down. ' + (s < 0 ? 'The spin points down, its low state, ' + gap + ' below up.' : 'The spin points up, its high state, ' + gap + ' above down.'));
        else setText(r2, 'h = 0 means no field. Up and down both have E = 0.');
      }
    };
  });

  /* fig-I2-s1: a compass needle settles along Earth's pull */
  addAnim('fig-I2-s1', () => {
    const g = $('I2s1-g'), r1 = $('I2s1-r1'), r2 = $('I2s1-r2');
    const S = stager('I2s1', 3, [5.4, 3.8, 5.6]);
    const CX = 170, CY = 120, CR = 84;
    [52, 288].forEach(x => arrowEl(g, 'violet', 2.6, 11).set(x, 200, x, 44));
    txt(g, CX, 16, 'Earth’s pull, toward north', 'lb-xs tc-violet');
    circ(g, 'f-surface s-ink3', CX, CY, CR, { 'stroke-width': 2 });
    circ(g, 's-line', CX, CY, CR - 30, { fill: 'none', 'stroke-width': 1 });
    [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([l, a]) => { const r = CR - 16, t = a * Math.PI / 180; txt(g, CX + r * Math.sin(t), CY - r * Math.cos(t), l, 'lb-s' + (l === 'N' ? ' tc-heat' : '')); });
    const ndl = mk('g', {}, g);
    mk('path', { class: 'f-heat', d: `M${CX} ${CY - 48} L${CX - 9} ${CY} L${CX + 9} ${CY} Z` }, ndl);
    mk('path', { class: 'f-ink3', d: `M${CX} ${CY + 48} L${CX - 9} ${CY} L${CX + 9} ${CY} Z` }, ndl);
    circ(g, 'f-ink2', CX, CY, 4);
    const held = txt(g, CX, 222, 'held there by hand', 'lb-xs tc-heat');
    const PX0 = 384, PX1 = 650, X = a => PX0 + (a + 180) / 360 * (PX1 - PX0), Y = E => 112 - E * 54;
    axes(g, { x0: PX0, x1: PX1, y0: 196, y1: 40, X, Y, xt: [[-180, '−180°'], [-90, '−90°'], [0, '0°'], [90, '90°'], [180, '180°']], xl: 'needle angle from north' });
    txt(g, PX0 - 8, 112, 'energy', 'lb-xs', 'end');
    const pts = []; for (let a = -180; a <= 180; a += 4) pts.push([X(a), Y(-Math.cos(a * Math.PI / 180))]);
    pathEl(g, 's-gold', 2.6, { d: pathOf(pts) });
    txt(g, X(0), Y(-1) + 16, 'lowest, along the pull', 'lb-xs tc-green');
    txt(g, X(-180) + 8, Y(1) - 13, 'highest', 'lb-xs tc-heat', 'start'); txt(g, X(180) - 8, Y(1) - 13, 'highest', 'lb-xs tc-heat', 'end');
    const dot = circ(g, 'f-gold s-ink', X(0), Y(-1), 7, { 'stroke-width': 1.2 });
    const R1 = ['A compass needle swings, then settles pointing north.', 'Turn the needle to point south and hold it there.', 'Let go, and it swings back to north.'];
    const R2 = ['Pointing along Earth’s pull is its lowest energy, the bottom of the curve.', 'Pointing against the pull is its highest energy, the top of the curve.', 'Left alone, it settles at its lowest energy again. A spin in a field does the same, except that it can only point up or down.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, t = S.t;
        let th;
        if (k === 0) th = 120 * (1 - sm(t / 4.6)) * Math.cos(TAU * 0.75 * t);
        else if (k === 1) th = 180 * S.e(1.6);
        else th = 178 * (1 - sm(t / 5)) * Math.cos(TAU * 0.5 * t);
        ndl.setAttribute('transform', `rotate(${th.toFixed(1)} ${CX} ${CY})`);
        const w = ((th + 180) % 360 + 360) % 360 - 180;
        pos(dot, X(w), Y(-Math.cos(th * Math.PI / 180)));
        show(held, k === 1); op(held, S.e(1));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I2-s8: adding the three parts of the two-spin energy as a walk */
  addAnim('fig-I2-s8', () => {
    const g = $('I2s8-g'), r1 = $('I2s8-r1'), r2 = $('I2s8-r2');
    const S = stager('I2s8', 5, [4.4, 4.8, 4.8, 4.8, 5.8]);
    const X1 = 88, X2 = 206, YS = 112, R = 28;
    txt(g, 146, 22, 'E = −J s₁s₂ − h₁s₁ − h₂s₂', 'lb-m tc-ink');
    const bd = I2bond(g, X1 + R + 5, X2 - R - 5, YS); bd.set('bad');
    I2spin(g, X1, YS, R); I2spin(g, X2, YS, R).set(180);
    txt(g, (X1 + X2) / 2, YS - 16, 'J = 1', 'lb-m');
    arrowEl(g, 'violet', 3, 11).set(40, YS + 15, 40, YS - 15);
    arrowEl(g, 'violet', 3, 11).set(252, YS - 25, 252, YS + 25);
    txt(g, X1, YS + R + 20, 's₁ = +1', 'lb-m'); txt(g, X2, YS + R + 20, 's₂ = −1', 'lb-m');
    txt(g, X1, YS + R + 44, 'h₁ = 0.5', 'lb-m tc-violet'); txt(g, X2, YS + R + 44, 'h₂ = −1', 'lb-m tc-violet');
    const X = E => 470 + E * 110, NY = 212;
    lineEl(g, 's-ink3', 1.2, { x1: X(-1.6), y1: NY, x2: X(1.6), y2: NY });
    [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: NY, x2: X(v), y2: NY + 4 }); txt(g, X(v), NY + 15, I2n(v), 'lb-m'); });
    txt(g, X(0), NY + 36, 'energy', 'lb-xs');
    const start = txt(g, X(0) - 10, 56, 'start 0', 'lb-xs', 'end');
    const rows = [[0, 1, 56, 'heat', 'pair part +1'], [1, 0.5, 100, 'green', 'field 1 −0.5'], [0.5, -0.5, 144, 'green', 'field 2 −1']];
    const steps = rows.map(([a, b, y, col, lab], i) => ({ a, b, y, ar: arrowEl(g, col, 3.4, 11), t: txt(g, X((a + b) / 2) - (i === 1 ? 12 : 0), y - 16, lab, 'lb-xs tc-' + col) }));
    const drops = [[X(1), 56, 100], [X(0.5), 100, 144], [X(-0.5), 144, NY - 8]].map(([x, ya, yb]) => lineEl(g, 's-ink3', 1, { x1: x, y1: ya, x2: x, y2: yb, 'stroke-dasharray': '3 4' }));
    const tot = circ(g, 'f-gold s-ink', X(-0.5), NY, 7, { 'stroke-width': 1.2 }), totT = txt(g, X(-0.5) - 12, NY - 20, 'total −0.5', 'lb-s tc-gold', 'end');
    const R1 = ['Two spins, ↑↓, with J = 1, h₁ = 0.5 and h₂ = −1.', 'Pair part −J s₁s₂ = −1 × (+1) × (−1) = +1.', 'Field part of spin 1, −h₁s₁ = −0.5 × (+1) = −0.5.', 'Field part of spin 2, −h₂s₂ = −(−1) × (−1) = −1.', 'Total E = +1 − 0.5 − 1 = −0.5.'];
    const R2 = ['The energy is the sum of three parts. Start the walk at 0.', 'The spins disagree and J > 0 wants them to agree, so this part raises the energy.', 'Spin 1 points up and h₁ > 0 pushes it up, so this part lowers the energy.', 'Spin 2 points down and h₂ < 0 pushes it down, so this part lowers the energy too.', 'Add the parts with their signs, the way you add steps forward and steps back.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        steps.forEach((st, i) => {
          const on = k >= i + 1, f = k === i + 1 ? S.e(1.2) : 1;
          show(st.ar.g, on); show(st.t, on);
          if (on) { st.ar.set(X(st.a), st.y, X(lerp(st.a, st.b, Math.max(0.12, f))), st.y); op(st.t, f); }
          show(drops[i], k >= i + 2 || (i === 2 && k === 4));
        });
        show(tot, k === 4); show(totT, k === 4); if (k === 4) { op(tot, S.e(1)); op(totT, S.e(1)); }
        op(start, k === 0 ? S.e(1) : 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I2-s10: the four energies of two spins against h, for a chosen J */
  addAnim('fig-I2-s10', () => {
    const g = $('I2s10-g'), sl = $('I2s10-J'), out = $('I2s10-Jo'), r1 = $('I2s10-r1'), r2 = $('I2s10-r2');
    const X = h => 100 + h * 200, Y = E => 136 - E * 19;
    const x0 = X(0), x1 = X(2.5), y0 = Y(-5.3), y1 = Y(5.6);
    axes(g, { x0, x1, y0, y1, X, Y, xt: [0, 0.5, 1, 1.5, 2, 2.5].map(v => [v, String(v)]), yt: [-4, -2, 0, 2, 4].map(v => [v, I2n(v)]), xl: 'field h on both spins', yl: 'energy E' });
    lineEl(g, 's-line', 1, { x1: x0, y1: Y(0), x2: x1, y2: Y(0), 'stroke-dasharray': '3 4' });
    const env = pathEl(g, 's-green', 10, { opacity: 0.22 });
    const sw = lineEl(g, 's-gold', 1.4, { y1, y2: y0, 'stroke-dasharray': '5 4' });
    const pUU = pathEl(g, 's-ice', 3), pUD = pathEl(g, 's-violet', 3), pDD = pathEl(g, 's-ink2', 2.6);
    const lUU = txt(g, x1 + 8, 0, '↑↑', 'lb-s tc-ice', 'start'), lUD = txt(g, x1 + 8, 0, '↑↓ ↓↑', 'lb-s tc-violet', 'start'), lDD = txt(g, 0, 0, '↓↓', 'lb-s', 'end');
    const cr = circ(g, 'f-gold s-ink', 0, 0, 6.5, { 'stroke-width': 1.2 }), crT = txt(g, 0, 0, '', 'lb-xs tc-gold', 'end');
    const mkr = lineEl(g, 's-ink3', 1, { y1, y2: y0, 'stroke-dasharray': '2 4' });
    const ring = circ(g, 's-green', 0, 0, 10, { fill: 'none', 'stroke-width': 2.6 });
    const dUU = circ(g, 'f-ice', 0, 0, 4.5), dUD = circ(g, 'f-violet', 0, 0, 4.5), dDD = circ(g, 'f-ink2', 0, 0, 4.5);
    const fUU = (J, h) => -J - 2 * h, fUD = J => J, fDD = (J, h) => -J + 2 * h;
    let t = 0;
    return {
      step(dt) { t += dt; },
      draw() {
        const J = Number(sl.value), hc = -J;
        setText(out, I2u(J));
        const hs = []; for (let h = 0; h <= 2.5001; h += 0.05) hs.push(h);
        pUU.setAttribute('d', pathClip(hs.map(h => [X(h), Y(fUU(J, h))]), y1, y0));
        pUD.setAttribute('d', pathClip(hs.map(h => [X(h), Y(fUD(J))]), y1, y0));
        pDD.setAttribute('d', pathClip(hs.map(h => [X(h), Y(fDD(J, h))]), y1, y0));
        env.setAttribute('d', pathClip(hs.map(h => [X(h), Y(Math.min(fUU(J, h), fUD(J), fDD(J, h)))]), y1, y0));
        lUU.setAttribute('y', Y(fUU(J, 2.5)).toFixed(1)); lUD.setAttribute('y', Y(J).toFixed(1));
        lDD.setAttribute('x', (X(0.9) - 10).toFixed(1)); lDD.setAttribute('y', (Y(fDD(J, 0.9)) - 10).toFixed(1));
        line(sw, X(hc), y1, X(hc), y0);
        pos(cr, X(hc), Y(J)); crT.setAttribute('x', (X(hc) - 10).toFixed(1)); crT.setAttribute('y', (Y(J) + 18).toFixed(1)); setText(crT, 'switch, h = ' + I2u(hc));
        const ph = (t / 10) % 1, hm = 2.5 * (ph < 0.5 ? 2 * ph : 2 - 2 * ph);
        line(mkr, X(hm), y1, X(hm), y0);
        const eU = fUU(J, hm), eD = fUD(J), eDD = fDD(J, hm);
        pos(dUU, X(hm), Y(eU)); pos(dUD, X(hm), Y(eD)); pos(dDD, X(hm), Y(Math.min(eDD, 5.6))); show(dDD, eDD <= 5.6);
        pos(ring, X(hm), Y(Math.min(eU, eD)));
        setText(r1, 'With J = ' + I2u(J) + ' the ↑↑ line crosses the ↑↓ and ↓↑ line at h = ' + I2u(hc) + '.');
        setText(r2, 'Below h = ' + I2u(hc) + ' the coupling wins and ↑↓ and ↓↑ are lowest. Above it the fields win and ↑↑ is lowest.');
      }
    };
  });

  // worked examples 1 and 2 share one layout: one spin in a field on the left, an energy scale on the right
  const I2oneFig = (p, h) => {
    const g = $(p + '-g');
    const SX = 150, SY = 110, R = 38, o = {};
    I2field(g, [56, 244], SY).set(h);
    txt(g, SX, 34, 'field h = ' + I2u(h), 'lb-m tc-violet');
    o.sp = I2spin(g, SX, SY, R);
    o.v = txt(g, SX, SY + R + 22, '', 'lb-m');
    o.w1 = txt(g, SX, 206, '', 'lb-m'); o.w2 = txt(g, SX, 230, '', 'lb-m tc-gold');
    const AX = 400, Y = E => 128 - E * 30;
    o.Y = Y;
    I2scale(g, AX, Y, [-3, -2, -1, 0, 1, 2, 3], 14);
    const mkLv = (E, s) => { const low = E < 0; return [lineEl(g, low ? 's-green' : 's-dot', 4, { x1: AX + 18, y1: Y(E), x2: AX + 104, y2: Y(E), 'stroke-linecap': 'round' }), txt(g, AX + 114, Y(E), s, 'lb-xs' + (low ? ' tc-green' : ''), 'start')]; };
    o.lvU = mkLv(-h, 'up ' + I2n(-h)); o.lvD = mkLv(h, 'down ' + I2n(h));
    o.dot = circ(g, 'f-gold s-ink', AX + 61, Y(0), 7, { 'stroke-width': 1.2 });
    o.br = I2vbr(g, 's-gold', 'lb-xs tc-gold');
    o.lv = (lv, on, f) => lv.forEach(el => { show(el, on); op(el, f); });
    o.state = a => { o.sp.set(a); setText(o.v, 's = ' + (a < 90 ? '+1' : '−1')); };
    return o;
  };

  /* fig-I2-e1: h = 3 */
  addAnim('fig-I2-e1', () => {
    const r1 = $('I2e1-r1'), r2 = $('I2e1-r2');
    const S = stager('I2e1', 5, [4.2, 4.6, 4.8, 4.6, 5.4], 'I2-ex1-w');
    const F = I2oneFig('I2e1', 3), Y = F.Y;
    F.br.set(600, Y(3), Y(-3), '2h = 6');
    const W1 = ['', 'up · s = +1', 'down · s = −1', 'gap = (+3) − (−3) = 6', 'h = 3 is above 0'];
    const W2 = ['', 'E = −3 × (+1) = −3', 'E = −3 × (−1) = +3', '2h = 2 × 3 = 6 ✔', 'up is favored ✔'];
    const R1 = ['One spin in a field h = 3.', 'Up, s = +1 · E = −h s = −3 × (+1) = −3.', 'Down, s = −1 · E = −3 × (−1) = +3.', 'Gap = (+3) − (−3) = 6 = 2h ✔', 'h = 3 is above 0, so the field favors up ✔'];
    const R2 = ['Find both energies and the gap between them. Follow the working below, one line at a time.', 'Pointing along the push is low, thanks to the minus sign.', 'Pointing against the push is high.', 'Turning the spin over costs 6 energy units.', 'Up does have the lower energy, so left alone the spin settles pointing up.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        F.state(k <= 1 ? 0 : k === 2 ? 180 * S.e(1) : k === 3 ? 180 : 180 * (1 - S.e(1.2)));
        setText(F.w1, W1[k]); setText(F.w2, W2[k]);
        F.lv(F.lvU, k >= 1, k === 1 ? e : 1); F.lv(F.lvD, k >= 2, k === 2 ? e : 1);
        show(F.dot, k >= 1); op(F.dot, k === 1 ? e : 1);
        const yU = Y(-3), yD = Y(3);
        F.dot.setAttribute('cy', (k === 1 ? yU : k === 2 ? lerp(yU, yD, S.e(1.4)) : k === 3 ? yD : lerp(yD, yU, S.e(1.4))).toFixed(1));
        show(F.br.g, k >= 3); op(F.br.g, k === 3 ? S.e(1) : 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I2-e2: h = −1.5 */
  addAnim('fig-I2-e2', () => {
    const r1 = $('I2e2-r1'), r2 = $('I2e2-r2');
    const S = stager('I2e2', 5, [4.2, 4.4, 4.6, 4.8, 5.6], 'I2-ex2-w');
    const F = I2oneFig('I2e2', -1.5), Y = F.Y;
    F.br.set(600, Y(1.5), Y(-1.5), 'gap 3');
    const W1 = ['', 'h = −1.5, so −h = +1.5', 'up · s = +1', 'down · s = −1', 'down is best, at −1.5'];
    const W2 = ['', '', 'E = +1.5 × (+1) = +1.5', 'E = +1.5 × (−1) = −1.5', 'gap = 1.5 − (−1.5) = 3'];
    const R1 = ['One spin in a field h = −1.5.', 'h = −1.5 is below 0, so −h = −(−1.5) = +1.5.', 'Up, s = +1 · E = +1.5 × (+1) = +1.5.', 'Down, s = −1 · E = +1.5 × (−1) = −1.5.', 'Down is best, at E = −1.5.'];
    const R2 = ['Find both energies and the best direction.', 'Two minus signs make a plus.', 'Pointing up is against this field, so it is high.', 'Pointing down is along the field, so it is low.', 'The gap is 1.5 − (−1.5) = 3, twice the size of h. A negative h favors down.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        F.state(k <= 2 ? 0 : k === 3 ? 180 * S.e(1) : 180);
        setText(F.w1, W1[k]); setText(F.w2, W2[k]);
        F.lv(F.lvU, k >= 2, k === 2 ? e : 1); F.lv(F.lvD, k >= 3, k === 3 ? e : 1);
        show(F.dot, k >= 2); op(F.dot, k === 2 ? e : 1);
        F.dot.setAttribute('cy', (k === 2 ? Y(1.5) : k === 3 ? lerp(Y(1.5), Y(-1.5), S.e(1.4)) : Y(-1.5)).toFixed(1));
        show(F.br.g, k === 4); op(F.br.g, S.e(1));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I2-e3: the contest, J = −1 against equal fields h */
  addAnim('fig-I2-e3', () => {
    const g = $('I2e3-g'), r1 = $('I2e3-r1'), r2 = $('I2e3-r2');
    const S = stager('I2e3', 7, [4.6, 4.8, 5.4, 5.4, 5.2, 5.4, 5.8], 'I2-ex3-w');
    const X = h => 316 + h * 126, Y = E => 152 - E * 20;
    const x0 = X(0), x1 = X(2.5), y0 = Y(-4.3), y1 = Y(6.3);
    const shL = rectEl(g, 'f-ice-soft', x0, y1, X(1) - x0, y0 - y1, { opacity: 0.6 }), shR = rectEl(g, 'f-gold-soft', X(1), y1, x1 - X(1), y0 - y1, { opacity: 0.6 });
    axes(g, { x0, x1, y0, y1, X, Y, xt: [0, 0.5, 1, 1.5, 2, 2.5].map(v => [v, String(v)]), yt: [-4, -2, 0, 2, 4, 6].map(v => [v, I2n(v)]), xl: 'field h on both spins', yl: 'energy E' });
    lineEl(g, 's-line', 1, { x1: x0, y1: Y(0), x2: x1, y2: Y(0), 'stroke-dasharray': '3 4' });
    const fE = [h => 1 - 2 * h, () => -1, () => -1, h => 1 + 2 * h];   // ↑↑, ↑↓, ↓↑, ↓↓ with J = −1
    const lines = [['s-ice', 3], ['s-violet', 3], null, ['s-ink2', 2.6]].map((c, i) => c ? pathEl(g, c[0], c[1]) : null);
    const labs = [txt(g, x1 + 8, Y(-4), '↑↑', 'lb-s tc-ice', 'start'), txt(g, x1 + 8, Y(-1), '↑↓ ↓↑', 'lb-s tc-violet', 'start'), txt(g, x1 + 8, Y(6), '↓↓', 'lb-s', 'start')];
    const regL = txt(g, X(0.5), Y(-3.6), 'coupling wins', 'lb-xs tc-ice'), regR = txt(g, X(1.75), Y(-3.6), 'fields win', 'lb-xs tc-gold');
    const sw = lineEl(g, 's-gold', 1.4, { x1: X(1), y1, x2: X(1), y2: y0, 'stroke-dasharray': '5 4' });
    const cr = circ(g, 'f-gold s-ink', X(1), Y(-1), 7, { 'stroke-width': 1.2 }), crT = txt(g, X(1) - 10, Y(-1) + 16, 'h = 1', 'lb-s tc-gold', 'end');
    const mkr = lineEl(g, 's-ink3', 1.2, { y1, y2: y0, 'stroke-dasharray': '3 4' });
    // points and their labels at h = 2 and h = 0.5: [line index, label dx, label dy, anchor]
    const PT = { 2: [[0, -10, 14, 'end'], [1, 12, -12, 'start'], [3, 10, 14, 'start']], 0.5: [[0, 10, -12, 'start'], [1, 12, 14, 'start'], [3, -10, -14, 'end']] };
    const pts = [0, 1, 2].map(() => ({ d: circ(g, 'f-gold s-ink', 0, 0, 5.5, { 'stroke-width': 1 }), t: txt(g, 0, 0, '', 'lb-m tc-ink') }));
    // the four state cards
    const CC = [[72, 78], [190, 78], [72, 186], [190, 186]], ST = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    const head = txt(g, 131, 16, '', 'lb-m tc-violet');
    const cards = CC.map(([cx, cy], i) => {
      const bx = rectEl(g, 'f-surface s-line', cx - 53, cy - 44, 106, 90, { rx: 10, 'stroke-width': 1.4 });
      const [a, b] = ST[i];
      I2bond(g, cx - 22 + 16, cx + 22 - 16, cy - 14).set(a === b ? 'bad' : 'ok');
      I2spin(g, cx - 22, cy - 14, 13).set(a > 0 ? 0 : 180); I2spin(g, cx + 22, cy - 14, 13).set(b > 0 ? 0 : 180);
      return { bx, et: txt(g, cx, cy + 24, 'E = ?', 'lb-s') };
    });
    const CARD = [
      ['', ['?', '?', '?', '?'], []],
      ['h = 2', ['−3', '?', '?', '?'], []],
      ['h = 2', ['−3', '−1', '−1', '+5'], [0]],
      ['h = 0.5', ['0', '−1', '−1', '+2'], [1, 2]],
      ['any h', ['1 − 2h', '−1', '−1', '1 + 2h'], []],
      ['h = 1', ['−1', '−1', '−1', '+3'], [0, 1, 2]],
      ['any h', ['1 − 2h', '−1', '−1', '1 + 2h'], []]];
    const R1 = ['Two spins with J = −1 and the same field h on both.', 'At h = 2, ↑↑ has E = 1 − 2 − 2 = −3.', 'At h = 2, ↑↓ and ↓↑ have −1, and ↓↓ has +5.', 'At h = 0.5, ↑↑ has 0, ↑↓ and ↓↑ have −1, and ↓↓ has +2.', 'For any h, E(↑↑) = 1 − 2h and E(↑↓) = −1.', 'They are equal when 1 − 2h = −1, so h = 1.', 'Rule (9) agrees. The fields win when h > −J = 1 ✔'];
    const R2 = ['The coupling wants them to disagree, and the fields want both up. Who wins depends on h.', 'The pair part is −(−1) × (+1) × (+1) = +1, and each field part is −2 × (+1) = −2.', 'The lowest is ↑↑ at −3, so the fields win.', 'Now the lowest are ↑↓ and ↓↑ at −1, so the coupling wins.', 'The ↑↑ line falls by 2 for every 1 of h, while the ↑↓ line stays flat.', 'At h = 1, ↑↑, ↑↓ and ↓↑ all tie at −1.', 'Left of h = 1 the coupling wins. Right of it the fields win.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        const hmax = k === 4 ? 2.5 * S.e(2.2) : 2.5, full = k >= 4;
        const hs = []; for (let h = 0; h <= hmax + 0.0001; h += 0.05) hs.push(h);
        if (hs.length < 2) hs.push(0.05);
        lines.forEach((p, i) => { if (!p) return; p.setAttribute('d', pathClip((full ? hs : [0, 2.5]).map(h => [X(h), Y(fE[i](h))]), y1, y0)); op(p, full ? 1 : (k === 0 ? 0.22 : 0.3)); });
        labs.forEach(l => op(l, k === 4 ? 0.35 + 0.65 * S.e(2.2) : full ? 1 : 0.35));
        const hk = k === 1 || k === 2 ? 2 : k === 3 ? 0.5 : null;
        show(mkr, hk !== null); if (hk !== null) line(mkr, X(hk), y1, X(hk), y0);
        pts.forEach((pt, j) => {
          const cfg = hk !== null ? PT[hk][j] : null, on = cfg && (k !== 1 || j === 0);
          show(pt.d, !!on); show(pt.t, !!on);
          if (on) {
            const [li, dx, dy, an] = cfg, E = fE[li](hk), x = X(hk), y = Y(E);
            pos(pt.d, x, y); pt.t.setAttribute('x', (x + dx).toFixed(1)); pt.t.setAttribute('y', (y + dy).toFixed(1)); setAttr(pt.t, 'text-anchor', an);
            setText(pt.t, I2n(E)); const f = (k === 2 && j > 0) || k !== 2 ? e : 1; op(pt.d, f); op(pt.t, f);
          }
        });
        show(sw, k >= 5); show(cr, k >= 5); show(crT, k >= 5); if (k >= 5) { const f = k === 5 ? e : 1; op(sw, f); op(cr, f); op(crT, f); }
        [shL, shR, regL, regR].forEach(el => { show(el, k === 6); op(el, S.e(1.2)); });
        const [hd, es, lows] = CARD[k];
        setText(head, hd);
        cards.forEach((c, i) => { setText(c.et, 'E = ' + es[i]); setAttr(c.bx, 'class', lows.indexOf(i) >= 0 ? 'f-green-soft s-green' : 'f-surface s-line'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-I2-m": {"steps": [[2, 2], [11, 26], [68, 105], [144, 160], [199, 210]], "acts": [{"turn": "I2m-h", "at": 0, "to": 2, "goal": 1.5}, {"turn": "I2m-h", "at": 3, "to": 34, "goal": 3.0}, {"turn": "I2m-h", "at": 61, "to": 112, "goal": -1.0}, {"press": "I2m-flip", "at": 145}, {"turn": "I2m-h", "at": 191, "to": 218, "goal": 0.0}], "careful": 1},
    "fig-I2-s1": {"steps": [[107, 107], [108, 141], [184, 285]]},
    "fig-I2-s8": {"steps": [[87, 87], [88, 113], [184, 209], [280, 305], [377, 398]]},
    "fig-I2-s10": {"steps": [[2, 2], [2, 80], [80, 180]], "acts": [{"turn": "I2s10-J", "at": 0, "to": 2, "goal": -1.0}, {"turn": "I2s10-J", "at": 3, "to": 50, "goal": -2.0}, {"turn": "I2s10-J", "at": 81, "to": 140, "goal": -0.5}]},
    "fig-I2-e1": {"steps": [[83, 83], [84, 103], [176, 205], [272, 293], [365, 394]]},
    "fig-I2-e2": {"steps": [[83, 83], [84, 105], [172, 193], [264, 293], [361, 382]]},
    "fig-I2-e3": {"steps": [[91, 91], [92, 117], [188, 213], [296, 321], [405, 450], [509, 534], [617, 642]]}
  });
})();
