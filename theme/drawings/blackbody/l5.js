// The drawings of lesson 5, "Which waves fit in a real box?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, CL, H, NS, TAU, arrowEl, bracket, circ, clear, line, lineEl, mk, op, pathEl, pathOf, pos, rectEl, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // readouts here carry subscripts, so they are set as HTML (only strings written by this file)
  const L5html = (el, s) => { if (el && el._s !== s) { el._s = s; el.innerHTML = s; } };
  const NX = 'n<sub>x</sub>', NY = 'n<sub>y</sub>', LX = 'λ<sub>x</sub>', LY = 'λ<sub>y</sub>';
  // SVG text with a subscript, e.g. L5sub(g, x, y, 'λ', 'x', ' = 2L ÷ 3'); returns { t, rest } so the tail can change
  const L5sub = (g, x, y, a, b, rest, cls, anchor) => {
    const t = txt(g, x, y, '', cls, anchor);
    t.appendChild(document.createTextNode(a));
    const s = mk('tspan', { dy: 4, 'font-size': '76%' }, t); s.textContent = b;
    const r = mk('tspan', { dy: -4 }, t); r.textContent = rest || '';
    return { t, rest: r };
  };
  // a standing pattern in a square box: nx by ny humps, each hump a stack of three soft squares
  const L5cells = (g, x0, y0, S) => {
    const grp = mk('g', {}, g), lines = mk('g', {}, g);
    let cells = [];
    return {
      set(nx, ny) {
        clear(grp); clear(lines); cells = [];
        const w = S / nx, h = S / ny;
        for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
          const cx = x0 + (i + 0.5) * w, cy = y0 + S - (j + 0.5) * h;
          const layers = [1, 0.66, 0.33].map(k => rectEl(grp, 'f-heat', cx - k * w / 2, cy - k * h / 2, k * w, k * h, { rx: (Math.min(w, h) * 0.18 * k).toFixed(1) }));
          cells.push({ s: (i + j) % 2 === 0 ? 1 : -1, layers });
        }
        for (let i = 1; i < nx; i++) lineEl(lines, 's-ink3', 1, { x1: x0 + i * w, y1: y0, x2: x0 + i * w, y2: y0 + S, 'stroke-dasharray': '3 4' });
        for (let j = 1; j < ny; j++) lineEl(lines, 's-ink3', 1, { x1: x0, y1: y0 + j * h, x2: x0 + S, y2: y0 + j * h, 'stroke-dasharray': '3 4' });
      },
      draw(c) { cells.forEach(o => { const v = o.s * c; o.layers.forEach(r => { setAttr(r, 'class', v >= 0 ? 'f-heat' : 'f-ice'); op(r, 0.1 + 0.26 * Math.abs(v)); }); }); }
    };
  };
  // a simple slanted view of 3D: x comes toward you (down-left), y goes right, z goes up
  const L5proj = (X0, Y0, S) => (x, y, z) => [X0 + S * y - 0.476 * S * x, Y0 - S * z + 0.275 * S * x];
  const L5f2 = v => v.toFixed(2);
  const L5clip = (svg, id, x, y, w, h) => { const defs = svg.querySelector('defs') || mk('defs', {}, svg); const cp = mk('clipPath', { id }, defs); mk('rect', { x, y, width: w, height: h }, cp); return 'url(#' + id + ')'; };

  /* fig-L5-m: pick nx and ny, see the pattern and its dot on the grid */
  addAnim('fig-L5-m', () => {
    const g = $('L5m-g'), svg = g.ownerSVGElement, sx = $('L5m-x'), sy = $('L5m-y'), ox = $('L5m-xo'), oy = $('L5m-yo'), r1 = $('L5m-r1'), r2 = $('L5m-r2');
    const X0 = 50, Y0 = 40, S = 220;
    const cells = L5cells(g, X0, Y0, S);
    rectEl(g, 's-ink2', X0, Y0, S, S, { fill: 'none', 'stroke-width': 4, rx: 2 });
    bracket(g, 's-ink3', 'lb-xs').set(X0, X0 + S, Y0 + S + 14, '1 m × 1 m box', true);
    const OX = 360, OY = 246, D = 50, AXL = 4.4 * D;
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX + AXL, y2: OY });
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX, y2: OY - AXL });
    L5sub(g, OX + AXL + 8, OY, 'n', 'x', '', 'lb-s', 'start');
    L5sub(g, OX, OY - AXL - 12, 'n', 'y', '', 'lb-s');
    for (let i = 1; i <= 4; i++) { txt(g, OX + i * D, OY + 15, String(i), 'lb-m'); txt(g, OX - 10, OY - i * D, String(i), 'lb-m', 'end'); }
    const inner = mk('g', { 'clip-path': L5clip(svg, 'L5m-clip', OX, OY - AXL, AXL + 2, AXL + 2) }, g);
    const arc = pathEl(inner, 's-ice', 1.3, { 'stroke-dasharray': '4 4', opacity: 0.75 });
    const legs = pathEl(g, 's-gold', 2, { 'stroke-dasharray': '5 4' });
    for (let i = 1; i <= 4; i++) for (let j = 1; j <= 4; j++) circ(g, 'f-ink3', OX + i * D, OY - j * D, 4);
    const arrow = arrowEl(g, 'ice', 3, 11);
    const dot = circ(g, 'f-heat', 0, 0, 7);
    const dl = txt(g, 0, 0, '', 'lb-s', 'start');
    const demoList = [[2, 3], [1, 1], [2, 1], [2, 2], [3, 1], [3, 2], [1, 3], [4, 3]];
    let t = 0, demo = !reduceMotion, di = 0, dd = 0, cur = '';
    const stop = () => { demo = false; };
    sx.addEventListener('input', stop); sy.addEventListener('input', stop);
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 3.4) { dd = 0; di = (di + 1) % demoList.length; sx.value = String(demoList[di][0]); sy.value = String(demoList[di][1]); } } },
      draw() {
        const nx = Number(sx.value), ny = Number(sy.value), key = nx + ',' + ny;
        if (key !== cur) { cur = key; cells.set(nx, ny); }
        cells.draw(Math.cos(TAU * 0.55 * t));
        setText(ox, String(nx)); setText(oy, String(ny));
        const R = Math.sqrt(nx * nx + ny * ny), px = OX + nx * D, py = OY - ny * D;
        arc.setAttribute('d', `M${(OX + R * D).toFixed(1)} ${OY} A${(R * D).toFixed(1)} ${(R * D).toFixed(1)} 0 0 0 ${OX} ${(OY - R * D).toFixed(1)}`);
        legs.setAttribute('d', `M${OX} ${OY} H${px} V${py}`);
        arrow.set(OX, OY, px, py); pos(dot, px, py);
        const right = px >= 510;
        dl.setAttribute('x', (px + (right ? -10 : 10)).toFixed(1)); dl.setAttribute('y', (py - 15).toFixed(1)); setAttr(dl, 'text-anchor', right ? 'end' : 'start');
        setText(dl, '(' + nx + ', ' + ny + ') · ' + R.toFixed(3) + ' away');
        const R3 = Number(R.toFixed(3)), f = 150 * R3, lam = 2 / R3;   // work from the root as printed
        L5html(r1, NX + ' = ' + nx + ' and ' + NY + ' = ' + ny + ' give f = 150 MHz × √(' + nx * nx + ' + ' + ny * ny + ') = 150 × ' + R.toFixed(3) + ' = ' + Math.round(f) + ' MHz.');
        L5html(r2, 'Along x there ' + (nx === 1 ? 'is 1 hump' : 'are ' + nx + ' humps') + ' and along y ' + ny + (ny === 1 ? ' hump' : ' humps') + '. λ = 2 m ÷ ' + R.toFixed(3) + ' = ' + lam.toPrecision(3) + ' m.');
      }
    };
  });

  /* fig-L5-s1: crest lines, straight across and then at a slant */
  addAnim('fig-L5-s1', () => {
    const g = $('L5s1-g'), svg = g.ownerSVGElement, r1 = $('L5s1-r1'), r2 = $('L5s1-r2');
    const S = stager('L5s1', 3, [4.4, 4.8, 5.6]);
    const BX = 120, BY = 28, BW = 440, BH = 178, CX = BX + BW / 2, CY = BY + BH / 2, LAM = 56, V = 34;
    const inner = mk('g', { 'clip-path': L5clip(svg, 'L5s1-clip', BX, BY, BW, BH) }, g);
    const crests = [], troughs = [];
    for (let k = -10; k <= 10; k++) { troughs.push(lineEl(inner, 's-ice', 1.2, { 'stroke-dasharray': '4 5', opacity: 0.45 })); crests.push(lineEl(inner, 's-ice', 3, { 'stroke-linecap': 'round' })); }
    rectEl(g, 's-ink2', BX, BY, BW, BH, { fill: 'none', 'stroke-width': 3, rx: 2 });
    txt(g, CX, BY + BH + 16, 'solid lines are crests, dashed lines are troughs', 'lb-xs');
    const arr = arrowEl(g, 'heat', 3.5, 13);
    const brk = mk('g', {}, g);
    const bl = lineEl(brk, 's-ink', 2.4), t1 = lineEl(brk, 's-ink', 2.4), t2 = lineEl(brk, 's-ink', 2.4);
    const bbg = rectEl(brk, 'f-surface', 0, 0, 24, 22, { rx: 5, opacity: 0.94 }), blab = txt(brk, 0, 0, 'λ', 'lb-s');
    const R1 = ['Between two walls a wave runs straight across.', 'In a box a wave can also run at a slant.', 'The crest lines are λ apart, measured straight across them.'];
    const R2 = ['Its crest lines stand upright and move to the right, as in Lesson 4.', 'Its crest lines tilt. The orange arrow shows the way it travels.', 'Straight across means along the direction of travel, at right angles to the crest lines.'];
    let shift = 0;
    return {
      step(dt) { S.step(dt); if (S.k < 2) shift = (shift + V * dt) % LAM; },
      draw() {
        const k = S.k, a = k === 0 ? 0 : k === 1 ? 35 * Math.PI / 180 * S.e(1.6) : 35 * Math.PI / 180, d = [Math.cos(a), -Math.sin(a)], n = [Math.sin(a), Math.cos(a)];
        crests.forEach((ln, i) => {
          const s0 = (i - 10) * LAM + shift, px = CX + s0 * d[0], py = CY + s0 * d[1];
          line(ln, px - 400 * n[0], py - 400 * n[1], px + 400 * n[0], py + 400 * n[1]);
          const s1 = s0 + LAM / 2, qx = CX + s1 * d[0], qy = CY + s1 * d[1];
          line(troughs[i], qx - 400 * n[0], qy - 400 * n[1], qx + 400 * n[0], qy + 400 * n[1]);
        });
        const ax = BX + 50, ay = BY + BH - 46;
        arr.set(ax, ay, ax + 100 * d[0], ay + 100 * d[1]);
        show(brk, k === 2);
        if (k === 2) {
          const A = [CX + shift * d[0] + 46 * n[0], CY + shift * d[1] + 46 * n[1]], B = [A[0] + LAM * d[0], A[1] + LAM * d[1]];
          line(bl, A[0], A[1], B[0], B[1]);
          line(t1, A[0] - 7 * n[0], A[1] - 7 * n[1], A[0] + 7 * n[0], A[1] + 7 * n[1]);
          line(t2, B[0] - 7 * n[0], B[1] - 7 * n[1], B[0] + 7 * n[0], B[1] + 7 * n[1]);
          const mx = (A[0] + B[0]) / 2 + 20 * n[0], my = (A[1] + B[1]) / 2 + 20 * n[1];
          setAttr(bbg, 'x', (mx - 12).toFixed(1)); setAttr(bbg, 'y', (my - 11).toFixed(1));
          blab.setAttribute('x', mx.toFixed(1)); blab.setAttribute('y', my.toFixed(1));
          op(brk, S.e(0.8));
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-s2: the corner triangles, λx = λ ÷ cos θ and λy = λ ÷ sin θ */
  addAnim('fig-L5-s2', () => {
    const g = $('L5s2-g'), svg = g.ownerSVGElement, sl = $('L5s2-t'), out = $('L5s2-to'), r1 = $('L5s2-r1'), r2 = $('L5s2-r2');
    const OX = 140, OY = 258, LAM = 76, RX1 = 420, RY0 = 22;
    const inner = mk('g', { 'clip-path': L5clip(svg, 'L5s2-clip', OX, RY0, RX1 - OX, OY - RY0) }, g);
    const faint = []; for (let k = 0; k <= 16; k++) faint.push(lineEl(inner, 's-ice', 1.4, { opacity: 0.6 }));
    const triB = mk('path', { class: 'f-gold-soft' }, inner), triE = mk('path', { class: 'f-ice-soft' }, inner);
    const crest = lineEl(inner, 's-ice', 2.8);
    lineEl(g, 's-ink2', 4, { x1: OX, y1: OY, x2: 430, y2: OY, 'stroke-linecap': 'round' });
    lineEl(g, 's-ink2', 4, { x1: OX, y1: OY, x2: OX, y2: RY0, 'stroke-linecap': 'round' });
    txt(g, 430, OY + 16, 'bottom wall', 'lb-xs', 'end'); txt(g, OX - 10, RY0 + 6, 'side wall', 'lb-xs', 'end');
    const sB = lineEl(g, 's-green', 4, { 'stroke-linecap': 'round' }), sE = lineEl(g, 's-violet', 4, { 'stroke-linecap': 'round' }), sC = lineEl(g, 's-heat', 3.2, { 'stroke-linecap': 'round' });
    const ra = pathEl(g, 's-ink', 1.4), arO = pathEl(g, 's-ink', 1.4), arE = pathEl(g, 's-ink', 1.4);
    const thO = txt(g, 0, 0, 'θ', 'lb-mth'), thE = txt(g, 0, 0, 'θ', 'lb-mth'), lamL = txt(g, 0, 0, 'λ', 'lb-mth tc-heat');
    const lxL = L5sub(g, 0, OY + 16, 'λ', 'x', '', 'lb-mth tc-green'), lyL = L5sub(g, OX - 12, 0, 'λ', 'y', '', 'lb-mth tc-violet', 'end');
    const PX = 452;
    const thT = txt(g, PX, 64, '', 'lb-s', 'start');
    L5sub(g, PX, 100, 'cos θ = λ ÷ λ', 'x', '', 'lb-mth', 'start'); L5sub(g, PX, 128, 'sin θ = λ ÷ λ', 'y', '', 'lb-mth', 'start');
    const vx = L5sub(g, PX, 172, 'λ', 'x', '', 'lb-mth tc-green', 'start'), vy = L5sub(g, PX, 200, 'λ', 'y', '', 'lb-mth tc-violet', 'start');
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) sl.value = String(Math.round(45 + 22 * Math.sin(0.42 * t - 0.5))); },
      draw() {
        const deg = Number(sl.value), th = deg * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
        setText(out, deg + '°'); setText(thT, 'θ = ' + deg + '°');
        const lx = LAM / c, ly = LAM / s, B = [OX + lx, OY], E = [OX, OY - ly], C = [OX + LAM * c, OY - LAM * s], d = [c, -s], n = [s, c];
        faint.forEach((ln, k) => {
          if (k === 0) { line(ln, OX - 400 * n[0], OY - 400 * n[1], OX + 400 * n[0], OY + 400 * n[1]); return; }
          const bx = OX + k * lx, ey = OY - k * ly, L = Math.hypot(bx - OX, ey - OY), ux = (bx - OX) / L, uy = (OY - ey) / L;
          line(ln, OX - 600 * ux, ey - 600 * uy, bx + 600 * ux, OY + 600 * uy);
        });
        { const L = Math.hypot(B[0] - E[0], B[1] - E[1]), ux = (B[0] - E[0]) / L, uy = (B[1] - E[1]) / L; line(crest, E[0] - 300 * ux, E[1] - 300 * uy, B[0] + 300 * ux, B[1] + 300 * uy); }
        triB.setAttribute('d', `M${OX} ${OY} L${B[0].toFixed(1)} ${OY} L${C[0].toFixed(1)} ${C[1].toFixed(1)} Z`);
        triE.setAttribute('d', `M${OX} ${OY} L${OX} ${E[1].toFixed(1)} L${C[0].toFixed(1)} ${C[1].toFixed(1)} Z`);
        line(sB, OX, OY, B[0], OY); line(sE, OX, OY, OX, E[1]); line(sC, OX, OY, C[0], C[1]);
        const p1 = [C[0] - 10 * d[0], C[1] - 10 * d[1]], p2 = [p1[0] + 10 * n[0], p1[1] + 10 * n[1]], p3 = [C[0] + 10 * n[0], C[1] + 10 * n[1]];
        ra.setAttribute('d', `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)} L${p3[0].toFixed(1)} ${p3[1].toFixed(1)}`);
        arO.setAttribute('d', `M${OX + 28} ${OY} A28 28 0 0 0 ${(OX + 28 * c).toFixed(1)} ${(OY - 28 * s).toFixed(1)}`);
        arE.setAttribute('d', `M${OX} ${(E[1] + 24).toFixed(1)} A24 24 0 0 0 ${(OX + 24 * s).toFixed(1)} ${(E[1] + 24 * c).toFixed(1)}`);
        thO.setAttribute('x', (OX + 42 * Math.cos(th / 2)).toFixed(1)); thO.setAttribute('y', (OY - 42 * Math.sin(th / 2)).toFixed(1));
        thE.setAttribute('x', (OX + 37 * Math.sin(th / 2)).toFixed(1)); thE.setAttribute('y', (E[1] + 37 * Math.cos(th / 2)).toFixed(1));
        lamL.setAttribute('x', (C[0] + 15 * d[0]).toFixed(1)); lamL.setAttribute('y', (C[1] + 15 * d[1]).toFixed(1));
        lxL.t.setAttribute('x', ((OX + B[0]) / 2).toFixed(1)); lyL.t.setAttribute('y', ((OY + E[1]) / 2).toFixed(1));
        setText(vx.rest, ' = λ ÷ ' + c.toFixed(3) + ' = ' + (1 / c).toFixed(2) + ' λ'); setText(vy.rest, ' = λ ÷ ' + s.toFixed(3) + ' = ' + (1 / s).toFixed(2) + ' λ');
        L5html(r1, 'θ = ' + deg + '°, so along the bottom wall ' + LX + ' = λ ÷ cos ' + deg + '° = λ ÷ ' + c.toFixed(3) + ' = ' + (1 / c).toFixed(2) + ' λ.');
        L5html(r2, 'Up the side wall ' + LY + ' = λ ÷ sin ' + deg + '° = λ ÷ ' + s.toFixed(3) + ' = ' + (1 / s).toFixed(2) + ' λ. Both are longer than λ.');
      }
    };
  });

  /* fig-L5-s4: walking across and up a (3, 2) pattern */
  addAnim('fig-L5-s4', () => {
    const g = $('L5s4-g');
    const X0 = 40, Y0 = 40, S = 220, NXc = 3, NYc = 2;
    const cells = L5cells(g, X0, Y0, S); cells.set(NXc, NYc);
    rectEl(g, 's-ink2', X0, Y0, S, S, { fill: 'none', 'stroke-width': 4, rx: 2 });
    const hy = Y0 + S - S / (2 * NYc), vx = X0 + S / (2 * NXc);
    lineEl(g, 's-gold', 2.2, { x1: X0, y1: hy, x2: X0 + S, y2: hy, 'stroke-dasharray': '6 4' });
    lineEl(g, 's-gold', 2.2, { x1: vx, y1: Y0, x2: vx, y2: Y0 + S, 'stroke-dasharray': '6 4' });
    // walk across
    const GX0 = 300, GX1 = 520, GY = 112, GA = 30;
    lineEl(g, 's-line', 1, { x1: GX0, y1: GY, x2: GX1, y2: GY, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-ink2', 4, { x1: GX0, y1: GY - 38, x2: GX0, y2: GY + 38, 'stroke-linecap': 'round' }); lineEl(g, 's-ink2', 4, { x1: GX1, y1: GY - 38, x2: GX1, y2: GY + 38, 'stroke-linecap': 'round' });
    const gH = pathEl(g, 's-gold', 3);
    [0, 1 / 3, 2 / 3, 1].forEach(u => circ(g, 'f-green', GX0 + (GX1 - GX0) * u, GY, 4.5));
    txt(g, (GX0 + GX1) / 2, GY - 52, 'walk along x, on the gold line', 'lb-xs');
    txt(g, (GX0 + GX1) / 2, GY + 56, '3 humps along x', 'lb-s');
    L5sub(g, (GX0 + GX1) / 2, GY + 78, 'λ', 'x', ' = 2L ÷ 3', 'lb-mth');
    // walk up
    const VX = 600, VY0 = Y0, VY1 = Y0 + S, VA = 30;
    lineEl(g, 's-line', 1, { x1: VX, y1: VY0, x2: VX, y2: VY1, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-ink2', 4, { x1: VX - 36, y1: VY0, x2: VX + 36, y2: VY0, 'stroke-linecap': 'round' }); lineEl(g, 's-ink2', 4, { x1: VX - 36, y1: VY1, x2: VX + 36, y2: VY1, 'stroke-linecap': 'round' });
    const gV = pathEl(g, 's-gold', 3);
    [0, 0.5, 1].forEach(v => circ(g, 'f-green', VX, VY1 - S * v, 4.5));
    txt(g, VX, VY0 - 14, 'walk along y', 'lb-xs');
    txt(g, VX - 46, VY1 - 46, '2 humps along y', 'lb-s', 'end');
    L5sub(g, VX - 46, VY1 - 22, 'λ', 'y', ' = 2L ÷ 2', 'lb-mth', 'end');
    let t = 0;
    return {
      step(dt) { t += dt; },
      draw() {
        const c = Math.cos(TAU * 0.55 * t);
        cells.draw(c);
        const ph = [], pv = [];
        for (let i = 0; i <= 120; i++) { const u = i / 120; ph.push([GX0 + (GX1 - GX0) * u, GY - GA * Math.sin(NXc * Math.PI * u) * c]); pv.push([VX + VA * Math.sin(NYc * Math.PI * u) * c, VY1 - S * u]); }
        gH.setAttribute('d', pathOf(ph)); gV.setAttribute('d', pathOf(pv));
      }
    };
  });

  /* fig-L5-s8: every pattern is a dot, and f = 150 MHz × distance from the corner */
  addAnim('fig-L5-s8', () => {
    const g = $('L5s8-g'), r1 = $('L5s8-r1'), r2 = $('L5s8-r2');
    const DOTS = [[1, 1], [2, 1], [2, 2], [3, 4], [4, 3], [6, 1]];
    const S = stager('L5s8', DOTS.length, 4.4);
    const OX = 80, OY = 262, D = 34, AXL = 6.6 * D;
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX + AXL, y2: OY }); lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX, y2: OY - AXL });
    L5sub(g, OX + AXL + 8, OY, 'n', 'x', '', 'lb-s', 'start'); L5sub(g, OX, OY - AXL - 12, 'n', 'y', '', 'lb-s');
    for (let i = 1; i <= 6; i++) { txt(g, OX + i * D, OY + 15, String(i), 'lb-m'); txt(g, OX - 11, OY - i * D, String(i), 'lb-m', 'end'); }
    const arc = pathEl(g, 's-ice', 1.3, { 'stroke-dasharray': '4 4', opacity: 0.8 });
    const legs = pathEl(g, 's-gold', 2, { 'stroke-dasharray': '5 4' });
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) circ(g, 'f-ink3', OX + i * D, OY - j * D, 3.6);
    const arrow = arrowEl(g, 'ice', 3, 11), dot = circ(g, 'f-heat', 0, 0, 6.5), dl = txt(g, 0, 0, '', 'lb-s', 'start');
    // frequency scale
    const FX0 = 380, FX1 = 640, FY = 172, FX = f => FX0 + (FX1 - FX0) * f / 1000;
    lineEl(g, 's-ink3', 1.2, { x1: FX0, y1: FY, x2: FX1, y2: FY });
    [0, 250, 500, 750, 1000].forEach(f => { lineEl(g, 's-ink3', 1, { x1: FX(f), y1: FY, x2: FX(f), y2: FY + 5 }); txt(g, FX(f), FY + 18, String(f), 'lb-m'); });
    txt(g, (FX0 + FX1) / 2, FY + 40, 'frequency in MHz', 'lb-xs');
    const ptr = mk('path', { class: 'f-heat' }, g), fl = txt(g, 0, FY - 26, '', 'lb-s'), ft = txt(g, (FX0 + FX1) / 2, 108, '', 'lb-mth');
    const R2 = ['Every pattern is a dot. Its frequency is 150 MHz times its distance from the corner.', 'Farther from the corner means a higher frequency.', 'Two humps each way, still on the grid of whole numbers.', 'Look at the dashed quarter circle through this dot.', 'The same distance as (3, 4), so the same frequency. Dots on one quarter circle share a frequency.', 'Lesson 6 counts the waves by counting the dots inside quarter circles like these.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const [nx, ny] = DOTS[S.k], R = Math.hypot(nx, ny), px = OX + nx * D, py = OY - ny * D, f = 150 * Number(R.toFixed(3));
        arc.setAttribute('d', `M${(OX + R * D).toFixed(1)} ${OY} A${(R * D).toFixed(1)} ${(R * D).toFixed(1)} 0 0 0 ${OX} ${(OY - R * D).toFixed(1)}`);
        legs.setAttribute('d', `M${OX} ${OY} H${px} V${py}`);
        arrow.set(OX, OY, px, py); pos(dot, px, py);
        dl.setAttribute('x', (px + 10).toFixed(1)); dl.setAttribute('y', (py - 13).toFixed(1)); setText(dl, '(' + nx + ', ' + ny + ')');
        const x = FX(f); ptr.setAttribute('d', `M${x.toFixed(1)} ${FY - 3} L${(x - 6).toFixed(1)} ${FY - 14} L${(x + 6).toFixed(1)} ${FY - 14} Z`);
        fl.setAttribute('x', x.toFixed(1)); setText(fl, Math.round(f) + ' MHz');
        setText(ft, 'f = 150 MHz × ' + R.toFixed(3) + ' = ' + Math.round(f) + ' MHz');
        setText(r1, '(' + nx + ', ' + ny + ') is √(' + nx + '² + ' + ny + '²) = ' + R.toFixed(3) + ' from the corner, so f = 150 MHz × ' + R.toFixed(3) + ' = ' + Math.round(f) + ' MHz.');
        setText(r2, R2[S.k]); S.label();
      }
    };
  });

  /* fig-L5-s10: an arrow of length 1 and its three parts */
  addAnim('fig-L5-s10', () => {
    const g = $('L5s10-g'), r1 = $('L5s10-r1'), r2 = $('L5s10-r2');
    const P = L5proj(220, 212, 150);
    const ax = (x, y, z, lab) => { const [a, b] = P(0, 0, 0), [c, d] = P(x, y, z); lineEl(g, 's-ink3', 1.2, { x1: a, y1: b, x2: c, y2: d }); return [c, d]; };
    const ex = ax(1.25, 0, 0), ey = ax(0, 1.25, 0), ez = ax(0, 0, 1.12);
    txt(g, ex[0] - 8, ex[1] + 8, 'x', 'lb-s', 'end'); txt(g, ey[0] + 10, ey[1], 'y', 'lb-s', 'start'); txt(g, ez[0], ez[1] - 12, 'z', 'lb-s');
    const dash = []; for (let i = 0; i < 4; i++) dash.push(lineEl(g, 's-ink3', 1.2, { 'stroke-dasharray': '4 4' }));
    const px = lineEl(g, 's-gold', 5, { 'stroke-linecap': 'round' }), py = lineEl(g, 's-violet', 5, { 'stroke-linecap': 'round' }), pz = lineEl(g, 's-heat', 5, { 'stroke-linecap': 'round' });
    const arr = arrowEl(g, 'ice', 3.4, 13);
    const la = txt(g, 0, 0, 'cos α', 'lb-mth tc-gold', 'end'), lb = txt(g, 0, 0, 'cos β', 'lb-mth tc-violet'), lc = txt(g, 0, 0, 'cos γ', 'lb-mth tc-heat', 'end'), l1 = txt(g, 0, 0, 'length 1', 'lb-xs tc-ice', 'start');
    const QX = 470, va = txt(g, QX, 92, '', 'lb-mth tc-gold', 'start'), vb = txt(g, QX, 120, '', 'lb-mth tc-violet', 'start'), vc = txt(g, QX, 148, '', 'lb-mth tc-heat', 'start'), vs = txt(g, QX, 190, '', 'lb-s', 'start');
    txt(g, QX, 214, 'squares always add to 1', 'lb-xs', 'start');
    let t = 0;
    return {
      step(dt) { t += dt; },
      draw() {
        const th = (45 + 20 * Math.sin(0.5 * t)) * Math.PI / 180, ph = (45 + 25 * Math.sin(0.37 * t)) * Math.PI / 180;
        const ux = Math.sin(th) * Math.cos(ph), uy = Math.sin(th) * Math.sin(ph), uz = Math.cos(th);
        const O = P(0, 0, 0), T = P(ux, uy, uz), F = P(ux, uy, 0), Xp = P(ux, 0, 0), Yp = P(0, uy, 0), Zp = P(0, 0, uz);
        line(dash[0], T[0], T[1], F[0], F[1]); line(dash[1], F[0], F[1], Xp[0], Xp[1]); line(dash[2], F[0], F[1], Yp[0], Yp[1]); line(dash[3], T[0], T[1], Zp[0], Zp[1]);
        line(px, O[0], O[1], Xp[0], Xp[1]); line(py, O[0], O[1], Yp[0], Yp[1]); line(pz, O[0], O[1], Zp[0], Zp[1]);
        arr.set(O[0], O[1], T[0], T[1]);
        la.setAttribute('x', ((O[0] + Xp[0]) / 2 - 8).toFixed(1)); la.setAttribute('y', ((O[1] + Xp[1]) / 2 + 14).toFixed(1));
        lb.setAttribute('x', ((O[0] + Yp[0]) / 2).toFixed(1)); lb.setAttribute('y', (O[1] + 18).toFixed(1));
        lc.setAttribute('x', (O[0] - 10).toFixed(1)); lc.setAttribute('y', ((O[1] + Zp[1]) / 2).toFixed(1));
        l1.setAttribute('x', (T[0] + 10).toFixed(1)); l1.setAttribute('y', (T[1] - 8).toFixed(1));
        const a2 = ux * ux, b2 = uy * uy, c2 = uz * uz;
        setText(va, 'cos α = ' + L5f2(ux)); setText(vb, 'cos β = ' + L5f2(uy)); setText(vc, 'cos γ = ' + L5f2(uz));
        setText(vs, 'sum of squares = ' + L5f2(a2 + b2 + c2));
        setText(r1, 'cos α = ' + L5f2(ux) + ', cos β = ' + L5f2(uy) + ', cos γ = ' + L5f2(uz));
        setText(r2, L5f2(ux) + '² + ' + L5f2(uy) + '² + ' + L5f2(uz) + '² = ' + L5f2(a2) + ' + ' + L5f2(b2) + ' + ' + L5f2(c2) + ' = ' + L5f2(a2 + b2 + c2) + ', whichever way the arrow points.');
      }
    };
  });

  /* fig-L5-e1: (1, 1) in a 1 m flat box */
  addAnim('fig-L5-e1', () => {
    const g = $('L5e1-g'), r1 = $('L5e1-r1'), r2 = $('L5e1-r2');
    const S = stager('L5e1', 6, [3.8, 4.4, 4.8, 4.6, 5, 4.6], 'L5-ex1-w');
    const X0 = 50, Y0 = 40, BS = 200;
    const cells = L5cells(g, X0, Y0, BS); cells.set(1, 1);
    rectEl(g, 's-ink2', X0, Y0, BS, BS, { fill: 'none', 'stroke-width': 4, rx: 2 });
    bracket(g, 's-ink3', 'lb-xs').set(X0, X0 + BS, Y0 + BS + 14, 'L = 1 m', true);
    const diag = mk('g', {}, g);
    lineEl(diag, 's-ice', 3.4, { x1: X0, y1: Y0 + BS, x2: X0 + BS, y2: Y0, 'stroke-linecap': 'round' });
    rectEl(diag, 'f-surface', X0 + BS / 2 - 48, Y0 + BS / 2 - 36, 96, 22, { rx: 5, opacity: 0.94 });
    txt(diag, X0 + BS / 2, Y0 + BS / 2 - 25, 'λ = 1.414 m', 'lb-s tc-ice');
    const OX = 330, OY = 236, D = 50;
    const grid = mk('g', {}, g);
    lineEl(grid, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX + 3.5 * D, y2: OY }); lineEl(grid, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX, y2: OY - 3.5 * D });
    L5sub(grid, OX + 3.5 * D + 8, OY, 'n', 'x', '', 'lb-s', 'start'); L5sub(grid, OX, OY - 3.5 * D - 12, 'n', 'y', '', 'lb-s');
    for (let i = 1; i <= 3; i++) for (let j = 1; j <= 3; j++) circ(grid, 'f-ink3', OX + i * D, OY - j * D, 3.6);
    const tri = mk('g', {}, g);
    lineEl(tri, 's-gold', 2.4, { x1: OX, y1: OY, x2: OX + D, y2: OY, 'stroke-dasharray': '5 4' }); lineEl(tri, 's-gold', 2.4, { x1: OX + D, y1: OY, x2: OX + D, y2: OY - D, 'stroke-dasharray': '5 4' });
    arrowEl(tri, 'ice', 3, 11).set(OX, OY, OX + D, OY - D);
    txt(tri, OX + D / 2, OY + 15, '1', 'lb-m tc-gold'); txt(tri, OX + D + 10, OY - D / 2, '1', 'lb-m tc-gold', 'start');
    txt(tri, OX + D, OY - D - 22, '√2 = 1.414', 'lb-m tc-ice');
    circ(g, 'f-heat', OX + D, OY - D, 6.5);
    const eqT = txt(g, 548, 52, '', 'lb-mth');
    const EQ = ['', 'c ÷ 2L = 150 MHz', '√(1² + 1²) = 1.414', 'f = 150 × 1.414 = 212 MHz', 'λ = 2 ÷ 1.414 = 1.414 m', 'f × λ = 3.00 × 10⁸ m/s ✔'];
    const R1 = ['A flat square box, 1 m on each side, holding the pattern (1, 1).', 'The rung size is c ÷ 2L = 3.00 × 10⁸ ÷ 2 = 150 MHz.', 'The square root part is √(1² + 1²) = √2 = 1.414.', 'f = 150 MHz × 1.414 = 212 MHz.', 'λ = 2L ÷ √2 = 2 ÷ 1.414 = 1.414 m.', 'Check f × λ = 2.12 × 10⁸ × 1.414 = 3.00 × 10⁸ m/s ✔'];
    const R2 = ['Find its frequency and wavelength. Follow the working below.', 'The same rung size as Lesson 4’s box with walls 1 m apart.', 'That is the length of the arrow from the corner to the dot (1, 1).', 'Higher than 150 MHz, because the pattern fits a hump along x and a hump along y.', 'That is exactly the length of the box’s diagonal, √2 × 1 m.', 'The answer passes the check from Lesson 3.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k;
        cells.draw(Math.cos(TAU * 0.5 * t));
        show(tri, k >= 2); op(tri, k === 2 ? S.e(0.8) : 1);
        op(grid, k >= 2 ? 1 : 0.45);
        show(diag, k >= 4); op(diag, k === 4 ? S.e(0.8) : 1);
        setText(eqT, EQ[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-e2: (1, 2, 2) and the two patterns that share its frequency */
  addAnim('fig-L5-e2', () => {
    const g = $('L5e2-g'), r1 = $('L5e2-r1'), r2 = $('L5e2-r2');
    const S = stager('L5e2', 5, [3.8, 4.8, 4.4, 4.4, 5.4], 'L5-ex2-w');
    const P = L5proj(250, 226, 58);
    const O = P(0, 0, 0);
    [[3, 0, 0, 'x', -10, 10, 'end'], [0, 3.3, 0, 'y', 12, 0, 'start'], [0, 0, 3.2, 'z', 0, -13, 'middle']].forEach(([x, y, z, nm, dx, dy, an]) => {
      const e = P(x, y, z); lineEl(g, 's-ink3', 1.2, { x1: O[0], y1: O[1], x2: e[0], y2: e[1] }); txt(g, e[0] + dx, e[1] + dy, nm, 'lb-s', an);
      for (let k = 1; k <= 3; k++) { const q = P(x ? k : 0, y ? k : 0, z ? k : 0); circ(g, 'f-ink3', q[0], q[1], 2.6); }
    });
    const A = P(1, 0, 0), B = P(1, 2, 0), T = P(1, 2, 2);
    const path = mk('g', {}, g);
    lineEl(path, 's-gold', 4, { x1: O[0], y1: O[1], x2: A[0], y2: A[1], 'stroke-linecap': 'round' });
    lineEl(path, 's-violet', 4, { x1: A[0], y1: A[1], x2: B[0], y2: B[1], 'stroke-linecap': 'round' });
    lineEl(path, 's-heat', 4, { x1: B[0], y1: B[1], x2: T[0], y2: T[1], 'stroke-linecap': 'round' });
    txt(path, (O[0] + A[0]) / 2 - 8, (O[1] + A[1]) / 2 - 12, '1', 'lb-m tc-gold'); txt(path, (A[0] + B[0]) / 2, A[1] + 15, '2', 'lb-m tc-violet'); txt(path, B[0] + 12, (B[1] + T[1]) / 2, '2', 'lb-m tc-heat', 'start');
    const main = mk('g', {}, g);
    arrowEl(main, 'ice', 3.4, 12).set(O[0], O[1], T[0], T[1]);
    txt(main, (O[0] + T[0]) / 2 - 12, (O[1] + T[1]) / 2 - 10, '3', 'lb-s tc-ice', 'end');
    circ(g, 'f-heat', T[0], T[1], 6); txt(g, T[0] + 10, T[1] - 10, '(1, 2, 2)', 'lb-s', 'start');
    const others = mk('g', {}, g);
    [[2, 1, 2, 'green'], [2, 2, 1, 'ink2']].forEach(([x, y, z, col]) => { const q = P(x, y, z); arrowEl(others, col, 2.4, 10).set(O[0], O[1], q[0], q[1]); circ(others, 'f-' + col, q[0], q[1], 5); });
    [['(1, 2, 2) is 3 long', 'tc-ice'], ['(2, 1, 2) is 3 long', 'tc-green'], ['(2, 2, 1) is 3 long', 'tc-ink']].forEach(([s2, c2], i) => txt(others, 470, 150 + 26 * i, s2, 'lb-s ' + c2, 'start'));
    const e1 = txt(g, 540, 80, '', 'lb-mth'), e2 = txt(g, 540, 108, '', 'lb-xs');
    const E1 = ['', '1² + 2² + 2² = 9', '√9 = 3', 'f = 150 MHz × 3 = 450 MHz', 'all three give 9, so 450 MHz'];
    const E2 = ['', 'square each number, then add', 'because 3 × 3 = 9', 'λ = 2 m ÷ 3 = 0.667 m', 'same length, same frequency'];
    const R1 = ['A cube, 1 m on each side, and the pattern (1, 2, 2).', '1² + 2² + 2² = 1 + 4 + 4 = 9.', '√9 = 3, since 3 × 3 = 9.', 'f = 150 MHz × 3 = 450 MHz.', '(2, 1, 2) and (2, 2, 1) also give 4 + 1 + 4 = 9 and 4 + 4 + 1 = 9.'];
    const R2 = ['Find its frequency, and which other patterns share it.', 'The path goes 1 along x, 2 along y and 2 along z.', 'The arrow from the corner to the dot (1, 2, 2) is 3 long.', 'c ÷ 2L is 150 MHz for a 1 m cube, and λ = 2L ÷ 3 = 0.667 m.', 'Same distance, same frequency, 450 MHz. Arrows that point toward you look shorter in a flat drawing, but all three are 3 long.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        show(path, k >= 1); op(path, k === 1 ? S.e(0.8) : 1);
        show(main, k >= 2); op(main, k === 2 ? S.e(0.8) : 1);
        show(others, k === 4); op(others, k === 4 ? S.e(0.8) : 0);
        setText(e1, E1[k]); setText(e2, E2[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L5-e3: (3, 4, 12), squares, then two right triangles */
  addAnim('fig-L5-e3', () => {
    const g = $('L5e3-g'), r1 = $('L5e3-r1'), r2 = $('L5e3-r2');
    const S = stager('L5e3', 6, [3.8, 4.4, 4.6, 5.4, 4.6, 4.8], 'L5-ex3-w');
    const BX = 60, U = 20, H = 16, YS = [52, 84, 116], NS = [3, 4, 12], CL = ['gold', 'violet', 'heat'];
    const labA = [], labB = [];
    NS.forEach((n, i) => {
      rectEl(g, 'f-' + CL[i] + '-soft s-' + CL[i], BX, YS[i] - H / 2, n * U, H, { rx: 3, 'stroke-width': 1.5 });
      labA.push(L5sub(g, BX + n * U + 10, YS[i], 'n', ['x', 'y', 'z'][i], ' = ' + n, 'lb-s', 'start').t);
      labB.push(txt(g, BX + n * U + 10, YS[i], n + '² = ' + n * n, 'lb-s', 'start'));
    });
    const sum1 = txt(g, 180, 172, '9 + 16 + 144 = 169', 'lb-mth'), sum2 = txt(g, 180, 198, '√169 = 13', 'lb-mth');
    const T1 = [390, 250], u = 14;
    const tri1 = mk('g', {}, g), tri2 = mk('g', {}, g);
    mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 1.5, d: `M${T1[0]} ${T1[1]} H${T1[0] + 3 * u} V${T1[1] - 4 * u} Z` }, tri1);
    lineEl(tri1, 's-ice', 3, { x1: T1[0], y1: T1[1], x2: T1[0] + 3 * u, y2: T1[1] - 4 * u, 'stroke-linecap': 'round' });
    txt(tri1, T1[0] + 1.5 * u, T1[1] + 14, '3', 'lb-m'); txt(tri1, T1[0] + 3 * u + 8, T1[1] - 2 * u, '4', 'lb-m', 'start'); txt(tri1, T1[0] + 1.5 * u - 8, T1[1] - 2 * u - 8, '5', 'lb-m tc-ice', 'end');
    const T2 = [470, 250];
    mk('path', { class: 'f-violet-soft s-violet', 'stroke-width': 1.5, d: `M${T2[0]} ${T2[1]} H${T2[0] + 5 * u} V${T2[1] - 12 * u} Z` }, tri2);
    const hyp = lineEl(tri2, 's-ice', 3, { x1: T2[0], y1: T2[1], x2: T2[0] + 5 * u, y2: T2[1] - 12 * u, 'stroke-linecap': 'round' });
    txt(tri2, T2[0] + 2.5 * u, T2[1] + 14, '5', 'lb-m'); txt(tri2, T2[0] + 5 * u + 8, T2[1] - 6 * u, '12', 'lb-m', 'start'); txt(tri2, T2[0] + 2.5 * u - 10, T2[1] - 6 * u - 6, '13', 'lb-s tc-ice', 'end');
    const big = txt(g, 520, 46, '', 'lb-mth');
    const BIG = ['', '', '', '', 'f = 150 MHz × 13 = 1,950 MHz', 'λ = 2 m ÷ 13 = 0.154 m'];
    const R1 = ['A cube 1 m on each side, and the pattern (3, 4, 12).', '3² = 9, 4² = 16 and 12² = 144.', '9 + 16 + 144 = 169, and √169 = 13.', 'Two moves, √(3² + 4²) = 5, then √(5² + 12²) = 13.', 'f = 150 MHz × 13 = 1,950 MHz = 1.95 GHz.', 'λ = 2L ÷ 13 = 0.154 m.'];
    const R2 = ['Find its frequency and wavelength.', 'Square each of the three numbers.', '13 × 13 = 169, so the square root is exactly 13.', 'The 5 from the floor becomes the bottom of the second triangle, like the box diagonal in Toolkit A3.', 'Big numbers mean many humps, so a high frequency.', 'Check f × λ = 1.95 × 10⁹ × 0.1538 = 3.00 × 10⁸ m/s ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        labA.forEach(l => show(l, k === 0)); labB.forEach(l => show(l, k >= 1));
        show(sum1, k >= 2); show(sum2, k >= 2); op(sum1, k === 2 ? S.e(0.6) : 1); op(sum2, k === 2 ? S.e(1.4) : 1);
        show(tri1, k >= 3); show(tri2, k >= 3);
        op(tri1, k === 3 ? S.e(1) : 1); op(tri2, k === 3 ? sm((S.t - 1.2) / 1) : 1);
        setAttr(hyp, 'stroke-width', k >= 4 ? 4.5 : 3);
        setText(big, BIG[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L5-m": {"steps": [[0, 0], [0, 68], [68, 136], [136, 204], [204, 273], [273, 341]]},
    "fig-L5-s1": {"steps": [[87, 87], [88, 183], [184, 201]]},
    "fig-L5-s2": {"steps": [[0, 0], [2, 89], [108, 239]]},
    "fig-L5-s4": {"steps": [[0, 0], [0, 80]]},
    "fig-L5-s8": {"steps": [[87, 87], [88, 89], [176, 177], [264, 265], [352, 354], [440, 442]]},
    "fig-L5-s10": {"steps": [[0, 0], [0, 60], [60, 160], [160, 320, 2]]},
    "fig-L5-e1": {"steps": [[75, 75], [76, 163], [164, 259], [260, 351], [352, 451], [452, 543]]},
    "fig-L5-e2": {"steps": [[75, 75], [76, 93], [172, 189], [260, 261], [349, 366]]},
    "fig-L5-e3": {"steps": [[75, 75], [76, 77], [164, 193], [256, 301], [364, 366], [456, 458]]}
  });
})();
