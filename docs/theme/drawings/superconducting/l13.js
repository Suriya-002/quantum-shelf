// The drawings of lesson 13, "Why qubits forget". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, NS, arrowEl, axes, bracket, circ, clamp, hatch, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pos, rectEl, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a readout setter that allows <sup> markup (the readouts show powers of e)
  const L13h = (el, s) => { if (el && el._h !== s) { el.innerHTML = s; el._h = s; } };
  // SVG text with a raised part: set(base, sup, after)
  const L13supT = (g, x, y, cls, anchor) => {
    const t = txt(g, x, y, '', cls, anchor);
    const b = mk('tspan', {}, t), s = mk('tspan', { dy: -6, 'font-size': '74%' }, t), a = mk('tspan', { dy: 6 }, t);
    return { t, set(base, sup, after) { b.textContent = base; s.textContent = sup || ''; a.textContent = after || ''; return this; } };
  };
  // a vertical bracket at x from y1 to y2 with its label to the right (or left when left = true)
  const L13vbr = (g, cls, tcls) => {
    const gr = mk('g', {}, g);
    const p = mk('path', { class: cls, fill: 'none', 'stroke-width': 1.6 }, gr);
    const t = txt(gr, 0, 0, '', tcls, 'start');
    return { g: gr, set(x, y1, y2, s, left) { const d = left ? 6 : -6; p.setAttribute('d', `M${(x + d).toFixed(1)} ${y1.toFixed(1)} H${x.toFixed(1)} V${y2.toFixed(1)} H${(x + d).toFixed(1)}`); t.setAttribute('x', (left ? x - 8 : x + 8).toFixed(1)); t.setAttribute('y', ((y1 + y2) / 2).toFixed(1)); setAttr(t, 'text-anchor', left ? 'end' : 'start'); setText(t, s); return this; } };
  };
  // the inverse of the bell curve's area, for spreading arrows evenly
  const L13probit = p => {
    const q = p < 0.5 ? p : 1 - p, t = Math.sqrt(-2 * Math.log(q));
    const x = t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t * t * t);
    return p < 0.5 ? -x : x;
  };

  /* fig-L13-m: 100 copies decay at random, and the count follows e^(−t/T1) */
  addAnim('fig-L13-m', () => {
    const g = $('L13m-g'), sl = $('L13m-T'), out = $('L13m-To'), r1 = $('L13m-r1'), r2 = $('L13m-r2');
    const GX = 52, GY = 60, SP = 20;
    txt(g, GX + 4.5 * SP, 28, '100 copies of one qubit', 'lb-s');
    const dots = [], rings = [];
    for (let i = 0; i < 100; i++) {
      const x = GX + (i % 10) * SP, y = GY + Math.floor(i / 10) * SP;
      dots.push(circ(g, 'f-heat', x, y, 7));
      rings.push(circ(g, 's-heat', x, y, 7, { fill: 'none', 'stroke-width': 1.6, opacity: 0 }));
    }
    circ(g, 'f-heat', GX + 2, 262, 6); txt(g, GX + 14, 262, 'still 1', 'lb-xs', 'start');
    circ(g, 'f-dot', GX + 92, 262, 6); txt(g, GX + 104, 262, 'dropped to 0', 'lb-xs', 'start');
    const x0 = 330, x1 = 646, y0 = 228, y1 = 58, TM = 300;
    const X = t => x0 + (x1 - x0) * t / TM, Y = v => y0 - (y0 - y1) * v;
    axes(g, { x0, x1, y0, y1, X, Y, xt: [0, 100, 200, 300].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'time t in µs', yl: 'share of copies still 1' });
    const gv = lineEl(g, 's-gold', 1, { 'stroke-dasharray': '2 3' }), gh = lineEl(g, 's-gold', 1, { 'stroke-dasharray': '2 3' });
    const curve = pathEl(g, 's-gold', 2.2, { 'stroke-dasharray': '6 4' });
    const cnt = pathEl(g, 's-violet', 2.4);
    const cur = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '2 3' });
    const md = circ(g, 'f-gold', X(100), Y(Math.exp(-1)), 4.5);
    const mlab = txt(g, 0, 0, 'T₁ · 37% left', 'lb-xs tc-gold', 'start');
    const RATE = 30, HOLD = 2.5;
    let seed = 7, U = [], drops = [], order = [], t = reduceMotion ? 300 : 0, hold = 0;
    const ages = new Array(100).fill(9);
    const T1v = () => Number(sl.value);
    const reseed = () => { const R = mul(seed++); U = []; for (let i = 0; i < 100; i++) U.push(Math.max(1e-9, R())); };
    const recompute = () => { const T1 = T1v(); drops = U.map(u => -T1 * Math.log(u)); order = drops.slice().sort((a, b) => a - b); };
    reseed(); recompute();
    sl.addEventListener('input', () => { recompute(); ages.fill(9); });
    $('L13m-new').addEventListener('click', () => { reseed(); recompute(); t = 0; hold = 0; ages.fill(9); });
    return {
      step(dt) {
        if (t >= TM) { hold += dt; if (hold > HOLD) { reseed(); recompute(); t = 0; hold = 0; ages.fill(9); } }
        else {
          const t0 = t; t = Math.min(TM, t + dt * RATE);
          for (let i = 0; i < 100; i++) if (drops[i] > t0 && drops[i] <= t) ages[i] = 0;
        }
        for (let i = 0; i < 100; i++) if (ages[i] < 9) ages[i] += dt;
      },
      draw() {
        const T1 = T1v();
        setText(out, T1 + ' µs');
        let n1 = 0;
        for (let i = 0; i < 100; i++) {
          const on = drops[i] > t; if (on) n1++;
          setAttr(dots[i], 'class', on ? 'f-heat' : 'f-dot');
          const a = ages[i];
          if (a < 0.5) { op(rings[i], 1 - a / 0.5); rings[i].setAttribute('r', (7 + 13 * a / 0.5).toFixed(1)); } else op(rings[i], 0);
        }
        const pts = []; for (let s = 0; s <= TM; s += 3) pts.push([X(s), Y(Math.exp(-s / T1))]);
        curve.setAttribute('d', pathOf(pts));
        const xm = X(T1), ym = Y(Math.exp(-1));
        line(gv, xm, y0, xm, ym); line(gh, x0, ym, xm, ym); pos(md, xm, ym);
        const rt = xm > 540;
        mlab.setAttribute('x', (rt ? xm - 8 : xm + 8).toFixed(1)); setAttr(mlab, 'text-anchor', rt ? 'end' : 'start'); mlab.setAttribute('y', (ym - 14).toFixed(1));
        let d = 'M' + X(0).toFixed(1) + ' ' + Y(1).toFixed(1), left = 100;
        for (const td of order) { if (td > t) break; d += ' H' + X(td).toFixed(1); left--; d += ' V' + Y(left / 100).toFixed(1); }
        d += ' H' + X(t).toFixed(1);
        cnt.setAttribute('d', d);
        line(cur, X(t), y1, X(t), y0); show(cur, t > 0);
        if (t <= 0) {
          setText(r1, 'All 100 copies start in 1.');
          L13h(r2, 'With T₁ = ' + T1 + ' µs, the rule e<sup>−t/T₁</sup> says about 37 of them are left at t = ' + T1 + ' µs.');
        } else {
          setText(r1, 't = ' + Math.round(t) + ' µs · ' + n1 + ' of 100 copies are still 1.');
          L13h(r2, 'The rule e<sup>−t/T₁</sup> with T₁ = ' + T1 + ' µs predicts ' + (100 * Math.exp(-t / T1)).toFixed(1) + ' of 100. Each run lands a little above or below it.');
        }
      }
    };
  });

  /* fig-L13-s4: the staircase of multiplications closes in on the curve */
  addAnim('fig-L13-s4', () => {
    const g = $('L13s4-g'), r1 = $('L13s4-r1'), r2 = $('L13s4-r2');
    const S = stager('L13s4', 5, [4.6, 4.6, 4.6, 4.8, 5.8]);
    const x0 = 86, x1 = 500, y0 = 222, y1 = 58;
    const X = t => x0 + (x1 - x0) * t / 100, Y = v => y0 - (y0 - y1) * v;
    axes(g, { x0, x1, y0, y1, X, Y, xt: [0, 25, 50, 75, 100].map(v => [v, String(v)]), yt: [[0, '0'], [0.25, '0.25'], [0.5, '0.5'], [0.75, '0.75'], [1, '1']], xl: 'time in µs, with T₁ = 100 µs', yl: 'chance still 1' });
    const cpts = []; for (let s = 0; s <= 100; s++) cpts.push([X(s), Y(Math.exp(-s / 100))]);
    const curve = pathEl(g, 's-gold', 2.4, { d: pathOf(cpts), 'stroke-dasharray': '6 4' });
    const stair = pathEl(g, 's-violet', 2.6);
    const endDot = circ(g, 'f-violet', X(100), Y(0.25), 5);
    const endLab = txt(g, X(100) + 12, Y(0.25), '', 'lb-m tc-violet', 'start');
    const chain = L13supT(g, 293, 26, 'lb-m tc-ink', 'middle');
    const PX = 612;
    txt(g, PX, 74, 'slices', 'lb-xs'); const pN = txt(g, PX, 96, '', 'lb-xl');
    txt(g, PX, 132, 'each keeps', 'lb-xs'); const pK = txt(g, PX, 154, '', 'lb-xl');
    txt(g, PX, 190, 'left at 100 µs', 'lb-xs'); const pF = txt(g, PX, 212, '', 'lb-xl tc-violet');
    const NS = [2, 4, 10, 100, 100], KEEP = ['0.5', '0.75', '0.9', '0.99', '≈ 1'];
    const FIN = ['0.25', '0.316', '0.349', '0.366', '0.368'];
    const CH = [['1 × 0.5 × 0.5 = 0.25', '', ''], ['0.75 × 0.75 × 0.75 × 0.75 = 0.316', '', ''], ['0.9', '10', ' = 0.349'], ['0.99', '100', ' = 0.366'], ['e', '−1', ' = 0.368']];
    const R1 = ['2 slices of 50 µs · each keeps 1 − 50/100 = 0.5.', '4 slices of 25 µs · each keeps 1 − 25/100 = 0.75.', '10 slices of 10 µs · each keeps 1 − 10/100 = 0.9.', '100 slices of 1 µs · each keeps 1 − 1/100 = 0.99.', 'Thin slices close in on the smooth curve e<sup>−t/T₁</sup>.'];
    const R2 = ['0.5 × 0.5 = 0.25 is still in 1 at t = 100 µs. Slices this thick are too crude.', '0.75 × 0.75 × 0.75 × 0.75 = 0.316. The staircase has more, smaller steps.', '0.9<sup>10</sup> = 0.349. The steps are getting hard to tell apart.', '0.99<sup>100</sup> = 0.366. Now the staircase looks almost smooth.', 'At t = T₁ = 100 µs the curve gives e<sup>−1</sup> = 0.368, and the 100-slice staircase gave 0.366.'];
    const stairD = (n, frac) => {
      const w = 100 / n; let v = 1, d = 'M' + X(0).toFixed(1) + ' ' + Y(1).toFixed(1);
      const m = Math.max(1, Math.min(n, Math.ceil(n * frac)));
      for (let j = 1; j <= m; j++) { d += ' H' + X(j * w).toFixed(1); v *= (1 - 1 / n); d += ' V' + Y(v).toFixed(1); }
      return { d, v, xe: X(m * w), done: m === n };
    };
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, n = NS[k];
        const st = stairD(n, k === 4 ? 1 : S.e(2.6));
        stair.setAttribute('d', st.d);
        op(stair, k === 4 ? 0.45 : 1);
        op(curve, k === 4 ? 1 : 0.45); setAttr(curve, 'stroke-width', k === 4 ? 3.2 : 2.4);
        pos(endDot, st.xe, Y(k === 4 ? Math.exp(-1) : st.v));
        setAttr(endDot, 'class', k === 4 ? 'f-gold' : 'f-violet');
        endLab.setAttribute('y', Y(k === 4 ? Math.exp(-1) : st.v).toFixed(1));
        setText(endLab, st.done ? FIN[k] : ''); setAttr(endLab, 'class', 'lb-m ' + (k === 4 ? 'tc-gold' : 'tc-violet'));
        op(endDot, st.done ? 1 : 0);
        chain.set(CH[k][0], CH[k][1], CH[k][2]); op(chain.t, st.done ? 1 : 0.35);
        setText(pN, k === 4 ? 'many' : String(n)); setText(pK, KEEP[k]); setText(pF, FIN[k]);
        setAttr(pF, 'class', 'lb-xl ' + (k === 4 ? 'tc-gold' : 'tc-violet'));
        L13h(r1, R1[k]); L13h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-s7: the short-time rule, a straight line that hugs the curve near t = 0 */
  addAnim('fig-L13-s7', () => {
    const g = $('L13s7-g'), r1 = $('L13s7-r1'), r2 = $('L13s7-r2');
    const S = stager('L13s7', 4, [4.4, 4.8, 5.8, 6]);
    const x0 = 76, x1 = 356, y0 = 222, y1 = 58;
    const X = t => x0 + (x1 - x0) * t / 200, Y = v => y0 - (y0 - y1) * v;
    axes(g, { x0, x1, y0, y1, X, Y, xt: [0, 100, 200].map(v => [v, String(v)]), yt: [[0, '0'], [0.368, '0.368'], [1, '1']], xl: 'time in µs', yl: 'chance still 1' });
    const cp = []; for (let s = 0; s <= 200; s += 2) cp.push([X(s), Y(Math.exp(-s / 100))]);
    const curve = pathEl(g, 's-gold', 2.6, { d: pathOf(cp) });
    const lin = pathEl(g, 's-ice', 2.4, { d: `M${X(0)} ${Y(1)} L${X(100)} ${Y(0)}`, 'stroke-dasharray': '7 4' });
    const cLab = L13supT(g, X(150) + 4, Y(Math.exp(-1.5)) - 18, 'lb-m tc-gold', 'start').set('e', '−t/T₁', '');
    const lLab = txt(g, 140, 204, '1 − t/T₁', 'lb-m tc-ice');
    const zoomBox = rectEl(g, 's-ink2', X(0), Y(1), X(10) - X(0), Y(0.9) - Y(1), { fill: 'none', 'stroke-width': 1.4 });
    const ix0 = 446, ix1 = 640, iy0 = 222, iy1 = 70;
    const IX = t => ix0 + (ix1 - ix0) * t / 10, IY = v => iy0 - (iy0 - iy1) * (v - 0.9) / 0.1;
    const inset = mk('g', {}, g);
    rectEl(inset, 'f-surface s-ink3', ix0 - 54, iy1 - 30, ix1 - ix0 + 70, iy0 - iy1 + 72, { rx: 10, 'stroke-width': 1 });
    axes(inset, { x0: ix0, x1: ix1, y0: iy0, y1: iy1, X: IX, Y: IY, xt: [0, 5, 10].map(v => [v, String(v)]), yt: [[0.9, '0.90'], [0.95, '0.95'], [1, '1.00']], xl: 'zoom on the first 10 µs', xly: iy0 + 28 });
    const ip = []; for (let s = 0; s <= 10; s += 0.25) ip.push([IX(s), IY(Math.exp(-s / 100))]);
    pathEl(inset, 's-gold', 2.6, { d: pathOf(ip) });
    pathEl(inset, 's-ice', 2.4, { d: `M${IX(0)} ${IY(1)} L${IX(10)} ${IY(0.9)}`, 'stroke-dasharray': '7 4' });
    const idot1 = circ(inset, 'f-gold', IX(10), IY(Math.exp(-0.1)), 4), idot2 = circ(inset, 'f-ice', IX(10), IY(0.9), 4);
    const link1 = lineEl(g, 's-ink3', 1, { x1: X(10), y1: Y(1), x2: ix0 - 54, y2: iy1 - 30, 'stroke-dasharray': '3 3' });
    const link2 = lineEl(g, 's-ink3', 1, { x1: X(10), y1: Y(0.9), x2: ix0 - 54, y2: iy1 + 40, 'stroke-dasharray': '3 3' });
    const dC = circ(g, 'f-gold', X(100), Y(Math.exp(-1)), 5), dL = circ(g, 'f-ice', X(100), Y(0), 5);
    const br = L13vbr(g, 's-heat', 'lb-xs tc-heat').set(X(100) + 14, Y(Math.exp(-1)), Y(0), 'gap 0.368');
    br.g.lastChild.setAttribute('y', (Y(0) - 12).toFixed(1));
    const R1 = ['The decay curve e<sup>−t/T₁</sup>, here with T₁ = 100 µs.', 'The straight line 1 − t/T₁ starts at the same point, heading the same way.', 'Zoom in on the first 10 µs. The two are almost the same.', 'For long times the short-time rule fails.'];
    const R2 = ['This is rule (4), drawn out to 200 µs, two T₁.', 'It is the shortcut e<sup>−t/T₁</sup> ≈ 1 − t/T₁ from doc 1, Toolkit A5.', 'At t = 1 µs the curve gives 0.99005 and the line 0.99. At t = 10 µs they are 0.905 and 0.900.', 'At t = T₁ the line says 0 is left, while the curve says 0.368. Use the short-time rule only when t is much shorter than T₁.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(lin, k >= 1); show(lLab, k >= 1); op(lin, k === 1 ? e : 1); op(lLab, k === 1 ? e : 1);
        [inset, zoomBox, link1, link2].forEach(el => { show(el, k >= 2); op(el, k === 2 ? e : 1); });
        [idot1, idot2].forEach(el => op(el, k >= 2 ? 1 : 0));
        [dC, dL, br.g].forEach(el => { show(el, k === 3); op(el, e); });
        op(cLab.t, 1);
        L13h(r1, R1[k]); L13h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-s11: arrows fan out, the average shrinks, and the echo brings them back */
  addAnim('fig-L13-s11', () => {
    const g = $('L13s11-g'), r1 = $('L13s11-r1'), r2 = $('L13s11-r2');
    const S = stager('L13s11', 6, [3.8, 4.6, 3.8, 3.8, 4.6, 4.8]);
    const CX = 170, CY = 146, R = 90;
    circ(g, 's-ink3', CX, CY, R, { fill: 'none', 'stroke-width': 1.2 });
    lineEl(g, 's-line', 1, { x1: CX - R - 6, y1: CY, x2: CX + R + 6, y2: CY, 'stroke-dasharray': '3 4' });
    txt(g, CX, 30, 'the equator, seen from above', 'lb-xs');
    txt(g, CX + R + 12, CY, 'start', 'lb-xs', 'start');
    const N = 12, W = [];
    for (let i = 0; i < N; i++) W.push(L13probit((i + 0.5) / N));
    const A = 1.6;
    const arrs = W.map(() => arrowEl(g, 'ice', 1.6, 7));
    arrs.forEach(a => op(a.g, 0.7));
    const avg = arrowEl(g, 'gold', 4, 12);
    const flipT = txt(g, CX, CY + R + 22, '', 'lb-s tc-heat');
    const x0 = 390, x1 = 646, y0 = 222, y1 = 64;
    const X = t => x0 + (x1 - x0) * t / 2, Y = v => y0 - (y0 - y1) * v;
    axes(g, { x0, x1, y0, y1, X, Y, xt: [[0, '0'], [1, 'τ'], [2, '2τ']], yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'time', yl: 'length of the average arrow' });
    const pulseL = lineEl(g, 's-heat', 1.4, { x1: X(1), y1: y1 + 8, x2: X(1), y2: y0, 'stroke-dasharray': '4 3' });
    const pulseT = txt(g, X(1) + 6, y1 + 16, 'π pulse', 'lb-xs tc-heat', 'start');
    const echoT = txt(g, X(2) - 4, y1 - 12, 'echo', 'lb-xs tc-gold', 'end');
    const trace = pathEl(g, 's-gold', 2.6);
    const tdot = circ(g, 'f-gold', X(0), Y(1), 4.5);
    const ph = (i, t) => (t <= 1 ? A * W[i] * t : A * W[i] * (t - 2));
    const avgLen = t => { let a = 0, b = 0; for (let i = 0; i < N; i++) { a += Math.cos(ph(i, t)); b += Math.sin(ph(i, t)); } return Math.hypot(a, b) / N; };
    const R1 = ['A π/2 pulse lays every copy’s arrow on the equator, all pointing the same way.', 'Each copy has its own small frequency error, so the arrows fan out.', 'At time τ the arrows are spread wide and their average is short.', 'Now a π pulse flips every arrow over.', 'Each arrow keeps its own speed, so the ones that were ahead now catch up from behind.', 'At 2τ all the arrows meet again. This is the spin echo.'];
    const R2 = ['Their average, the thick gold arrow, is full length.', 'The fast ones run ahead and the slow ones fall behind. The average arrow gets shorter.', 'Without help, the information about where they pointed fades away. This is dephasing.', 'An arrow that was ahead by some angle is now behind by the same angle, and the same for all of them.', 'The gap each one has to make up is exactly the gap it opened, because its speed hasn’t changed.', 'The echo undoes slips from steady frequency errors. It can’t undo fast wobbles or a lost packet of energy.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, p = clamp(S.t / 3.4, 0, 1);
        const t = [0, 0.6 * p, 0.6 + 0.4 * p, 1, 1 + 0.6 * p, 1.6 + 0.4 * p][k];
        const f = k === 3 ? S.e(2.2) : 0;
        let ax = 0, ay = 0;
        arrs.forEach((a, i) => {
          const phi = ph(i, k === 3 ? 1 : t);
          const ux = Math.cos(phi), uy = Math.sin(phi) * (k === 3 ? Math.cos(Math.PI * f) : 1);
          ax += ux; ay += uy;
          a.set(CX, CY, CX + (R - 4) * ux, CY - (R - 4) * uy);
        });
        ax /= N; ay /= N;
        const L = Math.hypot(ax, ay);
        if (L > 0.06) { show(avg.g, true); avg.set(CX, CY, CX + (R - 4) * ax, CY - (R - 4) * ay); } else show(avg.g, false);
        setText(flipT, k === 3 ? 'π pulse · flip every arrow' : '');
        const pts = []; const te = k === 3 ? 1 : t;
        for (let s = 0; s <= te + 1e-9; s += 0.02) pts.push([X(s), Y(avgLen(s))]);
        pts.push([X(te), Y(avgLen(te))]);
        trace.setAttribute('d', pathOf(pts)); pos(tdot, X(te), Y(avgLen(te)));
        show(pulseL, k >= 3); show(pulseT, k >= 3); show(echoT, k === 5); op(echoT, S.e(1.2));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-s13: the five thieves */
  addAnim('fig-L13-s13', () => {
    const g = $('L13s13-g'), r1 = $('L13s13-r1'), r2 = $('L13s13-r2'), svg = g.ownerSVGElement;
    const S = stager('L13s13', 6, [4.4, 5.6, 5.6, 5.8, 5.6, 5.8]);
    rectEl(g, 'f-panel s-line', 16, 40, 648, 160, { rx: 12, 'stroke-width': 1.2 });
    txt(g, 30, 56, 'chip', 'lb-xs', 'start');
    const hf = hatch(svg);
    mk('rect', { x: 66, y: 86, width: 96, height: 70, fill: hf, class: 's-ink3', 'stroke-width': 1 }, g);
    mk('rect', { x: 196, y: 86, width: 96, height: 70, fill: hf, class: 's-ink3', 'stroke-width': 1 }, g);
    lineEl(g, 's-ink2', 3, { x1: 162, y1: 121, x2: 196, y2: 121 });
    rectEl(g, 'f-ink2', 175, 116, 8, 10, { rx: 1 });
    txt(g, 179, 174, 'qubit, pad · junction · pad', 'lb-xs');
    // readout resonator: a meander
    let md = 'M306 121'; const MX = [320, 340, 360, 380, 400, 420, 440];
    MX.forEach((x, i) => { md += ` H${x} V${i % 2 ? 96 : 146}`; }); md += ' H458';
    const res = pathEl(g, 's-ice', 2.6, { d: md });
    txt(g, 382, 174, 'readout resonator', 'lb-xs');
    const lineP = pathEl(g, 's-ice', 2.6, { d: 'M470 121 H664' });
    txt(g, 566, 106, 'readout line, to amplifiers', 'lb-xs');
    // the packet
    const pk = circ(g, 'f-heat', 179, 74, 7);
    const pkLab = txt(g, 196, 66, 'one packet hf', 'lb-xs tc-heat', 'start');
    const lay = [0, 1, 2, 3, 4, 5].map(() => mk('g', {}, g));
    // 1 · a defect in the oxide, with a zoom below
    const L1 = lay[1];
    const mag = circ(L1, 's-violet', 92, 86, 13, { fill: 'none', 'stroke-width': 2 });
    lineEl(L1, 's-violet', 1.2, { x1: 86, y1: 98, x2: 70, y2: 212, 'stroke-dasharray': '3 3' });
    rectEl(L1, 'f-surface s-violet', 40, 212, 324, 66, { rx: 10, 'stroke-width': 1.2 });
    rectEl(L1, 'f-violet-soft', 52, 238, 170, 26, { rx: 4 });
    txt(L1, 137, 226, 'oxide layer on the metal', 'lb-xs');
    circ(L1, 's-violet', 116, 251, 7, { fill: 'none', 'stroke-dasharray': '2 2' }); circ(L1, 's-violet', 156, 251, 7, { fill: 'none', 'stroke-dasharray': '2 2' });
    const atom = circ(L1, 'f-violet', 116, 251, 5.5);
    lineEl(L1, 's-violet', 2.4, { x1: 250, y1: 262, x2: 290, y2: 262 }); lineEl(L1, 's-violet', 2.4, { x1: 250, y1: 236, x2: 290, y2: 236 });
    txt(L1, 300, 249, 'two rungs', 'lb-xs tc-violet', 'start');
    const trung = circ(L1, 'f-heat', 270, 262, 4.5);
    // 2 · broken pairs
    const L2 = lay[2];
    const pairs = [[86, 104], [126, 140], [146, 100], [226, 106], [266, 140], [238, 146]].map(([x, y]) => { const pg = mk('g', {}, L2); circ(pg, 'f-ice edged', x - 4, y, 3.4); circ(pg, 'f-ice edged', x + 4, y, 3.4); lineEl(pg, 's-ice', 1.2, { x1: x - 4, y1: y, x2: x + 4, y2: y }); return pg; });
    const qa = circ(L2, 'f-heat', 106, 128, 4), qb = circ(L2, 'f-heat', 114, 128, 4);
    const bLab = txt(L2, 110, 232, 'broken pair, two loose electrons', 'lb-xs tc-heat');
    const bLine = lineEl(L2, 's-heat', 1, { x1: 110, y1: 224, x2: 110, y2: 136, 'stroke-dasharray': '3 3' });
    const jLab = txt(L2, 179, 256, 'one crosses the junction', 'lb-xs tc-heat');
    // 3 · Purcell leak and filter
    const L3 = lay[3];
    const filt = mk('g', {}, L3);
    rectEl(filt, 'f-surface s-green', 530, 108, 40, 26, { rx: 5, 'stroke-width': 2 });
    txt(filt, 550, 150, 'filter', 'lb-xs tc-green');
    txt(L3, 340, 232, 'the packet leaks out through the line', 'lb-xs tc-heat');
    const fLab = txt(L3, 340, 256, 'a Purcell filter blocks the qubit’s frequency', 'lb-xs tc-green');
    // 4 · a cosmic ray
    const L4 = lay[4];
    const ray = arrowEl(L4, 'heat', 2.4, 10);
    const ripples = [0, 1, 2].map(() => circ(L4, 's-heat', 380, 150, 10, { fill: 'none', 'stroke-width': 1.6 }));
    const R4 = mul(13), hits = [];
    for (let i = 0; i < 18; i++) { const x = 40 + R4() * 600, y = 60 + R4() * 130; hits.push({ x, y, el: circ(L4, 'f-heat', x, y, 3.2) }); }
    txt(L4, 572, 18, 'cosmic ray', 'lb-xs tc-heat', 'start');
    txt(L4, 340, 232, 'pairs break all over the chip at once', 'lb-xs tc-heat');
    // 5 · heat comes down the line
    const L5 = lay[5];
    const wig = pathEl(L5, 's-heat', 2);
    lineEl(L5, 's-ink2', 2.4, { x1: 90, y1: 266, x2: 150, y2: 266 }); lineEl(L5, 's-ink2', 2.4, { x1: 90, y1: 226, x2: 150, y2: 226 });
    txt(L5, 160, 266, '0', 'lb-m', 'start'); txt(L5, 160, 226, '1', 'lb-m', 'start');
    const kick = circ(L5, 'f-heat', 120, 266, 5);
    txt(L5, 340, 246, 'heat kicks 0 up to 1', 'lb-xs tc-heat');
    const pathPts = (pts, u) => { // a point a fraction u along a polyline
      let tot = 0; const seg = [];
      for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
      let d = clamp(u, 0, 1) * tot;
      for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const f = seg[i] ? d / seg[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } d -= seg[i]; }
      return pts[pts.length - 1];
    };
    const leak = [[179, 74], [300, 74], [306, 121]].concat(MX.map((x, i) => [x, i % 2 ? 96 : 146])).concat([[458, 121], [470, 121], [664, 121]]);
    const leakF = leak.slice(0, -1).concat([[528, 121]]);
    const R1 = ['A qubit in 1 holds one packet of energy, the orange dot.', 'Thief 1 · tiny defects in the surface oxide.', 'Thief 2 · broken Cooper pairs.', 'Thief 3 · leaking out through the readout line.', 'Thief 4 · stray radiation.', 'Thief 5 · heat.'];
    const R2 = ['The qubit is two pads with a junction between them. Its readout resonator and the readout line sit beside it.', 'An atom in the oxide can sit in two spots, so it acts as a tiny two-rung ladder. When its gap matches hf it swallows the packet.', 'Stray radiation breaks a pair into two loose electrons, called quasiparticles. One crosses the junction and carries the packet away.', 'A little of the packet escapes through the resonator into the line. A Purcell filter on the line lets the readout tone through and blocks the qubit’s frequency.', 'A cosmic ray or a speck of radioactivity hits the chip. The energy spreads and breaks pairs everywhere, so many qubits fail at once.', 'A heat photon sneaks down the line and kicks a 0 up to 1. Photons left in the resonator also shift the qubit’s frequency and make its phase slip.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, T = S.t;
        lay.forEach((l, i) => show(l, i === k));
        let px = 179, py = 74, pOn = 1;
        if (k === 1) {
          const u = clamp((T - 0.8) / 1.8, 0, 1); [px, py] = [lerp(179, 92, u), lerp(74, 86, u)];
          pOn = u < 1 ? 1 : 0; op(mag, 1);
          const hop = Math.floor(T * 1.6) % 2; atom.setAttribute('cx', hop ? 156 : 116);
          trung.setAttribute('cy', u >= 1 ? 236 : 262);
        } else if (k === 2) {
          const u = clamp((T - 0.6) / 1.4, 0, 1), v = clamp((T - 2.2) / 1.8, 0, 1);
          qa.setAttribute('cx', (106 - 10 * u).toFixed(1)); qb.setAttribute('cx', (114 + 10 * u + 74 * v).toFixed(1)); qb.setAttribute('cy', (128 - 7 * v).toFixed(1));
          op(qa, 1); op(qb, 1); op(bLab, u > 0.5 ? 1 : 0); op(bLine, u > 0.5 ? 1 : 0); op(jLab, v > 0.5 ? 1 : 0);
          pOn = v >= 1 ? clamp(1 - (T - 4) / 0.6, 0, 1) : 1;
        } else if (k === 3) {
          const first = T < 2.8;
          const u = first ? clamp((T - 0.3) / 2.3, 0, 1) : clamp((T - 3) / 2, 0, 1);
          [px, py] = pathPts(first ? leak : leakF, u);
          pOn = first ? (u < 1 ? 1 : 0) : 1;
          show(filt, !first); show(fLab, !first);
        } else if (k === 4) {
          const u = clamp(T / 1.2, 0, 1);
          ray.set(560, 8, lerp(560, 384, u), lerp(8, 146, u));
          const r = clamp((T - 1.2) / 3.4, 0, 1) * 320;
          ripples.forEach((c, i) => { const rr = Math.max(1, r - i * 34); c.setAttribute('r', rr.toFixed(1)); op(c, r > i * 34 ? 0.8 * (1 - rr / 330) : 0); });
          hits.forEach(h => op(h.el, Math.hypot(h.x - 384, h.y - 146) < r ? 1 : 0));
          pOn = r > 220 ? 0.25 : 1;
        } else if (k === 5) {
          const u = clamp((T - 0.3) / 2.6, 0, 1);
          const hx = lerp(664, 470, u), wd = [];
          for (let s = -18; s <= 18; s += 2) wd.push([hx + s, 121 - 6 * Math.sin(s * 0.6 + T * 9)]);
          wig.setAttribute('d', pathOf(wd)); op(wig, u < 1 ? 1 : 0);
          const v = clamp((T - 3) / 1.2, 0, 1);
          kick.setAttribute('cy', lerp(266, 226, sm(v)).toFixed(1));
          pOn = 0;
        }
        pos(pk, px, py); op(pk, pOn); op(pkLab, k === 0 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  // examples 1 and 3 share a decay chart
  const L13chart = (g, x0, x1, tmax, ticks, yt, yl) => {
    const y0 = 222, y1 = 58;
    const X = t => x0 + (x1 - x0) * t / tmax, Y = v => y0 - (y0 - y1) * v;
    axes(g, { x0, x1, y0, y1, X, Y, xt: ticks.map(v => [v, String(v)]), yt, xl: 'time in µs', yl });
    return { X, Y, y0, y1 };
  };

  /* fig-L13-e1: T1 = 100 µs, wait 50 µs */
  addAnim('fig-L13-e1', () => {
    const g = $('L13e1-g'), r1 = $('L13e1-r1'), r2 = $('L13e1-r2');
    const S = stager('L13e1', 6, [4, 4.4, 4.6, 4.6, 5.2, 5.2], 'L13-ex1-w');
    const C = L13chart(g, 70, 350, 200, [0, 50, 100, 150, 200], [[0, '0'], [0.5, '0.5'], [1, '1']], 'chance still 1'), X = C.X, Y = C.Y;
    const cp = []; for (let s = 0; s <= 200; s += 2) cp.push([X(s), Y(Math.exp(-s / 100))]);
    const curve = pathEl(g, 's-gold', 2.6, { d: pathOf(cp) });
    lineEl(g, 's-ink3', 1, { x1: X(100), y1: C.y1, x2: X(100), y2: C.y0, 'stroke-dasharray': '2 4' });
    txt(g, X(100) + 6, C.y1 + 8, 'T₁ = 100 µs', 'lb-xs', 'start');
    const br = bracket(g, 's-heat', 'lb-xs tc-heat').set(X(0), X(50), 206, 'x = 0.5');
    const hl = lineEl(g, 's-gold', 1.2, { x1: X(0), y1: Y(0.6065), x2: X(50), y2: Y(0.6065), 'stroke-dasharray': '3 3' });
    const vl = lineEl(g, 's-gold', 1.2, { x1: X(50), y1: Y(0.6065), x2: X(50), y2: C.y0, 'stroke-dasharray': '3 3' });
    const dot = circ(g, 'f-gold', X(50), Y(0.6065), 5.5);
    const dLab = txt(g, X(50) + 10, Y(0.6065) - 13, '0.607', 'lb-m tc-gold', 'start');
    let sd = 'M' + X(0).toFixed(1) + ' ' + Y(1).toFixed(1), v = 1;
    for (let j = 1; j <= 50; j++) { sd += ' H' + X(j).toFixed(1); v *= 0.99; sd += ' V' + Y(v).toFixed(1); }
    const stair = pathEl(g, 's-violet', 2.2, { d: sd });
    const sLab = txt(g, X(50) - 10, Y(v) + 13, '0.605', 'lb-m tc-violet', 'end');
    // a block of 1,000 runs
    const BX = 406, BY = 72, BS = 6;
    const blk = mk('g', {}, g), cells = [];
    for (let i = 0; i < 1000; i++) cells.push(circ(blk, i < 607 ? 'f-heat' : 'f-dot', BX + (i % 40) * BS, BY + Math.floor(i / 40) * BS, 2.3));
    const bT = txt(blk, BX + 117, 52, '1,000 runs', 'lb-xs');
    const bL = txt(blk, BX - 3, 238, '', 'lb-xs tc-heat', 'start'), bR = txt(blk, BX + 237, 238, '', 'lb-xs', 'end');
    const R1 = ['A qubit with T₁ = 100 µs, left alone for 50 µs.', 'x = t ÷ T₁ = 50 ÷ 100 = 0.5.', 'P₁ = e<sup>−0.5</sup> = 1 ÷ 1.6487 = 0.607.', '60.7% are still 1, and 39.3% have dropped.', 'The staircase check, 0.99<sup>50</sup> = 0.605 ✔', 'Out of 1,000 runs, about 607 still read 1.'];
    const R2 = ['What share is still 1? Follow the working below, one line at a time.', 'Half of T₁ has passed. The µs cancel, so x is a plain number.', 'The gold dot sits on the decay curve at t = 50 µs.', 'Each dot in the block is one run. 607 of the 1,000 are orange.', 'The violet staircase makes 50 slices of 1 µs, each keeping 0.99. It ends just below the curve.', '1,000 × 0.607 = 607. Half are gone only after 0.693 T₁, so half a T₁ costs just 39%.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(curve, k === 0 ? 0.55 : 1);
        show(br.g, k >= 1); op(br.g, k === 1 ? e : 1);
        [hl, vl, dot, dLab].forEach(el => { show(el, k >= 2); op(el, k === 2 ? e : 1); });
        show(blk, k >= 3); op(blk, k === 3 ? e : 1);
        setText(bL, k === 5 ? '607 still 1' : '60.7% still 1'); setText(bR, k === 5 ? '393 dropped' : '39.3% dropped');
        show(stair, k >= 4); show(sLab, k >= 4); op(stair, k === 4 ? e : 0.8); op(sLab, k === 4 ? e : 1);
        L13h(r1, R1[k]); L13h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-e2: one 30 ns gate against T1 = 100 µs */
  addAnim('fig-L13-e2', () => {
    const g = $('L13e2-g'), r1 = $('L13e2-r1'), r2 = $('L13e2-r2');
    const S = stager('L13e2', 6, [4, 4.4, 4.8, 4.6, 4.8, 5.4], 'L13-ex2-w');
    const BX0 = 60, BX1 = 620, BY = 52, BH = 22;
    rectEl(g, 'f-ice-soft s-ice', BX0, BY, BX1 - BX0, BH, { rx: 3, 'stroke-width': 1.2 });
    txt(g, BX0, BY + 36, '0', 'lb-m');
    const endT = txt(g, BX1, BY + 36, 'T₁ = 100 µs', 'lb-m', 'end');
    const gate = rectEl(g, 'f-heat', BX0, BY - 3, 2.5, BH + 6);
    const gLab = txt(g, BX0 + 8, BY - 14, 'one 30 ns gate', 'lb-xs tc-heat', 'start');
    const blocks = mk('g', {}, g), bw = (BX1 - BX0) * 3000 / 100000;
    for (let i = 0; i < 34; i++) { const w = i < 33 ? bw - 1.6 : bw / 3 - 0.6; rectEl(blocks, 'f-heat-soft s-heat', BX0 + i * bw + 0.8, BY + 2, w, BH - 4, { 'stroke-width': 0.8 }); }
    const bLab = txt(g, 340, BY - 14, '3,333 gates · each block is 100 gates', 'lb-xs tc-heat');
    // zoom on the first 60 ns
    const zoom = mk('g', {}, g);
    const zx0 = 116, zx1 = 316, zy0 = 214, zy1 = 132;
    const ZX = t => zx0 + (zx1 - zx0) * t / 60, ZY = v => zy0 - (zy0 - zy1) * (v - 0.9994) / 0.0006;
    lineEl(zoom, 's-ink3', 1, { x1: BX0, y1: BY + BH, x2: 40, y2: 116, 'stroke-dasharray': '3 3' });
    lineEl(zoom, 's-ink3', 1, { x1: BX0 + 3, y1: BY + BH, x2: 336, y2: 116, 'stroke-dasharray': '3 3' });
    rectEl(zoom, 'f-surface s-ink3', 40, 116, 296, 140, { rx: 10, 'stroke-width': 1 });
    axes(zoom, { x0: zx0, x1: zx1, y0: zy0, y1: zy1, X: ZX, Y: ZY, xt: [0, 30, 60].map(v => [v, String(v)]), yt: [[0.9994, '0.9994'], [0.9997, '0.9997'], [1, '1']], xl: 'first 60 ns', xly: zy0 + 30 });
    const zp = []; for (let s = 0; s <= 60; s += 2) zp.push([ZX(s), ZY(Math.exp(-s / 100000))]);
    pathEl(zoom, 's-gold', 2.6, { d: pathOf(zp) });
    pathEl(zoom, 's-ice', 2, { d: `M${ZX(0)} ${ZY(1)} L${ZX(60)} ${ZY(1 - 60 / 100000)}`, 'stroke-dasharray': '6 4' });
    const zDot = circ(zoom, 'f-heat', ZX(30), ZY(0.9997), 4.5);
    const zBr = L13vbr(zoom, 's-heat', 'lb-xs tc-heat').set(ZX(30) + 10, ZY(1), ZY(0.9997), 'drop 0.0003');
    // the working, line by line, on the right
    const WX = 368, WY = [128, 154, 180, 206, 232];
    const W = [txt(g, WX, WY[0], '100 µs = 100,000 ns', 'lb-m', 'start'), txt(g, WX, WY[1], 'x = 30 ÷ 100,000 = 0.0003', 'lb-m', 'start'), txt(g, WX, WY[2], 'chance ≈ x = 0.03%', 'lb-m tc-heat', 'start'), L13supT(g, WX, WY[3], 'lb-m', 'start').set('1 − e', '−0.0003', ' = 0.00029996').t, txt(g, WX, WY[4], 'N ≈ 100,000 ÷ 30 = 3,333', 'lb-m tc-gold', 'start')];
    const R1 = ['A 30 ns gate on a qubit with T₁ = 100 µs.', 'Same unit first, T₁ = 100 µs = 100,000 ns.', 'x = t ÷ T₁ = 30 ÷ 100,000 = 0.0003.', 'Short-time rule, chance of dropping ≈ 0.0003 = 0.03%.', 'Check, 1 − e<sup>−0.0003</sup> = 0.00029996 ✔', 'Gate count, N ≈ 100,000 ÷ 30 = 3,333 gates.'];
    const R2 = ['How much does one gate cost, and how many fit? Follow the working below.', 'A µs is 1,000 ns, so the bar is 100,000 ns long. The gate is the thin orange sliver at its start.', 'Zoom on the first 60 ns. The gate is three ten-thousandths of T₁.', 'At 30 ns the curve has dropped by 0.0003, three chances in 10,000.', 'The exact curve (gold) and the straight short-time line (blue dashes) can’t be told apart this close to t = 0.', 'Each orange block is 100 gates. 33 full blocks and a third fill the bar, about 3,000 gates.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        setText(endT, k >= 1 ? '100,000 ns' : 'T₁ = 100 µs');
        show(gLab, k < 5); show(gate, k < 5);
        show(blocks, k === 5); show(bLab, k === 5); op(blocks, e); op(bLab, e);
        show(zoom, k >= 2 && k <= 4); op(zoom, k === 2 ? e : 1);
        show(zDot, k >= 3 && k <= 4); show(zBr.g, k >= 3 && k <= 4);
        W.forEach((w, i) => { show(w, k >= i + 1); op(w, k === i + 1 ? e : 1); });
        L13h(r1, R1[k]); L13h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L13-e3: two leaks add, T1 = 100 µs and Tφ = 200 µs */
  addAnim('fig-L13-e3', () => {
    const g = $('L13e3-g'), r1 = $('L13e3-r1'), r2 = $('L13e3-r2');
    const S = stager('L13e3', 6, [4, 4.4, 4.4, 4.8, 5.2, 5.2], 'L13-ex3-w');
    const BY0 = 222, PXU = 160 / 0.012, BX = 156, BW = 54;
    txt(g, 190, 70, 'rates, per µs', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: BX - 10, y1: BY0, x2: BX + BW + 10, y2: BY0 });
    const hE = 0.005 * PXU, hW = 0.005 * PXU;
    const bE = rectEl(g, 'f-heat-soft s-heat', BX, BY0 - hE, BW, hE, { 'stroke-width': 1.6 });
    const bW = rectEl(g, 'f-violet-soft s-violet', BX, BY0 - hE - hW, BW, hW, { 'stroke-width': 1.6 });
    const tE = txt(g, BX + BW + 10, BY0 - hE / 2, '1/(2T₁) = 1/200', 'lb-m tc-heat', 'start');
    const tW = txt(g, BX + BW + 10, BY0 - hE - hW / 2, '1/Tφ = 1/200', 'lb-m tc-violet', 'start');
    const sum = L13vbr(g, 's-gold', 'lb-m tc-gold').set(BX - 12, BY0 - hE - hW, BY0, 'sum 1/100', true);
    const C = L13chart(g, 400, 646, 300, [0, 100, 200, 300], [[0, '0'], [0.368, '0.368'], [0.607, '0.607'], [1, '1']], 'average arrow length'), X = C.X, Y = C.Y;
    const mkC = (Tc, cls, w, dash) => { const p = []; for (let s = 0; s <= 300; s += 3) p.push([X(s), Y(Math.exp(-s / Tc))]); return pathEl(g, cls, w, { d: pathOf(p), 'stroke-dasharray': dash || 'none' }); };
    const cE = mkC(200, 's-heat', 2.6), cW = mkC(200, 's-violet', 2.2, '6 5'), cP = mkC(100, 's-gold', 3);
    const lg = mk('g', {}, g);
    lineEl(lg, 's-heat', 2.6, { x1: 520, y1: 70, x2: 540, y2: 70 }); txt(lg, 546, 70, 'one part alone', 'lb-xs', 'start');
    const lgP = mk('g', {}, g);
    lineEl(lgP, 's-gold', 3, { x1: 520, y1: 90, x2: 540, y2: 90 }); txt(lgP, 546, 90, 'both together', 'lb-xs', 'start');
    const mk100 = mk('g', {}, g);
    lineEl(mk100, 's-ink3', 1, { x1: X(100), y1: C.y1, x2: X(100), y2: C.y0, 'stroke-dasharray': '2 4' });
    circ(mk100, 'f-heat', X(100), Y(Math.exp(-0.5)), 4.5); circ(mk100, 'f-gold', X(100), Y(Math.exp(-1)), 5);
    txt(mk100, X(100) + 8, Y(Math.exp(-0.5)) - 12, '0.607', 'lb-m tc-heat', 'start');
    txt(mk100, X(100) - 8, Y(Math.exp(-1)) + 12, '0.368', 'lb-m tc-gold', 'end');
    const mk200 = mk('g', {}, g);
    circ(mk200, 'f-heat', X(200), Y(Math.exp(-1)), 5);
    txt(mk200, X(200) + 6, Y(Math.exp(-1)) - 14, 'no wobbles, 2T₁', 'lb-xs tc-heat', 'start');
    const R1 = ['A qubit with T₁ = 100 µs and Tφ = 200 µs.', 'Energy part, 1 ÷ (2T₁) = 1/200 per µs.', 'Wobble part, 1 ÷ Tφ = 1/200 per µs.', 'Add the rates, 1/T₂ = 1/200 + 1/200 = 1/100 per µs.', 'Turn it upside down, T₂ = 100 µs.', 'Check the limit, T₂ = 100 µs is below 2T₁ = 200 µs ✔'];
    const R2 = ['Find T₂. Follow the working below, one line at a time.', 'Energy loss alone shrinks the average arrow as e<sup>−t/200</sup>, the orange curve.', 'The wobbles alone shrink it as e<sup>−t/200</sup> too, so the violet dashes lie on the orange curve.', 'Two holes in a bucket. The rates stack up, and the gold curve e<sup>−t/100</sup> falls twice as fast.', 'At t = 100 µs each part leaves 0.607, and 0.607 × 0.607 = 0.368 = e<sup>−1</sup> ✔', 'With no wobbles at all, only the orange curve would act, and T₂ would reach 200 µs.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        [bE, tE, cE, lg].forEach(el => { show(el, k >= 1); op(el, k === 1 ? e : 1); });
        [bW, tW, cW].forEach(el => { show(el, k >= 2); op(el, k === 2 ? e : 1); });
        [sum.g, cP, lgP].forEach(el => { show(el, k >= 3); op(el, k === 3 ? e : 1); });
        show(mk100, k === 4); op(mk100, e);
        show(mk200, k === 5); op(mk200, e);
        setAttr(cE, 'stroke-width', k === 5 ? 3.6 : 2.6);
        L13h(r1, R1[k]); L13h(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L13-m": {"steps": [[0, 0], [0, 100], [100, 200], [250, 451, 2]], "acts": [{"turn": "L13m-T", "at": 0, "to": 1, "goal": 100.0}], "careful": 1},
    "fig-L13-s4": {"steps": [[91, 91], [92, 128], [184, 227], [276, 326], [372, 374]]},
    "fig-L13-s7": {"steps": [[87, 87], [88, 109], [184, 205], [300, 321]]},
    "fig-L13-s11": {"steps": [[75, 75], [76, 145], [168, 237], [244, 288], [321, 390], [413, 482]]},
    "fig-L13-s13": {"steps": [[87, 87], [88, 189], [200, 293], [312, 413], [429, 522], [541, 655]]},
    "fig-L13-e1": {"steps": [[79, 79], [80, 101], [168, 189], [260, 281], [353, 374], [456, 458]]},
    "fig-L13-e2": {"steps": [[79, 79], [80, 101], [168, 189], [264, 285], [357, 378], [453, 474]]},
    "fig-L13-e3": {"steps": [[79, 79], [80, 101], [168, 189], [256, 277], [353, 374], [457, 478]]}
  });
})();
