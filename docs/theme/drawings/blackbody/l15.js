// The drawings of lesson 15, "Planck's law". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, KB, TAU, WIEN_F, arrowEl, axes, circ, clear, fmt, fx, lerp, line, lineEl, mk, niceStep, op, pathClip, pathEl, pathOf, planckF, pos, pressed, rainbowGrad, rectEl, rjF, sciN, setAttr, setText, share, show, sig, sm, supS, txt, wienF } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L15html = (el, s) => { if (el && el._h !== s) { el._h = s; el.innerHTML = s; } };
  const L15mt = (g, x, y, html, cls, anchor) => { const e = mk('text', { class: cls || 'lb-mth', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g); e.innerHTML = html; return e; };
  const L15i = s => '<tspan font-style="italic">' + s + '</tspan>';
  const L15sup = (s, d) => '<tspan dy="' + (-(d || 6)) + '" font-size="70%">' + s + '</tspan><tspan dy="' + (d || 6) + '">​</tspan>';
  const L15frac = (g, cx, cy, topH, botH, cls) => {
    const gr = mk('g', {}, g);
    const t = L15mt(gr, cx, cy - 12, topH, cls), b = L15mt(gr, cx, cy + 14, botH, cls);
    const bar = lineEl(gr, 's-ink', 1.3, {});
    const fit = () => { let w = 24; try { w = Math.max(t.getBBox().width, b.getBBox().width) + 10; } catch (e) { /* not laid out yet */ } line(bar, cx - w / 2, cy, cx + w / 2, cy); };
    fit();
    return { g: gr, fit };
  };
  const L15uPk = T => planckF(WIEN_F * T, T);
  const L15eHF = L15i('hf') + '/' + L15i('kT');

  /* fig-L15-m: Planck's law with a temperature slider and the two old formulas */
  addAnim('fig-L15-m', () => {
    const g = $('L15m-g'), sl = $('L15m-T'), out = $('L15m-To'), r1 = $('L15m-r1'), r2 = $('L15m-r2'), svg = g.ownerSVGElement;
    const bR = $('L15m-rj'), bW = $('L15m-wn');
    const X0 = 84, X1 = 640, Y0 = 212, Y1 = 46, FMAX = 1000;
    const FX = f => X0 + f / FMAX * (X1 - X0);
    const ax = mk('g', {}, g);
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 });
    [0, 200, 400, 600, 800, 1000].forEach(v => { const x = FX(v); lineEl(g, 's-ink3', 1, { x1: x, y1: Y0, x2: x, y2: Y0 + 4 }); txt(g, x, Y0 + 13, fmt(v), 'lb-m'); });
    mk('rect', { x: FX(430), y: Y0 + 26, width: FX(750) - FX(430), height: 7, fill: rainbowGrad(svg, FX(430), FX(750), 697, 400) }, g);
    txt(g, FX(750) + 8, Y0 + 30, 'visible light', 'lb-xs', 'start');
    txt(g, 300, Y0 + 52, 'frequency in THz', 'lb-xs');
    const yl = txt(g, 34, 26, '', 'lb-xs', 'start');
    const rj = pathEl(g, 's-heat', 2.4, { 'stroke-dasharray': '7 5' }), wn = pathEl(g, 's-gold', 2.4, { 'stroke-dasharray': '3 4' }), pl = pathEl(g, 's-ice', 3);
    const pk = circ(g, 'f-ice', 0, 0, 5.5), pkL = txt(g, 0, 0, '', 'lb-xs tc-ice');
    let onR = true, onW = false, demo = !reduceMotion, ph = 0, userT = false, lastT = -1;
    const setT = (a, b) => { onR = a; onW = b; bR.setAttribute('aria-pressed', String(a)); bW.setAttribute('aria-pressed', String(b)); };
    bR.addEventListener('click', () => { userT = true; setT(!onR, onW); });
    bW.addEventListener('click', () => { userT = true; setT(onR, !onW); });
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        if (demo) { ph += dt; const T = 3500 + 2272 * Math.cos(TAU * ph / 22); sl.value = String(2 * Math.round(T / 2)); }
        if (!userT && !reduceMotion) { const half = Math.floor(ph / 11) % 2; if ((half === 0) !== onR) setT(half === 0, half === 1); }
      },
      draw() {
        const T = Number(sl.value), uPk = L15uPk(T), ymax = 1.3 * uPk, SY = u => Y0 - u / ymax * (Y0 - Y1);
        setText(out, fmt(T) + ' K');
        if (T !== lastT) {
          lastT = T; clear(ax);
          const e = Math.floor(Math.log10(ymax)), unit = Math.pow(10, e), top = ymax / unit, st = niceStep(top);
          lineEl(ax, 's-ink3', 1, { x1: X0, y1: Y0, x2: X0, y2: Y1 - 6 });
          for (let v = 0; v <= top + 1e-9; v += st) { const y = SY(v * unit); lineEl(ax, 's-ink3', 1, { x1: X0 - 4, y1: y, x2: X0, y2: y }); txt(ax, X0 - 7, y, String(sig(v, 3)), 'lb-m', 'end'); }
          setText(yl, 'J per m³ per Hz, in units of 10' + supS(e));
          const P = [], R = [], W = [];
          for (let f = 0.5; f <= FMAX + 1e-9; f += 3) { const fh = f * 1e12, x = FX(f); P.push([x, SY(planckF(fh, T))]); R.push([x, SY(rjF(fh, T))]); W.push([x, SY(wienF(fh, T))]); }
          pl.setAttribute('d', pathOf(P)); rj.setAttribute('d', pathClip(R, Y1 - 6, Y0)); wn.setAttribute('d', pathClip(W, Y1 - 6, Y0));
          const fp = WIEN_F * T / 1e12;
          pos(pk, FX(fp), SY(uPk)); setAttr(pkL, 'x', FX(fp).toFixed(1)); setAttr(pkL, 'y', (SY(uPk) - 14).toFixed(1)); setText(pkL, 'peak ' + Math.round(fp) + ' THz');
          const band = fp < 430 ? 'in the infrared' : fp <= 750 ? 'in visible light' : 'in the ultraviolet';
          setText(r1, 'At ' + fmt(T) + ' K the curve peaks at ' + Math.round(fp) + ' THz, ' + band + '.');
        }
        show(rj, onR); show(wn, onW);
        setText(r2, onR && onW ? 'Each simple formula fits only one end. Planck’s law (blue) fits the whole curve.'
          : onR ? 'Rayleigh–Jeans (orange dashes) matches only at the far left, then shoots off the top. That is the ultraviolet catastrophe.'
          : onW ? 'Wien’s formula (gold dashes) matches on the right, but falls short on the left.'
          : 'Switch on Rayleigh–Jeans or Wien to compare them with Planck’s law.');
      }
    };
  });

  /* fig-L15-s3: the average goes into the box, then f² × f = f³ */
  addAnim('fig-L15-s3', () => {
    const g = $('L15s3-g'), r1 = $('L15s3-r1'), r2 = $('L15s3-r2');
    const S = stager('L15s3', 4, [4.6, 4.8, 5, 6]);
    const top = mk('g', { transform: 'translate(120 80) scale(1.35)' }, g), bot = mk('g', { transform: 'translate(150 182) scale(1.35)' }, g);
    const uf = L15i('u') + '(' + L15i('f') + ') =';
    const G0 = mk('g', {}, top), G2 = mk('g', {}, top), G3 = mk('g', {}, top), G1 = mk('g', {}, bot);
    L15mt(G0, 0, 0, uf, 'lb-mth', 'start'); const a0 = L15frac(G0, 84, 0, '8π' + L15i('f') + '²', L15i('c') + '³'); L15mt(G0, 122, 0, '×', 'lb-mth');
    rectEl(G0, 'f-gold-soft s-gold', 140, -14, 42, 28, { rx: 5, 'stroke-width': 1.4 }); L15mt(G0, 161, 0, '⟨' + L15i('E') + '⟩', 'lb-mth');
    L15mt(G1, 0, 0, '⟨' + L15i('E') + '⟩ =', 'lb-mth', 'start'); const a1 = L15frac(G1, 80, 0, L15i('hf'), 'e' + L15sup(L15eHF) + ' − 1');
    L15mt(G1, 128, 0, 'Lesson 14', 'lb-xs', 'start');
    L15mt(G2, 0, 0, uf, 'lb-mth', 'start'); const a2 = L15frac(G2, 84, 0, '8π' + L15i('f') + '²', L15i('c') + '³'); L15mt(G2, 122, 0, '×', 'lb-mth');
    rectEl(G2, 'f-gold-soft s-gold', 140, -28, 82, 58, { rx: 5, 'stroke-width': 1.4 }); const a3 = L15frac(G2, 181, 0, L15i('hf'), 'e' + L15sup(L15eHF) + ' − 1');
    L15mt(G2, 236, 0, '(3)', 'lb-m', 'start');
    L15mt(G3, 0, 0, uf, 'lb-mth', 'start'); const a4 = L15frac(G3, 110, 0, '8π' + L15i('h') + L15i('f') + '³', L15i('c') + '³ (e' + L15sup(L15eHF) + ' − 1)');
    L15mt(G3, 178, 0, '(4)', 'lb-m', 'start'); L15mt(G3, 202, 0, 'Planck’s law', 'lb-s tc-gold', 'start');
    const arr = arrowEl(g, 'gold', 2, 9);
    const hint = L15mt(g, 340, 222, L15i('f') + '² × ' + L15i('f') + ' = ' + L15i('f') + '³, since 2 + 1 = 3', 'lb-mth tc-gold');
    const R1 = ['The master formula from Lesson 7.', 'Planck’s average energy from Lesson 14.', 'Put it in the box.', 'Tidy up. f² × f = f³.'];
    const R2 = ['u = (waves per m³ per Hz) × (average energy of one wave). The average sits in the box.', 'This is what goes in the box.', 'Now u is 8πf² ÷ c³ times hf ÷ (e<sup>hf/kT</sup> − 1), equation (3).', 'Multiply the tops together and the bottoms together. This is Planck’s law, equation (4).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, t = S.t, fo = 1 - sm(t / 0.35), fi = sm((t - 0.35) / 0.35);
        [a0, a1, a2, a3, a4].forEach(f => f.fit());
        op(G0, k <= 1 ? 1 : k === 2 ? fo : 0);
        op(G2, k === 2 ? fi : k === 3 ? fo : 0);
        op(G3, k === 3 ? fi : 0);
        op(G1, k === 1 ? sm(t / 0.6) : k === 2 ? 1 - 0.7 * sm(t / 0.6) : 0);
        show(arr.g, k === 1); if (k === 1) { arr.set(262, 152, 262 + 66 * S.e(1), 152 - 50 * S.e(1)); op(arr.g, S.e(0.5)); }
        op(hint, k === 3 ? fi : 0);
        setText(r1, R1[k]); L15html(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L15-s7: zoom on the two ends at 1,000 K */
  addAnim('fig-L15-s7', () => {
    const g = $('L15s7-g'), r1 = $('L15s7-r1'), r2 = $('L15s7-r2');
    const S = stager('L15s7', 4, [4.4, 6, 6, 5.4]);
    const T = 1000, X0 = 84, X1 = 640, Y0 = 214, Y1 = 50, KTH = KB * T / H / 1e12;
    const WIN = [[0, 200], [0, 10], [80, 200], [0, 200]];
    // legend above the plot
    [[150, 's-ice', 'none', 'Planck’s law'], [320, 's-heat', '7 5', 'Rayleigh–Jeans'], [490, 's-gold', '3 4', 'Wien']].forEach(([x, c, d, s]) => { lineEl(g, c, 3, { x1: x - 40, y1: 24, x2: x - 14, y2: 24, 'stroke-dasharray': d }); txt(g, x - 8, 24, s, 'lb-xs', 'start'); });
    const ax = mk('g', {}, g);
    txt(g, (X0 + X1) / 2, Y0 + 32, 'frequency in THz, at 1,000 K', 'lb-xs');
    const rj = pathEl(g, 's-heat', 2.4, { 'stroke-dasharray': '7 5' }), wn = pathEl(g, 's-gold', 2.4, { 'stroke-dasharray': '3 4' }), pl = pathEl(g, 's-ice', 3);
    const mk1 = mk('g', {}, g), mk2 = mk('g', {}, g);
    const m1 = lineEl(mk1, 's-ink3', 1.2, { 'stroke-dasharray': '3 3' }), m1l = txt(mk1, 0, 0, 'x = 0.16', 'lb-xs tc-ink');
    const m2 = lineEl(mk2, 's-ink3', 1.2, { 'stroke-dasharray': '3 3' }), m2l = txt(mk2, 0, 0, 'x = 4.8', 'lb-xs tc-ink');
    let from = WIN[0].slice(), cur = WIN[0].slice(), lastK = 0;
    const R1 = ['Planck’s law at 1,000 K, with the two simple formulas.', 'The low-frequency end, up close.', 'The high-frequency end, up close.', 'Each simple formula is right only at its own end.'];
    const R2 = ['Next, watch each end up close.', 'Rayleigh–Jeans sits on Planck’s curve. At x = 0.16 it is only 8.4% high, while Wien is 85% low.', 'Wien’s formula sits on Planck’s curve. At x = 4.8 it is only 0.8% low, while Rayleigh–Jeans is 25 times too high.', 'Planck’s law joins the two ends into one curve.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        if (k !== lastK) { from = cur.slice(); lastK = k; }
        const e = S.e(1.3), to = WIN[k];
        cur = [lerp(from[0], to[0], e), lerp(from[1], to[1], e)];
        const f0 = cur[0], f1 = cur[1], FX = f => X0 + (f - f0) / (f1 - f0) * (X1 - X0);
        let mx = 0; for (let i = 0; i <= 60; i++) { const f = f0 + (f1 - f0) * i / 60; mx = Math.max(mx, planckF(Math.max(f, 1e-3) * 1e12, T)); }
        const ymax = 1.25 * mx, SY = u => Y0 - u / ymax * (Y0 - Y1);
        clear(ax);
        lineEl(ax, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 }); lineEl(ax, 's-ink3', 1, { x1: X0, y1: Y0, x2: X0, y2: Y1 - 6 });
        const st = niceStep(f1 - f0);
        for (let v = Math.ceil(f0 / st - 1e-9) * st; v <= f1 + 1e-9; v += st) { const x = FX(v); lineEl(ax, 's-ink3', 1, { x1: x, y1: Y0, x2: x, y2: Y0 + 4 }); txt(ax, x, Y0 + 13, String(sig(v, 3)), 'lb-m'); }
        const P = [], R = [], W = [];
        for (let i = 0; i <= 160; i++) { const f = Math.max(f0 + (f1 - f0) * i / 160, 1e-3), fh = f * 1e12, x = FX(f); P.push([x, SY(planckF(fh, T))]); R.push([x, SY(rjF(fh, T))]); W.push([x, SY(wienF(fh, T))]); }
        pl.setAttribute('d', pathClip(P, Y1 - 6, Y0)); rj.setAttribute('d', pathClip(R, Y1 - 6, Y0)); wn.setAttribute('d', pathClip(W, Y1 - 6, Y0));
        const fA = 0.16 * KTH, fB = 4.8 * KTH;
        const showA = (k === 1 || k === 3) && fA >= f0 && fA <= f1, showB = (k === 2 || k === 3) && fB >= f0 && fB <= f1;
        show(mk1, showA); show(mk2, showB);
        if (showA) { const x = FX(fA); line(m1, x, Y0, x, Y1); setAttr(m1l, 'x', (x + 6).toFixed(1)); setAttr(m1l, 'y', Y1 + 4); setAttr(m1l, 'text-anchor', 'start'); op(mk1, k === 1 ? S.e(1.6) : 1); }
        if (showB) { const x = FX(fB); line(m2, x, Y0, x, Y1); setAttr(m2l, 'x', (x + 6).toFixed(1)); setAttr(m2l, 'y', Y1 + 4); setAttr(m2l, 'text-anchor', 'start'); op(mk2, k === 2 ? S.e(1.6) : 1); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L15-s11: divide by T³ and squeeze by T, and three curves become one */
  addAnim('fig-L15-s11', () => {
    const g = $('L15s11-g'), r1 = $('L15s11-r1'), r2 = $('L15s11-r2');
    const S = stager('L15s11', 3, [4.6, 5.6, 7]);
    const X0 = 84, X1 = 640, Y0 = 212, Y1 = 46, FM = 1200, TS = [3000, 4000, 5000], CL3 = ['s-ice', 's-gold', 's-heat'], TC = ['tc-ice', 'tc-gold', 'tc-heat'];
    const FX = f => X0 + f / FM * (X1 - X0), ymax = 1.15 * L15uPk(5000), SY = u => Y0 - u / ymax * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: FX, Y: SY, xt: [0, 200, 400, 600, 800, 1000, 1200].map(v => [v, fmt(v)]) });
    const xl = txt(g, (X0 + X1) / 2, Y0 + 32, '', 'lb-xs');
    txt(g, X0, 30, 'energy per m³ per Hz', 'lb-xs', 'start');
    const cv = TS.map((T, i) => pathEl(g, CL3[i], 2.8)), lb = TS.map((T, i) => txt(g, 0, 0, fmt(T) + ' K', 'lb-xs ' + TC[i], 'start'));
    const R1 = ['Planck’s law at 3,000 K, 4,000 K and 5,000 K.', 'Divide each curve’s height by T³.', 'Squeeze each curve sideways by T.'];
    const R2 = ['Hotter curves are taller and reach higher frequencies.', 'Now all three peaks are equally tall, but they still sit at different frequencies.', 'All three land on one shape. That is the stretching rule of Lesson 2, u = T³ × F(f ÷ T). Planck’s law obeys it and gives the exact shape F.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, a = k === 0 ? 0 : k === 1 ? S.e(1.6) : 1, b = k === 2 ? S.e(1.8) : 0;
        TS.forEach((T, i) => {
          const fy = Math.pow(5000 / T, 3 * a), fx = Math.pow(5000 / T, b), pts = [];
          for (let f = 0.5; f * fx <= FM + 1e-9; f += 5) pts.push([FX(f * fx), SY(planckF(f * 1e12, T) * fy)]);
          cv[i].setAttribute('d', pathOf(pts));
          const f30 = 6.45 * KB * T / H / 1e12, x = FX(f30 * fx), y = SY(planckF(f30 * 1e12, T) * fy);
          setAttr(lb[i], 'x', (x + 6).toFixed(1)); setAttr(lb[i], 'y', (y - 8).toFixed(1));
          if (i < 2) op(lb[i], 1 - sm(b / 0.3)); else { setText(lb[i], b > 0.6 ? 'all three' : '5,000 K'); op(lb[i], b > 0.3 && b < 0.6 ? 0 : 1); }
        });
        setText(xl, k === 2 ? 'frequency × (5,000 K ÷ T), in THz' : 'frequency in THz');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L15-s12: a rising count times a falling average makes a hump */
  addAnim('fig-L15-s12', () => {
    const g = $('L15s12-g'), sl = $('L15s12-f'), out = $('L15s12-fo'), r1 = $('L15s12-r1'), r2 = $('L15s12-r2');
    const T = 1000, kT = KB * T, FM = 200, YB = 196, YT = 78;
    const PL = [[40, 210], [255, 425], [470, 640]], TT = ['waves per slice, g', 'energy per wave, ⟨E⟩', 'Planck’s law, u'], CC = ['s-violet', 's-heat', 's-ice'], FC = ['f-violet', 'f-heat', 'f-ice'];
    const C3 = 3.00e8 * 3.00e8 * 3.00e8, gF = f => 8 * Math.PI * f * f / C3, eF = f => share(H * f / kT) * kT, uF = f => gF(f) * eF(f);
    const gMax = gF(FM * 1e12), uMax = uF(WIEN_F * T);
    const fn = [f => gF(f) / gMax, f => eF(f) / kT, f => uF(f) / uMax];
    const mks = PL.map(([a, b], i) => {
      const X = f => a + f / FM * (b - a), Y = v => YB - v * (YB - YT);
      lineEl(g, 's-ink3', 1, { x1: a, y1: YB, x2: b, y2: YB }); lineEl(g, 's-ink3', 1, { x1: a, y1: YB, x2: a, y2: YT - 6 });
      txt(g, a, YB + 13, '0', 'lb-m', 'start'); txt(g, b, YB + 13, '200 THz', 'lb-m', 'end');
      txt(g, (a + b) / 2, 54, TT[i], 'lb-xs');
      const pts = []; for (let f = 0; f <= FM + 1e-9; f += 2) pts.push([X(f), Y(fn[i](Math.max(f, 0.01) * 1e12))]);
      pathEl(g, CC[i], 2.8, { d: pathOf(pts) });
      return { X, Y, i, ln: lineEl(g, 's-ink3', 1.2, { 'stroke-dasharray': '3 3' }), dot: circ(g, FC[i], 0, 0, 5.5) };
    });
    txt(g, 232, 136, '×', 'lb-xl'); txt(g, 447, 136, '=', 'lb-xl');
    txt(g, 340, 226, 'all three at 1,000 K', 'lb-xs');
    let demo = !reduceMotion, ph = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (demo) { ph += dt; const u = (ph % 12) / 12, tri = u < 0.5 ? 2 * u : 2 - 2 * u; sl.value = String(2 * Math.round((2 + 198 * tri) / 2)); } },
      draw() {
        const f = Number(sl.value), fh = f * 1e12;
        setText(out, f + ' THz');
        mks.forEach(m => { const v = fn[m.i](fh), x = m.X(f), y = m.Y(v); line(m.ln, x, YB, x, y); pos(m.dot, x, y); });
        const gv = gF(fh), sv = share(H * fh / kT), uv = uF(fh);
        setText(r1, 'At ' + f + ' THz there are ' + fmt(sig(gv, 3)) + ' waves per m³ per Hz, and each holds ' + sv.toFixed(3) + ' kT on average.');
        const where = Math.abs(f - WIEN_F * T / 1e12) < 12 ? ', near the top of the hump.' : f < WIEN_F * T / 1e12 ? '. Few waves here, so u is still climbing.' : '. Plenty of waves, but nearly empty ones, so u is falling.';
        setText(r2, 'Their product is u = ' + sciN(uv, 2) + ' J per m³ per Hz' + where);
      }
    };
  });

  /* fig-L15-e1: one slice at 300 K */
  addAnim('fig-L15-e1', () => {
    const g = $('L15e1-g'), r1 = $('L15e1-r1'), r2 = $('L15e1-r2');
    const S = stager('L15e1', 6, [4.4, 4.6, 4.6, 5, 5, 5.6], 'L15-ex1-w');
    const T = 300, X0 = 84, X1 = 640, Y0 = 214, Y1 = 50, YM = 2.6e-19;
    const FX = f => X0 + f / 100 * (X1 - X0), SY = u => Y0 - u / YM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 6, X: FX, Y: SY, xt: [0, 20, 40, 60, 80, 100].map(v => [v, String(v)]), yt: [[0, '0'], [1e-19, '1'], [2e-19, '2']] });
    txt(g, (X0 + X1) / 2, Y0 + 32, 'frequency in THz', 'lb-xs');
    txt(g, 34, 26, 'J per m³ per Hz, in units of 10⁻¹⁹', 'lb-xs', 'start');
    const u30 = planckF(3e13, T), x30 = FX(30), y30 = SY(u30);
    const slice = rectEl(g, 'f-gold-soft', FX(29), y30, FX(31) - FX(29), Y0 - y30);
    const P = []; for (let f = 0.25; f <= 100; f += 0.5) P.push([FX(f), SY(planckF(f * 1e12, T))]);
    const R = []; for (let f = 0.25; f <= 100; f += 0.5) R.push([FX(f), SY(rjF(f * 1e12, T))]);
    const rjp = pathEl(g, 's-heat', 2.4, { d: pathClip(R, Y1 - 6, Y0), 'stroke-dasharray': '7 5' });
    pathEl(g, 's-ice', 3, { d: pathOf(P) });
    txt(g, x30, Y0 + 13, '30', 'lb-m tc-gold');
    const dot = circ(g, 'f-gold', x30, y30, 6);
    const up = arrowEl(g, 'heat', 2, 9), upL = txt(g, x30 + 10, Y1 + 12, 'Rayleigh–Jeans is 25 × higher', 'lb-xs tc-heat', 'start');
    const rows = [['slice at 30 THz', 'the gold strip', 'lb-s tc-gold'], ['g = 838', 'waves per m³ per Hz', 'lb-s'], ['⟨E⟩ = 1.65 × 10⁻²² J', 'average energy per wave', 'lb-s'], ['u = 1.38 × 10⁻¹⁹', 'J per m³ per Hz', 'lb-s tc-ice']].map(([a, b, c], i) => {
      const gr = mk('g', {}, g); txt(gr, 440, 58 + i * 34, a, c, 'start'); txt(gr, 440, 74 + i * 34, b, 'lb-xs', 'start'); return gr;
    });
    const chk = txt(g, 440, 194, '✔ the same from equation (4)', 'lb-xs tc-green', 'start');
    const R1 = ['A box at 300 K, and the slice at 30 THz.', 'g = 8πf² ÷ c³ = 838 waves per m³ per Hz.', '⟨E⟩ = 1.65 × 10⁻²² J per wave.', 'u = 838 × 1.65 × 10⁻²² = 1.38 × 10⁻¹⁹ J per m³ per Hz.', 'Check in one go, 8πhf³ ÷ c³ = 1.665 × 10⁻¹⁷, then ÷ 120.5 gives 1.38 × 10⁻¹⁹ ✔', 'Rayleigh–Jeans would give 838 × 4.143 × 10⁻²¹ = 3.47 × 10⁻¹⁸.'];
    const R2 = ['How much energy per m³ per Hz sits there? Follow the working below.', 'That many waves share each hertz of this slice, in every cubic meter.', 'From Lesson 14, Example 1. Only 4% of kT, because the rungs are tall.', 'The blue curve passes right through this point.', 'Same answer straight from Planck’s law.', 'That is 25 times too big, far above the top of this chart.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        rows.forEach((r, i) => op(r, k >= i ? (k === i ? S.e(0.7) : 1) : 0));
        op(slice, 1); op(dot, k >= 3 ? (k === 3 ? S.e(0.7) : 1) : 0);
        op(chk, k >= 4 ? (k === 4 ? S.e(0.7) : 1) : 0);
        show(rjp, k === 5); show(up.g, k === 5); show(upL, k === 5);
        if (k === 5) { up.set(x30, y30 - 10, x30, y30 - 10 - (y30 - 10 - Y1 + 2) * S.e(1.2)); op(rjp, S.e(0.8)); op(upL, S.e(1)); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L15-e2: orange light at the Sun's surface */
  addAnim('fig-L15-e2', () => {
    const g = $('L15e2-g'), r1 = $('L15e2-r1'), r2 = $('L15e2-r2'), svg = g.ownerSVGElement;
    const S = stager('L15e2', 7, [4.6, 4.4, 4.4, 4.6, 4.6, 4.8, 5.6], 'L15-ex2-w');
    const T = 5772, X0 = 84, X1 = 640, Y0 = 212, Y1 = 46, FM = 1200, YM = 1.9e-15;
    const FX = f => X0 + f / FM * (X1 - X0), SY = u => Y0 - u / YM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 6, X: FX, Y: SY, xt: [0, 200, 400, 600, 800, 1000, 1200].map(v => [v, fmt(v)]), yt: [[0, '0'], [0.5e-15, '0.5'], [1e-15, '1'], [1.5e-15, '1.5']] });
    txt(g, 34, 26, 'J per m³ per Hz, in units of 10⁻¹⁵', 'lb-xs', 'start');
    mk('rect', { x: FX(430), y: Y0 + 26, width: FX(750) - FX(430), height: 7, fill: rainbowGrad(svg, FX(430), FX(750), 697, 400) }, g);
    txt(g, FX(750) + 8, Y0 + 30, 'visible light', 'lb-xs', 'start');
    txt(g, 300, Y0 + 52, 'frequency in THz', 'lb-xs');
    const P = []; for (let f = 1; f <= FM; f += 4) P.push([FX(f), SY(planckF(f * 1e12, T))]);
    pathEl(g, 's-ice', 3, { d: pathOf(P) });
    const u5 = planckF(5e14, T), x5 = FX(500), y5 = SY(u5);
    const mline = lineEl(g, 's-gold', 1.6, { x1: x5, y1: Y0, x2: x5, y2: y5, 'stroke-dasharray': '4 3' });
    txt(g, x5, Y0 + 13, '500', 'lb-m tc-gold');
    const dot = circ(g, 'f-gold', x5, y5, 6);
    const ROW = ['kT = 7.971 × 10⁻²⁰ J', 'hf = 3.313 × 10⁻¹⁹ J', 'x = 4.156', 'e<tspan dy="-6" font-size="70%">x</tspan><tspan dy="6">​</tspan> − 1 = 62.8', 'top = 7.71 × 10⁻¹⁴', 'u = 1.23 × 10⁻¹⁵'];
    const rows = ROW.map((s, i) => L15mt(g, 470, 54 + i * 19, s, i === 5 ? 'lb-m tc-ice' : 'lb-m', 'start'));
    const R1 = ['The Sun’s surface at 5,772 K, and orange light at 500 THz.', 'Heat kick, kT = 7.971 × 10⁻²⁰ J.', 'Rung height, hf = 3.313 × 10⁻¹⁹ J.', 'x = hf ÷ kT = 4.156.', 'e<sup>4.156</sup> = 63.8, so e<sup>x</sup> − 1 = 62.8.', 'The top part, 8πhf³ ÷ c³ = 7.71 × 10⁻¹⁴.', 'u = 7.71 × 10⁻¹⁴ ÷ 62.8 = 1.23 × 10⁻¹⁵ J per m³ per Hz.'];
    const R2 = ['Where does it sit on Planck’s curve, and how high? Follow the working below.', 'A heat kick at the Sun’s surface is about 19 times bigger than in a warm room.', 'One rung of a 500 THz wave.', 'One rung is about 4.2 kicks tall, so this wave is past the peak, on the falling side.', 'The wave holds only 0.066 kT, mostly frozen out.', 'Always work out the top and the bottom separately, then divide.', 'The gold dot sits on the curve exactly there, almost 9,000 times higher than Example 1.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        rows.forEach((r, i) => op(r, k >= i + 1 ? (k === i + 1 ? S.e(0.7) : 1) : 0));
        op(dot, k === 6 ? S.e(0.8) : 0); op(mline, k >= 3 ? 1 : 0.45);
        L15html(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L15-e3: Wien ÷ Planck and Rayleigh–Jeans ÷ Planck */
  addAnim('fig-L15-e3', () => {
    const g = $('L15e3-g'), r1 = $('L15e3-r1'), r2 = $('L15e3-r2');
    const S = stager('L15e3', 6, [4.4, 4.6, 4.6, 4.6, 4.6, 6], 'L15-ex3-w');
    const X0 = 84, X1 = 640, Y0 = 214, Y1 = 50, XM = 6, YM = 3;
    const PX = x => X0 + x / XM * (X1 - X0), PY = r => Y0 - r / YM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 6, X: PX, Y: PY, xt: [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)]), yt: [[0, '0'], [1, '1'], [2, '2'], [3, '3']] });
    txt(g, (X0 + X1) / 2, Y0 + 32, 'x = hf ÷ kT', 'lb-xs');
    txt(g, 34, 26, 'formula ÷ Planck’s law', 'lb-xs', 'start');
    lineEl(g, 's-green', 1.6, { x1: X0, y1: PY(1), x2: X1, y2: PY(1), 'stroke-dasharray': '6 5' });
    txt(g, X1, PY(1) + 14, 'perfect match', 'lb-xs tc-green', 'end');
    const W = [], R = []; for (let i = 1; i <= 240; i++) { const x = XM * i / 240; W.push([PX(x), PY(1 - Math.exp(-x))]); R.push([PX(x), PY(Math.expm1(x) / x)]); }
    const wp = pathEl(g, 's-gold', 3), rp = pathEl(g, 's-heat', 3);
    const wl = txt(g, 330, 184, 'Wien ÷ Planck', 'lb-xs tc-gold', 'start'), rl = txt(g, 300, 64, 'Rayleigh–Jeans ÷ Planck', 'lb-xs tc-heat', 'start');
    const dW48 = mk('g', {}, g); circ(dW48, 'f-gold', PX(4.8), PY(0.99177), 6); txt(dW48, PX(4.8) - 8, PY(0.99177) + 15, '0.992', 'lb-xs tc-gold', 'end');
    const dR16 = mk('g', {}, g); circ(dR16, 'f-heat', PX(0.16), PY(1.08444), 6);
    const dW16 = mk('g', {}, g); circ(dW16, 'f-gold', PX(0.16), PY(0.14786), 6);
    const aR48 = mk('g', {}, g), ar = arrowEl(aR48, 'heat', 2, 9); ar.set(PX(4.8), Y1 + 40, PX(4.8), Y1 - 2); txt(aR48, PX(4.8) + 10, Y1 + 12, '25 × too high', 'lb-xs tc-heat', 'start');
    const part = (pts, u) => pathOf(pts.slice(0, Math.max(2, Math.round(pts.length * u))));
    const R1 = ['How far off are the two simple formulas?', 'Wien ÷ Planck = 1 − e<sup>−x</sup>.', 'At x = 4.8, Wien ÷ Planck = 0.9918.', 'Rayleigh–Jeans ÷ Planck = (e<sup>x</sup> − 1) ÷ x.', 'At x = 0.16, Rayleigh–Jeans ÷ Planck = 1.084.', 'Swap the ends and both fail badly.'];
    const R2 = ['Divide each one by Planck’s law. A ratio of 1 means perfect.', 'It climbs toward 1 as x grows.', 'Only 0.8% low. At this end Wien is excellent.', 'It starts at 1 and climbs without limit.', 'Only 8.4% high. At this end Rayleigh–Jeans is excellent.', 'Rayleigh–Jeans is 25 times too high at x = 4.8, and Wien is 85% too low at x = 0.16.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        wp.setAttribute('d', k >= 1 ? part(W, k === 1 ? S.e(1.6) : 1) : 'M0 0'); show(wp, k >= 1); show(wl, k >= 1);
        rp.setAttribute('d', k >= 3 ? pathClip(R.slice(0, Math.max(2, Math.round(R.length * (k === 3 ? S.e(1.6) : 1)))), Y1 - 6, Y0) : 'M0 0'); show(rp, k >= 3); show(rl, k >= 3);
        show(dW48, k === 2 || k === 4); show(dR16, k === 4 || k === 5); show(dW16, k === 5); show(aR48, k === 5);
        if (k === 4) op(dW48, 0.35); else op(dW48, 1);
        L15html(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L15-m": {"steps": [[2, 2], [3, 58], [81, 132], [163, 165], [241, 304]], "acts": [{"turn": "L15m-T", "at": 0, "to": 2, "goal": 5772.0}, {"turn": "L15m-T", "at": 3, "to": 58, "goal": 3000.0}, {"turn": "L15m-T", "at": 81, "to": 132, "goal": 1500.0}, {"press": "L15m-wn", "at": 165}, {"turn": "L15m-T", "at": 241, "to": 304, "goal": 5772.0}]},
    "fig-L15-s3": {"steps": [[91, 91], [92, 113], [188, 203], [288, 303]]},
    "fig-L15-s7": {"steps": [[87, 87], [88, 120], [208, 241], [329, 355]]},
    "fig-L15-s11": {"steps": [[91, 91], [92, 125], [204, 241]]},
    "fig-L15-s12": {"steps": [[2, 2], [7, 46], [85, 124], [164, 209]], "acts": [{"turn": "L15s12-f", "at": 0, "to": 2, "goal": 20.0}, {"turn": "L15s12-f", "at": 3, "to": 50, "goal": 60.0}, {"turn": "L15s12-f", "at": 81, "to": 128, "goal": 100.0}, {"turn": "L15s12-f", "at": 161, "to": 212, "goal": 160.0}]},
    "fig-L15-e1": {"steps": [[87, 87], [88, 103], [180, 195], [273, 287], [373, 388], [473, 498]]},
    "fig-L15-e2": {"steps": [[91, 91], [92, 107], [180, 195], [268, 283], [361, 376], [453, 468], [550, 566]]},
    "fig-L15-e3": {"steps": [[87, 87], [88, 120], [180, 181], [272, 286], [364, 366], [456, 458]]}
  });
})();
