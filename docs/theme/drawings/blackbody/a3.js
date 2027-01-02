// The drawings of toolkit lesson A3, "Right triangles, sine and cosine". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, TAU, arrowEl, circ, fx, line, lineEl, mk, op, pathEl, pathOf, pos, rectEl, setAttr, setText, share, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const A3nf = v => String(Number(v.toFixed(2)));
  const A3poly = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z';
  // a small right-angle mark at corner c, along unit directions toward p and q (screen points)
  const A3corner = (el, c, p, q, s) => {
    const u = [p[0] - c[0], p[1] - c[1]], v = [q[0] - c[0], q[1] - c[1]];
    const lu = Math.hypot(u[0], u[1]) || 1, lv = Math.hypot(v[0], v[1]) || 1;
    const a = [c[0] + s * u[0] / lu, c[1] + s * u[1] / lu], b = [c[0] + s * v[0] / lv, c[1] + s * v[1] / lv];
    const m = [a[0] + b[0] - c[0], a[1] + b[1] - c[1]];
    el.setAttribute('d', `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${m[0].toFixed(1)} ${m[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`);
  };
  const A3sq4 = v => Math.round(v * 1e4) / 1e4;

  /* fig-A3-m: four triangles in a big square, two arrangements */
  addAnim('fig-A3-m', () => {
    const g = $('A3m-g'), sl = $('A3m-a'), out = $('A3m-ao'), r1 = $('A3m-r1'), r2 = $('A3m-r2');
    const X0 = 64, Y0 = 46, S = 210, U = S / 7;
    rectEl(g, 'f-gold-soft s-ink3', X0, Y0, S, S, { 'stroke-width': 1.2 });
    const tri = [0, 1, 2, 3].map(() => mk('path', { class: 'f-ice-soft s-ice', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g));
    const lc2 = txt(g, 0, 0, 'c²', 'lb-mth'), la2 = txt(g, 0, 0, 'a²', 'lb-mth'), lb2 = txt(g, 0, 0, 'b²', 'lb-mth');
    const lc = txt(g, 0, 0, 'c', 'lb-mth tc-ice');
    const ta = txt(g, 0, Y0 - 12, 'a', 'lb-mth'), tb = txt(g, 0, Y0 - 12, 'b', 'lb-mth');
    const ra = txt(g, X0 + S + 14, 0, 'a', 'lb-mth'), rb = txt(g, X0 + S + 14, 0, 'b', 'lb-mth');
    const tick1 = lineEl(g, 's-ink2', 1.4), tick2 = lineEl(g, 's-ink2', 1.4);
    const PX = 344;
    txt(g, PX, 80, 'big square, sides a + b', 'lb', 'start');
    txt(g, PX, 106, 'the same 4 triangles', 'lb', 'start');
    const left = txt(g, PX, 146, '', 'lb-s', 'start');
    const concl = txt(g, PX, 186, 'so  c² = a² + b²', 'lb-s tc-green', 'start');
    const T = 13;
    let t = 0;
    const place = (el, pts, dx, dy) => el.setAttribute('d', A3poly(pts.map(p => [X0 + p[0] + dx, Y0 + p[1] + dy])));
    return {
      step(dt) { t = (t + dt) % T; },
      draw() {
        const A = Number(sl.value), B = 7 - A, a = A * U, b = B * U;
        setText(out, 'a = ' + A3nf(A) + ', b = ' + A3nf(B));
        const back = t > 10.7 ? sm((t - 10.7) / 1.8) : 0;
        const qD = sm((t - 3.0) / 1.4) * (1 - back), qA = sm((t - 4.4) / 1.4) * (1 - back), qC = sm((t - 5.8) / 1.4) * (1 - back);
        place(tri[0], [[0, 0], [a, 0], [0, b]], 0, a * qA);
        place(tri[1], [[S, 0], [S, a], [a, 0]], 0, 0);
        place(tri[2], [[S, S], [b, S], [S, a]], -b * qC, 0);
        place(tri[3], [[0, S], [0, b], [b, S]], a * qD, -b * qD);
        const moved = Math.max(qA, qC, qD), done = Math.min(qA, qC, qD);
        lc2.setAttribute('x', (X0 + S / 2).toFixed(1)); lc2.setAttribute('y', (Y0 + S / 2).toFixed(1)); op(lc2, 1 - moved * 1.6);
        la2.setAttribute('x', (X0 + a / 2).toFixed(1)); la2.setAttribute('y', (Y0 + a / 2).toFixed(1)); op(la2, done);
        lb2.setAttribute('x', (X0 + a + b / 2).toFixed(1)); lb2.setAttribute('y', (Y0 + a + b / 2).toFixed(1)); op(lb2, done);
        const M = [(a + S) / 2, a / 2], dir = [S / 2 - M[0], S / 2 - M[1]], dl = Math.hypot(dir[0], dir[1]) || 1;
        lc.setAttribute('x', (X0 + M[0] + 15 * dir[0] / dl).toFixed(1)); lc.setAttribute('y', (Y0 + M[1] + 15 * dir[1] / dl).toFixed(1)); op(lc, 1 - moved * 1.6);
        ta.setAttribute('x', (X0 + a / 2).toFixed(1)); tb.setAttribute('x', (X0 + a + b / 2).toFixed(1));
        ra.setAttribute('y', (Y0 + a / 2).toFixed(1)); rb.setAttribute('y', (Y0 + a + b / 2).toFixed(1));
        line(tick1, X0 + a, Y0 - 3, X0 + a, Y0 - 19); line(tick2, X0 + S + 3, Y0 + a, X0 + S + 21, Y0 + a);
        let ph;
        if (t < 3.0) { ph = 0; setText(left, 'leftover = c²'); }
        else if (t < 7.2) { ph = 1; setText(left, 'the triangles slide'); }
        else if (t < 10.7) { ph = 2; setText(left, 'leftover = a² + b²'); }
        else { ph = 3; setText(left, 'leftovers are equal'); }
        op(concl, t >= 7.2 ? sm((t - 7.2) / 0.6) : 0);
        setText(r1, ['Four triangles in the corners leave a tilted square of area c².', 'Slide three of the triangles to new places, without turning them.', 'Now they leave two squares, of areas a² and b².', 'Same big square and same four triangles, so the leftovers are equal, c² = a² + b².'][ph]);
        const sum = A * A + B * B, c = Math.sqrt(sum), cS = Math.abs(c - Math.round(c)) < 1e-9 ? String(Math.round(c)) : c.toFixed(3);
        setText(r2, 'With a = ' + A3nf(A) + ' and b = ' + A3nf(B) + ', a² + b² = ' + A3nf(A * A) + ' + ' + A3nf(B * B) + ' = ' + A3nf(sum) + ', and c = ' + cS + ', so c² = ' + A3nf(sum) + '.');
      }
    };
  });

  /* fig-A3-s5: the box diagonal in two moves */
  addAnim('fig-A3-s5', () => {
    const g = $('A3s5-g'), r1 = $('A3s5-r1'), r2 = $('A3s5-r2');
    const S = stager('A3s5', 4, [3.8, 4.6, 4.6, 5.2]);
    const K = 34, X = 7, Y = 4, Z = 3.6, ox = 116, oy = 238, ca = Math.cos(0.6), sa = Math.sin(0.6), dk = 0.55;
    const P = (x, y, z) => [ox + K * x + K * dk * ca * y, oy - K * z - K * dk * sa * y];
    const A = P(0, 0, 0), B = P(X, 0, 0), C = P(X, Y, 0), D = P(0, Y, 0), A2 = P(0, 0, Z), B2 = P(X, 0, Z), C2 = P(X, Y, Z), D2 = P(0, Y, Z);
    const floorT = mk('path', { class: 'f-ice-soft', d: A3poly([A, B, C]) }, g);
    const standT = mk('path', { class: 'f-gold-soft', d: A3poly([A, C, C2]), opacity: 0.9 }, g);
    const edge = (p, q, dash) => lineEl(g, 's-ink3', 1.3, Object.assign({ x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, dash ? { 'stroke-dasharray': '4 4' } : {}));
    [[A, D], [D, C], [D, D2]].forEach(([p, q]) => edge(p, q, true));
    [[A, B], [B, C], [A, A2], [B, B2], [C, C2], [A2, B2], [B2, C2], [C2, D2], [D2, A2]].forEach(([p, q]) => edge(p, q, false));
    const qLine = lineEl(g, 's-ice', 3, { x1: A[0], y1: A[1], x2: C[0], y2: C[1], 'stroke-linecap': 'round' });
    const zLine = lineEl(g, 's-gold', 3.4, { x1: C[0], y1: C[1], x2: C2[0], y2: C2[1], 'stroke-linecap': 'round' });
    const dLine = lineEl(g, 's-heat', 3, { x1: A[0], y1: A[1], x2: C2[0], y2: C2[1], 'stroke-linecap': 'round' });
    const rB = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.3 }, g), rC = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.3 }, g);
    A3corner(rB, B, A, C, 11); A3corner(rC, C, A, C2, 11);
    txt(g, (A[0] + B[0]) / 2, A[1] + 15, 'x', 'lb-mth');
    txt(g, (B[0] + C[0]) / 2 + 13, (B[1] + C[1]) / 2 + 8, 'y', 'lb-mth');
    txt(g, C[0] + 14, (C[1] + C2[1]) / 2, 'z', 'lb-mth tc-gold');
    const lq = txt(g, (A[0] + C[0]) / 2 + 4, (A[1] + C[1]) / 2 - 17, 'q', 'lb-mth tc-ice');
    const ld = txt(g, (A[0] + C2[0]) / 2 - 14, (A[1] + C2[1]) / 2 - 6, 'd', 'lb-mth tc-heat');
    const PX = 456;
    const L1 = txt(g, PX, 112, 'q² = x² + y²', 'lb-mth', 'start'), L2 = txt(g, PX, 152, 'd² = q² + z²', 'lb-mth', 'start'), L3 = txt(g, PX, 196, 'd² = x² + y² + z²', 'lb-mth', 'start');
    const R1 = ['A box x long, y wide and z tall.', 'On the floor, q² = x² + y².', 'Standing up, d² = q² + z².', 'Put the two together, d² = x² + y² + z².'];
    const R2 = ['We want the diagonal d, from a bottom corner to the opposite top corner.', 'The floor diagonal q is the long side of a flat right triangle with short sides x and y.', 'The diagonal d is the long side of a standing right triangle with short sides q and z.', 'Two uses of Pythagoras give the diagonal of any box.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        op(floorT, k >= 1 ? (k === 1 ? e : 1) * 0.95 : 0); op(qLine, k >= 1 ? (k === 1 ? e : 1) : 0); op(lq, k >= 1 ? 1 : 0); op(rB, k >= 1 ? 1 : 0);
        op(standT, k >= 2 ? (k === 2 ? e : 1) * 0.85 : 0); op(zLine, k >= 2 ? 1 : 0); op(rC, k >= 2 ? 1 : 0);
        op(dLine, k >= 2 ? (k === 2 ? e : 1) : 0); op(ld, k >= 2 ? 1 : 0);
        [L1, L2, L3].forEach((l, i) => { op(l, k >= i + 1 ? 1 : 0); setAttr(l, 'class', k === i + 1 ? 'lb-mth tc-ink' : 'lb-mth tc-ink3'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A3-s8: a stick of length 1, its height and shadow */
  addAnim('fig-A3-s8', () => {
    const g = $('A3s8-g'), sl = $('A3s8-t'), out = $('A3s8-to'), r1 = $('A3s8-r1'), r2 = $('A3s8-r2');
    const FX = 110, FY = 230, L = 220;
    lineEl(g, 's-ink3', 2, { x1: 50, y1: FY, x2: 400, y2: FY });
    txt(g, 54, FY + 16, 'floor', 'lb-xs', 'start');
    const shadow = lineEl(g, 's-ice', 7, { 'stroke-linecap': 'butt', opacity: 0.85 });
    const height = lineEl(g, 's-gold', 3, { 'stroke-dasharray': '6 4' });
    const stick = lineEl(g, 's-ink', 4, { 'stroke-linecap': 'round' });
    const arc = pathEl(g, 's-ink2', 1.4), rmark = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.2 }, g);
    const lOne = txt(g, 0, 0, '1', 'lb-mth'), lSin = txt(g, 0, 0, 'sin θ', 'lb-mth tc-gold', 'start'), lCos = txt(g, 0, FY + 18, 'cos θ', 'lb-mth tc-ice'), lTh = txt(g, 0, 0, 'θ', 'lb-mth');
    const BX = 520, BW = 40, BT = 52, BB = 230, BH = BB - BT;
    const barC = rectEl(g, 'f-ice', BX, BT, BW, 1, { opacity: 0.8 }), barS = rectEl(g, 'f-gold', BX, BT, BW, 1);
    rectEl(g, 's-ink3', BX, BT, BW, BH, { fill: 'none', 'stroke-width': 1.2 });
    txt(g, BX + BW / 2, BT - 14, 'total 1', 'lb-xs');
    const tC = txt(g, BX + BW + 10, BT + 14, '', 'lb-xs tc-ice', 'start'), tS = txt(g, BX + BW + 10, BB - 12, '', 'lb-xs tc-gold', 'start');
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) sl.value = String(Math.round(45 - 35 * Math.cos(TAU * t / 10 + 1.128))); },
      draw() {
        const deg = Number(sl.value), th = deg * Math.PI / 180, s = Math.sin(th), c = Math.cos(th);
        setText(out, deg + '°');
        const Px = FX + L * c, Py = FY - L * s;
        line(shadow, FX, FY, Px, FY); line(height, Px, FY, Px, Py); line(stick, FX, FY, Px, Py);
        op(shadow, c > 0.004 ? 0.85 : 0); op(height, s > 0.004 ? 1 : 0);
        const ar = 38, ex = FX + ar * c, ey = FY - ar * s;
        arc.setAttribute('d', `M${FX + ar} ${FY} A${ar} ${ar} 0 0 0 ${ex.toFixed(1)} ${ey.toFixed(1)}`);
        lTh.setAttribute('x', (FX + 54 * Math.cos(th / 2)).toFixed(1)); lTh.setAttribute('y', (FY - 54 * Math.sin(th / 2)).toFixed(1));
        op(lTh, deg >= 6 ? 1 : 0); op(arc, deg >= 2 ? 1 : 0);
        lOne.setAttribute('x', (FX + 0.5 * L * c - 15 * s).toFixed(1)); lOne.setAttribute('y', (FY - 0.5 * L * s - 15 * c).toFixed(1));
        lSin.setAttribute('x', (Px + 10).toFixed(1)); lSin.setAttribute('y', ((FY + Py) / 2).toFixed(1)); op(lSin, s > 0.12 ? 1 : 0);
        lCos.setAttribute('x', ((FX + Px) / 2).toFixed(1)); op(lCos, c > 0.15 ? 1 : 0);
        if (L * c > 16 && L * s > 16) { A3corner(rmark, [Px, FY], [FX, FY], [Px, Py], 10); op(rmark, 1); } else op(rmark, 0);
        const s2 = s * s, c2 = c * c;
        barS.setAttribute('y', (BB - BH * s2).toFixed(1)); barS.setAttribute('height', Math.max(0.5, BH * s2).toFixed(1));
        barC.setAttribute('y', BT.toFixed(1)); barC.setAttribute('height', Math.max(0.5, BH * c2).toFixed(1));
        setText(tC, 'cos²θ = ' + A3sq4(c2).toFixed(4)); setText(tS, 'sin²θ = ' + A3sq4(s2).toFixed(4));
        setText(r1, 'At θ = ' + deg + '°, the height is sin θ = ' + s.toFixed(3) + ' and the shadow is cos θ = ' + c.toFixed(3) + '.');
        setText(r2, 'sin²θ + cos²θ = ' + A3sq4(s2).toFixed(4) + ' + ' + A3sq4(c2).toFixed(4) + ' = ' + (A3sq4(s2) + A3sq4(c2)).toFixed(3) + ', at every angle.');
      }
    };
  });

  /* fig-A3-s11: an arrow of length 1 and its three parts */
  addAnim('fig-A3-s11', () => {
    const g = $('A3s11-g'), sl = $('A3s11-e'), out = $('A3s11-eo'), r1 = $('A3s11-r1'), r2 = $('A3s11-r2');
    const O = [190, 232], K = 178, ang = 0.62, dk = 0.6;
    const P = (x, y, z) => [O[0] + K * x + K * dk * Math.cos(ang) * y, O[1] - K * z - K * dk * Math.sin(ang) * y];
    const axis = (q, lab) => { const a = arrowEl(g, 'ink3', 1.3, 8).set(O[0], O[1], q[0], q[1]); const dx = q[0] - O[0], dy = q[1] - O[1], l = Math.hypot(dx, dy); txt(g, q[0] + 12 * dx / l, q[1] + 12 * dy / l, lab, 'lb-mth tc-ink3'); return a; };
    axis(P(1.22, 0, 0), 'x'); axis(P(0, 1.3, 0), 'y'); axis(P(0, 0, 1.08), 'z');
    const dashes = []; for (let i = 0; i < 9; i++) dashes.push(lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '4 4' }));
    const px = lineEl(g, 's-ice', 5, { 'stroke-linecap': 'round' }), py = lineEl(g, 's-gold', 5, { 'stroke-linecap': 'round' }), pz = lineEl(g, 's-heat', 5, { 'stroke-linecap': 'round' });
    const arw = arrowEl(g, 'violet', 3.2, 12);
    const lx = txt(g, 0, 0, 'cos α', 'lb-mth tc-ice'), ly = txt(g, 0, 0, 'cos β', 'lb-mth tc-gold', 'start'), lz = txt(g, 0, 0, 'cos γ', 'lb-mth tc-heat', 'end'), l1 = txt(g, 0, 0, '1', 'lb-mth tc-violet');
    // stacked bar of the three squares
    const BX = 520, BW = 36, BT = 60, BB = 236, BH = BB - BT;
    const ba = rectEl(g, 'f-ice', BX, BT, BW, 1, { opacity: 0.85 }), bb = rectEl(g, 'f-gold', BX, BT, BW, 1), bc = rectEl(g, 'f-heat', BX, BT, BW, 1, { opacity: 0.85 });
    rectEl(g, 's-ink3', BX, BT, BW, BH, { fill: 'none', 'stroke-width': 1.2 });
    txt(g, BX + BW / 2, BT - 14, 'total 1', 'lb-xs');
    [['cos²γ', 'f-heat', 'tc-heat', 98], ['cos²β', 'f-gold', 'tc-gold', 148], ['cos²α', 'f-ice', 'tc-ice', 198]].forEach(([s, f, tcl, y]) => { rectEl(g, f, BX + BW + 12, y - 6, 12, 12, { rx: 2 }); txt(g, BX + BW + 30, y, s, 'lb-xs ' + tcl, 'start'); });
    let t = 0;
    return {
      step(dt) { t += dt; },
      draw() {
        const el = Number(sl.value) * Math.PI / 180, az = (45 + 30 * Math.sin(TAU * t / 10)) * Math.PI / 180;
        setText(out, sl.value + '°');
        const cx = Math.cos(el) * Math.cos(az), cy = Math.cos(el) * Math.sin(az), cz = Math.sin(el);
        const T = P(cx, cy, cz), X = P(cx, 0, 0), Y = P(0, cy, 0), Z = P(0, 0, cz), XY = P(cx, cy, 0), XZ = P(cx, 0, cz), YZ = P(0, cy, cz);
        [[X, XY], [Y, XY], [X, XZ], [Z, XZ], [Y, YZ], [Z, YZ], [XY, T], [XZ, T], [YZ, T]].forEach(([p, q], i) => line(dashes[i], p[0], p[1], q[0], q[1]));
        line(px, O[0], O[1], X[0], X[1]); line(py, O[0], O[1], Y[0], Y[1]); line(pz, O[0], O[1], Z[0], Z[1]);
        arw.set(O[0], O[1], T[0], T[1]);
        lx.setAttribute('x', ((O[0] + X[0]) / 2).toFixed(1)); lx.setAttribute('y', (O[1] + 16).toFixed(1));
        ly.setAttribute('x', (Y[0] + 8).toFixed(1)); ly.setAttribute('y', (Y[1] + 14).toFixed(1));
        lz.setAttribute('x', (O[0] - 9).toFixed(1)); lz.setAttribute('y', ((O[1] + Z[1]) / 2).toFixed(1));
        const mx = O[0] + 0.62 * (T[0] - O[0]), my = O[1] + 0.62 * (T[1] - O[1]), ddx = T[0] - O[0], ddy = T[1] - O[1], dl = Math.hypot(ddx, ddy) || 1;
        l1.setAttribute('x', (mx + 13 * ddy / dl).toFixed(1)); l1.setAttribute('y', (my - 13 * ddx / dl).toFixed(1));
        op(lx, cx > 0.18 ? 1 : 0); op(ly, cy > 0.22 ? 1 : 0); op(lz, cz > 0.16 ? 1 : 0);
        const a2 = A3sq4(cx * cx), b2 = A3sq4(cy * cy), c2 = A3sq4(cz * cz);
        ba.setAttribute('y', (BB - BH * cx * cx).toFixed(1)); ba.setAttribute('height', Math.max(0.5, BH * cx * cx).toFixed(1));
        bb.setAttribute('y', (BB - BH * (cx * cx + cy * cy)).toFixed(1)); bb.setAttribute('height', Math.max(0.5, BH * cy * cy).toFixed(1));
        bc.setAttribute('y', BT.toFixed(1)); bc.setAttribute('height', Math.max(0.5, BH * cz * cz).toFixed(1));
        setText(r1, 'x part cos α = ' + cx.toFixed(3) + ', y part cos β = ' + cy.toFixed(3) + ', z part cos γ = ' + cz.toFixed(3) + '.');
        setText(r2, 'Square them and add, ' + a2.toFixed(4) + ' + ' + b2.toFixed(4) + ' + ' + c2.toFixed(4) + ' = ' + (a2 + b2 + c2).toFixed(3) + '.');
      }
    };
  });

  /* fig-A3-s14: a turning wheel draws a sine wave */
  addAnim('fig-A3-s14', () => {
    const g = $('A3s14-g'), sl = $('A3s14-t'), out = $('A3s14-to'), r1 = $('A3s14-r1'), r2 = $('A3s14-r2');
    const CX = 112, CY = 132, R = 72, GX0 = 240, GX1 = 632, GW = GX1 - GX0;
    circ(g, 'f-panel s-ink3', CX, CY, R, { 'stroke-width': 1.5 });
    lineEl(g, 's-line', 1, { x1: CX - R - 8, y1: CY, x2: GX1 + 6, y2: CY, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-ink3', 1, { x1: GX0, y1: CY - R - 14, x2: GX0, y2: CY + R + 14 });
    [[1, '1'], [0, '0'], [-1, '−1']].forEach(([v, s]) => { lineEl(g, 's-ink3', 1, { x1: GX0 - 4, y1: CY - R * v, x2: GX0, y2: CY - R * v }); txt(g, GX0 - 8, CY - R * v, s, 'lb-m', 'end'); });
    [[0.25, 'π/2', '90°'], [0.5, 'π', '180°'], [0.75, '3π/2', '270°'], [1, '2π', '360°']].forEach(([f, a, b]) => { const x = GX0 + GW * f; lineEl(g, 's-ink3', 1, { x1: x, y1: CY - 4, x2: x, y2: CY + 4 }); txt(g, x, CY + R + 28, a, 'lb-m'); txt(g, x, CY + R + 44, b, 'lb-xs'); });
    txt(g, GX0 + GW / 2, CY - R - 24, 'height of the dot, against the angle turned', 'lb-xs');
    txt(g, CX, CY + R + 28, 'radius 1', 'lb-xs'); txt(g, CX, CY + R + 44, 'orange arc = angle', 'lb-xs tc-heat');
    const walk = pathEl(g, 's-heat', 4.5), spoke = lineEl(g, 's-ink2', 2), hW = lineEl(g, 's-gold', 3), conn = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 3' });
    const trace = pathEl(g, 's-ice', 3), hG = lineEl(g, 's-gold', 2.4);
    const dot = circ(g, 'f-ice', CX + R, CY, 6), gdot = circ(g, 'f-ice', GX0, CY, 5);
    let th = Math.PI / 2, demo = !reduceMotion, hold = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        if (!demo) return;
        if (th >= TAU - 1e-6) { hold += dt; if (hold > 1.2) { hold = 0; th = 0; } }
        else th = Math.min(TAU, th + 0.9 * dt);
        sl.value = String(Math.round(th * 180 / Math.PI));
      },
      draw() {
        if (!demo) th = Number(sl.value) * Math.PI / 180;
        const deg = Math.round(th * 180 / Math.PI);
        setText(out, deg + '°');
        const px = CX + R * Math.cos(th), py = CY - R * Math.sin(th);
        if (th < 1e-3) walk.setAttribute('d', 'M0 0');
        else if (th > TAU - 1e-3) walk.setAttribute('d', `M${CX + R} ${CY} A${R} ${R} 0 1 0 ${CX - R} ${CY} A${R} ${R} 0 1 0 ${CX + R} ${CY}`);
        else walk.setAttribute('d', `M${CX + R} ${CY} A${R} ${R} 0 ${th > Math.PI ? 1 : 0} 0 ${px.toFixed(1)} ${py.toFixed(1)}`);
        line(spoke, CX, CY, px, py); line(hW, px, CY, px, py); pos(dot, px, py);
        const gx = GX0 + GW * th / TAU;
        line(conn, px, py, gx, py); line(hG, gx, CY, gx, py); pos(gdot, gx, py);
        const pts = []; for (let a = 0; a <= th + 1e-9; a += 0.03) pts.push([GX0 + GW * a / TAU, CY - R * Math.sin(a)]);
        pts.push([gx, py]);
        trace.setAttribute('d', pathOf(pts));
        setText(r1, 'Turned ' + th.toFixed(3) + ' radians, which is ' + deg + '°.');
        setText(r2, 'The dot’s height is sin θ = ' + fx(Math.abs(Math.sin(th)) < 5e-4 ? 0 : Math.sin(th), 3) + '. The orange arc it walked is ' + th.toFixed(3) + ' long, the same number as the angle in radians.');
      }
    };
  });

  /* fig-A3-e1: the 3, 4, 5 triangle with squares of little squares */
  addAnim('fig-A3-e1', () => {
    const g = $('A3e1-g'), r1 = $('A3e1-r1'), r2 = $('A3e1-r2');
    const S = stager('A3e1', 4, [3.6, 5.6, 5.4, 4.4], 'A3-ex1-w');
    const u = 22, Rc = [230, 180], Ab = [318, 180], Aa = [230, 114];
    const cell = (pts, cls) => mk('path', { class: cls, 'stroke-width': 1, d: A3poly(pts), opacity: 0 }, g);
    const ca = [], cb = [], cc = [];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = 164 + i * u, y = 114 + j * u; ca.push(cell([[x, y], [x + u, y], [x + u, y + u], [x, y + u]], 'f-ice-soft s-ice')); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = 230 + i * u, y = 180 + j * u; cb.push(cell([[x, y], [x + u, y], [x + u, y + u], [x, y + u]], 'f-gold-soft s-gold')); }
    const U = [(Ab[0] - Aa[0]) / 5, (Ab[1] - Aa[1]) / 5], V = [0.6 * u, -0.8 * u];
    const at = (i, j) => [Aa[0] + i * U[0] + j * V[0], Aa[1] + i * U[1] + j * V[1]];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) cc.push(cell([at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], 'f-green-soft s-green'));
    mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.2, d: A3poly([[164, 114], [230, 114], [230, 180], [164, 180]]) }, g);
    mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.2, d: A3poly([[230, 180], [318, 180], [318, 268], [230, 268]]) }, g);
    mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.2, d: A3poly([at(0, 0), at(5, 0), at(5, 5), at(0, 5)]) }, g);
    mk('path', { class: 'f-surface s-ink', 'stroke-width': 2, 'stroke-linejoin': 'round', d: A3poly([Rc, Ab, Aa]) }, g);
    const rm = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.2 }, g); A3corner(rm, Rc, Ab, Aa, 9);
    txt(g, 238, 147, '3', 'lb-mth', 'start'); txt(g, 274, 171, '4', 'lb-mth');
    const l5 = txt(g, 362, 145, '5', 'lb-mth tc-green');
    const na = txt(g, 197, 147, '', 'lb-s tc-ice'), nb = txt(g, 274, 224, '', 'lb-s tc-gold'), nc = txt(g, at(2.5, 2.5)[0], at(2.5, 2.5)[1], '', 'lb-s tc-green');
    const PX = 420;
    const L0 = txt(g, PX, 70, 'a = 3 m, b = 4 m, c = ?', 'lb', 'start'), L1 = txt(g, PX, 110, 'a² + b² = 9 + 16 = 25', 'lb', 'start'), L2 = txt(g, PX, 150, 'c² = 25, so c = 5 m', 'lb', 'start'), L3 = txt(g, PX, 190, '9 + 16 = 25 ✔', 'lb', 'start');
    const R1 = ['A right triangle with short sides 3 m and 4 m.', 'a² + b² = 3² + 4² = 9 + 16 = 25.', 'So c² = 25, and c = 5 m.', 'Check, 9 + 16 = 25 ✔'];
    const R2 = ['A square is drawn on each side. How long is the long side?', 'Count the little squares, 9 on the side of 3 and 16 on the side of 4.', 'The square on the long side holds 25 little squares, so its side is 5, because 5 × 5 = 25.', 'The two small squares together hold exactly as many little squares as the big one.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, t = S.t;
        const nA = k === 0 ? 0 : k === 1 ? Math.min(9, Math.floor(t / 0.2) + 1) : 9;
        const nB = k === 0 ? 0 : k === 1 ? Math.max(0, Math.min(16, Math.floor((t - 1.9) / 0.15) + 1)) : 16;
        const nC = k <= 1 ? 0 : k === 2 ? Math.min(25, Math.floor(t / 0.12) + 1) : 25;
        ca.forEach((c, i) => op(c, i < nA ? 1 : 0)); cb.forEach((c, i) => op(c, i < nB ? 1 : 0)); cc.forEach((c, i) => op(c, i < nC ? 1 : 0));
        setText(na, nA ? String(nA) : ''); setText(nb, nB ? String(nB) : ''); setText(nc, nC ? String(nC) : '');
        op(l5, k >= 2 ? 1 : 0);
        [L0, L1, L2, L3].forEach((l, i) => { op(l, k >= i ? 1 : 0); setAttr(l, 'class', k === i ? 'lb-s' : 'lb tc-ink3'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A3-e2: the box 2 m × 3 m × 6 m */
  addAnim('fig-A3-e2', () => {
    const g = $('A3e2-g'), r1 = $('A3e2-r1'), r2 = $('A3e2-r2');
    const S = stager('A3e2', 5, [3.6, 5.2, 4.6, 4.4, 4.6], 'A3-ex2-w');
    const K = 28, X = 2, Y = 3, Z = 6, ox = 150, oy = 262, ca = Math.cos(0.6), sa = Math.sin(0.6), dk = 0.55;
    const P = (x, y, z) => [ox + K * x + K * dk * ca * y, oy - K * z - K * dk * sa * y];
    const A = P(0, 0, 0), B = P(X, 0, 0), C = P(X, Y, 0), D = P(0, Y, 0), A2 = P(0, 0, Z), B2 = P(X, 0, Z), C2 = P(X, Y, Z), D2 = P(0, Y, Z);
    const floorT = mk('path', { class: 'f-ice-soft', d: A3poly([A, B, C]) }, g), standT = mk('path', { class: 'f-gold-soft', d: A3poly([A, C, C2]) }, g);
    const edge = (p, q, dash) => lineEl(g, 's-ink3', 1.3, Object.assign({ x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, dash ? { 'stroke-dasharray': '4 4' } : {}));
    [[A, D], [D, C], [D, D2]].forEach(([p, q]) => edge(p, q, true));
    [[A, B], [B, C], [A, A2], [B, B2], [C, C2], [A2, B2], [B2, C2], [C2, D2], [D2, A2]].forEach(([p, q]) => edge(p, q, false));
    const qLine = lineEl(g, 's-ice', 3, { x1: A[0], y1: A[1], x2: C[0], y2: C[1], 'stroke-linecap': 'round' });
    const zLine = lineEl(g, 's-gold', 3.4, { x1: C[0], y1: C[1], x2: C2[0], y2: C2[1], 'stroke-linecap': 'round' });
    const dLine = lineEl(g, 's-heat', 3, { x1: A[0], y1: A[1], x2: C2[0], y2: C2[1], 'stroke-linecap': 'round' });
    const rB = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.2 }, g), rC = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.2 }, g);
    A3corner(rB, B, A, C, 8); A3corner(rC, C, A, C2, 9);
    txt(g, (A[0] + B[0]) / 2, A[1] + 15, '2 m', 'lb-xs');
    txt(g, (B[0] + C[0]) / 2 + 22, (B[1] + C[1]) / 2 + 6, '3 m', 'lb-xs');
    txt(g, C[0] + 22, (C[1] + C2[1]) / 2, '6 m', 'lb-xs tc-gold');
    const lq = txt(g, 112, (A[1] + C[1]) / 2 - 4, 'q', 'lb-mth tc-ice', 'end');
    const ld = txt(g, 134, 150, 'd', 'lb-mth tc-heat', 'end');
    const PX = 330;
    const lines = [[70, 'box 2 m × 3 m × 6 m', 0], [106, 'q² = 2² + 3² = 13', 1], [132, 'q = √13 = 3.606 m', 1], [168, 'd² = 13 + 6² = 49', 2], [204, 'd = √49 = 7 m', 3], [240, 'check, 4 + 9 + 36 = 49 ✔', 4]].map(([y, s, k]) => ({ el: txt(g, PX, y, s, 'lb', 'start'), k }));
    const R1 = ['A box 2 m long, 3 m wide and 6 m tall.', 'Across the floor, q² = 4 + 9 = 13, so q = 3.606 m.', 'Stand up, d² = q² + 6² = 13 + 36 = 49.', 'd = √49 = 7 m.', 'Check, 4 + 9 + 36 = 49 ✔'];
    const R2 = ['The longest stick runs from a bottom corner to the opposite top corner.', 'The floor diagonal is the long side of the blue triangle, with sides 2 m and 3 m.', 'The box diagonal is the long side of the gold triangle, with sides q and 6 m.', 'Because 7 × 7 = 49. That is longer than any edge of the box.', 'Equation (6) gives the same answer in one go.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        op(floorT, k >= 1 ? (k === 1 ? e : 1) : 0); op(qLine, k >= 1 ? 1 : 0); op(rB, k >= 1 ? 1 : 0);
        op(lq, k >= 1 ? 1 : 0); setText(lq, k >= 1 ? 'q = 3.606 m' : 'q');
        op(standT, k >= 2 ? (k === 2 ? e : 1) * 0.9 : 0); op(zLine, k >= 2 ? 1 : 0); op(rC, k >= 2 ? 1 : 0); op(dLine, k >= 2 ? 1 : 0);
        op(ld, k >= 2 ? 1 : 0); setText(ld, k >= 3 ? 'd = 7 m' : 'd');
        lines.forEach(o => { op(o.el, k >= o.k ? 1 : 0); setAttr(o.el, 'class', k === o.k ? 'lb-s' : 'lb tc-ink3'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A3-e3: a 2 m stick at 30°, mirrored in the floor */
  addAnim('fig-A3-e3', () => {
    const g = $('A3e3-g'), r1 = $('A3e3-r1'), r2 = $('A3e3-r2');
    const S = stager('A3e3', 5, [3.6, 6.4, 4.8, 5.2, 4.6], 'A3-ex3-w');
    const FY = 150, F = [110, FY], L = 200, c30 = Math.cos(Math.PI / 6), s30 = 0.5;
    const P = [F[0] + L * c30, FY - L * s30], Pm = [P[0], FY + L * s30], H = [P[0], FY];
    const tri = mk('path', { class: 'f-violet-soft', d: A3poly([F, P, Pm]) }, g);
    lineEl(g, 's-ink3', 2, { x1: 56, y1: FY, x2: 340, y2: FY });
    txt(g, 58, FY + 14, 'floor', 'lb-xs', 'start');
    const shadow = lineEl(g, 's-ice', 7, { x1: F[0], y1: FY, x2: H[0], y2: FY, 'stroke-linecap': 'butt' });
    const mirror = lineEl(g, 's-ink3', 3, { x1: F[0], y1: F[1], x2: Pm[0], y2: Pm[1], 'stroke-dasharray': '7 5', 'stroke-linecap': 'round' });
    const pp = lineEl(g, 's-violet', 2.6, { x1: P[0], y1: P[1], x2: Pm[0], y2: Pm[1] });
    const up = lineEl(g, 's-gold', 4.5, { x1: P[0], y1: P[1], x2: H[0], y2: H[1], 'stroke-linecap': 'butt' });
    lineEl(g, 's-ink', 4, { x1: F[0], y1: F[1], x2: P[0], y2: P[1], 'stroke-linecap': 'round' });
    const rm = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.2 }, g); A3corner(rm, H, F, P, 10);
    pathEl(g, 's-ink2', 1.4).setAttribute('d', `M${F[0] + 40} ${FY} A40 40 0 0 0 ${(F[0] + 40 * c30).toFixed(1)} ${(FY - 40 * s30).toFixed(1)}`);
    const arcLo = pathEl(g, 's-ink2', 1.4); arcLo.setAttribute('d', `M${F[0] + 40} ${FY} A40 40 0 0 1 ${(F[0] + 40 * c30).toFixed(1)} ${(FY + 40 * s30).toFixed(1)}`);
    txt(g, F[0] + 56, FY - 14, '30°', 'lb-xs');
    const lo30 = txt(g, F[0] + 56, FY + 14, '30°', 'lb-xs');
    txt(g, (F[0] + P[0]) / 2 - 7, (F[1] + P[1]) / 2 - 12, '2 m', 'lb-xs');
    const lm = txt(g, (F[0] + Pm[0]) / 2 - 7, (F[1] + Pm[1]) / 2 + 13, '2 m', 'lb-xs');
    const a60a = txt(g, P[0] - 15, P[1] + 26, '60°', 'lb-xs tc-violet'), a60b = txt(g, Pm[0] - 15, Pm[1] - 26, '60°', 'lb-xs tc-violet');
    const lpp = txt(g, P[0] + 10, FY - 32, '2 m', 'lb-xs tc-violet', 'start');
    const lup = txt(g, P[0] + 10, (P[1] + FY) / 2, '1 m', 'lb-xs tc-gold', 'start'), llo = txt(g, P[0] + 10, (Pm[1] + FY) / 2, '1 m', 'lb-xs tc-violet', 'start');
    const lsh = txt(g, 220, FY + 16, '1.732 m', 'lb-xs tc-ice');
    const PX = 372;
    const lines = [[46, 'stick 2 m at 30°', 0], [78, 'stick and mirror meet at 60°', 1], [102, 'all angles 60°, all sides 2 m', 1], [136, 'height = 2 ÷ 2 = 1 m', 2], [160, 'sin 30° = 1 ÷ 2 = 0.5', 2], [194, 'shadow² = 4 − 1 = 3', 3], [218, 'shadow = 1.732 m, cos 30° = 0.866', 3], [254, '0.25 + 0.75 = 1 ✔', 4]].map(([y, s, k]) => ({ el: txt(g, PX, y, s, 'lb', 'start'), k }));
    const R1 = ['A stick 2 m long, leaning at 30° to the floor.', 'Mirror the stick in the floor, and join the two tops.', 'The height is half of 2 m, which is 1 m.', 'The shadow is √3 = 1.732 m.', 'Check, 0.5² + 0.866² = 0.25 + 0.75 = 1 ✔'];
    const R2 = ['How high is its top, and how long is its shadow?', 'The sticks meet at 60°, and the other two angles share 120°, so all three angles are 60° and all three sides are 2 m.', 'So sin 30° = 1 ÷ 2 = 0.5.', 'shadow² = 2² − 1² = 3, and cos 30° = 1.732 ÷ 2 = 0.866.', 'Height, shadow and stick obey sin²θ + cos²θ = 1.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        const m1 = k >= 1 ? (k === 1 ? e : 1) : 0;
        op(tri, m1 * 0.75); op(mirror, m1); op(pp, m1); op(arcLo, m1); op(lo30, m1); op(lm, m1); op(a60a, m1); op(a60b, m1);
        op(lpp, k === 1 ? e : 0);
        op(up, k >= 2 ? (k === 2 ? e : 1) : 0); op(lup, k >= 2 ? 1 : 0); op(llo, k >= 2 ? 1 : 0); op(rm, k >= 2 ? 1 : 0);
        op(shadow, k >= 3 ? (k === 3 ? e : 1) * 0.85 : 0); op(lsh, k >= 3 ? 1 : 0);
        lines.forEach(o => { op(o.el, k >= o.k ? 1 : 0); setAttr(o.el, 'class', k === o.k ? 'lb-s' : 'lb tc-ink3'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A3-m": {"steps": [[0, 0], [60, 144], [144, 156], [213, 250]]},
    "fig-A3-s5": {"steps": [[75, 75], [76, 93], [168, 185], [260, 261]]},
    "fig-A3-s8": {"steps": [[2, 2], [6, 47], [84, 121], [163, 226]], "acts": [{"turn": "A3s8-t", "at": 3, "to": 50, "goal": 60.0}, {"turn": "A3s8-t", "at": 81, "to": 124, "goal": 90.0}, {"turn": "A3s8-t", "at": 161, "to": 228, "goal": 0.0}], "careful": 1},
    "fig-A3-s11": {"steps": [[0, 0], [0, 50], [50, 150], [150, 240]], "acts": [{"turn": "A3s11-e", "at": 151, "to": 218, "goal": 80.0}]},
    "fig-A3-s14": {"steps": [[2, 2], [5, 56], [83, 134], [163, 214], [243, 294]], "acts": [{"turn": "A3s14-t", "at": 0, "to": 2, "goal": 0.0}, {"turn": "A3s14-t", "at": 3, "to": 58, "goal": 90.0}, {"turn": "A3s14-t", "at": 81, "to": 136, "goal": 180.0}, {"turn": "A3s14-t", "at": 161, "to": 216, "goal": 270.0}, {"turn": "A3s14-t", "at": 241, "to": 296, "goal": 360.0}]},
    "fig-A3-e1": {"steps": [[71, 71], [72, 156], [184, 243], [292, 293]]},
    "fig-A3-e2": {"steps": [[71, 71], [72, 89], [176, 193], [268, 269], [356, 358]]},
    "fig-A3-e3": {"steps": [[71, 71], [72, 91], [200, 219], [296, 315], [400, 402]]}
  });
})();
