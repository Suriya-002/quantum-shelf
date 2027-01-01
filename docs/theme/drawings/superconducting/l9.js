// The drawings of lesson 9, "What the chip looks like". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, NS, TAU, bracket, circ, clamp, humpPath, lerp, line, lineEl, mk, num, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a small qubit drawn as two pads with a junction between them, centered at (x, y); s scales it
  const L9qb = (g, x, y, s) => {
    const k = s || 1, gr = mk('g', {}, g);
    rectEl(gr, 'f-metal s-ink3', x - 10 * k, y - 5 * k, 8 * k, 10 * k, { 'stroke-width': 0.8, rx: 1 });
    rectEl(gr, 'f-metal s-ink3', x + 2 * k, y - 5 * k, 8 * k, 10 * k, { 'stroke-width': 0.8, rx: 1 });
    lineEl(gr, 's-heat', 1.6 * k, { x1: x - 2 * k, y1: y, x2: x + 2 * k, y2: y });
    return gr;
  };
  // a tiny readout resonator, a zigzag going up from (x, y)
  const L9mz = (g, x, y, h, w, legs, cls) => {
    const pts = [[x, y], [x, y - 4]];
    for (let i = 0; i < legs; i++) { const yy = y - 4 - (h - 4) * (i + 0.5) / legs; pts.push([x + (i % 2 ? 0 : w), yy]); }
    pts.push([x + (legs % 2 ? w : 0), y - h]);
    return pathEl(g, cls || 's-ice', 1.3, { d: pathOf(pts) });
  };
  // a list of [x, y] for a square grid and its links; links are [i, j, 'r' or 'c']
  const L9grid = (m, n, x0, y0, dx, dy) => {
    const P = [], E = [];
    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) P.push([x0 + c * dx, y0 + r * dy, r, c]);
    for (let r = 0; r < m; r++) for (let c = 0; c < n - 1; c++) E.push([r * n + c, r * n + c + 1, 'r', r, c]);
    for (let c = 0; c < n; c++) for (let r = 0; r < m - 1; r++) E.push([r * n + c, (r + 1) * n + c, 'c', r, c]);
    return { P, E };
  };
  // hide or show a whole group with display, so children that set their own visibility stay hidden too
  const L9dsp = (el, on) => setAttr(el, 'display', on ? 'inline' : 'none');
  const L9ln = (g, A, B, cls, w, extra) => lineEl(g, cls, w, Object.assign({ x1: A[0], y1: A[1], x2: B[0], y2: B[1], 'stroke-linecap': 'round' }, extra || {}));

  /* fig-L9-m: a patch of chip, square grid or heavy-hex, and a zoom on one qubit */
  addAnim('fig-L9-m', () => {
    const g = $('L9m-g'), r1 = $('L9m-r1'), r2 = $('L9m-r2');
    const bv = [$('L9m-v0'), $('L9m-v1')], bl = [$('L9m-l0'), $('L9m-l1')];
    const map = mk('g', {}, g), zoom = mk('g', {}, g);
    // chip outline and edge pads
    rectEl(map, 'f-panel s-ink3', 14, 8, 652, 240, { rx: 8, 'stroke-width': 1.2 });
    for (let i = 0; i < 6; i++) { const y = 34 + i * 38; rectEl(map, 'f-metal s-ink3', 20, y, 12, 16, { 'stroke-width': 0.8 }); rectEl(map, 'f-metal s-ink3', 648, y, 12, 16, { 'stroke-width': 0.8 }); }
    // two layouts
    const lay = [mk('g', {}, map), mk('g', {}, map)];
    const sq = L9grid(4, 8, 116, 50, 64, 56);
    sq.E.forEach(([i, j]) => { const A = sq.P[i], B = sq.P[j]; const h = A[1] === B[1]; L9ln(lay[0], [A[0] + (h ? 10 : 0), A[1] + (h ? 0 : 5)], [B[0] - (h ? 10 : 0), B[1] - (h ? 0 : 5)], 's-gold', 3); });
    sq.P.forEach(([x, y]) => { L9mz(lay[0], x + 10, y - 5, 24, 9, 4); L9qb(lay[0], x, y); });
    // heavy-hex, IBM style: rows of 9, bridges between rows
    const HX = c => 116 + c * 56, HY = [52, 131, 210], BR = [[0, 4, 8], [2, 6]];
    const hp = [];
    HY.forEach((y, r) => { for (let c = 0; c < 8; c++) L9ln(lay[1], [HX(c) + 10, y], [HX(c + 1) - 10, y], 's-gold', 3); });
    BR.forEach((cols, gi) => cols.forEach(c => { const y = (HY[gi] + HY[gi + 1]) / 2; L9ln(lay[1], [HX(c), HY[gi] + 5], [HX(c), y - 5], 's-gold', 3); L9ln(lay[1], [HX(c), y + 5], [HX(c), HY[gi + 1] - 5], 's-gold', 3); hp.push([HX(c), y]); }));
    HY.forEach(y => { for (let c = 0; c < 9; c++) hp.push([HX(c), y]); });
    hp.forEach(([x, y]) => { L9mz(lay[1], x + 10, y - 5, 22, 9, 4); L9qb(lay[1], x, y); });
    // legend (not scaled with the map)
    const leg = mk('g', {}, g);
    L9qb(leg, 44, 274, 1); txt(leg, 60, 274, 'qubit', 'lb-xs', 'start');
    lineEl(leg, 's-gold', 3, { x1: 120, y1: 274, x2: 150, y2: 274, 'stroke-linecap': 'round' }); txt(leg, 158, 274, 'coupler', 'lb-xs', 'start');
    L9mz(leg, 232, 284, 20, 9, 4); txt(leg, 252, 274, 'readout resonator', 'lb-xs', 'start');
    rectEl(leg, 'f-metal s-ink3', 372, 266, 12, 16, { 'stroke-width': 0.8 }); txt(leg, 392, 274, 'edge pad', 'lb-xs', 'start');
    const cnt = txt(leg, 650, 274, '', 'lb-m tc-ink', 'end');
    // zoom view of one qubit
    rectEl(zoom, 'f-panel s-ink3', 14, 8, 652, 240, { rx: 8, 'stroke-width': 1.2 });
    lineEl(zoom, 's-ink2', 3, { x1: 14, y1: 40, x2: 666, y2: 40 });
    txt(zoom, 30, 26, 'readout line, shared with other qubits', 'lb-xs', 'start');
    const ZP = [[250, 118], [372, 118]];
    ZP.forEach(([x, y]) => rectEl(zoom, 'f-metal s-ink3', x, y, 58, 54, { rx: 4, 'stroke-width': 1 }));
    txt(zoom, 279, 145, 'pad', 'lb-xs on-metal'); txt(zoom, 401, 145, 'pad', 'lb-xs on-metal');
    lineEl(zoom, 's-ink3', 3, { x1: 308, y1: 145, x2: 372, y2: 145 });
    const jun = rectEl(zoom, 'f-heat', 335, 139, 10, 12, { rx: 1 });
    txt(zoom, 340, 126, 'junction', 'lb-xs tc-heat');
    // couplers
    [[250, 145, 196, 145], [430, 145, 484, 145], [279, 118, 279, 76], [401, 172, 401, 222]].forEach(([a, b, c, d]) => lineEl(zoom, 's-gold', 4, { x1: a, y1: b, x2: c, y2: d, 'stroke-linecap': 'round' }));
    txt(zoom, 170, 145, 'coupler', 'lb-xs tc-gold', 'end'); txt(zoom, 492, 145, 'coupler', 'lb-xs tc-gold', 'start');
    txt(zoom, 279, 64, 'coupler', 'lb-xs tc-gold');
    // resonator: from near the right pad up and across to the readout line
    const rz = [[425, 112], [425, 96], [452, 96]];
    for (let i = 0; i < 7; i++) { const x = 452 + i * 20; rz.push([x, i % 2 ? 96 : 66]); rz.push([x + 20, i % 2 ? 96 : 66]); }
    rz.push([592, 52]); rz.push([592, 40]);
    const res = pathEl(zoom, 's-ice', 2.2, { d: pathOf(rz) });
    txt(zoom, 600, 82, 'readout', 'lb-xs tc-ice', 'start'); txt(zoom, 600, 96, 'resonator', 'lb-xs tc-ice', 'start');
    // control line from the left edge, ending just short of the left pad
    const cl = [[14, 212], [200, 212], [236, 170]];
    pathEl(zoom, 's-violet', 2.2, { d: pathOf(cl) });
    txt(zoom, 30, 198, 'control line, pulses in', 'lb-xs tc-violet', 'start');
    const zl = [[14, 236], [334, 236], [334, 196]];
    pathEl(zoom, 's-ink3', 1.6, { d: pathOf(zl), 'stroke-dasharray': '5 4' });
    txt(zoom, 420, 236, 'Z line, tunable qubits only', 'lb-xs', 'start');
    bracket(zoom, 's-ink3', 'lb-xs').set(250, 308, 182, 'about 0.3 mm', true);
    const pulse = circ(zoom, 'f-violet', 0, 0, 5), probe = circ(zoom, 'f-ice', 0, 0, 4.5);
    txt(zoom, 340, 274, 'one qubit and its own wires · not to scale', 'lb-xs');
    const walk = (pts, u) => { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; } let s = u * L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const f = s / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } s -= seg[i]; } return pts[pts.length - 1]; };
    let view = 0, lay0 = 0, zf = 0, t = 0, demo = !reduceMotion, dd = 0, di = 0, ran = false;
    const DEMO = [[0, 0], [0, 1], [1, 1], [0, 0]];
    const setV = k => { view = k; pressed(bv, k); }, setL = k => { lay0 = k; pressed(bl, k); };
    bv.forEach((b, i) => b.addEventListener('click', () => { demo = false; setV(i); }));
    bl.forEach((b, i) => b.addEventListener('click', () => { demo = false; setL(i); if (view === 1) setV(0); }));
    return {
      step(dt) {
        t += dt; ran = true;
        if (demo) { dd += dt; if (dd > 4.2) { dd = 0; di = (di + 1) % DEMO.length; setV(DEMO[di][0]); setL(DEMO[di][1]); } }
        zf += ((view ? 1 : 0) - zf) * Math.min(1, dt * 3.2); if (Math.abs(zf - view) < 0.002) zf = view;
      },
      draw() {
        if (reduceMotion || !ran) zf = view;
        ran = false;
        const e = sm(zf), cx = lay0 === 0 ? 308 : 340, cy = lay0 === 0 ? 106 : 131;
        show(lay[0], lay0 === 0); show(lay[1], lay0 === 1);
        const s1 = 1 + 5 * e;
        map.setAttribute('transform', `translate(${lerp(340, cx, 0).toFixed(1)} ${(150).toFixed(1)}) scale(${s1.toFixed(3)}) translate(${(-lerp(340, cx, e)).toFixed(1)} ${(-lerp(150, cy, e)).toFixed(1)})`);
        op(map, 1 - e / 0.45); show(map, e < 0.45);
        op(leg, 1 - e / 0.12); show(leg, e < 0.12);
        const s2 = 0.2 + 0.8 * e;
        zoom.setAttribute('transform', `translate(340 150) scale(${s2.toFixed(3)}) translate(-340 -150)`);
        op(zoom, (e - 0.55) / 0.45); show(zoom, e > 0.55);
        setText(cnt, lay0 === 0 ? '32 qubits · 52 links' : '32 qubits · 34 links');
        const u = (t * 0.45) % 1, p = walk(cl, u);
        pos(pulse, p[0], p[1]); op(pulse, Math.min(1, (1 - u) * 6));
        const pr = walk([[14, 40], [666, 40]], (t * 0.3) % 1); pos(probe, pr[0], pr[1]);
        op(jun, 0.65 + 0.35 * Math.sin(TAU * 1.2 * t)); op(res, 0.75 + 0.25 * Math.sin(TAU * 0.8 * t));
        if (view === 1) {
          setText(r1, 'One qubit up close, with its own wires.');
          setText(r2, 'Two pads with the junction between them make the qubit. Gold couplers go to its neighbors, the blue resonator hangs off the shared readout line, and the violet control line brings its pulses.');
        } else if (lay0 === 0) {
          setText(r1, 'Square grid · 32 qubits joined by 52 links.');
          setText(r2, 'Inside the grid each qubit has 4 neighbors. Every qubit has its own blue readout resonator, and the gold bars are the couplers.');
        } else {
          setText(r1, 'Heavy-hex · the same 32 qubits joined by only 34 links.');
          setText(r2, 'Most qubits have 2 neighbors and none has more than 3 (the two ends of the bottom row have only 1). Rows of 9 are joined by 5 bridge qubits, the way IBM builds its Heron chips.');
        }
      }
    };
  });

  /* fig-L9-s4: count the links of a 3 by 4 grid, rows then columns */
  addAnim('fig-L9-s4', () => {
    const g = $('L9s4-g'), r1 = $('L9s4-r1'), r2 = $('L9s4-r2');
    const S = stager('L9s4', 7, [4, 4.4, 4.6, 4.4, 4.6, 4.6, 5.4]);
    const G = L9grid(3, 4, 110, 70, 100, 72);
    const links = G.E.map(([i, j, k, r, c]) => ({ k, r, c, ln: L9ln(g, G.P[i], G.P[j], 's-dot', 2, { 'stroke-dasharray': '3 5' }), n: txt(g, (G.P[i][0] + G.P[j][0]) / 2 + (k === 'c' ? 14 : 0), (G.P[i][1] + G.P[j][1]) / 2 - (k === 'r' ? 13 : 0), '', 'lb-m tc-ink', k === 'c' ? 'start' : 'middle') }));
    G.P.forEach(([x, y]) => circ(g, 'f-ice-soft s-ice', x, y, 13, { 'stroke-width': 2 }));
    bracket(g, 's-ink3', 'lb-xs').set(110, 410, 32, '4 columns, n = 4');
    txt(g, 70, 142, '3 rows', 'lb-xs', 'end'); txt(g, 70, 157, 'm = 3', 'lb-xs', 'end');
    const TX = 560;
    const tl = [txt(g, TX, 70, '', 'lb-m tc-gold'), txt(g, TX, 104, '', 'lb-m tc-ice'), txt(g, TX, 150, '', 'lb-s'), txt(g, TX, 190, '', 'lb-m tc-green')];
    const R1 = ['A grid of 3 rows and 4 columns, 12 qubits.', 'A row of 4 qubits has 3 links.', '3 rows of 3 links, 3 × 3 = 9.', 'A column of 3 qubits has 2 links.', '4 columns of 2 links, 4 × 2 = 8.', 'N = 9 + 8 = 17 links.', 'The tidy rule (7) agrees, 2 × 12 − 3 − 4 = 17 ✔'];
    const R2 = ['How many links join neighbors? We count rows first, then columns.', 'Like 4 fence posts with 3 gaps between them, n qubits in a row have n − 1 links.', 'That is m(n − 1), rule (3).', 'The same posts-and-gaps rule, m − 1 = 3 − 1 = 2.', 'That is n(m − 1), rule (5).', 'Each link runs along a row or down a column, never both, so none is counted twice.', 'Twice the 12 qubits, take away one for each row and one for each column.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        let ri = 0, ci = 0;
        links.forEach(L => {
          const isR = L.k === 'r';
          const on = isR ? (k === 1 ? L.r === 0 : k >= 2) : (k === 3 ? L.c === 0 : k >= 4);
          const cur = (isR && (k === 1 || k === 2)) || (!isR && (k === 3 || k === 4));
          setAttr(L.ln, 'class', on ? (isR ? 's-gold' : 's-ice') : 's-dot');
          setAttr(L.ln, 'stroke-width', on ? 5 : 2); setAttr(L.ln, 'stroke-dasharray', on ? 'none' : '3 5');
          op(L.ln, on && cur ? e : 1);
          const num = isR ? (k === 1 && L.r === 0 ? String(++ri) : '') : (k === 3 && L.c === 0 ? String(++ci) : '');
          setText(L.n, num); op(L.n, e);
        });
        setText(tl[0], k >= 2 ? 'rows · 3 × 3 = 9' : k === 1 ? 'one row · 4 − 1 = 3' : '');
        setText(tl[1], k >= 4 ? 'columns · 4 × 2 = 8' : k === 3 ? 'one column · 3 − 1 = 2' : '');
        setText(tl[2], k >= 5 ? 'N = 9 + 8 = 17' : '');
        setText(tl[3], k >= 6 ? '2 × 12 − 3 − 4 = 17 ✔' : '');
        op(tl[2], k === 5 ? e : 1); op(tl[3], k === 6 ? e : 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-s10: count link ends on the same grid */
  addAnim('fig-L9-s10', () => {
    const g = $('L9s10-g'), r1 = $('L9s10-r1'), r2 = $('L9s10-r2');
    const S = stager('L9s10', 6, [4, 4.4, 4.4, 4.4, 4.8, 5.6]);
    const G = L9grid(3, 4, 110, 62, 100, 72);
    const deg = G.P.map(([, , r, c]) => (r > 0) + (r < 2) + (c > 0) + (c < 3));
    const kind = G.P.map((p, i) => deg[i] === 2 ? 0 : deg[i] === 3 ? 1 : 2);
    G.E.forEach(([i, j]) => L9ln(g, G.P[i], G.P[j], 's-gold', 4));
    const ends = mk('g', {}, g);
    G.E.forEach(([i, j]) => { const A = G.P[i], B = G.P[j], d = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / d, uy = (B[1] - A[1]) / d; circ(ends, 'f-heat', A[0] + ux * 19, A[1] + uy * 19, 3.6); circ(ends, 'f-heat', B[0] - ux * 19, B[1] - uy * 19, 3.6); });
    const Cc = G.P.map(([x, y]) => circ(g, 'f-ice-soft s-ice', x, y, 14, { 'stroke-width': 2 }));
    const Ct = G.P.map(([x, y]) => txt(g, x, y, '', 'lb-s'));
    const TX = 560, tl = [txt(g, TX, 50, '', 'lb-m'), txt(g, TX, 80, '', 'lb-m'), txt(g, TX, 110, '', 'lb-m'), txt(g, TX, 150, '', 'lb-s tc-heat'), txt(g, TX, 190, '', 'lb-s tc-green'), txt(g, TX, 220, '', 'lb-m tc-ink')];
    const R1 = ['The same 12 qubits and 17 links.', 'The 4 corner qubits have 2 neighbors each.', 'The 6 other edge qubits have 3 neighbors each.', 'The 2 inside qubits have 4 neighbors each.', 'Add them up, 8 + 18 + 8 = 34 link ends.', '34 ÷ 2 = 17 links ✔, and the average is 34 ÷ 12 = 2.83.'];
    const R2 = ['Now we count from the qubits’ side. Each qubit gets a label with its number of neighbors.', '4 × 2 = 8.', '6 × 3 = 18.', '2 × 4 = 8.', 'Each orange dot is one end of a link. Every link has exactly two of them.', 'Halving the ends gives the links, rule (8), and sharing the ends among the qubits gives the average, rule (9).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        G.P.forEach((p, i) => {
          const seen = k >= 1 && kind[i] < k, cur = k >= 1 && k <= 3 && kind[i] === k - 1;
          setText(Ct[i], seen || k >= 4 ? String(deg[i]) : '');
          op(Ct[i], cur ? e : 1);
          setAttr(Cc[i], 'class', cur ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice');
        });
        show(ends, k >= 4); op(ends, k === 4 ? e : 1);
        setText(tl[0], k >= 1 ? '4 corners × 2 = 8' : ''); setText(tl[1], k >= 2 ? '6 edges × 3 = 18' : ''); setText(tl[2], k >= 3 ? '2 inside × 4 = 8' : '');
        setText(tl[3], k >= 4 ? '34 link ends' : ''); setText(tl[4], k >= 5 ? '34 ÷ 2 = 17 links ✔' : ''); setText(tl[5], k >= 5 ? 'average 34 ÷ 12 = 2.83' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-s17: half wave, quarter wave, zero to biggest, folding */
  addAnim('fig-L9-s17', () => {
    const g = $('L9s17-g'), r1 = $('L9s17-r1'), r2 = $('L9s17-r2');
    const S = stager('L9s17', 4, [4.6, 5, 5.2, 5.6]);
    const X0 = 120, X1 = 560, YL = 150, A = 52;
    const line = pathEl(g, 's-ink2', 6);
    const gnd = (x, y) => { const gr = mk('g', {}, g); lineEl(gr, 's-ink2', 2, { x1: x, y1: y, x2: x, y2: y + 18 }); [0, 1, 2].forEach(i => lineEl(gr, 's-ink2', 2, { x1: x - 12 + i * 4, y1: y + 18 + i * 5, x2: x + 12 - i * 4, y2: y + 18 + i * 5 })); return gr; };
    const gL = gnd(X0, YL), gR = gnd(X1, YL);
    const openEnd = circ(g, 'f-surface s-ink2', X1, YL, 6, { 'stroke-width': 2 });
    const wave = pathEl(g, 's-ice', 3), env1 = pathEl(g, 's-ice', 1, { opacity: 0.4, 'stroke-dasharray': '4 4' }), env2 = pathEl(g, 's-ice', 1, { opacity: 0.4, 'stroke-dasharray': '4 4' });
    const lL = txt(g, X0, YL + 62, '', 'lb-xs'), lR = txt(g, X1, YL + 62, '', 'lb-xs');
    const br = bracket(g, 's-gold', 'lb-xs tc-gold');
    // stage 2: a full wave with its quarter marked
    const full = mk('g', {}, g);
    const FX0 = 120, FX1 = 560, FY = 92, FA = 40;
    const fpts = []; for (let i = 0; i <= 160; i++) { const u = i / 160; fpts.push([FX0 + (FX1 - FX0) * u, FY - FA * Math.sin(TAU * u)]); }
    lineEl(full, 's-line', 1, { x1: FX0, y1: FY, x2: FX1, y2: FY, 'stroke-dasharray': '3 4' });
    pathEl(full, 's-ice', 2.4, { d: pathOf(fpts) });
    const q = fpts.slice(0, 41);
    pathEl(full, 's-gold', 5, { d: pathOf(q) });
    circ(full, 'f-green', FX0, FY, 5); circ(full, 'f-gold', FX0 + (FX1 - FX0) / 4, FY - FA, 5);
    bracket(full, 's-ink3', 'lb-xs').set(FX0, FX1, 196, 'one full wave, λ', true);
    bracket(full, 's-gold', 'lb-xs tc-gold').set(FX0, FX0 + (FX1 - FX0) / 4, 34, 'zero to biggest = λ ÷ 4');
    ['0', 'λ/4', 'λ/2', '3λ/4', 'λ'].forEach((s, i) => txt(full, FX0 + (FX1 - FX0) * i / 4, FY + 62, s, 'lb-m'));
    // stage 3: fold the straight line into a meander of the same length (8 legs of 41 + 7 steps of 16 = 440)
    // arc-length sample of a polyline
    const samp = (pts, n) => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; } const out = []; for (let k = 0; k <= n; k++) { let s = L * k / n, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] ? Math.min(1, s / seg[i]) : 0; out.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); } return out; };
    const NS = 120, straightS = samp([[X0, YL], [X1, YL]], NS);
    const mPath = [[284, 171]]; { let x = 284; for (let i = 0; i < 8; i++) { const yT = i % 2 ? 171 : 130; mPath.push([x, yT]); if (i < 7) { x += 16; mPath.push([x, yT]); } } }
    const mS = samp(mPath, NS);
    const foldT = txt(g, 340, 236, '', 'lb-xs');
    const R1 = ['A line held at zero at both ends.', 'Now ground only the left end and leave the right end open.', 'From a zero to the next biggest point is a quarter of a wave.', 'Fold the line into a meander.'];
    const R2 = ['Like the rope of doc 1, Lesson 4, the shortest wave that fits is one hump, half a wave. So ℓ = λ ÷ 2.', 'The grounded end stays at zero like a tied rope. The open end swings the most, like the loose end of a whip. The same line now holds only a quarter of a wave.', 'Half a hump is a quarter of a wave, so a line from a zero to a biggest point is ℓ = λ ÷ 4, rule (12).', 'Its length doesn’t change, so it still rings at nearly the same frequency, and it fits beside its qubit.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, c = Math.cos(TAU * 0.7 * t);
        show(full, k === 2); op(full, S.e(0.8));
        const lineOn = k !== 2;
        show(line, lineOn); show(wave, k <= 1); show(env1, k <= 1); show(env2, k <= 1);
        show(gL, k <= 1); show(gR, k === 0); show(openEnd, k === 1);
        show(lL, k <= 1); show(lR, k <= 1); show(br.g, k <= 1); show(foldT, k === 3);
        if (k <= 1) {
          line.setAttribute('d', `M${X0} ${YL} L${X1} ${YL}`);
          const hump = k === 0 ? 1 : 0.5;
          wave.setAttribute('d', humpPath(X0, X1, YL - 50, A * 0.8, hump, c));
          env1.setAttribute('d', humpPath(X0, X1, YL - 50, A * 0.8, hump, 1)); env2.setAttribute('d', humpPath(X0, X1, YL - 50, A * 0.8, hump, -1));
          setText(lL, k === 0 ? 'held at zero' : 'grounded, zero'); setText(lR, k === 0 ? 'held at zero' : 'open, biggest swing');
          br.set(X0, X1, 30, k === 0 ? 'ℓ = λ ÷ 2, half a wave' : 'ℓ = λ ÷ 4, a quarter wave');
        }
        if (k === 3) {
          const f = S.e(2.4);
          line.setAttribute('d', pathOf(straightS.map((p, i) => [lerp(p[0], mS[i][0], f), lerp(p[1], mS[i][1], f)])));
          setText(foldT, f > 0.5 ? 'same length, folded into a meander' : 'a straight quarter-wave line');
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-s19: the field is half in silicon, half in empty space */
  addAnim('fig-L9-s19', () => {
    const g = $('L9s19-g'), r1 = $('L9s19-r1'), r2 = $('L9s19-r2');
    const S = stager('L9s19', 4, [4, 4.6, 4.6, 5.6]);
    const YS = 132;
    rectEl(g, 'f-ice-soft', 60, YS, 560, 92, { opacity: 0.8 });
    txt(g, 76, 210, 'silicon · ε ≈ 11.9', 'lb-xs', 'start');
    txt(g, 76, 54, 'empty space · ε = 1', 'lb-xs', 'start');
    const up = mk('g', {}, g), dn = mk('g', {}, g);
    // nested field lines from the middle strip to each ground strip; they never cross
    const arcs = [];
    [[324, 296], [330, 286], [336, 272], [340, 252]].forEach(([xs, xg]) => [1, -1].forEach(sd => {
      const a1 = 340 + sd * (xs - 340), a2 = 340 + sd * (xg - 340), cx = (a1 + a2) / 2, r = Math.abs(a1 - a2) / 2;
      const lo = Math.min(a1, a2), hi = Math.max(a1, a2);
      pathEl(up, 's-violet', 1.6, { d: `M${lo} ${YS} A${r} ${r} 0 0 1 ${hi} ${YS}` });
      pathEl(dn, 's-heat', 1.6, { d: `M${lo} ${YS} A${r} ${r} 0 0 0 ${hi} ${YS}` });
      arcs.push({ cx, r, sd });
    }));
    const dotsU = arcs.map(() => circ(up, 'f-violet', 0, 0, 2.6)), dotsD = arcs.map(() => circ(dn, 'f-heat', 0, 0, 2.6));
    rectEl(g, 'f-metal s-ink3', 60, YS - 6, 238, 6, { 'stroke-width': 0.8 });
    rectEl(g, 'f-metal s-ink3', 322, YS - 6, 36, 6, { 'stroke-width': 0.8 });
    rectEl(g, 'f-metal s-ink3', 382, YS - 6, 238, 6, { 'stroke-width': 0.8 });
    txt(g, 340, 72, 'line', 'lb-xs'); txt(g, 180, YS - 20, 'ground', 'lb-xs'); txt(g, 500, YS - 20, 'ground', 'lb-xs');
    const res = txt(g, 340, 30, '', 'lb-m tc-ink'), res2 = txt(g, 340, 242, '', 'lb-m tc-ink');
    const tU = txt(g, 604, 80, '', 'lb-xs tc-violet', 'end'), tD = txt(g, 604, 186, '', 'lb-xs tc-heat', 'end');
    const R1 = ['A cut straight through the chip.', 'Half of the field runs through the empty space above.', 'The other half runs down through the silicon.', 'The wave feels the average, about 6.45.'];
    const R2 = ['The resonator line sits between two ground strips, all lying on top of the silicon.', 'Up there ε = 1, the value for empty space.', 'Down there ε is about 11.9, so the field is slowed much more.', '(11.9 + 1) ÷ 2 = 6.45, so the wave moves at 3.00 × 10⁸ ÷ √6.45 = 1.18 × 10⁸ m/s, rule (14).'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        show(up, k >= 1); show(dn, k >= 2); op(up, k === 1 ? e : 1); op(dn, k === 2 ? e : 1);
        arcs.forEach((A, i) => {
          const u = (t * 0.35 + i * 0.13) % 1, an = Math.PI * u;
          pos(dotsU[i], A.cx - A.sd * A.r * Math.cos(an), YS - A.r * Math.sin(an));
          pos(dotsD[i], A.cx - A.sd * A.r * Math.cos(an), YS + A.r * Math.sin(an));
        });
        setText(tU, k >= 1 ? 'half the field · ε = 1' : ''); setText(tD, k >= 2 ? 'half the field · ε ≈ 11.9' : '');
        setText(res, k >= 3 ? 'average ε ≈ (11.9 + 1) ÷ 2 = 6.45' : '');
        setText(res2, k >= 3 ? 'v = 3.00 × 10⁸ ÷ 2.54 = 1.18 × 10⁸ m/s' : '');
        op(res, k === 3 ? e : 1); op(res2, k === 3 ? S.e(1.8) : 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-q1: how many qubits on one chip */
  addAnim('fig-L9-q1', () => {
    const g = $('L9q1-g'), r1 = $('L9q1-r1'), r2 = $('L9q1-r2');
    const S = stager('L9q1', 7, [3.8, 4.4, 4.4, 4.4, 6, 6.4, 6]);
    const tally = mk('g', {}, g);
    const CH = [['Google Willow', 105, 'square grid'], ['IBM Nighthawk', 120, 'square grid'], ['IBM Heron r2', 156, 'heavy-hex'], ['IBM Condor', 1121, '2023, test chip']];
    const XD = 150, rows = CH.map((c, i) => {
      const y = 26 + i * 54;
      txt(tally, 20, y + 14, c[0], 'lb-s', 'start'); txt(tally, 20, y + 31, c[2], 'lb-xs', 'start');
      const dots = [];
      for (let q = 0; q < c[1]; q++) { const col = Math.floor(q / 10), rr = q % 10; dots.push(circ(tally, 'f-ice', XD + col * 4, y + 4 + rr * 4, 1.5)); }
      const endX = XD + Math.ceil(c[1] / 10) * 4 + 10;
      const lab = txt(tally, endX, y + 22, c[1].toLocaleString('en-US'), 'lb-m tc-ink', 'start');
      return { dots, lab, n: c[1] };
    });
    const note = txt(tally, 340, 262, '', 'lb-xs');
    // Nighthawk close-up, 12 x 10
    const nh = mk('g', {}, g);
    const NG = L9grid(10, 12, 140, 40, 22, 22);
    NG.E.forEach(([i, j]) => L9ln(nh, NG.P[i], NG.P[j], 's-gold', 2.4));
    NG.P.forEach(([x, y]) => circ(nh, 'f-ice', x, y, 4.2));
    bracket(nh, 's-ink3', 'lb-xs').set(140, 382, 24, '12 qubits across');
    txt(nh, 128, 139, '10 down', 'lb-xs', 'end');
    const nl = ['120 qubits', '+ 218 couplers', '+ 120 reset elements', '= 458 elements'].map((s, i) => txt(nh, 430, 70 + i * 32, s, i === 3 ? 'lb-s tc-gold' : 'lb-m tc-ink', 'start'));
    // linked chips
    const lk = mk('g', {}, g);
    const CX = [120, 250, 380], CY = [40, 120, 200], chips = [];
    CY.forEach(y => CX.forEach(x => { const c = mk('g', {}, lk); rectEl(c, 'f-panel s-ink3', x, y, 76, 56, { rx: 4, 'stroke-width': 1 }); for (let r = 0; r < 10; r++) for (let q = 0; q < 12; q++) circ(c, 'f-ice', x + 8 + q * 5.5, y + 6 + r * 4.9, 1.3); chips.push(c); }));
    CY.forEach(y => [0, 1].forEach(i => lineEl(lk, 's-gold', 2, { x1: CX[i] + 76, y1: y + 28, x2: CX[i + 1], y2: y + 28, 'stroke-dasharray': '4 3' })));
    CX.forEach(x => [0, 1].forEach(i => lineEl(lk, 's-gold', 2, { x1: x + 38, y1: CY[i] + 56, x2: x + 38, y2: CY[i + 1], 'stroke-dasharray': '4 3' })));
    txt(lk, 486, 92, 'chips linked by', 'lb-xs', 'start'); txt(lk, 486, 108, 'long-range couplers', 'lb-xs tc-gold', 'start');
    txt(lk, 486, 150, 'IBM’s aim for 2028', 'lb-s', 'start'); txt(lk, 486, 168, '1,000 or more qubits', 'lb-m tc-ink', 'start');
    const R1 = ['How many qubits sit on one chip?', 'Google Willow (2024) · 105 qubits.', 'IBM Nighthawk · 120 qubits.', 'IBM Heron r2 · 156 qubits.', 'IBM Condor (2023) · 1,121 qubits on one chip.', 'Nighthawk up close · a 12 × 10 grid with 218 couplers.', 'Growing past one chip means linking chips.'];
    const R2 = ['Each dot will stand for one qubit. Watch four real chips fill in.', 'A square grid where each qubit has 3.47 neighbors on average.', 'A 12 × 10 square grid, first offered on IBM’s cloud in January 2026.', 'Heavy-hex, IBM’s main chip since 2024, with 176 couplers.', '7 times as many as Heron. Afterwards IBM said it would work on fewer errors rather than more qubits.', 'The second version, from September 2026, adds a reset element to each qubit, so 120 + 218 + 120 = 458 physical elements.', 'IBM aims for Nighthawk-based systems with 1,000 or more connected qubits by 2028. Nine chips of 120 would make 1,080.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        L9dsp(tally, k <= 4); L9dsp(nh, k === 5); L9dsp(lk, k === 6);
        if (k <= 4) {
          rows.forEach((R, i) => {
            const full = k > i + 1, cur = k === i + 1, f = cur ? clamp(S.t / (i === 3 ? 3.4 : 1.6), 0, 1) : full ? 1 : 0;
            const nOn = Math.round(R.n * f);
            R.dots.forEach((d, q) => show(d, q < nOn));
            show(R.lab, f >= 1);
          });
          setText(note, k === 4 ? 'one dot is one qubit · 1,121 ÷ 156 = 7.2' : k >= 1 ? 'one dot is one qubit' : '');
        }
        if (k === 5) nl.forEach((t, i) => op(t, sm(S.t * 1.2 - i * 0.9)));
        if (k === 6) chips.forEach((c, i) => op(c, sm(S.t * 2.4 - i * 0.35)));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-e1: Nighthawk's 10 x 12 grid, 218 links */
  addAnim('fig-L9-e1', () => {
    const g = $('L9e1-g'), r1 = $('L9e1-r1'), r2 = $('L9e1-r2');
    const S = stager('L9e1', 6, [4, 4.4, 4.4, 5, 5.8, 5.6], 'L9-ex1-w');
    const G = L9grid(10, 12, 50, 44, 30, 22.5);
    const L = G.E.map(([i, j, kk, r, c]) => ({ kk, r, c, ln: L9ln(g, G.P[i], G.P[j], 's-dot', 1.6, { 'stroke-dasharray': '2 4' }) }));
    G.P.forEach(([x, y]) => circ(g, 'f-ice-soft s-ice', x, y, 5.2, { 'stroke-width': 1.4 }));
    bracket(g, 's-ink3', 'lb-xs').set(50, 380, 20, 'n = 12 columns');
    txt(g, 36, 145, 'm = 10', 'lb-xs', 'end'); txt(g, 36, 160, 'rows', 'lb-xs', 'end');
    const TX = 540, T = [txt(g, TX, 44, '', 'lb-m tc-ink'), txt(g, TX, 74, '', 'lb-m tc-gold'), txt(g, TX, 104, '', 'lb-m tc-gold'), txt(g, TX, 134, '', 'lb-m tc-ice'), txt(g, TX, 164, '', 'lb-m tc-ice'), txt(g, TX, 204, '', 'lb-s'), txt(g, TX, 234, '', 'lb-s tc-green')];
    const R1 = ['Nighthawk’s grid, 10 rows of 12 qubits.', 'Q = 10 × 12 = 120 qubits ✔', 'A row of 12 has 12 − 1 = 11 links.', 'All 10 rows · 10 × 11 = 110 links.', 'A column of 10 has 9 links, and 12 columns give 12 × 9 = 108.', 'N = 110 + 108 = 218, exactly IBM’s 218 couplers ✔'];
    const R2 = ['How many neighbor links does it have? Follow the working below, one line at a time.', 'Rule (1), the same 120 qubits IBM counts.', 'Posts and gaps, rule (2). The gold links are along the top row.', 'Rule (3), m(n − 1). Every row lights up.', 'Rule (5), n(m − 1). The blue links run down the columns.', 'Rule (6). The tidy rule (7) agrees, 2 × 120 − 10 − 12 = 218.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, tt = S.t;
        L.forEach(o => {
          let on = false;
          if (o.kk === 'r') on = k === 2 ? o.r === 0 : k === 3 ? o.r <= Math.floor(tt * 3) : k >= 4;
          else on = k === 4 ? (tt < 1.4 ? o.c === 0 : o.c <= Math.floor((tt - 1.4) * 3.2)) : k >= 5;
          setAttr(o.ln, 'class', on ? (o.kk === 'r' ? 's-gold' : 's-ice') : 's-dot');
          setAttr(o.ln, 'stroke-width', on ? 3.4 : 1.6); setAttr(o.ln, 'stroke-dasharray', on ? 'none' : '2 4');
        });
        setText(T[0], k >= 1 ? 'Q = 10 × 12 = 120' : ''); setText(T[1], k >= 2 ? 'one row · 12 − 1 = 11' : '');
        setText(T[2], k >= 3 ? 'rows · 10 × 11 = 110' : ''); setText(T[3], k >= 4 ? 'one column · 10 − 1 = 9' : '');
        setText(T[4], k >= 4 ? 'columns · 12 × 9 = 108' : ''); setText(T[5], k >= 5 ? 'N = 110 + 108 = 218' : '');
        setText(T[6], k >= 5 ? 'IBM says 218 couplers ✔' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-e2: a 7 GHz quarter-wave resonator on silicon */
  addAnim('fig-L9-e2', () => {
    const g = $('L9e2-g'), r1 = $('L9e2-r1'), r2 = $('L9e2-r2');
    const S = stager('L9e2', 6, [4, 4.4, 4.6, 5, 5, 6], 'L9-ex2-w');
    // speed bars
    const sp = mk('g', {}, g);
    const BX = 150, BW = 460;
    txt(sp, BX - 10, 60, 'empty space', 'lb-xs', 'end'); txt(sp, BX - 10, 104, 'on the chip', 'lb-xs', 'end');
    const b1 = rectEl(sp, 'f-ice-soft s-ice', BX, 50, BW, 20, { rx: 4, 'stroke-width': 1 }), b2 = rectEl(sp, 'f-gold-soft s-gold', BX, 94, BW / 2.54, 20, { rx: 4, 'stroke-width': 1 });
    const t1 = txt(sp, BX + BW - 8, 60, 'c = 3.00 × 10⁸ m/s', 'lb-m tc-ink', 'end'), t2 = txt(sp, BX + BW / 2.54 + 10, 104, '', 'lb-m tc-ink', 'start');
    const sq = txt(sp, 340, 150, '', 'lb-s');
    // wave and ruler, 30 px per mm
    const wv = mk('g', {}, g);
    const WX = 70, PX = 30, LAM = 16.875, WY = 120, WA = 46;
    const wpts = []; for (let i = 0; i <= 200; i++) { const u = i / 200; wpts.push([WX + LAM * PX * u, WY - WA * Math.sin(TAU * u)]); }
    lineEl(wv, 's-line', 1, { x1: WX, y1: WY, x2: WX + LAM * PX, y2: WY, 'stroke-dasharray': '3 4' });
    const wPath = pathEl(wv, 's-ice', 2.6, { d: pathOf(wpts) });
    const qPath = pathEl(wv, 's-gold', 5, { d: pathOf(wpts.slice(0, 51)) });
    const rul = mk('g', {}, wv);
    lineEl(rul, 's-ink3', 1.2, { x1: WX, y1: 214, x2: WX + 17 * PX, y2: 214 });
    for (let mm = 0; mm <= 17; mm++) { lineEl(rul, 's-ink3', 1, { x1: WX + mm * PX, y1: 214, x2: WX + mm * PX, y2: mm % 5 ? 219 : 223 }); if (mm % 5 === 0) txt(rul, WX + mm * PX, 234, mm + ' mm', 'lb-m'); }
    const bL = bracket(wv, 's-ink2', 'lb-xs'), bQ = bracket(wv, 's-gold', 'lb-xs tc-gold');
    // fold, 80 px per mm
    const fd = mk('g', {}, g);
    const FX = 150, FY = 200, FS = 80, LQ = 4.219 * FS;
    rectEl(fd, 'f-metal s-ink3', 60, 176, 0.3 * FS, 0.24 * FS, { rx: 2, 'stroke-width': 0.8 }); rectEl(fd, 'f-metal s-ink3', 60, 202, 0.3 * FS, 0.24 * FS, { rx: 2, 'stroke-width': 0.8 });
    txt(fd, 72, 244, 'pads 0.3 mm', 'lb-xs');
    const fl = pathEl(fd, 's-gold', 4);
    bracket(fd, 's-ink3', 'lb-xs').set(560, 560 + FS, 246, '1 mm', true);
    const fT = txt(fd, 340, 40, '', 'lb-s');
    const samp = (pts, n) => { const seg = []; let Lt = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); Lt += d; } const out = []; for (let j = 0; j <= n; j++) { let s = Lt * j / n, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] ? Math.min(1, s / seg[i]) : 0; out.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); } return out; };
    const straight = samp([[FX, FY], [FX + LQ, FY]], 100);
    const mz = [[FX, FY]]; { let x = FX; const legs = 7, h = 34, w = (LQ - legs * h) / legs; for (let i = 0; i < legs; i++) { const y = i % 2 ? FY : FY - h; mz.push([x, y]); x += w; mz.push([x, y]); } }
    const mzS = samp(mz, 100);
    const R1 = ['A resonator line on silicon, to ring at 7.00 GHz.', '√6.45 = 2.54.', 'v = 3.00 × 10⁸ ÷ 2.54 = 1.181 × 10⁸ m/s.', 'λ = 1.181 × 10⁸ ÷ (7.00 × 10⁹) = 16.87 mm.', 'ℓ = 16.87 ÷ 4 = 4.22 mm.', 'Fold the 4.22 mm line into a meander.'];
    const R2 = ['How long must the line be? Follow the working below, one line at a time.', 'The wave on the chip is 2.54 times slower than light in empty space.', 'Rule (13). That is a bit under 40% of c.', 'Rule (15). One full wave on the chip, drawn against a millimeter ruler.', 'Rule (12). The gold part runs from a zero to the first biggest point.', 'The line is 4.22 ÷ 0.3 = 14 pads long, so it is folded up to sit beside its qubit.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        L9dsp(sp, k <= 2); L9dsp(wv, k === 3 || k === 4); L9dsp(fd, k === 5);
        if (k <= 2) {
          show(b2, k >= 1); show(t2, k >= 2);
          setAttr(b2, 'width', (BW * (k === 1 ? lerp(1, 1 / 2.54, e) : 1 / 2.54)).toFixed(1));
          setText(t2, 'v = 1.181 × 10⁸ m/s'); op(t2, k === 2 ? e : 1);
          setText(sq, k === 0 ? 'ε(eff) = 6.45 · f = 7.00 GHz' : k === 1 ? 'slower by √6.45 = 2.54' : '3.00 × 10⁸ ÷ 2.54 = 1.181 × 10⁸ m/s');
        }
        if (k === 3 || k === 4) {
          op(wPath, k === 3 ? e : 1); show(qPath, k === 4); op(qPath, e);
          show(bL.g, true); bL.set(WX, WX + LAM * PX, 40, 'one wave, λ = 16.87 mm');
          show(bQ.g, k === 4); if (k === 4) { bQ.set(WX, WX + LAM * PX / 4, 182, 'ℓ = λ ÷ 4 = 4.22 mm', true); op(bQ.g, e); }
        }
        if (k === 5) {
          const f = S.e(2.6);
          fl.setAttribute('d', pathOf(straight.map((p, i) => [lerp(p[0], mzS[i][0], f), lerp(p[1], mzS[i][1], f)])));
          setText(fT, f < 0.5 ? 'the 4.22 mm line, drawn to scale' : 'folded beside its qubit, same length');
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L9-e3: Heron r2's heavy-hex map against Willow */
  addAnim('fig-L9-e3', () => {
    const g = $('L9e3-g'), r1 = $('L9e3-r1'), r2 = $('L9e3-r2');
    const S = stager('L9e3', 6, [4.4, 4.8, 5.4, 4.6, 4.8, 5.6], 'L9-ex3-w');
    const X = c => 36 + c * 19, RY = r => 40 + r * 32;
    const rowL = mk('g', {}, g), brL = mk('g', {}, g), qs = mk('g', {}, g), bq = mk('g', {}, g);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 15; c++) lineEl(rowL, 's-gold', 2.2, { x1: X(c), y1: RY(r), x2: X(c + 1), y2: RY(r) });
    for (let gp = 0; gp < 7; gp++) { const cols = gp % 2 ? [1, 5, 9, 13] : [3, 7, 11, 15]; cols.forEach(c => { const y = (RY(gp) + RY(gp + 1)) / 2; lineEl(brL, 's-ice', 2.2, { x1: X(c), y1: RY(gp), x2: X(c), y2: RY(gp + 1) }); circ(bq, 'f-ice s-ice', X(c), y, 3.4); }); }
    for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) circ(qs, 'f-surface s-ink2', X(c), RY(r), 3.4, { 'stroke-width': 1.2 });
    txt(g, X(7.5), 18, 'Heron r2 · 8 rows of 16 + 28 bridges', 'lb-xs');
    // bars
    const BX = 400, Bmax = 200, bars = mk('g', {}, g);
    txt(bars, BX, 40, 'links', 'lb-s', 'start');
    const bH = rectEl(bars, 'f-gold-soft s-gold', BX, 54, 176 / Bmax * 200, 18, { rx: 3 }), bW = rectEl(bars, 'f-ice-soft s-ice', BX, 80, 182 / Bmax * 200, 18, { rx: 3 });
    const lH = txt(bars, BX + 176 + 8, 63, 'Heron 176', 'lb-m tc-ink', 'start'), lW = txt(bars, BX + 182 + 8, 89, 'Willow 182', 'lb-m tc-ink', 'start');
    txt(bars, BX, 132, 'neighbors per qubit', 'lb-s', 'start');
    const nH = rectEl(bars, 'f-gold-soft s-gold', BX, 146, 2.26 * 50, 18, { rx: 3 }), nW = rectEl(bars, 'f-ice-soft s-ice', BX, 172, 3.47 * 50, 18, { rx: 3 });
    const mH = txt(bars, BX + 113 + 8, 155, 'Heron 2.26', 'lb-m tc-ink', 'start'), mW = txt(bars, BX + 173.5 + 8, 181, 'Willow 3.47', 'lb-m tc-ink', 'start');
    const W = [txt(g, 530, 222, '', 'lb-m tc-ink'), txt(g, 530, 246, '', 'lb-m tc-ink'), txt(g, 530, 270, '', 'lb-s tc-green')];
    const R1 = ['IBM Heron r2, 8 rows of 16 qubits joined by bridge qubits.', 'b = 7 × 4 = 28 bridges, so Q = 128 + 28 = 156 ✔', 'N = 8 × 15 + 2 × 28 = 120 + 56 = 176 ✔', 'Average = 2N ÷ Q = 352 ÷ 156 = 2.26 neighbors.', 'Willow · N = 105 × 3.47 ÷ 2 = 182 links.', 'Willow has 51 fewer qubits than Heron, yet 6 more links.'];
    const R2 = ['Count its qubits and links, then compare with Google’s Willow. Follow the working below, one line at a time.', 'Rule (10). The blue dots are the 28 bridge qubits, 4 in each of the 7 gaps between rows.', 'Rule (11). Each row of 16 has 15 gold links, and each bridge brings 2 blue links.', 'Rule (9). Most Heron qubits have only 2 neighbors.', 'The link-end rule (8), worked backward from Google’s average of 3.47 neighbors.', 'A square grid packs in more links per qubit than heavy-hex.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(rowL, k >= 2 ? (k === 2 ? e : 1) : 0.15); op(brL, k >= 2 ? (k === 2 ? S.e(2.2) : 1) : 0.15);
        op(bq, k >= 1 ? (k === 1 ? e : 1) : 0.5);
        show(bars, k >= 4); [bW, lW, nW, mW].forEach(el => op(el, k >= 4 ? (k === 4 ? e : 1) : 0));
        [bH, lH, nH, mH].forEach(el => op(el, 1));
        setText(W[0], k >= 1 ? 'Q = 8 × 16 + 28 = 156' : ''); setText(W[1], k >= 2 ? 'N = 120 + 56 = 176' : '');
        setText(W[2], k >= 3 ? (k === 3 ? '352 ÷ 156 = 2.26' : k === 4 ? '105 × 3.47 ÷ 2 = 182' : '51 fewer qubits, 6 more links') : '');
        show(W[0], k <= 3); show(W[1], k <= 3);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L9-m": {"steps": [[0, 0], [0, 90], [90, 170]], "acts": [{"press": "L9m-v0", "at": 0}, {"press": "L9m-l0", "at": 0}, {"press": "L9m-l1", "at": 1}, {"press": "L9m-v1", "at": 91}]},
    "fig-L9-s4": {"steps": [[79, 79], [80, 99], [168, 187], [260, 279], [349, 368], [441, 460], [533, 552]]},
    "fig-L9-s10": {"steps": [[79, 79], [80, 99], [168, 187], [256, 275], [345, 364], [440, 442]]},
    "fig-L9-s17": {"steps": [[91, 91], [92, 191], [192, 209], [296, 345]], "careful": 1},
    "fig-L9-s19": {"steps": [[79, 79], [80, 171], [172, 263], [264, 375]]},
    "fig-L9-q1": {"steps": [[75, 75], [76, 109], [164, 197], [253, 286], [341, 410], [461, 524], [589, 622]]},
    "fig-L9-e1": {"steps": [[79, 79], [80, 81], [168, 169], [256, 318], [357, 455], [472, 474]]},
    "fig-L9-e2": {"steps": [[79, 79], [80, 105], [168, 193], [260, 285], [361, 386], [461, 514]]},
    "fig-L9-e3": {"steps": [[87, 87], [88, 109], [184, 229], [292, 293], [385, 406], [480, 482]]}
  });
})();
