// The drawings of lesson 6, "The circuit is an electrical pendulum". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, EV, H, TAU, arrowEl, axes, circ, clamp, clear, lerp, line, lineEl, mk, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, show, sig, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L6curve = (x0, x1, f) => { const pts = []; for (let x = x0; x <= x1 + 0.01; x += 2) pts.push([x, f(x)]); return pathOf(pts); };
  const L6f = (Lh, Cf) => 1 / (TAU * Math.sqrt(Lh * 1e-9 * Cf * 1e-15)); // Hz, from nH and fF
  // SVG text with raised parts: a part that starts with ^ is raised
  const L6parts = (t, parts, fs) => {
    const key = parts.join('|');
    if (t.L6k === key) return;
    t.L6k = key; clear(t);
    let up = false; const sh = Math.round(fs * 0.42);
    parts.forEach(p => {
      const sup = p[0] === '^', s = sup ? p.slice(1) : p;
      const ts = mk('tspan', {}, t);
      if (sup) ts.setAttribute('font-size', (fs * 0.72).toFixed(1));
      if (sup !== up) { ts.setAttribute('dy', sup ? -sh : sh); up = sup; }
      ts.textContent = s;
    });
  };
  const L6tx = (g, x, y, parts, cls, anchor, fs) => { const t = txt(g, x, y, '', cls, anchor); L6parts(t, parts, fs || 12.5); return t; };
  // an LC loop: plates centered at px with the top plate at py, a coil of `loops` bumps at x = cx, wire from y = top to y = bot
  const L6circ = (g, o) => {
    const { px, py, gap, pw, cx, top, bot, loops, lh, nd } = o;
    const c0 = (top + bot) / 2 - loops * lh / 2;
    let d = `M${px} ${py} V${top} H${cx} V${c0}`;
    for (let i = 0; i < loops; i++) d += ` a${lh / 2} ${lh / 2} 0 0 1 0 ${lh}`;
    d += ` V${bot} H${px} V${py + gap}`;
    const wire = pathEl(g, 's-ink2', 1.6, { d });
    const fld = mk('g', {}, g);
    const nf = Math.max(2, Math.round(pw / 16));
    for (let i = 0; i < nf; i++) { const x = px - pw / 2 + pw * (i + 0.5) / nf; if (Math.abs(x - px) > 3) lineEl(fld, 's-heat', 1.5, { x1: x, y1: py + 4, x2: x, y2: py + gap - 4 }); }
    lineEl(g, 's-ink', 3, { x1: px - pw / 2, y1: py, x2: px + pw / 2, y2: py, 'stroke-linecap': 'round' });
    lineEl(g, 's-ink', 3, { x1: px - pw / 2, y1: py + gap, x2: px + pw / 2, y2: py + gap, 'stroke-linecap': 'round' });
    const ns = Math.max(2, Math.round(pw / 14)), tops = [], bots = [];
    for (let i = 0; i < ns; i++) { const x = px - pw / 2 + pw * (i + 0.5) / ns; if (Math.abs(x - px) < 5) continue; tops.push(txt(g, x, py - 10, '+', 'lb-m tc-heat')); bots.push(txt(g, x, py + gap + 10, '−', 'lb-m tc-ice')); }
    const mid = (top + bot) / 2;
    const rings = mk('g', {}, g);
    mk('ellipse', { class: 's-ice', fill: 'none', 'stroke-width': 1.1, cx: cx + lh / 4, cy: mid, rx: lh * 1.1, ry: loops * lh * 0.62 }, rings);
    mk('ellipse', { class: 's-ice', fill: 'none', 'stroke-width': 1.1, cx: cx + lh / 4, cy: mid, rx: lh * 1.6, ry: loops * lh * 0.72 }, rings);
    const L = wire.getTotalLength(), dg = mk('g', {}, g), dots = [], N = nd || 22, D = o.D || 20;
    for (let k = 0; k < N; k++) dots.push({ s0: 28 + k * (L - 56) / (N - 1), c: circ(dg, 'f-ink2', 0, 0, 2.6) });
    return {
      set(qn, In) {
        dots.forEach(p => { const pt = wire.getPointAtLength(clamp(p.s0 + D * qn, 0, L)); p.c.setAttribute('cx', pt.x.toFixed(1)); p.c.setAttribute('cy', pt.y.toFixed(1)); });
        const pos = qn >= 0, a = Math.abs(qn);
        tops.forEach(t => { setText(t, pos ? '+' : '−'); setAttr(t, 'class', 'lb-m ' + (pos ? 'tc-heat' : 'tc-ice')); op(t, a); });
        bots.forEach(t => { setText(t, pos ? '−' : '+'); setAttr(t, 'class', 'lb-m ' + (pos ? 'tc-ice' : 'tc-heat')); op(t, a); });
        op(fld, qn * qn); op(rings, In * In);
      }
    };
  };
  const L6r3 = v => String(sig(v, 3));

  /* fig-L6-m: the LC circuit and a pendulum, sliders for L and C */
  addAnim('fig-L6-m', () => {
    const g = $('L6m-g'), sL = $('L6m-L'), sC = $('L6m-C'), oL = $('L6m-Lo'), oC = $('L6m-Co'), r1 = $('L6m-r1'), r2 = $('L6m-r2');
    txt(g, 170, 20, 'coil and capacitor', 'lb-s'); txt(g, 520, 20, 'pendulum', 'lb-s');
    const C = L6circ(g, { px: 90, py: 112, gap: 36, pw: 68, cx: 250, top: 48, bot: 214, loops: 6, lh: 20, nd: 24, D: 22 });
    txt(g, 132, 130, 'capacitor C', 'lb', 'start');
    txt(g, 300, 130, 'coil L', 'lb', 'start');
    // pendulum
    const PX = 520, PY = 44, RL = 150, TH = 0.5;
    lineEl(g, 's-ink2', 3, { x1: PX - 40, y1: PY - 2, x2: PX + 40, y2: PY - 2, 'stroke-linecap': 'round' });
    pathEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4', d: `M${(PX - RL * Math.sin(TH)).toFixed(1)} ${(PY + RL * Math.cos(TH)).toFixed(1)} A${RL} ${RL} 0 0 0 ${(PX + RL * Math.sin(TH)).toFixed(1)} ${(PY + RL * Math.cos(TH)).toFixed(1)}` });
    const rod = lineEl(g, 's-ink2', 1.6), bob = circ(g, 'f-dot', PX, PY + RL, 15);
    // energy bars
    const BX = 220, BW = 420;
    txt(g, 30, 248, 'in the capacitor, q² ÷ 2C', 'lb', 'start'); txt(g, 30, 274, 'in the coil, ½LI²', 'lb', 'start');
    rectEl(g, 'track', BX, 242, BW, 12, { rx: 3 }); rectEl(g, 'track', BX, 268, BW, 12, { rx: 3 });
    const bC = rectEl(g, 'f-heat', BX, 242, BW, 12, { rx: 3 }), bL = rectEl(g, 'f-ice', BX, 268, 0, 12, { rx: 3 });
    const demoList = [[10, 100], [10, 400], [40, 100], [3, 50], [10, 100], [20, 200]];
    let th = 0, demo = !reduceMotion, di = 0, dd = 0, Ls = 10, Cs = 100;
    [sL, sC].forEach(el => el.addEventListener('input', () => { demo = false; }));
    return {
      step(dt) {
        if (demo) {
          dd += dt;
          if (dd > 5.5) { dd = 0; di = (di + 1) % demoList.length; }
          const [tl, tc] = demoList[di];
          Ls += (tl - Ls) * Math.min(1, dt * 3); Cs += (tc - Cs) * Math.min(1, dt * 3);
          sL.value = String(Math.round(Ls)); sC.value = String(5 * Math.round(Cs / 5));
        }
        const f = L6f(Number(sL.value), Number(sC.value));
        th += TAU * f / 1e10 * dt;
      },
      draw() {
        const Lh = Number(sL.value), Cf = Number(sC.value), f = L6f(Lh, Cf);
        setText(oL, Lh + ' nH'); setText(oC, Cf + ' fF');
        const q = Math.cos(th), I = -Math.sin(th);
        C.set(q, I);
        const a = TH * q, bx = PX + RL * Math.sin(a), by = PY + RL * Math.cos(a);
        line(rod, PX, PY, bx, by); pos(bob, bx, by);
        setAttr(bC, 'width', (BW * q * q).toFixed(1)); setAttr(bL, 'width', (BW * I * I).toFixed(1));
        setText(r1, 'L = ' + Lh + ' nH and C = ' + Cf + ' fF ring at f = ' + (f / 1e9).toFixed(2) + ' GHz, one swing every ' + L6r3(1e9 / f) + ' ns.');
        setText(r2, q * q > 0.85 ? 'The capacitor is full and no current flows, like the pendulum at the top of its swing.' : I * I > 0.85 ? 'The capacitor is empty and the current is at its biggest, like the pendulum at the bottom of its swing.' : 'Energy is moving between the capacitor and the coil. The two bars always add up to the same total.');
      }
    };
  });

  /* fig-L6-s1: a capacitor's voltage grows with its charge, a coil pushes back on changes */
  addAnim('fig-L6-s1', () => {
    const g = $('L6s1-g'), r1 = $('L6s1-r1'), r2 = $('L6s1-r2'), btns = [$('L6s1-b0'), $('L6s1-b1')];
    const cg = mk('g', {}, g), lg = mk('g', {}, g);
    // capacitor view
    lineEl(cg, 's-ink', 3, { x1: 50, y1: 92, x2: 210, y2: 92, 'stroke-linecap': 'round' });
    lineEl(cg, 's-ink', 3, { x1: 50, y1: 152, x2: 210, y2: 152, 'stroke-linecap': 'round' });
    txt(cg, 130, 202, 'C = 50 fF', 'lb-xs');
    const plus = [], mins = [];
    for (let i = 0; i < 6; i++) { plus.push(txt(cg, 62 + i * 27, 80, '+', 'lb-s tc-heat')); mins.push(txt(cg, 62 + i * 27, 165, '−', 'lb-s tc-ice')); }
    const qT = txt(cg, 130, 118, '', 'lb-m tc-ink'), vT = txt(cg, 130, 138, '', 'lb-m tc-gold');
    const X = n => 320 + n * 50, Y = v => 200 - v * 7.5;
    axes(cg, { x0: 320, x1: 640, y0: 200, y1: 40, xly: 228, X, Y, xt: [0, 1, 2, 3, 4, 5, 6].map(n => [n, String(n)]), yt: [0, 5, 10, 15, 20].map(v => [v, String(v)]), xl: 'charge q, in electrons', yl: 'voltage V, in µV' });
    const ln = lineEl(cg, 's-gold', 2, { x1: X(0), y1: Y(0), x2: X(6), y2: Y(6 * 3.204), 'stroke-dasharray': '5 4' });
    const pts = [1, 2, 3, 4, 5, 6].map(n => circ(cg, 'f-gold s-ink', X(n), Y(n * 3.204), 5, { 'stroke-width': 1 }));
    // coil view
    let cd = 'M40 120 H70';
    for (let i = 0; i < 5; i++) cd += ' a12 12 0 0 1 24 0';
    cd += ' H230';
    pathEl(lg, 's-ink2', 2.2, { d: cd });
    txt(lg, 135, 134, 'coil L', 'lb-xs');
    const cur = arrowEl(lg, 'ice', 2.4, 10), push = arrowEl(lg, 'heat', 2.4, 10);
    const curT = txt(lg, 135, 78, '', 'lb-xs tc-ice'), pushT = txt(lg, 135, 178, '', 'lb-xs tc-heat');
    const GX0 = 320, GX1 = 640, TX = u => GX0 + u * (GX1 - GX0);
    const Iu = u => (u < 0.25 ? u / 0.25 : u < 0.5 ? 1 : u < 0.75 ? 1 - (u - 0.5) / 0.25 : 0);
    const Vu = u => (u < 0.25 ? 1 : u < 0.5 ? 0 : u < 0.75 ? -1 : 0);
    lineEl(lg, 's-ink3', 1, { x1: GX0, y1: 96, x2: GX1, y2: 96 }); lineEl(lg, 's-ink3', 1, { x1: GX0, y1: 36, x2: GX0, y2: 96 });
    lineEl(lg, 's-ink3', 1, { x1: GX0, y1: 170, x2: GX1, y2: 170 }); lineEl(lg, 's-ink3', 1, { x1: GX0, y1: 132, x2: GX0, y2: 206 });
    txt(lg, GX0 + 6, 28, 'current I', 'lb-xs tc-ice', 'start');
    txt(lg, GX0 + 6, 122, 'push back V = L × δI ÷ δt', 'lb-xs tc-heat', 'start');
    const pI = [], pV = [];
    for (let i = 0; i <= 160; i++) { const u = i / 160; pI.push([TX(u), 96 - 52 * Iu(u)]); pV.push([TX(u), 170 - 30 * Vu(u)]); }
    pathEl(lg, 's-ice', 2.4, { d: pathOf(pI) }); pathEl(lg, 's-heat', 2.4, { d: pathOf(pV) });
    ['rising', 'steady', 'falling', 'off'].forEach((s, i) => txt(lg, TX(0.125 + 0.25 * i), 222, s, 'lb-xs'));
    const cursor = lineEl(lg, 's-ink', 1.2, { y1: 36, y2: 208, 'stroke-dasharray': '3 3' });
    const dI = circ(lg, 'f-ice', 0, 0, 5), dV = circ(lg, 'f-heat', 0, 0, 5);
    let mode = 0, t = 0, demo = !reduceMotion, dm = 0;
    const setMode = k => { mode = k; pressed(btns, k); t = 0; };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const fixed = reduceMotion;
    return {
      step(dt) { t += dt; if (demo) { dm += dt; if (dm > 8) { dm = 0; setMode(1 - mode); } } },
      draw() {
        show(cg, mode === 0); show(lg, mode === 1);
        if (mode === 0) {
          const n = fixed ? 3 : Math.min(6, Math.floor(t / 0.9)), m = n === 0 ? 0 : n;
          plus.forEach((p, i) => show(p, i < m)); mins.forEach((p, i) => show(p, i < m));
          pts.forEach((p, i) => show(p, i < m));
          op(ln, m >= 2 ? 1 : 0);
          setText(qT, 'q = ' + m + (m === 1 ? ' electron' : ' electrons'));
          setText(vT, 'V = ' + (m * 3.2).toFixed(1) + ' µV');
          if (t > 7.2) t = 0;
          setText(r1, 'Each extra charge raises the voltage by the same step.');
          setText(r2, 'So voltage against charge is a straight line, V = q ÷ C. Here C = 50 fF, so each electron adds 3.2 µV.');
        } else {
          const u = fixed ? 0.15 : (t / 6) % 1, iv = Iu(u), vv = Vu(u);
          line(cursor, TX(u), 36, TX(u), 208);
          pos(dI, TX(u), 96 - 52 * iv); pos(dV, TX(u), 170 - 30 * vv);
          show(cur.g, iv > 0.02); cur.set(80, 96, 80 + 140 * iv, 96);
          show(push.g, vv !== 0); if (vv > 0) push.set(220, 158, 110, 158); else if (vv < 0) push.set(110, 158, 220, 158);
          setText(curT, iv > 0.02 ? 'current flows' : 'no current');
          setText(pushT, vv > 0 ? 'push back against the rise' : vv < 0 ? 'push to keep it going' : 'no push');
          setText(r1, 'The coil pushes back only while the current is changing.');
          setText(r2, vv > 0 ? 'The current is rising, so the coil pushes against it. A faster rise would mean a bigger push.' : vv < 0 ? 'The current is falling, so the coil pushes the other way, trying to keep it going.' : iv > 0.02 ? 'The current is steady, so δI = 0 and the push back is 0.' : 'No current and no change, so no push.');
        }
      }
    };
  });

  /* fig-L6-s3: the energies as areas under straight lines */
  addAnim('fig-L6-s3', () => {
    const g = $('L6s3-g'), r1 = $('L6s3-r1'), r2 = $('L6s3-r2');
    const S = stager('L6s3', 6, [4.4, 5.6, 5.6, 4.4, 5.6, 5.6]);
    const X0 = 80, X1 = 380, Y0 = 210, Y1 = 52;
    lineEl(g, 's-ink3', 1.2, { x1: X0, y1: Y0, x2: X1 + 20, y2: Y0 }); lineEl(g, 's-ink3', 1.2, { x1: X0, y1: Y0, x2: X0, y2: 36 });
    const xl = txt(g, (X0 + X1) / 2, Y0 + 28, '', 'lb-xs'), yl = txt(g, X0 + 6, 28, '', 'lb-xs', 'start');
    const xe = txt(g, X1, Y0 + 14, '', 'lb-m tc-ink'), ye = txt(g, X0 - 8, Y1, '', 'lb-m tc-ink', 'end');
    lineEl(g, 's-ink3', 1, { x1: X1, y1: Y0, x2: X1, y2: Y0 + 4 }); lineEl(g, 's-ink3', 1, { x1: X0 - 4, y1: Y1, x2: X0, y2: Y1 });
    lineEl(g, 's-line', 1, { x1: X1, y1: Y1, x2: X1, y2: Y0, 'stroke-dasharray': '3 4' }); lineEl(g, 's-line', 1, { x1: X0, y1: Y1, x2: X1, y2: Y1, 'stroke-dasharray': '3 4' });
    const strips = mk('g', {}, g);
    const tri = mk('path', { class: 'f-gold-soft', d: `M${X0} ${Y0} L${X1} ${Y1} L${X1} ${Y0} Z` }, g);
    const lineE = lineEl(g, 's-gold', 3, { x1: X0, y1: Y0, x2: X1, y2: Y1, 'stroke-linecap': 'round' });
    const lineT = txt(g, 250, 104, '', 'lb-s tc-gold', 'end');
    const t1 = L6tx(g, 430, 92, [''], 'lb-s', 'start', 14), t2 = L6tx(g, 430, 122, [''], 'lb-mth', 'start', 15), t3 = txt(g, 430, 150, '', 'lb-xs', 'start');
    const T1 = [['voltage grows with charge'], ['one bit costs V × δq'], ['the strips fill a triangle'], ['L × I grows with I'], ['one rise costs LI × δI'], ['the strips fill a triangle']];
    const T2 = [['V = q ÷ C'], ['a thin strip under the line'], ['½ × Q × Q ÷ C = Q', '^2', ' ÷ 2C'], ['L × I against I'], ['another thin strip'], ['½ × I × LI = ½LI', '^2']];
    const T3 = ['from 0 up to Q ÷ C', 'height V, width δq', 'half of base times height', 'from 0 up to LI', 'height LI, width δI', 'half of base times height'];
    const R1 = ['For a capacitor, the voltage grows in a straight line with the charge.', 'Carrying one small bit of charge δq across costs V × δq.', 'Thinner and thinner strips fill the triangle under the line.', 'For a coil, draw L × I against the current I.', 'Raising the current by a small δI costs L × I × δI.', 'The strips fill a triangle again.'];
    const R2 = ['V = q ÷ C, from 0 when empty up to Q ÷ C when it holds Q.', 'That is a thin strip under the line, V tall and δq wide. The bits get dearer as the voltage grows.', 'Its area is half of base times height, ½ × Q × Q ÷ C = Q² ÷ 2C. That is equation (3).', 'It is a straight line too, from 0 up to L × I when the current reaches I.', 'Each strip is L × I tall and δI wide, the energy for one small rise.', 'Its area is ½ × I × LI = ½LI². That is equation (4).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, coil = k >= 3, kk = k % 3, e = S.e(1);
        setText(xl, coil ? 'current I' : 'charge q'); setText(yl, coil ? 'L times current, L × I' : 'voltage V');
        setText(xe, coil ? 'I' : 'Q'); setText(ye, coil ? 'LI' : 'Q ÷ C');
        setText(lineT, coil ? 'L × I' : 'V = q ÷ C');
        clear(strips);
        if (kk >= 1) {
          const n = kk === 1 ? 8 : Math.round(lerp(8, 40, e)), w = (X1 - X0) / n;
          const shownN = kk === 1 ? Math.max(1, Math.ceil(n * Math.min(1, S.t / 3.2 + 0.001))) : n;
          for (let i = 0; i < shownN; i++) { const xm = X0 + (i + 0.5) * w, h = (Y0 - Y1) * (i + 0.5) / n; rectEl(strips, i === shownN - 1 && kk === 1 ? 'f-heat-soft s-heat' : 'f-ice-soft s-ice', xm - w / 2, Y0 - h, w, h, { 'stroke-width': n > 20 ? 0.4 : 1 }); }
        }
        op(strips, kk === 2 ? 1 - 0.7 * e : 1);
        show(tri, kk === 2); op(tri, e);
        L6parts(t1, T1[k], 14); L6parts(t2, T2[k], 15); setText(t3, T3[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-s6: the swing is a point going round a wheel */
  addAnim('fig-L6-s6', () => {
    const g = $('L6s6-g'), r1 = $('L6s6-r1'), r2 = $('L6s6-r2');
    const S = stager('L6s6', 5, [4.4, 6, 5.2, 5.2, 6]);
    const CX = 122, CY = 128, R = 80, GX0 = 250, GX1 = 630, GW = GX1 - GX0;
    const rim = circ(g, 's-ink3', CX, CY, R, { fill: 'none', 'stroke-width': 1.4 });
    circ(g, 'f-ink2', CX, CY, 3);
    txt(g, CX, 28, 'wheel of radius Q', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: GX0, y1: CY, x2: GX1 + 8, y2: CY });
    lineEl(g, 's-ink3', 1, { x1: GX0, y1: CY - R - 6, x2: GX0, y2: CY + R + 6 });
    txt(g, GX0 - 6, CY - R, 'Q', 'lb-m', 'end'); txt(g, GX0 - 6, CY, '0', 'lb-m', 'end'); txt(g, GX0 - 6, CY + R, '−Q', 'lb-m', 'end');
    txt(g, GX0 + 6, CY - R - 14, 'charge q, the point’s height', 'lb-xs', 'start');
    ['start', '¼ turn', '½ turn', '¾ turn', '1 turn'].forEach((s, i) => { const x = GX0 + GW * i / 4; lineEl(g, 's-ink3', 1, { x1: x, y1: CY - 3, x2: x, y2: CY + 3 }); txt(g, x, CY + R + 20, s, 'lb-xs'); });
    const trace = pathEl(g, 's-gold', 2.4);
    const spoke = lineEl(g, 's-ink2', 1.6), link = lineEl(g, 's-line', 1.2, { 'stroke-dasharray': '3 4' });
    const pt = circ(g, 'f-gold s-ink', 0, 0, 7, { 'stroke-width': 1 }), gp = circ(g, 'f-gold', 0, 0, 4.5);
    const ghost = circ(g, 's-gold', CX, CY - R, 7, { fill: 'none', 'stroke-width': 1.6, 'stroke-dasharray': '2 2' });
    const sp = arrowEl(g, 'ice', 2.4, 10), spT = txt(g, CX, CY + 34, '', 'lb-xs tc-ice');
    const eq = L6tx(g, 545, 30, [''], 'lb-mth', 'middle', 15);
    // small energy bars, bottom left
    txt(g, 24, 229, 'in C', 'lb-xs', 'start'); txt(g, 24, 246, 'in L', 'lb-xs', 'start');
    rectEl(g, 'track', 56, 224, 150, 10, { rx: 3 }); rectEl(g, 'track', 56, 241, 150, 10, { rx: 3 });
    const bC = rectEl(g, 'f-heat', 56, 224, 150, 10, { rx: 3 }), bL = rectEl(g, 'f-ice', 56, 241, 0, 10, { rx: 3 });
    const P = th => [CX + R * Math.sin(th), CY - R * Math.cos(th)];
    const tracePts = th1 => { const pts = []; const n = Math.max(2, Math.round(80 * th1 / TAU)); for (let i = 0; i <= n; i++) { const th = th1 * i / n; pts.push([GX0 + GW * th / TAU, CY - R * Math.cos(th)]); } return pathOf(pts); };
    const R1 = ['The point starts at the top of a wheel of radius Q.', 'As the wheel turns, the height traces q = Q cos(2πft).', 'The point walks once round the rim, 2πQ, in every turn.', 'At the side of the wheel the point moves straight down.', 'All the energy starts in the capacitor, and a quarter turn later it is all in the coil.'];
    const R2 = ['Its height is the charge on the top plate, so q = Q and the capacitor is full.', 'A quarter turn brings the height to 0, and half a turn brings it to −Q. One full turn brings it back to Q.', 'It makes f turns each second, so its speed is 2πQ × f.', 'Its height, the charge, changes at the full speed, so the current is at its biggest, 2πfQ. The capacitor is empty, q = 0.', 'No energy is lost, so Q² ÷ 2C = ½L(2πfQ)², which is equation (8).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        const th = k === 0 ? 0 : k === 1 ? TAU * clamp(S.t / 5.4, 0, 1) : k === 2 ? 0.7 : k === 3 ? lerp(0.7, Math.PI / 2, S.e(1)) : Math.PI / 2;
        const [x, y] = P(th);
        line(spoke, CX, CY, x, y); pos(pt, x, y);
        const gx = GX0 + GW * (k === 1 ? th : th) / TAU;
        line(link, x, y, gx, y); pos(gp, gx, y);
        trace.setAttribute('d', k === 1 ? tracePts(Math.max(0.01, th)) : tracePts(TAU));
        op(trace, k === 1 ? 1 : 0.35);
        const q = Math.cos(th), I = Math.sin(th);
        setAttr(bC, 'width', (150 * q * q).toFixed(1)); setAttr(bL, 'width', (150 * I * I).toFixed(1));
        setAttr(rim, 'class', k === 2 ? 's-ice' : 's-ink3'); setAttr(rim, 'stroke-width', k === 2 ? 2.6 : 1.4);
        const spOn = k >= 2;
        show(sp.g, spOn); show(spT, spOn);
        if (spOn) {
          const tx = Math.cos(th), ty = Math.sin(th), Ls = 48;
          sp.set(x, y, x + Ls * tx, y + Ls * ty);
          setText(spT, k === 2 ? 'speed 2πQ × f' : 'biggest current');
        }
        show(ghost, k === 4);
        L6parts(eq, k === 4 ? ['Q', '^2', ' ÷ 2C = ½L(2πfQ)', '^2'] : k === 3 ? ['q = 0, biggest I = 2πfQ'] : k === 0 ? ['q = Q, I = 0'] : [''], 15);
        op(eq, k === 0 || k >= 3 ? e : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-s13: an even ladder lets one pulse climb every rung */
  addAnim('fig-L6-s13', () => {
    const g = $('L6s13-g'), r1 = $('L6s13-r1'), r2 = $('L6s13-r2');
    const S = stager('L6s13', 5, [4.4, 4.6, 4.8, 5.6, 7]);
    const left = mk('g', {}, g), right = mk('g', {}, g);
    const CX = 170, Y0 = 236, STEP = 40, Yn = n => Y0 - STEP * (n + 0.5), c = (STEP * 4.5) / (84 * 84);
    txt(left, CX, 16, 'coil and capacitor', 'lb-s');
    pathEl(left, 's-ink3', 1.4, { d: L6curve(CX - 90, CX + 90, x => Y0 - c * (x - CX) * (x - CX)) });
    lineEl(left, 's-ink3', 1, { x1: CX - 100, y1: Y0, x2: CX + 100, y2: Y0 });
    const rung = [];
    for (let n = 0; n < 5; n++) { const y = Yn(n), hw = Math.sqrt(STEP * (n + 0.5) / c); rung.push(lineEl(left, 's-dot', 3, { x1: CX - hw, y1: y, x2: CX + hw, y2: y, 'stroke-linecap': 'round' })); txt(left, CX - hw - 10, y, String(n), 'lb-m', 'end'); }
    for (let n = 0; n < 4; n++) txt(left, CX + 104, (Yn(n) + Yn(n + 1)) / 2, 'hf', 'lb-m tc-ink', 'start');
    const ball = circ(left, 'f-gold s-ink', CX, Yn(0) - 9, 8, { 'stroke-width': 1 });
    const pulse = pathEl(left, 's-violet', 2.2), pT = txt(left, 0, 0, 'pulse at f', 'lb-xs tc-violet', 'start');
    const bad = txt(left, CX + 230, 140, '', 'lb-s tc-heat', 'start');
    // the uneven ladder, a preview of Lesson 7
    const RX = 500, A = 150, W = 50, EU = [20, 60, 94, 122];
    txt(right, RX, 16, 'with a junction (Lesson 7)', 'lb-s');
    pathEl(right, 's-ink3', 1.4, { d: L6curve(RX - 76, RX + 76, x => Y0 - A * (1 - Math.cos((x - RX) / W))) });
    lineEl(right, 's-ink3', 1, { x1: RX - 90, y1: Y0, x2: RX + 90, y2: Y0 });
    EU.forEach((E, n) => { const hw = W * Math.acos(1 - E / A); lineEl(right, n < 2 ? 's-green' : 's-dot', 3, { x1: RX - hw, y1: Y0 - E, x2: RX + hw, y2: Y0 - E, 'stroke-linecap': 'round' }); txt(right, RX - hw - 10, Y0 - E, String(n), 'lb-m', 'end'); });
    const rball = circ(right, 'f-gold s-ink', RX, Y0 - EU[1] - 9, 8, { 'stroke-width': 1 });
    txt(right, RX + 84, Y0 - (EU[0] + EU[1]) / 2, 'fits', 'lb-xs tc-green', 'start');
    txt(right, RX + 84, Y0 - (EU[1] + EU[2]) / 2, 'too small, ✘', 'lb-xs tc-heat', 'start');
    const wig = (x0, y, len) => L6curve(x0, x0 + len, x => y - 5 * Math.sin((x - x0) / len * TAU * 3));
    const R1 = ['The circuit’s energy ladder has rungs (n + ½)hf, all hf apart.', 'A pulse at f fits the gap from 0 to 1, and lifts the ball to 1.', 'The same pulse also fits the gap from 1 to 2.', 'It fits the gap from 2 to 3 as well, and the one from 3 to 4.', 'With uneven rungs the second gap is smaller.'];
    const R2 = ['The gold ball is the circuit, sitting on the bottom rung, 0.', 'That is the flip we want, from 0 to 1.', 'The gap is hf again, so the ball is lifted to 2. The circuit has left the two rungs we wanted ✘', 'Every gap is the same, so nothing stops the climb. The pulse just makes the swing bigger and bigger.', 'A pulse that fits 0 to 1 is too big for 1 to 2, so the circuit stays on 0 or 1. Lesson 7 builds this ladder with a Josephson junction.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        let n0 = 0, n1 = 0;
        if (k === 1) { n0 = 0; n1 = 1; } else if (k === 2) { n0 = 1; n1 = 2; } else if (k === 3) { n0 = 2; n1 = 4; } else if (k === 4) { n0 = 4; n1 = 4; }
        const nn = k === 3 ? lerp(2, 4, S.e(3)) : lerp(n0, n1, e);
        pos(ball, CX, Yn(0) + (Yn(1) - Yn(0)) * nn - 9);
        rung.forEach((r, i) => setAttr(r, 'class', i <= Math.round(nn) && k >= 1 ? (i <= 1 ? 's-green' : 's-heat') : 's-dot'));
        const pOn = k >= 1 && k <= 3, gn = k === 3 ? Math.min(3, Math.floor(nn)) : n0;
        show(pulse, pOn); show(pT, pOn);
        if (pOn) { const y = (Yn(gn) + Yn(gn + 1)) / 2; pulse.setAttribute('d', wig(CX + 136, y, 60)); pT.setAttribute('x', CX + 136); pT.setAttribute('y', (y - 16).toFixed(1)); op(pulse, 1 - 0.6 * e); }
        setText(bad, k === 2 || k === 3 ? 'out of control ✘' : '');
        op(left, k === 4 ? 0.4 : 1);
        show(right, k === 4); op(right, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-e1: L = 10 nH and C = 100 fF ring at 5.03 GHz */
  addAnim('fig-L6-e1', () => {
    const g = $('L6e1-g'), r1 = $('L6e1-r1'), r2 = $('L6e1-r2');
    const S = stager('L6e1', 7, [4.2, 4.6, 4.6, 4.8, 4.8, 5, 5.4], 'L6-ex1-w');
    const C = L6circ(g, { px: 74, py: 104, gap: 30, pw: 56, cx: 190, top: 50, bot: 196, loops: 5, lh: 18, nd: 18, D: 16 });
    txt(g, 74, 214, 'C = 100 fF', 'lb-m tc-ink'); txt(g, 214, 214, 'L = 10 nH', 'lb-m tc-ink');
    const LN = [['L = 10', '^−8', ' H,  C = 10', '^−13', ' F'], ['LC = 10', '^−8', ' × 10', '^−13', ' = 10', '^−21', ' s', '^2'], ['√(LC) = √10 × 10', '^−11', ' = 3.162 × 10', '^−11', ' s'], ['2π√(LC) = 1.987 × 10', '^−10', ' s, one swing'], ['f = 1 ÷ (1.987 × 10', '^−10', ') = 5.03 × 10', '^9', ' Hz'], ['(2πf)', '^2', ' = 1.00 × 10', '^21', ' = 1 ÷ LC ✔']];
    const lines = LN.map((p, i) => L6tx(g, 290, 44 + i * 30, p, 'lb-m', 'start', 12.5));
    const big = txt(g, 470, 236, '', 'lb-xl');
    const R1 = ['A 10 nH coil and a 100 fF capacitor in a loop.', 'L = 10 × 10⁻⁹ = 10⁻⁸ H and C = 100 × 10⁻¹⁵ = 10⁻¹³ F.', 'LC = 10⁻⁸ × 10⁻¹³ = 10⁻²¹ s².', '√(LC) = √(10 × 10⁻²²) = 3.162 × 10⁻¹¹ s.', '2π√(LC) = 6.283 × 3.162 × 10⁻¹¹ = 1.987 × 10⁻¹⁰ s.', 'f = 1 ÷ (1.987 × 10⁻¹⁰) = 5.03 × 10⁹ Hz = 5.03 GHz.', 'Check (2πf)² = 1.00 × 10²¹, the same as 1 ÷ LC ✔'];
    const R2 = ['How fast does it ring? Follow the working below, one line at a time.', 'First change nH and fF into plain henries and farads.', 'The powers of ten add, −8 + (−13) = −21.', 'Make the power even first, then √(10⁻²²) = 10⁻¹¹ and √10 = 3.162.', 'This is the time for one full swing, 0.199 ns.', 'About 5 billion swings every second. The picture swings 10 billion times slower.', 'Squaring 2πf gives back 1 ÷ LC, so the answer fits equation (9).'];
    let th = 0;
    return {
      step(dt) { S.step(dt); th += TAU * 0.503 * dt; },
      draw() {
        const k = S.k, e = S.e(0.9);
        C.set(Math.cos(th), -Math.sin(th));
        lines.forEach((l, i) => { show(l, i < k); setAttr(l, 'class', i === k - 1 ? 'lb-m tc-gold' : 'lb-m'); op(l, i === k - 1 ? e : 1); });
        setText(big, k >= 5 ? 'f = 5.03 GHz' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-e2: the rungs of a 5 GHz circuit */
  addAnim('fig-L6-e2', () => {
    const g = $('L6e2-g'), r1 = $('L6e2-r1'), r2 = $('L6e2-r2');
    const S = stager('L6e2', 7, [4.2, 4.6, 4.6, 4.6, 4.8, 5, 6], 'L6-ex2-w');
    const CX = 150, Y0 = 244, PU = 3.6, Ys = E => Y0 - PU * E, c = (PU * 60) / (100 * 100);
    pathEl(g, 's-ink3', 1.4, { d: L6curve(CX - 104, CX + 104, x => Y0 - c * (x - CX) * (x - CX)) });
    lineEl(g, 's-ink3', 1, { x1: CX - 110, y1: Y0, x2: CX + 110, y2: Y0 });
    txt(g, CX + 116, Y0, '0', 'lb-m', 'start');
    txt(g, CX, 16, 'ringing at 5 GHz', 'lb-s');
    const EV = [10.34, 31.02, 51.70], LB = ['E₀ = 10.3 µeV', 'E₁ = 31.0 µeV', 'E₂ = 51.7 µeV'];
    const rg = EV.map((E, n) => { const y = Ys(E), hw = Math.sqrt(PU * E / c), gr = mk('g', {}, g); lineEl(gr, 's-gold', 3, { x1: CX - hw, y1: y, x2: CX + hw, y2: y, 'stroke-linecap': 'round' }); txt(gr, CX + hw + 10, y, LB[n], 'lb-m tc-ink', 'start'); return gr; });
    const gaps = [0, 1].map(n => { const gr = mk('g', {}, g), ya = Ys(EV[n]) - 3, yb = Ys(EV[n + 1]) + 3, x = CX - 112; mk('path', { class: 's-green', fill: 'none', 'stroke-width': 1.6, d: `M${x + 6} ${ya} H${x} V${yb} H${x + 6}` }, gr); txt(gr, x - 6, (ya + yb) / 2, '20.7', 'lb-m tc-green', 'end'); return gr; });
    const w1 = L6tx(g, 520, 48, [''], 'lb-mth', 'middle', 15), w2 = L6tx(g, 520, 74, [''], 'lb-mth tc-gold', 'middle', 15);
    const W1 = [[''], ['hf = 6.626 × 10', '^−34', ' × 5 × 10', '^9'], ['3.313 × 10', '^−24', ' ÷ (1.602 × 10', '^−19', ')'], ['E₀ = ½ × 20.68'], ['E₁ = 1.5 × 20.68,  E₂ = 2.5 × 20.68'], ['31.0 − 10.3 = 20.7'], ['hf ÷ kT = 3.313 × 10', '^−24', ' ÷ (1.381 × 10', '^−25', ')']];
    const W2 = [[''], ['= 3.313 × 10', '^−24', ' J'], ['= 20.68 µeV, about 20.7 µeV'], ['= 10.3 µeV'], ['= 31.0 µeV and 51.7 µeV'], ['51.7 − 31.0 = 20.7 ✔'], ['= 24']];
    // step against heat kick, last stage
    const cmp = mk('g', {}, g);
    const BY = 236;
    rectEl(cmp, 'f-gold', 470, BY - PU * 20.68, 34, PU * 20.68); txt(cmp, 487, BY + 12, 'one step hf', 'lb-xs');
    rectEl(cmp, 'f-heat', 576, BY - PU * 0.862, 34, Math.max(1.5, PU * 0.862)); txt(cmp, 593, BY + 12, 'kT at 0.01 K', 'lb-xs');
    txt(cmp, 487, BY - PU * 20.68 - 10, '20.7 µeV', 'lb-m tc-gold'); txt(cmp, 593, BY - 14, '0.86 µeV', 'lb-m tc-heat');
    lineEl(cmp, 's-ink3', 1, { x1: 450, y1: BY, x2: 630, y2: BY });
    const R1 = ['An LC circuit ringing at 5 GHz.', 'hf = 6.626 × 10⁻³⁴ × 5 × 10⁹ = 3.313 × 10⁻²⁴ J.', '3.313 × 10⁻²⁴ ÷ (1.602 × 10⁻¹⁹) = 2.068 × 10⁻⁵ eV = 20.68 µeV.', 'The bottom rung is E₀ = ½ × 20.68 = 10.3 µeV.', 'E₁ = 1.5 × 20.68 = 31.0 µeV and E₂ = 2.5 × 20.68 = 51.7 µeV.', 'The gaps are 31.0 − 10.3 = 20.7 and 51.7 − 31.0 = 20.7 µeV ✔', 'hf ÷ kT = 3.313 × 10⁻²⁴ ÷ (1.381 × 10⁻²⁵) = 24.'];
    const R2 = ['Find one energy step and the first three rungs. Follow the working below, one line at a time.', 'One step of the ladder, rule (12).', 'One µeV is a millionth of an electron-volt, 10⁻⁶ eV.', 'Even the bottom rung is half a step up. The circuit is never perfectly still.', 'Each rung is one more step of 20.7 µeV.', 'Equal gaps, as rule (13) says.', 'A heat kick at 0.01 K is 24 times smaller than one step, so heat almost never lifts the circuit off rung 0 (Lesson 1).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        rg.forEach((r, n) => { const on = (n === 0 && k >= 3) || (n > 0 && k >= 4); show(r, on); op(r, (n === 0 && k === 3) || (n > 0 && k === 4) ? e : 1); });
        gaps.forEach(gp => { show(gp, k >= 5); op(gp, k === 5 ? e : 1); });
        L6parts(w1, W1[k], 15); L6parts(w2, W2[k], 15); op(w1, e); op(w2, e);
        show(cmp, k === 6); op(cmp, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L6-e3: four times the capacitor halves the frequency */
  addAnim('fig-L6-e3', () => {
    const g = $('L6e3-g'), r1 = $('L6e3-r1'), r2 = $('L6e3-r2');
    const S = stager('L6e3', 6, [4.2, 4.6, 4.8, 4.6, 4.6, 6], 'L6-ex3-w');
    const A = L6circ(g, { px: 92, py: 96, gap: 28, pw: 36, cx: 196, top: 44, bot: 176, loops: 5, lh: 18, nd: 16, D: 14 });
    const B = L6circ(g, { px: 430, py: 96, gap: 28, pw: 144, cx: 590, top: 44, bot: 176, loops: 5, lh: 18, nd: 20, D: 14 });
    txt(g, 150, 22, '100 fF and 10 nH', 'lb-s'); txt(g, 500, 22, '400 fF and 10 nH', 'lb-s');
    txt(g, 440, 153, '4 times the plate area', 'lb-xs', 'start');
    const fA = txt(g, 150, 196, '5.03 GHz', 'lb-m tc-ink'), fB = txt(g, 500, 196, 'f′ = ?', 'lb-m tc-ink');
    const cA = txt(g, 150, 212, '', 'lb-xs'), cB = txt(g, 500, 212, '', 'lb-xs');
    const ml = L6tx(g, 340, 240, [''], 'lb-m tc-ink', 'middle', 12.5);
    const ML = [[''], ['f′ = 1 ÷ (2π√(L × 4C))'], ['√(L × 4C) = √4 × √(LC) = 2√(LC)'], ['f′ = 1 ÷ (2π × 2√(LC)) = f ÷ 2'], ['f′ = 5.033 ÷ 2 = 2.516 GHz, about 2.52 GHz'], ['1 ÷ (3.974 × 10', '^−10', ' s) = 2.52 × 10', '^9', ' Hz ✔']];
    const R1 = ['The same 10 nH coil, now with a 400 fF capacitor.', 'The new capacitor is 4C, so f′ = 1 ÷ (2π√(L × 4C)).', '√(L × 4C) = √4 × √(LC) = 2√(LC).', 'So f′ = 1 ÷ (2π × 2√(LC)) = f ÷ 2.', 'f′ = 5.033 ÷ 2 = 2.516 GHz, about 2.52 GHz.', 'Check directly, 1 ÷ (3.974 × 10⁻¹⁰ s) = 2.52 × 10⁹ Hz ✔'];
    const R2 = ['The old circuit rang at 5.03 GHz. Follow the working below, one line at a time.', 'Only C changed, so only C changes inside the square root.', 'A square root of a product splits, and √4 = 2.', 'Twice as big on the bottom of the fraction means half the answer.', 'The left circuit now makes two swings for every one swing on the right.', 'L × 4C = 4 × 10⁻²¹ s², its square root is 6.325 × 10⁻¹¹ s, and 2π times that is 3.974 × 10⁻¹⁰ s.'];
    let th = 0, n0 = 0;
    return {
      step(dt) { S.step(dt); th += TAU * 0.5 * dt; if (S.k === 4 || S.k === 5) n0 += dt; else n0 = 0; },
      draw() {
        const k = S.k, e = S.e(0.9);
        A.set(Math.cos(th), -Math.sin(th)); B.set(Math.cos(th / 2), -Math.sin(th / 2));
        setText(fB, k >= 4 ? '2.52 GHz' : 'f′ = ?');
        const counting = k >= 4;
        setText(cA, counting ? 'swings ' + Math.floor(n0 * 0.5) : ''); setText(cB, counting ? 'swings ' + Math.floor(n0 * 0.25) : '');
        L6parts(ml, ML[k], 12.5); op(ml, k ? e : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L6-m": {"steps": [[0, 0], [0, 10], [10, 20], [20, 80], [80, 160], [160, 240]], "acts": [{"turn": "L6m-C", "at": 81, "to": 104, "goal": 400.0}, {"turn": "L6m-C", "at": 161, "to": 176, "goal": 100.0}, {"turn": "L6m-L", "at": 161, "to": 184, "goal": 2.0}]},
    "fig-L6-s1": {"steps": [[0, 0], [17, 109], [144, 164], [164, 192], [192, 222], [222, 250]], "acts": [{"press": "L6s1-b0", "at": 0}, {"press": "L6s1-b1", "at": 145}]},
    "fig-L6-s3": {"steps": [[87, 87], [88, 145], [200, 221], [312, 333], [401, 458], [513, 534]]},
    "fig-L6-s6": {"steps": [[87, 87], [88, 197], [208, 209], [312, 337], [417, 442]]},
    "fig-L6-s13": {"steps": [[87, 87], [88, 116], [180, 209], [276, 337], [389, 417]]},
    "fig-L6-e1": {"steps": [[83, 83], [84, 175], [176, 267], [268, 363], [364, 459], [460, 559], [560, 667]]},
    "fig-L6-e2": {"steps": [[83, 83], [84, 103], [176, 195], [268, 287], [361, 380], [457, 476], [557, 576]]},
    "fig-L6-e3": {"steps": [[83, 83], [84, 175], [176, 271], [272, 363], [364, 455], [456, 575]]}
  });
})();
