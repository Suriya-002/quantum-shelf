// The drawings of toolkit lesson A8, "Slope by nudging". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, axes, circ, clear, lerp, line, lineEl, minus, mk, op, pathClip, pathEl, pos, pressed, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a straight segment through (x, y) with slope m, drawn between x = xa and x = xb, clipped to a plot band
  const A8seg = (X, Y, x, y, m, xa, xb, ymin, ymax) => pathClip([[X(xa), Y(y + m * (xa - x))], [X(xb), Y(y + m * (xb - x))]], ymin, ymax);
  const A8curve = (X, Y, f, xa, xb, ymin, ymax, n) => { const pts = []; const N = n || 200; for (let i = 0; i <= N; i++) { const x = xa + (xb - xa) * i / N; pts.push([X(x), Y(f(x))]); } return pathClip(pts, ymin, ymax); };

  /* fig-A8-m: a cutting line turning into the tangent as the nudge shrinks */
  addAnim('fig-A8-m', () => {
    const g = $('A8m-g'), r1 = $('A8m-r1'), r2 = $('A8m-r2');
    const btns = [$('A8m-b0'), $('A8m-b1')], sp = $('A8m-p'), po = $('A8m-po'), sd = $('A8m-d'), dout = $('A8m-do');
    const PX0 = 70, PX1 = 440, PY0 = 250, PY1 = 30;
    const MODES = [
      { f: x => x * x, d: x => 2 * x, x0: 0, x1: 4, y1: 16, xt: [0, 1, 2, 3, 4], yt: [0, 4, 8, 12, 16], name: 'y = x²', rule: '2x', smax: 8 },
      { f: x => Math.exp(x), d: x => Math.exp(x), x0: -1, x1: 3, y1: 20, xt: [-1, 0, 1, 2, 3], yt: [0, 5, 10, 15, 20], name: 'y = eˣ', rule: 'eˣ', smax: 25 }
    ];
    let mode = 0;
    const M = () => MODES[mode];
    const X = x => PX0 + (x - M().x0) / (M().x1 - M().x0) * (PX1 - PX0), Y = y => PY0 - y / M().y1 * (PY0 - PY1);
    const axG = mk('g', {}, g);
    const drawAxes = () => { clear(axG); axes(axG, { x0: PX0, x1: PX1, y0: PY0, y1: PY1, X, Y, xt: M().xt.map(v => [v, minus(String(v))]), yt: M().yt.map(v => [v, String(v)]), xl: 'x', xly: PY0 + 28 }); txt(axG, PX0 + 10, PY1 + 6, M().name, 'lb-mth', 'start'); };
    drawAxes();
    const curve = pathEl(g, 's-ice', 3), tang = pathEl(g, 's-green', 2, { 'stroke-dasharray': '7 5' }), sec = pathEl(g, 's-heat', 2.4);
    const run = lineEl(g, 's-violet', 2), rise = lineEl(g, 's-violet', 2);
    const runT = txt(g, 0, 0, 'run', 'lb-xs tc-violet'), riseT = txt(g, 0, 0, 'rise', 'lb-xs tc-violet', 'start');
    const pP = circ(g, 'f-ink', 0, 0, 5), pQ = circ(g, 'f-heat', 0, 0, 5);
    // slope bars on the right
    const BX = 476, BL = 150;
    txt(g, BX, 92, 'slope of the cutting line', 'lb-xs tc-heat', 'start');
    const barS = rectEl(g, 'f-heat', BX, 100, 10, 16, { rx: 3 }), valS = txt(g, BX, 108, '', 'lb-m', 'start');
    txt(g, BX, 148, 'slope of the tangent', 'lb-xs tc-green', 'start');
    const barT = rectEl(g, 'f-green', BX, 156, 10, 16, { rx: 3 }), valT = txt(g, BX, 164, '', 'lb-m', 'start');
    const gapT = txt(g, BX, 206, '', 'lb-xs', 'start');
    let t = 0, demo = !reduceMotion;
    const stopDemo = () => { demo = false; };
    sp.addEventListener('input', stopDemo); sd.addEventListener('input', stopDemo);
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); drawAxes(); sp.value = i === 0 ? '2' : '1'; }));
    return {
      step(dt) {
        t += dt;
        if (demo) { const c = t % 9; sd.value = String(Math.round(100 * (c < 7 ? sm(c / 7) : 1))); }
      },
      draw() {
        const m = M(), p = Number(sp.value);
        let d = 1.2 * Math.pow(10, -Number(sd.value) / 36);
        d = Math.min(d, m.x1 - p - 0.02);
        setText(po, p.toFixed(1)); setText(dout, d.toFixed(3));
        curve.setAttribute('d', A8curve(X, Y, m.f, m.x0, m.x1, PY1, PY0));
        const y0 = m.f(p), y1 = m.f(p + d), s = (y1 - y0) / d, tn = m.d(p);
        tang.setAttribute('d', A8seg(X, Y, p, y0, tn, Math.max(m.x0, p - 1.6), Math.min(m.x1, p + 1.6), PY1, PY0));
        sec.setAttribute('d', A8seg(X, Y, p, y0, s, Math.max(m.x0, p - 0.7), Math.min(m.x1, p + d + 0.7), PY1, PY0));
        const xp = X(p), yp = Y(y0), xq = X(p + d), yq = Y(y1);
        line(run, xp, yp, xq, yp); line(rise, xq, yp, xq, yq);
        pos(pP, xp, yp); pos(pQ, xq, yq);
        show(runT, xq - xp > 34); runT.setAttribute('x', ((xp + xq) / 2).toFixed(1)); runT.setAttribute('y', (yp > PY0 - 24 ? yp - 10 : yp + 12).toFixed(1));
        show(riseT, yp - yq > 22); riseT.setAttribute('x', (xq + 6).toFixed(1)); riseT.setAttribute('y', ((yp + yq) / 2).toFixed(1));
        const LS = Math.min(1, s / m.smax) * BL, LT = Math.min(1, tn / m.smax) * BL;
        barS.setAttribute('width', Math.max(2, LS).toFixed(1)); barT.setAttribute('width', Math.max(2, LT).toFixed(1));
        valS.setAttribute('x', (BX + LS + 8).toFixed(1)); valT.setAttribute('x', (BX + LT + 8).toFixed(1));
        setText(valS, s.toFixed(2)); setText(valT, tn.toFixed(2));
        setText(gapT, 'difference ' + (s - tn).toFixed(3));
        setText(r1, 'A nudge of ' + d.toFixed(3) + ' gives slope ' + s.toFixed(2) + '.');
        setText(r2, 'The tangent at x = ' + p.toFixed(1) + ' has slope ' + tn.toFixed(2) + ', which is ' + m.rule + '. ' + (Math.abs(s - tn) < 0.005 ? 'They now agree to 2 decimal places.' : 'Shrink the nudge and the two agree.'));
      }
    };
  });

  /* fig-A8-s3: a growing square, the slope of x² */
  addAnim('fig-A8-s3', () => {
    const g = $('A8s3-g'), r1 = $('A8s3-r1'), r2 = $('A8s3-r2');
    const S = stager('A8s3', 4, [4.2, 4.6, 5.2, 7.4]);
    const U = 50, SX = 110, SB = 236, SIDE = 3 * U, ST = SB - SIDE;
    rectEl(g, 'f-ice-soft s-ice', SX, ST, SIDE, SIDE, { 'stroke-width': 1.6 });
    txt(g, SX + SIDE / 2, ST + SIDE / 2, 'x²', 'lb-mth').setAttribute('style', 'font-size:24px');
    const rs = rectEl(g, 'f-gold-soft s-gold', 0, 0, 0, 0, { 'stroke-width': 1.4 }), ts = rectEl(g, 'f-gold-soft s-gold', 0, 0, 0, 0, { 'stroke-width': 1.4 }), cn = rectEl(g, 'f-heat-soft s-heat', 0, 0, 0, 0, { 'stroke-width': 1.4 });
    const rsT = txt(g, 0, 0, 'xδ', 'lb-xs'), tsT = txt(g, 0, 0, 'xδ', 'lb-xs'), cnT = txt(g, 0, 0, 'δ²', 'lb-xs tc-heat');
    txt(g, SX + SIDE / 2, SB + 16, 'x', 'lb-mth'); txt(g, SX - 12, ST + SIDE / 2, 'x', 'lb-mth', 'end');
    const dB = txt(g, 0, SB + 16, 'δ', 'lb-mth'), dL = txt(g, SX - 12, 0, 'δ', 'lb-mth', 'end');
    const EX = 372, L = [txt(g, EX, 72, 'old area = x² = 9', 'lb-mth', 'start'), txt(g, EX, 106, 'new area = (x + δ)²', 'lb-mth', 'start'), txt(g, EX, 140, 'change = 2xδ + δ²', 'lb-mth', 'start'), txt(g, EX, 174, 'change ÷ δ = 2x + δ', 'lb-mth', 'start'), txt(g, EX, 208, '', 'lb-mth tc-green', 'start')];
    const R1 = ['A square of side x has area x².', 'Nudge the side to x + δ.', 'Change in area = 2xδ + δ².', 'Now make the nudge tiny.'];
    const R2 = ['Here x = 3, so the area is 9.', 'The area grows by two strips, each x × δ, and a tiny corner δ × δ.', 'Divide by the nudge δ to get the slope, 2x + δ. Here that is 6 + 0.6 = 6.6.', 'The corner shrinks far faster than the strips, and the slope settles at 2x = 6.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const d = k === 0 ? 0 : k === 1 ? 0.6 * S.e(1.2) : k === 2 ? 0.6 : 0.6 * Math.pow(0.02 / 0.6, sm(S.t / 4.5));
        const dp = d * U;
        rs.setAttribute('x', SX + SIDE); rs.setAttribute('y', ST); rs.setAttribute('width', dp.toFixed(1)); rs.setAttribute('height', SIDE);
        ts.setAttribute('x', SX); ts.setAttribute('y', (ST - dp).toFixed(1)); ts.setAttribute('width', SIDE); ts.setAttribute('height', dp.toFixed(1));
        cn.setAttribute('x', SX + SIDE); cn.setAttribute('y', (ST - dp).toFixed(1)); cn.setAttribute('width', dp.toFixed(1)); cn.setAttribute('height', dp.toFixed(1));
        [rs, ts, cn].forEach(r => show(r, dp > 0.3));
        show(rsT, dp >= 16); rsT.setAttribute('x', (SX + SIDE + dp / 2).toFixed(1)); rsT.setAttribute('y', ST + SIDE / 2);
        show(tsT, dp >= 16); tsT.setAttribute('x', SX + SIDE / 2); tsT.setAttribute('y', (ST - dp / 2).toFixed(1));
        show(cnT, dp >= 22); cnT.setAttribute('x', (SX + SIDE + dp / 2).toFixed(1)); cnT.setAttribute('y', (ST - dp / 2).toFixed(1));
        show(dB, dp >= 10); dB.setAttribute('x', (SX + SIDE + dp / 2).toFixed(1));
        show(dL, dp >= 10); dL.setAttribute('y', (ST - dp / 2).toFixed(1));
        L.forEach((e, i) => show(e, i === 0 || (i === 1 && k >= 1) || ((i === 2 || i === 3) && k >= 2) || (i === 4 && k === 3)));
        if (k === 3) setText(L[4], d <= 0.021 ? 'δ tiny → slope = 2x = 6' : 'δ = ' + d.toFixed(2) + ' → slope ' + (6 + d).toFixed(2));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A8-s4: a growing cube, the slope of x³ */
  addAnim('fig-A8-s4', () => {
    const g = $('A8s4-g'), r1 = $('A8s4-r1'), r2 = $('A8s4-r2');
    const S = stager('A8s4', 4, [4.2, 4.8, 5.2, 6.2]);
    const s = 26, OX = 200, OY = 134, A = 3, D = 0.6;
    const P = (x, y, z) => [OX + (x - z) * 0.866 * s, OY + (x + z) * 0.5 * s - y * s];
    const poly = pts => pts.map(q => { const p = P(q[0], q[1], q[2]); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    const box = (cls, sh) => {
      const gr = mk('g', {}, g);
      const fR = mk('polygon', { class: cls, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gr), oR = mk('polygon', { class: 'f-ink', opacity: sh * 0.5 }, gr);
      const fF = mk('polygon', { class: cls, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gr), oF = mk('polygon', { class: 'f-ink', opacity: sh }, gr);
      const fT = mk('polygon', { class: cls, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gr);
      return { g: gr, set(x0, x1, y0, y1, z0, z1) {
        const R = poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]), F = poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]), T = poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]);
        fR.setAttribute('points', R); oR.setAttribute('points', R); fF.setAttribute('points', F); oF.setAttribute('points', F); fT.setAttribute('points', T);
      } };
    };
    const cube = box('f-ice-soft s-ice', 0.14); cube.set(0, A, 0, A, 0, A);
    const cubeT = txt(g, P(1.5, 1.5, A)[0], P(1.5, 1.5, A)[1], 'x³', 'lb-mth'); cubeT.setAttribute('style', 'font-size:24px');
    const slabs = [box('f-gold-soft s-gold', 0.12), box('f-gold-soft s-gold', 0.12), box('f-gold-soft s-gold', 0.12)];
    const slabT = [txt(g, 0, 0, 'x²δ', 'lb-xs'), txt(g, 0, 0, 'x²δ', 'lb-xs'), txt(g, 0, 0, 'x²δ', 'lb-xs')];
    const rods = [box('f-heat-soft s-heat', 0.12), box('f-heat-soft s-heat', 0.12), box('f-heat-soft s-heat', 0.12)];
    const corner = box('f-heat-soft s-heat', 0.12);
    const EX = 372, L = [txt(g, EX, 70, 'old volume = x³ = 27', 'lb-mth', 'start'), txt(g, EX, 104, '3 slabs = 3 × x²δ', 'lb-mth tc-gold', 'start'), txt(g, EX, 138, '3 rods = 3 × xδ²', 'lb-mth tc-heat', 'start'), txt(g, EX, 172, 'corner = δ³', 'lb-mth tc-heat', 'start'), txt(g, EX, 206, 'change ÷ δ → 3x² = 27', 'lb-mth tc-green', 'start')];
    const R1 = ['A cube of side x has volume x³.', 'Nudge every side to x + δ.', 'Three thin rods and a tiny corner fill the gaps.', 'Change ≈ 3 × x² × δ.'];
    const R2 = ['Here x = 3, so the volume is 27.', 'The cube gains three flat slabs, each x × x × δ.', 'Their volumes, 3xδ² + δ³, have δ² or δ³ in them, so they shrink away much faster than the slabs.', 'Divide by δ, so the slope of x³ is 3x², which is 27 at x = 3.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const gp = k === 0 ? 1.0 : k === 1 ? lerp(1.0, 0.35, S.e(1.4)) : 0.35;
        const a = A + gp, b = A + gp + D;
        slabs[0].set(0, A, a, b, 0, A); slabs[1].set(a, b, 0, A, 0, A); slabs[2].set(0, A, 0, A, a, b);
        const c0 = P(1.5, b, 1.5), c1 = P(b, 1.5, 1.5), c2 = P(1.5, 1.5, b);
        [[c0], [c1], [c2]].forEach(([c], i) => { slabT[i].setAttribute('x', c[0].toFixed(1)); slabT[i].setAttribute('y', c[1].toFixed(1)); });
        rods[0].set(a, b, a, b, 0, A); rods[1].set(0, A, a, b, a, b); rods[2].set(a, b, 0, A, a, b); corner.set(a, b, a, b, a, b);
        const so = k === 0 ? 0 : k === 1 ? S.e(1.0) : 1, ro = k >= 2 ? (k === 2 ? S.e(1.0) : 1) : 0;
        slabs.forEach(o => { show(o.g, so > 0.01); op(o.g, so); }); slabT.forEach(o => op(o, so));
        rods.forEach(o => { show(o.g, ro > 0.01); op(o.g, ro); }); show(corner.g, ro > 0.01); op(corner.g, ro);
        op(cubeT, 1 - so);
        L.forEach((e, i) => show(e, i === 0 || (i === 1 && k >= 1) || ((i === 2 || i === 3) && k >= 2) || (i === 4 && k === 3)));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A8-s9: a growing rectangle, the product rule */
  addAnim('fig-A8-s9', () => {
    const g = $('A8s9-g'), r1 = $('A8s9-r1'), r2 = $('A8s9-r2');
    const S = stager('A8s9', 4, [4.2, 4.8, 5.2, 7]);
    const U = 40, RX = 90, RB = 230, W = 4 * U, H = 2.5 * U, RT = RB - H;
    rectEl(g, 'f-ice-soft s-ice', RX, RT, W, H, { 'stroke-width': 1.6 });
    txt(g, RX + W / 2, RT + H / 2, 'u × v', 'lb-mth');
    const rs = rectEl(g, 'f-gold-soft s-gold', 0, 0, 0, 0, { 'stroke-width': 1.4 }), ts = rectEl(g, 'f-gold-soft s-gold', 0, 0, 0, 0, { 'stroke-width': 1.4 }), cn = rectEl(g, 'f-heat-soft s-heat', 0, 0, 0, 0, { 'stroke-width': 1.4 });
    const rsT = txt(g, 0, 0, 'v δu', 'lb-xs'), tsT = txt(g, 0, 0, 'u δv', 'lb-xs'), cnT = txt(g, 0, 0, 'δu δv', 'lb-xs tc-heat');
    txt(g, RX + W / 2, RB + 16, 'u', 'lb-mth'); txt(g, RX - 12, RT + H / 2, 'v', 'lb-mth', 'end');
    const dB = txt(g, 0, RB + 16, 'δu', 'lb-mth'), dL = txt(g, RX - 12, 0, 'δv', 'lb-mth', 'end');
    const EX = 352, L = [txt(g, EX, 72, 'old area = u × v', 'lb-mth', 'start'), txt(g, EX, 108, 'gain = u δv + v δu + δu δv', 'lb-mth', 'start'), txt(g, EX, 144, '÷ δ → u (δv ÷ δ) + v (δu ÷ δ)', 'lb-mth', 'start'), txt(g, EX, 180, '(uv)′ = u′v + uv′', 'lb-mth tc-green', 'start')];
    const R1 = ['A rectangle with sides u and v has area u × v.', 'Nudge x. Side u grows by δu and side v grows by δv.', 'Divide the gain by the nudge δ.', 'So (uv)′ = u′v + uv′.'];
    const R2 = ['Both sides depend on x, so a nudge in x changes both.', 'The area gains a strip u × δv, a strip v × δu, and a tiny corner δu × δv.', 'The strips give u × (δv ÷ δ) and v × (δu ÷ δ). The corner has two tiny bits multiplied, so it shrinks away.', 'δu ÷ δ is the slope of u and δv ÷ δ is the slope of v. Watch the corner vanish as the nudge shrinks.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const f = k === 0 ? 0 : k === 1 ? S.e(1.2) : k === 2 ? 1 : Math.pow(0.04, sm(S.t / 4.5));
        const du = 0.8 * U * f, dv = 0.6 * U * f;
        rs.setAttribute('x', RX + W); rs.setAttribute('y', RT); rs.setAttribute('width', du.toFixed(1)); rs.setAttribute('height', H);
        ts.setAttribute('x', RX); ts.setAttribute('y', (RT - dv).toFixed(1)); ts.setAttribute('width', W); ts.setAttribute('height', dv.toFixed(1));
        cn.setAttribute('x', RX + W); cn.setAttribute('y', (RT - dv).toFixed(1)); cn.setAttribute('width', du.toFixed(1)); cn.setAttribute('height', dv.toFixed(1));
        [rs, ts, cn].forEach(r => show(r, f > 0.01));
        show(rsT, du >= 26); rsT.setAttribute('x', (RX + W + du / 2).toFixed(1)); rsT.setAttribute('y', RT + H / 2);
        show(tsT, dv >= 14); tsT.setAttribute('x', RX + W / 2); tsT.setAttribute('y', (RT - dv / 2).toFixed(1));
        show(cnT, du >= 26 && dv >= 14); cnT.setAttribute('x', (RX + W + du / 2).toFixed(1)); cnT.setAttribute('y', (RT - dv - 12).toFixed(1));
        show(dB, du >= 14); dB.setAttribute('x', (RX + W + du / 2).toFixed(1));
        show(dL, dv >= 12); dL.setAttribute('y', (RT - dv / 2).toFixed(1));
        L.forEach((e, i) => show(e, i === 0 || (i === 1 && k >= 1) || (i === 2 && k >= 2) || (i === 3 && k === 3)));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A8-s12: walking over a hilltop */
  addAnim('fig-A8-s12', () => {
    const g = $('A8s12-g'), r1 = $('A8s12-r1'), r2 = $('A8s12-r2'), sl = $('A8s12-x'), out = $('A8s12-xo');
    const X = x => 140 + x * 100, Y = y => 222 - y * 42, f = x => 4 * x - x * x, df = x => 4 - 2 * x;
    axes(g, { x0: 140, x1: 560, y0: 222, y1: 40, X, Y, xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4']], yt: [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4']], xl: 'x', xly: 250 });
    txt(g, 150, 46, 'y = x(4 − x)', 'lb-mth', 'start');
    pathEl(g, 's-ice', 3).setAttribute('d', A8curve(X, Y, f, 0, 4, 30, 222));
    lineEl(g, 's-line', 1, { x1: X(2), y1: Y(4) - 16, x2: X(2), y2: 222, 'stroke-dasharray': '3 4' });
    const tl = pathEl(g, 's-violet', 3), dot = circ(g, 'f-ink', 0, 0, 6.5), lab = txt(g, 0, 0, '', 'lb-s');
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) sl.value = String((2 + 1.6 * Math.sin(0.55 * t)).toFixed(2)); },
      draw() {
        const x = Number(sl.value), y = f(x), m = df(x), flat = Math.abs(m) < 0.06;
        setText(out, x.toFixed(2));
        const ux = 100, uy = -42 * m, L = Math.hypot(ux, uy), hx = 70 * ux / L, hy = 70 * uy / L;
        tl.setAttribute('d', `M${(X(x) - hx).toFixed(1)} ${(Y(y) - hy).toFixed(1)} L${(X(x) + hx).toFixed(1)} ${(Y(y) + hy).toFixed(1)}`);
        setAttr(tl, 'class', flat ? 's-green' : m > 0 ? 's-violet' : 's-heat');
        pos(dot, X(x), Y(y));
        setText(lab, 'slope ' + minus((flat ? 0 : m).toFixed(2)));
        setAttr(lab, 'class', 'lb-s ' + (flat ? 'tc-green' : m > 0 ? 'tc-violet' : 'tc-heat'));
        lab.setAttribute('x', (X(x) + (flat ? 0 : m > 0 ? 48 : -48)).toFixed(1)); lab.setAttribute('y', (Y(y) + (flat ? -24 : 26)).toFixed(1));
        if (flat) setText(r1, 'At x = ' + x.toFixed(2) + ' the slope is 0. You are at the top.');
        else setText(r1, 'At x = ' + x.toFixed(2) + ' the slope is 4 − 2x = ' + minus(m.toFixed(2)) + ', going ' + (m > 0 ? 'uphill.' : 'downhill.'));
        setText(r2, 'At the very top, x = 2, the ground is flat for a moment, so the slope is 0.');
      }
    };
  });

  /* fig-A8-e1: zoom in on y = x² at x = 3 */
  addAnim('fig-A8-e1', () => {
    const g = $('A8e1-g'), r1 = $('A8e1-r1'), r2 = $('A8e1-r2');
    const S = stager('A8e1', 6, [4.2, 4.2, 5.4, 5.4, 5.4, 6], 'A8-ex1-w');
    const PX0 = 60, PX1 = 420, PY0 = 236, PY1 = 30, XC = 3, YC = 9;
    rectEl(g, 'f-panel s-line', PX0, PY1, PX1 - PX0, PY0 - PY1, { 'stroke-width': 1 });
    const curve = pathEl(g, 's-ice', 3), tang = pathEl(g, 's-green', 2.2, { 'stroke-dasharray': '7 5' }), sec = pathEl(g, 's-heat', 2.4);
    const run = lineEl(g, 's-violet', 2), rise = lineEl(g, 's-violet', 2);
    const runT = txt(g, 0, 0, '', 'lb-xs tc-violet'), riseT = txt(g, 0, 0, '', 'lb-xs tc-violet', 'start');
    const pP = circ(g, 'f-ink', 0, 0, 5), pQ = circ(g, 'f-heat', 0, 0, 4.5);
    const pLab = txt(g, 0, 0, '(3, 9)', 'lb-xs', 'end');
    const eL = txt(g, PX0, PY0 + 14, '', 'lb-m', 'start'), eR = txt(g, PX1, PY0 + 14, '', 'lb-m', 'end'), eC = txt(g, (PX0 + PX1) / 2, PY0 + 14, '3', 'lb-m');
    const zoom = txt(g, PX1 - 8, PY0 - 12, '', 'lb-xs', 'end');
    const tanLab = txt(g, 0, 0, 'slope 6', 'lb-xs tc-green', 'start');
    txt(g, PX0 + 8, PY1 + 14, 'y = x²', 'lb-mth', 'start');
    // the nudge table
    txt(g, 452, 64, 'nudge → slope', 'lb-xs', 'start');
    const rows = [['0.1', '6.1'], ['0.01', '6.01'], ['0.001', '6.001']].map(([a, b], i) => txt(g, 452, 96 + i * 30, a + ' → ' + b, 'lb-m tc-heat', 'start'));
    const last = txt(g, 452, 186, 'tiny → 6', 'lb-m tc-green', 'start');
    const WS = [1.6, 1.6, 0.16, 0.016, 0.0016, 1.6], DS = [0, 0, 0.1, 0.01, 0.001, 0];
    const RUNS = ['', '', 'run 0.1', 'run 0.01', 'run 0.001', ''], RISES = ['', '', 'rise 0.61', 'rise 0.0601', 'rise 0.006001', ''];
    const ZOOM = ['zoom ×1', 'zoom ×1', 'zoom ×10', 'zoom ×100', 'zoom ×1,000', 'zoom ×1'];
    const dec = w => w >= 1 ? 1 : w >= 0.1 ? 2 : w >= 0.01 ? 3 : 4;
    const DUR = [4.2, 4.2, 5.4, 5.4, 5.4, 6];
    let lw = Math.log(1.6), lastMs = null;
    const R1 = ['The curve y = x², and the point x = 3, where y = 9.', 'Start at x = 3, where y = 3² = 9.', 'A nudge of 0.1 gives rise 0.61, so slope 6.1.', 'A nudge of 0.01 gives rise 0.0601, so slope 6.01.', 'A nudge of 0.001 gives rise 0.006001, so slope 6.001.', 'The slopes settle at 6, which is 2 × 3.'];
    const R2 = ['Find the slope there by nudging.', 'The dot marks the point. Each stage steps a little to the right of it.', '3.1² = 9.61, and 0.61 ÷ 0.1 = 6.1. The view is zoomed in 10 times.', 'Zoomed in 100 times, the curve already looks almost straight.', 'Zoomed in 1,000 times, the cutting line and the curve can’t be told apart.', 'The green tangent touches the curve at x = 3 with slope 6, as rule (4) says.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const ms = Drawings.clock, ddt = lastMs === null ? 0 : Math.min(0.05, (ms - lastMs) / 1000); lastMs = ms;
        const target = Math.log(WS[S.k]);
        if (S.t >= DUR[S.k] - 1e-9) lw = target; else lw += (target - lw) * Math.min(1, ddt * 3.2);
        const k = S.k, w = Math.exp(lw), h = 6.2 * w, d = DS[k];
        const X = x => PX0 + (x - (XC - w)) / (2 * w) * (PX1 - PX0), Y = y => PY0 - (y - (YC - h)) / (2 * h) * (PY0 - PY1);
        curve.setAttribute('d', A8curve(X, Y, x => x * x, XC - w, XC + w, PY1, PY0));
        const xp = X(XC), yp = Y(YC);
        pos(pP, xp, yp); pLab.setAttribute('x', (xp - 10).toFixed(1)); pLab.setAttribute('y', (yp - 14).toFixed(1));
        const on = d > 0 && Math.abs(Math.log(WS[k]) - lw) < 0.25;
        show(sec, on); show(run, on); show(rise, on); show(pQ, on); show(runT, on); show(riseT, on);
        if (on) {
          const y1 = (XC + d) * (XC + d), s = (y1 - YC) / d;
          sec.setAttribute('d', A8seg(X, Y, XC, YC, s, XC - 0.75 * w, Math.min(XC + w, XC + d + 0.45 * w), PY1, PY0));
          const xq = X(XC + d), yq = Y(y1);
          line(run, xp, yp, xq, yp); line(rise, xq, yp, xq, yq); pos(pQ, xq, yq);
          setText(runT, RUNS[k]); runT.setAttribute('x', ((xp + xq) / 2).toFixed(1)); runT.setAttribute('y', (yp + 13).toFixed(1));
          setText(riseT, RISES[k]); riseT.setAttribute('x', (xq + 6).toFixed(1)); riseT.setAttribute('y', ((yp + yq) / 2).toFixed(1));
        }
        show(tang, k === 5); show(tanLab, k === 5);
        if (k === 5) { tang.setAttribute('d', A8seg(X, Y, XC, YC, 6, XC - w, XC + w, PY1, PY0)); tanLab.setAttribute('x', (X(XC + 0.5 * w) + 10).toFixed(1)); tanLab.setAttribute('y', (Y(YC + 6 * 0.5 * w) + 26).toFixed(1)); op(tanLab, S.e(0.8)); op(tang, S.e(0.8)); }
        const dd = dec(w);
        setText(eL, (XC - w).toFixed(dd)); setText(eR, (XC + w).toFixed(dd)); setText(zoom, ZOOM[k]);
        rows.forEach((r, i) => op(r, k >= i + 2 ? (k === i + 2 ? S.e(0.8) : 1) : 0));
        op(last, k === 5 ? S.e(0.8) : 0);
        op(eC, 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A8-e2: eˣ climbs as steeply as it is high */
  addAnim('fig-A8-e2', () => {
    const g = $('A8e2-g'), r1 = $('A8e2-r1'), r2 = $('A8e2-r2');
    const S = stager('A8e2', 5, [4.2, 5, 5.2, 5, 9], 'A8-ex2-w');
    const X = x => 60 + (x + 1) / 3.4 * 360, Y = y => 236 - y / 11 * 200;
    axes(g, { x0: 60, x1: 420, y0: 236, y1: 30, X, Y, xt: [[-1, '−1'], [0, '0'], [1, '1'], [2, '2']], yt: [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10']], xl: 'x', xly: 262 });
    txt(g, 72, 40, 'y = eˣ', 'lb-mth', 'start');
    pathEl(g, 's-ice', 3).setAttribute('d', A8curve(X, Y, Math.exp, -1, 2.4, 30, 236));
    const hBar = lineEl(g, 's-violet', 3), tan = pathEl(g, 's-green', 2, { 'stroke-dasharray': '7 5' });
    const runL = lineEl(g, 's-green', 2), riseL = lineEl(g, 's-green', 3);
    const dot = circ(g, 'f-ink', 0, 0, 5.5);
    const hT = txt(g, 0, 0, '', 'lb-xs tc-violet', 'start'), rT = txt(g, 0, 0, '', 'lb-xs tc-green', 'start'), runT = txt(g, 0, 0, 'run 1', 'lb-xs tc-green', 'start');
    const P1 = txt(g, 452, 70, 'rule  e¹ = 2.71828', 'lb-m tc-green', 'start'), P2 = txt(g, 452, 100, 'nudge 0.001 → 2.71964', 'lb-m tc-heat', 'start'), P3 = txt(g, 452, 130, 'they agree to 0.05%', 'lb-xs', 'start');
    const live1 = txt(g, 452, 176, '', 'lb-m tc-violet', 'start'), live2 = txt(g, 452, 204, '', 'lb-m tc-green', 'start');
    const R1 = ['The curve y = eˣ.', 'Rule (8) gives slope e¹ = 2.718 at x = 1.', 'Nudge 0.001, so the rise is 0.00271964 and the slope is 2.71964.', '2.7196 against 2.7183, which agree to 0.05%.', ''];
    const R2 = ['Find its slope at x = 1.', 'The green tangent touches the curve there. Over a run of 1 it rises 2.718.', 'e raised to 1.001 is 2.72100147, and e is 2.71828183.', 'A smaller nudge would agree even better.', 'For eˣ the slope always equals the height. The violet bar and the green rise stay the same length.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const xp = k === 4 ? 0.5 + 0.8 * Math.sin(0.75 * S.t - 0.6) : 1, yp = Math.exp(xp);
        pos(dot, X(xp), Y(yp));
        line(hBar, X(xp), Y(0), X(xp), Y(yp)); show(hBar, k >= 1); show(hT, k >= 1);
        setText(hT, 'height ' + yp.toFixed(k === 4 ? 2 : 3)); hT.setAttribute('x', (X(xp) + 8).toFixed(1)); hT.setAttribute('y', Y(yp / 2).toFixed(1));
        const on = k >= 1;
        show(tan, on); show(runL, on); show(riseL, on); show(rT, on); show(runT, on);
        if (on) {
          tan.setAttribute('d', A8seg(X, Y, xp, yp, yp, Math.max(-1, xp - 0.9), Math.min(2.4, xp + 1.3), 30, 236));
          line(runL, X(xp), Y(yp), X(xp + 1), Y(yp)); line(riseL, X(xp + 1), Y(yp), X(xp + 1), Y(2 * yp));
          setText(rT, 'rise ' + yp.toFixed(k === 4 ? 2 : 3)); rT.setAttribute('x', (X(xp + 1) + 7).toFixed(1)); rT.setAttribute('y', Y(1.5 * yp).toFixed(1));
          runT.setAttribute('x', (X(xp + 1) + 8).toFixed(1)); runT.setAttribute('y', (Y(yp) + 10).toFixed(1));
        }
        op(P1, k >= 1 ? 1 : 0); op(P2, k >= 2 ? 1 : 0); op(P3, k >= 3 ? 1 : 0);
        show(live1, k === 4); show(live2, k === 4);
        setText(live1, 'height ' + yp.toFixed(2)); setText(live2, 'slope  ' + yp.toFixed(2));
        setText(r1, k === 4 ? 'At x = ' + xp.toFixed(2) + ' the height is ' + yp.toFixed(2) + ' and the slope is ' + yp.toFixed(2) + '.' : R1[k]);
        setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A8-e3: the top of a hill, then the top of x·e^(−x) */
  addAnim('fig-A8-e3', () => {
    const g = $('A8e3-g'), r1 = $('A8e3-r1'), r2 = $('A8e3-r2');
    const S = stager('A8e3', 6, [4.2, 4.4, 6.2, 4.8, 4.8, 7], 'A8-ex3-w');
    const X = x => 70 + x * 92, Y1 = y => 236 - y * 44, Y2 = y => 236 - y / 0.45 * 198;
    const f1 = x => 4 * x - x * x, d1 = x => 4 - 2 * x, f2 = x => x * Math.exp(-x), d2 = x => (1 - x) * Math.exp(-x);
    lineEl(g, 's-ink3', 1, { x1: 70, y1: 236, x2: 444, y2: 236 }); lineEl(g, 's-ink3', 1, { x1: 70, y1: 236, x2: 70, y2: 30 });
    [0, 1, 2, 3, 4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: 236, x2: X(v), y2: 240 }); txt(g, X(v), 250, String(v), 'lb-m'); });
    const yt1 = mk('g', {}, g), yt2 = mk('g', {}, g);
    [0, 1, 2, 3, 4].forEach(v => { lineEl(yt1, 's-ink3', 1, { x1: 66, y1: Y1(v), x2: 70, y2: Y1(v) }); txt(yt1, 62, Y1(v), String(v), 'lb-m', 'end'); });
    [0, 0.1, 0.2, 0.3, 0.4].forEach(v => { lineEl(yt2, 's-ink3', 1, { x1: 66, y1: Y2(v), x2: 70, y2: Y2(v) }); txt(yt2, 62, Y2(v), String(v), 'lb-m', 'end'); });
    const c1 = pathEl(g, 's-ice', 3), c2 = pathEl(g, 's-ice', 3);
    c1.setAttribute('d', A8curve(X, Y1, f1, 0, 4, 30, 236)); c2.setAttribute('d', A8curve(X, Y2, f2, 0, 4, 30, 236));
    const vline = lineEl(g, 's-ink2', 1.2, { 'stroke-dasharray': '4 4' }), hline = lineEl(g, 's-ink2', 1.2, { 'stroke-dasharray': '4 4' });
    const vT = txt(g, 0, 0, '', 'lb-xs', 'start'), hT = txt(g, 0, 0, '', 'lb-xs', 'start');
    const tl = pathEl(g, 's-violet', 3), dot = circ(g, 'f-ink', 0, 0, 5.5), sT = txt(g, 0, 0, '', 'lb-s');
    const EX = 470, L = [0, 1, 2, 3, 4].map(i => txt(g, EX, 70 + i * 34, '', 'lb-mth', 'start'));
    const EQ1 = ['y = x(4 − x)', '   = 4x − x²', 'y′ = 4 − 2x', '4 − 2x = 0 → x = 2', 'y = 2 × (4 − 2) = 4'];
    const EQ2 = ['y = x e⁻ˣ', 'y′ = e⁻ˣ − x e⁻ˣ', '   = (1 − x) e⁻ˣ', 'y′ = 0 → x = 1', 'y = 1/e = 0.368'];
    const R1 = ['The hill y = x(4 − x).', 'Multiply out, y = 4x − x².', 'The slope is y′ = 4 − 2x.', 'At the top, 4 − 2x = 0, so x = 2.', 'The height there is y = 2 × (4 − 2) = 4.', 'For y = x e⁻ˣ, y′ = (1 − x) e⁻ˣ, which is 0 at x = 1.'];
    const R2 = ['Where is its top, and how high is it?', 'Now each piece has a slope rule we know.', 'Watch the tangent tilt up on the left and down on the right. At one spot it lies flat.', 'The tangent is flat there, so this is the top.', 'So the top of the hill is the point (2, 4).', 'The top is at x = 1, with height 1/e = 0.368. Lesson 16 finds the top of Planck’s curve this way.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, sec = k === 5;
        const Y = sec ? Y2 : Y1, f = sec ? f2 : f1, df = sec ? d2 : d1;
        op(c1, sec ? 1 - S.e(1) : 1); op(c2, sec ? S.e(1) : 0); show(c2, sec);
        show(yt1, !sec); op(yt2, sec ? S.e(1) : 0); show(yt2, sec);
        let xt = null;
        if (k === 2) xt = 2 + 1.5 * Math.sin(1.1 * S.t - 1.2);
        else if (k === 3 || k === 4) xt = 2;
        else if (k === 5) xt = 1;
        const on = xt !== null;
        show(tl, on); show(dot, on); show(sT, on);
        if (on) {
          const y = f(xt), m = df(xt), flat = Math.abs(m) < (sec ? 0.004 : 0.06);
          const ux = 92, uy = -(sec ? 198 / 0.45 : 44) * m, LL = Math.hypot(ux, uy), hx = 70 * ux / LL, hy = 70 * uy / LL;
          tl.setAttribute('d', `M${(X(xt) - hx).toFixed(1)} ${(Y(y) - hy).toFixed(1)} L${(X(xt) + hx).toFixed(1)} ${(Y(y) + hy).toFixed(1)}`);
          setAttr(tl, 'class', flat ? 's-green' : m > 0 ? 's-violet' : 's-heat');
          pos(dot, X(xt), Y(y));
          setText(sT, 'slope ' + minus((flat ? 0 : m).toFixed(sec ? 3 : 2)));
          setAttr(sT, 'class', 'lb-s ' + (flat ? 'tc-green' : m > 0 ? 'tc-violet' : 'tc-heat'));
          sT.setAttribute('x', (X(xt) + (flat ? 0 : m > 0 ? 48 : -48)).toFixed(1)); sT.setAttribute('y', (Y(y) + (flat ? -22 : 26)).toFixed(1));
        }
        const showV = k >= 3, xv = sec ? 1 : 2, yv = sec ? Y2(f2(1)) : Y1(4);
        show(vline, showV); show(vT, showV); show(hline, k >= 4); show(hT, k >= 4);
        if (showV) { line(vline, X(xv), yv, X(xv), 236); setText(vT, 'x = ' + xv); vT.setAttribute('x', (X(xv) + 6).toFixed(1)); vT.setAttribute('y', 224); }
        if (k >= 4) { line(hline, 70, yv, X(xv), yv); setText(hT, sec ? 'y = 0.368' : 'y = 4'); hT.setAttribute('x', 76); hT.setAttribute('y', (yv - 10).toFixed(1)); }
        const EQ = sec ? EQ2 : EQ1;
        L.forEach((e, i) => { setText(e, EQ[i]); op(e, sec ? (i <= 4 ? S.e(1 + i * 0.3) : 0) : (i <= k ? 1 : 0)); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A8-m": {"steps": [[2, 2], [6, 47], [84, 125], [164, 206], [243, 245]], "acts": [{"turn": "A8m-d", "at": 0, "to": 2, "goal": 0.0}, {"turn": "A8m-d", "at": 3, "to": 50, "goal": 35.0}, {"turn": "A8m-d", "at": 81, "to": 128, "goal": 65.0}, {"turn": "A8m-d", "at": 161, "to": 212, "goal": 100.0}, {"press": "A8m-b1", "at": 245}, {"turn": "A8m-p", "at": 249, "to": 288, "goal": 1.0}]},
    "fig-A8-s3": {"steps": [[83, 83], [84, 108], [176, 177], [280, 365]]},
    "fig-A8-s4": {"steps": [[83, 83], [84, 113], [180, 201], [284, 285]]},
    "fig-A8-s9": {"steps": [[83, 83], [84, 108], [180, 181], [284, 372]]},
    "fig-A8-s12": {"steps": [[2, 2], [7, 42], [85, 120], [165, 208]], "acts": [{"turn": "A8s12-x", "at": 0, "to": 2, "goal": 0.6}, {"turn": "A8s12-x", "at": 3, "to": 46, "goal": 1.3}, {"turn": "A8s12-x", "at": 81, "to": 124, "goal": 2.0}, {"turn": "A8s12-x", "at": 161, "to": 212, "goal": 3.0}]},
    "fig-A8-e1": {"steps": [[83, 83], [168, 218], [276, 326], [385, 441], [493, 565]], "careful": 1},
    "fig-A8-e2": {"steps": [[83, 83], [84, 85], [184, 185], [288, 289], [389, 567, 2]]},
    "fig-A8-e3": {"steps": [[83, 83], [84, 85], [172, 295], [296, 297], [392, 394], [489, 534]]}
  });
})();
