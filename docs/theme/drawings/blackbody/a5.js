// The drawings of toolkit lesson A5, "The number e". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, axes, circ, clamp, clear, fmt, lerp, line, lineEl, minus, mk, op, pathClip, pathEl, pathOf, pos, rectEl, setAttr, setText, share, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // true while the figure is playing; when paused or with reduced motion, transitions show their end state
  const A5live = () => { let last = -1e9; return { tick() { last = Drawings.clock; }, on() { return Drawings.clock - last < 150; } }; };
  const A5f = (v, d) => v.toFixed(d);

  /* fig-A5-m: compound interest, the staircase closing in on e */
  addAnim('fig-A5-m', () => {
    const g = $('A5m-g'), sl = $('A5m-n'), out = $('A5m-no'), r1 = $('A5m-r1'), r2 = $('A5m-r2');
    const NS_ = [1, 2, 3, 4, 6, 12, 52, 365, 1000, 10000];
    const X = t => 70 + t * 400, Y = m => 236 - (m - 1) * 90;
    axes(g, { x0: 70, x1: 480, y0: 236, y1: 50, X, Y: v => Y(v),
      xt: [[0, '0'], [0.25, '3'], [0.5, '6'], [0.75, '9'], [1, '12']],
      yt: [[1, '1'], [1.5, '1.5'], [2, '2'], [2.5, '2.5'], [3, '3']] });
    txt(g, 275, 268, 'months', 'lb-xs');
    txt(g, 70, 38, 'dollars', 'lb-xs', 'start');
    lineEl(g, 's-ink3', 1.2, { x1: 70, y1: Y(2), x2: 480, y2: Y(2), 'stroke-dasharray': '5 4' });
    txt(g, 488, Y(2), '2, paid once', 'lb-xs', 'start');
    lineEl(g, 's-gold', 1.6, { x1: 70, y1: Y(Math.E), x2: 480, y2: Y(Math.E), 'stroke-dasharray': '5 4' });
    txt(g, 488, Y(Math.E), 'e = 2.718…', 'lb-s tc-gold', 'start');
    const smooth = []; for (let i = 0; i <= 100; i++) { const t = i / 100; smooth.push([X(t), Y(Math.exp(t))]); }
    pathEl(g, 's-ink3', 1.4, { d: pathOf(smooth), 'stroke-dasharray': '3 4', opacity: 0.8 });
    const stair = pathEl(g, 's-heat', 2.6);
    const cur = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '2 3' });
    const dot = circ(g, 'f-heat', X(0), Y(1), 5);
    const now = txt(g, 84, 62, '', 'lb-m', 'start');
    let t = 0, hold = 0, demo = !reduceMotion, di = 0;
    const demoIdx = [0, 1, 3, 5, 7, 9];
    sl.addEventListener('input', () => { demo = false; t = 0; hold = 0; });
    const valAt = (n, tt) => n <= 400 ? Math.pow(1 + 1 / n, Math.floor(n * tt + 1e-9)) : Math.pow(1 + 1 / n, n * tt);
    const words = n => n === 1 ? 'once a year' : n === 2 ? 'twice a year' : fmt(n) + ' times a year';
    return {
      step(dt) {
        if (t < 1) { t = Math.min(1, t + dt / 5); }
        else { hold += dt; if (hold > 2) { hold = 0; t = 0; if (demo) { di = (di + 1) % demoIdx.length; sl.value = String(demoIdx[di]); } } }
      },
      draw() {
        const n = NS_[Number(sl.value)], end = Math.pow(1 + 1 / n, n);
        setText(out, words(n));
        let d = '';
        if (n <= 400) {
          d = `M${X(0)} ${Y(1)}`;
          let v = 1;
          for (let k = 1; k <= n; k++) {
            const tk = k / n;
            if (tk > t + 1e-9) { d += ` H${X(t).toFixed(1)}`; break; }
            d += ` H${X(tk).toFixed(1)}`;
            v *= 1 + 1 / n;
            d += ` V${Y(v).toFixed(1)}`;
            if (k === n && t >= 1) break;
          }
        } else {
          const pts = []; for (let i = 0; i <= 200; i++) { const tt = t * i / 200; pts.push([X(tt), Y(Math.pow(1 + 1 / n, n * tt))]); }
          d = pathOf(pts);
        }
        stair.setAttribute('d', d);
        const v = valAt(n, t);
        line(cur, X(t), 236, X(t), 76); pos(dot, X(t), Y(v));
        setText(now, 'money now ' + A5f(v, 4));
        const endS = n === 1 ? '2' : n === 2 ? '2.25' : A5f(end, 4);
        setText(r1, 'Paid ' + words(n) + ', 1 dollar grows to ' + endS + ' dollars.');
        setText(r2, n === 1 ? 'One payment multiplies the money by 1 + 1 = 2. Pay more often and interest starts earning interest.'
          : 'Each payment multiplies the money by 1 + 1/' + fmt(n) + '. The more often the bank pays, the closer the year’s end gets to e = 2.71828.');
      }
    };
  });

  /* fig-A5-s2: paying twice, interest on interest */
  addAnim('fig-A5-s2', () => {
    const g = $('A5s2-g'), r1 = $('A5s2-r1'), r2 = $('A5s2-r2');
    const S = stager('A5s2', 4, [3.6, 4.6, 5.4, 5.4]), live = A5live();
    const B = 214, K = 60, W = 80, XC = [150, 330, 510];
    const bar = (x, cls) => rectEl(g, cls, x - W / 2, B, W, 0, { 'stroke-width': 1.2 });
    const b1 = bar(XC[0], 'f-ice-soft s-ice');
    const b2a = bar(XC[1], 'f-ice-soft s-ice'), b2b = bar(XC[1], 'f-gold s-gold');
    const b3a = bar(XC[2], 'f-ice-soft s-ice'), b3b = bar(XC[2], 'f-gold s-gold'), b3c = bar(XC[2], 'f-heat s-heat');
    const setBar = (r, m0, m1) => { r.setAttribute('y', (B - m1 * K).toFixed(1)); r.setAttribute('height', Math.max(0, (m1 - m0) * K).toFixed(1)); };
    lineEl(g, 's-ink3', 1, { x1: 80, y1: B, x2: 600, y2: B });
    ['start', 'after 6 months', 'after 12 months'].forEach((s, i) => txt(g, XC[i], B + 16, s, 'lb-xs'));
    const v1 = txt(g, XC[0], 0, '1', 'lb-s'), v2 = txt(g, XC[1], 0, '1.5', 'lb-s'), v3 = txt(g, XC[2], 0, '2.25', 'lb-s');
    const m12 = txt(g, 240, 150, '× 1.5', 'lb-s tc-heat'), m23 = txt(g, 420, 120, '× 1.5', 'lb-s tc-heat');
    const l2 = txt(g, XC[1] + W / 2 + 8, B - 1.25 * K, '+0.5', 'lb-xs tc-gold', 'start');
    const l3b = txt(g, XC[2] + W / 2 + 8, B - 1.75 * K, '+0.5', 'lb-xs tc-gold', 'start');
    const l3c = txt(g, XC[2] + W / 2 + 8, B - 2.125 * K, '+0.25 on interest', 'lb-xs tc-heat', 'start');
    const once = lineEl(g, 's-ink', 1.4, { x1: XC[2] - W / 2 - 8, y1: B - 2 * K, x2: XC[2] + W / 2 + 4, y2: B - 2 * K, 'stroke-dasharray': '5 4' });
    const onceL = txt(g, XC[2] - W / 2 - 14, B - 2 * K, 'paid once, 2', 'lb-xs tc-ink', 'end');
    const R1 = ['Start with 1 dollar.', 'After 6 months the bank adds 50% of 1, so you have 1.5.', 'After 12 months it adds 50% of 1.5, which is 0.75, so you have 2.25.', 'Paid twice gives 2.25, paid once gives 2.'];
    const R2 = ['The bank pays 100% a year, but in two payments of 50%.', 'That’s 1 × (1 + ½) = 1.5.', 'The extra 0.25 is interest paid on the first interest. So 1 × (1 + ½) × (1 + ½) = 2.25.', 'Paying more often gives interest on interest, so the money ends higher.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, E = d => live.on() ? S.e(d) : 1;
        setBar(b1, 0, k === 0 ? E(0.8) : 1); v1.setAttribute('y', (B - (k === 0 ? E(0.8) : 1) * K - 12).toFixed(1));
        const g2 = k === 1 ? E(1.2) : (k > 1 ? 1 : 0);
        setBar(b2a, 0, k >= 1 ? 1 : 0); setBar(b2b, 1, 1 + 0.5 * g2);
        show(b2a, k >= 1); show(b2b, k >= 1); show(v2, k >= 1); show(m12, k >= 1); show(l2, k >= 1);
        v2.setAttribute('y', (B - (1 + 0.5 * g2) * K - 12).toFixed(1));
        const g3 = k === 2 ? E(1.6) : (k > 2 ? 1 : 0);
        const top3 = 1.5 + 0.75 * g3;
        setBar(b3a, 0, 1.5); setBar(b3b, 1.5, Math.min(2, top3)); setBar(b3c, 2, Math.max(2, top3));
        [b3a, b3b, b3c, v3, m23, l3b].forEach(e => show(e, k >= 2)); show(l3c, k >= 2 && top3 > 2.1);
        v3.setAttribute('y', (B - top3 * K - 12).toFixed(1));
        show(once, k === 3); show(onceL, k === 3);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A5-s8: handshakes, choosing 2 of n */
  addAnim('fig-A5-s8', () => {
    const g = $('A5s8-g'), sl = $('A5s8-n'), out = $('A5s8-no'), r1 = $('A5s8-r1'), r2 = $('A5s8-r2');
    const CX = 190, CY = 135, R = 96, L = 'ABCDEFGH';
    const lines = mk('g', {}, g), ppl = mk('g', {}, g);
    const tN = txt(g, 380, 70, '', 'lb-s', 'start');
    const t1 = txt(g, 380, 108, '', 'lb-mth', 'start');
    const t2 = txt(g, 380, 140, 'each handshake is counted twice', 'lb-xs', 'start');
    const t3 = txt(g, 380, 174, '', 'lb-mth tc-gold', 'start');
    const t4 = txt(g, 380, 222, '', 'lb-m', 'start');
    let n = 0, pairs = [], drawn = 0, hold = 0, demo = !reduceMotion, segs = [];
    sl.addEventListener('input', () => { demo = false; });
    const build = nn => {
      n = nn; clear(lines); clear(ppl); pairs = []; segs = []; drawn = 0; hold = 0;
      const P = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + TAU * i / n; P.push([CX + R * Math.cos(a), CY + R * Math.sin(a)]); }
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
      pairs.forEach(([i, j]) => segs.push({ el: lineEl(lines, 's-gold', 2, { 'stroke-linecap': 'round' }), a: P[i], b: P[j] }));
      P.forEach((p, i) => { circ(ppl, 'f-ice-soft s-ice', p[0], p[1], 14, { 'stroke-width': 1.5 }); txt(ppl, p[0], p[1], L[i], 'lb-s'); });
    };
    build(Number(sl.value));
    return {
      step(dt) {
        if (drawn < pairs.length) drawn = Math.min(pairs.length, drawn + dt * 3);
        else { hold += dt; if (hold > 2.2) { hold = 0; drawn = 0; if (demo) { const nn = n >= 7 ? 3 : n + 1; sl.value = String(nn); } } }
      },
      draw() {
        const nn = Number(sl.value);
        if (nn !== n) build(nn);
        const total = pairs.length;
        const shown = reduceMotion && drawn === 0 ? total : drawn;
        segs.forEach((s, i) => {
          const f = clamp(shown - i, 0, 1);
          if (f <= 0) { show(s.el, false); return; }
          show(s.el, true);
          line(s.el, s.a[0], s.a[1], s.a[0] + (s.b[0] - s.a[0]) * f, s.a[1] + (s.b[1] - s.a[1]) * f);
        });
        setText(out, n + ' people');
        setText(tN, n + ' people');
        setText(t1, n + ' × ' + (n - 1) + ' = ' + n * (n - 1) + ' counts');
        setText(t3, n * (n - 1) + ' ÷ 2 = ' + total + (total === 1 ? ' handshake' : ' handshakes'));
        setText(t4, 'lines drawn so far ' + Math.floor(shown + 1e-9));
        setText(r1, n + ' people make ' + total + (total === 1 ? ' handshake.' : ' handshakes.'));
        setText(r2, 'Each of the ' + n + ' shakes ' + (n - 1) + (n - 1 === 1 ? ' hand' : ' hands') + ', which counts ' + n + ' × ' + (n - 1) + ' = ' + n * (n - 1) + ', but every handshake gets counted twice. ' + n * (n - 1) + ' ÷ 2 = ' + total + '.');
      }
    };
  });

  /* fig-A5-s10: the series hugging e^x */
  addAnim('fig-A5-s10', () => {
    const g = $('A5s10-g'), sl = $('A5s10-n'), out = $('A5s10-no'), r1 = $('A5s10-r1'), r2 = $('A5s10-r2');
    const X = x => 70 + (x + 3) / 6 * 540, Y = y => 240 - (y + 2) / 10 * 200;
    lineEl(g, 's-ink3', 1, { x1: 70, y1: Y(0), x2: 610, y2: Y(0) });
    lineEl(g, 's-ink3', 1, { x1: X(0), y1: 40, x2: X(0), y2: 240 });
    [-3, -2, -1, 1, 2, 3].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: Y(0), x2: X(v), y2: Y(0) + 4 }); txt(g, X(v), Y(0) + 14, minus(String(v)), 'lb-m'); });
    [2, 4, 6, 8].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(0) - 4, y1: Y(v), x2: X(0), y2: Y(v) }); txt(g, X(0) - 8, Y(v), String(v), 'lb-m', 'end'); });
    txt(g, 612, Y(0) - 12, 'x', 'lb-mth', 'end');
    lineEl(g, 's-line', 1, { x1: X(1), y1: 40, x2: X(1), y2: 240, 'stroke-dasharray': '3 4' });
    const pts = []; for (let i = 0; i <= 240; i++) { const x = -3 + 6 * i / 240; pts.push([X(x), Y(Math.exp(x))]); }
    pathEl(g, 's-ice', 3, { d: pathClip(pts, 40, 240) });
    const poly = pathEl(g, 's-heat', 2.4, { 'stroke-dasharray': '7 4' });
    const dE = circ(g, 'f-ice', X(1), Y(Math.E), 5), dP = circ(g, 'f-heat', X(1), Y(1), 5);
    txt(g, 84, 50, 'blue curve = eˣ', 'lb-xs tc-ice', 'start');
    const leg = txt(g, 84, 68, '', 'lb-xs tc-heat', 'start');
    let tt = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    const P = (N, x) => { let s = 0, term = 1; for (let k = 0; k < N; k++) { s += term; term *= x / (k + 1); } return s; };
    const names = ['1', '1 + x', '1 + x + x²/2'];
    return {
      step(dt) { if (!demo) return; tt += dt; if (tt > 1.9) { tt = 0; sl.value = String(Number(sl.value) >= 8 ? 1 : Number(sl.value) + 1); } },
      draw() {
        const N = Number(sl.value);
        setText(out, N + (N === 1 ? ' term' : ' terms'));
        const q = []; for (let i = 0; i <= 240; i++) { const x = -3 + 6 * i / 240; q.push([X(x), Y(P(N, x))]); }
        poly.setAttribute('d', pathClip(q, 40, 240));
        const p1 = P(N, 1); pos(dP, X(1), Y(p1));
        setText(leg, 'orange = first ' + N + (N === 1 ? ' term' : ' terms'));
        if (N <= 3) setText(r1, N === 1 ? 'With 1 term, the sum is just 1, a flat line.' : N === 2 ? 'With 2 terms, 1 + x is the straight line that touches eˣ at x = 0.' : 'With 3 terms, 1 + x + x²/2 hugs eˣ near x = 0.');
        else setText(r1, 'With ' + N + ' terms, the sum hugs eˣ over a wider range.');
        setText(r2, 'At x = 1 ' + (N === 1 ? 'this term gives 1' : 'these terms give ' + (N <= 3 ? String(p1) : A5f(p1, 4))) + ', against e = ' + (N <= 3 ? '2.718' : '2.7183') + '.' + (N <= 3 ? '' : ' Each new term widens the fit.'));
      }
    };
  });

  /* fig-A5-s13: losing the same share at every step */
  addAnim('fig-A5-s13', () => {
    const g = $('A5s13-g'), sl = $('A5s13-n'), out = $('A5s13-no'), r1 = $('A5s13-r1'), r2 = $('A5s13-r2');
    const NS_ = [1, 2, 4, 10, 100, 1000];
    const X = t => 70 + t * 400, Y = v => 230 - v * 175;
    axes(g, { x0: 70, x1: 480, y0: 230, y1: 46, X, Y, yt: [[0, '0'], [0.5, '0.5'], [1, '1']] });
    [[0, 'start'], [0.5, 'halfway'], [1, 'end']].forEach(([v, s]) => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: 230, x2: X(v), y2: 234 }); txt(g, X(v), 244, s, 'lb-xs'); });
    txt(g, 70, 36, 'amount left', 'lb-xs', 'start');
    const e1 = Math.exp(-1);
    lineEl(g, 's-gold', 1.6, { x1: 70, y1: Y(e1), x2: 480, y2: Y(e1), 'stroke-dasharray': '5 4' });
    txt(g, 488, Y(e1), 'e⁻¹ = 0.368', 'lb-s tc-gold', 'start');
    const sm_ = []; for (let i = 0; i <= 100; i++) { const t = i / 100; sm_.push([X(t), Y(Math.exp(-t))]); }
    pathEl(g, 's-ink3', 1.4, { d: pathOf(sm_), 'stroke-dasharray': '3 4', opacity: 0.8 });
    const stair = pathEl(g, 's-ice', 2.6);
    const cur = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '2 3' });
    const dot = circ(g, 'f-ice', X(0), Y(1), 5);
    const now = txt(g, 470, 62, '', 'lb-m', 'end');
    let t = 0, hold = 0, demo = !reduceMotion, di = 3;
    sl.addEventListener('input', () => { demo = false; t = 0; hold = 0; });
    return {
      step(dt) {
        if (t < 1) t = Math.min(1, t + dt / 5);
        else { hold += dt; if (hold > 2) { hold = 0; t = 0; if (demo) { di = (di + 1) % NS_.length; sl.value = String(di); } } }
      },
      draw() {
        const n = NS_[Number(sl.value)], f = 1 - 1 / n;
        setText(out, fmt(n) + (n === 1 ? ' step' : ' steps'));
        let d = '';
        if (n <= 400) {
          d = `M${X(0)} ${Y(1)}`; let v = 1;
          for (let k = 1; k <= n; k++) { const tk = k / n; if (tk > t + 1e-9) { d += ` H${X(t).toFixed(1)}`; break; } d += ` H${X(tk).toFixed(1)}`; v *= f; d += ` V${Y(v).toFixed(1)}`; }
        } else { const pts = []; for (let i = 0; i <= 200; i++) { const tt = t * i / 200; pts.push([X(tt), Y(Math.pow(f, n * tt))]); } d = pathOf(pts); }
        stair.setAttribute('d', d);
        const v = n <= 400 ? Math.pow(f, Math.floor(n * t + 1e-9)) : Math.pow(f, n * t);
        line(cur, X(t), 230, X(t), 76); pos(dot, X(t), Y(v));
        setText(now, 'left now ' + A5f(v, 4));
        const endV = Math.pow(f, n);
        if (n === 1) { setText(r1, 'Lose all of it in 1 step, and nothing is left.'); setText(r2, 'One giant step is the crudest version. More and smaller steps close in on e⁻¹ = 0.3679.'); }
        else {
          setText(r1, 'Lose 1/' + fmt(n) + ' of what is left at each of ' + fmt(n) + ' steps, and ' + (n === 2 ? '0.25' : A5f(endV, 4)) + ' is left.');
          setText(r2, (n < 1000 ? 'That’s (1 − 1/' + n + ')' + supS(n) : 'That’s (1 − 1/' + fmt(n) + ') multiplied ' + fmt(n) + ' times') + '. With more and smaller steps it closes in on e⁻¹ = 0.3679.');
        }
      }
    };
  });

  /* fig-A5-e1: interest paid every month */
  addAnim('fig-A5-e1', () => {
    const g = $('A5e1-g'), r1 = $('A5e1-r1'), r2 = $('A5e1-r2');
    const S = stager('A5e1', 6, [4.2, 4.4, 5.2, 5.6, 5.0, 5.6], 'A5-ex1-w'), live = A5live();
    const B = 226, K = 60, XB = k => 80 + k * 38, W = 26, Y = m => B - m * K;
    lineEl(g, 's-ink3', 1, { x1: 60, y1: B, x2: 556, y2: B });
    const refs = mk('g', {}, g);
    lineEl(refs, 's-ink3', 1.2, { x1: 60, y1: Y(2), x2: 556, y2: Y(2), 'stroke-dasharray': '5 4' });
    txt(refs, 564, Y(2), '2, paid once', 'lb-xs', 'start');
    lineEl(refs, 's-gold', 1.6, { x1: 60, y1: Y(Math.E), x2: 556, y2: Y(Math.E), 'stroke-dasharray': '5 4' });
    txt(refs, 564, Y(Math.E), 'e = 2.718', 'lb-s tc-gold', 'start');
    const vals = []; for (let k = 0; k <= 12; k++) vals.push(Math.pow(13 / 12, k));
    const bars = vals.map((v, k) => { txt(g, XB(k), B + 14, String(k), 'lb-m'); return rectEl(g, 'f-heat-soft s-heat', XB(k) - W / 2, B, W, 0, { 'stroke-width': 1 }); });
    txt(g, 308, 258, 'month', 'lb-xs');
    const mult = txt(g, 100, 128, '× 1.0833 every month', 'lb-s tc-heat', 'start');
    const info = txt(g, 70, 30, '', 'lb-s', 'start');
    // which bars exist at the end of each stage, and which are highlighted
    const upto = [0, 0, 3, 9, 12, 12], from = [0, 0, 1, 4, 10, 13], lit = [[0], [0], [1, 2, 3], [6, 9], [12], [0, 12]];
    const R1 = ['1 dollar in a bank that pays 100% a year, paid every month.', 'Each month the money is multiplied by 1 + 1/12 = 1.0833.', 'After 1, 2 and 3 months you have 1.0833, 1.1736 and 1.2714.', 'After 6 months 1.6165, and after 9 months 2.0552.', 'After 12 months, 1.0833¹² = 2.6130.', 'Paid once gives 2, paid monthly 2.613, paid every instant e = 2.718.'];
    const R2 = ['Find what it grows to in one year. Follow the working below, one line at a time.', '100% ÷ 12 = 8.33% is added each month.', 'Each bar is the one before times 1.0833.', 'The bars grow faster and faster, because each month’s interest is paid on a bigger amount.', 'That’s (1 + 1/12)¹² dollars at the end of the year.', 'Monthly payments already get you most of the way from 2 to e.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, playing = live.on();
        const nNew = upto[k] - from[k] + 1, per = nNew > 0 ? Math.min(0.8, 3.2 / nNew) : 1;
        let last = 0;
        bars.forEach((b, i) => {
          let f = 0;
          if (i <= upto[k]) {
            if (i < from[k] || !playing) f = 1;
            else f = sm((S.t - (i - from[k]) * per) / per);
          }
          if (f > 0) last = i;
          b.setAttribute('y', Y(vals[i] * f).toFixed(1)); b.setAttribute('height', (vals[i] * f * K).toFixed(1));
          setAttr(b, 'class', lit[k].includes(i) && f > 0 ? 'f-heat s-heat' : 'f-heat-soft s-heat');
        });
        show(mult, k >= 1);
        op(refs, k === 5 ? 1 : 0.55);
        setText(info, 'month ' + last + ' · ' + A5f(vals[last], 4) + ' dollars');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A5-e2: adding up the series for e */
  addAnim('fig-A5-e2', () => {
    const g = $('A5e2-g'), r1 = $('A5e2-r1'), r2 = $('A5e2-r2');
    const S = stager('A5e2', 6, [4, 4.6, 5, 5, 5, 5.6], 'A5-ex2-w'), live = A5live();
    const terms = [1, 1, 1 / 2, 1 / 6, 1 / 24, 1 / 120, 1 / 720], fr = ['1', '1', '1/2', '1/6', '1/24', '1/120', '1/720'], dec = ['1', '1', '0.5', '0.167', '0.042', '0.008', '0.001'];
    const B = 206, K = 110, XB = k => 62 + k * 44, W = 30;
    txt(g, 194, 36, 'e = 1 + 1 + 1/2 + 1/6 + 1/24 + …', 'lb-mth');
    lineEl(g, 's-ink3', 1, { x1: 40, y1: B, x2: 350, y2: B });
    const tb = terms.map((v, k) => ({
      r: rectEl(g, 'f-ice s-ice', XB(k) - W / 2, B, W, 0, { 'stroke-width': 1 }),
      f: txt(g, XB(k), B + 14, fr[k], 'lb-m'),
      d: txt(g, XB(k), B - Math.max(2, v * K) - 10, dec[k], 'lb-xs')
    }));
    // number line 2.5 .. 2.75
    const NX = v => 390 + (v - 2.5) / 0.25 * 240, NY = 150;
    lineEl(g, 's-ink3', 1.2, { x1: NX(2.5), y1: NY, x2: NX(2.75), y2: NY });
    [2.5, 2.6, 2.7].forEach(v => { lineEl(g, 's-ink3', 1, { x1: NX(v), y1: NY, x2: NX(v), y2: NY + 5 }); txt(g, NX(v), NY + 16, v.toFixed(1), 'lb-m'); });
    lineEl(g, 's-gold', 2.4, { x1: NX(Math.E), y1: NY - 12, x2: NX(Math.E), y2: NY + 12 });
    const eLab = txt(g, NX(Math.E), NY + 34, 'e = 2.71828', 'lb-s tc-gold');
    txt(g, 510, 212, 'running total, zoomed in to 2.5 to 2.75', 'lb-xs');
    const sums = [2.5, 2 + 2 / 3, 2.708333, 2.716667, 2.718056];
    const dots = sums.map(v => circ(g, 'f-heat', NX(v), NY, 5));
    const big = txt(g, 510, 100, '', 'lb-s');
    const R1 = ['The series for eˣ, with x = 1.', 'Put x = 1 into the series.', 'As decimals the terms are 1, 1, 0.5, 0.16667, 0.04167, 0.00833, 0.00139.', 'The first 5 terms add to 2.70833.', 'All 7 terms add to 2.70833 + 0.00833 + 0.00139 = 2.71805.', '7 terms give 2.718, right to three decimal places.'];
    const R2 = ['Add terms until the total stops changing in the third decimal place.', 'e = 1 + 1 + 1/2 + 1/6 + 1/24 + 1/120 + 1/720 + …', 'Each term is the one before divided by the next counting number, ÷2, ÷3, ÷4 and so on.', 'That’s already within 0.4% of e.', 'With more decimals the total is 2.71806. The last two terms only added 0.00972.', 'The true e = 2.71828. The terms shrink so fast that a few of them are enough.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, E = d => live.on() ? S.e(d) : 1;
        tb.forEach((b, i) => {
          const on = k >= 1, gr = k === 1 && live.on() ? sm((S.t - i * 0.25) / 0.6) : 1;
          const h = on ? Math.max(2, terms[i] * K) * clamp(gr, 0, 1) : 0;
          b.r.setAttribute('y', (B - h).toFixed(1)); b.r.setAttribute('height', h.toFixed(1));
          show(b.r, on); show(b.f, on); show(b.d, k >= 2);
          const hl = (k === 3 && i < 5) || (k >= 4 && k <= 5);
          setAttr(b.r, 'class', hl ? 'f-gold s-gold' : 'f-ice s-ice');
        });
        const nd = k === 3 ? 3 : k >= 4 ? 5 : 0;
        dots.forEach((d, i) => { show(d, i < nd); op(d, i === nd - 1 ? 1 : 0.55); });
        if (k === 3 || k === 4) op(dots[nd - 1], E(0.8));
        show(eLab, k === 5);
        setText(big, k === 3 ? '5 terms add to 2.70833' : k >= 4 ? '7 terms add to 2.71806' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A5-e3: e to the power -4.8 */
  addAnim('fig-A5-e3', () => {
    const g = $('A5e3-g'), r1 = $('A5e3-r1'), r2 = $('A5e3-r2');
    const S = stager('A5e3', 5, [4, 4.4, 5.2, 5.4, 5.6], 'A5-ex3-w'), live = A5live();
    // right: the curve e^-x
    const X = x => 410 + x / 6 * 230, Y = v => 214 - v * 160;
    axes(g, { x0: 410, x1: 646, y0: 214, y1: 48, X, Y, xt: [[0, '0'], [2, '2'], [4, '4'], [6, '6']], yt: [[0, '0'], [0.5, '0.5'], [1, '1']] });
    txt(g, 646, 240, 'x', 'lb-mth', 'end');
    const cp = []; for (let i = 0; i <= 160; i++) { const x = 6 * i / 160; cp.push([X(x), Y(Math.exp(-x))]); }
    pathEl(g, 's-ice', 3, { d: pathOf(cp) });
    txt(g, X(0.9), Y(Math.exp(-0.9)) - 16, 'e⁻ˣ', 'lb-mth tc-ice', 'start');
    lineEl(g, 's-ink3', 1, { x1: X(4.8), y1: 214, x2: X(4.8), y2: 120, 'stroke-dasharray': '3 3' });
    const pt = circ(g, 'f-heat', X(4.8), Y(Math.exp(-4.8)), 5);
    const ptL = txt(g, X(4.8), 108, '?', 'lb-s tc-heat');
    // left: the working as pictures
    const st0 = mk('g', {}, g), st1 = mk('g', {}, g), st2 = mk('g', {}, g), st3 = mk('g', {}, g), st4 = mk('g', {}, g);
    mk('text', { class: 'lb-mth', x: 190, y: 126, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font-size:26px' }, st0).textContent = 'e⁻⁴·⁸ = ?';
    mk('text', { class: 'lb-mth', x: 190, y: 126, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font-size:26px' }, st1).textContent = 'e⁻⁴·⁸ = 1 ÷ e⁴·⁸';
    const bA = rectEl(st2, 'f-ice s-ice', 70, 74, 40, 120, { 'stroke-width': 1 });
    rectEl(st2, 'f-ice s-ice', 176, 189.1, 40, 4.9, { 'stroke-width': 1 });
    lineEl(st2, 's-ink3', 1, { x1: 50, y1: 194, x2: 240, y2: 194 });
    txt(st2, 90, 208, 'e⁴ = 54.6', 'lb-xs'); txt(st2, 196, 208, 'e⁰·⁸ = 2.23', 'lb-xs');
    txt(st2, 143, 150, '×', 'lb-mth');
    mk('text', { class: 'lb-mth', x: 305, y: 140, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font-size:24px' }, st2).textContent = '= 121.5';
    const cell = 11;
    for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) rectEl(st3, i === 5 && j === 5 ? 'f-heat s-ink3' : 'f-panel s-line', 56 + j * cell, 64 + i * cell, cell, cell, { 'stroke-width': 0.6 });
    txt(st3, 116, 204, 'a grid of about 121 squares', 'lb-xs');
    mk('text', { class: 'lb-mth', x: 300, y: 120, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font-size:20px' }, st3).textContent = '1 ÷ 121.5';
    mk('text', { class: 'lb-mth tc-heat', x: 300, y: 150, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font-size:20px' }, st3).textContent = '= 0.00823';
    mk('text', { class: 'lb-mth tc-heat', x: 190, y: 116, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: 'font-size:26px' }, st4).textContent = 'e⁻⁴·⁸ = 0.00823';
    txt(st4, 190, 152, 'less than 1%, but still above zero', 'lb');
    const R1 = ['Find e⁻⁴·⁸.', 'A minus power means 1 divided by the plus power.', 'e⁴·⁸ = e⁴ × e⁰·⁸ = 54.598 × 2.2255 = 121.51.', 'So e⁻⁴·⁸ = 1 ÷ 121.51 = 0.00823.', 'e⁻⁴·⁸ = 0.00823, less than 1%.'];
    const R2 = ['The curve on the right is e⁻ˣ. We want its height at x = 4.8.', 'e⁻⁴·⁸ = 1 ÷ e⁴·⁸, by rule (9).', 'Adding powers means multiplying (rule 9), so 4.8 splits into 4 + 0.8.', 'That’s one small square out of a grid of about 121.', 'On the curve it sits just above the floor. Lessons 10 and 14 use this number.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, E = d => live.on() ? S.e(d) : 1;
        [st0, st1, st2, st3, st4].forEach((s, i) => { show(s, i === k); if (i === k) op(s, E(0.7)); });
        if (k === 2) { const h = 120 * E(1.2); bA.setAttribute('y', (194 - h).toFixed(1)); bA.setAttribute('height', h.toFixed(1)); }
        setText(ptL, k >= 4 ? '0.00823' : '?');
        op(pt, k >= 4 ? 1 : 0.4);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A5-e4: how good is the shortcut 1 + x? */
  addAnim('fig-A5-e4', () => {
    const g = $('A5e4-g'), r1 = $('A5e4-r1'), r2 = $('A5e4-r2');
    let fromK = 0, curK = 0;
    const S = stager('A5e4', 6, [4, 4.6, 4.6, 4.8, 5.4, 6], 'A5-ex4-w', { onChange: k => { fromK = curK; curK = k; } }), live = A5live();
    const RG = [[-0.5, 0.5, 0.5, 1.7], [-0.5, 0.5, 0.5, 1.7], [-0.5, 0.5, 0.5, 1.7], [-0.5, 0.5, 0.5, 1.7], [0, 0.2, 0.98, 1.24], [-1, 3.2, 0, 22]];
    const PX0 = 80, PX1 = 610, PY0 = 214, PY1 = 36;
    lineEl(g, 's-ink3', 1, { x1: PX0, y1: PY0, x2: PX1, y2: PY0 });
    lineEl(g, 's-ink3', 1, { x1: PX0, y1: PY0, x2: PX0, y2: PY1 });
    const xl = [0, 1, 2].map(i => txt(g, 0, PY0 + 14, '', 'lb-m')), yl = [0, 1, 2].map(i => txt(g, PX0 - 7, 0, '', 'lb-m', 'end'));
    txt(g, PX1, PY0 + 30, 'x', 'lb-mth', 'end');
    const guide = lineEl(g, 's-line', 1, { 'stroke-dasharray': '3 4' });
    const curve = pathEl(g, 's-ice', 3), lin = pathEl(g, 's-heat', 2.4);
    const pA = circ(g, 'f-ice', 0, 0, 5), pB = circ(g, 'f-heat', 0, 0, 5);
    const lA = txt(g, 0, 0, '', 'lb-xs tc-ice', 'end'), lB = txt(g, 0, 0, '', 'lb-xs tc-heat', 'start');
    const gap = mk('path', { class: 's-ink', fill: 'none', 'stroke-width': 1.4 }, g), gapL = txt(g, 0, 0, 'gap 0.00517', 'lb-xs tc-ink', 'start');
    const q = txt(g, 0, 0, '?', 'lb-s');
    const legE = txt(g, PX0 + 12, PY1 + 6, 'blue curve = eˣ', 'lb-xs tc-ice', 'start'), legL = txt(g, PX0 + 12, PY1 + 24, 'orange line = 1 + x', 'lb-xs tc-heat', 'start');
    const nice = v => { const a = Math.abs(v); return a >= 10 ? v.toFixed(0) : a >= 1 ? String(Number(v.toFixed(1))) : String(Number(v.toFixed(2))); };
    const R1 = ['Compare eˣ with 1 + x at x = 0.1.', 'The series gives 1 + 0.1 + 0.005 + 0.000167 + …', 'Adding them, e⁰·¹ = 1.10517.', 'The shortcut 1 + x gives 1 + 0.1 = 1.1.', 'The gap is 1.10517 − 1.1 = 0.00517, about 0.5%.', 'At x = 3 the shortcut fails. e³ = 20.09, but 1 + 3 = 4.'];
    const R2 = ['The blue curve is eˣ. The point we want sits at x = 0.1.', 'Each term is much smaller than the one before.', 'That’s the height of the blue curve at x = 0.1.', 'The orange line 1 + x touches the curve at x = 0 and stays very close nearby.', 'Zoomed far in, you can just see the line slip under the curve. The dropped terms are tiny.', 'For big x the dropped terms are huge, so use the shortcut only when x is small.'];
    return {
      step(dt) { live.tick(); S.step(dt); },
      draw() {
        const k = S.k, f = live.on() ? S.e(1.4) : 1;
        const a = RG[fromK], b = RG[k], r = a.map((v, i) => lerp(v, b[i], f));
        const [x0, x1, y0, y1] = r;
        const X = x => PX0 + (x - x0) / (x1 - x0) * (PX1 - PX0), Y = y => PY0 - (y - y0) / (y1 - y0) * (PY0 - PY1);
        [x0, (x0 + x1) / 2, x1].forEach((v, i) => { xl[i].setAttribute('x', X(v).toFixed(1)); setText(xl[i], minus(nice(v))); });
        [y0, (y0 + y1) / 2, y1].forEach((v, i) => { yl[i].setAttribute('y', Y(v).toFixed(1)); setText(yl[i], minus(nice(v))); });
        const ce = [], cl = [];
        for (let i = 0; i <= 200; i++) { const x = x0 + (x1 - x0) * i / 200; ce.push([X(x), Y(Math.exp(x))]); cl.push([X(x), Y(1 + x)]); }
        curve.setAttribute('d', pathClip(ce, PY1, PY0)); lin.setAttribute('d', pathClip(cl, PY1, PY0));
        show(lin, k >= 3); show(legL, k >= 3);
        const gx = k === 5 ? 3 : 0.1;
        line(guide, X(gx), PY0, X(gx), PY1);
        const yA = Math.exp(gx), yB = 1 + gx;
        pos(pA, X(gx), Y(yA)); pos(pB, X(gx), Y(yB));
        const ready = k !== 5 || f > 0.95;
        show(pA, k >= 2 && ready); show(pB, k >= 3 && ready);
        lA.setAttribute('x', (X(gx) - 10).toFixed(1)); lA.setAttribute('y', (Y(yA) - (k === 5 ? 0 : 14)).toFixed(1));
        lB.setAttribute('x', (X(gx) + (k === 5 ? -10 : 10)).toFixed(1)); lB.setAttribute('y', (Y(yB) + (k === 5 ? -14 : k === 4 ? 40 : 16)).toFixed(1));
        setAttr(lB, 'text-anchor', k === 5 ? 'end' : 'start');
        setText(lA, k === 5 ? 'e³ = 20.09' : 'eˣ gives 1.10517'); setText(lB, k === 5 ? '1 + 3 = 4' : '1 + x gives 1.1');
        show(lA, k >= 2 && ready); show(lB, k >= 3 && ready); show(guide, ready);
        show(gap, k === 4); show(gapL, k === 4);
        if (k === 4) { const xa = X(gx) + 14, ya = Y(yA), yb = Y(yB); gap.setAttribute('d', `M${(xa - 5).toFixed(1)} ${ya.toFixed(1)} H${xa.toFixed(1)} V${yb.toFixed(1)} H${(xa - 5).toFixed(1)}`); gapL.setAttribute('x', (xa + 8).toFixed(1)); gapL.setAttribute('y', (yb + 20).toFixed(1)); }
        show(q, k <= 1); q.setAttribute('x', X(0.1).toFixed(1)); q.setAttribute('y', (Y(Math.exp(0.1)) - 16).toFixed(1));
        show(legE, true);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A5-m": {"steps": [[2, 2], [2, 100], [100, 200], [200, 309], [312, 419]], "acts": [{"turn": "A5m-n", "at": 0, "to": 2, "goal": 0.0}, {"turn": "A5m-n", "at": 103, "to": 104, "goal": 1.0}, {"turn": "A5m-n", "at": 203, "to": 210, "goal": 5.0}, {"turn": "A5m-n", "at": 313, "to": 320, "goal": 9.0}]},
    "fig-A5-s2": {"steps": [[71, 71], [72, 96], [164, 197], [272, 273]]},
    "fig-A5-s8": {"steps": [[0, 0], [0, 100], [144, 285], [329, 350], [394, 435], [479, 547]], "careful": 1},
    "fig-A5-s10": {"steps": [[2, 2], [4, 6], [42, 44], [82, 84], [122, 124], [167, 182]], "acts": [{"turn": "A5s10-n", "at": 0, "to": 2, "goal": 1.0}, {"turn": "A5s10-n", "at": 3, "to": 8, "goal": 2.0}, {"turn": "A5s10-n", "at": 41, "to": 46, "goal": 3.0}, {"turn": "A5s10-n", "at": 81, "to": 86, "goal": 4.0}, {"turn": "A5s10-n", "at": 121, "to": 126, "goal": 5.0}, {"turn": "A5s10-n", "at": 161, "to": 188, "goal": 8.0}]},
    "fig-A5-s13": {"steps": [[2, 2], [2, 101], [112, 213], [222, 323], [332, 433], [442, 543]], "acts": [{"turn": "A5s13-n", "at": 0, "to": 2, "goal": 1.0}, {"turn": "A5s13-n", "at": 113, "to": 114, "goal": 2.0}, {"turn": "A5s13-n", "at": 223, "to": 224, "goal": 3.0}, {"turn": "A5s13-n", "at": 333, "to": 334, "goal": 4.0}, {"turn": "A5s13-n", "at": 443, "to": 444, "goal": 5.0}]},
    "fig-A5-e1": {"steps": [[83, 83], [84, 101], [172, 221], [276, 341], [389, 438], [488, 490]]},
    "fig-A5-e2": {"steps": [[79, 79], [80, 122], [172, 173], [272, 289], [373, 390], [472, 474]]},
    "fig-A5-e3": {"steps": [[79, 79], [80, 95], [168, 193], [272, 287], [381, 396]]},
    "fig-A5-e4": {"steps": [[79, 79], [172, 173], [264, 265], [361, 390], [469, 498]]}
  });
})();
