// The drawings of lesson 8, "The transmon qubit". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, TAU, arrowEl, bracket, circ, clamp, clear, lerp, line, lineEl, minus, mk, mul, num, op, pathClip, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, show, sig, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // readouts may hold <sub>; SVG labels write a subscript as _{x}
  const L8h = (el, s) => { if (el && el._h !== s) { el._h = s; el.innerHTML = s; } };
  const L8set = (el, s) => {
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
  const L8t = (g, x, y, s, cls, anchor) => { const e = txt(g, x, y, '', cls, anchor); L8set(e, s); return e; };
  const EJs = 'E<sub>J</sub>', ECs = 'E<sub>C</sub>', f01 = 'f<sub>01</sub>', f12 = 'f<sub>12</sub>';

  // lowest k eigenvalues of a symmetric tridiagonal matrix by Sturm counting
  const L8eig = (d, o2, k, lo, hi) => {
    const n = d.length;
    const below = x => { let c = 0, q = d[0] - x; if (q < 0) c++; for (let i = 1; i < n; i++) { if (q === 0) q = 1e-300; q = d[i] - x - o2[i - 1] / q; if (q < 0) c++; } return c; };
    const out = [];
    for (let j = 0; j < k; j++) { let a = lo, b = hi; for (let it = 0; it < 56; it++) { const m = (a + b) / 2; if (below(m) > j) b = m; else a = m; } out.push((a + b) / 2); }
    return out;
  };
  // exact transmon rungs: H = 4EC(n − ng)² − (EJ/2)(hop to n ± 1), n counts pairs on the pads; energies in the units of EJ and EC
  const L8tr = (EJ, EC, ng, k) => {
    const N = 30, n = 2 * N + 1, d = new Float64Array(n), o2 = new Float64Array(n - 1).fill(EJ * EJ / 4);
    for (let i = 0; i < n; i++) { const q = i - N - ng; d[i] = 4 * EC * q * q; }
    return L8eig(d, o2, k, -EJ - 1, 36 * EC + EJ + 1);
  };
  const L8hz = hz => hz < 1e3 ? Math.round(hz) + ' Hz' : hz < 1e6 ? sig(hz / 1e3, 2) + ' kHz' : hz < 1e9 ? sig(hz / 1e6, 2) + ' MHz' : sig(hz / 1e9, 3) + ' GHz';
  const L8pad = (g, x, y, w, h) => rectEl(g, 'f-metal s-ink3', x, y, w, h, { rx: 3, 'stroke-width': 1.2 });

  /* fig-L8-m: a transmon to scale with a zoom, and its exact ladder */
  addAnim('fig-L8-m', () => {
    const g = $('L8m-g'), sj = $('L8m-ej'), sc = $('L8m-ec'), oj = $('L8m-ejo'), oc = $('L8m-eco'), r1 = $('L8m-r1'), r2 = $('L8m-r2');
    const zb = [$('L8m-z0'), $('L8m-z1'), $('L8m-z2')];
    const svg = g.ownerSVGElement, defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const cp = mk('clipPath', { id: 'L8m-clip' }, defs); mk('rect', { x: 14, y: 24, width: 304, height: 248, rx: 10 }, cp);
    rectEl(g, 'f-panel s-line', 14, 24, 304, 248, { rx: 10, 'stroke-width': 1.2 });
    const zg = mk('g', { 'clip-path': 'url(#L8m-clip)' }, g);
    const CX = 166, CY = 150;
    const lv = [mk('g', {}, zg), mk('g', {}, zg), mk('g', {}, zg)], lb = [mk('g', {}, g), mk('g', {}, g), mk('g', {}, g)];
    // level 0 · the whole qubit, 0.4 px per µm
    L8pad(lv[0], 40, 130, 120, 40); L8pad(lv[0], 172, 130, 120, 40);
    lineEl(lv[0], 's-ink2', 1.4, { x1: 160, y1: CY, x2: 172, y2: CY });
    rectEl(lv[0], 's-heat', 159, 143, 14, 14, { fill: 'none', 'stroke-width': 1.4, 'stroke-dasharray': '3 2' });
    txt(lb[0], 100, 116, 'pad, 300 µm', 'lb-xs'); txt(lb[0], 232, 116, 'pad', 'lb-xs');
    txt(lb[0], 166, 194, 'gap 30 µm, bridged', 'lb-xs');
    lineEl(lb[0], 's-ink2', 2, { x1: 40, y1: 236, x2: 80, y2: 236 }); txt(lb[0], 60, 250, '100 µm', 'lb-xs');
    // level 1 · the bridge, 8 px per µm
    L8pad(lv[1], -120, 0, 166, 300); L8pad(lv[1], 286, 0, 166, 300);
    rectEl(lv[1], 'f-metal s-ink2', 46, 146, 122, 8, { 'stroke-width': 1 });
    rectEl(lv[1], 'f-metal s-ink2', 164, 146, 122, 8, { 'stroke-width': 1 });
    circ(lv[1], 'f-heat', CX, CY, 3);
    txt(lb[1], 30, 120, 'pad', 'lb-xs on-metal'); txt(lb[1], 302, 120, 'pad', 'lb-xs on-metal');
    txt(lb[1], 106, 134, 'thin lead', 'lb-xs'); txt(lb[1], 226, 134, 'thin lead', 'lb-xs');
    txt(lb[1], CX, 176, 'junction here', 'lb-xs tc-heat');
    lineEl(lb[1], 's-ink2', 2, { x1: 46, y1: 236, x2: 126, y2: 236 }); txt(lb[1], 86, 250, '10 µm', 'lb-xs');
    // level 2 · the junction, 400 px per µm
    rectEl(lv[2], 'f-metal s-ink3', -40, 110, 420, 80, { 'stroke-width': 1.2 });
    rectEl(lv[2], 'f-metal s-ink2', 126, -20, 80, 320, { 'stroke-width': 1.2, opacity: 0.92 });
    rectEl(lv[2], 'f-heat-soft s-heat', 126, 110, 80, 80, { 'stroke-width': 2 });
    txt(lb[2], 262, 98, 'bottom film', 'lb-xs'); txt(lb[2], 214, 78, 'top film', 'lb-xs', 'start');
    txt(lb[2], 166, 150, 'junction', 'lb-s tc-heat');
    lineEl(lb[2], 's-ink2', 2, { x1: 30, y1: 236, x2: 110, y2: 236 }); txt(lb[2], 70, 250, '0.2 µm', 'lb-xs');
    const ttl = L8t(g, 166, 44, '', 'lb-xs tc-ink edged');
    // the ladder
    const top = L8t(g, 504, 36, '', 'lb-s');
    txt(g, 504, 56, 'four lowest rungs, solved exactly', 'lb-xs');
    const rung = [0, 1, 2, 3].map(n => ({ ln: lineEl(g, n <= 1 ? 's-green' : 's-ice', n <= 1 ? 3.4 : 2.6, { 'stroke-linecap': 'round' }), lb: txt(g, 372, 0, 'rung ' + n, 'lb-m', 'end') }));
    const ghost = [2, 3].map(() => lineEl(g, 's-dot', 1.6, { 'stroke-dasharray': '5 4' }));
    const gap = [0, 1, 2].map(i => ({ a: arrowEl(g, 'ink3', 1.4, 7), b: arrowEl(g, 'ink3', 1.4, 7), t: L8t(g, 504, 0, '', 'lb-m', 'start') }));
    const cache = {};
    const solve = (EJ, EC) => { const key = EJ + '|' + EC; if (!cache[key]) { const a = L8tr(EJ, EC, 0, 4), b = L8tr(EJ, EC, 0.5, 2); cache[key] = { E: a, wob: Math.abs((a[1] - a[0]) - (b[1] - b[0])) * 1e9 }; } return cache[key]; };
    let zl = 0, zfrom = 0, zp = 1, hold = 0, demo = !reduceMotion;
    const goZ = (k, user) => { if (k === zl && zp >= 1) return; zfrom = zl; zl = k; zp = 0; pressed(zb, k); if (user) demo = false; };
    zb.forEach((b, i) => b.addEventListener('click', () => goZ(i, true)));
    [sj, sc].forEach(s => s.addEventListener('input', () => { demo = false; }));
    const T = ['whole qubit · pads C = ', 'the bridge across the 30 µm gap', 'the junction, 0.2 µm across'];
    const tf = (el, s) => el.setAttribute('transform', `translate(${CX} ${CY}) scale(${s.toFixed(4)}) translate(${-CX} ${-CY})`);
    return {
      step(dt) {
        if (zp < 1) zp = Math.min(1, zp + dt / 1.3);
        else if (demo) { hold += dt; if (hold > 4.2) { hold = 0; goZ((zl + 1) % 3); } }
      },
      draw() {
        const EJ = Number(sj.value), EC = Number(sc.value), R = solve(EJ, EC), E = R.E;
        setText(oj, sig(EJ, 3) + ' GHz'); setText(oc, EC.toFixed(2) + ' GHz');
        // zoom
        const p = sm(zp), fwd = zl === zfrom + 1;
        lb.forEach((el, i) => { const on = i === zl && (zp >= 1 || p > 0.7); show(el, on); op(el, zp >= 1 ? 1 : (p - 0.7) / 0.3); });
        lv.forEach((el, i) => {
          if (zp >= 1) { show(el, i === zl); op(el, 1); el.removeAttribute('transform'); return; }
          if (i === zfrom) { show(el, true); op(el, 1 - p); if (fwd) tf(el, Math.pow(6, p)); else el.removeAttribute('transform'); }
          else if (i === zl) { show(el, true); op(el, p); if (fwd) tf(el, Math.pow(6, p - 1)); else el.removeAttribute('transform'); }
          else show(el, false);
        });
        const Cff = 2.5669699665e-38 / (2 * 6.62607015e-34 * EC * 1e9) * 1e15;
        L8set(ttl, zl === 0 ? T[0] + sig(Cff, 3) + ' fF' : T[zl]);
        // ladder
        const e0 = E[0], span = E[3] - E[0], Y = v => 266 - (v - e0) / span * 180;
        rung.forEach((r, n) => { const y = Y(E[n]); line(r.ln, 384, y, 478, y); r.lb.setAttribute('y', y.toFixed(1)); });
        const g01 = E[1] - E[0];
        ghost.forEach((gl, i) => { const y = Y(e0 + (i + 2) * g01); show(gl, y > 67); line(gl, 384, y, 478, y); });
        const nm = ['f_{01}', 'f_{12}', 'f_{23}'];
        gap.forEach((o, i) => { const ya = Y(E[i]), yb = Y(E[i + 1]), ym = (ya + yb) / 2; o.a.set(494, ym, 494, yb + 2); o.b.set(494, ym, 494, ya - 2); o.t.setAttribute('y', ym.toFixed(1)); L8set(o.t, nm[i] + ' = ' + (E[i + 1] - E[i]).toFixed(2) + ' GHz'); });
        const al = Math.round(((E[2] - E[1]) - g01) * 1000), ratio = EJ / EC, rs = num(ratio, 3);
        L8set(top, 'E_{J}/E_{C} = ' + rs + ' · α = ' + minus(String(al)) + ' MHz');
        const form = Math.sqrt(8 * EJ * EC) - EC;
        L8h(r1, f01 + ' = ' + g01.toFixed(2) + ' GHz and ' + f12 + ' = ' + (E[2] - E[1]).toFixed(2) + ' GHz, so α = ' + minus(String(al)) + ' MHz. ' + EJs + '/' + ECs + ' = ' + rs + '.');
        L8h(r2, 'The formula √(8' + EJs + ECs + ') − ' + ECs + ' gives ' + form.toFixed(2) + ' GHz, ' + (Math.abs(form - g01) < 0.05 ? 'close to' : 'not far from') + ' the computer’s exact ' + g01.toFixed(2) + ' GHz. A stray charge can move ' + f01 + ' by ' + (R.wob < 1 ? 'less than 1 Hz' : 'at most ' + L8hz(R.wob)) + '.' + (ratio < 20 ? ' ' + EJs + '/' + ECs + ' is small, so stray charges shake this qubit.' : ''));
      }
    };
  });

  /* fig-L8-s1: from the layout to the circuit */
  addAnim('fig-L8-s1', () => {
    const g = $('L8s1-g'), r1 = $('L8s1-r1'), r2 = $('L8s1-r2');
    const S = stager('L8s1', 4, [4.6, 5.4, 5.6, 6.6]);
    L8pad(g, 60, 64, 180, 70); L8pad(g, 440, 64, 180, 70);
    rectEl(g, 'f-metal s-ink2', 240, 97, 92, 6, { 'stroke-width': 1 }); rectEl(g, 'f-metal s-ink2', 348, 97, 92, 6, { 'stroke-width': 1 });
    rectEl(g, 'f-heat-soft s-heat', 332, 94, 16, 12, { 'stroke-width': 1.6 });
    txt(g, 150, 99, 'pad 1', 'lb-s on-metal'); txt(g, 530, 99, 'pad 2', 'lb-s on-metal');
    txt(g, 340, 84, 'junction', 'lb-xs tc-heat');
    const fl = mk('g', {}, g);
    [112, 120, 128].forEach(y => arrowEl(fl, 'ice', 1.4, 7).set(244, y, 436, y));
    txt(fl, 340, 146, 'field lines cross the gap', 'lb-xs tc-ice');
    txt(fl, 150, 50, 'plate 1', 'lb-s tc-ice'); txt(fl, 530, 50, 'plate 2', 'lb-s tc-ice');
    const brc = bracket(fl, 's-ice', 'lb-xs tc-ice'); brc.set(60, 620, 160, 'one capacitor C', true);
    // the circuit
    const cir = mk('g', {}, g);
    const XC = 330, XJ = 450, YT = 196, YB = 248;
    lineEl(cir, 's-ink', 2, { x1: XC, y1: YT, x2: XJ, y2: YT }); lineEl(cir, 's-ink', 2, { x1: XC, y1: YB, x2: XJ, y2: YB });
    lineEl(cir, 's-ink', 2, { x1: XC, y1: YT, x2: XC, y2: 217 }); lineEl(cir, 's-ink', 2, { x1: XC, y1: 227, x2: XC, y2: YB });
    lineEl(cir, 's-ink', 3, { x1: XC - 14, y1: 217, x2: XC + 14, y2: 217 }); lineEl(cir, 's-ink', 3, { x1: XC - 14, y1: 227, x2: XC + 14, y2: 227 });
    lineEl(cir, 's-ink', 2, { x1: XJ, y1: YT, x2: XJ, y2: YB });
    lineEl(cir, 's-heat', 2.6, { x1: XJ - 8, y1: 214, x2: XJ + 8, y2: 230 }); lineEl(cir, 's-heat', 2.6, { x1: XJ - 8, y1: 230, x2: XJ + 8, y2: 214 });
    txt(cir, XC + 20, 222, 'C', 'lb-s', 'start'); txt(cir, XJ + 14, 222, 'junction', 'lb-xs tc-heat', 'start');
    txt(cir, XC - 24, YT, 'pad 1', 'lb-xs', 'end'); txt(cir, XC - 24, YB, 'pad 2', 'lb-xs', 'end');
    const lc = mk('g', {}, g);
    const XA = 80, XB = 170;
    lineEl(lc, 's-ink2', 2, { x1: XA, y1: YT, x2: XB, y2: YT }); lineEl(lc, 's-ink2', 2, { x1: XA, y1: YB, x2: XB, y2: YB });
    lineEl(lc, 's-ink2', 2, { x1: XA, y1: YT, x2: XA, y2: 217 }); lineEl(lc, 's-ink2', 2, { x1: XA, y1: 227, x2: XA, y2: YB });
    lineEl(lc, 's-ink2', 3, { x1: XA - 12, y1: 217, x2: XA + 12, y2: 217 }); lineEl(lc, 's-ink2', 3, { x1: XA - 12, y1: 227, x2: XA + 12, y2: 227 });
    pathEl(lc, 's-ice', 2, { d: `M${XB} ${YT} V206 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 V${YB}` });
    txt(lc, 125, 184, 'Lesson 6', 'lb-xs');
    txt(lc, XB + 12, 222, 'L', 'lb-s tc-ice', 'start');
    const sw = arrowEl(lc, 'gold', 2, 9); sw.set(200, 222, 262, 222);
    txt(lc, 231, 208, 'swap the coil', 'lb-xs tc-gold');
    const fm = L8t(g, 594, 222, 'f = 1 ÷ 2π√(L_{J}C)', 'lb-m tc-gold');
    const R1 = ['A transmon from above · pad, bridge, pad.', 'The two pads face each other across the gap.', 'Draw it as a circuit.', 'It is Lesson 6’s circuit with the coil swapped for the junction.'];
    const R2 = ['The junction sits in the middle of the thin bridge that crosses the gap.', 'Field lines run from one pad to the other, so the pads are the two plates of one capacitor.', 'Pad 1 is the top wire and pad 2 the bottom wire. The capacitor and the junction both join them, side by side.', 'So it rings at f = 1 ÷ 2π√(L<sub>J</sub>C), with the junction’s L<sub>J</sub> in place of the coil’s L.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(fl, k >= 1); op(fl, k === 1 ? e : 1);
        show(cir, k >= 2); op(cir, k === 2 ? e : 1);
        show(lc, k === 3); op(lc, e); show(fm, k === 3); op(fm, S.e(1.8));
        L8h(r1, R1[k]); L8h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-q2: one capacitor with two plates (Your question 5) */
  addAnim('fig-L8-q2', () => {
    const g = $('L8q2-g'), r1 = $('L8q2-r1'), r2 = $('L8q2-r2');
    const S = stager('L8q2', 3, [4.6, 5.6, 6.4]);
    L8pad(g, 70, 70, 190, 64); L8pad(g, 416, 70, 190, 64);
    rectEl(g, 'f-metal s-ink2', 260, 99, 70, 6, { 'stroke-width': 1 }); rectEl(g, 'f-metal s-ink2', 346, 99, 70, 6, { 'stroke-width': 1 });
    rectEl(g, 'f-heat-soft s-heat', 330, 96, 16, 12, { 'stroke-width': 1.6 });
    txt(g, 165, 102, 'pad', 'lb-s on-metal'); txt(g, 511, 102, 'pad', 'lb-s on-metal'); txt(g, 338, 86, 'junction', 'lb-xs tc-heat');
    const fl = mk('g', {}, g);
    [114, 122, 130].forEach(y => arrowEl(fl, 'ice', 1.4, 7).set(264, y, 412, y));
    txt(fl, 165, 54, 'plate 1', 'lb-s tc-ice'); txt(fl, 511, 54, 'plate 2', 'lb-s tc-ice');
    const br = bracket(fl, 's-ice', 'lb-xs tc-ice'); br.set(70, 606, 150, 'one capacitor, two plates', true);
    const sum = txt(g, 338, 194, 'one junction + one capacitor across it = one qubit', 'lb-s tc-gold');
    const R1 = ['Pad, junction, pad.', 'The two pads are the two plates of one capacitor.', 'So one qubit is one junction with one capacitor across it.'];
    const R2 = ['It looks like three parts in a row.', 'Field lines run from one pad across the gap to the other. Two capacitors would need four plates, and there are only two.', 'Lesson 8’s whole qubit, in one line.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(fl, k >= 1); op(fl, k === 1 ? e : 1);
        show(sum, k === 2); op(sum, e);
        L8h(r1, R1[k]); L8h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-s16: the uneven ladder, and a pulse that fits only 0 → 1 */
  addAnim('fig-L8-s16', () => {
    const g = $('L8s16-g'), r1 = $('L8s16-r1'), r2 = $('L8s16-r2');
    const S = stager('L8s16', 7, [4.4, 4.4, 5.6, 5.4, 4.8, 5.8, 6.4]);
    const Y = E => 262 - E * 10.4, fp = 5.4772, EC = 0.25;
    const coil = [0, 1, 2, 3].map(n => (n + 0.5) * fp), drop = [0, 1, 2, 3].map(n => EC / 12 * (6 * n * n + 6 * n + 3)), tm = coil.map((v, n) => v - drop[n]);
    txt(g, 135, 30, 'coil part only', 'lb-s'); txt(g, 135, 48, 'equal gaps', 'lb-xs');
    const tR = txt(g, 390, 30, 'with the φ⁴ part', 'lb-s'), sR = txt(g, 390, 48, 'rungs pulled down', 'lb-xs');
    coil.forEach((v, n) => {
      lineEl(g, 's-ice', 2.6, { x1: 70, y1: Y(v), x2: 200, y2: Y(v), 'stroke-linecap': 'round' });
      txt(g, 62, Y(v), 'n = ' + n, 'lb-m', 'end');
      if (n < 3) txt(g, 208, (Y(v) + Y(coil[n + 1])) / 2, '5.477', 'lb-m', 'start');
    });
    const ghost = coil.map(v => lineEl(g, 's-dot', 1.4, { x1: 330, y1: Y(v), x2: 450, y2: Y(v), 'stroke-dasharray': '4 4' }));
    const rr = tm.map((v, n) => lineEl(g, n <= 1 ? 's-green' : 's-ice', 3, { x1: 330, y1: Y(coil[n]), x2: 450, y2: Y(coil[n]), 'stroke-linecap': 'round' }));
    const dl = drop.map((d, n) => txt(g, 458, Y(tm[n]), '−' + d.toFixed(n ? 4 : 4).replace(/0+$/, ''), 'lb-m tc-heat', 'start'));
    const gl = [0, 1, 2].map(i => ({ t: L8t(g, 540, (Y(tm[i]) + Y(tm[i + 1])) / 2 - 7, ['f_{01} = 5.227', 'f_{12} = 4.977', 'f_{23} = 4.727'][i], 'lb-m', 'start'), c: txt(g, 540, (Y(tm[i]) + Y(tm[i + 1])) / 2 + 10, ['computer 5.214', 'computer 4.931', 'computer 4.618'][i], 'lb-xs tc-violet', 'start') }));
    txt(g, 604, 30, 'gaps in GHz', 'lb-xs');
    const ball = circ(g, 'f-gold s-ink', 390, Y(tm[0]), 7, { 'stroke-width': 1.2 });
    const pk = pathEl(g, 's-violet', 2.4);
    const xm = mk('g', {}, g); lineEl(xm, 's-heat', 3, { x1: 372, y1: 0, x2: 388, y2: 16 }); lineEl(xm, 's-heat', 3, { x1: 388, y1: 0, x2: 372, y2: 16 });
    const packet = (xc, yc, ph) => { const pts = []; for (let s = -26; s <= 26; s += 1.5) pts.push([xc + s, yc + 7 * Math.exp(-s * s / 160) * Math.sin(0.7 * s - ph)]); return pathOf(pts); };
    const R1 = ['The φ² part alone is a coil. Its rungs are 5.477 GHz apart.', 'The φ⁴ part pulls the bottom rung down by ¼' + ECs + ' = 0.0625 GHz.', 'Higher rungs drop more · 0.3125, 0.8125 and 1.5625 GHz.', 'So the gaps shrink · 5.227, 4.977 and 4.727 GHz.', 'A pulse at 5.227 GHz lifts the qubit from 0 to 1.', 'The same pulse can’t lift it from 1 to 2.', 'A computer check · 5.214, 4.931 and 4.618 GHz.'];
    const R2 = ['Rung n sits at (n + ½) × 5.477 GHz above the bottom of the bowl, rule (13).', 'Rule (14) with n = 0 gives (0 + 0 + 3) ÷ 12 = ¼ of ' + ECs + '. That is too small to see here.', 'With n = 1, 2 and 3, rule (14) gives 15/12, 39/12 and 75/12 of ' + ECs + ', which is 5/4, 13/4 and 25/4 of 0.25 GHz.', 'Each gap is ' + ECs + ' = 0.25 GHz smaller than the one below it. That is α = −' + ECs + '/h.', 'Its frequency matches the 0 → 1 gap exactly.', 'That step needs 4.977 GHz, so the pulse misses by 250 MHz and the qubit stays on rungs 0 and 1.', 'Solving the exact cosine bowl gives ' + f01 + ' within 13 MHz of the formula, and α = −283 MHz, a little more squeezing than −' + ECs + '.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, tt = S.t, e = S.e(1.2);
        rr.forEach((ln, n) => { const f = k === 0 ? 0 : k === 1 ? (n === 0 ? e : 0) : k === 2 ? (n === 0 ? 1 : e) : 1; const y = Y(coil[n] - drop[n] * f); line(ln, 330, y, 450, y); });
        ghost.forEach(gh => op(gh, k >= 1 ? 1 : 0));
        dl.forEach((d, n) => op(d, (k === 1 && n === 0) || (k >= 2 && k <= 3) ? 1 : 0));
        gl.forEach(o => { op(o.t, k >= 3 ? 1 : 0); op(o.c, k === 6 ? e : 0); });
        setText(sR, k === 5 ? 'misses 1 → 2 by 250 MHz' : 'rungs pulled down'); setAttr(sR, 'class', k === 5 ? 'lb-xs tc-heat' : 'lb-xs');
        const pulse = k === 4 || k === 5;
        show(pk, pulse); show(ball, k >= 4); show(xm, k === 5 && tt > 2.2);
        if (pulse) {
          const yc = k === 4 ? (Y(tm[0]) + Y(tm[1])) / 2 : (Y(tm[1]) + Y(tm[2])) / 2;
          const go = Math.min(1, tt / 2.2), xc = 262 + 110 * go;
          pk.setAttribute('d', packet(k === 5 && tt > 2.2 ? xc - 60 * Math.min(1, (tt - 2.2) / 1.2) : xc, yc, t * 9));
          op(pk, k === 5 && tt > 2.2 ? 1 - Math.min(1, (tt - 2.2) / 1.2) : k === 4 && tt > 2.2 ? Math.max(0, 1 - (tt - 2.2) * 2) : 1);
          if (k === 5) xm.setAttribute('transform', `translate(0 ${(yc - 8).toFixed(1)})`);
        }
        if (k >= 4) { const y0 = Y(tm[0]), y1 = Y(tm[1]); pos(ball, 390, k === 4 ? lerp(y0, y1, sm((tt - 2.2) / 0.8)) : y1); }
        L8h(r1, R1[k]); L8h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-s17: rungs against the stray charge, for three designs */
  addAnim('fig-L8-s17', () => {
    const g = $('L8s17-g'), r1 = $('L8s17-r1'), r2 = $('L8s17-r2');
    const bt = [$('L8s17-b0'), $('L8s17-b1'), $('L8s17-b2')];
    // energies are measured from the lowest point of rung 0 (no stray charge), in units of f01 at a stray charge of ½
    const RAT = [1, 10, 60], TOP = [4.5, 3, 3], X = q => 340 + q * 240, Yd = k => v => 232 - v * 204 / TOP[k];
    lineEl(g, 's-ink3', 1, { x1: X(-1), y1: 246, x2: X(1), y2: 246 });
    [-1, -0.5, 0, 0.5, 1].forEach(q => { lineEl(g, 's-ink3', 1, { x1: X(q), y1: 246, x2: X(q), y2: 250 }); txt(g, X(q), 260, minus(String(q)), 'lb-m'); });
    txt(g, 340, 278, 'stray charge on the pads, in pairs of electrons', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: X(-1), y1: 246, x2: X(-1), y2: 26 });
    const yt = mk('g', {}, g);
    L8t(g, 24, 14, 'energy ÷ f_{01}, measured from the lowest point of rung 0', 'lb-xs', 'start');
    let tk = -1;
    const ticks = k => { if (tk === k) return; tk = k; clear(yt); const Y = Yd(k); for (let v = 0; v <= Math.floor(TOP[k]); v++) { lineEl(yt, 's-ink3', 1, { x1: X(-1) - 4, y1: Y(v), x2: X(-1), y2: Y(v) }); txt(yt, X(-1) - 8, Y(v), String(v), 'lb-m', 'end'); } };
    const data = RAT.map((r, k) => {
      const Y = Yd(k), pts = [[], [], []], half = L8tr(r, 1, 0.5, 2), base = L8tr(r, 1, 0, 1)[0], unit = half[1] - half[0];
      for (let i = 0; i <= 120; i++) { const q = -1 + i / 60, E = L8tr(r, 1, q, 3); for (let m = 0; m < 3; m++) pts[m].push([X(q), Y((E[m] - base) / unit)]); }
      return { pts };
    });
    const cur = [0, 1, 2].map(m => pathEl(g, m <= 1 ? 's-green' : 's-ice', 2.6));
    const lab = [0, 1, 2].map(m => txt(g, X(1) + 8, 0, 'rung ' + m, 'lb-xs', 'start'));
    const mk1 = lineEl(g, 's-violet', 1.4, { 'stroke-dasharray': '4 3' });
    const da = [circ(g, 'f-violet', 0, 0, 5), circ(g, 'f-violet', 0, 0, 5)], fT = L8t(g, 0, 0, 'f_{01}', 'lb-m tc-violet', 'start');
    const R1 = ['Box, ' + EJs + '/' + ECs + ' = 1. The rungs swing up and down wildly.', EJs + '/' + ECs + ' = 10. The rungs only wiggle.', 'Transmon, ' + EJs + '/' + ECs + ' = 60. The rungs are flat lines.'];
    const R2 = ['As the stray charge drifts, ' + f01 + ' swings between about 1 and 4 times ' + ECs + '. The 1999 Cooper-pair box was like this, with ' + EJs + '/' + ECs + ' near 0.44, and its swings faded within about 2 ns.', 'As the stray charge drifts, ' + f01 + ' still wanders by about 3.2%, far too much for a qubit that must keep time.', 'As the stray charge drifts, ' + f01 + ' moves by at most 1.9 kHz out of 5.2 GHz, about 4 parts in 10 million.'];
    let d = 2, t = 0, demo = !reduceMotion, dd = 0;
    const setD = k => { d = k; pressed(bt, k); };
    bt.forEach((b, i) => b.addEventListener('click', () => { demo = false; setD(i); }));
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 6) { dd = 0; setD((d + 1) % 3); } } },
      draw() {
        const D = data[d];
        ticks(d);
        cur.forEach((c, m) => c.setAttribute('d', pathClip(D.pts[m], 26, 244)));
        let yPrev = 1e9;
        lab.forEach((l, m) => { let y = D.pts[m][120][1]; if (yPrev - y < 14) y = yPrev - 14; yPrev = y; show(l, y > 30 && y < 244); l.setAttribute('y', y.toFixed(1)); });
        const i = Math.round(60 + 60 * Math.sin(0.5 * t)), xq = D.pts[0][i][0], y0 = D.pts[0][i][1], y1 = D.pts[1][i][1];
        const yc0 = clamp(y0, 28, 244), yc1 = clamp(y1, 28, 244);
        line(mk1, xq, yc0, xq, yc1); pos(da[0], xq, yc0); pos(da[1], xq, yc1);
        fT.setAttribute('x', (xq + 8).toFixed(1)); fT.setAttribute('y', ((yc0 + yc1) / 2).toFixed(1));
        L8h(r1, R1[d]); L8h(r2, R2[d]);
      }
    };
  });

  /* fig-L8-q1: what is and isn't the qubit (Your question 3) */
  addAnim('fig-L8-q1', () => {
    const g = $('L8q1-g'), r1 = $('L8q1-r1'), r2 = $('L8q1-r2');
    const S = stager('L8q1', 5, [5.2, 5.4, 5.8, 5.6, 6.6]);
    const Rn = mul(17);
    const pads = mk('g', {}, g);
    L8pad(pads, 100, 70, 190, 64); L8pad(pads, 390, 70, 190, 64);
    txt(pads, 195, 102, 'pad', 'lb-s on-metal'); txt(pads, 485, 102, 'pad', 'lb-s on-metal');
    rectEl(g, 'f-metal s-ink2', 290, 99, 40, 6, { 'stroke-width': 1 }); rectEl(g, 'f-metal s-ink2', 350, 99, 40, 6, { 'stroke-width': 1 });
    rectEl(g, 'f-heat-soft s-heat', 330, 95, 20, 14, { 'stroke-width': 1.6 });
    const outl = rectEl(g, 's-gold', 92, 60, 496, 84, { fill: 'none', rx: 8, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' });
    const st = []; for (let i = 0; i < 9; i++) st.push({ c: circ(g, 'f-violet', 0, 0, 3.4), x: 250 + Rn() * 180, y: 56 + Rn() * 96, p: Rn() * TAU });
    const head = txt(g, 340, 40, 'a junction alone', 'lb-s');
    const note = txt(g, 340, 170, '', 'lb-xs');
    const flow = []; for (let i = 0; i < 6; i++) flow.push(circ(g, 'f-ice', 0, 102, 3.6));
    const brP = bracket(g, 's-ink3', 'lb-xs'); brP.set(100, 290, 58, 'pad about 300 µm');
    const jA = arrowEl(g, 'heat', 1.4, 7); jA.set(392, 160, 352, 112);
    // the meter
    rectEl(g, 'track', 618, 60, 28, 140, { rx: 6 });
    const needle = lineEl(g, 's-violet', 3.4, { x1: 612, x2: 652, 'stroke-linecap': 'round' });
    L8t(g, 632, 48, 'f_{01}', 'lb-m tc-violet'); txt(g, 632, 214, 'wobble', 'lb-xs');
    const el = mk('g', {}, g);
    const loopG = mk('g', {}, el);
    rectEl(loopG, 's-ink2', 116, 196, 48, 30, { fill: 'none', 'stroke-width': 2 });
    [[116, 211], [164, 211]].forEach(([x, y]) => { lineEl(loopG, 's-heat', 2.4, { x1: x - 6, y1: y - 6, x2: x + 6, y2: y + 6 }); lineEl(loopG, 's-heat', 2.4, { x1: x - 6, y1: y + 6, x2: x + 6, y2: y - 6 }); });
    txt(el, 140, 244, 'two in a loop, tunable qubit', 'lb-xs');
    rectEl(el, 'f-metal s-ink3', 300, 200, 22, 22, { rx: 3 }); rectEl(el, 'f-metal s-ink3', 358, 200, 22, 22, { rx: 3 });
    lineEl(el, 's-ink2', 2, { x1: 322, y1: 211, x2: 358, y2: 211 });
    lineEl(el, 's-heat', 2.4, { x1: 334, y1: 205, x2: 346, y2: 217 }); lineEl(el, 's-heat', 2.4, { x1: 334, y1: 217, x2: 346, y2: 205 });
    txt(el, 340, 244, 'coupler between qubits', 'lb-xs');
    lineEl(el, 's-ink2', 2, { x1: 470, y1: 211, x2: 596, y2: 211 });
    for (let i = 0; i < 8; i++) { const x = 478 + i * 16; lineEl(el, 's-heat', 2.2, { x1: x - 5, y1: 206, x2: x + 5, y2: 216 }); lineEl(el, 's-heat', 2.2, { x1: x - 5, y1: 216, x2: x + 5, y2: 206 }); }
    txt(el, 540, 244, 'amplifier, up to thousands', 'lb-xs');
    const NOTE = ['its own C is only a few fF', 'this whole circuit is the qubit', 'charge sloshes pad to pad through the junction', 'junction 0.2 µm, 1,500 times smaller than a pad', ''];
    const R1 = ['A junction on its own.', 'Add two big pads across it. The whole circuit is the qubit.', 'The 0 and 1 belong to the whole circuit.', 'A pad is about 300 µm long, and the junction about 0.2 µm.', 'Junctions also sit outside the qubits.'];
    const R2 = ['It is a tiny capacitor by itself, so stray charges nearby shake its frequency (the meter on the right).', 'The pads give about 77.5 fF instead of a few fF, so ' + ECs + ' drops and the meter goes still.', 'Charge sloshes from pad to pad through the junction. Neither the pads nor the junction can do this alone.', 'That is 1,500 times smaller. Almost everything you see under a microscope is capacitor.', 'Tunable qubits use two in a loop, and couplers hold them too. One amplifier design chains 2,037 of them. So a machine has many more junctions than qubits.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        show(pads, k >= 1); op(pads, k === 1 ? e : 1);
        show(outl, k >= 1 && k <= 2); op(outl, k === 1 ? e : 1);
        st.forEach((s, i) => { show(s.c, k <= 1); pos(s.c, s.x + 6 * Math.sin(1.7 * t + s.p), s.y + 5 * Math.cos(1.3 * t + 2 * s.p)); op(s.c, k === 0 ? 1 : 1 - e); });
        setText(head, k === 0 ? 'a junction alone' : 'pad, junction, pad');
        setText(note, NOTE[k]); setAttr(note, 'class', k === 1 ? 'lb-s tc-gold' : k === 3 ? 'lb-xs tc-heat' : 'lb-xs');
        flow.forEach((c, i) => { show(c, k === 2); const u = 0.5 + 0.5 * Math.cos(1.4 * t + i * 0.18), x = 232 + 216 * u; pos(c, x, 102); });
        show(brP.g, k === 3); show(jA.g, k === 3);
        const amp = k === 0 ? 46 : 0.4, ny = 130 + amp * Math.sin(5.3 * t) * Math.cos(2.1 * t + 1);
        line(needle, 612, ny, 652, ny);
        show(el, k === 4); op(el, e);
        L8h(r1, R1[k]); L8h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-e1: a typical transmon, EJ/h = 15 GHz and EC/h = 0.25 GHz */
  addAnim('fig-L8-e1', () => {
    const g = $('L8e1-g'), r1 = $('L8e1-r1'), r2 = $('L8e1-r2');
    const S = stager('L8e1', 7, [4.2, 4.4, 4.4, 4.6, 5, 4.6, 5.8], 'L8-ex1-w');
    const LINES = ['8 × 15 × 0.25 = 30', '√30 = 5.477 GHz = f_{p}', 'f_{01} = 5.477 − 0.25 = 5.227 GHz', 'f_{12} = 5.477 − 0.50 = 4.977 GHz', 'α = 4.977 − 5.227 = −250 MHz', 'E_{J}/E_{C} = 15 ÷ 0.25 = 60', 'computer · 5.214 GHz, −283 MHz'];
    const STG = [1, 2, 3, 4, 4, 5, 6];
    const hl = rectEl(g, 'f-gold-soft', 16, 0, 330, 26, { rx: 6 });
    const L = LINES.map((s, i) => L8t(g, 26, 40 + i * 32, s, 'lb-m tc-ink', 'start'));
    const Y = E => 210 - E * 13.5, R = [0, 5.227, 10.204];
    const rg = R.map((v, n) => ({ ln: lineEl(g, n <= 1 ? 's-green' : 's-ice', 3.4, { x1: 410, y1: Y(v), x2: 500, y2: Y(v), 'stroke-linecap': 'round' }), lb: txt(g, 402, Y(v), 'rung ' + n, 'lb-m', 'end') }));
    const fpG = mk('g', {}, g);
    lineEl(fpG, 's-violet', 1.6, { x1: 410, y1: Y(5.477), x2: 500, y2: Y(5.477), 'stroke-dasharray': '4 3' });
    L8t(fpG, 440, Y(5.477) - 11, 'f_{p} = 5.477', 'lb-xs tc-violet');
    const ga = [0, 1].map(i => ({ a: arrowEl(g, 'ink3', 1.4, 7), b: arrowEl(g, 'ink3', 1.4, 7), t: L8t(g, 522, (Y(R[i]) + Y(R[i + 1])) / 2 + 4, ['f_{01} = 5.227 GHz', 'f_{12} = 4.977 GHz'][i], 'lb-m', 'start'), c: txt(g, 522, (Y(R[i]) + Y(R[i + 1])) / 2 + 20, ['computer 5.214', 'computer 4.931'][i], 'lb-xs tc-violet', 'start') }));
    ga.forEach((o, i) => { const ya = Y(R[i]), yb = Y(R[i + 1]), ym = (ya + yb) / 2; o.a.set(512, ym, 512, yb + 2); o.b.set(512, ym, 512, ya - 2); });
    const al = txt(g, 455, 44, 'α = −250 MHz', 'lb-s tc-heat');
    const given = mk('g', {}, g);
    L8t(given, 180, 96, 'given · E_{J}/h = 15 GHz', 'lb-m tc-ink'); L8t(given, 180, 124, 'given · E_{C}/h = 0.25 GHz', 'lb-m tc-ink');
    txt(given, 180, 160, 'find the rung gaps →', 'lb-xs');
    const gauge = mk('g', {}, g), GX = v => 410 + v * 2.5;
    rectEl(gauge, 'f-green-soft', GX(50), 238, GX(100) - GX(50), 12, { rx: 3 });
    lineEl(gauge, 's-ink3', 1.2, { x1: GX(0), y1: 244, x2: GX(100), y2: 244 });
    [0, 50, 100].forEach(v => txt(gauge, GX(v), 258, String(v), 'lb-xs'));
    circ(gauge, 'f-gold s-ink', GX(60), 244, 6, { 'stroke-width': 1.2 });
    L8t(gauge, GX(0), 228, 'E_{J}/E_{C} = 60, above 50', 'lb-xs tc-green', 'start');
    const R1 = ['A transmon with ' + EJs + '/h = 15 GHz and ' + ECs + '/h = 0.25 GHz.', '8 × 15 × 0.25 = 30.', 'f<sub>p</sub> = √30 = 5.477 GHz.', f01 + ' = 5.477 − 0.25 = 5.227 GHz.', f12 + ' = 4.977 GHz, so α = −250 MHz.', EJs + '/' + ECs + ' = 15 ÷ 0.25 = 60.', 'Computer check · ' + f01 + ' = 5.214 GHz and α = −283 MHz.'];
    const R2 = ['Find its frequencies. Follow the working below, one line at a time.', 'The three numbers under the root of rule (12), all in GHz.', 'The plasma frequency, the coil part’s rung gap (dashed violet line).', 'Rule (16) takes ' + ECs + '/h off the plasma frequency. The qubit’s gap is rung 0 to rung 1.', 'Rule (17) takes off 2' + ECs + '/h, so the second gap is 250 MHz smaller than the first.', 'Above 50, so stray charges barely matter (step 17).', 'The exact cosine bowl gives a slightly lower ' + f01 + ' and a slightly bigger |α|. The formula is close.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.9);
        L.forEach((l, i) => op(l, STG[i] <= k ? (STG[i] === k ? e : 0.55) : 0));
        const cur = LINES.map((s, i) => i).filter(i => STG[i] === k);
        show(hl, cur.length > 0);
        if (cur.length) { hl.setAttribute('y', (40 + cur[0] * 32 - 13).toFixed(1)); hl.setAttribute('height', (26 + 32 * (cur.length - 1)).toFixed(1)); }
        show(given, k === 0);
        rg.forEach((r, n) => { const on = n === 0 ? k >= 1 : n === 1 ? k >= 3 : k >= 4; op(r.ln, on ? 1 : k === 0 ? 0.3 : 0); op(r.lb, on ? 1 : k === 0 ? 0.5 : 0); });
        show(fpG, k >= 2); op(fpG, k === 2 ? e : 0.6);
        ga.forEach((o, i) => { const on = k >= (i === 0 ? 3 : 4); [o.a.g, o.b.g, o.t].forEach(x => op(x, on ? 1 : 0)); op(o.c, k === 6 ? e : 0); });
        op(al, k >= 4 ? (k === 4 ? e : 1) : 0);
        show(gauge, k >= 5); op(gauge, k === 5 ? e : 1);
        L8h(r1, R1[k]); L8h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-e2: the capacitance for EC/h = 0.25 GHz */
  addAnim('fig-L8-e2', () => {
    const g = $('L8e2-g'), r1 = $('L8e2-r1'), r2 = $('L8e2-r2');
    const S = stager('L8e2', 6, [5, 4.6, 4.4, 4.4, 4.8, 5.6], 'L8-ex2-w');
    L8pad(g, 150, 36, 150, 60); L8pad(g, 380, 36, 150, 60);
    rectEl(g, 'f-metal s-ink2', 300, 63, 80, 6, { 'stroke-width': 1 });
    rectEl(g, 'f-heat-soft s-heat', 332, 60, 16, 12, { 'stroke-width': 1.4 });
    const ele = circ(g, 'f-ice', 225, 66, 6);
    const pe = txt(g, 225, 66, '+e', 'lb-s on-metal'), ne = txt(g, 455, 66, '−e', 'lb-s on-metal');
    const cost = L8t(g, 340, 112, 'moving charge e costs E_{C} = e²/2C', 'lb-m tc-ink');
    const BX = [14, 182, 350, 518], NM = ['E_{C} = h × 0.25 GHz', 'e²', '2E_{C}', 'C = e² ÷ 2E_{C}'], VL = ['1.6565 × 10⁻²⁵ J', '2.567 × 10⁻³⁸ C²', '3.313 × 10⁻²⁵ J', '77.5 fF'];
    const bx = BX.map((x, i) => ({ r: rectEl(g, 'f-surface s-ink3', x, 134, 150, 50, { rx: 8, 'stroke-width': 1.2 }), n: L8t(g, x + 75, 149, NM[i], 'lb-xs'), v: txt(g, x + 75, 169, VL[i], 'lb-m tc-ink') }));
    BX.slice(0, 3).forEach(x => arrowEl(g, 'ink3', 1.4, 7).set(x + 152, 159, x + 166, 159));
    const chk = txt(g, 340, 212, 'back · e² ÷ (2 × 77.5 fF) ÷ h = 0.25 GHz ✔', 'lb-m tc-green');
    const R1 = ['Pads with ' + ECs + '/h = 0.25 GHz.', ECs + ' = 6.626 × 10⁻³⁴ × 2.5 × 10⁸ = 1.6565 × 10⁻²⁵ J.', 'e² = (1.6022 × 10⁻¹⁹)² = 2.567 × 10⁻³⁸ C².', '2' + ECs + ' = 2 × 1.6565 × 10⁻²⁵ = 3.313 × 10⁻²⁵ J.', 'C = 2.567 × 10⁻³⁸ ÷ (3.313 × 10⁻²⁵) = 7.75 × 10⁻¹⁴ F = 77.5 fF.', 'Check · e² ÷ (2 × 77.5 × 10⁻¹⁵) ÷ h = 0.25 GHz ✔'];
    const R2 = ['Find C = e² ÷ 2' + ECs + ', rule (5). Moving one electron’s charge from pad to pad leaves +e and −e, and that costs ' + ECs + '.', 'Multiply by h to turn a frequency into an energy in joules.', 'The charge of one electron, squared.', 'The bottom of rule (5).', 'A femtofarad (fF) is 10⁻¹⁵ F, so 7.75 × 10⁻¹⁴ F is 77.5 fF.', 'Going back through rule (4) gives the 0.25 GHz we started from.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        const u = k === 0 ? sm((S.t - 0.6) / 2.4) : 1;
        pos(ele, lerp(225, 455, u), 66); show(ele, k === 0 && u < 0.98);
        op(pe, u > 0.6 ? Math.min(1, (u - 0.6) * 3) : 0); op(ne, u > 0.98 ? 1 : 0);
        op(cost, k === 0 ? (u > 0.98 ? 1 : 0) : 0.6);
        bx.forEach((b, i) => { const on = k >= i + 1; op(b.v, on ? (k === i + 1 ? e : 1) : 0); setAttr(b.r, 'class', k === i + 1 ? 'f-gold-soft s-gold' : 'f-surface s-ink3'); setAttr(b.r, 'stroke-width', k === i + 1 ? 2.2 : 1.2); });
        op(chk, k === 5 ? e : 0);
        L8h(r1, R1[k]); L8h(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-e3: a junction 1% bigger, f01 against EJ */
  addAnim('fig-L8-e3', () => {
    const g = $('L8e3-g'), r1 = $('L8e3-r1'), r2 = $('L8e3-r2');
    const S = stager('L8e3', 6, [4.4, 5, 4.6, 4.6, 4.8, 5.8], 'L8-ex3-w');
    const X = EJ => 80 + (EJ - 14) * 220, Y = f => 220 - (f - 5.0) * 400, F = EJ => Math.sqrt(2 * EJ) - 0.25;
    lineEl(g, 's-ink3', 1, { x1: 80, y1: 220, x2: 526, y2: 220 }); lineEl(g, 's-ink3', 1, { x1: 80, y1: 220, x2: 80, y2: 34 });
    [14, 14.5, 15, 15.5, 16].forEach(v => { lineEl(g, 's-ink3', 1, { x1: X(v), y1: 220, x2: X(v), y2: 224 }); txt(g, X(v), 234, String(v), 'lb-m'); });
    [5.0, 5.1, 5.2, 5.3, 5.4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: 76, y1: Y(v), x2: 80, y2: Y(v) }); txt(g, 72, Y(v), v.toFixed(1), 'lb-m', 'end'); });
    L8t(g, 522, 208, 'E_{J}/h in GHz', 'lb-xs', 'end'); L8t(g, 86, 24, 'f_{01} in GHz', 'lb-xs', 'start');
    const pts = []; for (let v = 14; v <= 16.001; v += 0.02) pts.push([X(v), Y(F(v))]);
    pathEl(g, 's-gold', 2.8, { d: pathOf(pts) });
    const p0 = circ(g, 'f-gold s-ink', X(15), Y(F(15)), 6, { 'stroke-width': 1.2 });
    const vm = lineEl(g, 's-violet', 1.4, { 'stroke-dasharray': '4 3' }), vT = txt(g, 0, 204, '', 'lb-xs tc-violet', 'start');
    const p1 = circ(g, 'f-heat s-ink', X(15.15), Y(F(15.15)), 6, { 'stroke-width': 1.2 });
    const rise = mk('g', {}, g);
    pathEl(rise, 's-heat', 1.6, { d: `M${X(15.15) + 10} ${Y(F(15.15)).toFixed(1)} H${X(15.15) + 16} V${Y(F(15)).toFixed(1)} H${X(15.15) + 10}` });
    lineEl(rise, 's-ink3', 1, { x1: X(15) + 6, y1: Y(F(15)), x2: X(15.15) + 16, y2: Y(F(15)), 'stroke-dasharray': '2 3' });
    txt(rise, X(15.15) + 22, (Y(F(15)) + Y(F(15.15))) / 2, '27 MHz', 'lb-m tc-heat', 'start');
    const sl = 1 / Math.sqrt(2 * 15), tan = lineEl(g, 's-violet', 1.6, { x1: X(14.4), y1: Y(F(15) - 0.6 * sl), x2: X(15.6), y2: Y(F(15) + 0.6 * sl), 'stroke-dasharray': '6 4' });
    const COL = ['E_{J}/h 15 → 15.15', '√30.3 = 5.5045', 'f_{01} = 5.2545 GHz', 'rise 27 MHz', '½ rule 27.4 MHz ✔'];
    const col = COL.map((s, i) => L8t(g, 536, 70 + i * 30, s, 'lb-m tc-ink', 'start'));
    const R1 = ['The transmon of example 1, ' + f01 + ' = 5.2272 GHz.', EJs + '/h = 15 × 1.01 = 15.15 GHz, with ' + ECs + '/h still 0.25 GHz.', '8 × 15.15 × 0.25 = 30.3, and √30.3 = 5.5045 GHz.', f01 + ' = 5.5045 − 0.25 = 5.2545 GHz.', 'The rise is 5.2545 − 5.2272 = 0.0273 GHz = 27 MHz.', 'Rule (21) · ½ × 0.01 × 5.477 GHz = 27.4 MHz ✔'];
    const R2 = ['Its junction grows 1% in area. Follow the working below, one line at a time.', 'The pads didn’t change, so only ' + EJs + ' moves (violet line).', 'The plasma frequency grows by about ½%, from 5.4772 to 5.5045 GHz.', 'The orange dot is the new qubit frequency on the curve.', 'About ½% of 5.477 GHz, for 1% more junction.', 'The dashed line has the slope of the curve at 15 GHz, which is the ½ rule. The computer also gets 27.4 MHz.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        const ej = k === 0 ? 15 : k === 1 ? 15 + 0.15 * e : 15.15;
        line(vm, X(ej), 220, X(ej), Y(F(ej))); show(vm, k >= 1); vT.setAttribute('x', (X(ej) + 6).toFixed(1));
        L8set(vT, k >= 1 ? 'E_{J}/h = ' + ej.toFixed(2) : '');
        show(p1, k >= 3); op(p1, k === 3 ? e : 1);
        show(rise, k >= 4); op(rise, k === 4 ? e : 1);
        show(tan, k === 5); op(tan, e);
        col.forEach((c, i) => op(c, k >= i + 1 ? (k === i + 1 ? e : 0.6) : 0));
        L8h(r1, R1[k]); L8h(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L8-m": {"steps": [[2, 2], [2, 29], [68, 95], [136, 173], [213, 248]], "acts": [{"turn": "L8m-ej", "at": 0, "to": 2, "goal": 15.0}, {"turn": "L8m-ec", "at": 0, "to": 2, "goal": 0.25}, {"press": "L8m-z0", "at": 0}, {"press": "L8m-z1", "at": 3}, {"press": "L8m-z2", "at": 69}, {"press": "L8m-z0", "at": 137}, {"turn": "L8m-ec", "at": 137, "to": 176, "goal": 0.5}, {"turn": "L8m-ej", "at": 211, "to": 250, "goal": 5.0}, {"turn": "L8m-ec", "at": 211, "to": 250, "goal": 1.0}]},
    "fig-L8-s1": {"steps": [[91, 91], [92, 128], [200, 237], [312, 349]]},
    "fig-L8-q2": {"steps": [[91, 91], [92, 113], [204, 225]]},
    "fig-L8-s16": {"steps": [[87, 87], [88, 110], [176, 201], [288, 289], [397, 491], [492, 607], [608, 634]], "careful": 1},
    "fig-L8-s17": {"steps": [[0, 0], [0, 100], [100, 198], [200, 299]], "acts": [{"press": "L8s17-b0", "at": 0}, {"press": "L8s17-b1", "at": 101}, {"press": "L8s17-b2", "at": 201}]},
    "fig-L8-q1": {"steps": [[103, 103], [104, 211], [212, 327], [328, 439], [440, 571]]},
    "fig-L8-e1": {"steps": [[83, 83], [84, 103], [172, 191], [260, 279], [353, 372], [453, 472], [545, 564]]},
    "fig-L8-e2": {"steps": [[99, 99], [100, 128], [192, 221], [280, 309], [369, 397], [465, 494]]},
    "fig-L8-e3": {"steps": [[87, 87], [88, 116], [188, 217], [280, 309], [373, 401], [469, 498]]}
  });
})();
