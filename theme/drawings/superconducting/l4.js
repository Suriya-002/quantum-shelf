// The drawings of lesson 4, "Superconductivity, electricity with zero resistance". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, axes, circ, clamp, clear, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L4TC = 1.2;                                   // aluminum's critical temperature, K
  // heat squiggles rising from (x, y), height h
  const L4sq = (g, x, y, h) => pathEl(g, 's-heat', 1.6, { d: `M${x} ${y} q 4 ${-h / 4} 0 ${-h / 2} q -4 ${-h / 4} 0 ${-h / 2}` });
  const L4mA = v => String(Number(v.toFixed(1)));
  // hide a whole group, children included (visibility on a child would override a hidden parent)
  const L4disp = (el, on) => setAttr(el, 'display', on ? 'inline' : 'none');

  /* fig-L4-m: electrons in aluminum above and below Tc, with the resistance graph */
  addAnim('fig-L4-m', () => {
    const g = $('L4m-g'), sl = $('L4m-T'), out = $('L4m-To'), r1 = $('L4m-r1'), r2 = $('L4m-r2');
    const BX0 = 20, BX1 = 420, BY0 = 34, BY1 = 214, R = mul(17);
    txt(g, 220, 18, 'inside an aluminum wire', 'lb-s');
    rectEl(g, 'f-panel s-line', BX0, BY0, BX1 - BX0, BY1 - BY0, { rx: 10, 'stroke-width': 1 });
    const ions = [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const x = 52 + i * 56, y = 58 + j * 44; circ(g, 'f-dot', x, y, 8); ions.push({ x, y, h: 0, el: circ(g, 'f-heat', x, y, 8, { opacity: 0 }) }); }
    const gA = mk('g', {}, g), gB = mk('g', {}, g);
    const E = []; for (let i = 0; i < 16; i++) { const a = R() * TAU, s = 50 + R() * 30; E.push({ x: BX0 + 10 + R() * (BX1 - BX0 - 20), y: BY0 + 8 + R() * (BY1 - BY0 - 16), vx: s * Math.cos(a), vy: s * Math.sin(a), cd: 0, el: circ(gA, 'f-ice', 0, 0, 3.6) }); }
    const PR = [];
    [80, 124, 168].forEach((y, li) => { for (let i = 0; i < 3; i++) { const gr = mk('g', {}, gB); PR.push({ y, u: (i / 3 + li * 0.13) % 1, ring: mk('ellipse', { rx: 13, ry: 7, fill: 'none', class: 's-ice', 'stroke-width': 1.2, opacity: 0.6 }, gr), e1: circ(gr, 'f-ice', 0, 0, 3.6), e2: circ(gr, 'f-ice', 0, 0, 3.6) }); } });
    const modeT = txt(g, 220, 232, '', 'lb-xs');
    // the resistance graph
    const X = T => 470 + T / 3 * 180, Y = r => 200 - r * 110;
    axes(g, { x0: 470, x1: 650, y0: 200, y1: 50, X, Y, xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3 K']], yt: [[0, '0'], [1, '1 Ω']], xl: 'temperature', yl: 'resistance' });
    lineEl(g, 's-ink3', 1, { x1: X(L4TC), y1: 200, x2: X(L4TC), y2: 58, 'stroke-dasharray': '3 4' });
    txt(g, X(L4TC) + 6, 140, 'Tc = 1.2 K', 'lb-xs', 'start');
    pathEl(g, 's-ice', 2.6, { d: `M${X(0)} ${Y(0)} H${X(L4TC)} V${Y(1)} H${X(3)}` });
    const dot = circ(g, 'f-gold s-ink', X(1.8), Y(1), 6.5, { 'stroke-width': 1.2 });
    const rT = txt(g, 560, 250, '', 'lb-xl'), pT = txt(g, 560, 274, '', 'lb-m tc-ink');
    let m = Number(sl.value) < L4TC ? 1 : 0, ran = false, demo = !reduceMotion, dd = 0, di = 0;
    const DEMO = [1.8, 0.6, 2.6, 1.0, 1.4, 0.3];
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        ran = true;
        if (demo) { dd += dt; if (dd > 4.2) { dd = 0; di = (di + 1) % DEMO.length; sl.value = String(DEMO[di]); } }
        const target = Number(sl.value) < L4TC ? 1 : 0;
        m += (target - m) * Math.min(1, dt * 3);
        E.forEach(e => {
          e.vx += 30 * dt; e.x += e.vx * dt; e.y += e.vy * dt; e.cd -= dt;
          if (e.y < BY0 + 6) { e.y = BY0 + 6; e.vy = Math.abs(e.vy); }
          if (e.y > BY1 - 6) { e.y = BY1 - 6; e.vy = -Math.abs(e.vy); }
          if (e.x > BX1 - 5) e.x = BX0 + 5; if (e.x < BX0 + 5) e.x = BX1 - 5;
          if (e.cd <= 0) for (const io of ions) { const dx = e.x - io.x, dy = e.y - io.y; if (dx * dx + dy * dy < 132) { const a = R() * TAU, s = 45 + R() * 35; e.vx = s * Math.cos(a); e.vy = s * Math.sin(a); e.cd = 0.15; io.h = 1; break; } }
        });
        ions.forEach(io => { io.h = Math.max(0, io.h - dt * 2.5); });
        PR.forEach(p => { p.u = (p.u + dt * 42 / (BX1 - BX0)) % 1; });
      },
      draw() {
        const T = Number(sl.value), sc = T < L4TC;
        if (!ran) m = sc ? 1 : 0;
        ran = false;
        setText(out, T.toFixed(1) + ' K');
        op(gA, 1 - m); op(gB, m);
        E.forEach(e => pos(e.el, e.x, e.y));
        ions.forEach(io => op(io.el, io.h * (1 - m)));
        PR.forEach(p => { const x = BX0 + 12 + p.u * (BX1 - BX0 - 24); p.ring.setAttribute('cx', x.toFixed(1)); p.ring.setAttribute('cy', p.y); pos(p.e1, x - 6, p.y); pos(p.e2, x + 6, p.y); });
        setText(modeT, sc ? 'pairs glide through, nothing gets hit' : 'single electrons bump into the atoms');
        pos(dot, X(T), Y(sc ? 0 : 1));
        setText(rT, sc ? 'R = 0 exactly' : 'R = 1 Ω'); setAttr(rT, 'class', 'lb-xl ' + (sc ? 'tc-green' : 'tc-heat'));
        setText(pT, sc ? 'heat made, P = 0' : 'heat made, P = 1 µW');
        if (sc) { setText(r1, T.toFixed(1) + ' K is below Tc = 1.2 K, so the electrons pair up and glide, and R = 0 exactly.'); setText(r2, 'With 1 mA flowing, P = I²R = (0.001)² × 0 = 0. Nothing gets hit and no heat is made.'); }
        else { setText(r1, T.toFixed(1) + ' K is ' + (T > L4TC ? 'above' : 'right at') + ' aluminum’s Tc of 1.2 K, so electrons bump into the atoms and R = 1 Ω.'); setText(r2, 'With 1 mA flowing, P = I²R = (0.001)² × 1 = 1 µW turns into heat. Each orange flash is an atom being shaken.'); }
      }
    };
  });

  /* fig-L4-s5: P = I²R as heat glowing in a wire */
  addAnim('fig-L4-s5', () => {
    const g = $('L4s5-g'), sl = $('L4s5-i'), out = $('L4s5-io'), r1 = $('L4s5-r1'), r2 = $('L4s5-r2'), btns = [$('L4s5-b0'), $('L4s5-b1')];
    const WX0 = 40, WX1 = 370, WY = 120, R = mul(3);
    const iT = txt(g, 205, 52, '', 'lb-m tc-ink');
    arrowEl(g, 'ice', 2, 9).set(165, 74, 245, 74);
    const glow = rectEl(g, 'f-heat', WX0, WY - 22, WX1 - WX0, 44, { rx: 22, opacity: 0 });
    rectEl(g, 's-ink3', WX0, WY - 22, WX1 - WX0, 44, { rx: 22, fill: 'none', 'stroke-width': 1.6 });
    const el = []; for (let i = 0; i < 18; i++) el.push({ u: R(), v: R(), c: circ(g, 'f-ice', 0, 0, 3.2) });
    const sq = mk('g', {}, g); for (let i = 0; i < 8; i++) L4sq(sq, 70 + i * 38, 172, 22);
    const rT = txt(g, 205, 196, '', 'lb-m tc-ink'), pT = txt(g, 205, 222, '', 'lb-m tc-heat');
    const X = I => 440 + I / 3 * 200, Y = P => 210 - P / 9 * 160;
    axes(g, { x0: 440, x1: 640, y0: 210, y1: 40, X, Y, xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3 mA']], yt: [[0, '0'], [1, '1'], [4, '4'], [9, '9 µW']], xl: 'current I', yl: 'heat P' });
    const pts = []; for (let i = 0; i <= 60; i++) { const I = 3 * i / 60; pts.push([X(I), Y(I * I)]); }
    const curve = pathEl(g, 's-heat', 2.6, { d: pathOf(pts) });
    const flat = lineEl(g, 's-green', 3, { x1: X(0), y1: Y(0), x2: X(3), y2: Y(0), 'stroke-linecap': 'round' });
    const gx = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' }), gy = lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' });
    const dot = circ(g, 'f-gold s-ink', X(1), Y(1), 6.5, { 'stroke-width': 1.2 });
    let mode = 0, t = 0, demo = !reduceMotion, dd = 0, di = 0;
    const DEMO = [[1, 0], [2, 0], [3, 0], [2, 1], [0.5, 0]];
    const setMode = k => { mode = k; pressed(btns, k); };
    sl.addEventListener('input', () => { demo = false; });
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    return {
      step(dt) {
        t += dt;
        if (demo) { dd += dt; if (dd > 3.6) { dd = 0; di = (di + 1) % DEMO.length; sl.value = String(DEMO[di][0]); setMode(DEMO[di][1]); } }
        const I = Number(sl.value);
        el.forEach(e => { e.u = (e.u + I * 0.05 * dt) % 1; });
      },
      draw() {
        const I = Number(sl.value), sc = mode === 1, P = sc ? 0 : I * I;
        setText(out, L4mA(I) + ' mA');
        setText(iT, 'I = ' + L4mA(I) + ' mA');
        el.forEach(e => pos(e.c, WX0 + 18 + e.u * (WX1 - WX0 - 36), WY - 14 + e.v * 28));
        op(glow, 0.08 + 0.62 * P / 9); if (P === 0) op(glow, 0);
        op(sq, P / 9 * (0.75 + 0.25 * Math.sin(t * 5)));
        setText(rT, sc ? 'R = 0, a superconductor' : 'R = 1 Ω');
        setText(pT, 'P = ' + (P === 0 ? '0' : String(Number(P.toFixed(2))) + ' µW'));
        op(curve, sc ? 0.18 : 1); show(flat, sc);
        pos(dot, X(I), Y(P)); line(gx, X(I), Y(P), X(I), Y(0)); line(gy, X(0), Y(P), X(I), Y(P));
        if (sc) { setText(r1, 'P = I²R = (' + L4mA(I) + ' mA)² × 0 = 0.'); setText(r2, 'With no resistance, any current flows without making heat. The glow is gone.'); }
        else if (I === 0) { setText(r1, 'P = I²R = (0 mA)² × 1 Ω = 0.'); setText(r2, 'No current, no heat. Slide the current up.'); }
        else { setText(r1, 'P = I²R = (' + L4mA(I) + ' mA)² × 1 Ω = ' + String(Number(P.toFixed(2))) + ' µW.'); setText(r2, 'Double the current and the heat goes up four times, because the current is squared.'); }
      }
    };
  });

  /* fig-L4-s10: a trampoline, then electrons pairing through the atoms */
  addAnim('fig-L4-s10', () => {
    const g = $('L4s10-g'), r1 = $('L4s10-r1'), r2 = $('L4s10-r2');
    const S = stager('L4s10', 5, [4, 4.6, 5.4, 6.4, 7]);
    // trampoline view
    const tv = mk('g', {}, g);
    txt(tv, 20, 24, 'a trampoline', 'lb-s', 'start');
    rectEl(tv, 'f-ink2', 62, 116, 10, 96, { rx: 3 }); rectEl(tv, 'f-ink2', 608, 116, 10, 96, { rx: 3 });
    const bed = pathEl(tv, 's-ink2', 3);
    const bA = circ(tv, 'f-violet', 300, 60, 20), bB = circ(tv, 'f-gold', 520, 100, 12);
    const lA = txt(tv, 300, 0, 'heavy ball', 'lb-xs'), lB = txt(tv, 520, 0, 'second ball', 'lb-xs');
    txt(tv, 80, 230, 'trampoline bed', 'lb-xs', 'start');
    let D = 0;
    const bedY = x => 120 + D * Math.exp(-Math.pow((x - 300) / 72, 2));
    // metal view
    const mv = mk('g', {}, g);
    txt(mv, 20, 24, 'inside the metal', 'lb-s', 'start');
    txt(mv, 340, 52, 'positive atoms in a springy grid', 'lb-xs');
    const ions = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = 70 + i * 68, y = r ? 184 : 84, gr = mk('g', {}, mv); circ(gr, 'f-heat-soft s-heat', x, y, 11, { 'stroke-width': 1.2 }); txt(gr, x, y, '+', 'lb-s tc-heat'); ions.push({ x, y, r, gr }); }
    const patch = mk('ellipse', { class: 'f-gold-soft', rx: 52, ry: 26, cx: 0, cy: 134 }, mv);
    const pair = mk('ellipse', { class: 's-ice', fill: 'none', 'stroke-width': 1.6, rx: 52, ry: 15, cx: 0, cy: 134, 'stroke-dasharray': '5 3' }, mv);
    const e1 = circ(mv, 'f-ice', 0, 134, 6), e2 = circ(mv, 'f-ice', 0, 134, 6);
    const l1 = txt(mv, 0, 116, 'electron', 'lb-xs tc-ice'), lp = txt(mv, 0, 222, 'Cooper pair, charge 2e', 'lb-xs tc-ice');
    const R1 = ['A trampoline, stretched flat.', 'A heavy ball makes a dip.', 'A second ball rolls into the dip.', 'In a metal, a passing electron pulls the positive atoms toward it.', 'A second electron is pulled into that patch, and the two are bound as a Cooper pair.'];
    const R2 = ['Think of the springy grid of atoms inside a metal as a trampoline bed.', 'The bed sinks under it and stays sunk while the ball sits there.', 'The two balls end up together, as if they attract, though they never touch.', 'The atoms are heavy and slow to spring back, so a patch of extra positive charge (gold) trails behind the electron.', 'The pair carries charge 2e = 3.204 × 10⁻¹⁹ C and moves as one.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        L4disp(tv, k <= 2); L4disp(mv, k >= 3);
        if (k <= 2) {
          const fall = k === 0 ? 0 : k === 1 ? S.e(1.6) : 1;
          D = 38 * (k === 0 ? 0 : k === 1 ? S.e(2.2) : 1);
          const pts = []; for (let x = 72; x <= 608; x += 4) pts.push([x, bedY(x)]);
          bed.setAttribute('d', pathOf(pts));
          const yA = lerp(46, bedY(300) - 20, fall);
          pos(bA, 300, k === 0 ? 46 : yA); show(bA, true);
          lA.setAttribute('y', (k === 0 ? 46 : yA) - 30);
          const xB = k === 2 ? lerp(520, 334, S.e(3.2)) : 520;
          show(bB, k === 2); show(lB, k === 2);
          pos(bB, xB, bedY(xB) - 12); lB.setAttribute('x', xB.toFixed(1)); lB.setAttribute('y', (bedY(xB) + 22).toFixed(1));
        } else {
          const xe = k === 3 ? lerp(50, 400, S.e(5.6)) : lerp(400, 560, S.e(6.4));
          const lag = xe - 76;
          ions.forEach(o => { const d = 11 * Math.exp(-Math.pow((o.x - lag) / 56, 2)); o.gr.setAttribute('transform', `translate(0 ${(o.r ? -d : d).toFixed(1)})`); });
          patch.setAttribute('cx', lag.toFixed(1)); op(patch, k === 3 ? clamp((xe - 120) / 120, 0, 1) * 0.9 : 0.9);
          pos(e1, xe, 134); l1.setAttribute('x', xe.toFixed(1));
          const x2 = k === 4 ? lerp(40, lag, S.e(4.2)) : -40;
          show(e2, k === 4); pos(e2, x2, 134);
          const paired = k === 4 && S.e(4.2) > 0.97;
          show(pair, paired); show(lp, paired);
          pair.setAttribute('cx', ((xe + lag) / 2).toFixed(1)); lp.setAttribute('x', ((xe + lag) / 2).toFixed(1));
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L4-s15: the gap as a wall of photon-sized bricks */
  addAnim('fig-L4-s15', () => {
    const g = $('L4s15-g'), r1 = $('L4s15-r1'), r2 = $('L4s15-r2'), btns = [$('L4s15-b0'), $('L4s15-b1')];
    const WX0 = 120, WX1 = 200, YB = 228, HH = 176;
    lineEl(g, 's-ink3', 1.2, { x1: 60, y1: YB, x2: 310, y2: YB });
    txt(g, 160, 244, 'paired electrons', 'lb-xs'); txt(g, 160, 36, 'pair broken', 'lb-xs');
    const wall = rectEl(g, 'f-ice-soft s-ice', WX0, YB - HH, WX1 - WX0, HH, { 'stroke-width': 1.4 });
    const bricks = mk('g', {}, g);
    mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4, d: `M${WX0 - 10} ${YB - HH} H${WX0 - 16} V${YB} H${WX0 - 10}` }, g);
    txt(g, WX0 - 22, YB - HH / 2, '2Δ', 'lb-mth', 'end');
    const pbar = rectEl(g, 'f-gold', 238, YB, 28, 0);
    const ph = circ(g, 'f-gold s-ink', 252, YB - 8, 7, { 'stroke-width': 1 });
    txt(g, 274, 214, '5 GHz photon', 'lb-xs tc-gold', 'start');
    const tt = txt(g, 480, 56, '', 'lb-s'), l1 = txt(g, 480, 90, '', 'lb-m tc-ink'), l2 = txt(g, 480, 116, '', 'lb-m tc-ink'), l3 = txt(g, 480, 150, '', 'lb-m tc-gold'), l4 = txt(g, 480, 180, '', 'lb-xs');
    const M = [
      { n: 88.26 / 5, t: 'aluminum, Tc = 1.2 K', a: 'gap 2Δ = 0.365 meV = 88.3 GHz', c: 'gap ÷ photon = 88.3 ÷ 5 = 17.7', d: 'a photon brings 1 brick, the gap needs about 18', r1: 'Aluminum’s gap is 0.365 meV, about 18 times one 5 GHz photon.', r2: 'A pair can only take a whole gap at once, so a photon one brick tall can’t break it and leaves it untouched.' },
      { n: 676.7 / 5, t: 'niobium, Tc = 9.2 K', a: 'gap 2Δ = 2.80 meV = 677 GHz', c: 'gap ÷ photon = 677 ÷ 5 = 135', d: 'a photon brings 1 brick, the gap needs 135', r1: 'Niobium’s gap is 2.80 meV, about 135 times one 5 GHz photon.', r2: 'Its gap is 7.7 times aluminum’s, because its Tc is 7.7 times higher. The bricks are now too thin to see one by one.' }];
    let mode = -1, want = 0, t = 0, demo = !reduceMotion, dm = 0;
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; want = i; }));
    return {
      step(dt) { t += dt; if (demo) { dm += dt; if (dm > 6.5) { dm = 0; want = 1 - want; } } },
      draw() {
        if (mode !== want) {
          mode = want; pressed(btns, mode); clear(bricks);
          const n = M[mode].n, hb = HH / n;
          for (let j = 1; j < n; j++) lineEl(bricks, 's-ice', n > 40 ? 0.5 : 1, { x1: WX0, y1: YB - j * hb, x2: WX1, y2: YB - j * hb, opacity: n > 40 ? 0.6 : 0.9 });
          pbar.setAttribute('y', (YB - hb).toFixed(2)); pbar.setAttribute('height', hb.toFixed(2));
          const o = M[mode]; setText(tt, o.t); setText(l1, o.a); setText(l2, 'one 5 GHz photon = 0.0207 meV'); setText(l3, o.c); setText(l4, o.d); setText(r1, o.r1); setText(r2, o.r2);
        }
        const hb = HH / M[mode].n, hop = hb * Math.abs(Math.sin(t * 2.6));
        pos(ph, 252, YB - 8 - hop - hb);
      }
    };
  });

  /* fig-L4-e1: a 1 Ω wire and a superconductor, each with 1 mA */
  addAnim('fig-L4-e1', () => {
    const g = $('L4e1-g'), r1 = $('L4e1-r1'), r2 = $('L4e1-r2');
    const S = stager('L4e1', 6, [4.4, 4.4, 4.6, 4.6, 6.4, 5.6], 'L4-ex1-w');
    const WX0 = 40, WX1 = 380, R = mul(11);
    txt(g, WX0, 46, 'ordinary wire, R = 1 Ω', 'lb-xs', 'start'); txt(g, WX0, 146, 'superconductor, R = 0', 'lb-xs', 'start');
    const glow = rectEl(g, 'f-heat', WX0, 62, WX1 - WX0, 36, { rx: 18, opacity: 0 });
    rectEl(g, 's-ink3', WX0, 62, WX1 - WX0, 36, { rx: 18, fill: 'none', 'stroke-width': 1.6 });
    const scW = rectEl(g, 's-ink3', WX0, 162, WX1 - WX0, 36, { rx: 18, fill: 'none', 'stroke-width': 1.6 });
    const el = []; for (let w = 0; w < 2; w++) for (let i = 0; i < 12; i++) el.push({ w, u: R(), v: R(), c: circ(g, 'f-ice', 0, 0, 3.2) });
    const sq = mk('g', {}, g); for (let i = 0; i < 7; i++) L4sq(sq, 70 + i * 48, 121, 19);
    txt(g, 210, 22, 'the same current, 1 mA, flows in both wires', 'lb-xs');
    const dayT = txt(g, 210, 226, '', 'lb-m tc-heat'), scT = txt(g, 210, 250, '', 'lb-m tc-green');
    const L = [txt(g, 545, 52, 'P = I² × R', 'lb-m tc-ink'), txt(g, 545, 82, 'I = 1 mA = 10⁻³ A', 'lb-m tc-ink'), txt(g, 545, 112, 'I² = 10⁻³ × 10⁻³ = 10⁻⁶', 'lb-m tc-ink'), txt(g, 545, 146, 'ordinary, P = 10⁻⁶ × 1 = 1 µW', 'lb-m tc-heat'), txt(g, 545, 170, 'a day, 10⁻⁶ × 86,400 = 0.086 J', 'lb-xs tc-heat'), txt(g, 545, 204, 'super, P = 10⁻⁶ × 0 = 0 W', 'lb-m tc-green')];
    const LK = [1, 2, 3, 4, 4, 5];
    const R1 = ['Two wires, each carrying 1 mA.', 'Rule (5), the heat made each second is P = I² × R.', 'In amperes, I = 1 mA = 0.001 A = 10⁻³ A.', 'Square it, I² = 10⁻³ × 10⁻³ = 10⁻⁶.', 'Ordinary wire, P = 10⁻⁶ × 1 = 1 µW.', 'Superconductor, P = 10⁻⁶ × 0 = 0 W.'];
    const R2 = ['One is ordinary metal with R = 1 Ω, the other is a superconductor. Follow the working below.', 'The same current flows in both, so only R can make a difference.', 'The electrons move at the same speed in both wires.', 'Powers of ten multiply by adding their powers, (−3) + (−3) = −6.', 'The wire glows with heat. Over one day, 86,400 s, that adds up to 0.086 J.', 'No resistance, no heat, for as long as the current flows.'];
    return {
      step(dt) { S.step(dt); el.forEach(e => { e.u = (e.u + 0.05 * dt) % 1; }); },
      draw() {
        const k = S.k, e = S.e(1);
        el.forEach(o => pos(o.c, WX0 + 16 + o.u * (WX1 - WX0 - 32), (o.w ? 166 : 66) + 6 + o.v * 24));
        L.forEach((t, i) => { const on = k >= LK[i]; show(t, on); if (on) op(t, k === LK[i] ? e : 1); });
        const hot = k >= 4;
        op(glow, hot ? 0.35 * (k === 4 ? e : 1) : 0); show(sq, hot); op(sq, hot ? (k === 4 ? e : 1) : 0);
        setText(dayT, hot ? 'after ' + (k === 4 ? Math.round(24 * S.e(5)) : 24) + ' hours, ' + (0.086 * (k === 4 ? S.e(5) : 1)).toFixed(3) + ' J of heat' : '');
        setText(scT, k === 5 ? 'superconductor, 0 J, however long it runs' : '');
        setAttr(scW, 'class', k === 5 ? 's-green' : 's-ink3'); setAttr(scW, 'stroke-width', k === 5 ? 2.6 : 1.6);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L4-e2: aluminum's gap on an energy scale, with frequencies */
  addAnim('fig-L4-e2', () => {
    const g = $('L4e2-g'), r1 = $('L4e2-r1'), r2 = $('L4e2-r2');
    const S = stager('L4e2', 6, [4.2, 4.6, 5, 5.6, 5.6, 6], 'L4-ex2-w');
    const Y = E => 236 - E * 0.5, KT = 103.41, GAP = 365.03, PH = 20.68, EG = 4.1357;
    lineEl(g, 's-ink3', 1.2, { x1: 70, y1: Y(0), x2: 70, y2: Y(400) });
    [0, 100, 200, 300, 400].forEach(v => { lineEl(g, 's-ink3', 1, { x1: 66, y1: Y(v), x2: 70, y2: Y(v) }); txt(g, 62, Y(v), v === 400 ? '400 µeV' : String(v), 'lb-m', 'end'); });
    txt(g, 20, 20, 'energy', 'lb-xs', 'start');
    lineEl(g, 's-ink3', 1.2, { x1: 370, y1: Y(0), x2: 370, y2: Y(400) });
    [20, 40, 60, 80].forEach(f => { lineEl(g, 's-ink3', 1, { x1: 370, y1: Y(f * EG), x2: 374, y2: Y(f * EG) }); txt(g, 378, Y(f * EG), f === 80 ? '80 GHz' : String(f), 'lb-m', 'start'); });
    txt(g, 370, 20, 'frequency, f = E ÷ h', 'lb-xs', 'start');
    const cA = mk('g', {}, g); rectEl(cA, 'f-heat-soft s-heat', 100, Y(KT), 50, KT * 0.5, { 'stroke-width': 1.2 }); txt(cA, 125, Y(KT) - 12, '103 µeV', 'lb-m tc-heat'); txt(cA, 125, 252, 'k × Tc', 'lb-xs');
    const cB = mk('g', {}, g), blk = [];
    for (let j = 0; j < 4; j++) { const e0 = j * KT, e1 = Math.min(GAP, (j + 1) * KT); blk.push(rectEl(cB, 'f-ice-soft s-ice', 190, Y(e1), 50, (e1 - e0) * 0.5, { 'stroke-width': 1.2 })); }
    const gapT = txt(cB, 215, Y(GAP) - 12, '0.365 meV', 'lb-m tc-ice'); txt(cB, 215, 252, 'gap 2Δ', 'lb-xs');
    const nB = txt(cB, 252, Y(GAP / 2), '3.53 blocks', 'lb-xs', 'start');
    const cC = mk('g', {}, g); rectEl(cC, 'f-gold', 280, Y(PH), 50, PH * 0.5); txt(cC, 305, Y(PH) - 12, '20.7 µeV', 'lb-m tc-gold'); txt(cC, 305, 252, '5 GHz photon', 'lb-xs');
    const fG = mk('g', {}, g); lineEl(fG, 's-ice', 1.2, { x1: 240, y1: Y(GAP), x2: 370, y2: Y(GAP), 'stroke-dasharray': '4 3' }); txt(fG, 378, Y(GAP), '88.3 GHz', 'lb-m tc-ice', 'start');
    const fP = mk('g', {}, g); lineEl(fP, 's-gold', 1.2, { x1: 330, y1: Y(PH), x2: 370, y2: Y(PH), 'stroke-dasharray': '4 3' }); txt(fP, 378, Y(PH), '5 GHz', 'lb-m tc-gold', 'start');
    const hd = txt(g, 560, 60, '', 'lb-s'), fl = txt(g, 560, 92, '', 'lb-m tc-ink'), rs = txt(g, 560, 118, '', 'lb-m tc-gold');
    const HD = ['given', 'rule (9)', 'one heat kick at Tc', 'the gap', 'as a frequency, f = 2Δ ÷ h', 'compared with the qubit'];
    const FL = ['aluminum, Tc = 1.2 K', '2Δ ≈ 3.53 × k × Tc', 'k × Tc = 8.617 × 10⁻⁵ × 1.2', '2Δ ≈ 3.53 × 1.034 × 10⁻⁴', '3.65 × 10⁻⁴ ÷ (4.1357 × 10⁻¹⁵)', '88.3 GHz ÷ 5 GHz'];
    const RS = ['qubit at 5 GHz', 'k = 8.617 × 10⁻⁵ eV per K', '= 1.034 × 10⁻⁴ eV = 103 µeV', '= 3.65 × 10⁻⁴ eV = 0.365 meV', '= 8.83 × 10¹⁰ Hz = 88.3 GHz', '= 17.7'];
    const R1 = ['Aluminum, Tc = 1.2 K.', 'Rule (9), 2Δ ≈ 3.53 × k × Tc.', 'k × Tc = 8.617 × 10⁻⁵ × 1.2 = 1.034 × 10⁻⁴ eV, which is 103 µeV.', '2Δ ≈ 3.53 × 1.034 × 10⁻⁴ = 3.65 × 10⁻⁴ eV = 0.365 meV.', 'f = 2Δ ÷ h = 8.83 × 10¹⁰ Hz = 88.3 GHz.', '88.3 GHz ÷ 5 GHz = 17.7.'];
    const R2 = ['How much energy does it take to break one of its pairs? Follow the working below.', 'k is Boltzmann’s constant in eV per kelvin, so k × Tc is one heat kick at Tc.', 'The orange bar is one heat kick at Tc, drawn to scale.', 'The gap is 3.53 of those kicks stacked up.', 'Read across to the frequency scale. A photon would need 88.3 GHz to break a pair.', 'The qubit’s photon is the thin gold bar, 17.7 times shorter than the gap.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        show(cA, k >= 2); op(cA, k === 2 ? e : 1);
        show(cB, k >= 3); blk.forEach((b, j) => op(b, k === 3 ? sm(S.t * 1.4 - j * 0.6) : 1)); op(gapT, k === 3 ? S.e(3.2) : 1); show(nB, k === 3);
        show(fG, k >= 4); op(fG, k === 4 ? e : 1);
        show(cC, k >= 5); show(fP, k >= 5); op(cC, k === 5 ? e : 1); op(fP, k === 5 ? e : 1);
        setText(hd, HD[k]); setText(fl, FL[k]); setText(rs, RS[k]); op(fl, e); op(rs, S.e(2));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L4-e3: niobium's gap, the estimate and the measured value */
  addAnim('fig-L4-e3', () => {
    const g = $('L4e3-g'), r1 = $('L4e3-r1'), r2 = $('L4e3-r2');
    const S = stager('L4e3', 6, [4.2, 4.8, 5, 5.2, 5.6, 6], 'L4-ex3-w');
    const X = E => 150 + E / 3.5 * 470, BH = 18;
    lineEl(g, 's-ink3', 1.2, { x1: X(0), y1: 236, x2: X(3.5), y2: 236 });
    [0, 1, 2, 3].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: 236, x2: X(v), y2: 240 }); txt(g, X(v), 250, v === 3 ? '3 meV' : String(v), 'lb-m'); });
    const ROW = [62, 106, 150, 194], NAME = ['k × Tc', '2Δ, BCS estimate', 'aluminum’s 2Δ', 'measured 2Δ'];
    const rows = ROW.map((y, i) => { const gr = mk('g', {}, g); txt(gr, 142, y, NAME[i], 'lb-xs', 'end'); return gr; });
    const bK = rectEl(rows[0], 'f-heat-soft s-heat', X(0), ROW[0] - BH / 2, X(0.7928) - X(0), BH, { 'stroke-width': 1.2 });
    const vK = txt(rows[0], X(0.7928) + 8, ROW[0], '0.793 meV', 'lb-m tc-heat', 'start');
    const bG = rectEl(rows[1], 'f-ice-soft s-ice', X(0), ROW[1] - BH / 2, 0, BH, { 'stroke-width': 1.2 });
    const vG = txt(rows[1], X(2.7986) + 8, ROW[1], '', 'lb-m tc-ice', 'start');
    rectEl(rows[2], 'f-violet-soft s-violet', X(0), ROW[2] - BH / 2, X(0.365) - X(0), BH, { 'stroke-width': 1.2 });
    txt(rows[2], X(0.365) + 8, ROW[2], '0.365 meV, 7.7 times smaller', 'lb-m tc-violet', 'start');
    rectEl(rows[3], 'f-green-soft s-green', X(3.0), ROW[3] - BH / 2, X(3.1) - X(3.0), BH, { 'stroke-width': 1.4 });
    txt(rows[3], X(3.1) + 8, ROW[3], '3.0 to 3.1 meV', 'lb-xs tc-green', 'start');
    const dash = lineEl(g, 's-ice', 1.2, { x1: X(2.7986), y1: ROW[1] + BH / 2, x2: X(2.7986), y2: ROW[3] + BH / 2, 'stroke-dasharray': '4 3' });
    const top = txt(g, 340, 22, '', 'lb-m tc-gold');
    const TOP = ['niobium, Tc = 9.2 K', 'k × Tc = 8.617 × 10⁻⁵ × 9.2 = 7.93 × 10⁻⁴ eV', '2Δ ≈ 3.53 × 7.93 × 10⁻⁴ = 2.80 × 10⁻³ eV', 'f = 2.80 × 10⁻³ ÷ (4.1357 × 10⁻¹⁵) = 6.77 × 10¹¹ Hz', '2.80 ÷ 0.365 = 7.7, and 9.2 ÷ 1.2 = 7.7', 'measured about 3.0 to 3.1 meV, Δ ≈ 1.5 meV'];
    const R1 = ['Niobium, Tc = 9.2 K.', 'k × Tc = 8.617 × 10⁻⁵ × 9.2 = 7.93 × 10⁻⁴ eV.', '2Δ ≈ 3.53 × 7.93 × 10⁻⁴ = 2.80 × 10⁻³ eV = 2.80 meV.', 'f = 2Δ ÷ h = 6.77 × 10¹¹ Hz, about 680 GHz.', 'Aluminum’s gap is 7.7 times smaller, just as its Tc is 7.7 times lower.', 'Measured, niobium’s gap is about 3.0 to 3.1 meV, roughly a tenth more than the estimate.'];
    const R2 = ['Same rule, a metal whose Tc is almost eight times higher.', 'One heat kick at niobium’s Tc, about 0.8 meV.', 'The estimate is 3.53 of those kicks, 2.80 meV.', 'That is 677 GHz, 135 times the qubit’s 5 GHz.', 'Rule (9) is 3.53 k times Tc for every metal, so the gaps keep the same ratio as the Tc values.', 'Its pairs are bound a little more strongly than the simple BCS estimate says, so its gap ratio is about 3.8 to 3.9 in place of 3.53.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        rows.forEach((r, i) => { const on = i === 0 ? k >= 1 : i === 1 ? k >= 2 : i === 2 ? k >= 4 : k >= 5; show(r, on); });
        op(rows[0], k === 1 ? e : 1); op(vK, k === 1 ? S.e(2) : 1);
        bG.setAttribute('width', ((X(2.7986) - X(0)) * (k === 2 ? e : 1)).toFixed(1));
        setText(vG, k >= 3 ? '2.80 meV = 677 GHz' : '2.80 meV'); op(vG, k === 2 ? S.e(2) : 1);
        op(rows[2], k === 4 ? e : 1); op(rows[3], k === 5 ? e : 1);
        show(dash, k === 5); op(dash, e);
        setText(top, TOP[k]); op(top, S.e(0.8));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L4-m": {"steps": [[2, 2], [2, 80], [80, 160], [160, 240]], "acts": [{"turn": "L4m-T", "at": 0, "to": 2, "goal": 2.6}, {"turn": "L4m-T", "at": 81, "to": 110, "goal": 1.3}, {"turn": "L4m-T", "at": 161, "to": 184, "goal": 0.6}]},
    "fig-L4-s5": {"steps": [[2, 2], [2, 60], [60, 120], [120, 180]], "acts": [{"press": "L4s5-b0", "at": 0}, {"turn": "L4s5-i", "at": 0, "to": 2, "goal": 1.0}, {"turn": "L4s5-i", "at": 3, "to": 26, "goal": 2.0}, {"turn": "L4s5-i", "at": 61, "to": 84, "goal": 3.0}, {"press": "L4s5-b1", "at": 121}]},
    "fig-L4-s10": {"steps": [[79, 79], [80, 125], [172, 237], [280, 393], [409, 537]]},
    "fig-L4-s15": {"steps": [[0, 0], [0, 116], [116, 220]], "acts": [{"press": "L4s15-b0", "at": 0}, {"press": "L4s15-b1", "at": 117}]},
    "fig-L4-e1": {"steps": [[87, 87], [88, 175], [176, 267], [268, 359], [360, 487], [488, 599]]},
    "fig-L4-e2": {"steps": [[83, 83], [84, 124], [176, 217], [276, 341], [389, 429], [501, 542]]},
    "fig-L4-e3": {"steps": [[83, 83], [84, 124], [180, 221], [280, 309], [385, 413], [497, 526]]}
  });
})();
