// The drawings of lesson 10, "Flipping the qubit with microwave pulses". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, areaPath, arrowEl, axes, bracket, circ, clamp, gaussR, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // hide or show a whole group with display, so children that set their own visibility stay hidden too
  const L10dsp = (el, on) => setAttr(el, 'display', on ? 'inline' : 'none');
  const L10deg = Math.PI / 180;
  const L10f = (v, d) => { const s = v.toFixed(d); return s.indexOf('.') >= 0 ? s.replace(/0+$/, '').replace(/\.$/, '') : s; };
  // a ball seen at a slant, with 0 at the top and 1 at the bottom; set(th) tips the arrow by th radians toward the viewer
  const L10ball = (g, cx, cy, R) => {
    const r = [-0.3420, 0.9397, 0], u = [-0.2432, -0.0885, 0.9659], v = [0.9077, 0.3304, 0.2588];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const pr = p => [cx + R * dot(p, r), cy - R * dot(p, u)];
    circ(g, 'f-surface s-ink3', cx, cy, R, { 'stroke-width': 1.2 });
    let fr = '', bk = '';
    for (let k = 0; k <= 120; k++) { const t = k / 120 * TAU, p = [Math.cos(t), Math.sin(t), 0], q = pr(p), s = q[0].toFixed(1) + ' ' + q[1].toFixed(1); if (dot(p, v) >= 0) fr += (fr ? ' L' : 'M') + s; else bk += (bk ? ' L' : 'M') + s; }
    pathEl(g, 's-ink3', 1, { d: bk, 'stroke-dasharray': '3 4', opacity: 0.6 });
    pathEl(g, 's-ink3', 1, { d: fr });
    let pl = ''; for (let k = 0; k <= 120; k++) { const t = k / 120 * TAU, q = pr([0, Math.sin(t), Math.cos(t)]); pl += (k ? ' L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
    pathEl(g, 's-violet', 1, { d: pl, 'stroke-dasharray': '2 4', opacity: 0.45 });
    const top = pr([0, 0, 1]), bot = pr([0, 0, -1]);
    lineEl(g, 's-ink3', 0.8, { x1: top[0], y1: top[1], x2: bot[0], y2: bot[1], 'stroke-dasharray': '3 4' });
    txt(g, top[0], top[1] - 14, '0', 'lb-s'); txt(g, bot[0], bot[1] + 14, '1', 'lb-s');
    const trail = pathEl(g, 's-violet', 2.4, { opacity: 0.35 });
    circ(g, 'f-ink2', cx, cy, 2.5);
    const arrow = lineEl(g, 's-violet', 3, { 'stroke-linecap': 'round' });
    const tip = circ(g, 'f-violet', top[0], top[1], 5.5);
    return {
      pr,
      set(th, th0) {
        const q = pr([0, Math.sin(th), Math.cos(th)]);
        line(arrow, cx, cy, q[0], q[1]); pos(tip, q[0], q[1]);
        const a = th0 == null ? 0 : th0, n = Math.max(2, Math.ceil(Math.abs(th - a) / 0.05));
        const pts = []; for (let i = 0; i <= n; i++) { const t = lerp(a, th, i / n); pts.push(pr([0, Math.sin(t), Math.cos(t)])); }
        trail.setAttribute('d', Math.abs(th - a) > 0.01 ? pathOf(pts) : 'M0 0');
      }
    };
  };
  // the ball seen from the side, a circle; set(th) puts the arrow th radians from the top, turning clockwise
  const L10side = (g, cx, cy, R) => {
    circ(g, 'f-surface s-ink3', cx, cy, R, { 'stroke-width': 1.2 });
    lineEl(g, 's-ink3', 0.8, { x1: cx, y1: cy - R, x2: cx, y2: cy + R, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-line', 0.8, { x1: cx - R, y1: cy, x2: cx + R, y2: cy, 'stroke-dasharray': '3 4' });
    txt(g, cx, cy - R - 14, '0', 'lb-s'); txt(g, cx, cy + R + 14, '1', 'lb-s');
    const trail = pathEl(g, 's-violet', 2.4, { opacity: 0.35 });
    circ(g, 'f-ink2', cx, cy, 2.5);
    const arrow = lineEl(g, 's-violet', 3, { 'stroke-linecap': 'round' });
    const tip = circ(g, 'f-violet', cx, cy - R, 5.5);
    const at = th => [cx + R * Math.sin(th), cy - R * Math.cos(th)];
    return {
      at,
      set(th) {
        const q = at(th); line(arrow, cx, cy, q[0], q[1]); pos(tip, q[0], q[1]);
        trail.setAttribute('d', th > 0.01 ? `M${cx} ${cy - R} A${R} ${R} 0 ${th > Math.PI ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}` : 'M0 0');
      }
    };
  };
  // a pulse drawn as wiggles under a smooth envelope from x0 to x1 (shown up to xEnd), centered on y with height A
  const L10pulse = (x0, x1, y, A, wig, xEnd, flat) => {
    const pts = [], W = x1 - x0, end = xEnd == null ? x1 : xEnd;
    if (W <= 0.5 || A <= 0.01) return `M${x0} ${y} L${Math.max(x0, end).toFixed(1)} ${y}`;
    for (let x = x0; x <= end + 0.01; x += 0.8) {
      const u = (x - x0) / W, env = flat ? Math.min(1, u / 0.08, (1 - u) / 0.08) : Math.pow(Math.sin(Math.PI * clamp(u, 0, 1)), 2);
      pts.push([x, y - A * Math.max(0, env) * Math.sin(TAU * wig * u)]);
    }
    return pathOf(pts);
  };

  /* fig-L10-m: strength and length of a pulse, the arrow and P1 */
  addAnim('fig-L10-m', () => {
    const g = $('L10m-g'), ss = $('L10m-s'), st = $('L10m-t'), so = $('L10m-so'), to = $('L10m-to'), r1 = $('L10m-r1'), r2 = $('L10m-r2');
    const B = L10ball(g, 150, 156, 104);
    txt(g, 262, 160, 'even mix', 'lb-xs', 'start');
    const PX0 = 348, PX1 = 652, X = tns => PX0 + (PX1 - PX0) * tns / 100, Y = p => 250 - 128 * p;
    txt(g, PX0, 18, 'the pulse on the control line', 'lb-xs', 'start');
    lineEl(g, 's-line', 1, { x1: PX0, y1: 54, x2: PX1, y2: 54 });
    const pw = pathEl(g, 's-violet', 1.4), pwAll = pathEl(g, 's-ink3', 1, { opacity: 0.35 });
    axes(g, { x0: PX0, x1: PX1, y0: Y(0), y1: Y(1) - 6, X, Y, xt: [0, 20, 40, 60, 80, 100].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'pulse length in ns', yl: 'P₁, the chance of reading 1', yly: 104 });
    lineEl(g, 's-line', 1, { x1: PX0, y1: Y(1), x2: PX1, y2: Y(1), 'stroke-dasharray': '2 4' });
    lineEl(g, 's-line', 1, { x1: PX0, y1: Y(0.5), x2: PX1, y2: Y(0.5), 'stroke-dasharray': '2 4' });
    const curve = pathEl(g, 's-violet', 2.2);
    const vline = lineEl(g, 's-gold', 1.4, { 'stroke-dasharray': '3 3' });
    const runDot = circ(g, 'f-violet', 0, 0, 4.5), mark = circ(g, 'f-gold s-ink', 0, 0, 6.5, { 'stroke-width': 1.2 });
    const DEMO = [[12.5, 40], [12.5, 20], [12.5, 80], [25, 20], [10, 30]];
    let demo = !reduceMotion, di = 0, dd = 0, run = 0, ran = false;
    const restart = () => { run = 0; };
    [ss, st].forEach(el => el.addEventListener('input', () => { demo = false; restart(); }));
    const P1 = th => Math.pow(Math.sin(th / 2), 2);
    return {
      step(dt) {
        ran = true;
        run += dt;
        if (demo) { dd += dt; if (dd > 4.6) { dd = 0; di = (di + 1) % DEMO.length; ss.value = String(DEMO[di][0]); st.value = String(DEMO[di][1]); restart(); } }
      },
      draw() {
        const fR = Number(ss.value), tl = Number(st.value);
        const TR = 2.2, frac = ran ? clamp(run / TR, 0, 1) : 1; ran = false;
        const tNow = tl * (reduceMotion ? 1 : frac);
        setText(so, L10f(fR, 1) + ' MHz'); setText(to, tl + ' ns');
        const thOf = tns => TAU * fR * 1e6 * tns * 1e-9;
        B.set(thOf(tNow), 0);
        const amp = 26 * fR / 25;
        pwAll.setAttribute('d', L10pulse(PX0, X(tl), 54, amp, tl / 2.5, null, true));
        pw.setAttribute('d', L10pulse(PX0, X(tl), 54, amp, tl / 2.5, X(tNow), true));
        const pts = []; for (let i = 0; i <= 200; i++) { const tt = i / 2; pts.push([X(tt), Y(P1(thOf(tt)))]); }
        curve.setAttribute('d', pathOf(pts));
        line(vline, X(tl), Y(0), X(tl), Y(1));
        pos(runDot, X(tNow), Y(P1(thOf(tNow)))); op(runDot, frac < 1 ? 1 : 0);
        pos(mark, X(tl), Y(P1(thOf(tl))));
        const deg = 0.36 * fR * tl, half = deg / 2, p = P1(deg * L10deg);
        const near = a => Math.abs(deg - a) < 0.05;
        const name = fR === 0 || tl === 0 ? ', no turn at all' : near(90) ? ', a quarter turn' : near(180) ? ', half a turn' : near(270) ? ', three quarters of a turn' : near(360) ? ', a full turn' : near(540) ? ', one and a half turns' : near(720) ? ', two full turns' : '';
        setText(r1, 'Strength ' + L10f(fR, 1) + ' MHz for ' + tl + ' ns turns the arrow ' + L10f(deg, 1) + '°' + name + '.');
        const tail = near(180) || near(540) ? ' This is a π pulse, so the qubit reads 1 every time.' : near(90) || near(270) ? ' This is an even mix, like a π/2 pulse.' : (near(360) || near(720)) && deg > 0 ? ' The arrow is back at the top, so it reads 0.' : '';
        setText(r2, 'P₁ = sin²(' + L10f(half, 2) + '°) = ' + p.toFixed(2) + '.' + tail);
      }
    };
  });

  /* fig-L10-s1: a swing pushed in step and out of step */
  addAnim('fig-L10-s1', () => {
    const g = $('L10s1-g'), r1 = $('L10s1-r1'), r2 = $('L10s1-r2'), btns = [$('L10s1-b0'), $('L10s1-b1')];
    const PX = 160, PY = 30, L = 150;
    lineEl(g, 's-ink2', 4, { x1: 90, y1: PY, x2: 230, y2: PY, 'stroke-linecap': 'round' });
    const ropeA = lineEl(g, 's-ink3', 2), ropeB = lineEl(g, 's-ink3', 2);
    const seat = rectEl(g, 'f-gold s-gold', 0, 0, 34, 8, { rx: 3 });
    const kid = circ(g, 'f-ice-soft s-ice', 0, 0, 11, { 'stroke-width': 2 });
    const push = arrowEl(g, 'heat', 3, 11);
    const pushT = txt(g, 160, 236, '', 'lb-xs tc-heat');
    const GX0 = 330, GX1 = 650, GY = 128, GA = 78, TMAX = 13;
    axes(g, { x0: GX0, x1: GX1, y0: GY + GA + 8, y1: GY - GA - 8, X: tt => GX0 + (GX1 - GX0) * tt / TMAX, Y: v => GY - v, xt: [0, 4, 8, 12].map(v => [v, v + ' s']), yt: [], xl: '', yl: 'how far the swing goes', yly: 30 });
    lineEl(g, 's-line', 1, { x1: GX0, y1: GY, x2: GX1, y2: GY, 'stroke-dasharray': '3 4' });
    const trace = pathEl(g, 's-ice', 1.8);
    let mode = 0, t = 0, ph = 0, w = 0, pts = [], demo = !reduceMotion, dm = 0;
    const W0 = TAU * 0.5, GAM = 0.05, F0 = 0.42;
    const reset = () => { t = 0; ph = 0; w = 0; pts = []; };
    const setMode = k => { mode = k; pressed(btns, k); reset(); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const force = tt => F0 * Math.cos((mode === 0 ? W0 : 1.7 * W0) * tt);
    // a still picture for reduced motion: run the clock forward once
    const sim = dt => { const n = Math.ceil(dt / 0.004), h = dt / n; for (let i = 0; i < n; i++) { const a = -W0 * W0 * ph - GAM * w + force(t); w += a * h; ph += w * h; t += h; } };
    if (reduceMotion) { sim(9); }
    return {
      step(dt) {
        if (demo) { dm += dt; if (dm > TMAX) { dm = 0; setMode(1 - mode); } }
        sim(dt);
        if (t > TMAX) reset();
        const x = GX0 + (GX1 - GX0) * t / TMAX; if (!pts.length || x - pts[pts.length - 1][0] > 1) pts.push([x, GY - clamp(ph / 0.9, -1, 1) * GA]);
      },
      draw() {
        const sx = PX + L * Math.sin(ph), sy = PY + L * Math.cos(ph);
        line(ropeA, PX - 14, PY, sx - 14, sy); line(ropeB, PX + 14, PY, sx + 14, sy);
        seat.setAttribute('x', (sx - 17).toFixed(1)); seat.setAttribute('y', (sy - 4).toFixed(1));
        pos(kid, sx, sy - 18);
        const F = force(t), on = Math.abs(F) > 0.25 * F0;
        show(push.g, on); if (on) { const d = Math.sign(F); push.set(sx - d * 64, sy, sx - d * 24, sy); }
        setText(pushT, on ? 'push' : '');
        pushT.setAttribute('x', (sx - Math.sign(F) * 44).toFixed(1)); pushT.setAttribute('y', (sy + 18).toFixed(1));
        trace.setAttribute('d', pts.length > 1 ? pathOf(pts) : 'M0 0');
        if (mode === 0) { setText(r1, 'Pushes in step with the swing.'); setText(r2, 'Every push adds to the last, so the swing goes higher and higher. A pulse at exactly f₀₁ does this to the qubit.'); }
        else { setText(r1, 'Pushes out of step with the swing.'); setText(r2, 'Some pushes help and some fight the swing, so it never gets far. A pulse far from f₀₁ hardly moves the qubit.'); }
      }
    };
  });

  /* fig-L10-s9: the chord found two ways, at theta = 70 degrees */
  addAnim('fig-L10-s9', () => {
    const g = $('L10s9-g'), r1 = $('L10s9-r1'), r2 = $('L10s9-r2');
    const S = stager('L10s9', 6, [4.4, 4.8, 4.8, 5, 5.4, 6]);
    const CX = 170, CY = 162, R = 112, TH = 70 * L10deg;
    const T = [CX, CY - R], A = [CX + R * Math.sin(TH), CY - R * Math.cos(TH)], M = [(T[0] + A[0]) / 2, (T[1] + A[1]) / 2];
    circ(g, 'f-surface s-ink3', CX, CY, R, { 'stroke-width': 1.2 });
    const half = mk('g', {}, g);
    mk('path', { class: 'f-violet-soft', d: `M${CX} ${CY} L${T[0]} ${T[1]} L${M[0].toFixed(1)} ${M[1].toFixed(1)} Z` }, half);
    mk('path', { class: 'f-gold-soft', d: `M${CX} ${CY} L${M[0].toFixed(1)} ${M[1].toFixed(1)} L${A[0].toFixed(1)} ${A[1].toFixed(1)} Z` }, half);
    lineEl(half, 's-ink2', 1.6, { x1: CX, y1: CY, x2: M[0], y2: M[1] });
    pathEl(half, 's-ink2', 1.2, { d: `M${CX} ${CY - 62} A62 62 0 0 1 ${(CX + 62 * Math.sin(TH / 2)).toFixed(1)} ${(CY - 62 * Math.cos(TH / 2)).toFixed(1)}` });
    txt(half, CX + 76 * Math.sin(TH / 4), CY - 76 * Math.cos(TH / 4), 'θ/2', 'lb-xs');
    txt(half, M[0] + 10, M[1] - 10, 'M', 'lb-s', 'start');
    { // a square corner at M, where OM meets the chord
      const dT = Math.hypot(T[0] - M[0], T[1] - M[1]), dO = Math.hypot(CX - M[0], CY - M[1]), q = 9;
      const uT = [(T[0] - M[0]) / dT, (T[1] - M[1]) / dT], uO = [(CX - M[0]) / dO, (CY - M[1]) / dO];
      mk('path', { class: 's-ink', fill: 'none', 'stroke-width': 1.2, d: `M${(M[0] + q * uT[0]).toFixed(1)} ${(M[1] + q * uT[1]).toFixed(1)} L${(M[0] + q * uT[0] + q * uO[0]).toFixed(1)} ${(M[1] + q * uT[1] + q * uO[1]).toFixed(1)} L${(M[0] + q * uO[0]).toFixed(1)} ${(M[1] + q * uO[1]).toFixed(1)}` }, half);
    }
    lineEl(g, 's-ink3', 1.4, { x1: CX, y1: CY, x2: T[0], y2: T[1] });
    lineEl(g, 's-violet', 3, { x1: CX, y1: CY, x2: A[0], y2: A[1], 'stroke-linecap': 'round' });
    pathEl(g, 's-ink2', 1.2, { d: `M${CX} ${CY - 46} A46 46 0 0 1 ${(CX + 46 * Math.sin(TH)).toFixed(1)} ${(CY - 46 * Math.cos(TH)).toFixed(1)}` });
    txt(g, CX + 66 * Math.sin(52 * L10deg), CY - 66 * Math.cos(52 * L10deg), 'θ', 'lb-mth');
    const chord = lineEl(g, 's-ink2', 2, { x1: T[0], y1: T[1], x2: A[0], y2: A[1], 'stroke-dasharray': '5 4' });
    const legs = mk('g', {}, g);
    lineEl(legs, 's-ice', 3, { x1: T[0], y1: T[1], x2: A[0], y2: T[1] });
    lineEl(legs, 's-heat', 3, { x1: A[0], y1: T[1], x2: A[0], y2: A[1] });
    mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1, d: `M${A[0] - 9} ${T[1]} V${T[1] + 9} H${A[0]}` }, legs);
    txt(legs, (T[0] + A[0]) / 2, T[1] - 12, 'sin θ', 'lb-xs tc-ice');
    txt(legs, A[0] + 10, (T[1] + A[1]) / 2, '1 − cos θ', 'lb-xs tc-heat', 'start');
    circ(g, 'f-ink', CX, CY, 3); txt(g, CX - 10, CY + 4, 'O', 'lb-s', 'end');
    circ(g, 'f-ink', T[0], T[1], 3.5); txt(g, T[0] - 10, T[1] - 6, 'T', 'lb-s', 'end');
    circ(g, 'f-violet', A[0], A[1], 5); txt(g, A[0] + 12, A[1] + 14, 'A', 'lb-s', 'start');
    txt(g, CX - 8, CY - 56, 'radius 1', 'lb-xs', 'end');
    const TX = 372, L = [0, 1, 2, 3, 4, 5].map(i => txt(g, TX, 44 + i * 34, '', 'lb-m tc-ink', 'start'));
    const LINES = [
      ['θ = 70°', 'sin 70° = 0.940', 'cos 70° = 0.342'],
      ['sideways = sin θ = 0.940', 'down = 1 − cos θ = 0.658'],
      ['chord² = sin²θ + (1 − cos θ)²', '= 0.883 + 0.433', '= 1.316'],
      ['chord² = 2 − 2 cos θ', '= 2 − 2 × 0.342', '= 1.316, the same ✔'],
      ['TM = sin(θ/2) = sin 35°', '= 0.5736', 'chord = 2 × 0.5736 = 1.1472'],
      ['4 sin²35° = 4 × 0.3290 = 1.316', '2 sin²35° = 0.658', 'and 1 − cos 70° = 0.658 ✔']
    ];
    const R1 = ['The ball seen from the side, with the arrow tipped θ = 70°.', 'Walk from T to A in two straight moves.', 'Pythagoras gives the chord, rule (9).', 'Multiply out and use sin²θ + cos²θ = 1, rule (10).', 'Cut the slice down the middle, rule (11).', 'Both ways give the same chord, so 1 − cos θ = 2 sin²(θ/2), rule (12).'];
    const R2 = ['T is the top and A is the arrow’s tip, with O at the center. The chord is the straight line from T to A.', 'Sideways by sin θ = 0.940 (blue), then down by 1 − cos θ = 0.658 (orange). They meet at a right angle.', 'The chord is the long side of the right triangle, so chord² = 0.883 + 0.433 = 1.316.', '2 − 2 × 0.342 = 1.316, the same number, as it must be.', 'Each half is a right triangle with angle 35° at O and long side 1, so the half chord TM = sin 35° = 0.5736.', 'Square the chord, 4 × 0.3290 = 1.316, and set it equal to 2 − 2 cos θ. Halve both sides to get 0.658 = 0.658 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        show(legs, k === 1 || k === 2); op(legs, k === 1 ? e : 1);
        L10dsp(half, k >= 4); op(half, k === 4 ? e : 1);
        setAttr(chord, 'class', k === 2 || k === 3 || k === 5 ? 's-gold' : 's-ink2'); setAttr(chord, 'stroke-width', k >= 2 ? 3.4 : 2);
        setAttr(chord, 'stroke-dasharray', k >= 2 ? 'none' : '5 4');
        L.forEach((t, i) => { setText(t, LINES[k][i] || ''); op(t, sm(S.e(3) * 3 - i * 0.6)); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  // frequency axis shared by fig-L10-s18 and fig-L10-e3: 4.6 to 5.6 GHz
  const L10fax = (g, x0, x1, y) => {
    const X = f => x0 + (x1 - x0) * (f - 4.6) / 1.0;
    lineEl(g, 's-ink3', 1.2, { x1: x0, y1: y, x2: x1, y2: y });
    [4.6, 4.8, 5.0, 5.2, 5.4, 5.6].forEach(f => { lineEl(g, 's-ink3', 1, { x1: X(f), y1: y, x2: X(f), y2: y + 4 }); txt(g, X(f), y + 14, f.toFixed(1), 'lb-m'); });
    txt(g, (x0 + x1) / 2, y + 32, 'frequency in GHz', 'lb-xs');
    return X;
  };
  const L10bump = (X, y, h, f0, spreadGHz) => { const pts = []; const sg = spreadGHz / 2; for (let f = 4.6; f <= 5.6001; f += 0.002) { const v = Math.exp(-0.5 * Math.pow((f - f0) / sg, 2)); pts.push([X(f), y - h * v]); } return pts; };

  /* fig-L10-s18: tones drifting apart, and the spread of short and long pulses */
  addAnim('fig-L10-s18', () => {
    const g = $('L10s18-g'), r1 = $('L10s18-r1'), r2 = $('L10s18-r2');
    const S = stager('L10s18', 4, [5.4, 5.4, 5, 5]);
    // part 1: two tones over 4 ns
    const tn = mk('g', {}, g);
    const TX0 = 110, TX1 = 630, tX = ns => TX0 + (TX1 - TX0) * ns / 4;
    const wave = (f, y) => { const pts = []; for (let i = 0; i <= 900; i++) { const ns = 4 * i / 900; pts.push([tX(ns), y - 22 * Math.sin(TAU * f * ns)]); } return pathOf(pts); };
    pathEl(tn, 's-ice', 1.8, { d: wave(5.23, 70) }); pathEl(tn, 's-heat', 1.8, { d: wave(4.98, 140) });
    txt(tn, TX0 - 10, 70, '5.23 GHz', 'lb-m tc-ice', 'end'); txt(tn, TX0 - 10, 140, '4.98 GHz', 'lb-m tc-heat', 'end');
    [[0, 'in step'], [2, 'opposite'], [4, 'in step again']].forEach(([ns, s]) => { lineEl(tn, 's-gold', 1.6, { x1: tX(ns), y1: 36, x2: tX(ns), y2: 176, 'stroke-dasharray': '4 3' }); txt(tn, tX(ns), 196, ns + ' ns', 'lb-m'); txt(tn, tX(ns), 26, s, 'lb-xs tc-gold'); });
    const tnClip = rectEl(tn, 'f-surface', TX0 - 2, 40, TX1 - TX0 + 6, 130, { opacity: 0 });
    txt(tn, 370, 236, 'one tone gains one whole wiggle in 4 ns', 'lb-xs');
    // part 2: a pulse in time and its spread in frequency
    const sp = mk('g', {}, g);
    const pX = ns => 110 + 520 * ns / 40;
    lineEl(sp, 's-line', 1, { x1: pX(0), y1: 48, x2: pX(40), y2: 48 });
    txt(sp, pX(0) - 10, 48, 'pulse', 'lb-xs', 'end');
    const pPath = pathEl(sp, 's-violet', 1.4), pLab = txt(sp, 110, 14, '', 'lb-xs', 'start');
    const X = L10fax(sp, 110, 630, 226);
    const F01 = 5.23, F12 = 4.98;
    lineEl(sp, 's-ink2', 2, { x1: X(F01), y1: 226, x2: X(F01), y2: 92 }); txt(sp, X(F01), 82, '0 to 1', 'lb-xs');
    lineEl(sp, 's-heat', 2, { x1: X(F12), y1: 226, x2: X(F12), y2: 92, 'stroke-dasharray': '5 3' }); txt(sp, X(F12), 82, '1 to 2', 'lb-xs tc-heat');
    const bump = pathEl(sp, 's-green', 2.4), bumpF = mk('path', { class: 'f-green-soft', opacity: 0.7 }, sp);
    const br = bracket(sp, 's-ink2', 'lb-xs tc-ink'), hit = circ(sp, 'f-heat', X(F12), 0, 6);
    const nb = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4 }, sp), nbT = txt(sp, 0, 150, '', 'lb-xs tc-ink', 'start');
    const TAUS = [0, 4, 20, 40];
    const R1 = ['Two tones, 5.23 GHz and 4.98 GHz, start in step.', 'A 4 ns pulse spreads about 250 MHz.', 'A 20 ns pulse spreads about 50 MHz.', 'A 40 ns pulse spreads about 25 MHz.'];
    const R2 = ['They differ by 250 MHz, so in 1 ÷ (250 × 10⁶) = 4 ns the faster one gains one whole wiggle.', '1 ÷ (4 × 10⁻⁹) = 250 MHz, as big as |α|. Its spread reaches the 1 to 2 jump at 4.98 GHz, so some of the qubit leaks up to level 2.', 'That is 5 times smaller than |α|, so the pulse pushes only the 0 to 1 jump.', 'Even cleaner, but the qubit has more time to forget during a longer pulse (Lesson 13). Real pulses sit near 20 to 40 ns.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        L10dsp(tn, k === 0); L10dsp(sp, k >= 1);
        if (k === 0) { const f = S.e(4); tnClip.setAttribute('x', (TX0 - 2 + (TX1 - TX0 + 6) * f).toFixed(1)); setAttr(tnClip, 'opacity', 1); tnClip.setAttribute('width', ((TX1 - TX0 + 6) * (1 - f)).toFixed(1)); }
        if (k >= 1) {
          const tau = TAUS[k], spread = 1 / tau, leak = k === 1;
          pPath.setAttribute('d', L10pulse(pX(0), pX(tau), 48, 22, tau / 1.4, null, false));
          setText(pLab, 'a ' + tau + ' ns pulse');
          const pts = L10bump(X, 226, 100, F01, spread * 1);
          bump.setAttribute('d', pathOf(pts)); bumpF.setAttribute('d', areaPath(pts, 226));
          setAttr(bump, 'class', leak ? 's-heat' : 's-green'); setAttr(bumpF, 'class', leak ? 'f-heat-soft' : 'f-green-soft');
          const lab = 'about 1/τ = ' + Math.round(spread * 1000) + ' MHz', wide = spread > 0.2;
          show(br.g, wide); if (wide) br.set(X(F01), X(F01 + spread), 110, lab);
          show(nb, !wide); show(nbT, !wide);
          if (!wide) { const xa = X(F01), xb = X(F01 + spread); nb.setAttribute('d', `M${xa.toFixed(1)} 186 V180 H${xb.toFixed(1)} V186`); nbT.setAttribute('x', (xb + 10).toFixed(1)); nbT.setAttribute('y', 180); setText(nbT, lab); }
          const hv = Math.exp(-0.5 * Math.pow((F12 - F01) / (spread / 2), 2));
          show(hit, leak); pos(hit, X(F12), 226 - 100 * hv);
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L10-s20: the Rabi sweep, first peak at amplitude 0.40 */
  addAnim('fig-L10-s20', () => {
    const g = $('L10s20-g'), r1 = $('L10s20-r1'), r2 = $('L10s20-r2');
    const AP = 0.4, NP = 41, DT = 0.16, SHOTS = 200, RND = mul(11);
    const X = a => 300 + 350 * a, Y = p => 226 - 180 * p, P1 = a => Math.pow(Math.sin(Math.PI * a / (2 * AP)), 2);
    txt(g, 130, 22, 'pulse being tested', 'lb-xs');
    lineEl(g, 's-line', 1, { x1: 40, y1: 64, x2: 220, y2: 64 });
    const pulse = pathEl(g, 's-violet', 1.5), aTxt = txt(g, 130, 112, '', 'lb-m tc-ink');
    const side = L10side(g, 130, 186, 46);
    axes(g, { x0: 300, x1: 650, y0: Y(0), y1: Y(1) - 6, X, Y, xt: [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => [v, v.toFixed(1)]), yt: [[0, '0%'], [0.5, '50%'], [1, '100%']], xl: 'pulse amplitude', yl: 'share of shots that read 1', yly: 26, ylx: 300 });
    const fit = pathEl(g, 's-violet', 1.6, { 'stroke-dasharray': '5 4' });
    const fp = []; for (let i = 0; i <= 200; i++) fp.push([X(i / 200), Y(P1(i / 200))]); fit.setAttribute('d', pathOf(fp));
    const mk1 = mk('g', {}, g);
    lineEl(mk1, 's-gold', 1.5, { x1: X(0.4), y1: Y(0), x2: X(0.4), y2: Y(1), 'stroke-dasharray': '3 3' });
    lineEl(mk1, 's-gold', 1.5, { x1: X(0.2), y1: Y(0), x2: X(0.2), y2: Y(0.5), 'stroke-dasharray': '3 3' });
    txt(mk1, X(0.4) + 12, Y(1) - 11, 'π pulse 0.40', 'lb-xs tc-gold', 'start');
    txt(mk1, X(0.2) + 8, Y(0.5) + 16, 'π/2 pulse 0.20', 'lb-xs tc-gold', 'start');
    const gp = mk('g', {}, g);
    const meas = []; for (let i = 0; i < NP; i++) { const a = i / (NP - 1), p = P1(a); meas.push(clamp(p + gaussR(RND) * Math.sqrt(p * (1 - p) / SHOTS), 0, 1)); }
    const dots = meas.map((m, i) => circ(gp, 'f-violet', X(i / (NP - 1)), Y(m), 3.6));
    const SW = NP * DT, CYC = SW + 4.2;
    let T = reduceMotion ? SW + 2 : 0;
    return {
      step(dt) { T += dt; if (T >= CYC) T -= CYC; },
      draw() {
        const sweeping = T < SW, nDone = sweeping ? Math.floor(T / DT) + 1 : NP;
        const a = sweeping ? (nDone - 1) / (NP - 1) : AP;
        dots.forEach((d, i) => show(d, i < nDone));
        pulse.setAttribute('d', L10pulse(40, 220, 64, 34 * a, 10, null, false));
        setText(aTxt, 'amplitude ' + a.toFixed(2));
        side.set(Math.PI * a / AP);
        const fo = sweeping ? 0 : clamp((T - SW) / 0.6, 0, 1);
        op(fit, 0.9 * fo); op(mk1, fo); show(mk1, fo > 0.01);
        if (sweeping) { setText(r1, 'Testing amplitude ' + a.toFixed(2) + ' with 200 shots.'); setText(r2, nDone + ' of 41 amplitudes tried so far. Each dot is the share of 200 shots that read 1.'); }
        else { setText(r1, 'The first peak is at amplitude 0.40, so that is the π pulse.'); setText(r2, 'Half of it, 0.20, gives the π/2 pulse, where half the shots read 1. Past 0.40 the arrow swings past the bottom, and the dots fall again.'); }
      }
    };
  });

  /* fig-L10-s21: the Ramsey test */
  addAnim('fig-L10-s21', () => {
    const g = $('L10s21-g'), r1 = $('L10s21-r1'), r2 = $('L10s21-r2'), btns = [$('L10s21-b0'), $('L10s21-b1'), $('L10s21-b2')];
    const DEL = [0, 0.5, 1];
    // sequence strip
    txt(g, 40, 22, 'π/2', 'lb-m tc-violet', 'start'); rectEl(g, 'f-violet', 40, 32, 18, 12, { rx: 2 });
    const waitBar = rectEl(g, 'f-gold-soft s-gold', 62, 32, 0, 12, { rx: 2, 'stroke-width': 1 });
    const p2 = rectEl(g, 'f-violet', 62, 32, 18, 12, { rx: 2 }), p2t = txt(g, 0, 22, 'π/2', 'lb-m tc-violet', 'start');
    const wT = txt(g, 70, 60, '', 'lb-xs', 'start');
    // the middle of the ball, seen from above
    const CX = 130, CY = 164, RR = 70;
    circ(g, 'f-surface s-ink3', CX, CY, RR, { 'stroke-width': 1.2 });
    txt(g, CX, CY + RR + 18, 'the middle of the ball, from above', 'lb-xs');
    const drift = pathEl(g, 's-gold', 2.4, { opacity: 0.7 });
    const arrow = lineEl(g, 's-violet', 3, { 'stroke-linecap': 'round' }), tip = circ(g, 'f-violet', 0, 0, 5);
    circ(g, 'f-ink2', CX, CY, 2.5);
    // plot of P1 against the wait
    const X = us => 300 + 350 * us / 3, Y = p => 226 - 170 * p;
    axes(g, { x0: 300, x1: 650, y0: Y(0), y1: Y(1) - 6, X, Y, xt: [0, 1, 2, 3].map(v => [v, v + ' µs']), yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'wait between the two pulses', yl: 'P₁, the chance of reading 1', yly: 40, ylx: 300 });
    const curve = pathEl(g, 's-ice', 2.4), dot = circ(g, 'f-gold s-ink', 0, 0, 6, { 'stroke-width': 1.2 });
    let k = 2, T = 0, demo = !reduceMotion, dm = 0, ran = false;
    const DUR = 6, HOLD = 1.6;
    const setK = i => { k = i; pressed(btns, i); T = 0; };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setK(i); }));
    return {
      step(dt) { ran = true; T += dt; if (T > DUR + HOLD) { T = 0; if (demo) { dm++; setK([2, 1, 0][dm % 3]); } } },
      draw() {
        const d = DEL[k], frac = reduceMotion || !ran ? 1 : clamp(T / DUR, 0, 1), tw = 3 * frac;
        ran = false;
        const P = us => (1 + Math.cos(TAU * d * us)) / 2;
        const pts = []; for (let i = 0; i <= 300 * frac; i++) { const us = 3 * i / 300; pts.push([X(us), Y(P(us))]); }
        curve.setAttribute('d', pts.length > 1 ? pathOf(pts) : 'M0 0');
        pos(dot, X(tw), Y(P(tw)));
        const ang = TAU * d * tw, ax = CX + RR * Math.cos(ang), ay = CY + RR * Math.sin(ang);
        line(arrow, CX, CY, ax, ay); pos(tip, ax, ay);
        const nTurn = d * tw;
        drift.setAttribute('d', ang > 0.02 ? (() => { const q = []; for (let i = 0; i <= 120; i++) { const a = ang * i / 120; q.push([CX + (RR - 8) * Math.cos(a), CY + (RR - 8) * Math.sin(a)]); } return pathOf(q); })() : 'M0 0');
        const wW = 200 * frac; waitBar.setAttribute('width', wW.toFixed(1)); p2.setAttribute('x', (64 + wW).toFixed(1)); p2t.setAttribute('x', (64 + wW).toFixed(1));
        setText(wT, 'wait ' + tw.toFixed(2) + ' µs · drift ' + nTurn.toFixed(2) + ' turns');
        if (k === 0) { setText(r1, 'On frequency · the arrow does not drift during the wait.'); setText(r2, 'So the second π/2 pulse always finishes the flip, and P₁ = 1 for every wait.'); }
        else if (k === 1) { setText(r1, 'Off by 0.5 MHz · the arrow drifts 1 turn for every 2 µs of waiting.'); setText(r2, 'So P₁ comes back to 1 once every 2 µs of waiting, and it is 0 after 1 µs, when the drift is half a turn.'); }
        else { setText(r1, 'Off by 1 MHz · the arrow drifts 1 turn for every 1 µs of waiting.'); setText(r2, 'So P₁ comes back to 1 once every 1 µs of waiting. Read the wobble, and you know how far off the pulse is.'); }
      }
    };
  });

  /* fig-L10-e1: a 12.5 MHz pi pulse takes 40 ns */
  addAnim('fig-L10-e1', () => {
    const g = $('L10e1-g'), r1 = $('L10e1-r1'), r2 = $('L10e1-r2');
    const S = stager('L10e1', 6, [4, 4.4, 4.4, 4.6, 5.4, 5.4], 'L10-ex1-w');
    const side = L10side(g, 140, 138, 92);
    const path = pathEl(g, 's-gold', 1.6, { d: `M140 46 A92 92 0 0 1 140 230`, 'stroke-dasharray': '5 4' });
    const TX = 470, W = [0, 1, 2, 3].map(i => txt(g, TX, 44 + i * 30, '', 'lb-m tc-ink'));
    const CX0 = 330, CX1 = 640, cy = 200;
    lineEl(g, 's-ink3', 1.2, { x1: CX0, y1: cy, x2: CX1, y2: cy });
    [0, 10, 20, 30, 40].forEach(ns => { const x = CX0 + (CX1 - CX0) * ns / 40; lineEl(g, 's-ink3', 1, { x1: x, y1: cy, x2: x, y2: cy + 5 }); txt(g, x, cy + 16, ns + ' ns', 'lb-m'); });
    const clk = rectEl(g, 'f-violet', CX0, cy - 14, 0, 10, { rx: 2 });
    const clkT = txt(g, CX0, cy - 26, '', 'lb-xs', 'start');
    const pb = rectEl(g, 'f-green', 330, 240, 0, 10, { rx: 2 }); rectEl(g, 'track', 330, 240, 310, 10, { rx: 2 });
    const pbT = txt(g, 322, 245, 'P₁', 'lb-m', 'end');
    g.appendChild(pb);
    const LINES = [['Ω/2π = 12.5 MHz', 'the arrow starts at 0'], ['a flip is half a turn', 'Ωt = π'], ['t = π ÷ Ω', 'Ω = 2π × 12.5 × 10⁶'], ['t = 1 ÷ (2 × 12.5 × 10⁶)', '= 1 ÷ (2.5 × 10⁷)'], ['t = 4.0 × 10⁻⁸ s', '= 40 ns'], ['P₁ = sin²90° = 1 ✔', 'about 209 wiggles']];
    const R1 = ['A qubit at 0, and a pulse of strength 12.5 MHz.', 'A flip is half a turn, so we need Ωt = π.', 't = π ÷ Ω, with Ω = 2π × 12.5 × 10⁶ per second.', 'Cancel π, t = 1 ÷ (2 × 12.5 × 10⁶) = 1 ÷ (2.5 × 10⁷).', 't = 4.0 × 10⁻⁸ s = 40 ns.', 'P₁ = sin²(π ÷ 2) = 1 ✔'];
    const R2 = ['How long must the pulse last to flip it to 1? Follow the working below, one line at a time.', 'The gold path is the half turn from 0 at the top to 1 at the bottom.', 'Ω is in radians per second, and one turn is 2π radians.', 'The π on top cancels the π below.', 'Watch the clock run to 40 ns while the arrow makes its half turn, 12.5 × 10⁶ × 40 × 10⁻⁹ = 0.5 turn.', 'The qubit now reads 1 every time. During those 40 ns a 5.23 GHz pulse wiggles about 209 times.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const f = k < 4 ? 0 : k === 4 ? clamp(S.t / 4, 0, 1) : 1;
        side.set(Math.PI * f);
        show(path, k >= 1); op(path, k === 1 ? S.e(1) : 0.8);
        clk.setAttribute('width', (310 * f).toFixed(1)); setText(clkT, k >= 4 ? 'clock ' + (40 * f).toFixed(1) + ' ns' : '');
        const p = Math.pow(Math.sin(Math.PI * f / 2), 2);
        pb.setAttribute('width', (310 * p).toFixed(1));
        W.forEach((t, i) => { setText(t, (LINES[k] || [])[i] || ''); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L10-e2: stop halfway, 20 ns, P1 = 0.5 */
  addAnim('fig-L10-e2', () => {
    const g = $('L10e2-g'), r1 = $('L10e2-r1'), r2 = $('L10e2-r2');
    const S = stager('L10e2', 6, [4, 4.8, 4.4, 5, 4.6, 5.2], 'L10-ex2-w');
    const side = L10side(g, 130, 138, 88);
    const bis = mk('g', {}, g);
    lineEl(bis, 's-gold', 1.8, { x1: 130, y1: 138, x2: 130 + 88 * Math.sin(Math.PI / 4), y2: 138 - 88 * Math.cos(Math.PI / 4), 'stroke-dasharray': '4 3' });
    pathEl(bis, 's-gold', 1.4, { d: `M130 104 A34 34 0 0 1 ${(130 + 34 * Math.sin(Math.PI / 4)).toFixed(1)} ${(138 - 34 * Math.cos(Math.PI / 4)).toFixed(1)}` });
    txt(bis, 150, 86, '45°', 'lb-xs tc-gold');
    // a right triangle with two equal sides
    const tri = mk('g', {}, g);
    const TA = [290, 210], TB = [400, 210], TC = [400, 100];
    mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 1.6, d: `M${TA} L${TB} L${TC} Z` }, tri);
    mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1, d: `M390 210 V200 H400` }, tri);
    txt(tri, 340, 146, '1', 'lb-s', 'end');
    txt(tri, 345, 226, '0.7071', 'lb-m tc-ink'); txt(tri, 408, 155, '0.7071', 'lb-m tc-ink', 'start');
    pathEl(tri, 's-ink2', 1.2, { d: `M318 210 A28 28 0 0 0 ${(290 + 28 * Math.cos(Math.PI / 4)).toFixed(1)} ${(210 - 28 * Math.sin(Math.PI / 4)).toFixed(1)}` });
    txt(tri, 330, 198, '45°', 'lb-xs', 'start');
    // chance bars
    const bars = mk('g', {}, g);
    txt(bars, 500, 92, 'P₀', 'lb-m', 'end'); txt(bars, 500, 132, 'P₁', 'lb-m', 'end');
    rectEl(bars, 'track', 510, 86, 140, 12, { rx: 3 }); rectEl(bars, 'track', 510, 126, 140, 12, { rx: 3 });
    const b0 = rectEl(bars, 'f-green', 510, 86, 140, 12, { rx: 3 }), b1 = rectEl(bars, 'f-green', 510, 126, 0, 12, { rx: 3 });
    const bT = txt(bars, 580, 162, '', 'lb-m tc-ink');
    const W = [txt(g, 470, 30, '', 'lb-m tc-ink'), txt(g, 470, 236, '', 'lb-m tc-ink')];
    const R1 = ['The 12.5 MHz pulse, stopped after 20 ns.', 'Ωt = 2π × 12.5 × 10⁶ × 20 × 10⁻⁹ = π ÷ 2, a quarter turn.', 'Half of it, Ωt ÷ 2 = 45°.', 'sin 45° = cos 45° = 0.7071.', 'P₁ = sin²45° = 0.7071² = 0.50.', 'Check with (7), (1 − cos 90°) ÷ 2 = 0.5 ✔'];
    const R2 = ['Find the chance of reading 1. Follow the working below, one line at a time.', 'The arrow turns 90° and stops on the middle of the ball.', 'The gold line cuts the 90° turn in half.', 'A right triangle with a 45° angle has two equal short sides, and sin²45° + cos²45° = 1 makes each square ½.', 'The bars show P₀ and P₁, each one half.', 'Both forms of the rule agree. About half the shots read 1.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const f = k === 0 ? 0 : k === 1 ? S.e(2.4) : 1;
        side.set(Math.PI / 2 * f);
        show(bis, k >= 2); op(bis, k === 2 ? S.e(1) : 1);
        show(tri, k === 3); op(tri, S.e(1));
        const p = k >= 4 ? 0.5 * (k === 4 ? S.e(1.4) : 1) : 0;
        b1.setAttribute('width', (140 * p).toFixed(1)); b0.setAttribute('width', (140 * (1 - p)).toFixed(1));
        setText(bT, k >= 4 ? 'P₀ = 0.50 · P₁ = 0.50' : '');
        setText(W[0], ['20 ns at 12.5 MHz', 'Ωt = π/2 = 90°', 'Ωt/2 = 45°', 'sin 45° = 0.7071', 'P₁ = 0.7071² = 0.50', '(1 − cos 90°) ÷ 2 = 0.5'][k]);
        setText(W[1], '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L10-e3: 4 ns leaks, 20 ns is safe */
  addAnim('fig-L10-e3', () => {
    const g = $('L10e3-g'), r1 = $('L10e3-r1'), r2 = $('L10e3-r2');
    const S = stager('L10e3', 6, [4, 4.6, 4.6, 4.8, 4.6, 5.4], 'L10-ex3-w');
    const X = L10fax(g, 60, 520, 214);
    const F01 = 5.23, F12 = 4.98;
    lineEl(g, 's-ink2', 2, { x1: X(F01), y1: 214, x2: X(F01), y2: 60 }); txt(g, X(F01), 48, '0 to 1 · 5.23', 'lb-xs');
    const l12 = lineEl(g, 's-heat', 2, { x1: X(F12), y1: 214, x2: X(F12), y2: 60, 'stroke-dasharray': '5 3' }), t12 = txt(g, X(F12), 48, '1 to 2 · 4.98', 'lb-xs tc-heat');
    const bW = pathEl(g, 's-heat', 2.4), bWF = mk('path', { class: 'f-heat-soft', opacity: 0.6 }, g);
    const bN = pathEl(g, 's-green', 2.4), bNF = mk('path', { class: 'f-green-soft', opacity: 0.7 }, g);
    const w4 = L10bump(X, 214, 130, F01, 0.25), w20 = L10bump(X, 214, 130, F01, 0.05);
    bW.setAttribute('d', pathOf(w4)); bWF.setAttribute('d', areaPath(w4, 214)); bN.setAttribute('d', pathOf(w20)); bNF.setAttribute('d', areaPath(w20, 214));
    const brW = bracket(g, 's-heat', 'lb-xs tc-heat'), brA = bracket(g, 's-ink2', 'lb-xs tc-ink');
    const brN = mk('g', {}, g);
    mk('path', { class: 's-green', fill: 'none', 'stroke-width': 1.4, d: `M${X(F01).toFixed(1)} 166 V160 H${X(F01 + 0.05).toFixed(1)} V166` }, brN);
    txt(brN, X(F01 + 0.05) + 8, 160, '50 MHz', 'lb-xs tc-green', 'start');
    const hit = circ(g, 'f-heat', X(F12), 214 - 130 * Math.exp(-2), 6);
    // the ladder
    const LX = 600, lv = [208, 128, 56];
    lv.forEach((y, i) => { lineEl(g, 's-ink2', 3, { x1: LX - 34, y1: y, x2: LX + 34, y2: y, 'stroke-linecap': 'round' }); txt(g, LX + 44, y, String(i), 'lb-s', 'start'); });
    const a01 = arrowEl(g, 'green', 2.4, 9).set(LX - 10, 204, LX - 10, 132), a12 = arrowEl(g, 'heat', 2.4, 9).set(LX + 10, 124, LX + 10, 60);
    const lT = txt(g, LX, 236, '', 'lb-xs tc-heat');
    const R1 = ['Lesson 8’s qubit, f₀₁ = 5.23 GHz and α = −250 MHz.', 'A 4 ns pulse spreads 1 ÷ (4 × 10⁻⁹) = 250 MHz.', 'The 1 to 2 jump sits at 5.23 − 0.25 = 4.98 GHz.', 'The 4 ns spread reaches 4.98 GHz, so it leaks.', 'A 20 ns pulse spreads 1 ÷ (20 × 10⁻⁹) = 50 MHz.', '250 ÷ 50 = 5, so the 20 ns pulse is safe ✔'];
    const R2 = ['Is a 4 ns pulse safe? Is a 20 ns one? Follow the working below, one line at a time.', 'The orange bump shows the frequencies a 4 ns pulse pushes on, about 250 MHz each way.', 'That is |α| = 250 MHz below the pulse, rule (2).', 'The bump is still high at the 1 to 2 line, so the pulse also lifts some of the qubit from 1 to 2 (orange arrow).', 'The green bump is 5 times narrower.', 'Its spread is 5 times smaller than |α|, so it pushes only the 0 to 1 jump, as rule (19) asks.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(bW, k >= 1 && k <= 3); show(bWF, k >= 1 && k <= 3); op(bW, k === 1 ? e : 1); op(bWF, k === 1 ? 0.6 * e : 0.6);
        show(bN, k >= 4); show(bNF, k >= 4); op(bN, k === 4 ? e : 1);
        show(brW.g, k >= 1 && k <= 3); brW.set(X(F01), X(F01 + 0.25), 92, 'about 250 MHz');
        show(brA.g, k === 2 || k === 3 || k === 5); brA.set(X(F12), X(F01), 34, '|α| = 250 MHz');
        show(brN, k >= 4);
        op(l12, k >= 2 ? 1 : 0.35); op(t12, k >= 2 ? 1 : 0.35);
        show(hit, k === 3);
        show(a12.g, k === 3); setText(lT, k === 3 ? 'leaks to 2' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L10-m": {"steps": [[0, 0], [0, 46], [80, 126], [170, 216], [270, 316]], "acts": [{"turn": "L10m-s", "at": 0, "to": 1, "goal": 12.5}, {"turn": "L10m-t", "at": 0, "to": 1, "goal": 0.0}, {"turn": "L10m-t", "at": 1, "to": 2, "goal": 20.0}, {"turn": "L10m-t", "at": 81, "to": 82, "goal": 40.0}, {"turn": "L10m-t", "at": 171, "to": 172, "goal": 80.0}, {"turn": "L10m-s", "at": 271, "to": 272, "goal": 25.0}, {"turn": "L10m-t", "at": 271, "to": 272, "goal": 20.0}]},
    "fig-L10-s1": {"steps": [[0, 0], [0, 258, 2], [258, 516, 2]], "acts": [{"press": "L10s1-b0", "at": 0}, {"press": "L10s1-b1", "at": 259}]},
    "fig-L10-s9": {"steps": [[87, 87], [88, 148], [184, 245], [280, 341], [381, 441], [489, 550]]},
    "fig-L10-s18": {"steps": [[107, 107], [108, 109], [216, 217], [316, 317]]},
    "fig-L10-s20": {"steps": [[0, 0], [3, 65], [67, 129], [131, 144]]},
    "fig-L10-s21": {"steps": [[2, 2], [2, 121], [124, 245], [252, 373]], "acts": [{"press": "L10s21-b0", "at": 0}, {"press": "L10s21-b1", "at": 125}, {"press": "L10s21-b2", "at": 253}]},
    "fig-L10-e1": {"steps": [[79, 79], [80, 101], [168, 169], [256, 257], [349, 430], [456, 458]]},
    "fig-L10-e2": {"steps": [[79, 79], [80, 128], [176, 197], [264, 285], [365, 393], [457, 478]]},
    "fig-L10-e3": {"steps": [[79, 79], [80, 101], [172, 173], [264, 265], [361, 382], [452, 454]]}
  });
})();
