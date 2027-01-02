// The drawings of toolkit lesson A10, "Euler's sum, 1 + 1/16 + 1/81 + … = π⁴/90". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, X5, areaPath, arrowEl, axes, bracket, circ, fmt, fx, lerp, line, lineEl, mk, op, pathClip, pathEl, pathOf, pos, rectEl, sciN, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const PI = Math.PI, Z2 = PI * PI / 6, Z4 = Math.pow(PI, 4) / 90;
  const gapS = v => v >= 0.0001 ? v.toFixed(4) : sciN(v, 1);
  // two bars on one scale, for the main figure and example 2
  const A10bars = (g, X, rows) => rows.map(r => {
    rectEl(g, 'f-panel s-line', X(0), r.y, X(1.8) - X(0), r.h, { 'stroke-width': 1 });
    const segs = []; for (let i = 0; i < r.n; i++) segs.push(rectEl(g, i % 2 ? r.c2 : r.c1, X(0), r.y, 0, r.h));
    lineEl(g, 's-gold', 2.4, { x1: X(r.target), y1: r.y - 8, x2: X(r.target), y2: r.y + r.h + 8 });
    return { segs, ...r };
  });
  const setBars = (b, X, N, p) => { let s = 0; b.segs.forEach((r, i) => { const k = i + 1; if (k > N) { show(r, false); return; } show(r, true); const t = 1 / Math.pow(k, p); r.setAttribute('x', X(s).toFixed(2)); r.setAttribute('width', Math.max(0, X(s + t) - X(s) - (k > 1 ? 0.6 : 0)).toFixed(2)); s += t; }); return s; };

  /* fig-A10-m: two endless sums settling */
  addAnim('fig-A10-m', () => {
    const g = $('A10m-g'), sl = $('A10m-n'), out = $('A10m-no'), r1 = $('A10m-r1'), r2 = $('A10m-r2');
    const X = v => 100 + v / 1.8 * 520;
    const [top, bot] = A10bars(g, X, [{ y: 70, h: 26, n: 60, c1: 'f-ice', c2: 'f-ice-soft', target: Z2 }, { y: 150, h: 26, n: 60, c1: 'f-green', c2: 'f-green-soft', target: Z4 }]);
    txt(g, 90, 83, '1/k²', 'lb-mth', 'end'); txt(g, 90, 163, '1/k⁴', 'lb-mth', 'end');
    txt(g, X(Z2), 52, 'π²/6 = 1.6449', 'lb-xs tc-gold'); txt(g, X(Z4), 132, 'π⁴/90 = 1.0823', 'lb-xs tc-gold');
    txt(g, X(0.5), 108, '1', 'lb-xs'); txt(g, X(1.125), 108, '+¼', 'lb-xs'); txt(g, X(1.25 + 1 / 18), 108, '+1/9', 'lb-xs');
    txt(g, X(0.5), 188, '1', 'lb-xs'); txt(g, X(1.03125), 188, '+1/16', 'lb-xs');
    const gT = lineEl(g, 's-heat', 2, { 'stroke-dasharray': '4 3' }), gB = lineEl(g, 's-heat', 2, { 'stroke-dasharray': '4 3' });
    axes(g, { x0: X(0), x1: X(1.8), y0: 212, y1: 212, X, Y: v => v, xt: [[0, '0'], [0.5, '0.5'], [1, '1'], [1.5, '1.5']], yt: [] });
    const demoN = [1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 45, 60];
    let demo = !reduceMotion, di = 3, dd = 0, key = -1;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (demo) { dd += dt; if (dd > 1.7) { dd = 0; di = (di + 1) % demoN.length; sl.value = String(demoN[di]); } } },
      draw() {
        const N = Number(sl.value);
        if (N === key) return; key = N;
        setText(out, N + (N === 1 ? ' term' : ' terms'));
        const s2 = setBars(top, X, N, 2), s4 = setBars(bot, X, N, 4);
        line(gT, X(s2), 83, X(Z2), 83); line(gB, X(s4), 163, X(Z4), 163);
        setText(r1, N + (N === 1 ? ' term adds' : ' terms add') + ' up to ' + s2.toFixed(4) + ' (top) and ' + s4.toFixed(4) + ' (bottom).');
        setText(r2, 'Still to go, ' + gapS(Z2 - s2) + ' on top and ' + gapS(Z4 - s4) + ' below. The fourth powers settle much faster.');
      }
    };
  });

  /* fig-A10-s3: the slopes of sine and cosine from a turning wheel */
  addAnim('fig-A10-s3', () => {
    const g = $('A10s3-g'), r1 = $('A10s3-r1'), r2 = $('A10s3-r2');
    const CX = 150, CY = 140, R = 90, L = 62;
    lineEl(g, 's-line', 1, { x1: CX - R - 14, y1: CY, x2: CX + R + 14, y2: CY, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-line', 1, { x1: CX, y1: CY - R - 14, x2: CX, y2: CY + R + 14, 'stroke-dasharray': '3 4' });
    circ(g, 's-ink3', CX, CY, R, { fill: 'none', 'stroke-width': 1.5 }); circ(g, 'f-ink3', CX, CY, 3);
    const spoke = lineEl(g, 's-ink2', 2), hgt = lineEl(g, 's-ice', 2.4, { 'stroke-dasharray': '4 3' });
    const sq = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.2 }, g);
    const aUp = arrowEl(g, 'green', 1.8, 8), aSide = arrowEl(g, 'gold', 1.8, 8), aMove = arrowEl(g, 'heat', 2.6, 10);
    const pt = circ(g, 'f-ice', 0, 0, 5.5);
    txt(g, CX, 252, 'green arrow, the up part = cos x', 'lb-xs tc-green'); txt(g, CX, 267, 'gold arrow, the sideways part = −sin x', 'lb-xs tc-gold');
    // graphs
    const GX = x => 320 + x / (2 * PI) * 320, GY = v => 140 - v * 66;
    lineEl(g, 's-ink3', 1, { x1: GX(0), y1: GY(0), x2: GX(2 * PI) + 6, y2: GY(0) });
    lineEl(g, 's-ink3', 1, { x1: GX(0), y1: GY(1.15), x2: GX(0), y2: GY(-1.15) });
    [[PI / 2, 'π/2'], [PI, 'π'], [1.5 * PI, '3π/2'], [2 * PI, '2π']].forEach(([v, s]) => { lineEl(g, 's-ink3', 1, { x1: GX(v), y1: GY(0), x2: GX(v), y2: GY(0) + 4 }); txt(g, GX(v), GY(-1) + 18, s, 'lb-m'); });
    const ps = [], pc = []; for (let x = 0; x <= 2 * PI + 1e-9; x += 0.05) { ps.push([GX(x), GY(Math.sin(x))]); pc.push([GX(x), GY(Math.cos(x))]); }
    pathEl(g, 's-green', 1.6, { d: pathOf(pc), 'stroke-dasharray': '5 4' }); pathEl(g, 's-ice', 2.4, { d: pathOf(ps) });
    txt(g, GX(PI / 2), GY(1) - 14, 'sin x', 'lb-xs tc-ice'); txt(g, GX(2 * PI), GY(1) - 14, 'dashed, cos x', 'lb-xs tc-green', 'end');
    const tan = lineEl(g, 's-heat', 2.4), dS = circ(g, 'f-ice', 0, 0, 4.5), dC = circ(g, 'f-green', 0, 0, 4), vl = lineEl(g, 's-line', 1, { 'stroke-dasharray': '2 3' });
    let x = 0.8;
    return {
      step(dt) { x += 0.42 * dt; if (x > 2 * PI) x -= 2 * PI; },
      draw() {
        const c = Math.cos(x), s = Math.sin(x), px = CX + R * c, py = CY - R * s;
        line(spoke, CX, CY, px, py); line(hgt, px, CY, px, py); pos(pt, px, py);
        // motion direction (−sin, cos) in maths axes, so (−sin, −cos) on screen
        aMove.set(px, py, px - L * s, py - L * c);
        if (Math.abs(c) > 0.06) { show(aUp.g, true); aUp.set(px, py, px, py - L * c); } else show(aUp.g, false);
        if (Math.abs(s) > 0.06) { show(aSide.g, true); aSide.set(px, py, px - L * s, py); } else show(aSide.g, false);
        const k = 10, ux = -c, uy = s, vx = -s, vy = -c; // ux,uy along the spoke toward the centre; vx,vy along the motion
        sq.setAttribute('d', `M${(px + k * ux).toFixed(1)} ${(py + k * uy).toFixed(1)} L${(px + k * ux + k * vx).toFixed(1)} ${(py + k * uy + k * vy).toFixed(1)} L${(px + k * vx).toFixed(1)} ${(py + k * vy).toFixed(1)}`);
        const gx = GX(x), gy = GY(s), m = c * 66 / (320 / (2 * PI)), hw = 26 / Math.sqrt(1 + m * m);
        line(tan, gx - hw, gy + m * hw, gx + hw, gy - m * hw); pos(dS, gx, gy); pos(dC, gx, GY(c)); line(vl, gx, GY(-1.1), gx, GY(1.1));
        setText(r1, 'Angle x = ' + x.toFixed(2) + '. Height sin x = ' + fx(s, 3) + '.');
        setText(r2, 'The point moves at right angles to its spoke, so its height grows at the rate cos x = ' + fx(c, 3) + '.');
      }
    };
  });

  /* fig-A10-s6: sums of powers hugging the sine */
  addAnim('fig-A10-s6', () => {
    const g = $('A10s6-g'), sl = $('A10s6-n'), out = $('A10s6-no'), r1 = $('A10s6-r1'), r2 = $('A10s6-r2');
    const X = x => 60 + (x + 7) / 14 * 560, Y = v => 132 - v * 48;
    lineEl(g, 's-ink3', 1, { x1: X(-7), y1: Y(0), x2: X(7), y2: Y(0) }); lineEl(g, 's-ink3', 1, { x1: X(0), y1: Y(2), x2: X(0), y2: Y(-2) });
    [[-2 * PI, '−2π'], [-PI, '−π'], [PI, 'π'], [2 * PI, '2π']].forEach(([v, s]) => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: Y(0) - 4, x2: X(v), y2: Y(0) + 4 }); txt(g, X(v), Y(-2) + 14, s, 'lb-m'); });
    txt(g, X(0) + 6, Y(2) + 2, '2', 'lb-m', 'start'); txt(g, X(0) + 6, Y(-2) - 2, '−2', 'lb-m', 'start');
    const ps = []; for (let x = -7; x <= 7.0001; x += 0.05) ps.push([X(x), Y(Math.sin(x))]);
    pathEl(g, 's-ink', 2.6, { d: pathOf(ps) });
    const poly = pathEl(g, 's-heat', 2.4);
    txt(g, X(7), 22, 'white, sin x · orange, the sum of powers', 'lb-xs', 'end');
    const fct = k => { let p = 1; for (let i = 2; i <= k; i++) p *= i; return p; };
    const P = (x, n) => { let s = 0; for (let j = 0; j < n; j++) s += (j % 2 ? -1 : 1) * Math.pow(x, 2 * j + 1) / fct(2 * j + 1); return s; };
    const EXPR = ['x', 'x − x³/6', 'x − x³/6 + x⁵/120', 'x − x³/6 + x⁵/120 − x⁷/5,040', 'x − x³/6 + … + x⁹/362,880', 'x − x³/6 + … − x¹¹/39,916,800'];
    let demo = !reduceMotion, dd = 0, key = -1;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (demo) { dd += dt; if (dd > 2.6) { dd = 0; sl.value = String(Number(sl.value) % 6 + 1); } } },
      draw() {
        const n = Number(sl.value);
        if (n === key) return; key = n;
        setText(out, n + (n === 1 ? ' term' : ' terms'));
        const pts = []; for (let x = -7; x <= 7.0001; x += 0.04) pts.push([X(x), Y(P(x, n))]);
        poly.setAttribute('d', pathClip(pts, Y(2.4), Y(-2.4)));
        setText(r1, n + (n === 1 ? ' term, ' : ' terms, ') + EXPR[n - 1] + '.');
        setText(r2, 'At x = 1 this gives ' + P(1, n).toFixed(6) + ', against sin 1 = 0.841471. Each new term hugs the sine further out.');
      }
    };
  });

  /* fig-A10-s10: Euler's product hugging sin x / x */
  addAnim('fig-A10-s10', () => {
    const g = $('A10s10-g'), sl = $('A10s10-n'), out = $('A10s10-no'), r1 = $('A10s10-r1'), r2 = $('A10s10-r2');
    const X = x => 60 + (x + 11) / 22 * 560, Y = v => 196 - (v + 0.4) / 1.6 * 156;
    lineEl(g, 's-ink3', 1, { x1: X(-11), y1: Y(0), x2: X(11), y2: Y(0) }); lineEl(g, 's-ink3', 1, { x1: X(0), y1: Y(1.2), x2: X(0), y2: Y(-0.4) });
    txt(g, X(0) - 36, Y(1), '1', 'lb-m', 'end'); lineEl(g, 's-ink3', 1, { x1: X(0) - 30, y1: Y(1), x2: X(0) - 4, y2: Y(1), 'stroke-dasharray': '2 3' });
    [1, 2, 3].forEach(k => [-1, 1].forEach(sg => { const x = sg * k * PI; circ(g, 'f-green', X(x), Y(0), 4.5); txt(g, X(x), Y(-0.4) + 16, (sg < 0 ? '−' : '') + (k === 1 ? '' : k) + 'π', 'lb-m tc-green'); }));
    const ps = []; for (let x = -11; x <= 11.0001; x += 0.05) ps.push([X(x), Y(Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x)]);
    pathEl(g, 's-ink', 2.6, { d: pathOf(ps) });
    const prod = pathEl(g, 's-heat', 2.2);
    txt(g, X(11), 22, 'white, sin x ÷ x · orange, the product · green, the zeros', 'lb-xs', 'end');
    const LIST = [1, 2, 3, 5, 10, 30, 100, 1000];
    const P = (x, N) => { let p = 1; for (let k = 1; k <= N; k++) p *= 1 - x * x / (k * k * PI * PI); return p; };
    let demo = !reduceMotion, dd = 0, key = -1;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (demo) { dd += dt; if (dd > 2.4) { dd = 0; sl.value = String((Number(sl.value) + 1) % LIST.length); } } },
      draw() {
        const N = LIST[Number(sl.value)];
        if (N === key) return; key = N;
        setText(out, fmt(N) + (N === 1 ? ' factor' : ' factors'));
        const pts = []; for (let x = -11; x <= 11.0001; x += 0.05) pts.push([X(x), Y(P(x, N))]);
        prod.setAttribute('d', pathClip(pts, Y(1.3), Y(-0.48)));
        setText(r1, fmt(N) + (N === 1 ? ' factor.' : ' factors.'));
        setText(r2, 'At x = 1 the product gives ' + P(1, N).toFixed(5) + ', against sin 1 = 0.84147.');
      }
    };
  });

  /* fig-A10-s14: squaring a sum in a multiplication grid */
  addAnim('fig-A10-s14', () => {
    const g = $('A10s14-g'), r1 = $('A10s14-r1'), r2 = $('A10s14-r2');
    const S = stager('A10s14', 4, [4.6, 4.6, 7.2, 5.4]);
    const GX = 130, GY = 66, C = 50, LBL = ['1', '1/4', '1/9', '1/16'];
    LBL.forEach((s, i) => { txt(g, GX + C * i + C / 2, GY - 13, s, 'lb-m tc-ink'); txt(g, GX - 10, GY + C * i + C / 2, s, 'lb-m tc-ink', 'end'); });
    txt(g, GX + 4 * C + 14, GY - 13, '…', 'lb-m'); txt(g, GX - 22, GY + 4 * C + 10, '⋮', 'lb-m');
    txt(g, GX - 22, GY - 13, '×', 'lb-s');
    const cells = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const rc = rectEl(g, 'f-panel s-line', GX + C * c, GY + C * r, C, C, { 'stroke-width': 1 });
      const v = Math.pow((r + 1) * (c + 1), 2);
      txt(g, GX + C * c + C / 2, GY + C * r + C / 2, v === 1 ? '1' : '1/' + v, 'lb-m tc-ink');
      cells.push({ r, c, rc });
    }
    const PX = 380;
    const l1 = txt(g, PX, 96, '', 'lb-s', 'start'), l2 = txt(g, PX, 124, '', 'lb', 'start'), l3 = txt(g, PX, 150, '', 'lb', 'start');
    const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    const R1 = ['Multiply (1 + 1/4 + 1/9 + 1/16 + …) by itself in a grid.', 'The diagonal boxes are 1/k⁴.', 'Every other box pairs two different numbers.', 'So the square = (1 + 1/16 + 1/81 + …) + 2 × (sum over pairs).'];
    const R2 = ['Each box holds the number on top times the number at the side.', 'They add up to 1 + 1/16 + 1/81 + …, the sum we want.', 'Each pair shows up twice, once above the diagonal and once below.', 'That is equation (12).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, pi = Math.min(5, Math.floor(S.t / 1.1)), [pa, pb] = pairs[pi];
        cells.forEach(o => {
          let cls = 'f-panel s-line';
          if ((k === 1 || k === 3) && o.r === o.c) cls = 'f-gold-soft s-gold';
          if (k === 2 && ((o.r === pa && o.c === pb) || (o.r === pb && o.c === pa))) cls = 'f-violet-soft s-violet';
          if (k === 3 && o.r !== o.c) cls = 'f-violet-soft s-line';
          setAttr(o.rc, 'class', cls);
        });
        if (k === 0) { setText(l1, 'each box = top × side'); setText(l2, 'for example, 1/4 × 1/9 = 1/36'); setText(l3, ''); }
        else if (k === 1) { setText(l1, 'the diagonal boxes'); setText(l2, '1 + 1/16 + 1/81 + 1/256 + …'); setText(l3, 'the sum we want'); }
        else if (k === 2) { const a = LBL[pa], b = LBL[pb], v = Math.pow((pa + 1) * (pb + 1), 2); setText(l1, 'each pair, twice'); setText(l2, a + ' × ' + b + ' = 1/' + v); setText(l3, 'shows up in two boxes'); }
        else { setText(l1, 'square = diagonal + 2 × pairs'); setText(l2, '(1 + 1/4 + …)² = (1 + 1/16 + …)'); setText(l3, '+ 2 × (sum over pairs)'); }
        setAttr(l1, 'class', 'lb-s ' + (k === 1 ? 'tc-gold' : k === 2 ? 'tc-violet' : 'tc-ink'));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A10-e1: sin 0.5 from three terms */
  addAnim('fig-A10-e1', () => {
    const g = $('A10e1-g'), r1 = $('A10e1-r1'), r2 = $('A10e1-r2');
    const S = stager('A10e1', 5, [4.2, 4.4, 5, 5.6, 5], 'A10-ex1-w');
    const CX = 120, CY = 150, R = 96, X5 = 0.5, TRUE = Math.sin(0.5), E1 = 0.5, E2 = 0.5 - 0.125 / 6, E3 = E2 + 0.03125 / 120;
    lineEl(g, 's-line', 1, { x1: CX - R - 10, y1: CY, x2: CX + R + 10, y2: CY, 'stroke-dasharray': '3 4' });
    circ(g, 's-ink3', CX, CY, R, { fill: 'none', 'stroke-width': 1.5 });
    const px = CX + R * Math.cos(X5), py = CY - R * Math.sin(X5);
    lineEl(g, 's-ink2', 2, { x1: CX, y1: CY, x2: px, y2: py });
    pathEl(g, 's-ink2', 1.4, { d: `M${CX + 28} ${CY} A28 28 0 0 0 ${(CX + 28 * Math.cos(X5)).toFixed(1)} ${(CY - 28 * Math.sin(X5)).toFixed(1)}` });
    txt(g, CX + 46, CY - 10, '0.5', 'lb-m', 'start');
    lineEl(g, 's-ice', 2.6, { x1: px, y1: CY, x2: px, y2: py }); circ(g, 'f-ice', px, py, 5);
    lineEl(g, 's-ice', 1, { x1: px + 4, y1: (py + CY) / 2, x2: CX + R + 8, y2: (py + CY) / 2, 'stroke-dasharray': '2 3' });
    txt(g, CX + R + 12, (py + CY) / 2, 'sin 0.5', 'lb-xs tc-ice', 'start');
    // ruler A, 0.47 to 0.51
    const AX = 330, YA = v => 220 - (v - 0.47) / 0.04 * 160;
    const rA = mk('g', {}, g);
    lineEl(rA, 's-ink3', 1.4, { x1: AX, y1: YA(0.47), x2: AX, y2: YA(0.51) });
    [0.47, 0.48, 0.49, 0.5, 0.51].forEach(v => { lineEl(rA, 's-ink3', 1, { x1: AX - 5, y1: YA(v), x2: AX, y2: YA(v) }); txt(rA, AX - 9, YA(v), v.toFixed(2), 'lb-m', 'end'); });
    lineEl(rA, 's-green', 2.4, { x1: AX - 2, y1: YA(TRUE), x2: AX + 34, y2: YA(TRUE) });
    const tA = txt(rA, AX + 40, YA(TRUE), 'true 0.479426', 'lb-xs tc-green', 'start');
    const zoomBox = rectEl(rA, 's-violet', AX - 6, YA(0.4796), 12, YA(0.479) - YA(0.4796), { fill: 'none', 'stroke-width': 1.4 });
    const mA = mk('path', { class: 'f-heat' }, g), lA = txt(g, AX + 40, 0, '', 'lb-xs tc-heat', 'start');
    // ruler B, zoom 0.4790 to 0.4796
    const BX = 540, YB = v => 220 - (v - 0.479) / 0.0006 * 160;
    const rB = mk('g', {}, g);
    lineEl(rB, 's-ink3', 1.4, { x1: BX, y1: YB(0.479), x2: BX, y2: YB(0.4796) });
    [0.479, 0.4792, 0.4794, 0.4796].forEach(v => { lineEl(rB, 's-ink3', 1, { x1: BX - 5, y1: YB(v), x2: BX, y2: YB(v) }); txt(rB, BX - 9, YB(v), v.toFixed(4), 'lb-m', 'end'); });
    txt(rB, BX, 40, 'zoom ×100 on the violet box', 'lb-xs tc-violet');
    lineEl(rB, 's-green', 2.4, { x1: BX - 2, y1: YB(TRUE), x2: BX + 30, y2: YB(TRUE) });
    txt(rB, BX + 36, YB(TRUE) - 9, 'true 0.479426', 'lb-xs tc-green', 'start');
    const mB = mk('path', { class: 'f-heat' }, g), lB = txt(g, BX + 36, 0, '', 'lb-xs tc-heat', 'start');
    const tri = (x, y) => `M${x} ${y.toFixed(1)} L${x + 10} ${(y - 6).toFixed(1)} L${x + 10} ${(y + 6).toFixed(1)} Z`;
    const R1 = ['Find sin 0.5 with the first three terms of the series.', 'First term, x = 0.5.', 'Second term, x³/6 = 0.125 ÷ 6 = 0.020833.', 'Third term, x⁵/120 = 0.03125 ÷ 120 = 0.000260.', 'A calculator gives sin 0.5 = 0.479426.'];
    const R2 = ['The angle is 0.5 radians, about 28.6°.', 'That is a little too big.', '0.5 − 0.020833 = 0.479167, now a little too small.', '0.479167 + 0.000260 = 0.479427.', 'Three terms are off by only about 0.000001.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        show(rA, k >= 1); show(mA, k >= 1); show(lA, k >= 1);
        if (k >= 1) {
          const est = k === 1 ? E1 : k === 2 ? lerp(E1, E2, S.e(1.4)) : E2;
          const y = YA(est); mA.setAttribute('d', tri(AX + 2, y));
          let ly = y; if (Math.abs(y - YA(TRUE)) < 15) ly = YA(TRUE) + 15;
          lA.setAttribute('y', ly.toFixed(1)); setText(lA, k === 1 ? '1 term, 0.5' : '2 terms, 0.479167');
          op(zoomBox, k >= 3 ? 1 : 0);
        }
        show(rB, k >= 3); show(mB, k >= 3); show(lB, k >= 3);
        if (k >= 3) {
          const est = k === 3 ? lerp(E2, E3, S.e(1.6)) : E3, y = YB(est);
          mB.setAttribute('d', tri(BX + 2, y)); lB.setAttribute('y', (y + 10).toFixed(1));
          setText(lB, k === 3 && S.t < 1 ? '2 terms, 0.479167' : '3 terms, 0.479427');
          op(rB, k === 3 ? S.e(0.8) : 1);
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A10-e2: four terms of each sum */
  addAnim('fig-A10-e2', () => {
    const g = $('A10e2-g'), r1 = $('A10e2-r1'), r2 = $('A10e2-r2');
    const S = stager('A10e2', 6, [4, 5, 5, 5, 5, 5.6], 'A10-ex2-w');
    const X = v => 100 + v / 1.8 * 520;
    const [top, bot] = A10bars(g, X, [{ y: 70, h: 26, n: 5, c1: 'f-ice', c2: 'f-ice-soft', target: Z2 }, { y: 160, h: 26, n: 5, c1: 'f-green', c2: 'f-green-soft', target: Z4 }]);
    txt(g, 90, 83, '1/k²', 'lb-mth', 'end'); txt(g, 90, 173, '1/k⁴', 'lb-mth', 'end');
    txt(g, X(Z2), 54, 'π²/6 = 1.6449', 'lb-xs tc-gold'); txt(g, X(Z4) + 20, 144, 'π⁴/90 = 1.0823', 'lb-xs tc-gold', 'start');
    const sT = txt(g, X(0), 54, '', 'lb-s', 'start'), sB = txt(g, X(0), 144, '', 'lb-s', 'start');
    const bT = bracket(g, 's-heat', 'lb-xs tc-heat'), bB = bracket(g, 's-heat', 'lb-xs tc-heat');
    const ghostT = rectEl(g, 's-ice', 0, 70, 0, 26, { fill: 'none', 'stroke-width': 1.4, 'stroke-dasharray': '3 2' });
    axes(g, { x0: X(0), x1: X(1.8), y0: 226, y1: 226, X, Y: v => v, xt: [[0, '0'], [0.5, '0.5'], [1, '1'], [1.5, '1.5']], yt: [] });
    const S2 = [0, 1, 1.25, 1.25 + 1 / 9, 1.25 + 1 / 9 + 1 / 16], S4 = [0, 1, 1.0625, 1.0625 + 1 / 81, 1.0625 + 1 / 81 + 1 / 256];
    const R1 = ['Add the first 4 terms of each sum and compare with its target.', '1 + 1/4 + 1/9 + 1/16 = 1.4236.', 'π²/6 = 1.6449, so the gap is 0.2213.', '1 + 1/16 + 1/81 + 1/256 = 1.0788.', 'π⁴/90 = 1.0823, so the gap is only 0.0036.', 'The 5th terms are 1/25 = 0.04 and 1/625 = 0.0016.'];
    const R2 = ['Top, 1 over the squares. Bottom, 1 over the fourth powers.', 'The pieces shrink, but slowly.', 'That is about 13% of the whole, a big gap after 4 terms.', 'After the first piece, the rest are tiny.', 'That is about 0.3% of the whole.', 'Fourth powers shrink much faster, so that sum settles in a few terms.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const nT = k === 0 ? 0 : k === 1 ? Math.min(4, Math.floor(S.t * 1.4) + 1) : 4;
        const nB = k <= 2 ? 0 : k === 3 ? Math.min(4, Math.floor(S.t * 1.4) + 1) : 4;
        setBars(top, X, nT, 2); setBars(bot, X, nB, 4);
        setText(sT, nT ? nT + (nT === 1 ? ' term adds' : ' terms add') + ' to ' + S2[nT].toFixed(4) : '');
        setText(sB, nB ? nB + (nB === 1 ? ' term adds' : ' terms add') + ' to ' + S4[nB].toFixed(4) : '');
        show(bT.g, k >= 2); if (k >= 2) bT.set(X(S2[4]), X(Z2), 104, k === 5 ? 'next term 0.04' : 'gap 0.2213', true);
        show(bB.g, k >= 4); if (k >= 4) bB.set(X(S4[4]) - 6, X(Z4) + 6, 194, k === 5 ? 'next term 0.0016' : 'gap only 0.0036', true);
        show(ghostT, k === 5); if (k === 5) { ghostT.setAttribute('x', X(S2[4]).toFixed(1)); ghostT.setAttribute('width', (X(S2[4] + 0.04) - X(S2[4])).toFixed(1)); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A10-e3: six bars of π⁴/90 make π⁴/15 */
  addAnim('fig-A10-e3', () => {
    const g = $('A10e3-g'), r1 = $('A10e3-r1'), r2 = $('A10e3-r2');
    const S = stager('A10e3', 6, [4, 5, 4.6, 5.6, 4.8, 6], 'A10-ex3-w');
    const X = v => 70 + v / 7 * 540;
    const bars = []; for (let i = 0; i < 6; i++) bars.push(rectEl(g, i % 2 ? 'f-gold-soft s-gold' : 'f-gold s-gold', X(i * Z4), 70, X(Z4) - X(0), 24, { 'stroke-width': 1 }));
    axes(g, { x0: X(0), x1: X(7), y0: 100, y1: 100, X, Y: v => v, xt: [0, 1, 2, 3, 4, 5, 6, 7].map(v => [v, String(v)]), yt: [] });
    const l1 = txt(g, X(Z4 / 2), 56, 'π⁴/90 = 1.0823', 'lb-xs tc-gold'), l6 = txt(g, X(6 * Z4), 56, '6 × π⁴/90 = π⁴/15', 'lb-s tc-ink'), lv = txt(g, X(6 * Z4), 134, '= 6.4939', 'lb-xl');
    const chips = mk('g', {}, g);
    [['π = 3.14159', 150], ['π² = 9.8696', 340], ['π⁴ = 97.409', 530]].forEach(([s, x], i) => { rectEl(chips, 'f-panel s-line', x - 72, 136, 144, 30, { rx: 6, 'stroke-width': 1 }); txt(chips, x, 151, s, 'lb-s'); if (i) txt(chips, x - 95, 151, '→', 'lb-s tc-gold'); });
    const plot = mk('g', {}, g);
    const X2 = x => 70 + x / 14 * 540, Y2 = v => 248 - v / 1.5 * 84, fn = x => x < 1e-9 ? 0 : x * x * x / Math.expm1(x);
    const pts = []; for (let x = 0; x <= 14.0001; x += 0.05) pts.push([X2(x), Y2(fn(x))]);
    mk('path', { class: 'f-ice-soft', d: areaPath(pts, Y2(0)) }, plot);
    pathEl(plot, 's-ice', 2.4, { d: pathOf(pts) });
    lineEl(plot, 's-ink3', 1, { x1: X2(0), y1: Y2(0), x2: X2(14), y2: Y2(0) });
    [0, 2, 4, 6, 8, 10, 12, 14].forEach(v => txt(plot, X2(v), Y2(0) + 12, String(v), 'lb-m'));
    txt(plot, X2(4.6), Y2(0.42), 'area 6.4939', 'lb-s tc-ink');
    txt(plot, X2(14), 168, 'y = x³ ÷ (eˣ − 1)', 'lb-xs tc-ice', 'end');
    const R1 = ['One bar is 1 + 1/16 + 1/81 + … = π⁴/90.', 'π⁴ = 9.8696 × 9.8696 = 97.409.', 'π⁴/90 = 97.409 ÷ 90 = 1.08232.', '6 × π⁴/90 = π⁴/15.', 'π⁴/15 = 97.409 ÷ 15 = 6.4939.', 'The same number is the area under x³ ÷ (eˣ − 1).'];
    const R2 = ['Find six of them, as a fraction of π⁴ and as a decimal.', 'π squared is 9.8696, and squaring that gives π⁴.', 'That is the length of one bar.', 'Divide top and bottom by 6. Since 90 ÷ 6 = 15, six bars make π⁴/15.', 'Six bars laid end to end reach 6.4939.', 'Lesson 17 shows why. 4,000 thin strips give 6.4939 too ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        bars.forEach((b, i) => op(b, i === 0 ? (k >= 2 || k === 0 ? 1 : 0.25) : k >= 3 ? (k === 3 ? sm(S.t * 1.6 - i * 0.5) : 1) : 0));
        op(l1, k === 0 || k === 2 ? 1 : k >= 3 ? 0.6 : 0);
        op(l6, k >= 3 ? (k === 3 ? S.e(3.6) : 1) : 0); op(lv, k >= 4 ? (k === 4 ? S.e(0.8) : 1) : 0);
        show(chips, k === 1 || k === 2); op(chips, k === 1 ? S.e(0.8) : k === 2 ? 0.45 : 0);
        show(plot, k === 5); op(plot, k === 5 ? S.e(1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A10-m": {"steps": [[0, 0], [33, 35], [67, 69], [101, 103], [136, 138], [170, 172], [204, 206], [239, 241]]},
    "fig-A10-s3": {"steps": [[0, 0], [0, 37], [37, 112], [112, 186], [186, 261]], "careful": 1},
    "fig-A10-s6": {"steps": [[2, 2], [4, 6], [42, 44], [82, 84], [122, 124], [162, 164]], "acts": [{"turn": "A10s6-n", "at": 0, "to": 2, "goal": 1.0}, {"turn": "A10s6-n", "at": 3, "to": 8, "goal": 2.0}, {"turn": "A10s6-n", "at": 41, "to": 46, "goal": 3.0}, {"turn": "A10s6-n", "at": 81, "to": 86, "goal": 4.0}, {"turn": "A10s6-n", "at": 121, "to": 126, "goal": 5.0}, {"turn": "A10s6-n", "at": 161, "to": 166, "goal": 6.0}]},
    "fig-A10-s10": {"steps": [[2, 2], [4, 6], [42, 44], [82, 84], [122, 125], [162, 165]], "acts": [{"turn": "A10s10-n", "at": 0, "to": 2, "goal": 0.0}, {"turn": "A10s10-n", "at": 3, "to": 8, "goal": 1.0}, {"turn": "A10s10-n", "at": 41, "to": 46, "goal": 2.0}, {"turn": "A10s10-n", "at": 81, "to": 86, "goal": 3.0}, {"turn": "A10s10-n", "at": 121, "to": 126, "goal": 5.0}, {"turn": "A10s10-n", "at": 161, "to": 166, "goal": 7.0}]},
    "fig-A10-s14": {"steps": [[91, 91], [92, 93], [184, 295], [328, 329]]},
    "fig-A10-e1": {"steps": [[83, 83], [84, 85], [172, 201], [272, 305]]},
    "fig-A10-e2": {"steps": [[79, 79], [80, 124], [180, 181], [280, 324], [380, 382], [480, 482]]},
    "fig-A10-e3": {"steps": [[79, 79], [80, 97], [180, 181], [272, 345], [385, 402], [481, 502]]}
  });
})();
