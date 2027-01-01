// The drawings of lesson 7, "The Josephson junction". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, bracket, circ, clamp, clear, fx, line, lineEl, minus, mk, mul, num, op, pathClip, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // readouts may hold <sub>; SVG labels write a subscript as _{x}
  const L7h = (el, s) => { if (el && el._h !== s) { el._h = s; el.innerHTML = s; } };
  const L7set = (el, s) => {
    if (el._s === s) return;
    el._s = s;
    while (el.firstChild) el.removeChild(el.firstChild);
    const re = /_\{([^}]*)\}/g;
    let last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) el.appendChild(document.createTextNode(s.slice(last, m.index)));
      const ts = mk('tspan', { 'baseline-shift': 'sub', 'font-size': '0.74em' }, el);
      ts.textContent = m[1];
      last = re.lastIndex;
    }
    if (last < s.length) el.appendChild(document.createTextNode(s.slice(last)));
  };
  const L7t = (g, x, y, s, cls, anchor) => { const e = txt(g, x, y, '', cls, anchor); L7set(e, s); return e; };
  const Ic = 'I<sub>c</sub>', EJs = 'E<sub>J</sub>', LJs = 'L<sub>J</sub>', P0 = 'Φ<sub>0</sub>';
  const L7n = v => minus(String(v));

  // lowest k eigenvalues of a symmetric tridiagonal matrix (diagonal d, squared off-diagonal o2), by Sturm counting
  const L7eig = (d, o2, k, lo, hi) => {
    const n = d.length;
    const below = x => { let c = 0, q = d[0] - x; if (q < 0) c++; for (let i = 1; i < n; i++) { if (q === 0) q = 1e-300; q = d[i] - x - o2[i - 1] / q; if (q < 0) c++; } return c; };
    const out = [];
    for (let j = 0; j < k; j++) { let a = lo, b = hi; for (let it = 0; it < 52; it++) { const m = (a + b) / 2; if (below(m) > j) b = m; else a = m; } out.push((a + b) / 2); }
    return out;
  };
  // rungs of the bowl EJ[(1 − b)φ²/2 + b(1 − cos φ)] with EJ/h = 15 GHz and EC/h = 0.25 GHz, in GHz above the bottom.
  // Even and odd waves are solved separately on 0..π (the cosine bowl repeats every 2π).
  const L7levels = (b, k) => {
    const EJ = 15, EC = 0.25, N = 300, hh = Math.PI / N, t = 4 * EC / (hh * hh), out = [];
    for (const par of [0, 1]) {
      const d = new Float64Array(N), o2 = new Float64Array(N - 1).fill(t * t);
      for (let i = 0; i < N; i++) { const x = (i + 0.5) * hh; d[i] = 2 * t + EJ * ((1 - b) * x * x / 2 + b * (1 - Math.cos(x))); }
      if (par === 0) { d[0] -= t; d[N - 1] -= t; } else { d[0] += t; d[N - 1] += t; }
      out.push(...L7eig(d, o2, k, 0, 60));
    }
    return out.sort((a, c) => a - c).slice(0, k);
  };
  const L7list = a => a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  /* fig-L7-m: blend the bowl from a coil's parabola to the junction's cosine */
  addAnim('fig-L7-m', () => {
    const g = $('L7m-g'), sl = $('L7m-b'), out = $('L7m-bo'), r1 = $('L7m-r1'), r2 = $('L7m-r2');
    const EJ = 15, X = p => 232 + p * 58, Y = U => 236 - U * 6.6;
    const Ub = (p, b) => EJ * ((1 - b) * p * p / 2 + b * (1 - Math.cos(p)));
    lineEl(g, 's-ink3', 1, { x1: 40, y1: Y(0), x2: X(Math.PI) + 6, y2: Y(0) });
    lineEl(g, 's-ink3', 1, { x1: 40, y1: Y(0), x2: 40, y2: Y(31) });
    [0, 10, 20, 30].forEach(v => { lineEl(g, 's-ink3', 1, { x1: 36, y1: Y(v), x2: 40, y2: Y(v) }); txt(g, 31, Y(v), String(v), 'lb-m', 'end'); });
    txt(g, 18, 14, 'energy in GHz', 'lb-xs', 'start');
    [[-Math.PI, '−π'], [-Math.PI / 2, '−π/2'], [0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']].forEach(([p, l]) => { lineEl(g, 's-ink3', 1, { x1: X(p), y1: Y(0), x2: X(p), y2: Y(0) + 4 }); txt(g, X(p), Y(0) + 14, l, 'lb-m'); });
    txt(g, X(0), Y(0) + 31, 'phase difference φ', 'lb-xs');
    const curve = f => { const pts = []; for (let i = 0; i <= 180; i++) { const p = -Math.PI + TAU * i / 180; pts.push([X(p), Y(f(p))]); } return pts; };
    pathEl(g, 's-ice', 1.6, { d: pathClip(curve(p => Ub(p, 0)), 28, Y(0)), 'stroke-dasharray': '6 5' });
    pathEl(g, 's-gold', 1.6, { d: pathOf(curve(p => Ub(p, 1))), 'stroke-dasharray': '6 5' });
    const bowl = pathEl(g, 's-ink', 2.6);
    // legend
    lineEl(g, 's-ice', 1.6, { x1: 140, y1: 14, x2: 162, y2: 14, 'stroke-dasharray': '6 5' }); txt(g, 167, 14, 'coil', 'lb-xs', 'start');
    lineEl(g, 's-gold', 1.6, { x1: 206, y1: 14, x2: 228, y2: 14, 'stroke-dasharray': '6 5' }); txt(g, 233, 14, 'junction', 'lb-xs', 'start');
    lineEl(g, 's-ink', 2.6, { x1: 292, y1: 14, x2: 314, y2: 14 }); txt(g, 319, 14, 'the bowl now', 'lb-xs', 'start');
    const rg = mk('g', {}, g);
    // gap bars
    txt(g, 562, 32, 'gaps between rungs', 'lb-xs');
    const BX = 572, BW = 92 / 5.4772;
    lineEl(g, 's-ink3', 1, { x1: BX + 92, y1: 48, x2: BX + 92, y2: 208, 'stroke-dasharray': '3 4' });
    txt(g, BX + 92, 222, 'coil gap', 'lb-xs', 'end');
    const rows = [0, 1, 2, 3].map(i => {
      const y = 66 + i * 42;
      txt(g, 458, y, i + ' → ' + (i + 1), 'lb-m', 'start');
      return { y, bar: rectEl(g, i === 0 ? 'f-green' : 'f-ice', BX, y - 7, 10, 14, { rx: 3 }), val: txt(g, 504, y, '', 'lb-m', 'start') };
    });
    const cache = {};
    const lev = v => cache[v] || (cache[v] = L7levels(v / 100, 5));
    let demo = !reduceMotion, dir = -1, hold = 2.6, acc = 0;
    sl.addEventListener('input', () => { demo = false; });
    const cross = (E, b) => { let a = 0, c = Math.PI; if (Ub(c, b) <= E) return c; for (let i = 0; i < 40; i++) { const m = (a + c) / 2; if (Ub(m, b) < E) a = m; else c = m; } return (a + c) / 2; };
    return {
      step(dt) {
        if (!demo) return;
        if (hold > 0) { hold -= dt; return; }
        acc += dt; if (acc < 0.16) return; acc = 0;
        let v = Number(sl.value) + 5 * dir;
        if (v <= 0 || v >= 100) { v = clamp(v, 0, 100); dir = -dir; hold = 3.2; }
        sl.value = String(v);
      },
      draw() {
        const v = Number(sl.value), b = v / 100, E = lev(v);
        setText(out, v + '% junction');
        bowl.setAttribute('d', pathClip(curve(p => Ub(p, b)), 28, Y(0)));
        clear(rg);
        E.forEach((e, n) => {
          const pr = cross(e, b), y = Y(e);
          lineEl(rg, n <= 1 ? 's-green' : 's-ice', n <= 1 ? 3 : 2.4, { x1: X(-pr), y1: y, x2: X(pr), y2: y, 'stroke-linecap': 'round' });
          lineEl(rg, 's-dot', 1, { x1: 96, y1: y, x2: X(-pr) - 4, y2: y, 'stroke-dasharray': '2 3' });
          txt(rg, 46, y, 'rung ' + n, 'lb-m', 'start');
        });
        const gaps = [0, 1, 2, 3].map(i => E[i + 1] - E[i]);
        rows.forEach((r, i) => { r.bar.setAttribute('width', (gaps[i] * BW).toFixed(1)); setText(r.val, gaps[i].toFixed(2) + ' GHz'); });
        const gs = gaps.map(x => x.toFixed(2));
        if (v === 0) {
          L7h(r1, 'Coil bowl. Every gap is ' + gs[0] + ' GHz.');
          L7h(r2, 'Equal gaps. A pulse that lifts 0 to 1 also lifts 1 to 2, 2 to 3 and on up (Lesson 6).');
        } else if (v === 100) {
          L7h(r1, 'Junction bowl. The gaps shrink as you climb, ' + L7list(gs) + ' GHz.');
          L7h(r2, 'The first gap is ' + (gaps[0] - gaps[1]).toFixed(2) + ' GHz bigger than the second, so a pulse tuned to 0 → 1 doesn’t fit 1 → 2.');
        } else {
          L7h(r1, 'A blend, ' + v + '% junction. The gaps are ' + L7list(gs) + ' GHz.');
          L7h(r2, 'The more junction in the bowl, the more its walls lean out, and the more the high rungs squeeze together.');
        }
      }
    };
  });

  /* fig-L7-s1: the sandwich, from above and sliced */
  addAnim('fig-L7-s1', () => {
    const g = $('L7s1-g'), r1 = $('L7s1-r1'), r2 = $('L7s1-r2');
    const S = stager('L7s1', 4, [4.6, 5, 5.2, 6.4]);
    rectEl(g, 'f-panel s-line', 30, 24, 360, 200, { rx: 8, 'stroke-width': 1.2 });
    txt(g, 44, 38, 'seen from above', 'lb-xs', 'start');
    rectEl(g, 'f-metal s-ink3', 50, 104, 320, 28, { 'stroke-width': 1.2 });
    rectEl(g, 'f-metal s-ink2', 196, 50, 28, 154, { 'stroke-width': 1.2, opacity: 0.92 });
    const ov = rectEl(g, 'f-heat-soft s-heat', 196, 104, 28, 28, { 'stroke-width': 2 });
    txt(g, 120, 92, 'bottom aluminum film', 'lb-xs');
    txt(g, 232, 64, 'top aluminum film', 'lb-xs', 'start');
    const jArr = arrowEl(g, 'heat', 1.6, 8); jArr.set(291, 164, 229, 136);
    const jT = [txt(g, 295, 172, 'the junction', 'lb-s tc-heat', 'start'), txt(g, 295, 190, '0.2 µm across', 'lb-xs', 'start')];
    // the slice
    const sl = mk('g', {}, g);
    txt(sl, 545, 30, 'slice through the overlap', 'lb-xs');
    rectEl(sl, 'f-metal s-ink3', 430, 70, 100, 110, { 'stroke-width': 1.2 });
    const ox = rectEl(sl, 'f-heat-soft s-heat', 530, 70, 14, 110, { 'stroke-width': 1.4 });
    rectEl(sl, 'f-metal s-ink3', 544, 70, 116, 110, { 'stroke-width': 1.2 });
    txt(sl, 480, 56, 'aluminum', 'lb-xs'); const oxT = txt(sl, 537, 56, 'oxide', 'lb-xs tc-heat'); txt(sl, 602, 56, 'aluminum', 'lb-xs');
    const br = bracket(sl, 's-heat', 'lb-xs tc-heat'); br.set(530, 544, 192, '1 to 2 nm', true);
    const note = txt(sl, 545, 222, 'oxide drawn much thicker', 'lb-xs');
    const edge = pathEl(sl, 's-edge', 5), wave = pathEl(sl, 's-ice', 2.6);
    const wT = txt(sl, 480, 86, 'pair wave', 'lb-xs on-metal');
    const pairs = [0, 1, 2, 3].map(i => { const gr = mk('g', {}, sl); return { gr, a: circ(gr, 'f-ice edged', 0, 0, 3.4), b: circ(gr, 'f-ice edged', 0, 0, 3.4), y: i % 2 ? 160 : 102, off: i * 0.25 }; });
    const R1 = ['From above, two aluminum strips cross.', 'Cut through the overlap and turn the slice on its side.', 'The filling is aluminum oxide, 1 to 2 nm thick.', 'The Cooper pairs’ wave leaks through the oxide.'];
    const R2 = ['Where they overlap, a patch about 0.2 µm across, is the junction.', 'Aluminum, then a thin oxide, then aluminum again. A sandwich.', 'It is drawn much thicker here. The aluminum films are tens of nanometers thick, far thicker than the oxide.', 'That leak is the Josephson effect. The sandwich that makes it happen is the Josephson junction.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        op(sl, k === 0 ? 0.22 : k === 1 ? 0.22 + 0.78 * e : 1);
        [jArr.g, ...jT].forEach(el => op(el, k === 0 ? e : 0.45));
        setAttr(ov, 'stroke-width', k === 0 ? 2.6 : 2);
        setAttr(ox, 'stroke-width', k === 2 ? 2.6 : 1.4);
        op(br.g, k >= 2 ? (k === 2 ? e : 1) : 0); op(note, k >= 2 ? (k === 2 ? e : 1) : 0);
        setAttr(oxT, 'class', k === 2 ? 'lb-s tc-heat' : 'lb-xs tc-heat');
        const on = k === 3;
        show(edge, on); show(wave, on); show(wT, on);
        if (on) {
          const c = Math.cos(TAU * 0.5 * t), pts = [];
          for (let x = 436; x <= 654; x += 2) {
            const amp = x < 530 ? 1 : x < 544 ? Math.exp(-(x - 530) / 17) : Math.exp(-14 / 17);
            pts.push([x, 125 - 26 * amp * Math.sin((x - 436) / 15) * c]);
          }
          [edge, wave].forEach(w => { w.setAttribute('d', pathOf(pts)); op(w, e); });
        }
        pairs.forEach(p => {
          show(p.gr, on);
          if (!on) return;
          const u = (t * 0.12 + p.off) % 1, x = 440 + u * 210, a = TAU * (t * 0.8 + p.off);
          pos(p.a, x + 5 * Math.cos(a), p.y + 3 * Math.sin(a)); pos(p.b, x - 5 * Math.cos(a), p.y - 3 * Math.sin(a));
          op(p.gr, (x > 524 && x < 550 ? 0.35 : 1) * Math.min(1, (x - 440) / 12, (650 - x) / 12));
        });
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-q1: a junction made layer by layer (Your question 4) */
  addAnim('fig-L7-q1', () => {
    const g = $('L7q1-g'), r1 = $('L7q1-r1'), r2 = $('L7q1-r2');
    const S = stager('L7q1', 6, [4.4, 5.6, 6.2, 5.6, 4.8, 6.6]);
    const Rn = mul(41);
    rectEl(g, 'f-panel s-ink3', 110, 186, 460, 34, { 'stroke-width': 1.2 });
    txt(g, 340, 203, 'silicon chip', 'lb-xs');
    const bot = rectEl(g, 'f-metal s-ink3', 130, 186, 300, 0, { 'stroke-width': 1.2 });
    const oxi = rectEl(g, 'f-heat s-heat', 130, 156, 300, 0, { 'stroke-width': 0.8 });
    const top = mk('path', { class: 'f-metal s-ink2', 'stroke-width': 1.2, d: 'M300 156 V112 H550 V186 H430 V156 Z' }, g);
    const botT = txt(g, 215, 174, 'bottom aluminum', 'lb-xs on-metal'), topT = txt(g, 492, 134, 'top aluminum', 'lb-xs on-metal');
    const vac = txt(g, 585, 24, 'vacuum chamber', 'lb-xs', 'start');
    const oxT = txt(g, 175, 140, 'aluminum oxide', 'lb-xs tc-heat'), oxL = lineEl(g, 's-heat', 1, { x1: 175, y1: 147, x2: 190, y2: 156 });
    const clock = txt(g, 505, 140, 'a little oxygen, a few minutes', 'lb-xs tc-heat');
    const outl = rectEl(g, 's-gold', 300, 106, 130, 86, { fill: 'none', 'stroke-width': 2.2, 'stroke-dasharray': '6 4', rx: 4 });
    const br = bracket(g, 's-gold', 'lb-xs tc-gold'); br.set(300, 430, 96, 'the junction, about 0.2 µm across');
    const eff = txt(g, 365, 36, 'the Josephson effect = pairs tunneling through the oxide', 'lb-xs tc-ice');
    const part = txt(g, 365, 62, 'the Josephson junction = this whole sandwich', 'lb-s tc-gold');
    const arrs = [0, 1].map(() => Drawings.edged(arrowEl, g, 'ice', 2.4, 9));
    const rain = mk('g', {}, g), atoms = [];
    for (let i = 0; i < 34; i++) atoms.push({ c: circ(rain, 'f-ink3', 0, 0, 2.3), u: Rn(), x: Rn(), v: 0.6 + 0.5 * Rn() });
    const oxg = mk('g', {}, g), oxy = [];
    for (let i = 0; i < 14; i++) { const gr = mk('g', {}, oxg); oxy.push({ gr, a: circ(gr, 'f-heat', 0, 0, 2.4), b: circ(gr, 'f-heat', 0, 0, 2.4), u: Rn(), x: Rn() }); }
    const R1 = ['Start with a clean silicon chip.', 'Lay down the bottom aluminum film.', 'Let in a little pure oxygen for a few minutes.', 'Lay down the top aluminum film.', 'Done. A real metal sandwich about 0.2 µm across.', 'The Josephson effect is the physics. The junction is the part.'];
    const R2 = ['Everything happens inside a vacuum chamber, so no air touches the fresh metal.', 'Aluminum is heated until it turns to vapor, and the vapor settles on the chip as a film a few tens of nanometers thick.', 'The top of the aluminum turns into aluminum oxide 1 to 2 nm thick, the insulator. In one study, 0.1 mbar of oxygen for 3 minutes gave about 1.7 nm.', 'It covers the oxide, so the oxide is trapped between two metals. Often both films go through the same stencil from two different angles, so they overlap in one small patch.', 'Every qubit on the chip has one of these, as real as the transistors in a phone.', 'The effect is pairs tunneling through a thin insulator. The junction is the sandwich that makes it happen, built into every qubit.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2), tt = S.t;
        const bh = k === 1 ? 24 * S.e(4.5) : k > 1 ? 24 : 0;
        bot.setAttribute('y', (186 - bh).toFixed(1)); bot.setAttribute('height', bh.toFixed(1));
        const oh = k === 2 ? 5 * S.e(4.5) : k > 2 ? 5 : 0;
        oxi.setAttribute('y', (162 - oh).toFixed(1)); oxi.setAttribute('height', oh.toFixed(1));
        show(top, k >= 3); op(top, k === 3 ? S.e(4) : 1);
        op(botT, k >= 1 ? (k === 1 ? S.e(3) : 1) : 0);
        op(topT, k >= 3 ? (k === 3 ? S.e(4) : 1) : 0);
        op(oxT, k >= 2 ? (k === 2 ? S.e(3) : 1) : 0); op(oxL, k >= 2 ? (k === 2 ? S.e(3) : 1) : 0);
        op(clock, k === 2 ? e : 0); op(vac, k <= 3 ? 1 : 0);
        op(outl, k >= 4 ? (k === 4 ? e : 1) : 0);
        op(br.g, k === 4 ? e : 0);
        op(eff, k === 5 ? e : 0); op(part, k === 5 ? S.e(2) : 0);
        arrs.forEach((a, i) => { show(a.g, k === 5); if (k === 5) { const x = 340 + 50 * i, up = Math.sin(TAU * 0.5 * tt + i * Math.PI) > 0; a.set(x, up ? 174 : 124, x, up ? 128 : 170); } });
        const raining = k === 1 || k === 3;
        show(rain, raining);
        if (raining) {
          const x0 = k === 1 ? 134 : 304, w = k === 1 ? 292 : 242, yEnd = k === 1 ? 186 - bh : 112;
          atoms.forEach(a => { const u = (a.u + tt * 0.55 * a.v) % 1; pos(a.c, x0 + a.x * w, 22 + u * (yEnd - 26)); op(a.c, Math.min(1, (1 - u) * 6)); });
        }
        show(oxg, k === 2);
        if (k === 2) oxy.forEach(o => { const u = (o.u + tt * 0.3) % 1, x = 140 + o.x * 280, y = 24 + u * 126; pos(o.a, x - 2.6, y); pos(o.b, x + 2.6, y); op(o.gr, Math.min(1, (1 - u) * 5)); });
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-s3: phase difference, rule 1 and rule 2 */
  addAnim('fig-L7-s3', () => {
    const g = $('L7s3-g'), sl = $('L7s3-p'), out = $('L7s3-po'), r1 = $('L7s3-r1'), r2 = $('L7s3-r2');
    const vb = [$('L7s3-v0'), $('L7s3-v1')];
    const W = [{ x: 96, y: 92 }, { x: 584, y: 92 }], R = 44;
    W.forEach((w, i) => {
      circ(g, 's-ink3', w.x, w.y, R, { fill: 'none', 'stroke-width': 1.4 });
      lineEl(g, 's-line', 1, { x1: w.x - R - 6, y1: w.y, x2: w.x + R + 6, y2: w.y, 'stroke-dasharray': '3 4' });
      w.sp = lineEl(g, 's-ice', 2.4, { 'stroke-linecap': 'round' }); w.pt = circ(g, 'f-ice', 0, 0, 6);
      txt(g, w.x, w.y + R + 18, i ? 'right metal' : 'left metal', 'lb-xs');
      L7t(g, w.x, w.y + R + 34, i ? 'phase θ_{R}' : 'phase θ_{L}', 'lb-m');
    });
    const ghost = lineEl(g, 's-dot', 1.6, { 'stroke-dasharray': '3 3' });
    const arc = pathEl(g, 's-gold', 2.4), arcT = txt(g, 0, 0, 'φ', 'lb-s tc-gold');
    rectEl(g, 'f-metal s-ink3', 262, 64, 70, 56, { 'stroke-width': 1.2 });
    rectEl(g, 'f-heat-soft s-heat', 332, 64, 12, 56, { 'stroke-width': 1.2 });
    rectEl(g, 'f-metal s-ink3', 344, 64, 70, 56, { 'stroke-width': 1.2 });
    L7t(g, 338, 50, 'junction, I_{c} = 30 nA', 'lb-xs');
    const cur = Drawings.edged(arrowEl, g, 'gold', 4, 13), curT = txt(g, 338, 138, '', 'lb-m tc-ink');
    // the current against φ
    const PX = d => 338 + d * 1.2, PY = I => 216 - I * 0.86;
    lineEl(g, 's-ink3', 1, { x1: PX(-180), y1: PY(0), x2: PX(180), y2: PY(0) });
    [-180, -90, 0, 90, 180].forEach(d => { lineEl(g, 's-ink3', 1, { x1: PX(d), y1: PY(0), x2: PX(d), y2: PY(0) + 4 }); txt(g, PX(d), 252, L7n(d) + '°', 'lb-m'); });
    const pts = []; for (let d = -180; d <= 180; d += 3) pts.push([PX(d), PY(30 * Math.sin(d * Math.PI / 180))]);
    pathEl(g, 's-gold', 2, { d: pathOf(pts) });
    L7t(g, PX(-180), 196, 'I = I_{c} sin φ', 'lb-m tc-gold', 'start');
    const dot = circ(g, 'f-gold s-ink', 0, 0, 6, { 'stroke-width': 1.2 });
    let phi = 30, th = 0, volt = false, demo = !reduceMotion, dd = 0, di = 0;
    const demoList = [30, 90, 0, -90, 150, 30];
    const setV = on => { volt = on; pressed(vb, on ? 1 : 0); };
    sl.addEventListener('input', () => { demo = false; setV(false); phi = Number(sl.value); });
    vb.forEach((b, i) => b.addEventListener('click', () => { demo = false; setV(i === 1); }));
    return {
      step(dt) {
        th += TAU * 0.18 * dt;
        if (volt) { phi += 60 * dt; if (phi > 180) phi -= 360; sl.value = String(5 * Math.round(phi / 5)); }
        else if (demo) { dd += dt; if (dd > 3.2) { dd = 0; di = (di + 1) % demoList.length; phi = demoList[di]; sl.value = String(phi); } }
      },
      draw() {
        if (!volt) phi = Number(sl.value);
        const pr = phi * Math.PI / 180, s = Math.sin(pr), I = 30 * s;
        const ang = [th, th + pr];
        W.forEach((w, i) => { const x = w.x + R * Math.cos(ang[i]), y = w.y - R * Math.sin(ang[i]); line(w.sp, w.x, w.y, x, y); pos(w.pt, x, y); });
        const w = W[1];
        line(ghost, w.x, w.y, w.x + R * Math.cos(th), w.y - R * Math.sin(th));
        const rr = 24, n = 24, ap = [];
        for (let i = 0; i <= n; i++) { const a = th + pr * i / n; ap.push([w.x + rr * Math.cos(a), w.y - rr * Math.sin(a)]); }
        arc.setAttribute('d', pathOf(ap)); show(arc, Math.abs(phi) > 2);
        const am = th + pr / 2; arcT.setAttribute('x', (w.x + 34 * Math.cos(am)).toFixed(1)); arcT.setAttribute('y', (w.y - 34 * Math.sin(am)).toFixed(1));
        show(arcT, Math.abs(phi) > 12);
        const len = 128 * Math.abs(s);
        show(cur.g, len > 6);
        if (len > 6) { if (s > 0) cur.set(338 - len / 2, 92, 338 + len / 2, 92); else cur.set(338 + len / 2, 92, 338 - len / 2, 92); }
        const Iv = num(I, 3), sv = fx(s, 2);
        setText(curT, 'I = ' + Iv + ' nA');
        pos(dot, PX(phi), PY(I));
        setText(out, L7n(Math.round(phi)) + '°');
        if (volt) {
          L7h(r1, 'A voltage turns φ steadily. Right now φ = ' + L7n(Math.round(phi)) + '°, so I = ' + num(I, 2) + ' nA.');
          L7h(r2, 'So the current swings back and forth. Here it is slowed right down, since 1 µV really turns φ 484 million times a second.');
        } else {
          L7h(r1, 'φ = ' + L7n(phi) + '°, so I = ' + Ic + ' sin φ = 30 × ' + sv + ' = ' + Iv + ' nA.');
          L7h(r2, phi === 0 ? 'The two waves are in step, so no current flows.' : Math.abs(phi) === 90 ? 'A quarter turn apart gives the biggest current, ' + Ic + ' = 30 nA' + (phi < 0 ? ', going backward.' : '.') : phi < 0 ? 'A negative φ sends the current backward, from right to left.' : 'No voltage is needed. A current flows whenever the two waves are out of step, and it keeps flowing while φ stays put.');
        }
      }
    };
  });

  /* fig-L7-s6: a tiny turn of the wheel, blown up */
  addAnim('fig-L7-s6', () => {
    const g = $('L7s6-g'), r1 = $('L7s6-r1'), r2 = $('L7s6-r2');
    const S = stager('L7s6', 4, [4.6, 5.2, 6.4, 6.6]);
    const O = { x: 160, y: 140 }, R = 92, th = 40 * Math.PI / 180, dl = 0.35;
    const P = a => [O.x + R * Math.cos(a), O.y - R * Math.sin(a)];
    lineEl(g, 's-line', 1, { x1: O.x - R - 14, y1: O.y, x2: O.x + R + 14, y2: O.y, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-line', 1, { x1: O.x, y1: O.y - R - 14, x2: O.x, y2: O.y + R + 14, 'stroke-dasharray': '3 4' });
    circ(g, 's-ink3', O.x, O.y, R, { fill: 'none', 'stroke-width': 1.4 });
    const [px, py] = P(th);
    lineEl(g, 's-ice', 3, { x1: O.x, y1: O.y, x2: px, y2: O.y });
    lineEl(g, 's-gold', 3, { x1: px, y1: py, x2: px, y2: O.y });
    lineEl(g, 's-ink2', 2, { x1: O.x, y1: O.y, x2: px, y2: py });
    circ(g, 'f-ice', px, py, 5.5);
    const aP = []; for (let i = 0; i <= 12; i++) { const a = th * i / 12; aP.push([O.x + 20 * Math.cos(a), O.y - 20 * Math.sin(a)]); }
    pathEl(g, 's-ink3', 1.4, { d: pathOf(aP) }); txt(g, O.x + 26 * Math.cos(th / 2), O.y - 26 * Math.sin(th / 2), 'θ', 'lb-m tc-ink');
    txt(g, 256, 120, 'sin θ', 'lb-m tc-gold', 'start');
    txt(g, (O.x + px) / 2, O.y + 14, 'cos θ', 'lb-m tc-ice');
    const nud = mk('g', {}, g);
    const [qx, qy] = P(th + dl);
    lineEl(nud, 's-ink3', 1.4, { x1: O.x, y1: O.y, x2: qx, y2: qy, 'stroke-dasharray': '4 3' });
    const aQ = []; for (let i = 0; i <= 12; i++) { const a = th + dl * i / 12; aQ.push(P(a)); }
    pathEl(nud, 's-heat', 3.4, { d: pathOf(aQ) });
    circ(nud, 'f-heat', qx, qy, 4.5);
    const [mx, my] = P(th + dl / 2); txt(nud, mx + 12 * Math.cos(th + dl / 2), my - 12 * Math.sin(th + dl / 2), 'δ', 'lb-s tc-heat');
    const zA = arrowEl(nud, 'ink3', 1.4, 8); zA.set(262, 52, 326, 52);
    // the blown-up walk
    rectEl(g, 'f-surface s-line', 330, 24, 340, 228, { rx: 10, 'stroke-width': 1.2 });
    const ttl = txt(g, 500, 40, 'the tiny walk, blown up', 'lb-xs');
    const big = mk('g', {}, g);
    const A = [600, 214], L = 170, B = [A[0] - L * Math.sin(th), A[1] - L * Math.cos(th)], C = [B[0], A[1]];
    lineEl(big, 's-ink2', 1.2, { x1: A[0], y1: A[1], x2: A[0] + 34 * Math.cos(th), y2: A[1] - 34 * Math.sin(th), 'stroke-dasharray': '4 3' });
    txt(big, A[0] + 38 * Math.cos(th) + 4, A[1] - 38 * Math.sin(th) - 6, 'spoke', 'lb-xs', 'start');
    const lgU = lineEl(big, 's-gold', 3, { x1: C[0], y1: C[1], x2: B[0], y2: B[1] });
    const lgL = lineEl(big, 's-ice', 3, { x1: A[0], y1: A[1], x2: C[0], y2: C[1] });
    lineEl(big, 's-heat', 3.4, { x1: A[0], y1: A[1], x2: B[0], y2: B[1], 'stroke-linecap': 'round' });
    pathEl(big, 's-ink3', 1.2, { d: `M${C[0].toFixed(1)} ${C[1] - 10} H${(C[0] + 10).toFixed(1)} V${C[1]}` });
    const sq = 9, ux = -Math.sin(th), uy = -Math.cos(th), vx = Math.cos(th), vy = -Math.sin(th);
    pathEl(big, 's-ink3', 1.2, { d: `M${(A[0] + ux * sq).toFixed(1)} ${(A[1] + uy * sq).toFixed(1)} L${(A[0] + ux * sq + vx * sq).toFixed(1)} ${(A[1] + uy * sq + vy * sq).toFixed(1)} L${(A[0] + vx * sq).toFixed(1)} ${(A[1] + vy * sq).toFixed(1)}` });
    const tA = []; for (let i = 0; i <= 10; i++) { const a = (50 + 40 * i / 10) * Math.PI / 180; tA.push([B[0] + 22 * Math.cos(a), B[1] + 22 * Math.sin(a)]); }
    pathEl(big, 's-ink3', 1.3, { d: pathOf(tA) }); txt(big, B[0] + 34 * Math.cos(70 * Math.PI / 180), B[1] + 34 * Math.sin(70 * Math.PI / 180), 'θ', 'lb-m tc-ink');
    const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    txt(big, M[0] + 16 * Math.cos(th), M[1] - 16 * Math.sin(th), 'walk δ', 'lb-s tc-heat', 'start');
    const tU = txt(big, C[0] - 8, (B[1] + C[1]) / 2, 'up · cos θ × δ', 'lb-m tc-gold', 'end');
    const tL = txt(big, (A[0] + C[0]) / 2, A[1] + 16, 'left · sin θ × δ', 'lb-m tc-ice');
    const f1 = txt(g, 500, 40, 'height grows by cos θ × δ', 'lb-s tc-gold'), f2 = txt(g, 500, 60, 'across shrinks by sin θ × δ', 'lb-s tc-ice');
    const R1 = ['A point on a wheel of radius 1, at angle θ = 40°.', 'Turn the wheel by a tiny angle δ.', 'Blow up the tiny walk. It is the long side of a small right triangle.', 'So the height grows by cos θ × δ, and the across distance shrinks by sin θ × δ.'];
    const R2 = ['Its height is sin θ = 0.643, and it sits cos θ = 0.766 across from the middle.', 'The point walks δ along the rim, because on a wheel of radius 1 an angle is the distance walked (Toolkit A3). The turn is drawn far bigger than tiny here.', 'The walk is at right angles to the spoke, so this triangle has the same shape as the big one, turned a quarter turn. The angle θ shows up again at its top.', 'The side next to θ is δ × cos θ and the side across from θ is δ × sin θ, by the meaning of sin and cos (Toolkit A3). At 40° with δ = 0.001 (a turn of 0.0573°) that is 0.000766 up ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(nud, k >= 1); op(nud, k === 1 ? e : 1);
        show(big, k >= 2); op(big, k === 2 ? e : 1);
        op(ttl, k === 3 ? 0 : k >= 2 ? 1 : 0.5);
        op(f1, k === 3 ? e : 0); op(f2, k === 3 ? S.e(1.6) : 0);
        setAttr(lgU, 'stroke-width', k === 3 ? 4.4 : 3); setAttr(lgL, 'stroke-width', k === 3 ? 4.4 : 3);
        setAttr(tU, 'class', k === 3 ? 'lb-s tc-gold' : 'lb-m tc-gold'); setAttr(tL, 'class', k === 3 ? 'lb-s tc-ice' : 'lb-m tc-ice');
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-s11: the area under sin, and the wheel point moving left */
  addAnim('fig-L7-s11', () => {
    const g = $('L7s11-g'), r1 = $('L7s11-r1'), r2 = $('L7s11-r2');
    const S = stager('L7s11', 5, [4.2, 5, 6.4, 6.4, 6.8]);
    const X = a => 60 + a / Math.PI * 300, Y = v => 200 - v * 130, w = Math.PI / 12;
    const strips = [];
    for (let i = 0; i < 12; i++) { const m = (i + 0.5) * w, hgt = Math.sin(m); strips.push({ r: rectEl(g, 'f-gold-soft s-gold', X(i * w), Y(hgt), X(w) - X(0), Y(0) - Y(hgt), { 'stroke-width': 1.2 }), hgt }); }
    const cum = []; strips.reduce((s, o, i) => (cum[i] = s + o.hgt * w), 0);
    lineEl(g, 's-ink3', 1, { x1: 54, y1: Y(0), x2: 372, y2: Y(0) });
    lineEl(g, 's-ink3', 1, { x1: 60, y1: Y(0), x2: 60, y2: Y(1.08) });
    [[0, '0'], [1, '1']].forEach(([v, l]) => { lineEl(g, 's-ink3', 1, { x1: 56, y1: Y(v), x2: 60, y2: Y(v) }); txt(g, 51, Y(v), l, 'lb-m', 'end'); });
    [[0, '0'], [Math.PI / 2, '90°'], [Math.PI, '180°']].forEach(([a, l]) => { lineEl(g, 's-ink3', 1, { x1: X(a), y1: Y(0), x2: X(a), y2: Y(0) + 4 }); txt(g, X(a), Y(0) + 14, l, 'lb-m'); });
    const sp = []; for (let i = 0; i <= 90; i++) { const a = Math.PI * i / 90; sp.push([X(a), Y(Math.sin(a))]); }
    pathEl(g, 's-ink2', 2.4, { d: pathOf(sp) });
    txt(g, 252, 64, 'sin θ', 'lb-m tc-ink', 'start');
    const one = mk('g', {}, g);
    const s4 = strips[4];
    bracket(one, 's-heat', 'lb-xs tc-heat').set(X(4 * w), X(5 * w), Y(0) + 20, 'δθ wide', true);
    txt(one, X(5 * w) + 6, (Y(s4.hgt) + Y(0)) / 2 + 6, 'sin θ tall', 'lb-xs tc-heat', 'start');
    const cnt = txt(g, 210, 238, '', 'lb-m tc-ink');
    // the wheel
    const O = { x: 540, y: 128 }, R = 80;
    lineEl(g, 's-line', 1, { x1: O.x - R - 10, y1: O.y, x2: O.x + R + 10, y2: O.y, 'stroke-dasharray': '3 4' });
    circ(g, 's-ink3', O.x, O.y, R, { fill: 'none', 'stroke-width': 1.4 });
    const spk = lineEl(g, 's-ink2', 2), pnt = circ(g, 'f-ice', O.x + R, O.y, 6);
    const mv = lineEl(g, 's-heat', 4, { 'stroke-linecap': 'round' }), mvT = txt(g, O.x, 238, '', 'lb-m tc-heat');
    const R1 = ['The sine curve from 0 to 180°.', 'One thin strip is sin θ tall and δθ wide.', 'Six strips from 0 to 90°, each π/12 = 0.2618 wide.', 'On the wheel, each strip is how far the point moves left.', 'Keep going to 180°.'];
    const R2 = ['We want the area under it, from 0 up to some angle φ.', 'Its area, sin θ × δθ, is one piece of (9) without the number in front.', 'Their heights add to 3.831, and 3.831 × 0.2618 = 1.003, close to 1.', 'Turning from 0 to 90° moves the point from cos 0 = 1 across to cos 90° = 0, so it moves 1 − cos 90° = 1 ✔', 'Twelve strips add to 2.006, and the point moves from 1 across to cos 180° = −1, so 1 − cos 180° = 2 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, tt = S.t, e = S.e(1);
        let nOn = 0, ang = 0, snap = 0;
        if (k === 2) nOn = Math.min(6, Math.floor(tt / 0.7) + 1);
        else if (k === 3) { nOn = 6; ang = Math.min(1, tt / 4) * Math.PI / 2; snap = Math.floor(ang / w + 1e-9) * w; }
        else if (k === 4) { const p6 = Math.min(1, tt / 4) * 6; nOn = 6 + Math.floor(p6 + 1e-9); ang = Math.PI / 2 + p6 * w; snap = nOn * w; }
        const lit3 = k === 3 ? Math.round(snap / w) : -1;
        strips.forEach((s, i) => {
          const on = k === 1 ? i === 4 : i < nOn;
          op(s.r, on ? 1 : 0);
          setAttr(s.r, 'class', k === 3 && i < lit3 ? 'f-heat-soft s-heat' : 'f-gold-soft s-gold');
        });
        show(one, k === 1); op(one, e);
        const shown = k === 3 ? lit3 : nOn;
        setText(cnt, k >= 2 ? 'area so far = ' + (shown > 0 ? cum[shown - 1] : 0).toFixed(3) : '');
        const x = O.x + R * Math.cos(ang), y = O.y - R * Math.sin(ang), xs = O.x + R * Math.cos(snap);
        line(spk, O.x, O.y, x, y); pos(pnt, x, y);
        show(mv, k >= 3 && snap > 0.01); line(mv, xs, 220, O.x + R, 220);
        setText(mvT, k >= 3 ? 'moved left ' + (1 - Math.cos(snap)).toFixed(3) : '');
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-s18: the cosine series, term by term */
  addAnim('fig-L7-s18', () => {
    const g = $('L7s18-g'), r1 = $('L7s18-r1'), r2 = $('L7s18-r2');
    const S = stager('L7s18', 5, [4.2, 4.6, 5, 5.4, 6]);
    const X = p => 340 + p * 92, Y = v => 112 - v * 66;
    lineEl(g, 's-line', 1, { x1: X(-Math.PI) - 4, y1: Y(0), x2: X(Math.PI) + 4, y2: Y(0), 'stroke-dasharray': '3 4' });
    lineEl(g, 's-ink3', 1, { x1: X(-Math.PI) - 4, y1: 200, x2: X(Math.PI) + 4, y2: 200 });
    [[-Math.PI, '−π'], [-Math.PI / 2, '−π/2'], [0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']].forEach(([p, l]) => { lineEl(g, 's-ink3', 1, { x1: X(p), y1: 200, x2: X(p), y2: 204 }); txt(g, X(p), 214, l, 'lb-m'); });
    [[1, '1'], [0, '0'], [-1, '−1']].forEach(([v, l]) => txt(g, 38, Y(v), l, 'lb-m', 'end'));
    const cur = f => { const pts = []; for (let i = 0; i <= 200; i++) { const p = -Math.PI + TAU * i / 200; pts.push([X(p), Y(f(p))]); } return pathClip(pts, 22, 196); };
    pathEl(g, 's-ink', 2.8, { d: cur(Math.cos) });
    const gs = [
      pathEl(g, 's-heat', 2, { d: cur(() => 1), 'stroke-dasharray': '7 5' }),
      pathEl(g, 's-ice', 2.4, { d: cur(p => 1 - p * p / 2) }),
      pathEl(g, 's-gold', 2.6, { d: cur(p => 1 - p * p / 2 + p ** 4 / 24) })
    ];
    const leg = [['s-ink', 'cos φ', ''], ['s-heat', '1', '7 5'], ['s-ice', '1 − φ²/2', ''], ['s-gold', '1 − φ²/2 + φ⁴/24', '']];
    const legG = leg.map(([c, l, da], i) => { const x = 60 + i * 150, gr = mk('g', {}, g); lineEl(gr, c, 2.4, { x1: x, y1: 238, x2: x + 22, y2: 238, 'stroke-dasharray': da || 'none' }); txt(gr, x + 28, 238, l, 'lb-m', 'start'); return gr; });
    const chk = mk('g', {}, g);
    lineEl(chk, 's-violet', 1.4, { x1: X(0.3), y1: 30, x2: X(0.3), y2: 196, 'stroke-dasharray': '4 3' });
    txt(chk, X(0.3) + 6, 196 - 8, 'φ = 0.3', 'lb-xs tc-violet', 'start');
    txt(chk, 620, 62, 'cos 0.3 = 0.955336', 'lb-m tc-ink', 'end');
    txt(chk, 620, 82, 'sum = 0.955338 ✔', 'lb-m tc-gold', 'end');
    const R1 = ['The cosine curve, from −π to π.', 'First guess · cos φ ≈ 1.', 'Second guess · cos φ ≈ 1 − φ²/2.', 'Third guess · cos φ ≈ 1 − φ²/2 + φ⁴/24.', 'Check at φ = 0.3.'];
    const R2 = ['It starts at 1 when φ = 0 and bends down on both sides.', 'Right at 0 it is perfect. Further out it misses badly.', 'This parabola hugs the curve near 0, then dives below it.', 'The φ⁴ part lifts the parabola back up, so it hugs the curve much further out.', 'cos 0.3 = 0.955336, and 1 − 0.045 + 0.0003375 = 0.955338 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        gs.forEach((p, i) => { const on = k >= i + 1; show(p, on); op(p, k === i + 1 ? e : k === 4 && i < 2 ? 0.35 : on ? (i < k - 1 ? 0.45 : 1) : 0); });
        legG.forEach((l, i) => op(l, i === 0 || k >= i ? 1 : 0.25));
        show(chk, k === 4); op(chk, e);
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-e1: EJ for Ic = 30 nA */
  addAnim('fig-L7-e1', () => {
    const g = $('L7e1-g'), r1 = $('L7e1-r1'), r2 = $('L7e1-r2');
    const S = stager('L7e1', 6, [4.2, 4.6, 4.6, 4.8, 5.2, 6], 'L7-ex1-w');
    const BX = [20, 190, 360, 530], BW = 130;
    const names = ['I_{c}', 'Φ_{0}I_{c}', 'E_{J}', 'E_{J}/h'], vals = ['30 nA', '6.203 × 10⁻²³ J', '9.873 × 10⁻²⁴ J', '14.9 GHz'];
    const box = BX.map((x, i) => ({ r: rectEl(g, 'f-surface s-ink3', x, 50, BW, 48, { rx: 8, 'stroke-width': 1.2 }), n: L7t(g, x + BW / 2, 64, names[i], 'lb-xs'), v: txt(g, x + BW / 2, 84, vals[i], 'lb-m tc-ink') }));
    const ops = ['× Φ_{0}', '÷ 2π', '÷ h'].map((s, i) => { const x = BX[i] + BW; const a = arrowEl(g, 'ink3', 1.6, 8); a.set(x + 3, 74, x + 37, 74); return { a, t: L7t(g, x + 20, 38, s, 'lb-m tc-gold') }; });
    const by = mk('g', {}, g);
    pathEl(by, 's-violet', 1.8, { d: `M85 98 C 85 132, 595 132, 595 102`, 'stroke-dasharray': '5 4' });
    mk('path', { class: 'f-violet', d: 'M595 98 L589 108 L601 108 Z' }, by);
    L7t(by, 340, 141, 'shortcut ÷ 4πe gives 1.490 × 10¹⁰ Hz ✔', 'lb-m tc-violet');
    // GHz ruler and bars
    const GX = f => 60 + f * 33;
    lineEl(g, 's-ink3', 1, { x1: GX(0), y1: 212, x2: GX(16), y2: 212 });
    for (let f = 0; f <= 16; f += 2) { lineEl(g, 's-ink3', 1, { x1: GX(f), y1: 212, x2: GX(f), y2: 216 }); txt(g, GX(f), 226, String(f), 'lb-m'); }
    txt(g, GX(16) + 10, 226, 'GHz', 'lb-xs', 'start');
    const pb = rectEl(g, 'f-ice', GX(0), 156, GX(5) - GX(0), 14, { rx: 3 }), pbT = txt(g, GX(5) + 6, 163, 'one 5 GHz photon', 'lb-xs', 'start');
    const eb = rectEl(g, 'f-gold', GX(0), 182, 0, 16, { rx: 3 }), ebT = L7t(g, GX(14.9) + 6, 190, 'E_{J}/h', 'lb-xs', 'start');
    const ticks = mk('g', {}, g);
    [5, 10].forEach(f => lineEl(ticks, 's-ink', 1.6, { x1: GX(f), y1: 178, x2: GX(f), y2: 202, 'stroke-dasharray': '3 2' }));
    L7t(ticks, GX(7.5), 140, 'three photons fit in E_{J}', 'lb-xs tc-ink');
    const R1 = ['A junction with I<sub>c</sub> = 30 nA.', 'Φ<sub>0</sub> × ' + Ic + ' = 2.0678 × 10⁻¹⁵ × 30 × 10⁻⁹ = 6.203 × 10⁻²³ J.', '÷ 2π gives ' + EJs + ' = 6.203 × 10⁻²³ ÷ 6.283 = 9.873 × 10⁻²⁴ J.', '÷ h gives ' + EJs + '/h = 9.873 × 10⁻²⁴ ÷ (6.626 × 10⁻³⁴) = 14.9 GHz.', 'Shortcut ' + EJs + '/h = ' + Ic + ' ÷ 4πe = 1.490 × 10¹⁰ Hz ✔', '14.9 ÷ 5 = 3.0, about three 5 GHz photons.'];
    const R2 = ['Find ' + EJs + ' = ' + P0 + Ic + ' ÷ 2π. Follow the working below, one line at a time.', 'Work in amps and webers, so 30 nA is 30 × 10⁻⁹ A.', 'This is the Josephson energy in joules, a tiny number.', 'Dividing by h turns an energy into a frequency, the way the course measures qubit energies.', P0 + ' ÷ 2πh = (h/2e) ÷ 2πh = 1 ÷ 4πe, and 4πe = 2.0134 × 10⁻¹⁸ C.', 'The bowl is 2' + EJs + ' deep, so it holds about six of them.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        box.forEach((b, i) => {
          const seen = k === 0 ? i === 0 : i <= Math.min(k, 3);
          op(b.v, seen ? (k === i && i > 0 && k <= 3 ? e : 1) : 0);
          setAttr(b.r, 'class', (k === i && k <= 3) || (k === 4 && (i === 0 || i === 3)) || (k === 5 && i === 3) ? 'f-gold-soft s-gold' : 'f-surface s-ink3');
          setAttr(b.r, 'stroke-width', (k === i && k <= 3) ? 2.2 : 1.2);
        });
        ops.forEach((o, i) => { op(o.a.g, k >= i + 1 ? 1 : 0.3); op(o.t, k >= i + 1 ? 1 : 0.3); });
        show(by, k === 4); op(by, e);
        const showE = k >= 3;
        eb.setAttribute('width', showE ? ((GX(14.9) - GX(0)) * (k === 3 ? S.e(1.6) : 1)).toFixed(1) : '0');
        op(ebT, showE ? 1 : 0);
        show(ticks, k === 5); op(ticks, e);
        op(pb, k >= 3 ? 1 : 0.35); op(pbT, k >= 3 ? 1 : 0.35);
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-e2: the junction's coil size against the current */
  addAnim('fig-L7-e2', () => {
    const g = $('L7e2-g'), r1 = $('L7e2-r1'), r2 = $('L7e2-r2');
    const S = stager('L7e2', 6, [4.2, 4.6, 5, 5, 5, 6], 'L7-ex2-w');
    const L0 = 10.970, X = I => 80 + I * 18, Y = L => 214 - (L - 8) * 9;
    const LJ = I => L0 / Math.cos(Math.asin(I / 30));
    lineEl(g, 's-ink3', 1, { x1: 80, y1: Y(8), x2: X(30) + 6, y2: Y(8) });
    lineEl(g, 's-ink3', 1, { x1: 80, y1: Y(8), x2: 80, y2: 26 });
    [0, 5, 10, 15, 20, 25, 30].forEach(I => { lineEl(g, 's-ink3', 1, { x1: X(I), y1: Y(8), x2: X(I), y2: Y(8) + 4 }); txt(g, X(I), Y(8) + 14, String(I), 'lb-m'); });
    [10, 15, 20, 25].forEach(L => { lineEl(g, 's-ink3', 1, { x1: 76, y1: Y(L), x2: 80, y2: Y(L) }); txt(g, 72, Y(L), String(L), 'lb-m', 'end'); });
    txt(g, X(15), 248, 'current through the junction, in nA', 'lb-xs');
    L7t(g, 86, 18, 'L_{J} in nH', 'lb-xs', 'start');
    lineEl(g, 's-ice', 1.8, { x1: 80, y1: Y(10), x2: X(30), y2: Y(10), 'stroke-dasharray': '6 5' });
    txt(g, X(30) - 2, Y(10) - 12, 'Lesson 6 coil, 10 nH', 'lb-xs tc-ice', 'end');
    const pts = []; for (let I = 0; I <= 29.2; I += 0.2) pts.push([X(I), Y(LJ(I))]);
    const crv = pathEl(g, 's-gold', 2.8);
    const d0 = circ(g, 'f-gold s-ink', X(0), Y(L0), 6, { 'stroke-width': 1.2 }), d0T = txt(g, 90, 160, '11.0 nH', 'lb-m tc-ink', 'start');
    const g15 = mk('g', {}, g);
    lineEl(g15, 's-violet', 1.4, { x1: X(15), y1: Y(8), x2: X(15), y2: Y(LJ(15)), 'stroke-dasharray': '4 3' });
    lineEl(g15, 's-violet', 1.4, { x1: 80, y1: Y(LJ(15)), x2: X(15), y2: Y(LJ(15)), 'stroke-dasharray': '4 3' });
    txt(g15, X(15) + 8, 92, 'sin φ = 15 ÷ 30 = 0.5', 'lb-xs tc-violet', 'start');
    txt(g15, X(15) + 8, 108, 'φ = 30°, cos φ = 0.866', 'lb-xs tc-violet', 'start');
    const d15 = circ(g, 'f-gold s-ink', X(15), Y(LJ(15)), 6, { 'stroke-width': 1.2 }), d15T = txt(g, X(15) - 10, Y(LJ(15)) - 16, '12.7 nH', 'lb-m tc-ink', 'end');
    const ck = L7t(g, 420, 62, 'L_{J} × E_{J} = (Φ_{0}/2π)² ✔', 'lb-m tc-green');
    const top = txt(g, 420, 40, '2π × 30 nA = 1.885 × 10⁻⁷ A', 'lb-m tc-ink');
    const R1 = ['The same 30 nA junction.', '2π × ' + Ic + ' = 6.283 × 30 × 10⁻⁹ = 1.885 × 10⁻⁷ A.', LJs + ' = 2.0678 × 10⁻¹⁵ ÷ (1.885 × 10⁻⁷) = 11.0 nH.', LJs + ' × ' + EJs + ' = 1.083 × 10⁻³¹ = (' + P0 + ' ÷ 2π)² ✔', 'At 15 nA, sin φ = 0.5, so φ = 30° and cos φ = 0.866.', LJs + ' = 11.0 ÷ 0.866 = 12.7 nH.'];
    const R2 = ['Find its size as a coil, first for a small current and then at 15 nA.', 'This is the bottom of rule (21).', 'About the size of Lesson 6’s 10 nH coil, from a patch 0.2 µm across.', 'The two results of this lesson fit together, since ' + Ic + ' cancels when you multiply them.', 'Rule (3) gives φ from the current. The gold curve is rule (20) for every current.', 'The coil got softer as the current grew. Near 30 nA it softens very fast.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        op(top, k === 1 ? e : k > 1 ? 0.55 : 0);
        const n = k < 2 ? 0 : k === 2 ? Math.max(2, Math.round(pts.length * S.e(2.4))) : pts.length;
        crv.setAttribute('d', n ? pathClip(pts.slice(0, n), 26, 214) : 'M0 0');
        show(d0, k >= 2); show(d0T, k >= 2);
        op(ck, k === 3 ? e : 0);
        show(g15, k >= 4); op(g15, k === 4 ? e : 1);
        show(d15, k === 5); show(d15T, k === 5); op(d15, e); op(d15T, e);
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L7-e3: a junction 1% bigger in area */
  addAnim('fig-L7-e3', () => {
    const g = $('L7e3-g'), r1 = $('L7e3-r1'), r2 = $('L7e3-r2');
    const S = stager('L7e3', 6, [4.2, 5.6, 4.6, 4.6, 4.6, 5.6], 'L7-ex3-w');
    rectEl(g, 'f-metal s-ink3', 40, 66, 120, 120, { 'stroke-width': 1.4 });
    rectEl(g, 'f-metal s-ink3', 196, 66, 120.6, 120.6, { 'stroke-width': 1.4 });
    txt(g, 100, 48, 'before', 'lb-xs'); txt(g, 256, 48, 'after', 'lb-xs');
    txt(g, 100, 202, '200 nm', 'lb-m'); const aT = txt(g, 256, 202, '201 nm', 'lb-m tc-gold');
    const zm = mk('g', {}, g);
    circ(zm, 's-ink3', 316, 186, 9, { fill: 'none', 'stroke-width': 1.2 });
    lineEl(zm, 's-ink3', 1, { x1: 323, y1: 180, x2: 346, y2: 160, 'stroke-dasharray': '3 3' });
    circ(zm, 'f-surface s-ink3', 384, 126, 44, { 'stroke-width': 1.2 });
    rectEl(zm, 'f-metal', 348, 96, 30, 30);
    mk('path', { class: 'f-gold', d: 'M378 96 H388 V136 H348 V126 H378 Z' }, zm);
    txt(zm, 384, 152, '+1 nm rim', 'lb-xs tc-gold');
    const ROW = [['I_{c}', '30 nA', '30.3 nA', '+1%'], ['E_{J}/h', '14.90 GHz', '15.05 GHz', '+1%'], ['L_{J}', '10.97 nH', '10.86 nH', '−1%']];
    txt(g, 520, 40, 'before', 'lb-xs'); txt(g, 598, 40, 'after', 'lb-xs');
    const rows = ROW.map((r, i) => { const y = 72 + i * 44; const gr = mk('g', {}, g); L7t(gr, 440, y, r[0], 'lb-s', 'start'); txt(gr, 520, y, r[1], 'lb-m'); txt(gr, 598, y, r[2], 'lb-m tc-gold'); txt(gr, 668, y, r[3], 'lb-xs tc-gold', 'end'); return gr; });
    const fwd = mk('g', {}, g);
    rectEl(fwd, 'f-green-soft s-green', 446, 204, 220, 30, { rx: 8, 'stroke-width': 1.2 });
    txt(fwd, 556, 219, 'qubit frequency up about 27 MHz', 'lb-xs tc-ink');
    const R1 = ['A 200 nm square junction with ' + Ic + ' = 30 nA.', 'Area × 1.01 means each side × √1.01 = 1.005, from 200 to 201 nm.', 'Same oxide, same ' + 'J<sub>c</sub>, so ' + Ic + ' = 30 × 1.01 = 30.3 nA.', EJs + ' grows in step, 14.90 × 1.01 = 15.05 GHz.', LJs + ' shrinks by the same factor, 10.97 ÷ 1.01 = 10.86 nH.', 'Lesson 8 · this raises the qubit’s frequency by about 27 MHz.'];
    const R2 = ['Make its area 1% bigger with the same oxide. What changes?', 'Just 1 nm more on each side, only a few atoms. The rim is blown up in the circle.', 'Rule (1), ' + Ic + ' = J<sub>c</sub> × A, with the same J<sub>c</sub>.', 'Rule (13), ' + EJs + ' = ' + P0 + Ic + ' ÷ 2π, so 1% more ' + Ic + ' is 1% more ' + EJs + '.', 'Rule (21) has ' + Ic + ' on the bottom, so a bigger ' + Ic + ' makes a smaller, stiffer coil.', 'A few atoms of junction move the qubit by tens of megahertz. That is why each qubit is measured after it is made.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(zm, k >= 1); op(zm, k === 1 ? e : 1); op(aT, k >= 1 ? 1 : 0.3);
        rows.forEach((r, i) => { show(r, k >= i + 2); op(r, k === i + 2 ? e : 1); });
        show(fwd, k === 5); op(fwd, e);
        L7h(r1, R1[k]); L7h(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L7-m": {"steps": [[2, 2], [68, 113], [168, 201]], "acts": [{"turn": "L7m-b", "at": 0, "to": 2, "goal": 0.0}, {"turn": "L7m-b", "at": 61, "to": 120, "goal": 60.0}, {"turn": "L7m-b", "at": 161, "to": 208, "goal": 100.0}]},
    "fig-L7-s1": {"steps": [[91, 91], [92, 111], [192, 211], [296, 423]]},
    "fig-L7-q1": {"steps": [[87, 87], [88, 199], [200, 323], [324, 435], [436, 462], [533, 654]], "careful": 1},
    "fig-L7-s3": {"steps": [[2, 2], [2, 80], [80, 160], [160, 260], [260, 380]], "acts": [{"press": "L7s3-v0", "at": 0}, {"turn": "L7s3-p", "at": 0, "to": 2, "goal": 0.0}, {"turn": "L7s3-p", "at": 3, "to": 42, "goal": 30.0}, {"turn": "L7s3-p", "at": 81, "to": 130, "goal": 90.0}, {"turn": "L7s3-p", "at": 161, "to": 240, "goal": -90.0}, {"press": "L7s3-v1", "at": 261}], "careful": 1},
    "fig-L7-s6": {"steps": [[91, 91], [92, 113], [196, 217], [324, 357]]},
    "fig-L7-s11": {"steps": [[83, 83], [84, 105], [184, 255], [312, 393], [441, 522]]},
    "fig-L7-s18": {"steps": [[83, 83], [84, 105], [176, 197], [276, 297], [385, 406]]},
    "fig-L7-e1": {"steps": [[83, 83], [84, 103], [176, 195], [268, 301], [365, 384], [469, 488]]},
    "fig-L7-e2": {"steps": [[83, 83], [84, 109], [176, 219], [276, 301], [377, 402], [477, 502]]},
    "fig-L7-e3": {"steps": [[83, 83], [84, 105], [196, 217], [288, 309], [381, 402], [473, 494]]}
  });
})();
