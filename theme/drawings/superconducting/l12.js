// The drawings of lesson 12, "Two qubits working together". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, axes, circ, clear, fx, lerp, line, lineEl, minus, mk, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, share, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L12rt2 = Math.SQRT2;
  // a qubit drawn as a ring with a gold fill whose strength is the chance it holds a 1
  const L12q = (g, x, y, r, name) => {
    const gr = mk('g', {}, g);
    const fill = circ(gr, 'f-gold', x, y, r - 3, { opacity: 0 });
    const two = circ(gr, 's-heat', x, y, r + 5, { fill: 'none', 'stroke-width': 3, opacity: 0 });
    const ring = circ(gr, 's-ink2', x, y, r, { fill: 'none', 'stroke-width': 2 });
    const lab = txt(gr, x, y, name, 'lb-s');
    return { g: gr, ring, two, lab, set(p, p2) { op(fill, 0.12 + 0.88 * p); op(two, p2 || 0); } };
  };
  const L12spring = (ax, ay, bx, by, zig, amp) => {
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, lead = 8, seg = (L - 2 * lead) / zig;
    let d = 'M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' L' + (ax + ux * lead).toFixed(1) + ' ' + (ay + uy * lead).toFixed(1);
    for (let i = 1; i < zig; i++) { const t = lead + seg * i, sg = i % 2 ? 1 : -1; d += ' L' + (ax + ux * t + nx * amp * sg).toFixed(1) + ' ' + (ay + uy * t + ny * amp * sg).toFixed(1); }
    return d + ' L' + (bx - ux * lead).toFixed(1) + ' ' + (by - uy * lead).toFixed(1) + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1);
  };
  // svg text with ^{sup} and _{sub} parts
  const L12setRich = (el, s) => {
    if (el.L12s === s) return;
    el.L12s = s;
    while (el.firstChild) el.removeChild(el.firstChild);
    const re = /([_^])\{([^}]*)\}/g;
    let last = 0, m, shift = 0;
    const add = (t, dy, small) => { const ts = mk('tspan', {}, el); if (dy) ts.setAttribute('dy', String(dy)); if (small) ts.setAttribute('font-size', '72%'); ts.textContent = t; };
    while ((m = re.exec(s))) {
      if (m.index > last) { add(s.slice(last, m.index), -shift, false); shift = 0; }
      const d = m[1] === '_' ? 4 : -5;
      add(m[2], d - shift, true); shift = d;
      last = re.lastIndex;
    }
    if (last < s.length) add(s.slice(last), -shift, false);
  };
  const L12rich = (g, x, y, s, cls, anchor) => { const e = mk('text', { class: cls || 'lb-xs', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g); L12setRich(e, s); return e; };
  const L12ns = v => { const r = Math.round(v * 10) / 10; return v >= 100 ? v.toFixed(0) : Number.isInteger(r) ? String(r) : r.toFixed(1); };
  // the turning arrow on a circle: top = first state, bottom = second state; set(th) with th in radians from the top, clockwise
  const L12dial = (g, cx, cy, r, top, bot) => {
    circ(g, 's-ink3', cx, cy, r, { fill: 'none', 'stroke-width': 1.4 });
    lineEl(g, 's-line', 1, { x1: cx, y1: cy - r, x2: cx, y2: cy + r, 'stroke-dasharray': '3 4' });
    circ(g, 'f-gold', cx, cy - r, 5); circ(g, 'f-violet', cx, cy + r, 5);
    txt(g, cx, cy - r - 16, top, 'lb-m tc-gold'); txt(g, cx, cy + r + 16, bot, 'lb-m tc-violet');
    const trail = pathEl(g, 's-gold', 2.4, { opacity: 0.55 });
    const ar = arrowEl(g, 'ink', 3, 12);
    circ(g, 'f-ink', cx, cy, 4);
    return {
      set(th) {
        ar.set(cx, cy, cx + r * 0.92 * Math.sin(th), cy - r * 0.92 * Math.cos(th));
        const pts = []; const n = Math.max(2, Math.ceil(th / 0.08));
        for (let k = 0; k <= n; k++) { const a = th * k / n; pts.push([cx + (r + 9) * Math.sin(a), cy - (r + 9) * Math.cos(a)]); }
        trail.setAttribute('d', th > 0.02 ? pathOf(pts) : 'M0 0');
      }
    };
  };

  /* fig-L12-m: a coupler between two qubits, with a swap and a CZ */
  addAnim('fig-L12-m', () => {
    const g = $('L12m-g'), sl = $('L12m-gs'), out = $('L12m-go'), r1 = $('L12m-r1'), r2 = $('L12m-r2'), btns = [$('L12m-b0'), $('L12m-b1'), $('L12m-b2')];
    // a small grid; A and B are the two middle qubits
    const XS = [70, 190], YS = [48, 140, 232];
    XS.forEach(x => lineEl(g, 's-line', 4, { x1: x, y1: YS[0], x2: x, y2: YS[2], 'stroke-linecap': 'round' }));
    YS.forEach(y => { if (y !== 140) lineEl(g, 's-line', 4, { x1: XS[0], y1: y, x2: XS[1], y2: y, 'stroke-linecap': 'round' }); });
    lineEl(g, 's-line', 4, { x1: 20, y1: 140, x2: XS[0], y2: 140 }); lineEl(g, 's-line', 4, { x1: XS[1], y1: 140, x2: 244, y2: 140 });
    [[XS[0], YS[0]], [XS[1], YS[0]], [XS[0], YS[2]], [XS[1], YS[2]]].forEach(([x, y]) => { circ(g, 'f-panel s-line', x, y, 16, { 'stroke-width': 2 }); });
    const link = lineEl(g, 's-dot', 4, { x1: XS[0] + 28, y1: 140, x2: XS[1] - 28, y2: 140, 'stroke-linecap': 'round' });
    const cpl = rectEl(g, 'f-panel s-ink3', 118, 128, 24, 24, { rx: 5, 'stroke-width': 1.6 });
    const cplT = txt(g, 130, 172, 'coupler off', 'lb-xs');
    const qA = L12q(g, XS[0], 140, 26, 'A'), qB = L12q(g, XS[1], 140, 26, 'B');
    const pA = txt(g, XS[0], 196, '', 'lb-m'), pB = txt(g, XS[1], 196, '', 'lb-m');
    // a meter for the amount of |11⟩, shown in CZ mode
    const met = mk('g', {}, g);
    lineEl(met, 's-ink3', 1.4, { x1: 50, y1: 272, x2: 210, y2: 272 });
    [50, 130, 210].forEach(x => lineEl(met, 's-ink3', 1, { x1: x, y1: 267, x2: x, y2: 277 }));
    txt(met, 42, 272, '−1', 'lb-m', 'end'); txt(met, 218, 272, '+1', 'lb-m', 'start');
    const mBar = rectEl(met, 'f-gold', 130, 267, 0, 10, { rx: 2 }), mNeedle = circ(met, 'f-ink', 210, 272, 5);
    // the chart
    const CX0 = 320, CX1 = 640, CY0 = 220, CY1 = 50;
    const ax = mk('g', {}, g);
    const curve = pathEl(g, 's-gold', 2.8), curve2 = pathEl(g, 's-violet', 2, { 'stroke-dasharray': '6 4' });
    const tline = lineEl(g, 's-ink2', 1.2, { y1: CY1, y2: CY0, 'stroke-dasharray': '3 4' });
    const dot = circ(g, 'f-ink', 0, 0, 5);
    const ctitle = txt(g, CX0, 26, '', 'lb-xs tc-ink', 'start'), ctitle2 = txt(g, CX0, 40, '', 'lb-xs tc-violet', 'start');
    txt(g, (CX0 + CX1) / 2, 266, 'time in ns', 'lb-xs');
    const endT = txt(g, 0, 0, '', 'lb-s tc-heat', 'start');
    let mode = 1, t = 0, hold = 0, demo = !reduceMotion, dm = 0, lastKey = '';
    const setMode = k => { mode = k; pressed(btns, k); t = 0; hold = 0; };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    sl.addEventListener('input', () => { t = 0; hold = 0; });
    // the chart's axes depend on the mode and on g, so they are rebuilt when either changes
    const build = gM => {
      clear(ax);
      const ts = 1000 / (4 * gM), tcz = 1000 / (2 * L12rt2 * gM), cz = mode === 2;
      const span = cz ? 1.3 * tcz : 4 * ts;
      const X = v => CX0 + v / span * (CX1 - CX0);
      const Y = cz ? (a => 135 - a * 80) : (p => CY0 - p * (CY0 - CY1));
      const xt = cz ? [[0, '0'], [tcz / 2, L12ns(tcz / 2)], [tcz, L12ns(tcz)]] : [0, 1, 2, 3, 4].map(j => [j * ts, j ? L12ns(j * ts) : '0']);
      const yt = cz ? [[1, '+1'], [0, '0'], [-1, '−1']] : [[0, '0'], [0.5, '0.5'], [1, '1']];
      axes(ax, { x0: CX0, x1: CX1, y0: cz ? 230 : CY0, y1: CY1 - 6, X, Y, xt, yt });
      if (cz) lineEl(ax, 's-line', 1, { x1: CX0, y1: Y(0), x2: CX1, y2: Y(0) });
      return { ts, tcz, span, X, Y };
    };
    let geo = null;
    return {
      step(dt) {
        if (demo) { dm += dt; if (dm > 9) { dm = 0; setMode(mode === 1 ? 2 : 1); } }
        if (!geo) return;
        const run = geo.span, rate = run / 6;  // the window plays in 6 seconds
        if (t < run) t = Math.min(run, t + dt * rate); else { hold += dt; if (hold > 1.6) { t = 0; hold = 0; } }
      },
      draw() {
        const gM = Number(sl.value);
        setText(out, gM + ' MHz');
        const key = mode + ':' + gM;
        if (key !== lastKey) { lastKey = key; geo = build(gM); if (t > geo.span) t = 0; }
        const { ts, tcz, span, X, Y } = geo;
        const on = mode !== 0 && !(mode === 2 && t > tcz);
        setAttr(link, 'class', on ? 's-green' : 's-dot'); setAttr(cpl, 'class', on ? 'f-green-soft s-green' : 'f-panel s-ink3');
        setText(cplT, on ? 'coupler on' : 'coupler off');
        const pts = [], pts2 = [];
        if (mode === 2) {
          const W = TAU * 2 * L12rt2 * gM / 1000; // radians per ns
          for (let k = 0; k <= 160; k++) { const tt = Math.min(t, span) * k / 160, th = W * Math.min(tt, tcz); pts.push([X(tt), Y(Math.cos(th / 2))]); pts2.push([X(tt), Y(Math.sin(th / 2) ** 2)]); }
          const th = W * Math.min(t, tcz), amp = Math.cos(th / 2), s20 = Math.sin(th / 2) ** 2;
          curve.setAttribute('d', pathOf(pts)); curve2.setAttribute('d', pathOf(pts2)); show(curve2, true);
          line(tline, X(Math.min(t, span)), CY1 - 6, X(Math.min(t, span)), 230); pos(dot, X(Math.min(t, span)), Y(amp));
          qA.set(1 - s20 + s20, s20); qB.set(1 - s20); setText(qA.lab, s20 > 0.5 ? '2' : 'A'); setText(qB.lab, 'B');
          setText(pA, s20 > 0.5 ? 'rung 2' : '1'); setText(pB, s20 > 0.5 ? '0' : '1');
          setText(ctitle, 'amount of |11⟩, cos(θ ÷ 2)'); setText(ctitle2, 'chance of |20⟩, dashed');
          show(met, true); const mx = 130 + 80 * amp; mBar.setAttribute('x', Math.min(130, mx).toFixed(1)); mBar.setAttribute('width', Math.abs(mx - 130).toFixed(1)); setAttr(mBar, 'class', amp < -0.01 ? 'f-heat' : 'f-gold'); pos(mNeedle, mx, 272);
          const done = t >= tcz;
          show(endT, done); endT.setAttribute('x', (X(tcz) + 8).toFixed(1)); endT.setAttribute('y', (Y(-1) - 13).toFixed(1)); setText(endT, '−|11⟩');
          setText(r1, 'CZ · with g = ' + gM + ' MHz one full trip to |20⟩ and back takes 1 ÷ (2√2 g) = ' + L12ns(tcz) + ' ns.');
          setText(r2, done ? 'Done. The coupler is off, and the pair is back in |11⟩ with a minus sign, −|11⟩. The amount of |11⟩ ended at cos π = −1.' : 'At t = ' + L12ns(t) + ' ns the amount of |11⟩ is ' + fx(amp, 2) + ' and the chance of |20⟩ is ' + Math.round(100 * s20) + '%. A is tuned |α| = 250 MHz above B, so |11⟩ and |20⟩ are level.');
        } else {
          const W = TAU * gM / 1000;
          const onT = mode === 1 ? t : 0;
          for (let k = 0; k <= 200; k++) { const tt = Math.min(t, span) * k / 200; pts.push([X(tt), Y(mode === 1 ? Math.sin(W * tt) ** 2 : 0)]); }
          curve.setAttribute('d', pathOf(pts)); show(curve2, false);
          const pb = mode === 1 ? Math.sin(W * onT) ** 2 : 0;
          line(tline, X(Math.min(t, span)), CY1 - 6, X(Math.min(t, span)), CY0); pos(dot, X(Math.min(t, span)), Y(pb));
          qA.set(1 - pb, 0); qB.set(pb, 0); setText(qA.lab, 'A'); setText(qB.lab, 'B');
          setText(pA, Math.round(100 * (1 - pb)) + '%'); setText(pB, Math.round(100 * pb) + '%');
          setText(ctitle, 'chance that B holds the 1, sin²(2πgt)'); setText(ctitle2, ''); show(met, false);
          show(endT, false);
          if (mode === 1) {
            setText(r1, 'Swap · with g = ' + gM + ' MHz the 1 reaches B after 1 ÷ 4g = ' + L12ns(ts) + ' ns.');
            setText(r2, 'At t = ' + L12ns(t) + ' ns, B holds the 1 with chance ' + Math.round(100 * pb) + '%. A and B are tuned to the same frequency, so the 1 flows across and back every 1 ÷ 2g = ' + L12ns(2 * ts) + ' ns.');
          } else {
            setText(r1, 'Coupler off · the two qubits ignore each other.');
            setText(r2, 'The 1 stays in A. With the link switched off, nothing flows, whatever the two frequencies are.');
          }
        }
      }
    };
  });

  /* fig-L12-s2: two pendulums on a spring, swapped, half swapped, or left on */
  addAnim('fig-L12-s2', () => {
    const g = $('L12s2-g'), r1 = $('L12s2-r1'), r2 = $('L12s2-r2'), btns = [$('L12s2-b0'), $('L12s2-b1'), $('L12s2-b2')];
    const W2 = (TAU / 1.2) ** 2, K = 4.42, TH0 = 0.36, LP = 150, AT = 58, PA = [250, 40], PB = [430, 40];
    lineEl(g, 's-ink2', 3, { x1: 170, y1: 40, x2: 510, y2: 40, 'stroke-linecap': 'round' });
    txt(g, 250, 20, 'qubit A', 'lb-s'); txt(g, 430, 20, 'qubit B', 'lb-s');
    const cl = txt(g, 340, 74, 'coupler on', 'lb-xs tc-green');
    const sp = pathEl(g, 's-ink3', 1.6);
    const ra = lineEl(g, 's-ink2', 1.5), rb = lineEl(g, 's-ink2', 1.5);
    const ea = circ(g, 's-gold', 250, 190, 22, { fill: 'none', 'stroke-width': 3 }), eb = circ(g, 's-gold', 430, 190, 22, { fill: 'none', 'stroke-width': 3, opacity: 0 });
    const ba = circ(g, 'f-dot', 250, 190, 15), bb = circ(g, 'f-dot', 430, 190, 15);
    circ(g, 'f-ink2', 250, 40, 3); circ(g, 'f-ink2', 430, 40, 3);
    rectEl(g, 'track', 180, 236, 140, 10, { rx: 3 }); rectEl(g, 'track', 360, 236, 140, 10, { rx: 3 });
    const fa = rectEl(g, 'f-gold', 180, 236, 140, 10, { rx: 3 }), fb = rectEl(g, 'f-gold', 360, 236, 0, 10, { rx: 3 });
    const ta = txt(g, 250, 262, '', 'lb-m'), tb = txt(g, 430, 262, '', 'lb-m');
    const clock = txt(g, 600, 262, '', 'lb-m', 'end');
    let s = { a: TH0, va: 0, b: 0, vb: 0 }, mode = 'always', tc = 0, onUntil = Infinity;
    const begin = m => { s = { a: TH0, va: 0, b: 0, vb: 0 }; mode = m; tc = 0; onUntil = m === 'full' ? 4.0 : m === 'half' ? 2.0 : Infinity; pressed(btns, ['full', 'half', 'always'].indexOf(m)); };
    [['full', 0], ['half', 1], ['always', 2]].forEach(([m, i]) => btns[i].addEventListener('click', () => begin(m)));
    const on = () => tc < onUntil;
    const sub = h => { const c = on() ? K : 0; const aA = -W2 * s.a - c * (s.a - s.b), aB = -W2 * s.b - c * (s.b - s.a); s.va += aA * h; s.vb += aB * h; s.a += s.va * h; s.b += s.vb * h; };
    return {
      step(dt) {
        const n = Math.max(1, Math.round(dt * 800)), h = dt / n;
        for (let i = 0; i < n; i++) { sub(h); tc += h; }
        if (mode !== 'always' && tc > onUntil + 4) begin(mode);
        if (mode === 'always' && tc > 16) begin('always');
      },
      draw() {
        const xa = PA[0] + LP * Math.sin(s.a), ya = PA[1] + LP * Math.cos(s.a), xb = PB[0] + LP * Math.sin(s.b), yb = PB[1] + LP * Math.cos(s.b);
        line(ra, PA[0], PA[1], xa, ya); line(rb, PB[0], PB[1], xb, yb);
        pos(ba, xa, ya); pos(bb, xb, yb); pos(ea, xa, ya); pos(eb, xb, yb);
        sp.setAttribute('d', L12spring(PA[0] + AT * Math.sin(s.a), PA[1] + AT * Math.cos(s.a), PB[0] + AT * Math.sin(s.b), PB[1] + AT * Math.cos(s.b), 12, 6));
        const isOn = on();
        setAttr(sp, 'class', isOn ? 's-green' : 's-ink3'); setAttr(sp, 'stroke-dasharray', isOn ? 'none' : '3 3'); op(sp, isOn ? 1 : 0.6);
        setText(cl, isOn ? 'coupler on' : 'coupler off'); setAttr(cl, 'class', 'lb-xs ' + (isOn ? 'tc-green' : 'tc-ink3'));
        const EA = 0.5 * s.va * s.va + 0.5 * W2 * s.a * s.a, EB = 0.5 * s.vb * s.vb + 0.5 * W2 * s.b * s.b, f = EA / ((EA + EB) || 1);
        op(ea, f); op(eb, 1 - f);
        fa.setAttribute('width', (140 * f).toFixed(1)); fb.setAttribute('width', (140 * (1 - f)).toFixed(1));
        setText(ta, 'A ' + Math.round(100 * f) + '%'); setText(tb, 'B ' + Math.round(100 * (1 - f)) + '%');
        setText(clock, 'time ' + tc.toFixed(1) + ' s');
        if (mode === 'always') { setText(r1, 'Coupler on · the energy flows from A to B and back.'); setText(r2, 'The two pendulums swing at the same rate, so even a weak spring passes all the motion across, given time. Here a full trade takes 4.0 s.'); }
        else if (isOn) { setText(r1, 'Coupler on · the energy is flowing from A to B.'); setText(r2, mode === 'full' ? 'It will be switched off after 4.0 s, just as B holds all the motion.' : 'It will be switched off after 2.0 s, halfway through the trade.'); }
        else if (mode === 'full') { setText(r1, 'Coupler off after a full trade · A and B have swapped.'); setText(r2, 'All the motion is now in B, and with the spring off it stays there. For qubits this is a full swap, 1 ÷ 4g.'); }
        else { setText(r1, 'Coupler off halfway · the motion is shared.'); setText(r2, 'For qubits this leaves the 1 shared between A and B, so the pair is entangled. That takes 1 ÷ 8g.'); }
      }
    };
  });

  /* fig-L12-s8: the pair's energies, with A tuned |α| above B */
  addAnim('fig-L12-s8', () => {
    const g = $('L12s8-g'), r1 = $('L12s8-r1'), r2 = $('L12s8-r2');
    const S = stager('L12s8', 5, [4.6, 5.4, 4.8, 5.2, 5.6]);
    txt(g, 170, 18, 'one quantum (zoom near 5 GHz)', 'lb-xs tc-ink'); txt(g, 500, 18, 'two quanta (zoom near 10 GHz)', 'lb-xs tc-ink');
    const Y1 = f => 236 - (f - 4.9) / 0.45 * 190, Y2 = f => 236 - (f - 9.6) / 0.8 * 190;
    lineEl(g, 's-ink3', 1.2, { x1: 60, y1: Y1(4.9), x2: 60, y2: Y1(5.35) }); lineEl(g, 's-ink3', 1.2, { x1: 370, y1: Y2(9.6), x2: 370, y2: Y2(10.4) });
    [5.0, 5.25].forEach(f => { lineEl(g, 's-ink3', 1, { x1: 56, y1: Y1(f), x2: 60, y2: Y1(f) }); txt(g, 52, Y1(f), f.toFixed(2), 'lb-m', 'end'); });
    [9.75, 10.0, 10.25].forEach(f => { lineEl(g, 's-ink3', 1, { x1: 366, y1: Y2(f), x2: 370, y2: Y2(f) }); txt(g, 362, Y2(f), f.toFixed(2), 'lb-m', 'end'); });
    const rung = (x, w, lab, cls) => ({ ln: lineEl(g, cls, 4, { x1: x, x2: x + w, 'stroke-linecap': 'round' }), t: txt(g, x + w / 2, 0, lab, 'lb-m') });
    const r01 = rung(84, 90, '|01⟩', 's-ice'), r10 = rung(200, 90, '|10⟩', 's-gold');
    const r02 = rung(394, 70, '|02⟩', 's-ink3'), r11 = rung(484, 70, '|11⟩', 's-gold'), r20 = rung(574, 70, '|20⟩', 's-heat');
    const setR = (r, y) => { r.ln.setAttribute('y1', y.toFixed(1)); r.ln.setAttribute('y2', y.toFixed(1)); r.t.setAttribute('y', (y - 13).toFixed(1)); };
    const gap1 = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4 }, g), gap1t = txt(g, 294, 0, '250 MHz = 25 g', 'lb-xs tc-ink', 'end');
    const lk = pathEl(g, 's-violet', 2, { 'stroke-dasharray': '5 4' }), lkt = txt(g, 554, 0, 'link √2 g', 'lb-xs tc-violet');
    const ok = txt(g, 554, 250, '', 'lb-s tc-green');
    const no = txt(g, 187, 250, '', 'lb-s tc-heat');
    const R1 = ['The pair’s states with one quantum and with two.', 'Tune A up by |α| = 250 MHz, to 5.25 GHz.', 'The one-quantum states are now 250 MHz apart.', 'The two-quanta states |11⟩ and |20⟩ are level.', 'Only |11⟩ can make the full trip.'];
    const R2 = ['B sits at 5.00 GHz. A starts at 5.00 GHz too, and its step from 1 to 2 is 250 MHz smaller than from 0 to 1.', '|10⟩ moves up to 5.25 GHz. |11⟩ = 5.25 + 5.00 = 10.25 GHz, and |20⟩ = 2 × 5.25 − 0.25 = 10.25 GHz.', 'That is 25 times a 10 MHz link, so by Lesson 11 |10⟩ and |01⟩ only nudge each other.', 'Both sit at 10.25 GHz, and the link between them is √2 g. They trade fully, like the pendulums of Step 2. |02⟩ is 500 MHz away.', '|00⟩ has no partner and |01⟩, |10⟩ are too far apart. So the CZ touches |11⟩ alone.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.6);
        const fA = k === 0 ? 5.0 : k === 1 ? lerp(5.0, 5.25, e) : 5.25;
        setR(r01, Y1(5.0)); setR(r10, Y1(fA));
        setR(r02, Y2(9.75)); setR(r11, Y2(fA + 5.0)); setR(r20, Y2(2 * fA - 0.25));
        show(gap1, k >= 2); show(gap1t, k >= 2);
        if (k >= 2) { gap1.setAttribute('d', `M298 ${Y1(5.25).toFixed(1)} H304 V${Y1(5.0).toFixed(1)} H298`); gap1t.setAttribute('y', ((Y1(5.25) + Y1(5.0)) / 2).toFixed(1)); op(gap1, k === 2 ? e : 1); op(gap1t, k === 2 ? e : 1); }
        const y11 = Y2(10.25);
        show(lk, k >= 3); show(lkt, k >= 3);
        if (k >= 3) { lk.setAttribute('d', `M${554 - 18} ${(y11 + 8).toFixed(1)} Q554 ${(y11 + 40).toFixed(1)} ${554 + 18} ${(y11 + 8).toFixed(1)}`); lkt.setAttribute('y', (y11 + 44).toFixed(1)); op(lk, k === 3 ? e : 1); op(lkt, k === 3 ? e : 1); }
        setText(ok, k === 4 ? '|11⟩ ↔ |20⟩ trade fully' : ''); setText(no, k === 4 ? 'these barely trade' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-s11: one full turn of the arrow, and the minus sign */
  addAnim('fig-L12-s11', () => {
    const g = $('L12s11-g'), r1 = $('L12s11-r1'), r2 = $('L12s11-r2');
    const S = stager('L12s11', 5, [4.4, 5, 5, 5, 6]);
    const D = L12dial(g, 140, 140, 96, '|11⟩', '|20⟩');
    const thL = txt(g, 24, 30, '', 'lb-m tc-ink', 'start');
    // the meter for the amount of |11⟩
    const MX = 300, MY = a => 140 - a * 96;
    lineEl(g, 's-ink3', 1.4, { x1: MX, y1: MY(1), x2: MX, y2: MY(-1) });
    [[1, '+1'], [0.5, '+0.5'], [0, '0'], [-0.5, '−0.5'], [-1, '−1']].forEach(([v, l]) => { lineEl(g, 's-ink3', 1, { x1: MX - 4, y1: MY(v), x2: MX + 4, y2: MY(v) }); txt(g, MX - 10, MY(v), l, 'lb-m', 'end'); });
    txt(g, MX, 22, 'amount of |11⟩', 'lb-xs tc-ink');
    const bar = rectEl(g, 'f-gold', MX - 6, MY(1), 12, 0, { rx: 2 });
    const needle = circ(g, 'f-ink', MX, MY(1), 6);
    // the |11⟩ wave
    const WX0 = 380, WX1 = 640, WY = 140;
    lineEl(g, 's-line', 1, { x1: WX0, y1: WY, x2: WX1, y2: WY, 'stroke-dasharray': '3 4' });
    const ghost = pathEl(g, 's-ink3', 1.4, { 'stroke-dasharray': '4 4' }), wave = pathEl(g, 's-gold', 3);
    const wl = txt(g, (WX0 + WX1) / 2, 40, 'the |11⟩ part of the wave', 'lb-xs tc-ink');
    const valL = txt(g, (WX0 + WX1) / 2, 246, '', 'lb-m tc-ink');
    const wpath = a => { const pts = []; for (let k = 0; k <= 120; k++) { const u = k / 120; pts.push([WX0 + (WX1 - WX0) * u, WY - 70 * a * Math.sin(TAU * 2 * u)]); } return pathOf(pts); };
    ghost.setAttribute('d', wpath(1));
    const TH = [0, Math.PI / 2, Math.PI, 1.5 * Math.PI, TAU], TNS = ['0 ns', '8.84 ns', '17.7 ns', '26.5 ns', '35.4 ns'], DEG = ['0°', '90°', '180°', '270°', '360°'], HALF = ['0°', '45°', '90°', '135°', '180°'];
    const R1 = ['Start · the arrow points at |11⟩, θ = 0.', 'A quarter turn · θ = 90°, after 8.84 ns.', 'Half a turn · θ = 180°, after 17.7 ns.', 'Three quarters · θ = 270°, after 26.5 ns.', 'One full turn · θ = 360°, after 35.4 ns.'];
    const R2 = ['The amount of |11⟩ is cos 0 = +1. With g = 10 MHz, one full turn will take 35.4 ns.', 'The amount of |11⟩ is cos 45° = 0.707, so |11⟩ and |20⟩ each have chance 0.5.', 'The amount of |11⟩ is cos 90° = 0. The pair is all in |20⟩, with A on its rung 2.', 'The amount of |11⟩ is cos 135° = −0.707. The wave is coming back upside down.', 'The amount of |11⟩ is cos 180° = −1. The arrow is home, yet the state is −|11⟩.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, th = k === 0 ? 0 : lerp(TH[k - 1], TH[k], S.e(2.2)), a = Math.cos(th / 2);
        D.set(th);
        setText(thL, 'θ = ' + Math.round(th * 180 / Math.PI) + '°');
        const y = MY(a); bar.setAttribute('y', Math.min(MY(0), y).toFixed(1)); bar.setAttribute('height', Math.abs(y - MY(0)).toFixed(1)); setAttr(bar, 'class', a < -0.01 ? 'f-heat' : 'f-gold'); pos(needle, MX, y);
        wave.setAttribute('d', wpath(a)); setAttr(wave, 'class', a < -0.01 ? 's-heat' : 's-gold');
        setText(valL, 'cos(θ ÷ 2) = cos ' + Math.round(th * 90 / Math.PI) + '° = ' + fx(a, 3));
        op(wl, 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-s17: three CNOTs make a SWAP */
  addAnim('fig-L12-s17', () => {
    const g = $('L12s17-g'), r1 = $('L12s17-r1'), r2 = $('L12s17-r2'), ins = [$('L12s17-i0'), $('L12s17-i1'), $('L12s17-i2')];
    const S = stager('L12s17', 4, [4, 4.6, 4.6, 5.4]);
    const YA = 80, YB = 170, GX = [250, 370, 490];
    lineEl(g, 's-ink3', 2, { x1: 150, y1: YA, x2: 600, y2: YA }); lineEl(g, 's-ink3', 2, { x1: 150, y1: YB, x2: 600, y2: YB });
    txt(g, 40, YA, 'A', 'lb-s', 'start'); txt(g, 40, YB, 'B', 'lb-s', 'start');
    const gates = GX.map((x, i) => {
      const ctrlTop = i !== 1, gr = mk('g', {}, g);
      const yc = ctrlTop ? YA : YB, yt = ctrlTop ? YB : YA;
      const hl = rectEl(gr, 'f-gold-soft', x - 34, YA - 34, 68, YB - YA + 68, { rx: 12, opacity: 0 });
      lineEl(gr, 's-ink', 2, { x1: x, y1: yc, x2: x, y2: yt });
      circ(gr, 'f-ink', x, yc, 7);
      circ(gr, 's-ink', x, yt, 15, { fill: 'none', 'stroke-width': 2 });
      lineEl(gr, 's-ink', 2, { x1: x - 15, y1: yt, x2: x + 15, y2: yt }); lineEl(gr, 's-ink', 2, { x1: x, y1: yt - 15, x2: x, y2: yt + 15 });
      txt(gr, x, YB + 50, (ctrlTop ? 'A' : 'B') + ' → ' + (ctrlTop ? 'B' : 'A'), 'lb-m');
      return { hl, ctrlTop };
    });
    const bitsA = [0, 1, 2, 3].map(i => txt(g, i === 0 ? 110 : GX[i - 1] + 60, YA - 22, '', 'lb-xl')), bitsB = [0, 1, 2, 3].map(i => txt(g, i === 0 ? 110 : GX[i - 1] + 60, YB + 24, '', 'lb-xl'));
    const INPUTS = [[0, 1], [1, 0], [1, 1]];
    let inp = 1;
    ins.forEach((b, i) => b.addEventListener('click', () => { inp = i; pressed(ins, i); S.go(0, true); }));
    const seq = ab => { const out = [ab.slice()]; let [a, b] = ab; b = a ^ b; out.push([a, b]); a = a ^ b; out.push([a, b]); b = a ^ b; out.push([a, b]); return out; };
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1), st = seq(INPUTS[inp]);
        gates.forEach((G, i) => op(G.hl, i === k - 1 ? e : 0));
        for (let i = 0; i < 4; i++) {
          const on = i <= k;
          setText(bitsA[i], String(st[i][0])); setText(bitsB[i], String(st[i][1]));
          op(bitsA[i], on ? (i === k && k > 0 ? e : 1) : 0); op(bitsB[i], on ? (i === k && k > 0 ? e : 1) : 0);
          const flippedA = i > 0 && st[i][0] !== st[i - 1][0], flippedB = i > 0 && st[i][1] !== st[i - 1][1];
          setAttr(bitsA[i], 'class', 'lb-xl ' + (flippedA ? 'tc-heat' : 'tc-ink')); setAttr(bitsB[i], 'class', 'lb-xl ' + (flippedB ? 'tc-heat' : 'tc-ink'));
        }
        const [a0, b0] = st[0];
        if (k === 0) { setText(r1, 'Start · A = ' + a0 + ' and B = ' + b0 + '.'); setText(r2, 'Three CNOTs will trade them. Watch which qubit is in charge at each one.'); }
        else {
          const G = gates[k - 1], c = G.ctrlTop ? st[k - 1][0] : st[k - 1][1], cn = G.ctrlTop ? 'A' : 'B', tn = G.ctrlTop ? 'B' : 'A';
          setText(r1, 'CNOT ' + cn + ' → ' + tn + ' · ' + cn + ' is ' + c + ', so ' + tn + (c ? ' flips.' : ' stays.') + ' Now A = ' + st[k][0] + ' and B = ' + st[k][1] + '.');
          setText(r2, k < 3 ? 'The orange digit is the one that just flipped.' : 'Swapped. A now holds ' + st[3][0] + ', the old B, and B holds ' + st[3][1] + ', the old A ✔');
        }
        S.label();
      }
    };
  });

  /* fig-L12-s18: walking a qubit across a grid with SWAPs */
  addAnim('fig-L12-s18', () => {
    const g = $('L12s18-g'), r1 = $('L12s18-r1'), r2 = $('L12s18-r2'), btns = [$('L12s18-b0'), $('L12s18-b1'), $('L12s18-b2')];
    const XS = [60, 130, 200, 270], YS = [40, 105, 170, 235], P = (r, c) => [XS[c], YS[r]];
    const edges = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { if (c < 3) edges.push([[r, c], [r, c + 1]]); if (r < 3) edges.push([[r, c], [r + 1, c]]); }
    const eEl = edges.map(([a, b]) => ({ a, b, ln: lineEl(g, 's-line', 5, { x1: P(...a)[0], y1: P(...a)[1], x2: P(...b)[0], y2: P(...b)[1], 'stroke-linecap': 'round' }) }));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) circ(g, 'f-panel s-ink3', XS[c], YS[r], 15, { 'stroke-width': 1.5 });
    const ROUTES = [{ B: [0, 1], path: [[0, 0]] }, { B: [0, 3], path: [[0, 0], [0, 1], [0, 2]] }, { B: [3, 3], path: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3]] }];
    const bTok = mk('g', {}, g); const bC = circ(bTok, 'f-ice', 0, 0, 15); txt(bTok, 0, 0, 'B', 'lb-s');
    const aTok = mk('g', {}, g); circ(aTok, 'f-gold', 0, 0, 15); txt(aTok, 0, 0, 'A', 'lb-s');
    const PX = 350;
    txt(g, PX, 40, 'two-qubit gates used', 'lb-xs', 'start');
    const cnt = txt(g, PX, 68, '0', 'lb-xl', 'start');
    const how = txt(g, PX, 100, '', 'lb-m tc-ink', 'start');
    txt(g, PX, 140, 'chance every gate works', 'lb-xs', 'start');
    rectEl(g, 'track', PX, 152, 280, 14, { rx: 3 });
    const bar = rectEl(g, 'f-green', PX, 152, 280, 14, { rx: 3 });
    const pct = L12rich(g, PX, 186, '', 'lb-m tc-ink', 'start');
    const fail = txt(g, PX, 214, '', 'lb-m tc-heat', 'start');
    txt(g, PX, 250, 'each gate fails 0.3% of the time', 'lb-xs', 'start');
    let ri = 1, t = 0;
    const set = i => { ri = i; pressed(btns, i); t = 0; };
    btns.forEach((b, i) => b.addEventListener('click', () => set(i)));
    const isEdge = (e, a, b) => (e.a[0] === a[0] && e.a[1] === a[1] && e.b[0] === b[0] && e.b[1] === b[1]) || (e.a[0] === b[0] && e.a[1] === b[1] && e.b[0] === a[0] && e.b[1] === a[1]);
    return {
      step(dt) { t += dt; const R = ROUTES[ri], T = (R.path.length - 1) * 1.3 + 1.4 + 2.6; if (t > T) t = 0; },
      draw() {
        const R = ROUTES[ri], hops = R.path.length - 1, HOP = 1.3;
        const hp = Math.min(hops, Math.floor(t / HOP)), f = hp < hops ? sm((t - hp * HOP) / (HOP * 0.8)) : 0;
        const a = R.path[hp], b = R.path[Math.min(hops, hp + 1)];
        const pa = P(...a), pb = P(...b);
        const x = pa[0] + (pb[0] - pa[0]) * f, y = pa[1] + (pb[1] - pa[1]) * f;
        aTok.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        const pB = P(...R.B); bTok.setAttribute('transform', `translate(${pB[0]} ${pB[1]})`);
        const moving = hp < hops, gateNow = !moving && t > hops * HOP + 0.2;
        const n = Math.min(hops, hp) * 3 + (moving ? Math.min(3, 1 + Math.floor(f * 3 - 1e-9)) : 0) + (gateNow ? 1 : 0);
        eEl.forEach(e => {
          const onRoute = R.path.some((p, i) => i < hops && isEdge(e, p, R.path[i + 1]));
          const cur = moving && isEdge(e, a, b), fin = gateNow && isEdge(e, R.path[hops], R.B);
          setAttr(e.ln, 'class', fin ? 's-green' : cur ? 's-violet' : onRoute ? 's-gold' : 's-line');
          op(e.ln, onRoute && !cur && !fin ? 0.55 : 1);
        });
        const total = hops * 3 + 1, ok = Math.pow(0.997, n);
        setText(cnt, String(n));
        setText(how, hops ? hops + ' SWAPs × 3 + 1 = ' + total : '1 gate, no SWAP needed');
        bar.setAttribute('width', (280 * ok).toFixed(1));
        L12setRich(pct, '0.997^{' + n + '} = ' + (100 * ok).toFixed(1) + '%');
        setText(fail, n ? 'chance of an error ' + (100 * (1 - ok)).toFixed(1) + '%' : '');
        const okT = Math.pow(0.997, total);
        if (ri === 0) { setText(r1, 'Partner next door · no SWAPs needed.'); setText(r2, 'Just 1 two-qubit gate. It works with chance 0.997 = 99.7%.'); }
        else { setText(r1, 'Partner ' + (ri === 1 ? 3 : 6) + ' links away · ' + hops + ' SWAPs, then the gate.'); setText(r2, hops + ' × 3 + 1 = ' + total + ' two-qubit gates. All work with chance 0.997' + supS(total) + ' = ' + (100 * okT).toFixed(1) + '%, so about ' + (100 * (1 - okT)).toFixed(1) + '% of runs suffer an error.'); }
      }
    };
  });

  /* fig-L12-e1: a full swap with g = 5 MHz */
  addAnim('fig-L12-e1', () => {
    const g = $('L12e1-g'), r1 = $('L12e1-r1'), r2 = $('L12e1-r2');
    const S = stager('L12e1', 6, [4, 4.4, 4.6, 5.4, 5.2, 6], 'L12-ex1-w');
    const qA = L12q(g, 70, 110, 26, 'A'), qB = L12q(g, 190, 110, 26, 'B');
    const link = lineEl(g, 's-green', 4, { x1: 98, y1: 110, x2: 162, y2: 110, 'stroke-linecap': 'round' });
    txt(g, 130, 160, 'g = 5 MHz', 'lb-m tc-ink');
    const pA = txt(g, 70, 64, '', 'lb-m'), pB = txt(g, 190, 64, '', 'lb-m');
    const X = t => 300 + t / 100 * 340, Y = p => 214 - p * 170;
    axes(g, { x0: 300, x1: 640, y0: 214, y1: 36, X, Y, xt: [[0, '0'], [25, '25'], [50, '50'], [75, '75'], [100, '100']], yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'time in ns', yl: 'chance that B holds the 1', xly: 248, yly: 22 });
    const ghost = pathEl(g, 's-line', 2), cur = pathEl(g, 's-gold', 3);
    const pts = T => { const a = []; for (let k = 0; k <= 160; k++) { const t = T * k / 160; a.push([X(t), Y(Math.sin(TAU * 5e6 * t * 1e-9) ** 2)]); } return pathOf(a); };
    ghost.setAttribute('d', pts(100));
    const m50 = mk('g', {}, g); lineEl(m50, 's-green', 1.4, { x1: X(50), y1: Y(1), x2: X(50), y2: Y(0), 'stroke-dasharray': '4 4' }); circ(m50, 'f-green', X(50), Y(1), 6); txt(m50, X(50) + 10, Y(1) - 12, '50 ns, chance 1', 'lb-xs tc-green', 'start');
    const m25 = mk('g', {}, g); lineEl(m25, 's-violet', 1.4, { x1: X(25), y1: Y(0.5), x2: X(25), y2: Y(0), 'stroke-dasharray': '4 4' }); circ(m25, 'f-violet', X(25), Y(0.5), 6); txt(m25, X(25) + 10, Y(0.5) + 14, '25 ns, chance 0.5', 'lb-xs tc-violet', 'start');
    const note = L12rich(g, 130, 214, '', 'lb-m tc-ink');
    const note2 = L12rich(g, 130, 238, '', 'lb-m tc-ink');
    const NOTE = [['', ''], ['t = 1 ÷ 4g', ''], ['4g = 20 MHz', '= 2.0 × 10^{7} per s'], ['t = 1 ÷ (2.0 × 10^{7})', '= 50 ns'], ['half · 25 ns', 'sin^{2}(0.785) = 0.5'], ['2π × 5 MHz × 50 ns', '= 1.571 = π ÷ 2 ✔']];
    const R1 = ['Two neighbors tuned together, g = 5 MHz, and A holds the 1.', 'The swap time rule (5) · t = 1 ÷ 4g.', '4g = 4 × 5 MHz = 20 MHz = 2.0 × 10⁷ per second.', 't = 1 ÷ (2.0 × 10⁷) s = 5.0 × 10⁻⁸ s = 50 ns.', 'An even share at 25 ns · B holds the 1 half the time.', 'Check at 50 ns · 2π × 5 × 10⁶ × 50 × 10⁻⁹ = π ÷ 2.'];
    const R2 = ['How long until B holds it? Follow the working below, one line at a time.', 'The grey curve is rule (4), sin²(2πgt), for g = 5 MHz.', 'The link turns the pair’s arrow 2g = 10 million times a second.', 'Watch the 1 flow from A to B as the curve climbs to 1 at 50 ns.', 'sin²(2π × 5 × 10⁶ × 25 × 10⁻⁹) = sin²(0.785) = 0.707² = 0.5. The pair is entangled here.', 'sin²(π ÷ 2) = 1, so B holds the 1 for sure ✔ Left on, the 1 is back in A at 100 ns.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(2.4);
        const T = k === 3 ? 50 * e : k === 4 ? 25 : k === 5 ? 50 + 50 * S.e(3) : k >= 3 ? 50 : 0;
        cur.setAttribute('d', T > 0.2 ? pts(T) : 'M0 0');
        const pb = k === 4 ? 0.5 : Math.sin(TAU * 5e6 * T * 1e-9) ** 2;
        qA.set(1 - pb); qB.set(pb);
        setText(pA, Math.round(100 * (1 - pb)) + '%'); setText(pB, Math.round(100 * pb) + '%');
        show(m50, k === 3 || k === 5); show(m25, k === 4);
        op(ghost, k >= 1 ? 1 : 0.4);
        L12setRich(note, NOTE[k][0]); L12setRich(note2, NOTE[k][1]);
        setAttr(link, 'class', k >= 3 ? 's-green' : 's-dot');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-e2: a CZ with g = 10 MHz */
  addAnim('fig-L12-e2', () => {
    const g = $('L12e2-g'), r1 = $('L12e2-r1'), r2 = $('L12e2-r2');
    const S = stager('L12e2', 6, [4, 4.6, 4.6, 6, 5, 6], 'L12-ex2-w');
    const D = L12dial(g, 120, 132, 80, '|11⟩', '|20⟩');
    const TCZ = 1000 / (2 * L12rt2 * 10);
    const X = t => 300 + t / 40 * 340, Y = a => 128 - a * 84;
    axes(g, { x0: 300, x1: 640, y0: 228, y1: 36, X, Y: v => Y(v), yt: [[1, '+1'], [0, '0'], [-1, '−1']], yl: 'amount of |11⟩, cos(θ ÷ 2)', yly: 22 });
    lineEl(g, 's-line', 1, { x1: 300, y1: Y(0), x2: 640, y2: Y(0) });
    [[0, '0'], [TCZ / 2, '17.7'], [TCZ, '35.4']].forEach(([v, l]) => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: 228, x2: X(v), y2: 232 }); txt(g, X(v), 241, l, 'lb-m'); });
    txt(g, 470, 258, 'time in ns', 'lb-xs');
    const ghost = pathEl(g, 's-line', 2), cur = pathEl(g, 's-gold', 3);
    const W = TAU * 2 * L12rt2 * 10e6;
    const pts = T => { const a = []; for (let k = 0; k <= 140; k++) { const t = T * k / 140; a.push([X(t), Y(Math.cos(W * t * 1e-9 / 2))]); } return pathOf(a); };
    ghost.setAttribute('d', pts(TCZ));
    const mk1 = circ(g, 'f-violet', X(TCZ / 2), Y(0), 6), mk2 = circ(g, 'f-heat', X(TCZ), Y(-1), 6);
    const l1 = txt(g, X(TCZ / 2) + 10, Y(0) - 14, 'all in |20⟩', 'lb-xs tc-violet', 'start'), l2 = txt(g, X(TCZ) + 10, Y(-1), '−|11⟩', 'lb-s tc-heat', 'start');
    const note = txt(g, 120, 262, '', 'lb-m tc-ink');
    const NOTE = ['', 'link √2 g = 14.14 MHz', '2 × 14.14 = 28.28 MHz', '1 ÷ 28.28 MHz = 35.4 ns', 'halfway, 17.7 ns', 'cos π = −1 ✔'];
    const R1 = ['g = 10 MHz, A tuned 250 MHz above B, and the pair in |11⟩.', 'The link to |20⟩ is √2 g = 14.14 MHz.', 'The arrow makes 2 × 14.14 = 28.28 million turns a second.', 'One full turn takes 1 ÷ (28.28 × 10⁶) s = 35.4 ns.', 'Halfway, at 17.7 ns, the amount of |11⟩ is cos(π ÷ 2) = 0.', 'At 35.4 ns the amount of |11⟩ is cos π = −1.'];
    const R2 = ['Find the CZ time. Follow the working below, one line at a time.', 'Rule (8). B’s quantum lands on A’s rung 1, which already holds one, so the link is √2 times stronger.', 'By Step 5, a pair linked with strength 14.14 MHz turns 2 × 14.14 million times a second.', 'This is 1 ÷ (2√2 g), rule (11). Watch the arrow go once round while the amount of |11⟩ falls from +1 to −1.', 'The arrow points at |20⟩, so the pair is all on A’s rung 2 for a moment.', 'The |20⟩ part is sin π = 0, so everything is back in |11⟩, with a minus sign ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const T = k === 3 ? TCZ * S.e(4.4) : k === 4 ? TCZ / 2 : k === 5 ? TCZ : 0;
        cur.setAttribute('d', T > 0.1 ? pts(T) : 'M0 0');
        D.set(W * T * 1e-9);
        show(mk1, k === 4 || k === 5); show(l1, k === 4); show(mk2, k === 5); show(l2, k === 5);
        setText(note, NOTE[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-e3: three SWAPs along a row, and the error they bring */
  addAnim('fig-L12-e3', () => {
    const g = $('L12e3-g'), r1 = $('L12e3-r1'), r2 = $('L12e3-r2');
    const S = stager('L12e3', 7, [4, 6.2, 4.6, 5, 4.6, 4.2, 5.2], 'L12-ex3-w');
    const XS = [70, 180, 290, 400, 510], Y0 = 76;
    for (let i = 0; i < 4; i++) lineEl(g, 's-line', 5, { x1: XS[i], y1: Y0, x2: XS[i + 1], y2: Y0, 'stroke-linecap': 'round' });
    XS.forEach(x => circ(g, 'f-panel s-ink3', x, Y0, 18, { 'stroke-width': 1.5 }));
    const hopL = [0, 1, 2].map(i => txt(g, (XS[i] + XS[i + 1]) / 2, Y0 - 32, 'SWAP ' + (i + 1), 'lb-xs tc-violet'));
    const hopA = [0, 1, 2].map(i => { const a = arrowEl(g, 'violet', 1.6, 8); a.set(XS[i] + 22, Y0 - 18, XS[i + 1] - 22, Y0 - 18); return a; });
    const bT = mk('g', {}, g); circ(bT, 'f-ice', XS[4], Y0, 18); txt(bT, XS[4], Y0, 'B', 'lb-s');
    const aT = mk('g', {}, g); circ(aT, 'f-gold', 0, 0, 18); txt(aT, 0, 0, 'A', 'lb-s');
    const gateLn = lineEl(g, 's-green', 6, { x1: XS[3] + 18, y1: Y0, x2: XS[4] - 18, y2: Y0, 'stroke-linecap': 'round' });
    txt(g, 70, 140, 'two-qubit gates', 'lb-xs', 'start');
    const cnt = txt(g, 70, 166, '0', 'lb-xl', 'start');
    txt(g, 250, 140, 'chance every gate works', 'lb-xs', 'start');
    rectEl(g, 'track', 250, 156, 380, 14, { rx: 3 });
    const bar = rectEl(g, 'f-green', 250, 156, 380, 14, { rx: 3 });
    const pct = L12rich(g, 250, 190, '', 'lb-m tc-ink', 'start');
    const big = txt(g, 340, 236, '', 'lb-xl tc-heat');
    const R1 = ['A’s information must move 3 steps to sit next to B.', 'Each SWAP moves it one step · 3 SWAPs.', 'Each SWAP is 3 two-qubit gates · 3 × 3 = 9.', 'All nine work with chance 0.997⁹ = 0.9733.', 'So the chance at least one fails is 1 − 0.9733 = 0.0267.', 'Quick check · 9 × 0.3% = 2.7% ✔', 'Add the gate you wanted · 10 gates, about 3.0%.'];
    const R2 = ['Each two-qubit gate fails 0.3% of the time. Follow the working below.', 'Watch A’s information hop along the row, one SWAP per link.', 'The counter climbs 3, 6, 9 as each SWAP finishes.', 'Each gate works with chance 1 − 0.003 = 0.997, and chances of separate gates multiply. The bar shrinks to 99.1%, 98.2% and 97.3%.', 'About 2.7% of runs suffer at least one error during the move.', 'Rule (15), n × p, gives the same answer to two digits.', '1 − 0.997¹⁰ = 0.0296. That is about ten times the error of one gate, and nine tenths of it comes from being far apart.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const hopT = k === 1 ? S.t / 1.6 : k >= 2 ? 3 : 0, hp = Math.min(3, hopT), i = Math.min(2, Math.floor(hp)), f = hp >= 3 ? 1 : sm(hp - i);
        const x = hp >= 3 ? XS[3] : XS[i] + (XS[i + 1] - XS[i]) * f;
        aT.setAttribute('transform', `translate(${x.toFixed(1)} ${Y0})`);
        hopL.forEach((l, j) => op(l, k >= 1 && hp > j ? 1 : 0)); hopA.forEach((a, j) => op(a.g, k >= 1 && hp > j ? 1 : 0));
        const ng = k <= 1 ? 0 : k === 2 ? 3 * Math.min(3, 1 + Math.floor(S.t / 1.3)) : k === 6 ? 10 : 9;
        setText(cnt, String(ng));
        show(gateLn, k === 6);
        const nb = k <= 2 ? 0 : k === 3 ? 3 * Math.min(3, 1 + Math.floor(S.t / 1.4)) : k === 6 ? 10 : 9;
        const ok = Math.pow(0.997, nb);
        bar.setAttribute('width', (380 * ok).toFixed(1));
        L12setRich(pct, nb ? '0.997^{' + nb + '} = ' + ok.toFixed(4) : 'no gates yet, 100%');
        setText(big, k === 4 ? 'fails 2.7%' : k === 5 ? '9 × 0.3% = 2.7%' : k === 6 ? '10 gates, fails 3.0%' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L12-m": {"steps": [[0, 0], [0, 80], [80, 110], [110, 140], [140, 185], [185, 233]], "acts": [{"press": "L12m-b0", "at": 0}, {"press": "L12m-b1", "at": 81}, {"press": "L12m-b2", "at": 141}], "careful": 1},
    "fig-L12-s2": {"steps": [[0, 0], [0, 80], [80, 200], [200, 320]], "acts": [{"press": "L12s2-b2", "at": 0}, {"press": "L12s2-b0", "at": 81}, {"press": "L12s2-b1", "at": 201}]},
    "fig-L12-s8": {"steps": [[91, 91], [92, 125], [200, 233], [296, 329], [400, 402]]},
    "fig-L12-s11": {"steps": [[87, 87], [88, 133], [188, 233], [289, 333], [389, 434]]},
    "fig-L12-s17": {"steps": [[79, 79], [80, 101], [172, 193], [264, 285]]},
    "fig-L12-s18": {"steps": [[0, 0], [3, 5], [80, 137], [180, 315]], "acts": [{"press": "L12s18-b0", "at": 0}, {"press": "L12s18-b1", "at": 81}, {"press": "L12s18-b2", "at": 181}]},
    "fig-L12-e1": {"steps": [[79, 79], [80, 81], [168, 169], [260, 309], [368, 370], [473, 534]]},
    "fig-L12-e2": {"steps": [[79, 79], [80, 81], [172, 173], [264, 353], [384, 386], [484, 486]]},
    "fig-L12-e3": {"steps": [[79, 79], [80, 176], [204, 257], [296, 354], [396, 398], [488, 490], [572, 574]]}
  });
})();
