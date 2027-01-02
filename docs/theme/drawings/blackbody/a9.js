// The drawings of toolkit lesson A9, "Area by strips". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, areaPath, arrowEl, axes, bracket, circ, clear, lerp, line, lineEl, mk, num, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const fact = n => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; };
  const SUPN = ['', '', '²', '³', '⁴', '⁵'];
  const curveName = n => n === 0 ? 'e⁻ˣ' : n === 1 ? 'xe⁻ˣ' : 'x' + SUPN[n] + 'e⁻ˣ';
  const pct1 = v => (Math.abs(v) < 0.05 ? '0.0' : Math.abs(v).toFixed(1)) + '%';
  // left or right edge strip sum of fn over [a, b] with n strips
  const stripSum = (fn, a, b, n, right) => { const d = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += fn(a + (i + (right ? 1 : 0)) * d); return s * d; };

  /* fig-A9-m: strips under a curve */
  addAnim('fig-A9-m', () => {
    const g = $('A9m-g'), sl = $('A9m-n'), out = $('A9m-no'), r1 = $('A9m-r1'), r2 = $('A9m-r2');
    const cb = [$('A9m-c0'), $('A9m-c1')], eb = [$('A9m-e0'), $('A9m-e1')];
    const X0 = 80, X1 = 610, Y0 = 236, YT = 52;
    const C = [
      { fn: x => x * x, a: 0, b: 3, ymax: 9, exact: 9, xt: [0, 1, 2, 3], yt: [0, 3, 6, 9], name: 'y = x²', lx: 0.55, ly: 7.6 },
      { fn: x => Math.exp(-x), a: 0, b: 8, ymax: 1, exact: 1, xt: [0, 2, 4, 6, 8], yt: [0, 0.5, 1], name: 'y = e⁻ˣ', lx: 2.6, ly: 0.78 }
    ];
    const ax = mk('g', {}, g), sg = mk('g', {}, g);
    const rects = []; for (let i = 0; i < 100; i++) rects.push(rectEl(sg, 'f-ice-soft s-ice', 0, 0, 0, 0, { 'stroke-width': 0.8 }));
    const cv = pathEl(g, 's-ink', 2.6);
    const lab = txt(g, 0, 0, '', 'lb-s');
    const xl = txt(g, X1 + 14, Y0, 'x', 'lb-xs', 'start');
    let ci = 0, right = false, t = 0, demo = !reduceMotion, di = 2, dd = 0, key = '';
    const demoN = [2, 4, 6, 12, 24, 48, 96];
    const X = x => X0 + (x - C[ci].a) / (C[ci].b - C[ci].a) * (X1 - X0), Y = v => Y0 - v / C[ci].ymax * (Y0 - YT);
    const redrawAxes = () => {
      clear(ax);
      const c = C[ci];
      axes(ax, { x0: X0, x1: X1, y0: Y0, y1: YT - 8, X, Y, xt: c.xt.map(v => [v, String(v)]), yt: c.yt.map(v => [v, String(v)]) });
      const pts = []; for (let i = 0; i <= 200; i++) { const x = c.a + (c.b - c.a) * i / 200; pts.push([X(x), Y(c.fn(x))]); }
      cv.setAttribute('d', pathOf(pts));
      lab.setAttribute('x', X(c.lx).toFixed(1)); lab.setAttribute('y', Y(c.ly).toFixed(1)); setText(lab, c.name);
    };
    cb.forEach((b, i) => b.addEventListener('click', () => { ci = i; pressed(cb, i); redrawAxes(); key = ''; }));
    eb.forEach((b, i) => b.addEventListener('click', () => { right = i === 1; pressed(eb, i); key = ''; }));
    sl.addEventListener('input', () => { demo = false; });
    redrawAxes();
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 1.9) { dd = 0; di = (di + 1) % demoN.length; sl.value = String(demoN[di]); } } },
      draw() {
        const n = Number(sl.value), c = C[ci];
        const k2 = ci + '|' + right + '|' + n;
        if (k2 === key) return;
        key = k2;
        setText(out, n + (n === 1 ? ' strip' : ' strips'));
        const d = (c.b - c.a) / n;
        rects.forEach((r, i) => {
          if (i >= n) { show(r, false); return; }
          show(r, true);
          const x = c.a + i * d, h = c.fn(x + (right ? d : 0));
          const xa = X(x), xb = X(x + d), yt = Y(h);
          r.setAttribute('x', xa.toFixed(2)); r.setAttribute('width', Math.max(0.3, xb - xa).toFixed(2));
          r.setAttribute('y', yt.toFixed(2)); r.setAttribute('height', Math.max(0, Y0 - yt).toFixed(2));
          setAttr(r, 'stroke-width', n <= 40 ? 0.8 : 0);
        });
        const s = stripSum(c.fn, c.a, c.b, n, right), err = (s - c.exact) / c.exact * 100;
        setText(r1, n + (n === 1 ? ' strip' : ' strips') + ' measured at ' + (right ? 'right' : 'left') + ' edges add up to ' + num(s, 4) + '.');
        setText(r2, (ci === 0 ? 'The true area is 9' : 'The true area all the way out is 1') + ', so the strips come out ' + pct1(err) + (err < 0 ? ' low' : ' high') + '. More strips, smaller error.');
      }
    };
  });

  /* fig-A9-s5: each strip's area is a rise of F */
  addAnim('fig-A9-s5', () => {
    const g = $('A9s5-g'), r1 = $('A9s5-r1'), r2 = $('A9s5-r2');
    const S = stager('A9s5', 4, [4.6, 5.6, 4.8, 6.2]);
    const XA = x => 60 + x / 3 * 250, XB = x => 380 + x / 3 * 250, Y = v => 236 - v / 9 * 166;
    const fy = x => x * x, F = x => x * x * x / 3;
    axes(g, { x0: XA(0), x1: XA(3) + 8, y0: Y(0), y1: Y(9) - 10, X: XA, Y, xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], yt: [[0, '0'], [9, '9']] });
    axes(g, { x0: XB(0), x1: XB(3) + 8, y0: Y(0), y1: Y(9) - 10, X: XB, Y, xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], yt: [[0, '0'], [9, '9']] });
    txt(g, XA(1.5), 34, 'the curve y = x²', 'lb-s'); txt(g, XB(1.5), 34, 'F = x³ ÷ 3, slope x²', 'lb-s');
    const strips = [], rises = [], treads = [];
    const sG = mk('g', {}, g), rG = mk('g', {}, g);
    for (let i = 0; i < 6; i++) {
      const a = i * 0.5, b = a + 0.5, pts = [];
      for (let x = a; x <= b + 1e-9; x += 0.025) pts.push([XA(x), Y(fy(x))]);
      strips.push(mk('path', { class: i % 2 ? 'f-green-soft' : 'f-ice-soft', d: areaPath(pts, Y(0)) }, sG));
      treads.push(lineEl(rG, 's-ink3', 1, { x1: XB(a), y1: Y(F(a)), x2: XB(b), y2: Y(F(a)), 'stroke-dasharray': '3 3' }));
      rises.push(rectEl(rG, i % 2 ? 'f-green' : 'f-ice', XB(b) - 4, Y(F(b)), 8, Y(F(a)) - Y(F(b))));
    }
    const ptsA = [], ptsB = [];
    for (let x = 0; x <= 3.0001; x += 0.03) { ptsA.push([XA(x), Y(fy(x))]); ptsB.push([XB(x), Y(F(x))]); }
    pathEl(g, 's-ink', 2.4, { d: pathOf(ptsA) }); pathEl(g, 's-ink', 2.4, { d: pathOf(ptsB) });
    const one = mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 1.5 }, g);
    { const pts = []; for (let x = 1.5; x <= 2.0001; x += 0.02) pts.push([XA(x), Y(fy(x))]); one.setAttribute('d', areaPath(pts, Y(0))); }
    const oneT = txt(g, XA(1.75), Y(4) - 30, 'area 1.542', 'lb-xs tc-gold');
    const oneR = rectEl(g, 'f-gold', XB(2) - 5, Y(F(2)), 10, Y(F(1.5)) - Y(F(2)));
    const oneRT = txt(g, XB(2) + 12, (Y(F(2)) + Y(F(1.5))) / 2, 'rise 1.542', 'lb-xs tc-gold', 'start');
    const tot = txt(g, XA(1.0), Y(6.2), 'total area 9', 'lb-s tc-ink');
    const stackT = txt(g, XB(3) + 26, Y(9) - 4, '9', 'lb-s tc-ink');
    const R1 = ['Left, the curve y = x². Right, a curve F whose slope is x².', 'One strip, from x = 1.5 to 2, has area 1.542.', 'Every strip’s area equals F’s rise over that strip.', 'The rises stack up to F(3) − F(0) = 9 − 0 = 9.'];
    const R2 = ['Toolkit A8 says the slope of x³ ÷ 3 is x², so F = x³ ÷ 3 works.', 'Over the same stretch F climbs from 1.125 to 2.667, a rise of 1.542. Rise = slope × run, and the slope is the height.', 'Six strips and six rises, in matching colors. The rises make a staircase up the curve F.', 'So the whole area under x² from 0 to 3 is 9. That is the slope-area rule, (4).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        strips.forEach(s => op(s, k >= 2 ? (k === 2 ? e : 1) : 0));
        treads.forEach(s => op(s, k === 2 ? e : 0));
        rises.forEach((r, i) => {
          const a = i * 0.5, b = a + 0.5, h = Y(F(a)) - Y(F(b));
          if (k === 3) {
            const f = S.e(1.8), below = Y(0) - Y(F(a));
            const x = lerp(XB(b) - 4, XB(3) + 22, f), yTop = lerp(Y(F(b)), Y(0) - below - h, f);
            r.setAttribute('x', x.toFixed(1)); r.setAttribute('y', yTop.toFixed(1));
          } else { r.setAttribute('x', (XB(b) - 4).toFixed(1)); r.setAttribute('y', Y(F(b)).toFixed(1)); }
          op(r, k >= 2 ? (k === 2 ? e : 1) : 0);
        });
        op(one, k === 1 ? e : 0); op(oneT, k === 1 ? e : 0); op(oneR, k === 1 ? e : 0); op(oneRT, k === 1 ? e : 0);
        op(tot, k === 3 ? S.e(1.8) : 0); op(stackT, k === 3 ? S.e(1.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A9-s7: the area under e^(-kx) settles on 1/k */
  addAnim('fig-A9-s7', () => {
    const g = $('A9s7-g'), sl = $('A9s7-b'), out = $('A9s7-bo'), r1 = $('A9s7-r1'), r2 = $('A9s7-r2');
    const kb = [$('A9s7-k1'), $('A9s7-k2')];
    const X = x => 70 + x / 6 * 470, Y = v => 210 - v * 154;
    axes(g, { x0: X(0), x1: X(6) + 10, y0: Y(0), y1: Y(1) - 14, X, Y, xt: [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1']] });
    const shade = mk('path', { class: 'f-ice-soft' }, g);
    const other = pathEl(g, 's-ink3', 1.3, { 'stroke-dasharray': '5 4' }), cur = pathEl(g, 's-ice', 2.8);
    const bl = lineEl(g, 's-ink2', 1.4), bm = mk('path', { class: 'f-ink2' }, g), bt = txt(g, 0, 251, 'b', 'lb-s');
    const leg = txt(g, X(6), 34, '', 'lb-xs', 'end');
    // gauge
    const GX = 590, GW = 20;
    txt(g, GX + GW / 2, 34, 'area', 'lb-xs');
    rectEl(g, 'f-panel s-line', GX, Y(1), GW, Y(0) - Y(1), { 'stroke-width': 1 });
    const gf = rectEl(g, 'f-ice', GX, Y(0), GW, 0);
    const tl = lineEl(g, 's-gold', 2.4), tt = txt(g, GX + GW + 6, 0, '', 'lb-xs tc-gold', 'start');
    let k = 1, t = 0, demo = !reduceMotion, ph = 3;
    kb.forEach((b, i) => b.addEventListener('click', () => { k = i + 1; pressed(kb, i); }));
    sl.addEventListener('input', () => { demo = false; });
    const curve = kk => { const pts = []; for (let x = 0; x <= 6.0001; x += 0.04) pts.push([X(x), Y(Math.exp(-kk * x))]); return pts; };
    return {
      step(dt) { t += dt; if (demo) { ph += dt; if (ph > 7.5) ph = 0; sl.value = String(Math.min(6, Math.round(ph / 6 * 60) / 10)); } },
      draw() {
        const b = Number(sl.value), A = (1 - Math.exp(-k * b)) / k;
        setText(out, 'b = ' + b.toFixed(1));
        cur.setAttribute('d', pathOf(curve(k))); other.setAttribute('d', pathOf(curve(3 - k)));
        const pts = []; for (let x = 0; x <= b + 1e-9; x += 0.04) pts.push([X(x), Y(Math.exp(-k * x))]);
        if (b > 0) pts.push([X(b), Y(Math.exp(-k * b))]);
        shade.setAttribute('d', b > 0 ? areaPath(pts, Y(0)) : 'M0 0');
        line(bl, X(b), Y(0), X(b), Y(Math.exp(-k * b)));
        bm.setAttribute('d', `M${X(b).toFixed(1)} ${Y(0) + 22} L${(X(b) - 5).toFixed(1)} ${Y(0) + 30} L${(X(b) + 5).toFixed(1)} ${Y(0) + 30} Z`);
        bt.setAttribute('x', X(b).toFixed(1));
        setText(leg, k === 1 ? 'solid e⁻ˣ · dashed e⁻²ˣ' : 'solid e⁻²ˣ · dashed e⁻ˣ');
        gf.setAttribute('y', Y(A).toFixed(1)); gf.setAttribute('height', (Y(0) - Y(A)).toFixed(1));
        line(tl, GX - 4, Y(1 / k), GX + GW + 4, Y(1 / k)); tt.setAttribute('y', Y(1 / k).toFixed(1)); setText(tt, k === 1 ? '1 ÷ k = 1' : '1 ÷ k = ½');
        setText(r1, 'Area from 0 to ' + b.toFixed(1) + ' = (1 − e⁻ᵏᵇ) ÷ k = ' + A.toFixed(3) + '.');
        setText(r2, 'As b goes further out, the area settles on 1 ÷ k = ' + (k === 1 ? '1.' : '½.'));
      }
    };
  });

  /* fig-A9-s11: areas under x^n e^(-x) are n! */
  addAnim('fig-A9-s11', () => {
    const g = $('A9s11-g'), sl = $('A9s11-n'), out = $('A9s11-no'), r1 = $('A9s11-r1'), r2 = $('A9s11-r2');
    const X = x => 70 + x / 12 * 520, Y0 = 188, H = 132;
    axes(g, { x0: X(0), x1: X(12) + 8, y0: Y0, y1: Y0 - H - 8, X, Y: v => v, xt: [0, 2, 4, 6, 8, 10, 12].map(v => [v, String(v)]), yt: [] });
    const shade = mk('path', { class: 'f-ice-soft' }, g), cv = pathEl(g, 's-ice', 2.6);
    const pk = circ(g, 'f-heat', 0, 0, 4.5), pkT = txt(g, 0, 0, '', 'lb-xs tc-heat');
    const areaT = txt(g, X(12), 40, '', 'lb-s tc-ink', 'end');
    const chips = [];
    for (let n = 0; n <= 5; n++) {
      const cx = 100 + n * 96;
      const r = rectEl(g, 'f-panel s-line', cx - 38, 230, 76, 28, { rx: 6, 'stroke-width': 1 });
      const tx = txt(g, cx, 244, 'I' + '₀₁₂₃₄₅'[n] + ' = ' + fact(n), 'lb-s');
      if (n > 0) txt(g, cx - 48, 244, '×' + n, 'lb-xs tc-gold');
      chips.push({ r, tx });
    }
    let t = 0, demo = !reduceMotion, dd = 0, ymax = 1.344 * 1.18;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 2.8) { dd = 0; sl.value = String((Number(sl.value) + 1) % 6); } } },
      draw() {
        const n = Number(sl.value);
        setText(out, 'n = ' + n);
        const top = n === 0 ? 1 : Math.pow(n, n) * Math.exp(-n), target = top * 1.18;
        ymax += (target - ymax) * 0.15; if (Math.abs(target - ymax) < 1e-4 * target) ymax = target;
        const Y = v => Y0 - v / ymax * H, fn = x => (n === 0 ? 1 : Math.pow(x, n)) * Math.exp(-x);
        const pts = []; for (let x = 0; x <= 12.0001; x += 0.06) pts.push([X(x), Math.max(Y0 - H - 6, Y(fn(x)))]);
        cv.setAttribute('d', pathOf(pts)); shade.setAttribute('d', areaPath(pts, Y0));
        pos(pk, X(n), Y(top)); pkT.setAttribute('x', (n === 0 ? X(0) + 4 : X(n)).toFixed(1)); pkT.setAttribute('y', (Y(top) - 13).toFixed(1));
        setAttr(pkT, 'text-anchor', n === 0 ? 'start' : 'middle'); setText(pkT, 'top at x = ' + n);
        setText(areaT, 'area = ' + n + '! = ' + fact(n));
        chips.forEach((c, i) => { setAttr(c.r, 'class', i === n ? 'f-gold-soft s-gold' : 'f-panel s-line'); });
        setText(r1, 'n = ' + n + ', so the area under ' + curveName(n) + ' is ' + n + '! = ' + fact(n) + '.');
        setText(r2, n === 0 ? 'This is (6) with k = 1. The curve starts at its top, at x = 0, and only falls.' : 'It is ' + n + ' times the area for n = ' + (n - 1) + ', which is ' + fact(n - 1) + '. The hump’s top sits at x = ' + n + '.');
      }
    };
  });

  /* fig-A9-s12: squeeze a curve sideways */
  addAnim('fig-A9-s12', () => {
    const g = $('A9s12-g'), sl = $('A9s12-k'), out = $('A9s12-ko'), r1 = $('A9s12-r1'), r2 = $('A9s12-r2');
    const X = x => 70 + x / 12 * 520, Y0 = 200, Y = v => Y0 - v / 1.56 * 150;
    const gf = u => u * u * u * Math.exp(-u);
    axes(g, { x0: X(0), x1: X(12) + 8, y0: Y0, y1: Y(1.56) - 6, X, Y, xt: [0, 2, 4, 6, 8, 10, 12].map(v => [v, String(v)]), yt: [] });
    const pts0 = []; for (let x = 0; x <= 12.0001; x += 0.05) pts0.push([X(x), Y(gf(x))]);
    mk('path', { class: 'f-panel', d: areaPath(pts0, Y0) }, g);
    const sh = mk('path', { class: 'f-ice-soft' }, g);
    pathEl(g, 's-ink3', 1.6, { d: pathOf(pts0), 'stroke-dasharray': '5 4' });
    const cv = pathEl(g, 's-ice', 2.6);
    const U0 = 5, U1 = 5.6, HS = gf(5.3);
    rectEl(g, 'f-gold-soft s-gold', X(U0), Y(HS), X(U1) - X(U0), Y0 - Y(HS), { 'stroke-width': 1.4, 'stroke-dasharray': '4 3' });
    const st = rectEl(g, 'f-gold s-gold', 0, Y(HS), 0, Y0 - Y(HS), { 'stroke-width': 1 });
    const lA = txt(g, X(12), 34, 'dashed, the curve g(x), area 6', 'lb-xs', 'end'), lB = txt(g, X(12), 52, '', 'lb-xs tc-ice', 'end');
    let t = 0, demo = !reduceMotion, di = 2, dd = 0;
    const demoK = [1, 1.5, 2, 3, 2.5];
    sl.addEventListener('input', () => { demo = false; });
    const nk = k => String(Number(k.toFixed(2)));
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 2.8) { dd = 0; di = (di + 1) % demoK.length; sl.value = String(demoK[di]); } } },
      draw() {
        const k = Number(sl.value), A = 6 / k;
        setText(out, 'k = ' + nk(k));
        const pts = []; for (let x = 0; x <= 12.0001; x += 0.04) pts.push([X(x), Y(gf(k * x))]);
        cv.setAttribute('d', pathOf(pts)); sh.setAttribute('d', areaPath(pts, Y0));
        st.setAttribute('x', X(U0 / k).toFixed(1)); st.setAttribute('width', (X(U1 / k) - X(U0 / k)).toFixed(1));
        setText(lB, 'solid, squeezed g(kx), area ' + num(A, 3));
        if (k === 1) {
          setText(r1, 'Not squeezed yet (k = 1), so the area is 6.');
          setText(r2, 'Drag the slider to squeeze the curve sideways and watch the gold strip.');
        } else {
          setText(r1, 'Squeezed by k = ' + nk(k) + ', the area is 6 ÷ ' + nk(k) + ' = ' + num(A, 3) + '.');
          setText(r2, 'The gold strip keeps its height and gets ' + nk(k) + ' times thinner. So does every other strip.');
        }
      }
    };
  });

  /* fig-A9-e1: area under x^2 from 0 to 3 */
  addAnim('fig-A9-e1', () => {
    const g = $('A9e1-g'), r1 = $('A9e1-r1'), r2 = $('A9e1-r2');
    const S = stager('A9e1', 6, [4.2, 4.4, 5.8, 5.8, 5, 5], 'A9-ex1-w');
    const X = x => 70 + x / 3 * 330, Y = v => 236 - v / 9 * 166, fy = x => x * x;
    axes(g, { x0: X(0), x1: X(3) + 10, y0: Y(0), y1: Y(9) - 14, X, Y, xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], yt: [[0, '0'], [3, '3'], [6, '6'], [9, '9']] });
    const ptsC = []; for (let x = 0; x <= 3.0001; x += 0.025) ptsC.push([X(x), Y(fy(x))]);
    const exact = mk('path', { class: 'f-ice-soft', d: areaPath(ptsC, Y(0)) }, g);
    const lines = mk('g', {}, g);
    for (let i = 1; i < 6; i++) lineEl(lines, 's-ink3', 1, { x1: X(i * 0.5), y1: Y(0), x2: X(i * 0.5), y2: Y(9) - 4, 'stroke-dasharray': '3 4' });
    const dB = bracket(g, 's-ink2', 'lb-xs'); dB.set(X(0), X(0.5), Y(9) - 10, 'δ = 0.5');
    const L = [], R = [];
    for (let i = 0; i < 6; i++) {
      const hl = fy(i * 0.5), hr = fy(i * 0.5 + 0.5);
      L.push({ r: rectEl(g, 'f-gold-soft s-gold', X(i * 0.5), Y(hl), X(0.5) - X(0), Y(0) - Y(hl), { 'stroke-width': 1.2 }), t: txt(g, X(i * 0.5 + 0.25), Y(hl) - 9, String(hl), 'lb-m tc-gold') });
      R.push({ r: rectEl(g, 'f-heat-soft s-heat', X(i * 0.5), Y(hr), X(0.5) - X(0), Y(0) - Y(hr), { 'stroke-width': 1.2 }), t: txt(g, X(i * 0.5 + 0.25), Y(hr) - 9, String(hr), 'lb-m tc-heat') });
    }
    let fine = 'M' + X(0) + ' ' + Y(0);
    for (let i = 0; i < 600; i++) { const x = i * 0.005, h = fy(x); fine += ' L' + X(x).toFixed(2) + ' ' + Y(h).toFixed(2) + ' L' + X(x + 0.005).toFixed(2) + ' ' + Y(h).toFixed(2); }
    fine += ' L' + X(3) + ' ' + Y(0) + ' Z';
    const fineP = mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 0.6, d: fine }, g);
    pathEl(g, 's-ink', 2.4, { d: pathOf(ptsC) });
    txt(g, X(0.75), Y(7.6), 'y = x²', 'lb-s');
    const exT = txt(g, X(2.3), Y(1.5), 'exact area 9', 'lb-s tc-ice');
    const RX = 448, RY = [72, 106, 140, 174, 208];
    const res = [['δ = 0.5', 'tc-ink'], ['left edges 6.875', 'tc-gold'], ['right edges 11.375', 'tc-heat'], ['exact 9', 'tc-ice'], ['600 strips 8.978', 'tc-gold']].map(([s, c], i) => txt(g, RX, RY[i], s, 'lb-s ' + c, 'start'));
    const R1 = ['The area under y = x² from x = 0 to x = 3.', 'Strip width δ = 3 ÷ 6 = 0.5.', 'Left edges give heights 0, 0.25, 1, 2.25, 4, 6.25.', 'Right edges give heights 0.25, 1, 2.25, 4, 6.25, 9.', 'Slope-area rule, F = x³ ÷ 3, so the area = 27 ÷ 3 − 0 = 9.', '600 left-edge strips give 8.978.'];
    const R2 = ['We’ll estimate it with 6 strips, then get it exactly. Follow the working below.', 'Six strips, each half a unit wide, with edges at 0, 0.5, 1, 1.5, 2, 2.5 and 3.', 'They add up to 13.75, and 13.75 × 0.5 = 6.875. Each strip sits under the curve, so this is too small.', 'They add up to 22.75, and 22.75 × 0.5 = 11.375. Each strip pokes above the curve, so this is too big.', '9 sits between 6.875 and 11.375 ✔', 'That is only 0.25% below 9. Thinner strips give a closer answer.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        op(exact, k === 4 ? 0.4 + 0.6 * e : k === 0 ? 0.55 : 0.25);
        op(lines, k >= 1 && k <= 3 ? 1 : 0); op(dB.g, k === 1 ? e : 0);
        L.forEach((o, i) => { const v = k === 2 ? sm(S.t * 2 - i * 0.45) : 0; op(o.r, v); op(o.t, v); });
        R.forEach((o, i) => { const v = k === 3 ? sm(S.t * 2 - i * 0.45) : 0; op(o.r, v); op(o.t, v); });
        op(fineP, k === 5 ? e : 0); op(exT, k === 4 ? e : 0);
        res.forEach((r, i) => op(r, k >= i + 1 ? (k === i + 1 ? e : 1) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A9-e2: the area under e^(-2x) out to infinity */
  addAnim('fig-A9-e2', () => {
    const g = $('A9e2-g'), r1 = $('A9e2-r1'), r2 = $('A9e2-r2');
    const S = stager('A9e2', 5, [4, 5.4, 5.2, 6.4, 5.6], 'A9-ex2-w');
    const X = x => 70 + x / 4 * 450, Y = v => 210 - v * 154;
    axes(g, { x0: X(0), x1: X(4) + 10, y0: Y(0), y1: Y(1) - 14, X, Y, xt: [0, 1, 2, 3, 4].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1']] });
    const shade = mk('path', { class: 'f-ice-soft' }, g);
    const p1 = [], p2 = []; for (let x = 0; x <= 4.0001; x += 0.03) { p1.push([X(x), Y(Math.exp(-x))]); p2.push([X(x), Y(Math.exp(-2 * x))]); }
    pathEl(g, 's-ink3', 1.3, { d: pathOf(p1), 'stroke-dasharray': '5 4' });
    pathEl(g, 's-ice', 2.8, { d: pathOf(p2) });
    txt(g, X(4), 34, 'solid y = e⁻²ˣ · dashed y = e⁻ˣ', 'lb-xs', 'end');
    const fT = txt(g, X(2.1), Y(0.66), '', 'lb-mth');
    const bl = lineEl(g, 's-ink2', 1.4), bm = mk('path', { class: 'f-ink2' }, g), bt = txt(g, 0, 251, '', 'lb-xs');
    const inf = arrowEl(g, 'ink2', 1.6, 9), infT = txt(g, X(3.92), Y(0) - 26, '∞', 'lb-s', 'start');
    const GX = 590, GW = 20;
    txt(g, GX + GW / 2, 34, 'area', 'lb-xs');
    rectEl(g, 'f-panel s-line', GX, Y(1), GW, Y(0) - Y(1), { 'stroke-width': 1 });
    const gf = rectEl(g, 'f-ice', GX, Y(0), GW, 0);
    lineEl(g, 's-gold', 2.4, { x1: GX - 4, y1: Y(0.5), x2: GX + GW + 4, y2: Y(0.5) }); txt(g, GX + GW + 7, Y(0.5), '½', 'lb-s tc-gold', 'start');
    lineEl(g, 's-ink3', 1.4, { x1: GX - 4, y1: Y(1), x2: GX + GW + 4, y2: Y(1), 'stroke-dasharray': '3 3' }); txt(g, GX + GW + 7, Y(1), '1', 'lb-s tc-ink3', 'start');
    const R1 = ['The curve y = e⁻²ˣ, out to infinity.', 'A curve with slope e⁻²ˣ is F = −e⁻²ˣ ÷ 2.', 'Area from 0 to b = F(b) − F(0) = (1 − e⁻²ᵇ) ÷ 2.', '', 'As b grows, e⁻²ᵇ shrinks to 0, so the area settles on ½.'];
    const R2 = ['Find the area under it, from x = 0 all the way out.', 'The slope of e⁻²ˣ is −2e⁻²ˣ, so dividing by −2 gives a curve with slope e⁻²ˣ.', 'F(0) = −½, and subtracting it adds ½.', 'The far part adds less and less.', 'Twice as steep as e⁻ˣ, and half the area (the dashed curve has area 1).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        let b = 0;
        if (k === 2) b = 0.6 * S.e(2);
        else if (k === 3) b = S.t < 3 ? lerp(0.6, 1, S.e(1.2)) : lerp(1, 3, sm((S.t - 3) / 1.4));
        else if (k === 4) b = lerp(3, 4, S.e(1.4));
        const A = (1 - Math.exp(-2 * b)) / 2;
        const pts = []; for (let x = 0; x <= b + 1e-9; x += 0.03) pts.push([X(x), Y(Math.exp(-2 * x))]);
        if (b > 0) pts.push([X(b), Y(Math.exp(-2 * b))]);
        shade.setAttribute('d', b > 0.001 ? areaPath(pts, Y(0)) : 'M0 0');
        const showB = k >= 2 && k <= 3;
        show(bl, showB); show(bm, showB); show(bt, showB);
        if (showB) {
          line(bl, X(b), Y(0), X(b), Y(Math.exp(-2 * b)));
          bm.setAttribute('d', `M${X(b).toFixed(1)} ${Y(0) + 22} L${(X(b) - 5).toFixed(1)} ${Y(0) + 30} L${(X(b) + 5).toFixed(1)} ${Y(0) + 30} Z`);
          bt.setAttribute('x', X(b).toFixed(1)); setText(bt, 'b = ' + b.toFixed(1));
        }
        show(inf.g, k === 4); show(infT, k === 4); if (k === 4) inf.set(X(3.15), Y(0) - 26, X(3.85), Y(0) - 26);
        setText(fT, k === 1 ? 'F = −e⁻²ˣ ÷ 2' : k === 2 ? 'area = (1 − e⁻²ᵇ) ÷ 2' : '');
        gf.setAttribute('y', Y(A).toFixed(1)); gf.setAttribute('height', (Y(0) - Y(A)).toFixed(1));
        setText(r1, k === 3 ? (S.t < 3 ? 'b = 1 gives (1 − 0.1353) ÷ 2 = 0.4323.' : 'b = 3 gives (1 − 0.0025) ÷ 2 = 0.4988.') : R1[k]);
        setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A9-e3: the area under x^3 e^(-x), with strip checks */
  addAnim('fig-A9-e3', () => {
    const g = $('A9e3-g'), r1 = $('A9e3-r1'), r2 = $('A9e3-r2');
    const S = stager('A9e3', 5, [4.2, 4.6, 6, 5.4, 5.6], 'A9-ex3-w');
    const X = x => 70 + x / 14 * 420, Y = v => 222 - v / 1.5 * 160, fn = x => x * x * x * Math.exp(-x);
    axes(g, { x0: X(0), x1: X(14) + 8, y0: Y(0), y1: Y(1.5) - 10, X, Y, xt: [0, 2, 4, 6, 8, 10, 12, 14].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1']] });
    const pts = []; for (let x = 0; x <= 14.0001; x += 0.05) pts.push([X(x), Y(fn(x))]);
    const area = mk('path', { class: 'f-ice-soft', d: areaPath(pts, Y(0)) }, g);
    const s1 = mk('g', {}, g), s2 = mk('g', {}, g);
    for (let i = 0; i < 14; i++) { const h = fn(i + 0.5); rectEl(s1, 'f-gold-soft s-gold', X(i), Y(h), X(1) - X(0), Y(0) - Y(h), { 'stroke-width': 1 }); }
    for (let i = 0; i < 56; i++) { const h = fn(i * 0.25 + 0.125); rectEl(s2, 'f-gold-soft s-gold', X(i * 0.25), Y(h), X(0.25) - X(0), Y(0) - Y(h), { 'stroke-width': 0.5 }); }
    pathEl(g, 's-ink', 2.4, { d: pathOf(pts) });
    const pk = circ(g, 'f-heat', X(3), Y(fn(3)), 4.5), pkT = txt(g, X(3) + 10, Y(fn(3)) - 10, 'top at x = 3', 'lb-xs tc-heat', 'start');
    const RX = 520, rows = [['3! = 6', 'tc-ice'], ['I₀ = 1', 'tc-ink'], ['I₁ = 1 × 1 = 1', 'tc-ink'], ['I₂ = 2 × 1 = 2', 'tc-ink'], ['I₃ = 3 × 2 = 6', 'tc-ink'], ['1-wide strips 5.994', 'tc-gold'], ['¼-wide strips 5.99995', 'tc-gold']];
    const rt = rows.map(([s, c], i) => txt(g, RX, 52 + i * 27, s, 'lb-s ' + c, 'start'));
    const R1 = ['The curve y = x³e⁻ˣ, out to infinity.', 'By rule (10), the area is 3! = 3 × 2 × 1 = 6.', 'Unrolling Iₙ = n × Iₙ₋₁ gives 1, 1, 2, 6.', 'Strips 1 wide, measured at their middles, add up to 5.994.', 'Strips 0.25 wide add up to 5.99995.'];
    const R2 = ['It rises to a hump at x = 3, then dies away.', 'No strips needed.', 'Each area is n times the one before.', 'The strips go out to x = 20, though past x = 14 they are too thin to see.', 'That is 6 to four decimal places ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        op(area, k <= 2 ? 1 : 0.35);
        op(s1, k === 3 ? e : 0); op(s2, k === 4 ? e : 0);
        op(pk, k === 0 ? 1 : 0.4); op(pkT, k === 0 ? 1 : 0);
        rt.forEach((r, i) => {
          let v = 0;
          if (i === 0) v = k >= 1 ? (k === 1 ? e : 1) : 0;
          else if (i <= 4) v = k >= 2 ? (k === 2 ? sm(S.t * 1.5 - (i - 1) * 0.9) : 1) : 0;
          else if (i === 5) v = k >= 3 ? (k === 3 ? e : 1) : 0;
          else v = k >= 4 ? e : 0;
          op(r, v);
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A9-m": {"steps": [[2, 2], [9, 44], [84, 133], [163, 165], [243, 245]], "acts": [{"turn": "A9m-n", "at": 0, "to": 2, "goal": 3.0}, {"turn": "A9m-n", "at": 3, "to": 50, "goal": 12.0}, {"turn": "A9m-n", "at": 81, "to": 136, "goal": 48.0}, {"press": "A9m-e1", "at": 165}, {"press": "A9m-c1", "at": 245}], "careful": 1},
    "fig-A9-s5": {"steps": [[91, 91], [92, 111], [204, 223], [300, 337]]},
    "fig-A9-s7": {"steps": [[2, 2], [7, 50], [85, 136], [163, 165]], "acts": [{"turn": "A9s7-b", "at": 0, "to": 2, "goal": 1.0}, {"turn": "A9s7-b", "at": 3, "to": 54, "goal": 3.0}, {"turn": "A9s7-b", "at": 81, "to": 140, "goal": 6.0}, {"press": "A9s7-k2", "at": 165}]},
    "fig-A9-s11": {"steps": [[2, 2], [2, 67], [83, 133], [163, 217], [243, 298], [323, 379]], "acts": [{"turn": "A9s11-n", "at": 0, "to": 2, "goal": 0.0}, {"turn": "A9s11-n", "at": 5, "to": 6, "goal": 1.0}, {"turn": "A9s11-n", "at": 83, "to": 84, "goal": 2.0}, {"turn": "A9s11-n", "at": 163, "to": 164, "goal": 3.0}, {"turn": "A9s11-n", "at": 243, "to": 244, "goal": 4.0}, {"turn": "A9s11-n", "at": 323, "to": 324, "goal": 5.0}], "careful": 1},
    "fig-A9-s12": {"steps": [[2, 2], [13, 24], [91, 102], [169, 192]], "acts": [{"turn": "A9s12-k", "at": 0, "to": 2, "goal": 1.0}, {"turn": "A9s12-k", "at": 3, "to": 34, "goal": 1.5}, {"turn": "A9s12-k", "at": 81, "to": 112, "goal": 2.0}, {"turn": "A9s12-k", "at": 161, "to": 200, "goal": 3.0}]},
    "fig-A9-e1": {"steps": [[83, 83], [84, 101], [172, 206], [288, 322], [405, 422], [505, 522]]},
    "fig-A9-e2": {"steps": [[79, 79], [80, 81], [188, 229], [292, 381], [421, 449]]},
    "fig-A9-e3": {"steps": [[83, 83], [84, 101], [176, 226], [296, 313], [405, 422]]}
  });
})();
