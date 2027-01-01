// The drawings of lesson 3, "The wires, and how the pulses get cold". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, KB, TAU, arrowEl, circ, lerp, line, lineEl, mk, mul, num, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, share, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // physics for a 5 GHz qubit: hf/k = 0.240 K
  const L3hk = H * 5e9 / KB;
  const L3n = T => 1 / Math.expm1(L3hk / T);                       // heat photons, rule (1)
  const L3stage = (nin, A, T) => A * nin + (1 - A) * L3n(T);        // stage rule (5)
  const L3teq = n => L3hk / Math.log(1 + 1 / n);                    // noise temperature, rule (10)
  const L3nf = n => num(n, 3);                                      // 1,250 · 28.5 · 0.384 · 0.00384
  const L3tf = T => (T >= 100 ? String(Math.round(T)) : T.toPrecision(2)) + ' K';
  // an attenuator: a small box with a resistor zigzag inside
  const L3att = (g, cx, cy, w, h) => {
    const gr = mk('g', {}, g);
    const r = rectEl(gr, 'f-surface s-ink2', cx - w / 2, cy - h / 2, w, h, { rx: 3, 'stroke-width': 1.4 });
    const x0 = cx - w * 0.34, x1 = cx + w * 0.34, a = h * 0.24, n = 6;
    let d = `M${x0.toFixed(1)} ${cy}`;
    for (let i = 1; i <= n; i++) d += ` L${(x0 + (x1 - x0) * (i - 0.5) / n).toFixed(1)} ${(cy + (i % 2 ? -a : a)).toFixed(1)}`;
    d += ` L${x1.toFixed(1)} ${cy}`;
    pathEl(gr, 's-ink2', 1.3, { d });
    return { g: gr, r };
  };
  // an amplifier: a triangle pointing along the signal (up = -1, right = +1 for horizontal)
  const L3amp = (g, cx, cy, s, cls) => mk('path', { class: cls || 'f-gold-soft s-gold', 'stroke-width': 1.6, d: `M${cx} ${cy - s} L${cx - s * 0.9} ${cy + s * 0.7} L${cx + s * 0.9} ${cy + s * 0.7} Z` }, g);
  // a short burst of wave, drawn along x
  const L3burst = (x0, w, yc, Hh, ph, cyc) => { const pts = []; for (let i = 0; i <= 140; i++) { const u = i / 140, env = Math.exp(-Math.pow((u - 0.5) / 0.2, 2)); pts.push([x0 + w * u, yc - Hh * env * Math.sin(TAU * (cyc || 6) * u - ph)]); } return pathOf(pts); };
  // a log scale of temperature from 0.01 K to 300 K
  const L3thermo = (g, x0, x1, y, title, short) => {
    const X = T => x0 + (Math.log10(T) + 2) / (Math.log10(300) + 2) * (x1 - x0);
    lineEl(g, 's-ink3', 1.2, { x1: x0, y1: y, x2: x1, y2: y });
    [[0.01, '0.01 K'], [0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [300, '300 K']].forEach(([T, s]) => { lineEl(g, 's-ink3', 1, { x1: X(T), y1: y - 4, x2: X(T), y2: y + 4 }); if (!(short && T === 100)) txt(g, X(T), y + 14, s, 'lb-m'); });
    if (title) txt(g, (x0 + x1) / 2, y + 34, title, 'lb-xs');
    return X;
  };
  const L3mark = g => {
    const gr = mk('g', {}, g);
    const tri = mk('path', { class: 'f-gold' }, gr), t = txt(gr, 0, 0, '', 'lb-m tc-gold');
    return { g: gr, set(x, y, s, cls, anc) { tri.setAttribute('d', `M${x.toFixed(1)} ${y} L${(x - 6).toFixed(1)} ${y - 11} L${(x + 6).toFixed(1)} ${y - 11} Z`); t.setAttribute('x', (x + (anc === 'end' ? 6 : 0)).toFixed(1)); t.setAttribute('y', y - 22); setAttr(t, 'text-anchor', anc || 'middle'); setText(t, s); if (cls) { setAttr(tri, 'class', cls[0]); setAttr(t, 'class', 'lb-m ' + cls[1]); } } };
  };

  /* fig-L3-m: the pulse line, its three attenuators and the noise photons on each stretch */
  addAnim('fig-L3-m', () => {
    const g = $('L3m-g'), sl = $('L3m-a'), out = $('L3m-ao'), r1 = $('L3m-r1'), r2 = $('L3m-r2');
    const btn = [$('L3m-b0'), $('L3m-b1'), $('L3m-b2')];
    const AS = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5];
    const AL = ['0.1%', '0.2%', '0.5%', '1%', '2%', '5%', '10%', '20%', '30%', '50%'];
    const PT = [4, 0.1, 0.01], PX = [232, 392, 552], PN = ['4 K plate', '0.1 K plate', '0.01 K plate'], NM = ['4 K', '0.1 K', '0.01 K'];
    const TY0 = 94, TY1 = 126, CY = 110, K = 110, R = mul(31);
    rectEl(g, 'f-panel s-line', 84, TY0, 532, TY1 - TY0, { rx: 6, 'stroke-width': 1.2 });
    const SEG = [[92, 212], [252, 372], [412, 532], [572, 610]];
    const segs = SEG.map(([a, b]) => { const arr = []; for (let i = 0; i < K; i++) arr.push({ u: R(), v: R(), vis: false, el: circ(g, 'f-heat', a, CY, 2.1) }); return { a, b, arr, p: -1 }; });
    rectEl(g, 'f-heat-soft s-heat', 12, 86, 72, 48, { rx: 6, 'stroke-width': 1.4 });
    txt(g, 48, 102, 'electronics', 'lb-xs'); txt(g, 48, 119, '300 K', 'lb-s');
    const atts = PX.map((x, i) => { rectEl(g, 'f-metal s-ink3', x - 6, 56, 12, 112, { rx: 2, 'stroke-width': 1 }); txt(g, x, 44, PN[i], 'lb-xs'); return L3att(g, x, CY, 34, 24); });
    rectEl(g, 'f-ice-soft s-ice', 616, 90, 54, 40, { rx: 5, 'stroke-width': 1.6 });
    txt(g, 643, 104, 'chip', 'lb-s'); txt(g, 643, 119, 'qubit', 'lb-xs'); txt(g, 643, 76, 'at 0.01 K', 'lb-xs');
    const numT = SEG.map(([a, b], i) => txt(g, i === 3 ? 672 : (a + b) / 2, 146, '', 'lb-m tc-ink', i === 3 ? 'end' : 'middle'));
    const noteT = SEG.map(([a, b], i) => txt(g, i === 3 ? 672 : (a + b) / 2, 162, 'too many to draw', 'lb-xs', i === 3 ? 'end' : 'middle'));
    const stT = PX.map(x => txt(g, x, 176, '', 'lb-xs'));
    txt(g, 340, 192, 'average noise photons on each stretch, at 5 GHz', 'lb-xs');
    const TX = L3thermo(g, 110, 600, 240, 'noise temperature at the chip (log scale)');
    const mark = L3mark(g);
    const on = [true, true, true];
    const sync = () => btn.forEach((b, i) => setAttr(b, 'aria-pressed', on[i] ? 'true' : 'false'));
    const DEMO = [[3, 1, 1, 1], [6, 1, 1, 1], [9, 1, 1, 1], [0, 1, 1, 1], [3, 1, 0, 1], [3, 0, 1, 1], [3, 1, 1, 0], [3, 1, 1, 1]];
    let demo = !reduceMotion, di = 0, dd = 0, mx = null;
    sl.addEventListener('input', () => { demo = false; });
    btn.forEach((b, i) => b.addEventListener('click', () => { demo = false; on[i] = !on[i]; sync(); }));
    sync();
    const chain = () => { const A = AS[Number(sl.value)], ns = [L3n(300)]; for (let i = 0; i < 3; i++) ns.push(on[i] ? L3stage(ns[i], A, PT[i]) : ns[i]); return ns; };
    return {
      step(dt) {
        if (demo) { dd += dt; if (dd > 4.6) { dd = 0; di = (di + 1) % DEMO.length; const d = DEMO[di]; sl.value = String(d[0]); for (let i = 0; i < 3; i++) on[i] = !!d[i + 1]; sync(); } }
        segs.forEach(s => s.arr.forEach(d => { d.u += 16 / (s.b - s.a) * dt; if (d.u > 1) { d.u -= 1; d.v = R(); d.vis = R() < s.p; } }));
        const xt = TX(L3teq(chain()[3]));
        mx = mx === null ? xt : mx + (xt - mx) * Math.min(1, dt * 4);
      },
      draw() {
        const ai = Number(sl.value), ns = chain(), Tc = L3teq(ns[3]);
        setText(out, AL[ai]);
        segs.forEach((s, i) => {
          const p = Math.min(1, ns[i] / K);
          if (p !== s.p) { s.p = p; s.arr.forEach(d => { d.vis = R() < p; }); }
          s.arr.forEach(d => { show(d.el, d.vis); if (d.vis) { d.el.setAttribute('cx', (s.a + (s.b - s.a) * d.u).toFixed(1)); d.el.setAttribute('cy', (TY0 + 5 + (TY1 - TY0 - 10) * d.v).toFixed(1)); } });
          setText(numT[i], L3nf(ns[i])); show(noteT[i], ns[i] > K);
        });
        atts.forEach((a, i) => { op(a.g, on[i] ? 1 : 0.28); setText(stT[i], on[i] ? 'keeps ' + AL[ai] : 'switched off'); setAttr(stT[i], 'class', 'lb-xs' + (on[i] ? '' : ' tc-heat')); });
        const xt = TX(Tc); if (mx === null || reduceMotion) mx = xt;
        mark.set(mx, 232, L3tf(Tc));
        setText(r1, 'The chip receives ' + L3nf(ns[3]) + ' noise photons, as noisy as something at ' + L3tf(Tc) + '.');
        const seq = ns.map(L3nf).join(' → ');
        const offs = NM.filter((_, i) => !on[i]);
        if (!offs.length) setText(r2, 'Each attenuator keeps ' + AL[ai] + ' and adds its own plate’s noise, so ' + seq + '.');
        else if (offs.length === 3) setText(r2, 'With every attenuator switched off, the chip gets the full room-temperature noise, ' + seq + '.');
        else setText(r2, 'The switched-off ' + (offs.length === 1 ? 'attenuator passes' : 'attenuators pass') + ' the noise straight through, so ' + seq + '.');
      }
    };
  });

  /* fig-L3-s4: the attenuator as a sieve, its own glow, and the sum */
  addAnim('fig-L3-s4', () => {
    const g = $('L3s4-g'), r1 = $('L3s4-r1'), r2 = $('L3s4-r2');
    const S = stager('L3s4', 6, [4.4, 5.2, 5.2, 4.6, 6, 6]);
    const R = mul(5), Y0 = 94, Y1 = 130;
    rectEl(g, 'f-panel s-line', 24, Y0, 228, Y1 - Y0, { rx: 6, 'stroke-width': 1.2 });
    rectEl(g, 'f-panel s-line', 428, Y0, 228, Y1 - Y0, { rx: 6, 'stroke-width': 1.2 });
    txt(g, 138, 80, 'from above', 'lb-xs'); txt(g, 542, 80, 'toward the chip', 'lb-xs');
    // the sieve, bolted to the 4 K plate
    rectEl(g, 'f-metal s-ink3', 252, 150, 176, 12, { rx: 2, 'stroke-width': 1 });
    txt(g, 252, 176, '4 K plate', 'lb-xs', 'start');
    rectEl(g, 'f-surface s-ink2', 270, 78, 140, 68, { rx: 6, 'stroke-width': 1.6 });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) circ(g, 'f-panel s-ink3', 288 + i * 21, 96 + j * 16, 4, { 'stroke-width': 1 });
    txt(g, 340, 64, 'attenuator, keeps 1%', 'lb-s');
    const heat = mk('g', {}, g);
    for (let i = 0; i < 5; i++) pathEl(heat, 's-heat', 1.6, { d: `M${322 + i * 20} 167 q 4 6 0 12 q -4 6 0 12`, opacity: 0.8 });
    const flow = (n, x0, x1, cls) => { const a = []; for (let i = 0; i < n; i++) a.push({ u: R(), v: R(), el: circ(g, cls, x0, 112, 2.4), x0, x1 }); return a; };
    const inW = flow(110, 30, 266, 'f-heat'), inC = flow(16, 30, 266, 'f-ice');
    const outW = flow(12, 414, 650, 'f-heat'), outC = flow(16, 414, 650, 'f-ice'), outT = flow(1, 414, 650, 'f-heat');
    const inL = txt(g, 138, 146, '', 'lb-m tc-ink'), inN = txt(g, 138, 162, 'too many to draw', 'lb-xs');
    const outL = txt(g, 542, 146, '', 'lb-m tc-ink');
    const w1 = txt(g, 340, 202, '', 'lb-m tc-heat'), w2 = txt(g, 340, 224, '', 'lb-m tc-ice'), w3 = txt(g, 340, 248, '', 'lb-m tc-gold');
    const big = txt(g, 340, 224, 'out = A × in + (1 − A) × plate', 'lb-xl');
    const R1 = ['Warm noise arrives from above, 1,250 photons on average.', 'The sieve keeps A = 1%, so 0.01 × 1,250 = 12.5 photons get through.', 'The block glows like its plate, adding 0.99 × 16.2 = 16.0 photons of its own.', 'Add the two parts, 12.5 + 16.0 = 28.5 photons leave.', 'Test it with noise that is already at 4 K, 16.2 photons.', 'The stage rule, out = A × in + (1 − A) × plate.'];
    const R2 = ['There are far too many to draw one by one, so the cloud on the left is simply full.', 'The other 99% is soaked up by the resistor and flows into the 4 K plate as a little heat.', 'Its resistor is metal at 4 K, so its electrons jiggle and make cold noise (blue).', 'Warm noise kept from above (orange) plus the block’s own cold noise (blue).', 'It keeps 0.16 and adds 16.0, so 16.2 come out. When everything is at one temperature nothing changes ✔', 'A share A of the warm noise, mixed with a share 1 − A of the plate’s own noise. The two shares add up to 1.'];
    const W1 = ['', 'kept = 0.01 × 1,250 = 12.5', 'kept = 0.01 × 1,250 = 12.5', 'kept = 0.01 × 1,250 = 12.5', 'kept = 0.01 × 16.2 = 0.16', ''];
    const W2 = ['', '', 'own = 0.99 × 16.2 = 16.0', 'own = 0.99 × 16.2 = 16.0', 'own = 0.99 × 16.2 = 16.0', ''];
    const W3 = ['', '', '', 'out = 12.5 + 16.0 = 28.5', 'out = 0.16 + 16.0 = 16.2, the same as in ✔', ''];
    const OUT = ['', '12.5 kept', '12.5 kept + 16.0 own', '28.5 out', '16.2 out', '28.5 out'];
    const all = [inW, inC, outW, outC, outT];
    return {
      step(dt) { S.step(dt); all.forEach(a => a.forEach(d => { d.u += 22 / (d.x1 - d.x0) * dt; if (d.u > 1) { d.u -= 1; d.v = R(); } })); },
      draw() {
        const k = S.k, e = S.e(1.2), test = k === 4;
        const place = (a, vis, f) => a.forEach((d, i) => { const on = typeof vis === 'function' ? vis(i) : vis; show(d.el, on); if (on) { d.el.setAttribute('cx', (d.x0 + (d.x1 - d.x0) * d.u).toFixed(1)); d.el.setAttribute('cy', (Y0 + 6 + (Y1 - Y0 - 12) * d.v).toFixed(1)); op(d.el, f); } });
        place(inW, !test, 1); place(inC, test, k === 4 ? e : 1);
        place(outW, k >= 1 && k !== 4, k === 1 ? e : 1);
        place(outC, k >= 2, k === 2 ? e : 1);
        place(outT, test || (k >= 1), test ? 0.16 : (k === 1 ? e : 1) * 0.5);
        show(heat, k === 1 || k === 3 || k === 5); op(heat, k === 1 ? 0.4 + 0.6 * Math.abs(Math.sin(S.t * 3)) : 0.5);
        setText(inL, test ? '16.2 in, already at 4 K' : '1,250 warm photons'); show(inN, !test);
        setText(outL, OUT[k]);
        setText(w1, W1[k]); setText(w2, W2[k]); setText(w3, W3[k]);
        [w1, w2, w3].forEach((t, i) => op(t, (k === i + 1) ? e : 1));
        show(big, k === 5); op(big, S.e(1));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-s12: the pulse shrinks while its shape stays the same */
  addAnim('fig-L3-s12', () => {
    const g = $('L3s12-g'), r1 = $('L3s12-r1'), r2 = $('L3s12-r2');
    const S = stager('L3s12', 5, [4.4, 5.4, 5.4, 5.4, 6.4]);
    const CX = [85, 255, 425, 595], W = 130, YC = 112, HH = 62;
    const TOP = ['as sent', 'after 4 K', 'after 0.1 K', 'at the chip'], HT = ['height 1', 'height 0.1', 'height 0.01', 'height 0.001'], PW = ['power 1', 'power 0.01', 'power 10⁻⁴', 'power 10⁻⁶'], ZT = ['', '× 10 zoom', '× 100 zoom', '× 1,000 zoom'];
    [170, 340, 510].forEach(x => L3att(g, x, YC, 26, 20));
    const P = CX.map((c, i) => {
      const gr = mk('g', {}, g);
      lineEl(gr, 's-line', 1, { x1: c - W / 2, y1: YC, x2: c + W / 2, y2: YC, 'stroke-dasharray': '3 4' });
      txt(gr, c, 28, TOP[i], 'lb-s');
      const real = pathEl(gr, 's-ice', 2.6), zoom = pathEl(gr, 's-gold', 2, { 'stroke-dasharray': '6 4' });
      const zl = txt(gr, c, 50, ZT[i], 'lb-xs tc-gold');
      txt(gr, c, 198, HT[i], 'lb-m'); txt(gr, c, 218, PW[i], 'lb-m');
      return { gr, real, zoom, zl, c, x0: c - W / 2 };
    });
    const R1 = ['The pulse as the electronics send it, height 1 and power 1.', 'After the 4 K attenuator the height is 0.1 and the power 0.01.', 'After the 0.1 K attenuator the height is 0.01 and the power 10⁻⁴.', 'At the chip the height is 0.001 and the power 10⁻⁶.', 'Every stage shrinks every part of the pulse by the same share.'];
    const R2 = ['It is a short burst of a 5 GHz wave that swells and fades again.', 'Zoomed in 10 times (gold dashes), it has exactly the shape it started with.', 'Zoomed in 100 times, the shape is still the same.', 'Far too small to see at this scale, which is why the electronics send the pulse a million times stronger in power.', 'So the shape and timing arrive unchanged, only smaller. The height shrinks 10 times per stage and the power 100 times.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, ph = TAU * 0.5 * t;
        P.forEach((p, i) => {
          const vis = i <= k || k === 4;
          show(p.gr, vis); if (!vis) { show(p.zoom, false); show(p.zl, false); return; }
          op(p.gr, i === k && k < 4 && i > 0 ? S.e(0.8) : 1);
          const h = HH * Math.pow(10, -i);
          p.real.setAttribute('d', L3burst(p.x0, W, YC, h, ph));
          const zOn = i > 0 && (k >= i);
          show(p.zoom, zOn); show(p.zl, zOn);
          if (zOn) { const f = (i === k && k < 4) ? S.e(2.4) : 1; p.zoom.setAttribute('d', L3burst(p.x0, W, YC, h * Math.pow(10, i * f), ph)); op(p.zoom, 0.3 + 0.7 * f); op(p.zl, f); }
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-s17: the reply line, the isolator and the amplifiers */
  addAnim('fig-L3-s17', () => {
    const g = $('L3s17-g'), r1 = $('L3s17-r1'), r2 = $('L3s17-r2'), btns = [$('L3s17-b0'), $('L3s17-b1')];
    const LX = 210, YT = 22, YCH = 270, YISO = 236, YTW = 196, YHE = 54;
    rectEl(g, 'f-heat-soft', 20, 32, 640, 44, { rx: 8 }); txt(g, 28, 46, 'on the 4 K plate', 'lb-xs', 'start');
    rectEl(g, 'f-ice-soft', 20, 176, 640, 78, { rx: 8 }); txt(g, 28, 188, 'on the bottom plate, 0.01 K', 'lb-xs', 'start');
    txt(g, LX, 10, 'up to the room-temperature electronics', 'lb-xs');
    lineEl(g, 's-ink3', 2.4, { x1: LX, y1: YT, x2: LX, y2: 78 });
    lineEl(g, 's-green', 4, { x1: LX, y1: 78, x2: LX, y2: 176, 'stroke-linecap': 'round' });
    lineEl(g, 's-ink3', 2.4, { x1: LX, y1: 176, x2: LX, y2: YCH - 12 });
    txt(g, LX + 30, 126, 'NbTi cable, superconducting, almost no loss', 'lb-xs tc-green', 'start');
    L3amp(g, LX, YHE, 14); txt(g, LX + 30, YHE, 'transistor amplifier (HEMT), power × 10,000', 'lb-xs', 'start');
    L3amp(g, LX, YTW, 13); txt(g, LX + 30, YTW, 'quantum amplifier (TWPA), power × 100', 'lb-xs', 'start');
    // isolator: a circle with a one-way arrow, and a side branch to a cold resistor
    const iso = mk('g', {}, g);
    lineEl(iso, 's-ink2', 1.6, { x1: LX - 14, y1: YISO, x2: 150, y2: YISO });
    L3att(iso, 132, YISO, 34, 18); txt(iso, 132, YISO + 19, 'cold resistor', 'lb-xs');
    circ(iso, 'f-surface s-violet', LX, YISO, 14, { 'stroke-width': 2 });
    arrowEl(iso, 'violet', 1.8, 7).set(LX, YISO + 8, LX, YISO - 8);
    const isoT = txt(g, LX + 30, YISO, 'isolator, a one-way street', 'lb-xs tc-violet', 'start');
    const chip = rectEl(g, 'f-ice-soft s-ice', LX - 34, YCH - 12, 68, 22, { rx: 4, 'stroke-width': 1.6 });
    txt(g, LX + 44, YCH - 1, 'chip', 'lb-s', 'start');
    const kick = txt(g, LX + 82, YCH - 1, 'noise reaches the qubit', 'lb-xs tc-heat', 'start');
    const reply = pathEl(g, 's-gold', 2.4);
    const noise = []; for (let i = 0; i < 7; i++) noise.push(circ(g, 'f-heat', LX, 80, 3));
    let mode = 0, t = 0, demo = !reduceMotion, dm = 0;
    const setMode = m => { mode = m; pressed(btns, m); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const ampAt = y => y > YTW + 8 ? 3 : y > YHE + 8 ? lerp(3, 8, sm((YTW + 8 - y) / 16)) : lerp(8, 16, sm((YHE + 8 - y) / 16));
    return {
      step(dt) { t += dt; if (demo) { dm += dt; if (dm > 7) { dm = 0; setMode(1 - mode); } } },
      draw() {
        show(iso, mode === 0); show(isoT, mode === 0);
        // the reply: a short gold wiggle rising from the chip
        const cyc = 4.8, u = (t % cyc) / cyc, yc = lerp(YCH - 14, YT + 6, u), a = ampAt(yc);
        const pts = []; for (let s = -16; s <= 16; s += 1) { const yy = yc + s; pts.push([LX + a * Math.exp(-s * s / 70) * Math.sin(s * 0.9 - t * 9), yy]); }
        reply.setAttribute('d', pathOf(pts));
        // noise from the 4 K amplifier and above, running down
        let hit = false;
        noise.forEach((d, i) => {
          const L = mode === 0 ? (YISO - 80) + (LX - 150) : (YCH - 12 - 80), s = ((t * 38 + i * L / noise.length) % L);
          let x = LX, y = 80 + s;
          if (mode === 0 && y > YISO) { x = LX - (y - YISO); y = YISO; }
          if (mode === 1 && y > YCH - 22) hit = true;
          if (mode === 0 && x < LX) pos(d, x, y - 6); else pos(d, x + 6, y);
        });
        setAttr(chip, 'class', mode === 1 && hit ? 'f-heat-soft s-heat' : 'f-ice-soft s-ice');
        show(kick, mode === 1);
        if (mode === 0) { setText(r1, 'The reply rises, and the warm noise coming down is turned aside.'); setText(r2, 'The isolator passes the reply up and steers anything moving down into a cold resistor on the bottom plate. The quantum amplifier then makes the reply’s power 100 times bigger, and the HEMT 10,000 times bigger again.'); }
        else { setText(r1, 'Without the isolator, noise from the 4 K amplifier and above runs down to the chip.'); setText(r2, 'The reply still gets out, but the qubit now feels warm noise, the very thing the attenuators on the pulse line were there to stop.'); }
      }
    };
  });

  // the plate ladder used by worked examples 1 and 3
  const L3ladder = (g, skip) => {
    const ROWS = [52, 112, 172, 232], NAMES = ['electronics, 300 K', '4 K plate', 'cold plate, 0.1 K', 'bottom plate, 0.01 K'], CX = 152;
    const o = { rows: ROWS };
    ROWS.forEach((y, i) => { rectEl(g, i ? 'f-metal s-ink3' : 'f-heat-soft s-heat', 30, y - 4, 160, 8, { rx: 2, 'stroke-width': 1 }); txt(g, 30, y - 16, NAMES[i], 'lb-xs', 'start'); });
    lineEl(g, 's-ink3', 2.2, { x1: CX, y1: ROWS[0] + 4, x2: CX, y2: 258 });
    o.att = [1, 2, 3].map(i => L3att(g, CX, ROWS[i], 26, 18));
    rectEl(g, 'f-ice-soft s-ice', CX - 26, 258, 52, 22, { rx: 4, 'stroke-width': 1.4 }); txt(g, CX, 269, 'chip', 'lb-xs');
    if (skip) { const x = mk('g', {}, g); lineEl(x, 's-heat', 3, { x1: CX - 18, y1: ROWS[2] - 14, x2: CX + 18, y2: ROWS[2] + 14 }); lineEl(x, 's-heat', 3, { x1: CX - 18, y1: ROWS[2] + 14, x2: CX + 18, y2: ROWS[2] - 14 }); op(o.att[1].g, 0.3); o.cross = x; }
    o.cnt = ROWS.map(y => txt(g, 204, y, '', 'lb-m tc-ink', 'start'));
    o.ring = rectEl(g, 's-gold', 196, 0, 92, 22, { rx: 6, fill: 'none', 'stroke-width': 2 });
    return o;
  };
  // the right-hand panel of examples 1 and 3: heading, sum, result, and the kept/own share bar
  const L3panel = g => {
    const o = {};
    o.h = txt(g, 480, 44, '', 'lb-s');
    o.f = txt(g, 480, 76, '', 'lb-m tc-ink');
    o.r = txt(g, 480, 100, '', 'lb-m tc-gold');
    o.bar = mk('g', {}, g);
    o.bk = rectEl(o.bar, 'f-heat', 330, 126, 0, 18, { rx: 3 }); o.bo = rectEl(o.bar, 'f-ice', 330, 126, 0, 18, { rx: 3 });
    o.tk = txt(o.bar, 330, 160, '', 'lb-xs tc-heat', 'start'); o.to = txt(o.bar, 630, 160, '', 'lb-xs tc-ice', 'end');
    o.setBar = (fk, sk, so) => { const W = 300, wk = Math.max(2, W * fk); o.bk.setAttribute('width', wk.toFixed(1)); o.bo.setAttribute('x', (330 + wk).toFixed(1)); o.bo.setAttribute('width', Math.max(0, W - wk).toFixed(1)); setText(o.tk, sk); setText(o.to, so); };
    o.th = mk('g', {}, g);
    o.X = L3thermo(o.th, 340, 640, 226, 'noise temperature (log scale)', true);
    o.m1 = L3mark(o.th); o.m2 = L3mark(o.th);
    return o;
  };

  /* fig-L3-e1: from 300 K to the chip, stage by stage */
  addAnim('fig-L3-e1', () => {
    const g = $('L3e1-g'), r1 = $('L3e1-r1'), r2 = $('L3e1-r2');
    const S = stager('L3e1', 6, [4.2, 5.4, 5.6, 5.6, 5.6, 6.4], 'L3-ex1-w');
    const L = L3ladder(g, false), P = L3panel(g);
    const CNT = ['1,250', '28.5', '0.384', '0.00384'];
    const HD = ['given', 'leaving the electronics, 300 K', 'the 4 K plate', 'the cold plate, 0.1 K', 'the bottom plate, 0.01 K', 'noise temperature at the chip'];
    const F = ['each attenuator keeps A = 0.01', 'x = 0.048 × 5 ÷ 300 = 0.0008', '0.01 × 1,250 + 0.99 × 16.2', '0.01 × 28.5 + 0.99 × 0.0998', '0.01 × 0.384 + 0.99 × (3.8 × 10⁻¹¹)', 'x = ln(1 + 1 ÷ 0.00384) = ln 261.4 = 5.57'];
    const RS = ['qubit at 5 GHz, so hf ÷ k = 0.240 K', 'n̄ ≈ 1 ÷ 0.0008 = 1,250', '= 12.5 + 16.0 = 28.5', '= 0.285 + 0.0988 = 0.384', '= 0.00384', 'T = 0.240 K ÷ 5.57 = 0.043 K'];
    const BAR = [null, null, [12.5 / 28.5, 'kept from above 44%', 'plate’s own 56%'], [0.285 / 0.384, 'kept from above 74%', 'plate’s own 26%'], [1, 'kept from above, almost all', 'plate’s own 1 × 10⁻⁸ of it'], null];
    const R1 = ['A 5 GHz pulse line with three 1% attenuators.', 'Leaving the electronics, n̄ ≈ 1 ÷ 0.0008 = 1,250 photons.', 'On the 4 K plate, 12.5 + 16.0 = 28.5 photons.', 'On the cold plate, 0.285 + 0.0988 = 0.384 photons.', 'On the bottom plate, 0.00384 photons reach the chip.', 'The chip sees noise like something at 0.043 K.'];
    const R2 = ['Follow the noise down the ladder, one line of the working at a time.', 'x = 0.048 × 5 ÷ 300 = 0.0008, and for small x, eˣ − 1 ≈ x.', 'The bar shows the two parts. 12.5 was kept from above and 16.0 is the plate’s own.', 'Now most of what leaves (74%) was kept from above.', 'The plate’s own part is only 1 × 10⁻⁸ of the total, so almost all of it is the 1% let through from above.', 'ln 261.4 = 5.57, and 0.240 K ÷ 5.57 = 0.043 K, a little over four times the bottom plate’s 0.01 K.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        L.cnt.forEach((c, i) => { setText(c, k >= i + 1 ? CNT[i] : ''); op(c, k === i + 1 ? e : 1); setAttr(c, 'class', 'lb-m ' + (k === i + 1 || (k === 5 && i === 3) ? 'tc-gold' : 'tc-ink')); });
        const ri = k >= 1 && k <= 4 ? k - 1 : k === 5 ? 3 : -1;
        show(L.ring, ri >= 0); if (ri >= 0) L.ring.setAttribute('y', L.rows[ri] - 11);
        setText(P.h, HD[k]); setText(P.f, F[k]); setText(P.r, RS[k]); op(P.f, e); op(P.r, S.e(2));
        show(P.bar, !!BAR[k]); if (BAR[k]) { const f0 = BAR[k - 1] ? BAR[k - 1][0] : 0; P.setBar(lerp(f0, BAR[k][0], S.e(1.6)), BAR[k][1], BAR[k][2]); }
        show(P.th, k === 5);
        if (k === 5) { P.m1.set(P.X(300), 214, '300 K', ['f-heat', 'tc-heat']); P.m2.set(P.X(0.0431), 214, '0.043 K'); op(P.m2.g, S.e(2.2)); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-e2: three 20 dB attenuators make 60 dB */
  addAnim('fig-L3-e2', () => {
    const g = $('L3e2-g'), r1 = $('L3e2-r1'), r2 = $('L3e2-r2');
    const S = stager('L3e2', 6, [4.4, 5, 5.6, 5.6, 5, 6], 'L3-ex2-w');
    const Y = d => 44 + d * 30, XS = [150, 280, 410, 540], WL = 92;
    lineEl(g, 's-ink3', 1.2, { x1: 96, y1: Y(0) - 8, x2: 96, y2: Y(6) + 8 });
    for (let d = 0; d <= 6; d++) { lineEl(g, 's-ink3', 1, { x1: 92, y1: Y(d), x2: 96, y2: Y(d) }); if (d % 2 === 0) txt(g, 86, Y(d), d === 0 ? '1' : '10' + supS(-d), 'lb-m', 'end'); }
    txt(g, 20, 18, 'share of the power sent', 'lb-xs', 'start');
    const COL = ['sent', 'after 4 K', 'after 0.1 K', 'at the chip'];
    COL.forEach((c, i) => txt(g, XS[i], 252, c, 'lb-xs'));
    [216, 346, 476].forEach(x => L3att(g, x, 234, 22, 14));
    const lv = XS.map((x, i) => lineEl(g, 's-ice', 4, { x1: x - WL / 2, y1: Y(2 * i), x2: x + WL / 2, y2: Y(2 * i), 'stroke-linecap': 'round' }));
    const drop = [0, 1, 2].map(i => pathEl(g, 's-ice', 2, { 'stroke-dasharray': '4 3' }));
    const dbT = XS.map((x, i) => txt(g, x + WL / 2 + 8, Y(2 * i), i ? '−' + (20 * i) + ' dB' : '0 dB', 'lb-m tc-gold', 'start'));
    const pw = [txt(g, XS[0], Y(0) + 15, '1 mW sent', 'lb-m tc-ink'), txt(g, XS[3], Y(6) + 15, '1 nW arrives', 'lb-m tc-ink')];
    const big = txt(g, 470, 62, '', 'lb-xl');
    const BIG = ['', '10 × log₁₀ 0.01 = −20 dB', '0.01 × 0.01 × 0.01 = 10⁻⁶', '(−20) + (−20) + (−20) = −60', '10 × log₁₀(10⁻⁶) = −60 dB ✔', '10⁶ × 1 nW = 1 mW'];
    const R1 = ['Three attenuators, each keeping 1% of the power.', 'One attenuator, 10 × log₁₀ 0.01 = 10 × (−2) = −20 dB.', 'Three in a row keep 0.01 × 0.01 × 0.01 = 10⁻⁶.', 'In decibels the stages add, (−20) + (−20) + (−20) = −60 dB.', 'Check, 10 × log₁₀(10⁻⁶) = 10 × (−6) = −60 dB ✔', 'For 1 nW at the chip, the electronics send 10⁶ × 1 nW = 1 mW.'];
    const R2 = ['The scale on the left counts powers of ten, so each step down by one mark is ten times less power.', 'Keeping 1% is a drop of two powers of ten, two marks on the scale.', 'Each step multiplies the power by 0.01 again, two more marks down.', 'Multiplying shares is the same as adding their decibels, rule (13).', 'The power at the chip sits six powers of ten below what was sent.', 'Along the way the pulse’s height shrinks 1,000 times, because 1,000 × 1,000 = 10⁶.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        const nSteps = k === 0 ? 0 : k === 1 ? 1 : 3;
        lv.forEach((l, i) => { const on = i <= nSteps; show(l, on); if (on) op(l, k === 2 && i > 1 ? sm(S.t * 1.2 - (i - 1) * 1.2) : k === 1 && i === 1 ? e : 1); });
        drop.forEach((d, i) => { const on = i < nSteps; show(d, on); if (on) { const x = XS[i] + WL / 2; d.setAttribute('d', `M${x} ${Y(2 * i)} V${Y(2 * i + 2)} H${XS[i + 1] - WL / 2}`); op(d, k === 2 && i > 0 ? sm(S.t * 1.2 - i * 1.2) : k === 1 ? e : 1); } });
        dbT.forEach((t, i) => { const on = k >= 3 && i <= 3; show(t, on); if (on) op(t, k === 3 ? sm(S.t * 1.3 - i * 0.9) : 1); });
        show(pw[0], k === 5); show(pw[1], k === 5); op(pw[0], S.e(1)); op(pw[1], S.e(2));
        setText(big, BIG[k]); op(big, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-e3: the 0.1 K attenuator left out */
  addAnim('fig-L3-e3', () => {
    const g = $('L3e3-g'), r1 = $('L3e3-r1'), r2 = $('L3e3-r2');
    const S = stager('L3e3', 6, [4.4, 5.2, 5.2, 5.4, 6, 6.4], 'L3-ex3-w');
    const L = L3ladder(g, true), P = L3panel(g);
    const CNT = ['1,250', '28.5', '28.5', '0.285'];
    const HD = ['given', 'the 4 K plate', 'the cold plate, no attenuator', 'the bottom plate, 0.01 K', 'noise temperature at the chip', 'compared with all three stages'];
    const F = ['attenuators on 4 K and 0.01 K only', '0.01 × 1,250 + 0.99 × 16.2', 'nothing to soak it up', '0.01 × 28.5 + 0.99 × (3.8 × 10⁻¹¹)', 'x = ln(1 + 1 ÷ 0.285) = ln 4.51 = 1.51', 'noise 0.285 ÷ 0.00384 = 74 times more'];
    const RS = ['the cold plate has none', '= 28.5', '28.5 passes untouched', '= 0.285', 'T = 0.240 K ÷ 1.51 = 0.16 K', '0.16 K ÷ 0.01 K = 16 times the plate'];
    const R1 = ['The same line, with the 0.1 K attenuator missing.', 'The 4 K stage works as before, 28.5 photons.', 'Nothing on the cold plate, so 28.5 photons pass straight through.', 'On the bottom plate, 0.01 × 28.5 + 0.99 × (3.8 × 10⁻¹¹) = 0.285.', 'x = ln 4.51 = 1.51, so T = 0.240 K ÷ 1.51 = 0.16 K.', '74 times the noise of Worked example 1, and 16 times the plate’s temperature.'];
    const R2 = ['How much does one missing part cost? Follow the working below.', '0.01 × 1,250 + 0.99 × 16.2 = 12.5 + 16.0 = 28.5.', 'A plain stretch of cable lets noise through untouched, as in step 3 on the board.', 'The bottom attenuator can only cut the 28.5 by 100 times, to 0.285.', 'The gold marker is this line. The green one is Worked example 1, with all three stages.', 'Each stage can only bring the noise down toward its own plate’s temperature, so every stage is needed.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        L.cnt.forEach((c, i) => { setText(c, k >= i ? (i === 0 || k >= i ? CNT[i] : '') : ''); op(c, k === i ? e : 1); setAttr(c, 'class', 'lb-m ' + (k === i && i > 0 || (k >= 4 && i === 3) ? 'tc-gold' : 'tc-ink')); });
        setText(L.cnt[0], '1,250');
        const ri = k >= 1 && k <= 3 ? k : k >= 4 ? 3 : -1;
        show(L.ring, ri >= 0); if (ri >= 0) L.ring.setAttribute('y', L.rows[ri] - 11);
        op(L.cross, k === 2 ? 0.4 + 0.6 * Math.abs(Math.sin(S.t * 2.4)) : 1);
        setText(P.h, HD[k]); setText(P.f, F[k]); setText(P.r, RS[k]); op(P.f, e); op(P.r, S.e(2));
        show(P.bar, k === 1 || k === 3);
        if (k === 1) P.setBar(12.5 / 28.5 * S.e(1.6), 'kept from above 44%', 'plate’s own 56%');
        if (k === 3) P.setBar(lerp(12.5 / 28.5, 1, S.e(1.6)), 'kept from above, almost all', 'plate’s own 1 × 10⁻¹⁰ of it');
        show(P.th, k >= 4);
        if (k >= 4) { P.m1.set(P.X(0.0431), 214, '0.043 K', ['f-green', 'tc-green'], 'end'); P.m2.set(P.X(0.1594), 214, '0.16 K'); op(P.m2.g, k === 4 ? S.e(2.2) : 1); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-q1: your question, the attenuator ladder, pulse weaker and noise colder */
  addAnim('fig-L3-q1', () => {
    const g = $('L3q1-g'), r1 = $('L3q1-r1'), r2 = $('L3q1-r2');
    const S = stager('L3q1', 6, [4.4, 5.4, 5.4, 5.4, 5.6, 6.4]);
    const ROWS = [78, 128, 178, 228], PLATES = [103, 153, 203], PN = ['4 K', '0.1 K', '0.01 K'], CX = 130, R = mul(9);
    rectEl(g, 'f-heat-soft s-heat', 90, 22, 80, 26, { rx: 5, 'stroke-width': 1.2 }); txt(g, 130, 35, 'electronics', 'lb-xs');
    lineEl(g, 's-ink3', 2.2, { x1: CX, y1: 48, x2: CX, y2: 250 });
    PLATES.forEach((y, i) => { rectEl(g, 'f-metal s-ink3', 62, y - 4, 156, 8, { rx: 2, 'stroke-width': 1 }); txt(g, 56, y, PN[i], 'lb-m', 'end'); L3att(g, CX, y, 26, 18); });
    rectEl(g, 'f-ice-soft s-ice', CX - 26, 250, 52, 22, { rx: 4, 'stroke-width': 1.4 }); txt(g, CX, 261, 'chip', 'lb-xs');
    // the table
    const HX = [262, 418, 508, 612];
    txt(g, HX[0], 40, 'where', 'lb-xs', 'start'); txt(g, HX[1], 40, 'pulse power', 'lb-xs'); txt(g, HX[2], 40, 'noise photons', 'lb-xs'); txt(g, HX[3], 40, 'noise temperature', 'lb-xs');
    lineEl(g, 's-line', 1, { x1: 258, y1: 54, x2: 670, y2: 54 });
    const WH = ['leaving 300 K', 'after the 4 K stage', 'after the 0.1 K stage', 'at the chip'], PWR = ['1', '0.01', '10⁻⁴', '10⁻⁶'], PH = ['1,250', '28.5', '0.384', '0.00384'], TT = ['300 K', '7.0 K', '0.19 K', '0.043 K'];
    const rows = ROWS.map((y, i) => { const hi = rectEl(g, 'f-gold-soft', 256, y - 14, 416, 28, { rx: 6 }); return { hi, t: [txt(g, HX[0], y, WH[i], 'lb-xs', 'start'), txt(g, HX[1], y, PWR[i], 'lb-m tc-ice'), txt(g, HX[2], y, PH[i], 'lb-m tc-heat'), txt(g, HX[3], y, TT[i], 'lb-m tc-ink')] }; });
    const sum = txt(g, 464, 272, 'pulse weaker, same shape · noise cooled from 300 K to 0.043 K', 'lb-xs tc-gold');
    // the travelling pulse and its noise cloud
    const pulse = pathEl(g, 's-ice', 2.4);
    const NDOT = [40, 28, 0, 0], dots = []; for (let i = 0; i < 40; i++) dots.push({ dx: R(), dy: R(), el: circ(g, 'f-heat', 0, 0, 2.2) });
    const R1 = ['A pulse sets off down the cable, with room-temperature noise mixed in.', 'Leaving the electronics, the pulse has power 1 and the noise is 1,250 photons, the noise of 300 K.', 'After the 4 K stage the pulse power is 0.01 and the noise is 28.5 photons, like 7.0 K.', 'After the 0.1 K stage the power is 10⁻⁴ and the noise 0.384 photons, like 0.19 K.', 'At the chip the power is 10⁻⁶ and the noise 0.00384 photons, like 0.043 K.', 'In noise terms the pulse left at 300 K and arrived at about 0.04 K.'];
    const R2 = ['Watch the two columns. The pulse only gets weaker. The noise gets colder.', 'This is the warm noise that any room-temperature cable carries. There are too many photons to draw them all.', 'The attenuator kept 1% of everything and added its plate’s own cold noise.', 'Most of the time there is no noise photon at all on this stretch.', 'The electronics sent the pulse a million times stronger, so it arrives at the strength the qubit needs.', 'The pulse itself was only made weaker, with its shape and timing unchanged. The noise traveling with it is what got cooled.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, ri = k >= 1 && k <= 4 ? k - 1 : k === 5 ? 3 : 0;
        const y1 = ROWS[ri];
        const y = k === 0 ? 62 : lerp(k === 1 ? 52 : ROWS[ri - 1], y1, k <= 4 ? S.e(1.6) : 1);
        pulse.setAttribute('d', L3burst(152, 60, y, 9, t * 8, 5));
        const nd = k === 0 ? 40 : ri === 2 ? ((t * 0.5) % 1 < 0.384 ? 1 : 0) : NDOT[ri];
        dots.forEach((d, i) => { const on = i < nd; show(d.el, on); if (on) pos(d.el, 72 + d.dx * 44 + 3 * Math.sin(t * 2 + i), y - 13 + d.dy * 26); });
        rows.forEach((r, i) => {
          const seen = (k >= 1 && i <= k - 1) || k === 5, cur = k >= 1 && k <= 4 && i === k - 1;
          r.t.forEach((tt, j) => op(tt, j === 0 ? 1 : seen ? (cur ? S.e(1.2) : 1) : 0.12));
          op(r.hi, cur ? S.e(0.8) : k === 5 && (i === 0 || i === 3) ? 0.7 : 0);
        });
        show(sum, k === 5); op(sum, S.e(1.2));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-q2: your question, which metal each cable is made of */
  addAnim('fig-L3-q2', () => {
    const g = $('L3q2-g'), r1 = $('L3q2-r1'), r2 = $('L3q2-r2');
    const S = stager('L3q2', 5, [4.4, 6, 6, 6.4, 6.4]);
    const PY = [30, 70, 112, 160, 208], PN = ['300 K', '50 K', '4 K', '0.1 K', '0.01 K'], XD = 150, XU = 300;
    PY.forEach((y, i) => { rectEl(g, 'f-metal s-ink3', 60, y - 4, 300, 8, { rx: 2, 'stroke-width': 1 }); txt(g, 54, y, PN[i], 'lb-m', 'end'); });
    txt(g, XD, 14, 'pulse cable, down', 'lb-xs'); txt(g, XU, 14, 'reply cable, up', 'lb-xs');
    const dn = lineEl(g, 's-ink3', 5, { x1: XD, y1: 30, x2: XD, y2: 232, 'stroke-linecap': 'round' });
    const upHi = lineEl(g, 's-ink3', 5, { x1: XU, y1: 30, x2: XU, y2: 112, 'stroke-linecap': 'round' });
    const upLo = lineEl(g, 's-green', 6, { x1: XU, y1: 112, x2: XU, y2: 232, 'stroke-linecap': 'round' });
    [112, 160, 208].forEach(y => L3att(g, XD, y + 14, 22, 14));
    L3amp(g, XU, 100, 10); L3amp(g, XU, 194, 9);
    const chip = rectEl(g, 'f-ice-soft s-ice', 120, 232, 210, 26, { rx: 5, 'stroke-width': 1.6 });
    txt(g, 225, 245, 'chip · aluminum and niobium', 'lb-xs');
    const heat = [0, 1, 2, 3].map(i => arrowEl(g, 'heat', 1.6, 7)), heatB = [0, 1, 2, 3].map(i => arrowEl(g, 'heat', 4.5, 13));
    const rep = []; for (let i = 0; i < 4; i++) rep.push(circ(g, 'f-gold', XU, 200, 3.2));
    // the legend on the right
    const LG = [['s-ink3', 'stainless steel', 'not superconducting'], ['s-gold', 'copper (what if?)', 'leaks much more heat'], ['s-green', 'niobium-titanium (NbTi)', 'superconducting below 9 to 10 K'], ['s-ice', 'aluminum on the chip', 'superconducting below 1.2 K']];
    const lg = LG.map(([c, a, b], i) => { const gr = mk('g', {}, g), y = 50 + i * 54; lineEl(gr, c, 6, { x1: 400, y1: y, x2: 430, y2: y, 'stroke-linecap': 'round' }); txt(gr, 442, y - 8, a, 'lb-s', 'start'); txt(gr, 442, y + 10, b, 'lb-xs', 'start'); return gr; });
    const R1 = ['Two cables run through the fridge.', 'The pulse cable is stainless steel all the way down.', 'If it were copper, far more heat would flow down it.', 'The reply cable is niobium-titanium from the bottom plate up to the 4 K amplifier.', 'The chip’s circuit is aluminum and niobium, superconducting below 1.2 K for aluminum.'];
    const R2 = ['The pulse cable carries pulses down, and the reply cable carries the qubit’s answer up.', 'It carries heat poorly, so little heat leaks down to the cold plates. Its extra loss doesn’t matter, because the attenuators throw away most of the pulse anyway.', 'Copper carries electricity well, and the same free electrons carry heat just as well. On the pulse line that is a bad trade.', 'NbTi superconducts below about 9 to 10 K, so the faint reply loses almost nothing. Above the amplifier the reply is strong, and stainless steel is fine there.', 'So the circuit has no resistance to waste the qubit’s energy. Electricity flowing freely matters on the chip and on the reply cable, and nowhere else.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        setAttr(dn, 'class', k === 2 ? 's-gold' : 's-ink3');
        op(dn, k === 0 || k === 1 || k === 2 ? 1 : 0.45); op(upHi, k === 0 || k === 3 ? 1 : 0.45); op(upLo, k === 0 || k === 3 ? 1 : 0.45);
        heat.forEach((a, i) => { const on = k === 1; show(a.g, on); if (on) { const y = PY[i] + 8 + ((t * 18 + i * 9) % 22); a.set(XD - 16, y, XD - 16, y + 12); } });
        heatB.forEach((a, i) => { const on = k === 2; show(a.g, on); if (on) { const y = PY[i] + 6 + ((t * 18 + i * 9) % 10); a.set(XD - 18, y, XD - 18, y + 24); } });
        rep.forEach((d, i) => { const on = k === 3; show(d, on); if (on) pos(d, XU, 228 - ((t * 40 + i * 50) % 200)); });
        setAttr(chip, 'stroke-width', k === 4 ? 3 : 1.6);
        lg.forEach((gr, i) => op(gr, k === 0 ? (i === 1 ? 0.25 : 1) : (k === 1 && i === 0) || (k === 2 && i === 1) || (k === 3 && i === 2) || (k === 4 && i === 3) ? e : 0.25));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L3-m": {"steps": [[2, 2], [2, 100], [100, 220], [220, 340]], "acts": [{"turn": "L3m-a", "at": 0, "to": 2, "goal": 3.0}, {"turn": "L3m-a", "at": 101, "to": 130, "goal": 9.0}, {"turn": "L3m-a", "at": 221, "to": 250, "goal": 3.0}, {"press": "L3m-b1", "at": 253}], "careful": 1},
    "fig-L3-s4": {"steps": [[87, 87], [88, 191], [192, 295], [296, 387], [388, 507], [508, 627]], "careful": 1},
    "fig-L3-s12": {"steps": [[87, 87], [88, 195], [196, 303], [304, 411], [412, 539]]},
    "fig-L3-s17": {"steps": [[0, 0], [0, 120], [120, 260]], "acts": [{"press": "L3s17-b0", "at": 0}, {"press": "L3s17-b1", "at": 121}]},
    "fig-L3-e1": {"steps": [[83, 83], [84, 124], [192, 233], [304, 345], [417, 457], [529, 574]]},
    "fig-L3-e2": {"steps": [[87, 87], [88, 128], [188, 246], [300, 358], [413, 453], [513, 554]]},
    "fig-L3-e3": {"steps": [[87, 87], [88, 128], [192, 295], [296, 337], [405, 449], [525, 566]]},
    "fig-L3-q1": {"steps": [[87, 87], [88, 195], [196, 303], [304, 411], [412, 523], [524, 651]], "careful": 1},
    "fig-L3-q2": {"steps": [[87, 87], [88, 207], [208, 327], [328, 455], [456, 478]], "careful": 1}
  });
})();
