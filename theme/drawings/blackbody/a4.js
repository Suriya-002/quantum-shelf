// The drawings of toolkit lesson A4, "Circles, balls and thin shells". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, bracket, circ, clear, g1, gaussR, lerp, line, lineEl, minus, mk, mul, op, pathEl, pos, rectEl, setAttr, setText, share, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const A4nf = v => String(Number(v.toFixed(2)));
  const A4poly = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z';
  // a pizza slice with its tip at (ax, ay), pointing along angle phi (screen angle), half-angle d
  const A4sector = (ax, ay, r, phi, d) => {
    const a1 = phi - d, a2 = phi + d;
    return `M${ax.toFixed(1)} ${ay.toFixed(1)} L${(ax + r * Math.cos(a1)).toFixed(1)} ${(ay + r * Math.sin(a1)).toFixed(1)} A${r} ${r} 0 0 1 ${(ax + r * Math.cos(a2)).toFixed(1)} ${(ay + r * Math.sin(a2)).toFixed(1)} Z`;
  };
  // n pizza slices that move from a circle (center cx, cy) to a row starting at x0 with bottom line yb, as p goes 0 → 1
  const A4pizza = (g, n, r) => {
    const els = [];
    for (let k = 0; k < n; k++) els.push(mk('path', { class: k % 2 ? 'f-heat-soft s-heat' : 'f-gold-soft s-gold', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, g));
    const D = Math.PI / n, s = r * Math.sin(D), h = r * Math.cos(D);
    return {
      els, s, h,
      set(p, cx, cy, x0, yb) {
        els.forEach((el, k) => {
          const phi0 = (k + 0.5) * 2 * D, up = k % 2 === 0, m = up ? k / 2 : (k - 1) / 2;
          const tx = up ? x0 + s + 2 * m * s : x0 + 2 * s + 2 * m * s, ty = up ? yb : yb - h;
          let tphi = up ? -Math.PI / 2 : Math.PI / 2;
          tphi += TAU * Math.round((phi0 - tphi) / TAU);
          el.setAttribute('d', A4sector(lerp(cx, tx, p), lerp(cy, ty, p), r, lerp(phi0, tphi, p), D));
        });
      }
    };
  };
  // orthographic view of a ball: turned by psi about the up axis, seen from a little above (eps)
  const A4view = (cx, cy, R, psi, eps) => (X, Y, Z) => {
    const X1 = X * Math.cos(psi) - Y * Math.sin(psi), Y1 = X * Math.sin(psi) + Y * Math.cos(psi);
    return [cx + R * X1, cy - R * (Z * Math.cos(eps) + Y1 * Math.sin(eps)), Y1 * Math.cos(eps) - Z * Math.sin(eps)];
  };
  // a great circle as two paths, the near half solid and the far half dashed; f(t) gives a point on the unit sphere
  const A4great = (front, back, V, f) => {
    let df = '', db = '', pf = false, pb = false;
    for (let i = 0; i <= 96; i++) {
      const t = TAU * i / 96, [x, y, d] = V(...f(t));
      if (d <= 0) { df += (pf ? ' L' : ' M') + x.toFixed(1) + ' ' + y.toFixed(1); pf = true; pb = false; }
      else { db += (pb ? ' L' : ' M') + x.toFixed(1) + ' ' + y.toFixed(1); pb = true; pf = false; }
    }
    front.setAttribute('d', df.trim() || 'M0 0'); back.setAttribute('d', db.trim() || 'M0 0');
  };
  const A4octant = V => {
    const pts = [];
    for (let i = 0; i <= 24; i++) { const t = Math.PI / 2 * i / 24; pts.push(V(Math.cos(t), Math.sin(t), 0)); }
    for (let i = 1; i <= 24; i++) { const t = Math.PI / 2 * i / 24; pts.push(V(0, Math.cos(t), Math.sin(t))); }
    for (let i = 1; i < 24; i++) { const t = Math.PI / 2 * i / 24; pts.push(V(Math.sin(t), 0, Math.cos(t))); }
    return A4poly(pts);
  };

  /* fig-A4-m: pizza slices into a rectangle */
  addAnim('fig-A4-m', () => {
    const g = $('A4m-g'), sl = $('A4m-n'), out = $('A4m-no'), r1 = $('A4m-r1'), r2 = $('A4m-r2');
    const CX = 150, CY = 142, R = 92, X0 = 304, YB = 196;
    const pg = mk('g', {}, g);
    const cLab = mk('g', {}, g);
    lineEl(cLab, 's-ink', 1.8, { x1: CX, y1: CY, x2: CX + R, y2: CY });
    circ(cLab, 'f-ink', CX, CY, 3);
    txt(cLab, CX + R / 2, CY - 11, 'r', 'lb-mth');
    txt(cLab, CX, CY + R + 22, 'circle of radius r', 'lb-xs');
    const rowLab = mk('g', {}, g);
    const bw = bracket(rowLab, 's-ink2', 'lb-xs'), vb = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4 }, rowLab), vl = txt(rowLab, X0 - 24, 0, 'r', 'lb-mth');
    let N = 0, pz = null, t = 0;
    const T = 12;
    const rebuild = n => { clear(pg); N = n; pz = A4pizza(pg, n, R); };
    rebuild(Number(sl.value));
    sl.addEventListener('input', () => rebuild(Number(sl.value)));
    return {
      step(dt) { t = (t + dt) % T; },
      draw() {
        if (Number(sl.value) !== N) rebuild(Number(sl.value));
        setText(out, N + ' slices');
        const p = t < 9 ? sm((t - 2.2) / 2.6) : 1 - sm((t - 9) / 2.2);
        pz.set(p, CX, CY, X0, YB);
        op(cLab, 1 - p * 2); op(rowLab, (p - 0.6) / 0.4);
        const xl = X0 + pz.s / 2, xr = X0 + (N + 0.5) * pz.s;
        bw.set(xl, xr, YB + 30, 'half the crust ≈ πr', true);
        vb.setAttribute('d', `M${X0 - 6} ${(YB - pz.h).toFixed(1)} H${X0 - 12} V${YB} H${X0 - 6}`);
        vl.setAttribute('y', (YB - pz.h / 2).toFixed(1));
        const wf = N * Math.sin(Math.PI / N) / Math.PI, hf = Math.cos(Math.PI / N);
        if (p < 0.02) { setText(r1, 'A circle of radius r, cut into ' + N + ' equal slices.'); setText(r2, 'Half the slices point up and half point down, so half the crust ends up on top and half on the bottom.'); }
        else if (p < 0.98) { setText(r1, 'Lay the slices head to toe, pointing up and down in turn.'); setText(r2, 'Half the slices point up and half point down, so half the crust ends up on top and half on the bottom.'); }
        else { setText(r1, N + ' slices make a shape ' + wf.toFixed(3) + ' × πr wide and ' + hf.toFixed(3) + ' × r tall.'); setText(r2, 'So its area is close to πr × r = πr². With more slices both numbers get closer to 1.'); }
      }
    };
  });

  /* fig-A4-s1: a wheel rolls one turn */
  addAnim('fig-A4-s1', () => {
    const g = $('A4s1-g'), r1 = $('A4s1-r1'), r2 = $('A4s1-r2');
    const GY = 172, RW = 42, X0 = 70, LEN = Math.PI * 2 * RW;
    lineEl(g, 's-ink3', 2, { x1: 30, y1: GY, x2: 380, y2: GY });
    const trail = lineEl(g, 's-heat', 5, { 'stroke-linecap': 'butt' });
    const wheel = mk('g', {}, g);
    circ(wheel, 'f-panel s-ink2', 0, 0, RW, { 'stroke-width': 2 });
    const sp1 = lineEl(wheel, 's-ink3', 1.4), sp2 = lineEl(wheel, 's-ink3', 1.4);
    const rim = circ(wheel, 'f-heat', 0, RW, 5.5);
    const dia = lineEl(wheel, 's-ice', 2.4);
    const ruler = mk('g', {}, g);
    for (let k = 0; k <= 3; k++) lineEl(ruler, 's-ink2', 1.4, { x1: X0 + 2 * RW * k, y1: GY + 14, x2: X0 + 2 * RW * k, y2: GY + 26 });
    lineEl(ruler, 's-heat', 1.4, { x1: X0 + LEN, y1: GY + 14, x2: X0 + LEN, y2: GY + 26 });
    lineEl(ruler, 's-ink2', 1, { x1: X0, y1: GY + 20, x2: X0 + LEN, y2: GY + 20 });
    ['1 d', '2 d', '3 d'].forEach((s, k) => txt(ruler, X0 + 2 * RW * (k + 0.5), GY + 36, s, 'lb-xs'));
    txt(ruler, X0 + LEN + 6, GY + 36, '+ 0.14 d', 'lb-xs tc-heat', 'start');
    const pan = mk('g', {}, g), PX = 430;
    txt(pan, PX, 70, 'distance around = C', 'lb', 'start');
    txt(pan, PX, 96, 'distance across = d', 'lb', 'start');
    txt(pan, PX, 132, 'C ÷ d = 3.14159…', 'lb-s', 'start');
    txt(pan, PX, 166, 'C = π × d = 2πr', 'lb-mth', 'start');
    let t = 0;
    const T = 9.5;
    return {
      step(dt) { t = (t + dt) % T; },
      draw() {
        const p = sm(t / 4), back = t > 8.6 ? sm((t - 8.6) / 0.8) : 0, f = p * (1 - back);
        const s = LEN * f, cx = X0 + s, phi = s / RW;
        wheel.setAttribute('transform', `translate(${cx.toFixed(1)} ${GY - RW})`);
        line(sp1, -RW * Math.sin(phi), RW * Math.cos(phi), RW * Math.sin(phi), -RW * Math.cos(phi));
        line(sp2, -RW * Math.cos(phi), -RW * Math.sin(phi), RW * Math.cos(phi), RW * Math.sin(phi));
        pos(rim, -RW * Math.sin(phi), RW * Math.cos(phi));
        line(dia, -RW, 0, RW, 0); op(dia, f < 0.02 ? 1 : 0);
        line(trail, X0, GY, Math.max(X0 + 0.5, cx), GY);
        const done = t > 4 && t < 8.6 ? sm((t - 4) / 0.6) : 0;
        op(ruler, done); op(pan, done);
        setText(r1, done > 0.5 ? 'The painted line is 3.14 diameters long.' : 'The wheel rolls one full turn and paints its edge onto the ground.');
        setText(r2, 'For every circle, the distance around ÷ the distance across = 3.14159…, called π. So C = π × d = 2πr.');
      }
    };
  });

  /* fig-A4-s4: stretch a circle into an ellipse */
  addAnim('fig-A4-s4', () => {
    const g = $('A4s4-g'), sa = $('A4s4-a'), sb = $('A4s4-b'), oa = $('A4s4-ao'), ob = $('A4s4-bo'), r1 = $('A4s4-r1'), r2 = $('A4s4-r2'), svg = g.ownerSVGElement;
    const CX = 120, CY = 140, U = 56, EX = 440, CELL = 14;
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const cpC = mk('clipPath', { id: 'A4s4-cc' }, defs); circ(cpC, '', CX, CY, U);
    const cpE = mk('clipPath', { id: 'A4s4-ce' }, defs); const clipE = mk('ellipse', { cx: EX, cy: CY, rx: U, ry: U }, cpE);
    circ(g, 'f-ice-soft s-ice', CX, CY, U, { 'stroke-width': 1.6 });
    const gc = mk('g', { 'clip-path': 'url(#A4s4-cc)' }, g);
    rectEl(gc, 'f-gold', CX + CELL, CY - 2 * CELL, CELL, CELL);
    for (let k = -4; k <= 4; k++) { lineEl(gc, 's-ice', 0.8, { x1: CX + k * CELL, y1: CY - U, x2: CX + k * CELL, y2: CY + U, opacity: 0.6 }); lineEl(gc, 's-ice', 0.8, { x1: CX - U, y1: CY + k * CELL, x2: CX + U, y2: CY + k * CELL, opacity: 0.6 }); }
    lineEl(g, 's-ink', 1.6, { x1: CX, y1: CY, x2: CX + U, y2: CY }); txt(g, CX + U / 2, CY + 13, '1', 'lb-mth');
    lineEl(g, 's-ink', 1.6, { x1: CX, y1: CY, x2: CX, y2: CY - U }); txt(g, CX - 10, CY - U / 2, '1', 'lb-mth');
    txt(g, CX, CY + U + 20, 'circle, area π', 'lb-xs');
    txt(g, 222, 62, 'stretch →', 'lb-s');
    const ell = mk('ellipse', { class: 'f-ice-soft s-ice', cx: EX, cy: CY, rx: U, ry: U, 'stroke-width': 1.6 }, g);
    const ge = mk('g', { 'clip-path': 'url(#A4s4-ce)' }, g);
    const hiCell = rectEl(ge, 'f-gold', 0, 0, 1, 1);
    const vls = [], hls = [];
    for (let k = -12; k <= 12; k++) { vls.push(lineEl(ge, 's-ice', 0.8, { opacity: 0.6 })); hls.push(lineEl(ge, 's-ice', 0.8, { opacity: 0.6 })); }
    const ax = lineEl(g, 's-ink', 1.6), ay = lineEl(g, 's-ink', 1.6);
    const la = txt(g, 0, 0, 'a', 'lb-mth'), lb = txt(g, 0, 0, 'b', 'lb-mth'), le = txt(g, EX, 0, 'ellipse, area π × a × b', 'lb-xs');
    let t = 0, demo = !reduceMotion;
    const stop = () => { demo = false; };
    sa.addEventListener('input', stop); sb.addEventListener('input', stop);
    return {
      step(dt) {
        t += dt;
        if (demo) { sa.value = (1.65 + 1.0 * Math.sin(TAU * t / 11 + 0.3576)).toFixed(1); sb.value = (1.15 + 0.5 * Math.sin(TAU * t / 7 + 0.7754)).toFixed(1); }
      },
      draw() {
        const a = Number(sa.value), b = Number(sb.value), rx = U * a, ry = U * b;
        setText(oa, A4nf(a)); setText(ob, A4nf(b));
        [ell, clipE].forEach(e => { e.setAttribute('rx', rx.toFixed(1)); e.setAttribute('ry', ry.toFixed(1)); });
        vls.forEach((l, i) => { const k = i - 12, x = EX + k * CELL * a; line(l, x, CY - ry, x, CY + ry); });
        hls.forEach((l, i) => { const k = i - 12, y = CY + k * CELL * b; line(l, EX - rx, y, EX + rx, y); });
        hiCell.setAttribute('x', (EX + CELL * a).toFixed(1)); hiCell.setAttribute('y', (CY - 2 * CELL * b).toFixed(1)); hiCell.setAttribute('width', (CELL * a).toFixed(1)); hiCell.setAttribute('height', (CELL * b).toFixed(1));
        line(ax, EX, CY, EX + rx, CY); line(ay, EX, CY, EX, CY - ry);
        la.setAttribute('x', (EX + rx / 2).toFixed(1)); la.setAttribute('y', (CY + 13).toFixed(1));
        lb.setAttribute('x', (EX - 10).toFixed(1)); lb.setAttribute('y', (CY - ry / 2).toFixed(1));
        le.setAttribute('y', (CY + ry + 18).toFixed(1));
        setText(r1, 'Stretch sideways by a = ' + A4nf(a) + ' and upward by b = ' + A4nf(b) + '.');
        setText(r2, 'Every tiny square becomes ' + A4nf(a) + ' × ' + A4nf(b) + ' = ' + A4nf(a * b) + ' times bigger, so the area is π × ' + A4nf(a) + ' × ' + A4nf(b) + ' = ' + (Math.PI * a * b).toFixed(2) + '.');
      }
    };
  });

  /* fig-A4-s7: Archimedes' hat box, a band and its ring */
  addAnim('fig-A4-s7', () => {
    const g = $('A4s7-g'), sl = $('A4s7-z'), out = $('A4s7-zo'), r1 = $('A4s7-r1'), r2 = $('A4s7-r2'), svg = g.ownerSVGElement;
    const CX = 170, CY = 150, R = 96, HB = 0.09;
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const cp = mk('clipPath', { id: 'A4s7-cp' }, defs); circ(cp, '', CX, CY, R);
    // front view: can and ball
    rectEl(g, 'f-gold-soft', CX - R, CY - R, 2 * R, 2 * R, { opacity: 0.35 });
    const ring = rectEl(g, 'f-gold', CX - R, 0, 2 * R, 1, { opacity: 0.75 });
    circ(g, 'f-ice-soft s-ice', CX, CY, R, { 'stroke-width': 1.6 });
    const bandG = mk('g', { 'clip-path': 'url(#A4s7-cp)' }, g);
    const band = rectEl(bandG, 'f-heat', CX - R, 0, 2 * R, 1, { opacity: 0.85 });
    lineEl(g, 's-gold', 1.6, { x1: CX - R, y1: CY - R, x2: CX - R, y2: CY + R }); lineEl(g, 's-gold', 1.6, { x1: CX + R, y1: CY - R, x2: CX + R, y2: CY + R });
    mk('ellipse', { class: 's-gold', fill: 'none', cx: CX, cy: CY - R, rx: R, ry: 11, 'stroke-width': 1.6 }, g);
    mk('ellipse', { class: 's-gold', fill: 'none', cx: CX, cy: CY + R, rx: R, ry: 11, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, g);
    txt(g, CX, 26, 'ball in a can', 'lb-xs');
    txt(g, CX, CY + R + 26, 'band (orange) and ring (gold)', 'lb-xs');
    // side view, magnified
    const OX = 390, OY = 150, RS = 112, CANX = OX + RS, HV = 26;
    lineEl(g, 's-ink3', 1, { x1: OX, y1: OY - RS - 10, x2: OX, y2: OY + RS + 10, 'stroke-dasharray': '3 4' });
    pathEl(g, 's-ice', 1.6).setAttribute('d', `M${OX} ${OY + RS} A${RS} ${RS} 0 0 0 ${OX} ${OY - RS}`);
    lineEl(g, 's-gold', 1.6, { x1: CANX, y1: OY - RS, x2: CANX, y2: OY + RS });
    txt(g, OX + RS / 2, 26, 'side view, band drawn big', 'lb-xs');
    circ(g, 'f-ink', OX, OY, 3);
    const bigT = mk('path', { class: 'f-ice-soft', opacity: 0.8 }, g), smallT = mk('path', { class: 'f-heat-soft' }, g);
    const rad = lineEl(g, 's-ink2', 1.6), rho = lineEl(g, 's-ice', 1.6, { 'stroke-dasharray': '5 3' }), zl = lineEl(g, 's-ink3', 1.6);
    const bseg = lineEl(g, 's-heat', 5, { 'stroke-linecap': 'butt' }), cseg = lineEl(g, 's-gold', 5, { 'stroke-linecap': 'butt' });
    const g1 = lineEl(g, 's-line', 1, { 'stroke-dasharray': '3 3' }), g2 = lineEl(g, 's-line', 1, { 'stroke-dasharray': '3 3' });
    const lr = txt(g, 0, 0, 'r', 'lb-mth'), lrho = txt(g, 0, 0, 'ρ', 'lb-mth tc-ice'), lz = txt(g, 0, 0, 'z', 'lb-mth', 'end'), lw = txt(g, 0, 0, 'w', 'lb-mth tc-heat', 'end'), lh = txt(g, CANX + 10, 0, 'h', 'lb-mth tc-gold', 'start');
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) sl.value = (Math.round((0.5 + 0.4 * Math.sin(TAU * t / 12)) * 20) / 20).toFixed(2); },
      draw() {
        const z = Number(sl.value), c = Math.sqrt(1 - z * z);
        setText(out, 'z = ' + z.toFixed(2) + ' r');
        const y1 = CY - R * (z + HB / 2), y2 = CY - R * (z - HB / 2);
        ring.setAttribute('y', y1.toFixed(1)); ring.setAttribute('height', (y2 - y1).toFixed(1));
        band.setAttribute('y', y1.toFixed(1)); band.setAttribute('height', (y2 - y1).toFixed(1));
        const Px = OX + RS * c, Py = OY - RS * z;
        bigT.setAttribute('d', A4poly([[OX, OY], [OX, Py], [Px, Py]]));
        line(rad, OX, OY, Px, Py); line(rho, OX, Py, Px, Py); line(zl, OX, OY, OX, Py);
        const wv = HV / c, tx = -z, ty = -c; // tangent, upward along the skin (screen)
        const ax = Px - tx * wv / 2, ay = Py - ty * wv / 2, bx = Px + tx * wv / 2, by = Py + ty * wv / 2;
        line(bseg, ax, ay, bx, by);
        smallT.setAttribute('d', A4poly([[ax, ay], [bx, by], [bx, ay]]));
        line(cseg, CANX, Py - HV / 2, CANX, Py + HV / 2);
        line(g1, bx, by, CANX, Py - HV / 2); line(g2, ax, ay, CANX, Py + HV / 2);
        lr.setAttribute('x', ((OX + Px) / 2 - 10 * z).toFixed(1)); lr.setAttribute('y', ((OY + Py) / 2 + (z >= 0 ? 12 : -12)).toFixed(1));
        lrho.setAttribute('x', ((OX + Px) / 2).toFixed(1)); lrho.setAttribute('y', (Py + (z >= 0 ? -10 : 12)).toFixed(1));
        lz.setAttribute('x', (OX - 7).toFixed(1)); lz.setAttribute('y', ((OY + Py) / 2).toFixed(1)); op(lz, Math.abs(z) > 0.12 ? 1 : 0);
        lw.setAttribute('x', (Px - 12).toFixed(1)); lw.setAttribute('y', (Py + (z >= 0 ? 15 : -15)).toFixed(1));
        lh.setAttribute('y', Py.toFixed(1));
        const f1 = Math.round(c * 1000) / 1000, f2 = Math.round(1000 / c) / 1000;
        setText(r1, 'At height z = ' + z.toFixed(2) + ' r, the band is ' + f1.toFixed(3) + ' times as long around as the can’s ring, and ' + f2.toFixed(3) + ' times as wide.');
        setText(r2, f1.toFixed(3) + ' × ' + f2.toFixed(3) + ' = ' + (f1 * f2).toFixed(2) + ', so the band and the ring have the same area, 2πr × h.');
      }
    };
  });

  /* fig-A4-s9: a cube splits into three equal pyramids */
  addAnim('fig-A4-s9', () => {
    const g = $('A4s9-g'), r1 = $('A4s9-r1'), r2 = $('A4s9-r2');
    const S = stager('A4s9', 4, [3.4, 4.4, 4.8, 6]);
    const K = 110, dk = 0.5, ang = 0.62, OXc = 92, OYc = 238;
    const P = (x, y, z, dx) => [OXc + (dx || 0) + K * x + K * dk * Math.cos(ang) * y, OYc - K * z - K * dk * Math.sin(ang) * y];
    const V = [0, 0, 1];
    const pyr = [
      { base: [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], col: 'heat', ex: [21, -15], dx: 340 },
      { base: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], col: 'ice', ex: [0, 26], dx: 0 },
      { base: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], col: 'gold', ex: [26, 0], dx: 170 }
    ];
    const cubeG = mk('g', {}, g);
    const cubeE = [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 0, 1], [1, 0, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]], [[0, 1, 1], [0, 0, 1]]];
    cubeE.forEach(([a, b]) => { const p = P(...a), q = P(...b); lineEl(cubeG, 's-ink2', 1.6, { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }); });
    [[[0, 0, 0], [0, 1, 0]], [[0, 1, 0], [1, 1, 0]], [[0, 1, 0], [0, 1, 1]]].forEach(([a, b]) => { const p = P(...a), q = P(...b); lineEl(cubeG, 's-ink3', 1.2, { x1: p[0], y1: p[1], x2: q[0], y2: q[1], 'stroke-dasharray': '4 4' }); });
    const sL = [txt(cubeG, (P(0, 0, 0)[0] + P(1, 0, 0)[0]) / 2, OYc + 15, 's', 'lb-mth'), txt(cubeG, P(0, 0, 0.5)[0] - 12, P(0, 0, 0.5)[1], 's', 'lb-mth'), txt(cubeG, P(1, 0.5, 0)[0] + 12, P(1, 0.5, 0)[1] + 8, 's', 'lb-mth')];
    const vDot = circ(g, 'f-violet', 0, 0, 5);
    const parts = pyr.map(o => {
      const gg = mk('g', {}, g);
      const faces = [0, 1, 2, 3].map(() => mk('path', { class: 'f-' + o.col + '-soft s-' + o.col, 'stroke-width': 1.4, 'stroke-linejoin': 'round', 'fill-opacity': 0.6 }, gg));
      const base = mk('path', { class: 'f-' + o.col + ' s-' + o.col, 'stroke-width': 1.4, 'fill-opacity': 0.45 }, gg);
      const lab = txt(gg, 0, 262, '⅓ of the cube', 'lb-xs');
      return { o, gg, faces, base, lab };
    });
    const top = txt(g, 340, 30, '', 'lb-s');
    const R1 = ['A cube with side s.', 'It splits into 3 pyramids that share one top corner.', 'The 3 pyramids are copies of each other, turned different ways.', 'A pyramid’s volume = ⅓ × base area × height.'];
    const R2 = ['Its volume is s × s × s = s³.', 'Each pyramid’s base is one face of the cube, and its tip (violet dot) is s above that base.', 'So each one is a third of the cube, s³ ÷ 3.', 'Here ⅓ × s² × s = s³ ÷ 3, which matches.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(cubeG, k === 0 ? 1 : k === 1 ? 1 - e * 0.7 : 0.15);
        sL.forEach(l => op(l, k === 0 ? 1 : 0));
        parts.forEach((pt, i) => {
          const { o } = pt;
          const ex = k === 1 ? e : k === 2 ? 1 - e : 0, sp = k === 2 ? e : k === 3 ? 1 : 0;
          const dx = o.ex[0] * ex + o.dx * sp, dy = o.ex[1] * ex;
          const Q = c => { const p = P(c[0], c[1], c[2], dx); return [p[0], p[1] + dy]; };
          const v = Q(V), b = o.base.map(Q);
          pt.faces.forEach((f, j) => f.setAttribute('d', A4poly([v, b[j], b[(j + 1) % 4]])));
          pt.base.setAttribute('d', A4poly(b));
          op(pt.gg, k === 0 ? 0 : 1);
          pt.lab.setAttribute('x', (o.dx + OXc + 77).toFixed(1)); op(pt.lab, k >= 2 && sp > 0.9 ? 1 : 0);
          if (i === 1) { const vv = Q(V); pos(vDot, vv[0], vv[1]); }
        });
        op(vDot, k === 1 ? 1 : 0);
        setText(top, k === 3 ? 'each pyramid = ⅓ × s² × s' : k === 2 ? '3 equal pyramids' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A4-s10: a ball is many thin pyramids */
  addAnim('fig-A4-s10', () => {
    const g = $('A4s10-g'), sl = $('A4s10-n'), out = $('A4s10-no'), r1 = $('A4s10-r1'), r2 = $('A4s10-r2');
    const CX = 170, CY = 142, R = 104;
    const sg = mk('g', {}, g);
    let N = 0, els = [];
    const rebuild = n => { clear(sg); N = n; els = []; for (let k = 0; k < n; k++) els.push(mk('path', { class: k % 2 ? 'f-ice-soft s-ice' : 'f-panel s-ice', 'stroke-width': 1, d: A4sector(CX, CY, R, (k + 0.5) * TAU / n, Math.PI / n) }, sg)); };
    rebuild(Number(sl.value));
    const hi = mk('path', { class: 'f-heat s-heat', 'stroke-width': 1.4, opacity: 0.85 }, g);
    const hgt = lineEl(g, 's-ink', 1.4, { 'stroke-dasharray': '4 3' });
    circ(g, 'f-ink', CX, CY, 3.5);
    txt(g, CX, CY + R + 22, 'the ball, cut through its middle', 'lb-xs');
    // a thin pyramid in 3D
    const T = [476, 236], B = [[446, 72], [494, 72], [514, 54], [466, 54]];
    mk('path', { class: 'f-heat-soft s-heat', 'stroke-width': 1.4, d: A4poly(B) }, g);
    B.forEach(b => lineEl(g, 's-heat', 1.4, { x1: T[0], y1: T[1], x2: b[0], y2: b[1] }));
    lineEl(g, 's-ink', 1.4, { x1: T[0], y1: T[1], x2: 480, y2: 63, 'stroke-dasharray': '4 3' });
    circ(g, 'f-ink', T[0], T[1], 3.5);
    txt(g, 526, 58, 'tiny patch of skin', 'lb-xs', 'start');
    txt(g, 494, 150, 'height r', 'lb-xs', 'start');
    txt(g, 490, 240, 'tip at the center', 'lb-xs', 'start');
    txt(g, 400, 26, 'one thin pyramid, in 3D', 'lb-xs', 'start');
    let t = 0;
    sl.addEventListener('input', () => rebuild(Number(sl.value)));
    return {
      step(dt) { t += dt; },
      draw() {
        if (Number(sl.value) !== N) rebuild(Number(sl.value));
        setText(out, N + ' pieces');
        const k = Math.floor(t / 0.45) % N, ph = (k + 0.5) * TAU / N;
        hi.setAttribute('d', A4sector(CX, CY, R, ph, Math.PI / N));
        line(hgt, CX, CY, CX + R * Math.cos(ph), CY + R * Math.sin(ph));
        setText(r1, 'The ball is cut into ' + N + ' thin pieces that all meet at the center.');
        setText(r2, 'In 3D each piece is a thin pyramid, with its tip at the center, height r, and a tiny patch of skin as its base.');
      }
    };
  });

  /* fig-A4-s12: three cuts make eight equal pieces */
  addAnim('fig-A4-s12', () => {
    const g = $('A4s12-g'), r1 = $('A4s12-r1'), r2 = $('A4s12-r2');
    const S = stager('A4s12', 5, [3, 3.6, 3.6, 3.6, 6]);
    const CX = 190, CY = 148, R = 104, EPS = 0.35, PSI0 = -3 * Math.PI / 4;
    circ(g, 'f-ice-soft s-ice', CX, CY, R, { 'stroke-width': 1.6 });
    const oct = mk('path', { class: 'f-heat', opacity: 0 }, g);
    const cuts = [0, 1, 2].map(() => ({ f: pathEl(g, 's-ink2', 2), b: pathEl(g, 's-ink3', 1.2, { 'stroke-dasharray': '4 4' }) }));
    const axG = mk('g', {}, g);
    const axL = ['x', 'y', 'z'].map(s => ({ ln: lineEl(axG, 's-ink2', 1.6), t: txt(axG, 0, 0, s, 'lb-mth') }));
    const big = txt(g, 470, 104, '', 'lb-xl'), cap = txt(g, 470, 140, '', 'lb'), form = txt(g, 470, 186, '', 'lb-mth');
    txt(g, 470, 72, 'pieces', 'lb-xs');
    const F = [t => [0, Math.cos(t), Math.sin(t)], t => [Math.cos(t), 0, Math.sin(t)], t => [Math.cos(t), Math.sin(t), 0]];
    const R1 = ['A ball of radius r.', 'Cut it in half, from top to bottom.', 'Cut again from top to bottom, at a right angle to the first cut.', 'Cut once more, round the middle.', 'Keep the piece where x, y and z are all positive.'];
    const R2 = ['Its volume is (4/3)πr³.', '2 equal pieces.', '4 equal pieces, like orange wedges.', '8 equal pieces.', 'Its volume is (4/3)πr³ ÷ 8 = πr³/6.'];
    const CNT = ['1', '2', '4', '8', '8'], CAP = ['the whole ball', 'after cut 1', 'after cut 2', 'after cut 3', 'one piece'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, V = A4view(CX, CY, R, PSI0 + 0.45 * Math.sin(0.55 * t), EPS);
        cuts.forEach((c, i) => { A4great(c.f, c.b, V, F[i]); const on = k >= i + 1 ? (k === i + 1 ? S.e(0.7) : 1) : 0; op(c.f, on); op(c.b, on * 0.8); });
        oct.setAttribute('d', A4octant(V)); op(oct, k === 4 ? 0.6 * S.e(0.8) : 0);
        [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((d, i) => { const a = V(d[0], d[1], d[2]), b = V(1.18 * d[0], 1.18 * d[1], 1.18 * d[2]), c = V(1.3 * d[0], 1.3 * d[1], 1.3 * d[2]); line(axL[i].ln, a[0], a[1], b[0], b[1]); axL[i].t.setAttribute('x', c[0].toFixed(1)); axL[i].t.setAttribute('y', c[1].toFixed(1)); });
        op(axG, k === 4 ? S.e(0.8) : 0);
        setText(big, CNT[k]); setText(cap, CAP[k]); setText(form, k === 4 ? '(4/3)πr³ ÷ 8 = πr³/6' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A4-s13: a thin ring straightens into a strip */
  addAnim('fig-A4-s13', () => {
    const g = $('A4s13-g'), r1 = $('A4s13-r1'), r2 = $('A4s13-r2');
    const AX = 200, AY = 176, RM = 54, TH = 10, LEN = TAU * RM;
    const strip = mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, g);
    const ringLab = mk('g', {}, g);
    lineEl(ringLab, 's-ink', 1.4, { x1: AX, y1: AY - RM, x2: AX + RM * Math.cos(-0.6), y2: AY - RM + RM * Math.sin(-0.6) });
    circ(ringLab, 'f-ink', AX, AY - RM, 3);
    txt(ringLab, AX + 15, AY - RM - 26, 'r', 'lb-mth');
    txt(ringLab, AX + RM + 26, AY - RM, 'thickness t', 'lb-xs', 'start');
    const stripLab = mk('g', {}, g);
    bracket(stripLab, 's-ink2', 'lb-xs').set(AX, AX + LEN, AY + TH / 2 + 8, 'length 2πr', true);
    txt(stripLab, AX + LEN + 10, AY, 't', 'lb-mth', 'start');
    txt(g, 340, 26, 'a slice through a thin shell is a thin ring', 'lb-xs');
    let t = 0;
    const T = 10;
    return {
      step(dt) { t = (t + dt) % T; },
      draw() {
        const p = t < 8 ? sm((t - 2) / 2.8) : 1 - sm((t - 8) / 1.6);
        const kap = (1 - p) / RM;
        const C = u => kap < 1e-6 ? [AX + u, AY, 0] : [AX + Math.sin(kap * u) / kap, AY - (1 - Math.cos(kap * u)) / kap, kap * u];
        const out = [], inn = [];
        for (let i = 0; i <= 120; i++) {
          const u = LEN * i / 120, [x, y, a] = C(u), nx = -Math.sin(a), ny = -Math.cos(a);
          out.push([x - nx * TH / 2, y - ny * TH / 2]); inn.push([x + nx * TH / 2, y + ny * TH / 2]);
        }
        strip.setAttribute('d', A4poly(out.concat(inn.reverse())));
        op(ringLab, 1 - p * 3); op(stripLab, (p - 0.7) / 0.3);
        setText(r1, p < 0.5 ? 'Cut a thin ring and straighten it out.' : 'Straightened out, the ring is a strip 2πr long and t thick.');
        setText(r2, 'So its area is very nearly 2πr × t. A thin shell does the same in 3D, with the skin area 4πr² in place of the length 2πr.');
      }
    };
  });

  /* fig-A4-s14: random directions spread evenly in height */
  addAnim('fig-A4-s14', () => {
    const g = $('A4s14-g'), r1 = $('A4s14-r1'), r2 = $('A4s14-r2'), svg = g.ownerSVGElement;
    const CX = 160, CY = 140, R = 104, NB = 10, MAX = 600;
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const cp = mk('clipPath', { id: 'A4s14-cp' }, defs); circ(cp, '', CX, CY, R);
    circ(g, 'f-panel', CX, CY, R);
    const bandG = mk('g', { 'clip-path': 'url(#A4s14-cp)' }, g);
    for (let i = 0; i < NB; i += 2) rectEl(bandG, 'f-ice-soft', CX - R, CY - R + i * 2 * R / NB, 2 * R, 2 * R / NB);
    circ(g, 's-ice', CX, CY, R, { fill: 'none', 'stroke-width': 1.6 });
    const dg = mk('g', {}, g);
    const rnd = mul(11), dirs = [];
    for (let i = 0; i < MAX; i++) { const x = gaussR(rnd), y = gaussR(rnd), z = gaussR(rnd), l = Math.hypot(x, y, z) || 1; dirs.push([x / l, y / l, z / l]); }
    const dots = dirs.map(d => circ(dg, d[1] < 0 ? 'f-ice-strong' : 'f-ice', CX + R * d[0], CY - R * d[2], d[1] < 0 ? 2.4 : 1.8, { opacity: 0 }));
    // bar chart of heights
    const BX = 330, BW = 30, BY = 222, KH = 2.6;
    lineEl(g, 's-ink3', 1, { x1: BX - 4, y1: BY, x2: BX + NB * BW, y2: BY });
    const bars = []; for (let i = 0; i < NB; i++) bars.push(rectEl(g, 'f-violet', BX + i * BW + 3, BY, BW - 6, 0, { opacity: 0.8 }));
    const lvl = lineEl(g, 's-ink2', 1.2, { 'stroke-dasharray': '5 4' });
    txt(g, BX, BY + 14, '−1', 'lb-m'); txt(g, BX + NB * BW / 2, BY + 14, '0', 'lb-m'); txt(g, BX + NB * BW, BY + 14, '1', 'lb-m');
    txt(g, BX + NB * BW / 2, BY + 32, 'height of the tip, from −1 to 1', 'lb-xs');
    txt(g, BX - 4, 40, 'dots in each band', 'lb-xs', 'start');
    let n = 0, hold = 0;
    $('A4s14-reset').addEventListener('click', () => { n = 0; hold = 0; });
    return {
      step(dt) { if (n < MAX) n = Math.min(MAX, n + 70 * dt); else { hold += dt; if (hold > 2.5) { n = 0; hold = 0; } } },
      draw() {
        const m = Math.floor(n), cnt = new Array(NB).fill(0);
        for (let i = 0; i < MAX; i++) { const on = i < m; op(dots[i], on ? 1 : 0); if (on) cnt[Math.min(NB - 1, Math.floor((dirs[i][2] + 1) / 2 * NB))]++; }
        bars.forEach((b, i) => { const h = cnt[i] * KH * (NB / 60) * 4; b.setAttribute('y', (BY - h).toFixed(1)); b.setAttribute('height', h.toFixed(1)); });
        const lv = BY - (m / NB) * KH * (NB / 60) * 4; line(lvl, BX - 4, lv, BX + NB * BW, lv); op(lvl, m > 0 ? 1 : 0);
        setText(r1, m + ' arrows pointing every which way, with their tips shown as dots.');
        setText(r2, m >= 50 ? 'Each band of equal height catches about a tenth of them, about ' + Math.round(m / NB) + ' each, so every height between −1 and 1 is equally likely.' : 'Each band of equal height catches about the same number of dots.');
      }
    };
  });

  /* fig-A4-e1: a circle of radius 10 cm */
  addAnim('fig-A4-e1', () => {
    const g = $('A4e1-g'), r1 = $('A4e1-r1'), r2 = $('A4e1-r2'), svg = g.ownerSVGElement;
    const S = stager('A4e1', 4, [3.4, 5, 4.8, 6], 'A4-ex1-w');
    const PX = 6, R = 60, CX = 110, CY = 116, GY = 222, X0 = 50;
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const cp = mk('clipPath', { id: 'A4e1-cp' }, defs); circ(cp, '', CX, CY, R);
    const disc = circ(g, 'f-ice-soft s-ice', CX, CY, R, { 'stroke-width': 1.6 });
    const grid = mk('g', { 'clip-path': 'url(#A4e1-cp)' }, g);
    for (let k = -10; k <= 10; k++) { lineEl(grid, 's-ice', 0.6, { x1: CX + k * PX, y1: CY - R, x2: CX + k * PX, y2: CY + R, opacity: 0.55 }); lineEl(grid, 's-ice', 0.6, { x1: CX - R, y1: CY + k * PX, x2: CX + R, y2: CY + k * PX, opacity: 0.55 }); }
    const rl = mk('g', {}, g);
    lineEl(rl, 's-ink', 1.6, { x1: CX, y1: CY, x2: CX + R, y2: CY }); circ(rl, 'f-ink', CX, CY, 3); txt(rl, CX + R / 2, CY - 11, '10 cm', 'lb-xs');
    const crust = lineEl(g, 's-heat', 5, { 'stroke-linecap': 'butt' });
    const ruler = mk('g', {}, g);
    for (let k = 0; k <= 6; k++) { lineEl(ruler, 's-ink3', 1, { x1: X0 + 60 * k, y1: GY + 6, x2: X0 + 60 * k, y2: GY + 13 }); txt(ruler, X0 + 60 * k, GY + 23, String(10 * k), 'lb-m'); }
    const cEnd = txt(ruler, X0 + TAU * R, GY - 14, '62.83 cm', 'lb-xs tc-heat');
    txt(ruler, X0 + 6, GY + 40, 'cm', 'lb-xs', 'start');
    const pzG = mk('g', {}, g);
    const pz = A4pizza(pzG, 24, R);
    const XR = 300, YB = 170;
    const recLab = mk('g', {}, g);
    bracket(recLab, 's-ink2', 'lb-xs').set(XR + pz.s / 2, XR + 24.5 * pz.s, YB + 14, '31.42 cm', true);
    txt(recLab, XR - 14, YB - pz.h / 2, '10 cm', 'lb-xs', 'end');
    const t1 = txt(g, 330, 70, '', 'lb-mth', 'start'), t2 = txt(g, 330, 96, '', 'lb-xs', 'start');
    const R1 = ['A circle of radius 10 cm.', 'C = 2πr = 2 × 3.14159 × 10 = 62.83 cm.', 'A = πr² = 3.14159 × 10 × 10 = 314.16 cm².', 'Check, 31.42 cm × 10 cm = 314.2 cm² ✔'];
    const R2 = ['Find the distance around it and the area inside it.', 'Rolled out flat, the edge is 62.83 cm long, 3.14 times the 20 cm diameter.', 'About 314 little squares of 1 cm × 1 cm fit inside.', 'Half the crust, πr = 31.42 cm, makes the long side, and r = 10 cm the short side.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        op(rl, k <= 1 ? 1 : 0.0);
        line(crust, X0, GY, X0 + TAU * R * (k === 1 ? e : k > 1 ? 1 : 0) + 0.01, GY); op(crust, k >= 1 ? (k === 3 ? 0.35 : 1) : 0);
        op(ruler, k === 1 ? e : k === 2 ? 0.35 : 0); op(cEnd, k === 1 ? e : 0);
        op(grid, k === 2 ? S.e(0.8) : 0); op(disc, k === 3 ? 0 : 1);
        if (k === 3) { op(pzG, 1); pz.set(sm((S.t - 0.3) / 2.2), CX, CY, XR, YB); } else op(pzG, 0);
        op(recLab, k === 3 ? (S.t - 2.4) / 0.6 : 0);
        setText(t1, k === 2 ? 'A = π × 10 × 10 = 314.16 cm²' : k === 1 ? 'C = 2 × π × 10 = 62.83 cm' : '');
        setText(t2, k === 2 ? 'about 314 little squares of 1 cm × 1 cm' : k === 1 ? 'the edge, rolled out flat' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A4-e2: a ball of radius 3 cm */
  addAnim('fig-A4-e2', () => {
    const g = $('A4e2-g'), r1 = $('A4e2-r1'), r2 = $('A4e2-r2');
    const S = stager('A4e2', 5, [3.4, 5.4, 5, 5.4, 5.6], 'A4-ex2-w');
    const CX = 130, CY = 140, R = 66;
    const can = mk('g', {}, g);
    rectEl(can, 'f-gold-soft', CX - R, CY - R, 2 * R, 2 * R, { opacity: 0.5 });
    lineEl(can, 's-gold', 1.6, { x1: CX - R, y1: CY - R, x2: CX - R, y2: CY + R }); lineEl(can, 's-gold', 1.6, { x1: CX + R, y1: CY - R, x2: CX + R, y2: CY + R });
    mk('ellipse', { class: 's-gold', fill: 'none', cx: CX, cy: CY - R, rx: R, ry: 9, 'stroke-width': 1.6 }, can);
    mk('ellipse', { class: 's-gold', fill: 'none', cx: CX, cy: CY + R, rx: R, ry: 9, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, can);
    txt(can, CX + R + 14, CY - R + 14, '6 cm', 'lb-xs tc-gold', 'start');
    const ball = circ(g, 'f-ice-soft s-ice', CX, CY, R, { 'stroke-width': 1.8 });
    const eqtr = mk('ellipse', { class: 's-ice', fill: 'none', cx: CX, cy: CY, rx: R, ry: 14, 'stroke-width': 1, 'stroke-dasharray': '4 3' }, g);
    const spk = mk('g', {}, g);
    for (let i = 0; i < 16; i++) { const a = TAU * i / 16; lineEl(spk, 's-heat', 1.2, { x1: CX, y1: CY, x2: CX + R * Math.cos(a), y2: CY + R * Math.sin(a) }); }
    circ(g, 'f-ink', CX, CY, 3);
    const rlab = mk('g', {}, g);
    lineEl(rlab, 's-ink', 1.6, { x1: CX, y1: CY, x2: CX + R, y2: CY }); txt(rlab, CX + R / 2, CY - 10, '3 cm', 'lb-xs');
    const glob = mk('g', {}, g);
    const cutsE = [0, 1, 2].map(() => ({ f: pathEl(glob, 's-ink2', 1.6), b: pathEl(glob, 's-ink3', 1, { 'stroke-dasharray': '4 4' }) }));
    const oct = mk('path', { class: 'f-heat', opacity: 0.6 }, glob);
    const PX = 270;
    const lines = [[60, 'r = 3 cm', 0], [96, 'S = 4π × 9 = 113.1 cm²', 1], [120, 'can side 18.85 × 6 = 113.1 cm²', 1], [156, 'V = 4π × 27 ÷ 3 = 113.1 cm³', 2], [192, 'one eighth = π × 27 ÷ 6 = 14.14 cm³', 3], [228, 'V = S × r ÷ 3, and here r ÷ 3 = 1', 4]].map(([y, s, k]) => ({ el: txt(g, PX, y, s, 'lb', 'start'), k }));
    const F = [t => [0, Math.cos(t), Math.sin(t)], t => [Math.cos(t), 0, Math.sin(t)], t => [Math.cos(t), Math.sin(t), 0]];
    const R1 = ['A ball of radius 3 cm.', 'Skin, S = 4πr² = 113.1 cm².', 'Volume, V = (4/3)πr³ = 113.1 cm³.', 'One eighth, πr³ ÷ 6 = 14.14 cm³.', 'S and V are the same number only because r = 3.'];
    const R2 = ['Find its skin, its volume, and one eighth of its volume.', 'It matches the side of the can that holds the ball, 2πr × 2r = 18.85 × 6 = 113.1 cm².', 'The thin pyramids have height 3 cm and bases adding to 113.1 cm², so V = ⅓ × 113.1 × 3.', 'Three cuts through the center make 8 equal pieces, and 113.1 ÷ 8 = 14.14 ✔', 'V = S × r ÷ 3, and here r ÷ 3 = 1. The units still differ, cm² against cm³.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        op(can, k === 1 ? e : 0); op(spk, k === 2 ? e : 0); op(rlab, k === 0 || k === 4 ? 1 : 0);
        setAttr(ball, 'class', k === 1 ? 'f-ice-soft s-heat' : 'f-ice-soft s-ice'); op(eqtr, k === 3 ? 0 : 1);
        if (k === 3) {
          const V = A4view(CX, CY, R, -3 * Math.PI / 4 + 0.35 * Math.sin(0.6 * t), 0.35);
          cutsE.forEach((c, i) => A4great(c.f, c.b, V, F[i]));
          oct.setAttribute('d', A4octant(V));
          op(glob, e);
        } else op(glob, 0);
        lines.forEach(o => { op(o.el, k >= o.k ? 1 : 0); setAttr(o.el, 'class', k === o.k ? 'lb-s' : 'lb tc-ink3'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A4-e3: how good is the thin-shell rule? */
  addAnim('fig-A4-e3', () => {
    const g = $('A4e3-g'), r1 = $('A4e3-r1'), r2 = $('A4e3-r2');
    const S = stager('A4e3', 5, [3.6, 4.8, 5.4, 5, 5.6], 'A4-ex3-w');
    const CX = 120, CY = 132, RO = 90, RI = 78;
    const outer = circ(g, 'f-heat-soft s-heat', CX, CY, RO, { 'stroke-width': 1.4 });
    const inner = circ(g, 'f-panel s-heat', CX, CY, RI, { 'stroke-width': 1.4 });
    const shell = mk('path', { class: 'f-gold s-gold', 'fill-rule': 'evenodd', 'stroke-width': 1.2, opacity: 0.85, d: `M${CX - RO} ${CY} a${RO} ${RO} 0 1 0 ${2 * RO} 0 a${RO} ${RO} 0 1 0 ${-2 * RO} 0 Z M${CX - RI} ${CY} a${RI} ${RI} 0 1 0 ${2 * RI} 0 a${RI} ${RI} 0 1 0 ${-2 * RI} 0 Z` }, g);
    txt(g, CX, CY + RO + 18, 'wall drawn much thicker than real', 'lb-xs');
    const lo = txt(g, CX, CY - RO - 12, 'big ball, r = 10.1 cm', 'lb-xs tc-heat'), li = txt(g, CX, CY, 'small ball, r = 10 cm', 'lb-xs');
    const sheet = rectEl(g, 'f-gold s-gold', 266, 88, 0, 8, { opacity: 0.85 });
    const PX = 266;
    const lines = [[44, 'r = 10 cm, wall t = 0.1 cm', 0], [76, 'rule, 4π × 100 × 0.1 = 125.66 cm³', 1], [108, 'exact, (4/3)π × 30.301 = 126.92 cm³', 2], [140, 'gap 1.26 cm³, which is 1.0%', 3], [172, 't = 0.01, rule 12.566, exact 12.579', 4]].map(([y, s, k]) => ({ el: txt(g, PX, y, s, 'lb', 'start'), k }));
    const bars = mk('g', {}, g);
    const BX = 400, BL = 220;
    txt(bars, BX - 8, 214, 'gap, t = 0.1', 'lb-xs', 'end'); txt(bars, BX - 8, 244, 'gap, t = 0.01', 'lb-xs', 'end');
    const b1 = rectEl(bars, 'f-heat', BX, 207, 0, 14), b2 = rectEl(bars, 'f-green', BX, 237, 0, 14);
    const v1 = txt(bars, 0, 214, '1.0%', 'lb-xs tc-heat', 'start'), v2 = txt(bars, 0, 244, '0.1%', 'lb-xs tc-green', 'start');
    const R1 = ['A hollow ball, radius 10 cm, with a wall 0.1 cm thick.', 'By rule (10), 4πr² × t = 125.66 cm³.', 'Exactly, big ball minus small ball = 126.92 cm³.', 'They differ by 1.26 cm³, which is 1.0%.', 'With t = 0.01 cm, 12.566 against 12.579, only 0.1% apart.'];
    const R2 = ['The wall is drawn much thicker than it really is, so you can see it.', 'Flatten the wall into a sheet with area 4π × 10² = 1,256.6 cm² and thickness 0.1 cm.', '(4/3)π × (10.1³ − 10³) = (4/3)π × 30.301.', 'The outer skin is a little bigger than the inner one, so the rule comes out a little low.', 'The thinner the shell, the better the rule.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(outer, k === 2 ? 1 : 0.0); op(inner, k === 2 ? 1 : 0); op(lo, k === 2 ? 1 : 0); op(li, k === 2 ? 1 : 0);
        op(shell, k === 2 ? 0.25 : 0.85);
        sheet.setAttribute('width', (k === 1 ? 230 * e : 0).toFixed(1)); op(sheet, k === 1 ? 1 : 0);
        sheet.setAttribute('x', PX.toFixed(1)); sheet.setAttribute('y', '88');
        lines.forEach(o => { op(o.el, k >= o.k ? 1 : 0); setAttr(o.el, 'class', k === o.k ? 'lb-s' : 'lb tc-ink3'); });
        const w1 = k >= 3 ? BL * (k === 3 ? e : 1) : 0, w2 = k >= 4 ? BL * 0.1 * e : 0;
        b1.setAttribute('width', w1.toFixed(1)); b2.setAttribute('width', w2.toFixed(1));
        v1.setAttribute('x', (BX + w1 + 6).toFixed(1)); v2.setAttribute('x', (BX + w2 + 6).toFixed(1));
        op(bars, k >= 3 ? 1 : 0); op(v2, k >= 4 ? 1 : 0); op(b2, k >= 4 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A4-m": {"steps": [[0, 0], [44, 91], [91, 183], [183, 336]], "acts": [{"turn": "A4m-n", "at": 190, "to": 229, "goal": 40.0}]},
    "fig-A4-s1": {"steps": [[0, 0], [0, 86], [86, 92]]},
    "fig-A4-s4": {"steps": [[2, 2], [9, 44], [88, 113], [167, 206]], "acts": [{"turn": "A4s4-a", "at": 0, "to": 2, "goal": 1.0}, {"turn": "A4s4-b", "at": 0, "to": 2, "goal": 1.0}, {"turn": "A4s4-a", "at": 3, "to": 50, "goal": 2.0}, {"turn": "A4s4-b", "at": 81, "to": 120, "goal": 1.5}, {"turn": "A4s4-a", "at": 161, "to": 212, "goal": 0.7}]},
    "fig-A4-s7": {"steps": [[0, 0], [2, 167, 2]]},
    "fig-A4-s9": {"steps": [[67, 67], [68, 89], [156, 177], [252, 253]]},
    "fig-A4-s10": {"steps": [[2, 2], [9, 73], [81, 154]], "acts": [{"turn": "A4s10-n", "at": 0, "to": 2, "goal": 8.0}, {"turn": "A4s10-n", "at": 3, "to": 50, "goal": 24.0}, {"turn": "A4s10-n", "at": 81, "to": 132, "goal": 48.0}]},
    "fig-A4-s12": {"steps": [[59, 59], [60, 131], [132, 203], [204, 275], [276, 395]]},
    "fig-A4-s13": {"steps": [[0, 0], [40, 68], [68, 175]]},
    "fig-A4-s14": {"steps": [[0, 0], [0, 30], [30, 80], [80, 172]]},
    "fig-A4-e1": {"steps": [[67, 67], [68, 97], [168, 185], [264, 325]]},
    "fig-A4-e2": {"steps": [[67, 67], [68, 85], [176, 193], [276, 383], [384, 386]], "careful": 1},
    "fig-A4-e3": {"steps": [[71, 71], [72, 93], [168, 169], [276, 297], [377, 397]]}
  });
})();
