// The drawings of lesson 18, "Finding h and k from two measurements". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, CL, axes, circ, clamp, clear, headPath, lerp, line, lineEl, mk, mul, op, pathClip, pathEl, pos, pressed, rectEl, sciN, setAttr, setText, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L18X = 4.965;
  const L18fixed = c => 15 * c * c * c / (8 * Math.pow(Math.PI, 5));
  const L18solve = (b, a, c) => { const hk = L18X * b / c, k = a * L18fixed(c) * hk * hk * hk; return { hk, k, h: k * hk }; };
  // k on the peak line and on the glow curve, for a given h (all in SI units)
  const L18lineK = (h, b, c) => h * c / (L18X * b);
  const L18curveK = (h, a, c) => Math.pow(L18fixed(c) * a * h * h * h, 0.25);
  // a map with h across (in units of 1e-34) and k up (in units of 1e-23)
  const L18map = (g, o) => {
    const X = hu => o.x0 + (hu - o.h0) / (o.h1 - o.h0) * (o.x1 - o.x0);
    const Y = ku => o.y0 - (ku - o.k0) / (o.k1 - o.k0) * (o.y0 - o.y1);
    rectEl(g, 'f-panel', o.x0, o.y1, o.x1 - o.x0, o.y0 - o.y1);
    axes(g, { x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, X, Y, xt: o.xt, yt: o.yt, xl: 'h, in units of 10⁻³⁴ J·s', xly: o.y0 + 32, yl: 'k, in units of 10⁻²³ J/K', yly: o.y1 - 16, ylx: o.x0 - 30 });
    const pts = (fk, hA, hB) => { const out = []; for (let i = 0; i <= 120; i++) { const hu = hA + (hB - hA) * i / 120; out.push([X(hu), Y(fk(hu * 1e-34) / 1e-23)]); } return out; };
    return { X, Y, pts, clip: p => pathClip(p, o.y1, o.y0) };
  };

  /* fig-L18-m: two clues cross at one point */
  addAnim('fig-L18-m', () => {
    const g = $('L18m-g'), r1 = $('L18m-r1'), r2 = $('L18m-r2');
    const sb = $('L18m-b'), sa = $('L18m-a'), ob = $('L18m-bo'), oa = $('L18m-ao'), btns = [$('L18m-b0'), $('L18m-b1')];
    const M = { x0: 80, x1: 430, y0: 236, y1: 40, h0: 5.0, h1: 8.2, k0: 1.10, k1: 1.65 };
    M.xt = [5, 6, 7, 8].map(v => [v, String(v)]);
    M.yt = [1.1, 1.2, 1.3, 1.4, 1.5, 1.6].map(v => [v, v.toFixed(1)]);
    const mp = L18map(g, M);
    const gl = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' }), gv = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' });
    const lp = pathEl(g, 's-ice', 3), cp = pathEl(g, 's-gold', 3);
    const dot = circ(g, 'f-green', 0, 0, 6.5);
    // legend and answer panel
    const RX = 462;
    lineEl(g, 's-ice', 3, { x1: RX, y1: 52, x2: RX + 22, y2: 52, 'stroke-linecap': 'round' }); txt(g, RX + 30, 52, 'peak clue, h ÷ k fixed', 'lb-xs', 'start');
    lineEl(g, 's-gold', 3, { x1: RX, y1: 74, x2: RX + 22, y2: 74, 'stroke-linecap': 'round' }); txt(g, RX + 30, 74, 'glow clue, k⁴ ÷ h³ fixed', 'lb-xs', 'start');
    circ(g, 'f-green', RX + 11, 98, 6); txt(g, RX + 30, 98, 'the crossing', 'lb-xs', 'start');
    const tH = txt(g, RX, 134, '', 'lb-s', 'start'), tK = txt(g, RX, 158, '', 'lb-s', 'start'), tR = txt(g, RX, 184, '', 'lb-m', 'start');
    const tB = txt(g, RX, 214, '', 'lb-m', 'start'), tA = txt(g, RX, 236, '', 'lb-m', 'start');
    const presets = [[2.8978, 7.566], [2.94, 7.061]];
    let demo = !reduceMotion, di = 0, hold = 0, tb = 2.8978, ta = 7.566;
    const setVals = (b, a) => { sb.value = b.toFixed(4); sa.value = a.toFixed(3); };
    btns.forEach((bt, i) => bt.addEventListener('click', () => { demo = false; setVals(presets[i][0], presets[i][1]); }));
    [sb, sa].forEach(s => s.addEventListener('input', () => { demo = false; }));
    return {
      step(dt) {
        if (!demo) return;
        hold += dt;
        if (hold > 5) { hold = 0; di = 1 - di; }
        const [B, A] = presets[di], f = Math.min(1, dt * 3.5);
        tb += (B - tb) * f; ta += (A - ta) * f;
        if (Math.abs(B - tb) < 0.0002) tb = B; if (Math.abs(A - ta) < 0.001) ta = A;
        setVals(tb, ta);
      },
      draw() {
        const b = Number(sb.value) * 1e-3, a = Number(sa.value) * 1e-16, c = CL;
        setText(ob, Number(sb.value).toFixed(4) + ' × 10⁻³ m·K'); setText(oa, Number(sa.value).toFixed(3) + ' × 10⁻¹⁶');
        lp.setAttribute('d', mp.clip(mp.pts(h => L18lineK(h, b, c), M.h0, M.h1)));
        cp.setAttribute('d', mp.clip(mp.pts(h => L18curveK(h, a, c), M.h0, M.h1)));
        const s = L18solve(b, a, c), x = mp.X(s.h / 1e-34), y = mp.Y(s.k / 1e-23);
        const inside = x >= M.x0 && x <= M.x1 && y >= M.y1 && y <= M.y0;
        show(dot, inside); show(gl, inside); show(gv, inside);
        if (inside) { pos(dot, x, y); line(gl, M.x0, y, x, y); line(gv, x, y, x, M.y0); }
        setText(tH, 'h = ' + sciN(s.h, 2) + ' J·s'); setText(tK, 'k = ' + sciN(s.k, 3) + ' J/K'); setText(tR, 'h ÷ k = ' + sciN(s.hk, 2) + ' K·s');
        setText(tB, 'b = ' + Number(sb.value).toFixed(4) + ' × 10⁻³ m·K'); setText(tA, 'a = ' + Number(sa.value).toFixed(3) + ' × 10⁻¹⁶');
        const isT = Math.abs(Number(sb.value) - 2.8978) < 0.0003 && Math.abs(Number(sa.value) - 7.566) < 0.002;
        const isP = Math.abs(Number(sb.value) - 2.94) < 0.0003 && Math.abs(Number(sa.value) - 7.061) < 0.002;
        btns.forEach((bt, i) => setAttr(bt, 'aria-pressed', (i === 0 ? isT : isP) ? 'true' : 'false'));
        setText(r1, 'The clues cross at h = ' + sciN(s.h, 2) + ' J·s and k = ' + sciN(s.k, 3) + ' J/K.');
        setText(r2, isT ? 'These are today’s measured values of b and a, and they give back today’s h and k.'
          : isP ? 'These are the numbers Planck had in 1900. They give his h = 6.55 × 10⁻³⁴ J·s and k = 1.346 × 10⁻²³ J/K.'
          : 'The peak clue fixes h ÷ k = ' + sciN(s.hk, 2) + ' K·s, and the glow clue fixes the gold curve.');
      }
    };
  });

  /* fig-L18-s3: one clue gives a whole line of answers */
  addAnim('fig-L18-s3', () => {
    const g = $('L18s3-g'), r1 = $('L18s3-r1'), r2 = $('L18s3-r2');
    const S = stager('L18s3', 4, [4.5, 7.5, 7.5, 5.5]);
    const M = { x0: 90, x1: 430, y0: 222, y1: 36, h0: 5.0, h1: 8.2, k0: 1.10, k1: 1.65 };
    M.xt = [5, 6, 7, 8].map(v => [v, String(v)]);
    M.yt = [1.1, 1.2, 1.3, 1.4, 1.5, 1.6].map(v => [v, v.toFixed(1)]);
    const mp = L18map(g, M);
    const b = 2.8978e-3, a = 7.5657e-16, c = CL, sol = L18solve(b, a, c);
    const R = mul(18), cloud = mk('g', {}, g);
    for (let i = 0; i < 46; i++) circ(cloud, 'f-dot', M.x0 + 8 + R() * (M.x1 - M.x0 - 16), M.y1 + 8 + R() * (M.y0 - M.y1 - 16), 3);
    const lp = pathEl(g, 's-ice', 3), cp = pathEl(g, 's-gold', 3);
    const mover = circ(g, 'f-heat', 0, 0, 6.5), cross = circ(g, 'f-green', mp.X(sol.h / 1e-34), mp.Y(sol.k / 1e-23), 7);
    const RX = 460;
    const t1 = txt(g, RX, 70, '', 'lb-s', 'start'), t2 = txt(g, RX, 96, '', 'lb-s', 'start'), t3 = txt(g, RX, 128, '', 'lb-m', 'start'), t4 = txt(g, RX, 150, '', 'lb-xs', 'start');
    const linePts = mp.pts(h => L18lineK(h, b, c), M.h0, M.h1), curvePts = mp.pts(h => L18curveK(h, a, c), M.h0, M.h1);
    const part = (p, f) => p.slice(0, Math.max(2, Math.round(p.length * f)));
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, tt = S.t;
        op(cloud, k === 0 ? S.e(0.8) : 0.25);
        show(lp, k === 1 || k === 3); show(cp, k === 2 || k === 3);
        lp.setAttribute('d', mp.clip(k === 1 ? part(linePts, S.e(1.4)) : linePts));
        cp.setAttribute('d', mp.clip(k === 2 ? part(curvePts, S.e(1.4)) : curvePts));
        show(mover, k === 1 || k === 2); show(cross, k === 3);
        let hu = 0, ku = 0;
        if (k === 1) { hu = 5.5 + 2.2 * (0.5 - 0.5 * Math.cos(Math.max(0, tt - 1.4) * 1.1)); ku = L18lineK(hu * 1e-34, b, c) / 1e-23; }
        if (k === 2) { hu = 5.3 + 2.7 * (0.5 - 0.5 * Math.cos(Math.max(0, tt - 1.4) * 1.1)); ku = L18curveK(hu * 1e-34, a, c) / 1e-23; }
        if (k === 1 || k === 2) pos(mover, mp.X(hu), mp.Y(ku));
        if (k === 3) setAttr(cross, 'r', (7 + 1.5 * Math.sin(tt * 4)).toFixed(1));
        if (k === 0) { setText(t1, 'possible pairs'); setText(t2, '(h, k)'); setText(t3, ''); setText(t4, ''); }
        else if (k === 1 || k === 2) { setText(t1, 'h = ' + hu.toFixed(2) + ' × 10⁻³⁴'); setText(t2, 'k = ' + ku.toFixed(3) + ' × 10⁻²³'); setText(t3, k === 1 ? 'h ÷ k = ' + sciN(sol.hk, 2) : 'k⁴ ÷ h³ stays fixed'); setText(t4, k === 1 ? 'the same all along the line' : 'all along the curve'); }
        else { setText(t1, 'h = ' + sciN(sol.h, 2)); setText(t2, 'k = ' + sciN(sol.k, 3)); setText(t3, 'fits both clues'); setText(t4, ''); }
        setText(r1, ['Every point on this map is a possible pair of values for h and k.', 'Every pair on the blue line gives the measured peak.', 'Every pair on the gold curve gives the measured total glow.', 'Only the crossing point matches both clues.'][k]);
        setText(r2, k === 0 ? 'We want the one pair that matches both measurements.'
          : k === 1 ? 'Here h = ' + hu.toFixed(2) + ' × 10⁻³⁴ and k = ' + ku.toFixed(3) + ' × 10⁻²³, and h ÷ k stays 4.80 × 10⁻¹¹ all along the line.'
          : k === 2 ? 'Here h = ' + hu.toFixed(2) + ' × 10⁻³⁴ and k = ' + ku.toFixed(3) + ' × 10⁻²³, and the mix k⁴ ÷ h³ stays the same all along the curve.'
          : 'h = 6.63 × 10⁻³⁴ J·s and k = 1.381 × 10⁻²³ J/K. Steps 4 to 8 find this point with algebra.');
        S.label();
      }
    };
  });

  /* fig-L18-s5: k⁴ ÷ h³ = k × (k ÷ h)³ with blocks */
  addAnim('fig-L18-s5', () => {
    const g = $('L18s5-g'), r1 = $('L18s5-r1'), r2 = $('L18s5-r2');
    const S = stager('L18s5', 3, [4.5, 6, 6]);
    const BW = 42, BH = 38;
    const block = (cls, tcls, s) => { const gr = mk('g', {}, g); rectEl(gr, cls, -BW / 2, -BH / 2, BW, BH, { rx: 7, 'stroke-width': 1.5 }); txt(gr, 0, 0, s, 'lb-mth ' + tcls); return gr; };
    const longBar = lineEl(g, 's-ink', 2.4, { x1: 196, y1: 110, x2: 444, y2: 110, 'stroke-linecap': 'round' });
    const shortBars = [250, 340, 430].map(x => lineEl(g, 's-ink', 2.4, { x1: x - 26, y1: 110, x2: x + 26, y2: 110, 'stroke-linecap': 'round' }));
    const times = [[166, 110], [295, 110], [385, 110]].map(([x, y]) => txt(g, x, y, '×', 'lb-xl'));
    const ks = [0, 1, 2, 3].map(() => block('f-gold-soft s-gold', 'tc-gold', 'k')), hs = [0, 1, 2].map(() => block('f-ice-soft s-ice', 'tc-ice', 'h'));
    const k0 = [[230, 66], [290, 66], [350, 66], [410, 66]], h0 = [[260, 154], [320, 154], [380, 154]];
    const k1 = [[118, 110], [250, 66], [340, 66], [430, 66]], h1 = [[250, 154], [340, 154], [430, 154]];
    const brL = pathEl(g, 's-ink', 2.4, { d: 'M214 40 Q194 110 214 180' }), brR = pathEl(g, 's-ink', 2.4, { d: 'M466 40 Q486 110 466 180' }), cube = txt(g, 494, 46, '3', 'lb-s');
    const bottom = txt(g, 340, 206, '', 'lb-xl');
    const place = (el, p, q, f) => el.setAttribute('transform', `translate(${lerp(p[0], q[0], f).toFixed(1)} ${lerp(p[1], q[1], f).toFixed(1)})`);
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k === 0 ? 0 : k === 1 ? S.e(1.6) : 1;
        ks.forEach((el, i) => place(el, k0[i], k1[i], f)); hs.forEach((el, i) => place(el, h0[i], h1[i], f));
        op(longBar, 1 - f); shortBars.forEach(b => op(b, f)); times.forEach(t => op(t, f));
        [brL, brR, cube].forEach(t => op(t, k === 2 ? S.e(0.8) : 0));
        setText(bottom, ['k⁴ ÷ h³', 'k × (k ÷ h) × (k ÷ h) × (k ÷ h)', 'k⁴ ÷ h³ = k × (k ÷ h)³'][k]);
        setText(r1, ['k⁴ ÷ h³ means four k’s on top and three h’s underneath.', 'Pair each h with one k.', 'Three copies of k ÷ h make (k ÷ h)³.'][k]);
        setText(r2, ['Everything on top is multiplied together, and so is everything underneath.', 'That makes three little fractions k ÷ h, and one k is left over with nothing under it.', 'So k⁴ ÷ h³ = k × (k ÷ h)³, which is equation (4).'][k]);
        S.label();
      }
    };
  });

  /* fig-L18-e1: a calculation tape for today's values */
  addAnim('fig-L18-e1', () => {
    const g = $('L18e1-g'), r1 = $('L18e1-r1'), r2 = $('L18e1-r2');
    const S = stager('L18e1', 6, [4.5, 6.5, 5.5, 5.5, 6.5, 5.5], 'L18-ex1-w');
    // left panel
    rectEl(g, 'f-panel s-line', 16, 30, 284, 200, { rx: 10, 'stroke-width': 1 });
    const lt = [[52, 'lb-xs tc-ink3'], [74, 'lb-m'], [104, 'lb-xs tc-ink3'], [126, 'lb-m'], [156, 'lb-xs tc-ink3'], [178, 'lb-m'], [208, 'lb-s']].map(([y, c]) => txt(g, 30, y, '', c, 'start'));
    // tape on the right
    const TX = 320, TW = 316, RY = [56, 100, 144, 188, 232], LAB = ['h ÷ k', '15c³ ÷ 8π⁵', '(h ÷ k)³', 'k', 'h'];
    const VAL = ['4.7992 × 10⁻¹¹ K·s', '1.6508 × 10²³', '1.1054 × 10⁻³¹', '1.3806 × 10⁻²³ J/K', '6.626 × 10⁻³⁴ J·s'];
    const rows = RY.map((y, i) => { const r = rectEl(g, 'f-panel s-line', TX, y - 17, TW, 34, { rx: 8, 'stroke-width': 1 }); const l = txt(g, TX + 14, y, LAB[i], 'lb-s', 'start'); const v = txt(g, TX + TW - 12, y, '', 'lb-m', 'end'); return { r, l, v }; });
    const arrows = mk('g', {}, g);
    const arc = (y1, y2) => { const p = pathEl(arrows, 's-heat', 1.6); p.setAttribute('d', `M${TX + TW + 2} ${y1} C${TX + TW + 30} ${y1} ${TX + TW + 30} ${y2} ${TX + TW + 6} ${y2}`); mk('path', { class: 'f-heat', d: headPath(TX + TW + 2, y2, Math.PI, 8) }, arrows); };
    const inArrow = y => { lineEl(arrows, 's-heat', 1.6, { x1: 300, y1: y, x2: TX - 8, y2: y }); mk('path', { class: 'f-heat', d: headPath(TX - 2, y, 0, 8) }, arrows); };
    const LEFT = [
      ['peak clue', 'b = 2.8978 × 10⁻³ m·K', 'glow clue', 'a = 7.5657 × 10⁻¹⁶ J/(m³·K⁴)', 'speed of light', 'c = 2.9979 × 10⁸ m/s', ''],
      ['front numbers', '4.965 × 2.8978 ÷ 2.9979 = 4.7992', 'powers of ten', '10⁻³ ÷ 10⁸ = 10⁻¹¹', '', '', 'h ÷ k = 4.7992 × 10⁻¹¹ K·s'],
      ['the fixed number', '15 × (2.9979 × 10⁸)³ ÷ 2,448.2', 'cube of c', '2.9979³ × 10²⁴ = 2.6943 × 10²⁵', 'times 15', '4.0415 × 10²⁶ ÷ 2,448.2', '= 1.6508 × 10²³'],
      ['front, cubed', '4.7992³ = 110.54', 'power, cubed', '(10⁻¹¹)³ = 10⁻³³', 'together', '110.54 × 10⁻³³', '= 1.1054 × 10⁻³¹'],
      ['front numbers', '1.6508 × 7.5657 × 1.1054 = 13.806', 'powers of ten', '10²³ × 10⁻¹⁶ × 10⁻³¹ = 10⁻²⁴', 'together', '13.806 × 10⁻²⁴', 'k = 1.3806 × 10⁻²³ J/K'],
      ['front numbers', '1.3806 × 4.7992 = 6.626', 'powers of ten', '10⁻²³ × 10⁻¹¹ = 10⁻³⁴', '', '', 'h = 6.626 × 10⁻³⁴ J·s']
    ];
    const R1 = ['The two measured clues, b and a, and the speed of light c.', 'h ÷ k = 4.7992 × 10⁻¹¹ K·s', 'The fixed number 15c³ ÷ 8π⁵ = 1.6508 × 10²³', '(h ÷ k)³ = 1.1054 × 10⁻³¹', 'k = 1.3806 × 10⁻²³ J/K', 'h = 6.626 × 10⁻³⁴ J·s'];
    const R2 = ['Follow the working below. Each line fills in one result on the tape.', 'Work the front numbers and the powers of ten separately, then put them back together.', '8π⁵ = 2,448.2. Cubing c cubes its front, 2.9979³ = 26.943, and its power, (10⁸)³ = 10²⁴.', 'Cube the front and the power, then move the point so the front is between 1 and 10.', 'Multiply the fixed number, a and (h ÷ k)³, as equation (6) says.', 'Multiply k by h ÷ k, as equation (7) says. Both answers are today’s values.'];
    let last = -1;
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        LEFT[k].forEach((s, i) => setText(lt[i], s));
        rows.forEach((o, i) => {
          const done = i < k, now = i === k - 1;
          setAttr(o.r, 'class', now ? 'f-gold-soft s-gold' : 'f-panel s-line');
          setText(o.v, done ? VAL[i] : '');
          op(o.v, now ? S.e(1) : 1);
        });
        if (k !== last) {
          clear(arrows); last = k;
          if (k === 1) inArrow(RY[0]); if (k === 2) inArrow(RY[1]);
          if (k === 3) arc(RY[0], RY[2]);
          if (k === 4) { arc(RY[1], RY[3]); arc(RY[2], RY[3]); }
          if (k === 5) { arc(RY[3], RY[4]); arc(RY[0], RY[4]); }
        }
        op(arrows, S.e(0.8));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L18-e2: Planck's 1900 numbers on the map */
  addAnim('fig-L18-e2', () => {
    const g = $('L18e2-g'), r1 = $('L18e2-r1'), r2 = $('L18e2-r2');
    const S = stager('L18e2', 7, [4.5, 5, 5, 5.5, 5, 5, 6.5], 'L18-ex2-w');
    const M = { x0: 80, x1: 430, y0: 232, y1: 40, h0: 6.3, h1: 6.8, k0: 1.30, k1: 1.42 };
    M.xt = [6.3, 6.4, 6.5, 6.6, 6.7, 6.8].map(v => [v, v.toFixed(1)]);
    M.yt = [1.30, 1.32, 1.34, 1.36, 1.38, 1.40, 1.42].map(v => [v, v.toFixed(2)]);
    const mp = L18map(g, M);
    const bP = 2.94e-3, aP = 7.061e-16, cP = 3e8, bT = 2.8978e-3, aT = 7.5657e-16, cT = 2.9979e8;
    const P = L18solve(bP, aP, cP), T = L18solve(bT, aT, cT);
    const lineT = pathEl(g, 's-ice', 2, { 'stroke-dasharray': '5 4', opacity: 0.5 }), curveT = pathEl(g, 's-gold', 2, { 'stroke-dasharray': '5 4', opacity: 0.5 });
    lineT.setAttribute('d', mp.clip(mp.pts(h => L18lineK(h, bT, cT), M.h0, M.h1))); curveT.setAttribute('d', mp.clip(mp.pts(h => L18curveK(h, aT, cT), M.h0, M.h1)));
    const lp = pathEl(g, 's-ice', 3), cp = pathEl(g, 's-gold', 3);
    const lpts = mp.pts(h => L18lineK(h, bP, cP), M.h0, M.h1), cpts = mp.pts(h => L18curveK(h, aP, cP), M.h0, M.h1);
    const px = mp.X(P.h / 1e-34), py = mp.Y(P.k / 1e-23), tx = mp.X(T.h / 1e-34), ty = mp.Y(T.k / 1e-23);
    const gk = lineEl(g, 's-ink2', 1.2, { 'stroke-dasharray': '4 3', x1: M.x0, y1: py, x2: px, y2: py }), gh = lineEl(g, 's-ink2', 1.2, { 'stroke-dasharray': '4 3', x1: px, y1: py, x2: px, y2: M.y0 });
    const lk = txt(g, M.x0 + 6, py - 10, '1.346', 'lb-m tc-ink', 'start'), lh = txt(g, px + 6, M.y0 - 12, '6.55', 'lb-m tc-ink', 'start');
    const dP = circ(g, 'f-heat', px, py, 6.5), dT = circ(g, 'f-green', tx, ty, 6.5);
    const lP = txt(g, px + 10, py + 18, 'Planck 1900', 'lb-xs tc-heat', 'start'), lT = txt(g, tx - 12, ty - 12, 'today', 'lb-xs tc-green', 'end');
    const RX = 462, rt = [txt(g, RX, 60, '', 'lb-xs tc-ink3', 'start'), txt(g, RX, 84, '', 'lb-m', 'start'), txt(g, RX, 108, '', 'lb-m', 'start'), txt(g, RX, 140, '', 'lb-s', 'start')];
    // comparison bars
    const bars = mk('g', {}, g), BW = 170;
    const barRow = (y, lab, vP, vT, sP, sT, note) => {
      txt(bars, RX, y - 14, lab, 'lb-s', 'start');
      rectEl(bars, 'f-heat', RX, y, BW * vP / vT, 10, { rx: 3 }); txt(bars, RX + BW + 8, y + 5, sP, 'lb-m', 'start');
      rectEl(bars, 'f-green', RX, y + 14, BW, 10, { rx: 3 }); txt(bars, RX + BW + 8, y + 19, sT, 'lb-m', 'start');
      txt(bars, RX, y + 40, note, 'lb-xs tc-heat', 'start');
    };
    barRow(150, 'h', P.h, T.h, '6.55', '6.626', 'Planck 1.1% low'); barRow(222, 'k', P.k, T.k, '1.346', '1.381', 'Planck 2.5% low');
    const part = (p, f) => p.slice(0, Math.max(2, Math.round(p.length * f)));
    const PANEL = [
      ['Planck’s two clues', 'b = 0.294 cm·K', 'a = 7.061 × 10⁻¹⁶', ''],
      ['change b to meters', '0.294 cm·K', '= 2.94 × 10⁻³ m·K', ''],
      ['clue 1, by (3)', 'h ÷ k = 4.866 × 10⁻¹¹', '', 'the blue line'],
      ['clue 2', '15c³ ÷ 8π⁵ = 1.6543 × 10²³', '(h ÷ k)³ = 1.152 × 10⁻³¹', 'the gold curve'],
      ['by (6)', 'k = 1.346 × 10⁻²³ J/K', '', 'read across'],
      ['by (7)', 'h = 6.55 × 10⁻³⁴ J·s', '', 'read down'],
      ['compared with today', '', '', '']
    ];
    const R1 = ['Planck’s two clues from 1900.', '0.294 cm·K = 2.94 × 10⁻³ m·K', 'h ÷ k = 4.866 × 10⁻¹¹ K·s', 'The fixed number is 1.6543 × 10²³, and (h ÷ k)³ = 1.152 × 10⁻³¹.', 'k = 1.346 × 10⁻²³ J/K', 'h = 6.55 × 10⁻³⁴ J·s', 'Planck was 1.1% low on h and 2.5% low on k.'];
    const R2 = ['b = 0.294 cm·K from Lummer and Pringsheim, and a = 7.061 × 10⁻¹⁶ from Kurlbaum.', 'There are 100 cm in a meter, so 1 cm = 10⁻² m.', 'Every point on the blue line has this ratio.', 'Every point on the gold curve gives Kurlbaum’s total glow.', 'Read across from the crossing to the k axis.', 'Read down from the crossing to the h axis.', 'Today’s crossing (green) sits a little up and to the right. Kurlbaum’s a was about 7% low.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        show(lp, k >= 2); show(cp, k >= 3);
        lp.setAttribute('d', mp.clip(k === 2 ? part(lpts, S.e(1.4)) : lpts));
        cp.setAttribute('d', mp.clip(k === 3 ? part(cpts, S.e(1.4)) : cpts));
        show(dP, k >= 4); show(gk, k >= 4); show(lk, k >= 4); show(gh, k >= 5); show(lh, k >= 5); show(lP, k >= 6);
        show(lineT, k >= 6); show(curveT, k >= 6); show(dT, k >= 6); show(lT, k >= 6);
        show(bars, k >= 6); if (k >= 6) op(bars, S.e(1));
        PANEL[k].forEach((s, i) => setText(rt[i], s));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L18-e3: counting molecules in a mole, then the electron's charge */
  addAnim('fig-L18-e3', () => {
    const g = $('L18e3-g'), r1 = $('L18e3-r1'), r2 = $('L18e3-r2');
    const S = stager('L18e3', 6, [4.5, 5.5, 5, 5.5, 6, 5.5], 'L18-ex3-w');
    const JX = 40, JY = 64, JW = 160, JH = 164;
    rectEl(g, 'f-ink3', JX + 22, JY - 16, JW - 44, 14, { rx: 4 });
    rectEl(g, 'f-panel s-ink3', JX, JY, JW, JH, { rx: 20, 'stroke-width': 1.5 });
    const R = mul(181), mols = [];
    for (let i = 0; i < 64; i++) mols.push({ x: JX + 16 + R() * (JW - 32), y: JY + 16 + R() * (JH - 32), vx: (R() - 0.5) * 60, vy: (R() - 0.5) * 60, el: circ(g, 'f-ice', 0, 0, 4) });
    const jl1 = txt(g, JX + JW / 2, 246, '', 'lb-s'), jl2 = txt(g, JX + JW / 2, 266, '', 'lb-m');
    // right side pieces
    const one = mk('g', {}, g); const oneDot = circ(one, 'f-ice', 270, 104, 10); const oneT1 = txt(one, 292, 96, '', 'lb-s', 'start'), oneT2 = txt(one, 292, 118, '', 'lb-m', 'start');
    const barG = mk('g', {}, g);
    rectEl(barG, 'f-gold-soft s-gold', 250, 164, 400, 22, { rx: 4, 'stroke-width': 1.2 });
    for (let i = 1; i < 80; i++) lineEl(barG, 's-gold', 1, { x1: 250 + i * 5, y1: 166, x2: 250 + i * 5, y2: 184 });
    txt(barG, 250, 150, 'R for the whole mole', 'lb-xs', 'start'); txt(barG, 650, 200, 'each tiny piece is one k', 'lb-xs', 'end');
    const big = txt(g, 450, 72, '', 'lb-xl');
    const cmp = mk('g', {}, g), BW = 300;
    const cT = [txt(cmp, 250, 104, '', 'lb-xs', 'start'), txt(cmp, 250, 148, '', 'lb-xs', 'start')];
    const cB = [rectEl(cmp, 'f-heat', 250, 112, BW, 14, { rx: 3 }), rectEl(cmp, 'f-green', 250, 156, BW, 14, { rx: 3 })];
    const cN = txt(cmp, 250, 200, '', 'lb-s tc-heat', 'start');
    const vals = { N: [8.31 / 1.346e-23, 6.02214076e23], e: [1.56e-19, 1.602176634e-19] };
    return {
      step(dt) {
        S.step(dt);
        mols.forEach(m => { m.x += m.vx * dt; m.y += m.vy * dt; if (m.x < JX + 8 || m.x > JX + JW - 8) m.vx *= -1; if (m.y < JY + 8 || m.y > JY + JH - 8) m.vy *= -1; m.x = clamp(m.x, JX + 8, JX + JW - 8); m.y = clamp(m.y, JY + 8, JY + JH - 8); });
      },
      draw() {
        const k = S.k, elec = k >= 4;
        mols.forEach(m => { pos(m.el, m.x, m.y); setAttr(m.el, 'class', elec ? 'f-violet' : 'f-ice'); });
        setText(jl1, elec ? '1 mole of electrons' : '1 mole of gas'); setText(jl2, elec ? 'F = 96,485 C' : 'R = 8.31 J/K');
        show(one, k === 0 || k === 4); setAttr(oneDot, 'class', elec ? 'f-violet' : 'f-ice');
        setText(oneT1, elec ? 'one electron' : 'one molecule'); setText(oneT2, elec ? 'charge F ÷ N = 1.56 × 10⁻¹⁹ C' : 'k = 1.346 × 10⁻²³ J/K');
        show(barG, k === 1 || k === 2); if (k === 1) op(barG, S.e(1));
        setText(big, k === 1 ? 'N = R ÷ k' : k === 2 ? 'N = 6.17 × 10²³' : '');
        show(cmp, k === 3 || k === 5);
        if (k === 3 || k === 5) {
          const v = k === 3 ? vals.N : vals.e, mx = Math.max(v[0], v[1]);
          setAttr(cB[0], 'width', (BW * v[0] / mx).toFixed(1)); setAttr(cB[1], 'width', (BW * v[1] / mx).toFixed(1));
          setText(cT[0], k === 3 ? 'Planck, 6.17 × 10²³' : 'Planck, 1.56 × 10⁻¹⁹ C'); setText(cT[1], k === 3 ? 'today, 6.022 × 10²³' : 'today, 1.602 × 10⁻¹⁹ C');
          setText(cN, k === 3 ? 'Planck’s N is 2.5% high' : 'Planck’s charge is 2.5% low');
          op(cmp, S.e(1));
        }
        setText(r1, ['A jar holding one mole of gas, and one molecule.', 'N = R ÷ k', 'N = 8.31 ÷ (1.346 × 10⁻²³) = 6.17 × 10²³', 'Today’s value is 6.022 × 10²³.', 'One electron carries F ÷ N = 1.56 × 10⁻¹⁹ C.', 'Today’s value is 1.602 × 10⁻¹⁹ C.'][k]);
        setText(r2, ['The whole mole has R = 8.31 J/K. One molecule has k = 1.346 × 10⁻²³ J/K.', 'R is shared out as one k for each molecule, so the number of molecules is how many k’s fit into R.', 'Fronts 8.31 ÷ 1.346 = 6.17, and powers 1 ÷ 10⁻²³ = 10²³.', 'Planck’s N is 2.5% high, because his k was 2.5% low.', 'A mole of electrons carries F = 96,485 C, shared equally among N electrons.', 'So Planck’s electron charge was 2.5% low, all from the glow of an oven.'][k]);
        S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L18-m": {"steps": [[2, 2], [5, 7], [83, 85], [162, 207]], "acts": [{"press": "L18m-b1", "at": 7}, {"press": "L18m-b0", "at": 85}, {"turn": "L18m-b", "at": 161, "to": 208, "goal": 2.95}]},
    "fig-L18-s3": {"steps": [[89, 89], [90, 239], [240, 389], [390, 499]], "careful": 1},
    "fig-L18-s5": {"steps": [[89, 89], [90, 122], [210, 227]]},
    "fig-L18-e1": {"steps": [[89, 89], [90, 111], [220, 241], [330, 351], [441, 462], [571, 592]]},
    "fig-L18-e2": {"steps": [[89, 89], [90, 91], [190, 218], [290, 318], [400, 402], [500, 502], [601, 622]]},
    "fig-L18-e3": {"steps": [[89, 89], [90, 199], [200, 299], [300, 409], [410, 529], [530, 639]]}
  });
})();
