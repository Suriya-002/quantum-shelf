// The drawings of lesson 6, "How many waves fit in a box?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, axes, circ, clamp, clear, fmt, lerp, line, lineEl, mk, mul, num, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, share, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // isometric drawing: x runs down-left, y down-right, z up; s pixels per unit
  const L6iso = (OX, OY, s) => (i, j, k) => [OX + (j - i) * 0.866 * s, OY + (i + j) * 0.5 * s - k * s];
  const L6poly = (P, pts) => 'M' + pts.map(p => { const q = P(p[0], p[1], p[2]); return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + ' Z';
  // the three quarter circles bounding one eighth of a ball of radius R
  const L6octPath = (P, R) => {
    const pts = [];
    for (let i = 0; i <= 30; i++) { const t = Math.PI / 2 * i / 30; pts.push(P(R * Math.cos(t), R * Math.sin(t), 0)); }
    for (let i = 1; i <= 30; i++) { const t = Math.PI / 2 * i / 30; pts.push(P(0, R * Math.cos(t), R * Math.sin(t))); }
    for (let i = 1; i <= 30; i++) { const t = Math.PI / 2 * i / 30; pts.push(P(R * Math.sin(t), 0, R * Math.cos(t))); }
    return pathOf(pts) + ' Z';
  };
  const L6f1 = v => v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const L6count2 = R => { let n = 0; for (let i = 1; i <= R; i++) for (let j = 1; j <= R; j++) if (i * i + j * j <= R * R) n++; return n; };

  /* fig-L6-m: dots inside a quarter circle against its area */
  addAnim('fig-L6-m', () => {
    const g = $('L6m-g'), sl = $('L6m-r'), out = $('L6m-ro'), r1 = $('L6m-r1'), r2 = $('L6m-r2');
    const OX = 70, OY = 266, S = 226;
    const disk = mk('path', { class: 'f-heat-soft', opacity: 0.55 }, g);
    const grid = mk('g', {}, g);
    const arc = pathEl(g, 's-heat', 2.2);
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX + S + 14, y2: OY });
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX, y2: OY - S - 12 });
    txt(g, OX + S + 22, OY, 'nx', 'lb-m', 'start'); txt(g, OX, OY - S - 22, 'ny', 'lb-m');
    const PX = 380;
    txt(g, PX, 60, 'dots inside', 'lb-xs', 'start'); const vD = txt(g, PX, 86, '', 'lb-xl', 'start');
    txt(g, PX, 126, 'area of the quarter circle, πR² ÷ 4', 'lb-xs', 'start'); const vA = txt(g, PX, 152, '', 'lb-xl', 'start');
    txt(g, PX, 192, 'dots ÷ area', 'lb-xs', 'start'); const vR = txt(g, PX, 218, '', 'lb-xl', 'start');
    rectEl(g, 'track', PX, 238, 250, 10, { rx: 5 });
    const bar = rectEl(g, 'f-green', PX, 238, 0, 10, { rx: 5 });
    txt(g, PX, 262, '0', 'lb-m'); txt(g, PX + 250, 262, '1', 'lb-m');
    const demo = [10, 5, 8, 14, 20, 28, 40];
    let t = 0, playing = !reduceMotion, di = 0, dd = 0, lastR = -1;
    sl.addEventListener('input', () => { playing = false; });
    const rebuild = R => {
      clear(grid);
      const u = S / (R + 0.6), M = Math.floor(S / u + 1e-9), rin = clamp(u * 0.2, 1.3, 6);
      for (let i = 1; i <= M; i++) for (let j = 1; j <= M; j++) {
        const inside = i * i + j * j <= R * R;
        circ(grid, inside ? 'f-ice' : 'f-dot', OX + i * u, OY - j * u, inside ? rin : rin * 0.7, inside ? {} : { opacity: 0.5 });
      }
      const rp = R * u;
      disk.setAttribute('d', `M${OX} ${OY} L${(OX + rp).toFixed(1)} ${OY} A${rp.toFixed(1)} ${rp.toFixed(1)} 0 0 0 ${OX} ${(OY - rp).toFixed(1)} Z`);
      arc.setAttribute('d', `M${(OX + rp).toFixed(1)} ${OY} A${rp.toFixed(1)} ${rp.toFixed(1)} 0 0 0 ${OX} ${(OY - rp).toFixed(1)}`);
      const n = L6count2(R), a = Math.PI * R * R / 4, q = n / a;
      setText(vD, fmt(n)); setText(vA, L6f1(a)); setText(vR, q.toFixed(2));
      bar.setAttribute('width', (250 * q).toFixed(1));
      setText(r1, 'R = ' + R + ' gives ' + fmt(n) + ' dots inside, and the quarter circle’s area is ' + L6f1(a) + '.');
      setText(r2, 'Dots ÷ area = ' + q.toFixed(2) + '. The bigger the circle, the closer this gets to 1.');
    };
    return {
      step(dt) { t += dt; if (playing) { dd += dt; if (dd > 3) { dd = 0; di = (di + 1) % demo.length; sl.value = String(demo[di]); } } },
      draw() {
        const R = Number(sl.value);
        setText(out, 'R = ' + R);
        if (R !== lastR) { lastR = R; rebuild(R); }
      }
    };
  });

  /* fig-L6-s1: every dot is one wave pattern */
  addAnim('fig-L6-s1', () => {
    const g = $('L6s1-g'), r1 = $('L6s1-r1'), r2 = $('L6s1-r2');
    const S = stager('L6s1', 5, 3.8);
    const OX = 70, OY = 222, D = 42;
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX + 4.6 * D, y2: OY });
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX, y2: OY - 4.6 * D });
    txt(g, OX + 4.6 * D + 12, OY, 'nx', 'lb-m', 'start'); txt(g, OX, OY - 4.6 * D - 14, 'ny', 'lb-m');
    for (let i = 1; i <= 4; i++) { txt(g, OX + i * D, OY + 15, String(i), 'lb-m'); txt(g, OX - 13, OY - i * D, String(i), 'lb-m'); }
    for (let i = 1; i <= 4; i++) for (let j = 1; j <= 4; j++) circ(g, 'f-ice', OX + i * D, OY - j * D, 5);
    const ring = circ(g, 's-gold', OX + D, OY - D, 12, { fill: 'none', 'stroke-width': 2.6 });
    const BX = 400, BY = 52, BS = 176, NC = 22, cs = BS / NC;
    const pos = mk('g', { class: 'f-ice' }, g), neg = mk('g', { class: 'f-heat' }, g);
    const nodes = mk('g', {}, g);
    rectEl(g, 's-ink2', BX, BY, BS, BS, { fill: 'none', 'stroke-width': 2 });
    const title = txt(g, BX + BS / 2, 34, '', 'lb-s');
    txt(g, BX + BS / 2, BY + BS + 16, 'blue humps up, orange humps down, then they swap', 'lb-xs');
    const PAT = [[1, 1], [2, 1], [1, 2], [3, 2], [2, 3]];
    const R1 = ['Dot (1, 1) is the pattern with 1 hump along x and 1 hump along y.', 'Dot (2, 1) is the pattern with 2 humps along x and 1 hump along y.', 'Dot (1, 2) has 1 hump along x and 2 humps along y.', 'Dot (3, 2) has 3 humps along x and 2 humps along y.', 'Dot (2, 3) has 2 humps along x and 3 humps along y.'];
    const R2 = ['Its frequency is 150 × √(1² + 1²) = 212 MHz in a 1 m box.', 'Its frequency is 150 × √(2² + 1²) = 335 MHz in a 1 m box.', 'It sits as far from the corner as (2, 1), so it has the same frequency, 335 MHz.', 'Its frequency is 150 × √(3² + 2²) = 150 × √13 = 541 MHz.', 'Same distance from the corner as (3, 2), so again 541 MHz. Every dot is one pattern.'];
    let t = 0, shown = -1;
    const build = k => {
      clear(pos); clear(neg); clear(nodes);
      const [nx, ny] = PAT[k];
      for (let c = 0; c < NC; c++) for (let r = 0; r < NC; r++) {
        const v = Math.sin(nx * Math.PI * (c + 0.5) / NC) * Math.sin(ny * Math.PI * (r + 0.5) / NC);
        rectEl(v > 0 ? pos : neg, '', BX + c * cs, BY + r * cs, cs + 0.3, cs + 0.3, { opacity: (0.12 + 0.8 * Math.pow(Math.abs(v), 0.75)).toFixed(3) });
      }
      for (let a = 1; a < nx; a++) lineEl(nodes, 's-ink2', 1, { x1: BX + BS * a / nx, y1: BY, x2: BX + BS * a / nx, y2: BY + BS, 'stroke-dasharray': '4 3' });
      for (let b = 1; b < ny; b++) lineEl(nodes, 's-ink2', 1, { x1: BX, y1: BY + BS * b / ny, x2: BX + BS, y2: BY + BS * b / ny, 'stroke-dasharray': '4 3' });
      setText(title, 'pattern (' + nx + ', ' + ny + ')');
      ring.setAttribute('cx', OX + nx * D); ring.setAttribute('cy', OY - ny * D);
    };
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        if (S.k !== shown) { shown = S.k; build(S.k); }
        const c = Math.cos(TAU * 0.7 * t);
        setAttr(pos, 'class', c >= 0 ? 'f-ice' : 'f-heat'); setAttr(neg, 'class', c >= 0 ? 'f-heat' : 'f-ice');
        op(pos, 0.25 + 0.75 * Math.abs(c)); op(neg, 0.25 + 0.75 * Math.abs(c));
        setText(r1, R1[S.k]); setText(r2, R2[S.k]); S.label();
      }
    };
  });

  /* fig-L6-s4: each dot owns a square */
  addAnim('fig-L6-s4', () => {
    const g = $('L6s4-g'), r1 = $('L6s4-r1'), r2 = $('L6s4-r2');
    const S = stager('L6s4', 5, [3.4, 4.4, 4.6, 4.6, 5]);
    const OX = 80, OY = 238, SIDE = 200;
    const disk = mk('path', { class: 'f-heat-soft', opacity: 0.6 }, g);
    const sq = mk('g', {}, g), dots = mk('g', {}, g);
    const arc = pathEl(g, 's-heat', 2);
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX + SIDE + 16, y2: OY });
    lineEl(g, 's-ink3', 1.2, { x1: OX, y1: OY, x2: OX, y2: OY - SIDE - 12 });
    const PX = 390;
    txt(g, PX, 62, 'squares, one per dot', 'lb-xs', 'start'); const vS = txt(g, PX, 88, '', 'lb-xl', 'start');
    txt(g, PX, 128, 'area of the quarter circle, πR² ÷ 4', 'lb-xs', 'start'); const vA = txt(g, PX, 154, '', 'lb-xl', 'start');
    txt(g, PX, 194, 'squares ÷ area', 'lb-xs', 'start'); const vR = txt(g, PX, 220, '', 'lb-xl', 'start');
    const RS = [5, 5, 5, 10, 20];
    const R1 = ['Here are the dots inside a quarter circle of radius 5.', 'Each dot gets its own 1 × 1 square.', '15 squares fill most of the quarter circle, whose area is 19.6.', 'Radius 10 gives 69 squares against an area of 78.5.', 'Radius 20 gives 294 squares against an area of 314.'];
    const R2 = ['Next, each dot gets its own 1 × 1 square, the one just below and to the left of it.', 'The squares never overlap, and they leave no gaps between them.', 'The gap is the ragged strip along the curved edge. Squares ÷ area = 0.76.', 'The ragged edge is a smaller share now. Squares ÷ area = 0.88.', 'Squares ÷ area = 0.94. In 3D each dot owns a little cube, so counting dots is measuring volume.'];
    let shownR = -1, sqs = [];
    const build = R => {
      clear(sq); clear(dots); sqs = [];
      const u = SIDE / R, rp = SIDE;
      for (let i = 1; i <= R + 1; i++) for (let j = 1; j <= R + 1; j++) {
        const inside = i * i + j * j <= R * R;
        if (inside) sqs.push({ el: rectEl(sq, 'f-ice-soft s-ice', OX + (i - 1) * u, OY - j * u, u, u, { 'stroke-width': 0.8 }), d: i + j });
        circ(dots, inside ? 'f-ice' : 'f-dot', OX + i * u, OY - j * u, clamp(u * 0.13, 1.6, 4.5), inside ? {} : { opacity: 0.5 });
      }
      sqs.sort((a, b) => a.d - b.d);
      disk.setAttribute('d', `M${OX} ${OY} L${OX + rp} ${OY} A${rp} ${rp} 0 0 0 ${OX} ${OY - rp} Z`);
      arc.setAttribute('d', `M${OX + rp} ${OY} A${rp} ${rp} 0 0 0 ${OX} ${OY - rp}`);
      const n = L6count2(R), a = Math.PI * R * R / 4;
      setText(vS, fmt(n)); setText(vA, L6f1(a)); setText(vR, (n / a).toFixed(2));
    };
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, R = RS[k];
        if (R !== shownR) { shownR = R; build(R); }
        sqs.forEach((s, i) => op(s.el, k === 0 ? 0 : k === 1 ? sm(S.t * 4 - i * 0.22) : 1));
        op(disk, k >= 2 ? 0.6 : 0);
        [vS, vA, vR].forEach(v => op(v, k >= 2 ? 1 : 0.25));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-s5: one eighth of a ball */
  addAnim('fig-L6-s5', () => {
    const g = $('L6s5-g'), r1 = $('L6s5-r1'), r2 = $('L6s5-r2');
    const S = stager('L6s5', 4, [4.2, 4.2, 4.6, 5]);
    const OX = 250, OY = 142, s = 18, R = 5, P = L6iso(OX, OY, s);
    const ball = circ(g, 'f-panel s-ink3', OX, OY, 1.2247 * R * s, { 'stroke-width': 1.4 });
    const cuts = mk('g', {}, g);
    const ring = f => { const pts = []; for (let i = 0; i <= 72; i++) { const t = TAU * i / 72; pts.push(f(t)); } return pathOf(pts.map(q => P(q[0], q[1], q[2]))); };
    [t => [R * Math.cos(t), R * Math.sin(t), 0], t => [0, R * Math.cos(t), R * Math.sin(t)], t => [R * Math.cos(t), 0, R * Math.sin(t)]].forEach(f => pathEl(cuts, 's-ink3', 1.2, { d: ring(f), 'stroke-dasharray': '5 4' }));
    const axg = mk('g', {}, g);
    [[[R * 1.3, 0, 0], 'nx', [-10, 10]], [[0, R * 1.3, 0], 'ny', [10, 10]], [[0, 0, R * 1.3], 'nz', [12, 0]]].forEach(([e, nm, d]) => { const a = P(0, 0, 0), b = P(e[0], e[1], e[2]); lineEl(axg, 's-ink2', 1.3, { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }); txt(axg, b[0] + d[0], b[1] + d[1], nm, 'lb-m', d[0] < 0 ? 'end' : 'start'); });
    const oct = mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 2, d: L6octPath(P, R) }, g);
    const dg = mk('g', {}, g), dl = [];
    for (let i = 1; i <= R; i++) for (let j = 1; j <= R; j++) for (let k = 1; k <= R; k++) if (i * i + j * j + k * k <= R * R) dl.push([i, j, k]);
    dl.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]));
    const dEls = dl.map(q => { const p = P(q[0], q[1], q[2]); return circ(dg, 'f-ice', p[0], p[1], 3.2); });
    const lab1 = txt(g, 560, 118, '', 'lb-s'), lab2 = txt(g, 560, 142, '', 'lb-xs');
    const L1 = ['8 equal pieces', 'nx, ny, nz', 'one dot per pattern', 'πR³ ÷ 6'], L2 = ['three flat cuts', 'all positive', '', 'one eighth of the ball'];
    const R1 = ['Three flat cuts split a ball into 8 equal pieces.', 'Our dots live only in the piece where nx, ny and nz are all positive.', 'Each dot inside the piece is one wave pattern.', 'Its volume is one eighth of the ball, (1/8) × (4/3)πR³ = πR³ ÷ 6.'];
    const R2 = ['The cuts are the three flat walls of the grid, where one of the numbers is 0.', 'That piece is the one facing you in the picture.', 'Here R = 5, so these are the patterns with R up to 5.', 'For a big ball, the number of dots inside is very close to this volume.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(ball, k === 0 ? 1 : 0.35); op(cuts, k === 0 ? 1 : 0.3);
        op(oct, k === 0 ? 0 : k === 1 ? S.e(1) : 1);
        dEls.forEach((d, i) => op(d, k < 2 ? 0 : k === 2 ? sm(S.t * 3 - i * 0.07) : 1));
        setText(lab1, L1[k]); setText(lab2, L2[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-s6: light can wiggle two ways */
  addAnim('fig-L6-s6', () => {
    const g = $('L6s6-g'), r1 = $('L6s6-r1'), r2 = $('L6s6-r2');
    const btns = [0, 1, 2].map(i => $('L6s6-b' + i));
    const X0 = 100, X1 = 560, YA = 122, A = 46, NA = 21, LAM = 168;
    const UP = [0, -1], SIDE = [-0.62, 0.42];
    lineEl(g, 's-ink3', 1.5, { x1: X0 - 24, y1: YA, x2: X1 + 40, y2: YA });
    mk('path', { class: 'f-ink3', d: `M${X1 + 40} ${YA - 6} L${X1 + 52} ${YA} L${X1 + 40} ${YA + 6} Z` }, g);
    txt(g, X1 + 52, YA + 18, 'travel', 'lb-xs', 'end');
    const KX = 46, KY = 52;
    arrowEl(g, 'ice', 1.6, 6).set(KX, KY + 12, KX, KY - 14); txt(g, KX + 6, KY - 18, 'up', 'lb-xs tc-ice', 'start');
    arrowEl(g, 'gold', 1.6, 6).set(KX, KY + 12, KX + SIDE[0] * 26, KY + 12 + SIDE[1] * 26); txt(g, KX - 12, KY + 34, 'side', 'lb-xs tc-gold', 'start');
    const env = pathEl(g, 's-violet', 1.4, { opacity: 0.5 });
    const pu = [], ps = [], pa = [];
    for (let i = 0; i < NA; i++) { pu.push(arrowEl(g, 'ice', 1.4, 6)); ps.push(arrowEl(g, 'gold', 1.4, 6)); pa.push(arrowEl(g, 'violet', 2.2, 7)); }
    txt(g, 340, 218, 'the push never points along the travel', 'lb-xs');
    let mode = 0, t = 0, ang = 0, demo = !reduceMotion, dm = 0;
    const setMode = k => { mode = k; pressed(btns, k); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const R1 = ['Up-and-down wiggle.', 'Side-to-side wiggle.', 'A slanted wiggle is a mix of the two.'];
    const R2 = ['The push points up and down, at right angles to the travel.', 'The push points across, toward you and away, still at right angles to the travel.', 'It splits into an up-and-down part (blue) and a side-to-side part (gold), so it isn’t a third kind. There are exactly two.'];
    return {
      step(dt) { t += dt; if (demo) { dm += dt; if (dm > 4.5) { dm = 0; setMode((mode + 1) % 3); } } const target = mode === 0 ? 0 : mode === 1 ? Math.PI / 2 : Math.PI / 4; ang += (target - ang) * Math.min(1, dt * 4); },
      draw() {
        const ca = Math.cos(ang), sa = Math.sin(ang), dir = [UP[0] * ca + SIDE[0] * sa, UP[1] * ca + SIDE[1] * sa];
        const pts = [], mix = mode === 2 ? 1 : 0;
        for (let i = 0; i < NA; i++) {
          const x = X0 + (X1 - X0) * i / (NA - 1), amp = A * Math.sin(TAU * x / LAM - TAU * 0.55 * t);
          const ex = x + dir[0] * amp, ey = YA + dir[1] * amp;
          pts.push([ex, ey]);
          const big = Math.abs(amp) > 7;
          show(pa[i].g, big); if (big) pa[i].set(x, YA, ex, ey);
          const su = mix && Math.abs(amp * ca) > 7, ss = mix && Math.abs(amp * sa) > 7;
          show(pu[i].g, su); if (su) pu[i].set(x, YA, x + UP[0] * amp * ca, YA + UP[1] * amp * ca);
          show(ps[i].g, ss); if (ss) ps[i].set(x, YA, x + SIDE[0] * amp * sa, YA + SIDE[1] * amp * sa);
        }
        env.setAttribute('d', pathOf(pts));
        setText(r1, R1[mode]); setText(r2, R2[mode]);
      }
    };
  });

  /* fig-L6-s8: a growing cube, (f + Δf)³ */
  addAnim('fig-L6-s8', () => {
    const g = $('L6s8-g'), sl = $('L6s8-d'), out = $('L6s8-do'), r1 = $('L6s8-r1'), r2 = $('L6s8-r2');
    const F = 78, OX = 222, OY = 150, P = L6iso(OX, OY, 1);
    const cg = mk('g', {}, g);
    const G = 22;
    const box = (x0, x1, y0, y1, z0, z1, cls, ops, o) => {
      const q = o || [0, 0, 0], Q = (a, b, c) => P(a + q[0], b + q[1], c + q[2]);
      [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]].forEach((f, i) =>
        mk('path', { class: cls[i] + ' s-ink3', 'stroke-width': 0.8, 'stroke-linejoin': 'round', d: L6poly(Q, f), opacity: ops[i] }, cg));
    };
    const PX = 430, rows = [['f-line', 'the old cube, f³'], ['f-gold', '3 slabs, 3f²Δf'], ['f-ice', '3 rods, 3f(Δf)²'], ['f-heat', '1 corner, (Δf)³']];
    const vals = rows.map((r, i) => { rectEl(g, r[0] + ' s-ink3', PX, 46 + 34 * i - 6, 12, 12, { rx: 2, 'stroke-width': 0.8 }); txt(g, PX + 20, 46 + 34 * i, r[1], 'lb', 'start'); return txt(g, 660, 46 + 34 * i, '', 'lb-m', 'end'); });
    setText(vals[0], '1');
    lineEl(g, 's-line', 1, { x1: PX, y1: 172, x2: 660, y2: 172 });
    txt(g, PX, 190, 'exact growth, (f + Δf)³ − f³', 'lb', 'start'); const vEx = txt(g, 660, 190, '', 'lb-m', 'end');
    txt(g, PX, 226, 'slabs’ share of the growth', 'lb', 'start'); const vSh = txt(g, 660, 226, '', 'lb-xl', 'end');
    txt(g, PX, 262, 'numbers for a cube with f = 1, pulled apart', 'lb-xs', 'start');
    let t = 0, demo = !reduceMotion, last = -1;
    sl.addEventListener('input', () => { demo = false; });
    const rebuild = d => {
      clear(cg);
      const D = d * F;
      box(0, F, 0, F, 0, F, ['f-surface', 'f-panel', 'f-line'], [1, 1, 1]);
      box(F, F + D, 0, F, 0, F, ['f-gold-soft', 'f-gold', 'f-gold'], [1, 0.9, 0.65], [G, 0, 0]);
      box(0, F, F, F + D, 0, F, ['f-gold-soft', 'f-gold', 'f-gold'], [1, 0.9, 0.65], [0, G, 0]);
      box(0, F, 0, F, F, F + D, ['f-gold-soft', 'f-gold', 'f-gold'], [1, 0.9, 0.65], [0, 0, G]);
      box(F, F + D, F, F + D, 0, F, ['f-ice', 'f-ice', 'f-ice'], [1, 0.85, 0.65], [G, G, 0]);
      box(F, F + D, 0, F, F, F + D, ['f-ice', 'f-ice', 'f-ice'], [1, 0.85, 0.65], [G, 0, G]);
      box(0, F, F, F + D, F, F + D, ['f-ice', 'f-ice', 'f-ice'], [1, 0.85, 0.65], [0, G, G]);
      box(F, F + D, F, F + D, F, F + D, ['f-heat', 'f-heat', 'f-heat'], [1, 0.85, 0.7], [G, G, G]);
      const ex = Math.pow(1 + d, 3) - 1, sl3 = 3 * d, rods = 3 * d * d, cor = d * d * d;
      setText(vals[1], num(sl3, 3)); setText(vals[2], num(rods, 3)); setText(vals[3], num(cor, 3)); setText(vEx, num(ex, 4));
      const pct = Math.round(100 * sl3 / ex);
      setText(vSh, pct + '%');
      setText(r1, 'With Δf = ' + d.toFixed(2) + ' f, the slabs make up ' + pct + '% of the growth.');
      setText(r2, 'The thinner the growth, the more the slabs win, so (f + Δf)³ − f³ ≈ 3f²Δf.');
    };
    return {
      step(dt) { t += dt; if (demo) sl.value = (0.16 + 0.14 * Math.sin(0.55 * t)).toFixed(2); },
      draw() {
        const d = Number(sl.value);
        setText(out, d.toFixed(2) + ' × f');
        if (d !== last) { last = d; rebuild(d); }
      }
    };
  });

  /* fig-L6-e1: a 1 m box, waves below 1 GHz */
  addAnim('fig-L6-e1', () => {
    const g = $('L6e1-g'), r1 = $('L6e1-r1'), r2 = $('L6e1-r2');
    const S = stager('L6e1', 6, [4, 4.6, 4.6, 4.8, 5.4, 5.8], 'L6-ex1-w');
    const R = 2 * 1 * 1e9 / 3e8, OX = 230, OY = 160, s = 17, P = L6iso(OX, OY, s);
    const fill = mk('path', { class: 'f-ice-soft', d: L6octPath(P, R) }, g);
    const axg = mk('g', {}, g);
    [[[8, 0, 0], 'nx', [-10, 10]], [[0, 8, 0], 'ny', [10, 10]], [[0, 0, 8], 'nz', [12, 2]]].forEach(([e, nm, d]) => { const a = P(0, 0, 0), b = P(e[0], e[1], e[2]); lineEl(axg, 's-ink3', 1.2, { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }); txt(axg, b[0] + d[0], b[1] + d[1], nm, 'lb-m', d[0] < 0 ? 'end' : 'start'); });
    const face = [], inner = [];
    for (let i = 0; i <= 7; i++) for (let j = 0; j <= 7; j++) for (let k = 0; k <= 7; k++) {
      const z = (i === 0) + (j === 0) + (k === 0);
      if (i * i + j * j + k * k > R * R || z > 1) continue;
      (z === 1 ? face : inner).push([i, j, k]);
    }
    const byDepth = (a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]);
    face.sort(byDepth); inner.sort(byDepth);
    const fg = mk('g', {}, g), ig = mk('g', {}, g);
    const fEls = face.map(q => { const p = P(q[0], q[1], q[2]); return circ(fg, 'f-gold', p[0], p[1], 2.8); });
    const outline = pathEl(g, 's-ice', 1.8, { d: L6octPath(P, R) });
    const iEls = inner.map(q => { const p = P(q[0], q[1], q[2]); return circ(ig, 'f-ice', p[0], p[1], 3); });
    const o = P(0, 0, 0), top = P(0, 0, R);
    const rad = lineEl(g, 's-heat', 2, { x1: o[0], y1: o[1], x2: top[0], y2: top[1] });
    const radL = txt(g, top[0] + 20, top[1] - 4, 'R = 6.67', 'lb-xs tc-heat', 'start');
    const ROWS = [['radius R', '6.67'], ['eighth-ball volume', '155'], ['× 2 wiggles, formula', '310'], ['dots, all three ≥ 1', '108 × 2 = 216'], ['dots with one zero', '84'], ['careful count', '216 + 84 = 300']];
    const tally = ROWS.map((r, i) => { const gr = mk('g', {}, g); txt(gr, 420, 62 + 30 * i, r[0], 'lb', 'start'); txt(gr, 660, 62 + 30 * i, r[1], i === 5 || i === 2 ? 'lb-m tc-ink' : 'lb-m', 'end'); return gr; });
    const leg = mk('g', {}, g);
    circ(leg, 'f-ice', 426, 250, 4); txt(leg, 436, 250, 'all three numbers ≥ 1', 'lb-xs', 'start');
    circ(leg, 'f-gold', 566, 250, 4); txt(leg, 576, 250, 'on a flat face', 'lb-xs', 'start');
    const ROWK = [1, 2, 3, 4, 5, 5];
    const R1 = ['A cube 1 m on each side, and light waves below 1 GHz.', 'R = 2Lf ÷ c = 2 × 1 × 1.0 × 10⁹ ÷ (3.00 × 10⁸) = 6.67.', 'Dots in the eighth-ball ≈ πR³ ÷ 6 = 3.14 × 296 ÷ 6 = 155.', 'Two wiggles per dot give 310 waves, the same as formula (8).', '108 dots have all three numbers 1 or more, giving 216 waves.', 'Adding the 84 patterns with one zero gives a careful count of 300.'];
    const R2 = ['We find the radius of the eighth-ball, then count two ways.', 'So the waves below 1 GHz are the dots within 6.67 of the corner.', 'Each dot owns a little cube, so the volume estimates the number of dots.', 'N = 8.378 × 10²⁷ ÷ (2.70 × 10²⁵) = 310.', 'These are the blue dots, counted one by one and doubled for the two wiggles.', 'The gold dots sit on the three flat faces, 28 on each, with one wiggle each. 300 against 310, only 3% apart.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(outline, k === 0 ? 0.35 : 1); op(fill, k >= 2 ? (k === 2 ? S.e(1) : 1) * 0.9 : 0);
        op(rad, k >= 1 ? 1 : 0); op(radL, k >= 1 ? 1 : 0);
        iEls.forEach((d, i) => op(d, k < 4 ? 0 : k === 4 ? sm(S.t * 2.2 - i * 0.02) : 1));
        fEls.forEach((d, i) => op(d, k < 5 ? 0 : sm(S.t * 2.2 - i * 0.025)));
        tally.forEach((r, i) => op(r, k >= ROWK[i] ? (k === ROWK[i] ? S.e(0.7) : 1) : 0));
        op(leg, k >= 4 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-e2: a sugar-cube box, on a ladder of powers of ten */
  addAnim('fig-L6-e2', () => {
    const g = $('L6e2-g'), r1 = $('L6e2-r1'), r2 = $('L6e2-r2');
    const S = stager('L6e2', 5, [4, 4.6, 5, 5.4, 5.6], 'L6-ex2-w');
    const AX = 100, Y = e => 244 - (e + 8) * 7.5;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(-8), x2: AX, y2: Y(20) });
    [-8, -4, 0, 4, 8, 12, 16, 20].forEach(e => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(e), x2: AX, y2: Y(e) }); txt(g, AX - 9, Y(e), '10' + supS(e), 'lb-m', 'end'); });
    const mark = (cls) => { const gr = mk('g', {}, g); const ln = lineEl(gr, cls, 3, { 'stroke-linecap': 'round' }); const tx = txt(gr, 0, 0, '', 'lb-xs', 'start'); return { gr, set(e, s) { const y = Y(e); line(ln, AX - 6, y, AX + 28, y); tx.setAttribute('x', AX + 36); tx.setAttribute('y', y.toFixed(1)); setText(tx, s); } }; };
    const m1 = mark('s-ice'), m2 = mark('s-gold'), m3 = mark('s-heat');
    m1.set(-6, 'V = 1 × 10⁻⁶ m³'); m2.set(Math.log10(4.6296e18), 'f³ ÷ c³ = 4.63 × 10¹⁸');
    // right-hand pictures
    const RX = 500;
    const p0 = mk('g', {}, g), p1 = mk('g', {}, g), p2 = mk('g', {}, g), p3 = mk('g', {}, g), p4 = mk('g', {}, g);
    const cube = (gr, cx, cy, a, cls) => { const P = L6iso(cx, cy, 1); [[[0, 0, a], [a, 0, a], [a, a, a], [0, a, a]], [[a, 0, 0], [a, a, 0], [a, a, a], [a, 0, a]], [[0, a, 0], [a, a, 0], [a, a, a], [0, a, a]]].forEach((f, i) => mk('path', { class: cls[i] + ' s-ink3', 'stroke-width': 1, d: L6poly(P, f) }, gr)); };
    cube(p0, RX, 120, 46, ['f-surface', 'f-panel', 'f-line']); txt(p0, RX, 186, '1 cm', 'lb-s'); txt(p0, RX, 206, 'a sugar-cube box', 'lb-xs');
    cube(p1, RX, 132, 104, ['f-surface', 'f-panel', 'f-line']);
    circ(p1, 'f-heat', RX, 236 - 2, 2.6);
    txt(p1, RX, 254, '1 m³ holds 1,000,000 cm³', 'lb-xs');
    txt(p1, RX - 112, 234, '1 cm box', 'lb-xs tc-heat', 'end');
    lineEl(p1, 's-heat', 1, { x1: RX - 106, y1: 234, x2: RX - 6, y2: 234, 'stroke-dasharray': '3 3' });
    txt(p1, RX + 0.866 * 104 + 8, 132, '1 m', 'lb-xs', 'start');
    [['(5 × 10¹⁴)³ = 1.25 × 10⁴⁴', 92], ['(3.00 × 10⁸)³ = 2.70 × 10²⁵', 126], ['1.25 × 10⁴⁴ ÷ (2.70 × 10²⁵)', 168], ['= 4.63 × 10¹⁸', 196]].forEach(([s, y]) => txt(p2, RX, y, s, 'lb-mth'));
    [['8.378 × 10⁻⁶ × 4.63 × 10¹⁸', 110], ['= 38.8 × 10¹²', 142], ['= 3.88 × 10¹³', 174]].forEach(([s, y]) => txt(p3, RX, y, s, 'lb-mth'));
    const P4 = L6iso(RX, 142, 15.5);
    mk('path', { class: 'f-ice-soft s-ice', 'stroke-width': 1.6, d: L6octPath(P4, 6) }, p4);
    const rnd = mul(11);
    for (let n = 0; n < 420; n++) { let a = rnd(), b = rnd(), c = rnd(); if (a * a + b * b + c * c > 1) continue; const q = P4(6 * a, 6 * b, 6 * c); circ(p4, 'f-ice', q[0], q[1], 0.9); }
    txt(p4, RX + 76, 52, 'R = 33,333', 'lb-s tc-heat', 'start');
    txt(p4, RX, 252, 'too many dots to draw', 'lb-xs');
    const pics = [p0, p1, p2, p3, p4];
    const R1 = ['A box 1 cm on each side, and light below 500 THz.', 'V = (0.01 m)³ = 1 × 10⁻⁶ m³.', 'f³ ÷ c³ = 1.25 × 10⁴⁴ ÷ (2.70 × 10²⁵) = 4.63 × 10¹⁸ per m³.', 'N = 8.378 × 10⁻⁶ × 4.63 × 10¹⁸ = 3.88 × 10¹³.', 'Check with dots, R = 33,333 and 2 × πR³ ÷ 6 = 3.88 × 10¹³ ✔'];
    const R2 = ['The numbers get huge, so watch the ladder of powers of ten on the left.', 'A million sugar-cube boxes would fill one cubic meter.', 'Dividing subtracts the powers, 44 − 25 = 19, and 1.25 ÷ 2.70 = 0.463, so 0.463 × 10¹⁹ = 4.63 × 10¹⁸.', 'Multiplying adds the powers, −6 + 18 = 12, and 8.378 × 4.63 = 38.8 moves one more power up.', 'Far too many dots to draw, which is why we measure the volume instead of counting.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(m1.gr, k >= 1 ? 1 : 0); op(m2.gr, k >= 2 ? 1 : 0); op(m3.gr, k >= 3 ? 1 : 0);
        if (k === 3) { const f = S.e(2.4), e = lerp(Math.log10(4.6296e12), Math.log10(3.8785e13), f); m3.set(e, f < 0.5 ? 'V × f³ ÷ c³ = 4.63 × 10¹²' : 'N = 3.88 × 10¹³'); }
        else if (k > 3) m3.set(Math.log10(3.8785e13), 'N = 3.88 × 10¹³');
        pics.forEach((p, i) => op(p, i === k ? S.e(0.6) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-e3: the slice from 500 to 501 THz */
  addAnim('fig-L6-e3', () => {
    const g = $('L6e3-g'), r1 = $('L6e3-r1'), r2 = $('L6e3-r2');
    const S = stager('L6e3', 5, [4, 4.6, 4.8, 5.2, 5.6], 'L6-ex3-w');
    const C3 = 2.7e25, gf = f => 8 * Math.PI * f * f / C3;
    const X = f => 70 + f / 750e12 * 300, Y = v => 230 - v / 6e5 * 180;
    axes(g, { x0: 70, x1: 378, y0: 230, y1: 44, X, Y, xt: [[0, '0'], [250e12, '250'], [500e12, '500'], [750e12, '750']], yt: [[0, '0'], [2e5, '2'], [4e5, '4'], [6e5, '6']] });
    txt(g, 220, 262, 'frequency, THz', 'lb-xs'); txt(g, 70, 30, 'g(f), × 10⁵ per m³ per Hz', 'lb-xs', 'start');
    const cp = []; for (let i = 0; i <= 150; i++) { const f = 750e12 * i / 150; cp.push([X(f), Y(gf(f))]); }
    pathEl(g, 's-ice', 2.6, { d: pathOf(cp) });
    const zx0 = X(495e12), zx1 = X(506e12);
    rectEl(g, 's-ink2', zx0 - 3, Y(2.6e5), zx1 - zx0 + 6, Y(0) - Y(2.6e5), { fill: 'none', 'stroke-dasharray': '3 3', 'stroke-width': 1 });
    // inset
    const IX0 = 452, IX1 = 650, FX = f => IX0 + (f - 495e12) / 11e12 * (IX1 - IX0), IY = v => 230 - v / 3e5 * 168;
    lineEl(g, 's-ink3', 1, { x1: zx1 + 3, y1: Y(2.6e5), x2: IX0, y2: IY(3e5), 'stroke-dasharray': '3 3' });
    lineEl(g, 's-ink3', 1, { x1: zx1 + 3, y1: Y(0), x2: IX0, y2: IY(0), 'stroke-dasharray': '3 3' });
    rectEl(g, 's-line', IX0, IY(3e5), IX1 - IX0, IY(0) - IY(3e5), { fill: 'none', 'stroke-width': 1 });
    [[495e12, '495'], [500e12, '500'], [505e12, '505']].forEach(([f, l]) => txt(g, FX(f), IY(0) + 13, l, 'lb-m'));
    [[0, '0'], [1e5, '1'], [2e5, '2']].forEach(([v, l]) => txt(g, IX0 - 8, IY(v), l, 'lb-m', 'end'));
    txt(g, (IX0 + IX1) / 2, 262, 'zoom, 495 to 506 THz', 'lb-xs');
    const ip = []; for (let i = 0; i <= 40; i++) { const f = 495e12 + 11e12 * i / 40; ip.push([FX(f), IY(gf(f))]); }
    pathEl(g, 's-ice', 2.4, { d: pathOf(ip) });
    const gm = gf(500.5e12);
    const bar = rectEl(g, 'f-gold s-gold', FX(500e12), IY(gm), FX(501e12) - FX(500e12), IY(0) - IY(gm), { 'stroke-width': 1 });
    const barL = txt(g, 551, 72, '', 'lb-xs tc-ink');
    const ptr = circ(g, 'f-heat', X(500e12), 230, 4);
    const vline = lineEl(g, 's-heat', 1.2, { x1: X(500e12), y1: Y(0), x2: X(500e12), y2: Y(gf(5e14)), 'stroke-dasharray': '3 3' });
    const hline = lineEl(g, 's-heat', 1.2, { x1: 70, y1: Y(gf(5e14)), x2: X(500e12), y2: Y(gf(5e14)), 'stroke-dasharray': '3 3' });
    const gL = txt(g, X(500e12) - 10, Y(gf(5e14)) - 13, 'g = 2.33 × 10⁵', 'lb-xs tc-heat', 'end');
    const fL = txt(g, X(500e12) + 10, 212, 'f = 500 THz', 'lb-xs tc-heat', 'start');
    const R1 = ['A box of 1 m³, and the slice from 500 to 501 THz.', 'f² = (5.00 × 10¹⁴)² = 2.50 × 10²⁹.', 'g = 25.13 × 2.50 × 10²⁹ ÷ (2.70 × 10²⁵) = 2.33 × 10⁵.', 'ΔN = 2.33 × 10⁵ × 1 × 1.0 × 10¹² = 2.33 × 10¹⁷.', 'The cube rule gives 2.33 × 10¹⁷ as well ✔'];
    const R2 = ['The slice is 1 THz wide, which is 1.0 × 10¹² Hz.', 'Square the front number and double the power, 5² = 25 and 2 × 14 = 28, so 25 × 10²⁸.', 'That’s the height of the curve at 500 THz, in waves per m³ per Hz.', 'Over such a thin slice the curve is almost flat, so the count is height × width.', 'N(500 THz) = 3.879 × 10¹⁹ and N(501 THz) = 3.902 × 10¹⁹, and their difference is the slice.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(ptr, k >= 1 ? 1 : 0); op(fL, k >= 1 ? 1 : 0); op(vline, k >= 1 ? 1 : 0);
        op(hline, k >= 2 ? 1 : 0); op(gL, k >= 2 ? 1 : 0);
        op(bar, k >= 3 ? (k === 3 ? S.e(1) : 1) : 0);
        setText(barL, k === 3 ? 'area ≈ 2.33 × 10¹⁷' : k === 4 ? 'cube rule agrees ✔' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L6-m": {"steps": [[0, 0], [59, 61], [119, 121], [179, 181], [240, 242], [300, 302], [360, 362]]},
    "fig-L6-s1": {"steps": [[75, 75], [76, 151], [152, 227], [228, 303], [304, 379]]},
    "fig-L6-s4": {"steps": [[67, 67], [68, 89], [156, 157], [248, 249], [340, 342]]},
    "fig-L6-s5": {"steps": [[83, 83], [84, 105], [168, 193], [260, 261]]},
    "fig-L6-s6": {"steps": [[0, 0], [0, 90], [90, 180], [180, 270]], "careful": 1},
    "fig-L6-s8": {"steps": [[2, 2], [7, 50], [87, 118]], "acts": [{"turn": "L6s8-d", "at": 0, "to": 2, "goal": 0.3}, {"turn": "L6s8-d", "at": 3, "to": 54, "goal": 0.1}, {"turn": "L6s8-d", "at": 81, "to": 124, "goal": 0.02}]},
    "fig-L6-e1": {"steps": [[79, 79], [80, 95], [172, 193], [265, 279], [361, 390], [469, 498]]},
    "fig-L6-e2": {"steps": [[79, 79], [80, 93], [172, 185], [272, 319], [381, 394]]},
    "fig-L6-e3": {"steps": [[79, 79], [80, 81], [172, 173], [268, 289], [372, 374]]}
  });
})();
