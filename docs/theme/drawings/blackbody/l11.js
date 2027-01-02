// The drawings of lesson 11, "Why classical physics gives every wave kT". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, KB, TAU, arrowEl, axes, bracket, circ, clamp, fmt, gaussR, hatch, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pos, pressed, rectEl, sciN, setAttr, setText, share, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a zigzag spring from x0 to x1 at height y
  const L11spring = (x0, x1, y, coils, amp) => {
    const lead = 8, L = Math.max(8, x1 - x0 - 2 * lead), n = coils * 2, pts = [[x0, y], [x0 + lead, y]];
    for (let i = 0; i < n; i++) pts.push([x0 + lead + L * (i + 0.5) / n, y + (i % 2 ? amp : -amp)]);
    pts.push([x1 - lead, y]); pts.push([x1, y]);
    return pathOf(pts);
  };
  // a wall with hatching, a floor, a spring and a block; returns setX(centerX)
  const L11rig = (g, svg, wx, wy, wh, floorTo, mw, coils) => {
    mk('rect', { x: wx - 12, y: wy, width: 12, height: wh, fill: hatch(svg), class: 's-ink3', 'stroke-width': 1 }, g);
    lineEl(g, 's-ink3', 1.4, { x1: wx, y1: wy + wh, x2: floorTo, y2: wy + wh });
    const yc = wy + wh - mw / 2 - 2;
    const sp = pathEl(g, 's-ink2', 2);
    const blk = rectEl(g, 'f-ink3 s-ink2', 0, yc - mw / 2, mw, mw, { rx: 3, 'stroke-width': 1 });
    return { yc, setX(cx) { sp.setAttribute('d', L11spring(wx, cx - mw / 2, yc, coils, Math.min(9, mw / 4))); blk.setAttribute('x', (cx - mw / 2).toFixed(1)); } };
  };
  const L11sup = (g, x, y, parts, cls, anchor) => {
    const e = mk('text', { class: cls || 'lb-m', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g);
    parts.forEach(([s, kind]) => { const t = mk('tspan', kind === 'sup' ? { 'baseline-shift': 'super', 'font-size': '72%' } : {}, e); t.textContent = s; });
    return e;
  };
  const expDraw = (R, mean) => -mean * Math.log(1 - R());

  /* fig-L11-m: a spring in a warm room */
  addAnim('fig-L11-m', () => {
    const g = $('L11m-g'), svg = g.ownerSVGElement, sl = $('L11m-T'), out = $('L11m-To'), r1 = $('L11m-r1'), r2 = $('L11m-r2');
    const btns = [$('L11m-b0'), $('L11m-b1')];
    const rig = L11rig(g, svg, 36, 56, 76, 320, 36, 9);
    const XEQ = 178, PXU = 28;
    lineEl(g, 's-line', 1, { x1: XEQ, y1: 84, x2: XEQ, y2: 138, 'stroke-dasharray': '3 4' });
    txt(g, XEQ, 146, 'rest', 'lb-xs');
    // energy bar
    const BX = 36, BW = 280, PU = 40, BY = 196;
    txt(g, BX, 166, 'energy now', 'lb-xs', 'start');
    rectEl(g, 'track', BX, BY, BW, 16, { rx: 2 });
    const segS = rectEl(g, 'f-gold', BX, BY, 0, 16), segM = rectEl(g, 'f-ice', BX, BY, 0, 16);
    const kMark = lineEl(g, 's-green', 2, { 'stroke-dasharray': '4 3' }), kTxt = txt(g, 0, BY + 32, 'kT', 'lb-xs tc-green');
    txt(g, BX + BW, 166, 'gold arrow = average so far', 'lb-xs tc-gold', 'end');
    const avgTri = mk('path', { class: 'f-gold' }, g);
    rectEl(g, 'f-gold', BX, 251, 10, 10, { rx: 2 }); txt(g, BX + 16, 256, 'stretch energy ½Kx²', 'lb-xs', 'start');
    rectEl(g, 'f-ice', 190, 251, 10, 10, { rx: 2 }); txt(g, 206, 256, 'motion energy ½mv²', 'lb-xs', 'start');
    // map of states
    const CX = 500, CY = 140, XS = 52, VS = 40;
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const cp = mk('clipPath', { id: 'L11m-clip' }, defs); mk('rect', { x: 350, y: 26, width: 300, height: 228 }, cp);
    lineEl(g, 's-ink3', 1, { x1: 350, y1: CY, x2: 650, y2: CY }); lineEl(g, 's-ink3', 1, { x1: CX, y1: 252, x2: CX, y2: 28 });
    txt(g, 650, CY + 14, 'stretch x', 'lb-xs', 'end'); txt(g, CX + 8, 32, 'speed v', 'lb-xs', 'start');
    const mapG = mk('g', { 'clip-path': 'url(#L11m-clip)' }, g);
    const kOval = mk('ellipse', { class: 's-green', fill: 'none', 'stroke-width': 1.6, 'stroke-dasharray': '6 4', cx: CX, cy: CY }, mapG);
    const oval = mk('ellipse', { class: 's-ice', fill: 'none', 'stroke-width': 1.8, cx: CX, cy: CY }, mapG);
    const trail = pathEl(mapG, 's-heat', 1.6, { opacity: 0.35 });
    const dot = circ(mapG, 'f-heat', CX, CY, 5.5);
    const R = mul(101);
    let wave = 0, T = 300, kTu = 1, E = 1, phi = 0, sumE = 0, tsum = 0, kicks = 0;
    const tr = [];
    const KM = [[1, 4], [4, 1]], W = [TAU * 0.33, TAU * 1.0];
    const reset = () => { T = Number(sl.value); kTu = T / 300; E = expDraw(R, kTu); sumE = 0; tsum = 0; kicks = 0; tr.length = 0; };
    btns.forEach((b, i) => b.addEventListener('click', () => { wave = i; pressed(btns, i); reset(); }));
    sl.addEventListener('input', reset);
    reset();
    return {
      step(dt) {
        if (Number(sl.value) !== T) reset();
        phi += W[wave] * dt;
        if (R() < 1.6 * dt) { E = expDraw(R, kTu); kicks++; }
        sumE += E * dt; tsum += dt;
      },
      draw() {
        if (Number(sl.value) !== T) reset();
        setText(out, T + ' K');
        const [K, m] = KM[wave], a = Math.sqrt(2 * E / K), b = Math.sqrt(2 * E / m);
        const x = a * Math.cos(phi), v = -b * Math.sin(phi);
        rig.setX(XEQ + PXU * x);
        const es = E * Math.cos(phi) ** 2, em = E * Math.sin(phi) ** 2;
        const ws = Math.min(BW, PU * es), wm = Math.min(BW - ws, PU * em);
        segS.setAttribute('width', ws.toFixed(1)); segM.setAttribute('x', (BX + ws).toFixed(1)); segM.setAttribute('width', Math.max(0, wm).toFixed(1));
        const kx = BX + PU * kTu; line(kMark, kx, BY - 6, kx, BY + 22); kTxt.setAttribute('x', kx.toFixed(1));
        const av = tsum > 0 ? sumE / tsum : 0, ax = BX + Math.min(BW, PU * av);
        avgTri.setAttribute('d', tsum > 3 ? `M${ax.toFixed(1)} ${BY - 1} L${(ax - 6).toFixed(1)} ${BY - 11} L${(ax + 6).toFixed(1)} ${BY - 11} Z` : 'M0 0');
        oval.setAttribute('rx', (XS * a).toFixed(1)); oval.setAttribute('ry', (VS * b).toFixed(1));
        kOval.setAttribute('rx', (XS * Math.sqrt(2 * kTu / K)).toFixed(1)); kOval.setAttribute('ry', (VS * Math.sqrt(2 * kTu / m)).toFixed(1));
        const px = CX + XS * x, py = CY - VS * v;
        pos(dot, px, py);
        tr.push([px, py]); if (tr.length > 36) tr.shift();
        trail.setAttribute('d', pathOf(tr));
        setText(r1, tsum < 3 ? 'Average energy so far is still settling.' : 'Average energy so far ' + (av / kTu).toFixed(2) + ' kT, after ' + fmt(kicks) + ' heat kicks.');
        setText(r2, 'At ' + T + ' K, kT = ' + sciN(KB * T, 2) + ' J. The energy jumps with every heat kick, but over time it averages kT, for a slow wave and a fast wave alike.');
      }
    };
  }, 15);

  /* fig-L11-s1: energy sloshes, in a spring and in a standing light wave */
  addAnim('fig-L11-s1', () => {
    const g = $('L11s1-g'), svg = g.ownerSVGElement, r1 = $('L11s1-r1'), r2 = $('L11s1-r2');
    const btns = [$('L11s1-b0'), $('L11s1-b1')];
    const sp = mk('g', {}, g), lw = mk('g', {}, g);
    const rig = L11rig(sp, svg, 52, 70, 80, 420, 40, 10);
    const XEQ = 236;
    lineEl(sp, 's-line', 1, { x1: XEQ, y1: 100, x2: XEQ, y2: 156, 'stroke-dasharray': '3 4' }); txt(sp, XEQ, 166, 'rest', 'lb-xs');
    const hf = hatch(svg);
    mk('rect', { x: 50, y: 50, width: 20, height: 120, fill: hf, class: 's-ink3', 'stroke-width': 1 }, lw);
    mk('rect', { x: 400, y: 50, width: 20, height: 120, fill: hf, class: 's-ink3', 'stroke-width': 1 }, lw);
    lineEl(lw, 's-line', 1, { x1: 70, y1: 110, x2: 400, y2: 110, 'stroke-dasharray': '3 4' });
    const eW = pathEl(lw, 's-ice', 3), bW = pathEl(lw, 's-violet', 3, { 'stroke-dasharray': '7 5' });
    lineEl(lw, 's-ice', 3, { x1: 70, y1: 196, x2: 94, y2: 196 }); txt(lw, 100, 196, 'electric part', 'lb-xs', 'start');
    lineEl(lw, 's-violet', 3, { x1: 230, y1: 196, x2: 254, y2: 196, 'stroke-dasharray': '7 5' }); txt(lw, 260, 196, 'magnetic part', 'lb-xs', 'start');
    // the two energy bars
    const B1 = 490, B2 = 570, BW = 50, BB = 200, BH = 140;
    txt(g, (B1 + B2 + BW) / 2, 38, 'energy', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: B1 - 12, y1: BB, x2: B2 + BW + 12, y2: BB });
    lineEl(g, 's-gold', 1.4, { x1: B1 - 12, y1: BB - BH, x2: B2 + BW + 6, y2: BB - BH, 'stroke-dasharray': '5 4' }); txt(g, B2 + BW + 12, BB - BH, 'total', 'lb-xs tc-gold', 'start');
    const bar1 = rectEl(g, 'f-gold', B1, BB, BW, 0), bar2 = rectEl(g, 'f-ice', B2, BB, BW, 0);
    const l1 = txt(g, B1 + BW / 2, BB + 16, '', 'lb-xs'), l2 = txt(g, B2 + BW / 2, BB + 16, '', 'lb-xs');
    let mode = 0, t = 0, demo = !reduceMotion, dm = 0;
    const setMode = k => { mode = k; pressed(btns, k); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    return {
      step(dt) { t += dt; if (demo) { dm += dt; if (dm > 7) { dm = 0; setMode(1 - mode); } } },
      draw() {
        const ph = TAU * 0.42 * t, c = Math.cos(ph), s = Math.sin(ph);
        show(sp, mode === 0); show(lw, mode === 1);
        if (mode === 0) rig.setX(XEQ + 90 * c);
        else {
          const pe = [], pb = [];
          for (let i = 0; i <= 120; i++) { const u = i / 120, x = 70 + 330 * u; pe.push([x, 110 - 50 * Math.sin(Math.PI * u) * c]); pb.push([x, 110 - 50 * Math.cos(Math.PI * u) * s]); }
          eW.setAttribute('d', pathOf(pe)); bW.setAttribute('d', pathOf(pb));
        }
        const h1 = BH * c * c, h2 = BH * s * s;
        bar1.setAttribute('y', (BB - h1).toFixed(1)); bar1.setAttribute('height', h1.toFixed(1));
        bar2.setAttribute('y', (BB - h2).toFixed(1)); bar2.setAttribute('height', h2.toFixed(1));
        setAttr(bar1, 'class', mode === 0 ? 'f-gold' : 'f-ice'); setAttr(bar2, 'class', mode === 0 ? 'f-ice' : 'f-violet');
        setText(l1, mode === 0 ? 'stretch' : 'electric'); setText(l2, mode === 0 ? 'motion' : 'magnetic');
        if (mode === 0) { setText(r1, 'Energy sloshes between stretch and motion.'); setText(r2, 'When the spring is stretched furthest the mass is still. In the middle it moves fastest. The total never changes.'); }
        else { setText(r1, 'A standing light wave sloshes its energy the same way.'); setText(r2, 'When the electric part (blue) is biggest, the magnetic part (violet, dashed) is zero. A quarter of a wiggle later it is the other way round.'); }
      }
    };
  });

  /* fig-L11-s2: spring energy is the triangle under the pull line */
  addAnim('fig-L11-s2', () => {
    const g = $('L11s2-g'), svg = g.ownerSVGElement, r1 = $('L11s2-r1'), r2 = $('L11s2-r2');
    const S = stager('L11s2', 4, [5, 5, 4.4, 5.6]);
    const X = x => 80 + 1000 * x, Y = F => 222 - 5.5 * F;
    axes(g, { x0: 80, x1: 395, y0: 222, y1: 40, X, Y, xt: [[0, '0'], [0.1, '0.1'], [0.2, '0.2'], [0.3, '0.3']], yt: [[0, '0'], [10, '10'], [20, '20'], [30, '30']], xl: 'stretch x, in m', xly: 252, yl: 'pull F, in N', yly: 30 });
    const strips = [];
    for (let i = 0; i < 6; i++) { const Fm = 100 * (0.05 * i + 0.025); strips.push(rectEl(g, 'f-gold-soft s-gold', X(0.05 * i), Y(Fm), 50, 222 - Y(Fm), { 'stroke-width': 1 })); }
    const tri = mk('path', { class: 'f-green-soft s-green', 'stroke-width': 1.6, d: `M${X(0)} ${Y(0)} L${X(0.3)} ${Y(0)} L${X(0.3)} ${Y(30)} Z`, opacity: 0 }, g);
    lineEl(g, 's-ink', 2.4, { x1: X(0), y1: Y(0), x2: X(0.3), y2: Y(30) });
    txt(g, 200, 120, 'pull F = K × x', 'lb-xs tc-ink');
    const gDot = circ(g, 'f-heat', X(0), Y(0), 5);
    const fm = txt(g, 290, 30, 'area = ½ × 0.3 m × 30 N = 4.5 J', 'lb-s tc-green');
    // the spring on the right
    const rig = L11rig(g, svg, 460, 84, 56, 662, 28, 8);
    const REST = 500, PXM = 450;
    lineEl(g, 's-line', 1, { x1: REST, y1: 100, x2: REST, y2: 146, 'stroke-dasharray': '3 4' });
    const pull = arrowEl(g, 'heat', 2.2, 9), pullT = txt(g, 0, 92, '', 'lb-xs tc-heat');
    const br = bracket(g, 's-ink3', 'lb-xs');
    const R1 = ['A spring pulls back harder the more you stretch it, F = K × x.', 'Stretch it in 6 small steps of 0.05 m.', 'The strips fill the triangle under the pull line.', 'Triangle area = ½ × base × height = ½ × x × Kx = ½Kx².'];
    const R2 = ['Here K = 100 N/m, so at a stretch of 0.3 m the pull is 30 N.', 'Each step’s work is the pull halfway through that step × 0.05 m. Each strip is one step’s work.', 'Each strip sticks up above the line on its left half by as much as it falls short on its right half. So the strips, which add up to the total work, have exactly the triangle\u2019s area.', 'Here ½ × 0.3 × 30 = 4.5 J, and ½ × 100 × 0.3² = 4.5 J too.'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k;
        let x;
        if (k === 0) x = 0.15 - 0.15 * Math.cos(TAU * t / 4);
        else if (k === 1) x = 0.05 * Math.min(6, Math.floor(S.t / 0.6) + 1);
        else x = 0.3;
        const nS = k === 0 ? 0 : k === 1 ? Math.min(6, Math.floor(S.t / 0.6) + 1) : 6;
        strips.forEach((st, i) => op(st, i < nS ? 1 : 0));
        op(tri, k >= 2 ? (k === 2 ? S.e(0.8) * 0.7 : 0.7) : 0);
        op(fm, k === 3 ? S.e(0.8) : 0);
        pos(gDot, X(x), Y(100 * x));
        const cx = REST + PXM * x; rig.setX(cx);
        const F = 100 * x;
        if (F > 0.5) { show(pull.g, true); pull.set(cx - 14, 100, cx - 14 - 2 * F, 100); } else show(pull.g, false);
        pullT.setAttribute('x', (cx - 14 - F).toFixed(1)); setText(pullT, F > 0.5 ? 'pull ' + Math.round(F) + ' N' : '');
        if (x > 0.004) { show(br.g, true); br.set(REST, cx, 152, 'x = ' + x.toFixed(2) + ' m', true); } else show(br.g, false);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-s6: the map of states, ovals and equal rings */
  addAnim('fig-L11-s6', () => {
    const g = $('L11s6-g'), r1 = $('L11s6-r1'), r2 = $('L11s6-r2');
    const S = stager('L11s6', 4, [4.6, 5, 5, 6]);
    const CX = 300, CY = 140, AX = 72, BY = 42;
    const rings = mk('g', {}, g);
    const fills = [4, 3, 2, 1].map(k => mk('ellipse', { class: k % 2 ? 'f-ice-soft' : 'f-gold-soft', cx: CX, cy: CY, rx: AX * Math.sqrt(k), ry: BY * Math.sqrt(k) }, rings));
    lineEl(g, 's-ink3', 1, { x1: 100, y1: CY, x2: 500, y2: CY }); lineEl(g, 's-ink3', 1, { x1: CX, y1: 258, x2: CX, y2: 22 });
    txt(g, 500, CY + 14, 'stretch x', 'lb-xs', 'end'); txt(g, CX + 8, 26, 'speed v', 'lb-xs', 'start');
    const ovals = [1, 2, 3, 4].map(k => mk('ellipse', { class: 's-ice', fill: 'none', 'stroke-width': k === 1 ? 2.2 : 1.4, cx: CX, cy: CY, rx: AX * Math.sqrt(k), ry: BY * Math.sqrt(k) }, g));
    const nums = [1, 2, 3, 4].map(k => txt(g, CX - AX * (Math.sqrt(k) + Math.sqrt(k - 1)) / 2, CY - 10, String(k), 'lb-s'));
    const brA = { g: mk('g', {}, g) };
    mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4, d: `M${CX} ${CY - 8} V${CY - 14} H${CX + AX} V${CY - 8}` }, brA.g);
    txt(brA.g, CX + AX + 10, CY - 14, 'a = √(2E ÷ K)', 'lb-xs', 'start');
    const brB = mk('g', {}, g);
    mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4, d: `M${CX - 4} ${CY} H${CX - 10} V${CY - BY} H${CX - 4}` }, brB);
    txt(brB, CX - 16, CY - BY - 10, 'b = √(2E ÷ m)', 'lb-xs', 'end');
    const trail = pathEl(g, 's-heat', 1.6, { opacity: 0.4 }), dot = circ(g, 'f-heat', CX, CY, 5.5);
    // bars of area on the right
    const bars = [0, 1, 2, 3].map(j => rectEl(g, j % 2 ? 'f-gold-soft s-gold' : 'f-ice-soft s-ice', 540 + 30 * j, 230, 20, 0, { 'stroke-width': 1 }));
    const blab = [0, 1, 2, 3].map(j => txt(g, 550 + 30 * j, 244, '', 'lb-xs'));
    const btitle = txt(g, 585, 70, '', 'lb-xs');
    const R1 = ['Each moment of the spring is one point on a map of stretch and speed.', 'The oval reaches a = √(2E ÷ K) across and b = √(2E ÷ m) up.', 'Ovals for E, 2E, 3E and 4E.', 'Every ring between neighboring ovals has the same area.'];
    const R2 = ['As the spring swings, its point goes round and round an oval.', 'At the far left and right the mass stops, so all the energy is stretch. At the top and bottom it moves fastest.', 'Area = π × a × b = 2πE ÷ √(Km), so twice the energy gives twice the area. The bars show the areas 1, 2, 3, 4.', 'So each equal slice of energy holds the same number of states, like a ladder with equal rungs.'];
    let t = 0;
    const tr = [];
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, ph = TAU * 0.3 * t;
        const px = CX + AX * Math.cos(ph), py = CY + BY * Math.sin(ph);
        pos(dot, px, py); tr.push([px, py]); if (tr.length > 30) tr.shift(); trail.setAttribute('d', pathOf(tr));
        ovals.forEach((o, i) => op(o, i === 0 ? 1 : k >= 2 ? (k === 2 ? S.e(1) : 1) : 0));
        show(brA.g, k === 1); show(brB, k === 1); op(brA.g, k === 1 ? S.e(0.6) : 0); op(brB, k === 1 ? S.e(0.6) : 0);
        op(rings, k === 3 ? S.e(0.8) : 0);
        nums.forEach(n => op(n, k === 3 ? S.e(1) : 0));
        bars.forEach((b, j) => { const h = k === 2 ? 34 * (j + 1) * S.e(1.2) : k === 3 ? 34 * (k === 3 ? lerp(j + 1, 1, S.e(1.4)) : 1) : 0; b.setAttribute('y', (230 - h).toFixed(1)); b.setAttribute('height', h.toFixed(1)); });
        blab.forEach((l, j) => setText(l, k === 2 ? (j === 0 ? 'E' : (j + 1) + 'E') : k === 3 ? String(j + 1) : ''));
        setText(btitle, k === 2 ? 'area inside each oval' : k === 3 ? 'area of each ring' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-s10: rungs getting finer, average climbing to kT */
  addAnim('fig-L11-s10', () => {
    const g = $('L11s10-g'), r1 = $('L11s10-r1'), r2 = $('L11s10-r2');
    const SV = [2, 1, 0.5, 0.1, 0.01], SL = ['2 kT', '1 kT', '0.5 kT', '0.1 kT', '0.01 kT'];
    const S = stager('L11s10', 5, [4.6, 4.6, 4.6, 4.8, 5.6]);
    const AX = 80, Y0 = 236, PX = 48, EY = e => Y0 - PX * e, EM = 4, B0 = 176, BL = 220;
    lineEl(g, 's-ink3', 1, { x1: AX, y1: EY(0), x2: AX, y2: EY(EM) - 4 });
    for (let e = 0; e <= EM; e++) { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: EY(e), x2: AX, y2: EY(e) }); txt(g, AX - 8, EY(e), e === 0 ? '0' : e + ' kT', 'lb-m', 'end'); }
    txt(g, AX, 26, 'energy', 'lb-xs');
    lineEl(g, 's-ink3', 2, { x1: 100, y1: Y0 + 4, x2: 100, y2: EY(EM) - 4 }); lineEl(g, 's-ink3', 2, { x1: 160, y1: Y0 + 4, x2: 160, y2: EY(EM) - 4 });
    const rungs = pathEl(g, 's-ink2', 2), bars = mk('path', { class: 'f-violet' }, g);
    const kLine = lineEl(g, 's-green', 1.4, { x1: AX, y1: EY(1), x2: 420, y2: EY(1), 'stroke-dasharray': '5 4' }), kLab = txt(g, 426, EY(1) - 7, 'kT', 'lb-xs tc-green', 'start');
    const aLine = lineEl(g, 's-gold', 2.2, { 'stroke-dasharray': '7 4' }), aLab = txt(g, 426, 0, '⟨E⟩', 'lb-xs tc-gold', 'start');
    const sTxt = txt(g, 565, 78, '', 'lb-s'), vTxt = txt(g, 565, 114, '', 'lb-xl');
    rectEl(g, 'track', 470, 150, 190, 14, { rx: 3 });
    const gFill = rectEl(g, 'f-gold', 470, 150, 0, 14, { rx: 3 });
    txt(g, 470, 178, '0', 'lb-m', 'start'); txt(g, 660, 178, 'kT', 'lb-m tc-green', 'end'); txt(g, 565, 196, 'share of kT', 'lb-xs');
    const R2 = ['Big rungs. The ball spends most of its time on the bottom rung.', 'Halve the rungs and the average climbs.', 'Finer rungs, higher average.', 'The bars now trace a smooth curve, e to the power −E/kT.', 'With rungs this fine the average is all but kT. Smooth classical energy gives exactly kT.'];
    let last = -1;
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, s = SV[k], r = Math.exp(-s), avg = share(s);
        if (k !== last) {
          last = k;
          let dR = '', dB = '';
          const th = clamp(0.7 * PX * s, 0.5, 14);
          for (let n = 0; n * s <= EM + 1e-9; n++) { const y = EY(n * s); dR += `M100 ${y.toFixed(2)} H160 `; const w = Math.max(0.4, BL * Math.pow(r, n)); dB += `M${B0} ${(y - th / 2).toFixed(2)} h${w.toFixed(2)} v${th.toFixed(2)} h${(-w).toFixed(2)} Z `; }
          rungs.setAttribute('d', dR); bars.setAttribute('d', dB);
          setAttr(rungs, 'stroke-width', s >= 0.5 ? 2.2 : s >= 0.1 ? 1.2 : 0.5);
        }
        const f = S.e(0.6);
        op(rungs, f); op(bars, 0.55 * f);
        const yA = EY(avg); line(aLine, AX, yA, 420, yA); aLab.setAttribute('y', Math.max(yA + 8, EY(1) + 10).toFixed(1));
        setText(sTxt, 'rungs ' + SL[k] + ' apart'); setText(vTxt, '⟨E⟩ = ' + avg.toFixed(3) + ' kT');
        gFill.setAttribute('width', (190 * avg).toFixed(1));
        setText(r1, 's = ' + SL[k] + ' gives ⟨E⟩ = ' + avg.toFixed(3) + ' kT.'); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-e1: finer and finer rungs, with a zoom near kT */
  addAnim('fig-L11-e1', () => {
    const g = $('L11e1-g'), r1 = $('L11e1-r1'), r2 = $('L11e1-r2');
    const S = stager('L11e1', 5, [4.4, 4.6, 4.8, 5.4, 6], 'L11-ex1-w');
    const AX = 80, Y0 = 236, PX = 60, EY = e => Y0 - PX * e, EM = 3, B0 = 176, BL = 200;
    lineEl(g, 's-ink3', 1, { x1: AX, y1: EY(0), x2: AX, y2: EY(EM) - 4 });
    for (let e = 0; e <= EM; e++) { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: EY(e), x2: AX, y2: EY(e) }); txt(g, AX - 8, EY(e), e === 0 ? '0' : e + ' kT', 'lb-m', 'end'); }
    txt(g, AX, 40, 'energy', 'lb-xs');
    let dR = ''; for (let n = 0; n <= 300; n++) dR += `M100 ${EY(n * 0.01).toFixed(2)} H152 `;
    const r100 = pathEl(g, 's-dot', 0.5, { d: dR });
    const r1000 = rectEl(g, 'f-dot', 100, EY(EM), 52, EY(0) - EY(EM), { opacity: 0 });
    const pts = []; for (let e = 0; e <= EM + 1e-9; e += 0.02) pts.push([B0 + BL * Math.exp(-e), EY(e)]);
    mk('path', { class: 'f-violet-soft s-violet', 'stroke-width': 0.8, d: pathOf(pts) + ` L${B0} ${EY(EM)} L${B0} ${EY(0)} Z` }, g);
    const top = txt(g, 276, 40, '', 'lb-xs');
    lineEl(g, 's-green', 1.4, { x1: AX, y1: EY(1), x2: 400, y2: EY(1), 'stroke-dasharray': '5 4' });
    const aMain = lineEl(g, 's-gold', 2, { x1: AX, x2: 400, 'stroke-dasharray': '7 4' });
    // the zoom box
    const ZX = 450, ZW = 190, ZT = 52, ZH = 180, ZY = e => ZT + (1.002 - e) / 0.012 * ZH;
    lineEl(g, 's-ink3', 1, { x1: 400, y1: EY(1) - 3, x2: ZX, y2: ZT, 'stroke-dasharray': '3 4' }); lineEl(g, 's-ink3', 1, { x1: 400, y1: EY(1) + 3, x2: ZX, y2: ZT + ZH, 'stroke-dasharray': '3 4' });
    rectEl(g, 'f-surface s-ink3', ZX, ZT, ZW, ZH, { 'stroke-width': 1, rx: 4 });
    txt(g, ZX + ZW / 2, ZT - 10, 'zoom near kT', 'lb-xs');
    lineEl(g, 's-green', 1.6, { x1: ZX + 6, y1: ZY(1), x2: ZX + ZW - 6, y2: ZY(1), 'stroke-dasharray': '5 4' }); txt(g, ZX + 10, ZY(1) - 9, 'kT', 'lb-xs tc-green', 'start');
    const z1 = lineEl(g, 's-gold', 2.2, { x1: ZX + 6, y1: ZY(0.99501), x2: ZX + ZW - 6, y2: ZY(0.99501), 'stroke-dasharray': '7 4' }), z1t = txt(g, ZX + 10, ZY(0.99501) + 10, '0.995 kT', 'lb-xs tc-gold', 'start');
    const z2 = lineEl(g, 's-gold', 2.2, { x1: ZX + 6, y1: ZY(0.99950), x2: ZX + ZW - 6, y2: ZY(0.99950), 'stroke-dasharray': '7 4' }), z2t = txt(g, ZX + ZW - 10, ZY(0.99950) + 10, '0.9995 kT', 'lb-xs tc-gold', 'end');
    const note = mk('g', {}, g);
    const notes = [[], [['y = s ÷ kT = 0.01', '']], [['e', ''], ['y', 'sup'], [' − 1 = 0.010050', '']], [['⟨E⟩ = 0.995 kT', '']], [['⟨E⟩ = 0.9995 kT', '']]].map(p => { const e = L11sup(note, ZX + ZW / 2, 254, p, 'lb-m'); return e; });
    const R1 = ['Very fine rungs, s = kT ÷ 100.', 'y = s ÷ kT = 0.01.', 'e to the power 0.01 is 1.010050, so eʸ − 1 = 0.010050.', '⟨E⟩ = 0.01 kT ÷ 0.010050 = 0.995 kT.', 'With s = kT ÷ 1,000 the average is 0.9995 kT.'];
    const R2 = ['How close does the average come to kT? Follow the working below.', 'Each rung is a hundredth of kT, far smaller than a typical heat kick of about kT.', 'That is almost exactly y itself, just as eʸ ≈ 1 + y says.', 'On the ladder the gold line hides under the green kT line. The zoom on the right shows the gap.', 'Rungs 10 times finer bring the average 10 times closer. Smooth classical energy gives exactly kT.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(r100, k === 4 ? 1 - S.e(1) : 1); op(r1000, k === 4 ? 0.6 * S.e(1) : 0);
        setText(top, k === 4 ? 'rungs kT ÷ 1,000 apart' : 'rungs kT ÷ 100 apart');
        const av = k === 4 ? 0.9995 : 0.99501;
        line(aMain, AX, EY(av), 400, EY(av)); op(aMain, k >= 3 ? 1 : 0);
        op(z1, k >= 3 ? (k === 3 ? S.e(1) : 0.45) : 0); op(z1t, k >= 3 ? (k === 3 ? S.e(1) : 0.45) : 0);
        op(z2, k === 4 ? S.e(1.2) : 0); op(z2t, k === 4 ? S.e(1.2) : 0);
        notes.forEach((e, i) => op(e, i === k ? S.e(0.6) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-e2: a slow wave and a fast wave get the same share */
  addAnim('fig-L11-e2', () => {
    const g = $('L11e2-g'), svg = g.ownerSVGElement, r1 = $('L11e2-r1'), r2 = $('L11e2-r2');
    const S = stager('L11e2', 5, [5, 4.6, 5.2, 5.2, 5.6], 'L11-ex2-w');
    const R = mul(77);
    const mkSide = (x0, eq, mx, title, KM, w) => {
      const gg = mk('g', {}, g);
      txt(gg, eq, 26, title, 'lb');
      const rig = L11rig(gg, svg, x0, 62, 60, x0 + 216, 30, 8);
      const tr = rectEl(gg, 'track', mx, 92, 20, 144, { rx: 3 });
      const fill = rectEl(gg, 'f-heat', mx, 236, 20, 0, { rx: 2 });
      const kL = lineEl(gg, 's-green', 2, { x1: mx - 8, y1: 200, x2: mx + 28, y2: 200, 'stroke-dasharray': '5 4' });
      const kT = txt(gg, mx + 34, 200, 'kT', 'lb-xs tc-green', 'start');
      const avg = txt(gg, eq, 162, 'average = kT = 4.14 × 10⁻²¹ J', 'lb-xs tc-gold');
      return { rig, tr, fill, kL, kT, avg, eq, KM, w, E: expDraw(R, 1), ph: 0 };
    };
    const A = mkSide(34, 140, 270, '1 GHz wave, 30 cm long', [1, 4], TAU * 0.4), B = mkSide(364, 470, 600, '1,000 THz wave, 300 nm long', [4, 1], TAU * 2.4);
    const R1 = ['Two waves share a box at 300 K, one at 1 GHz and one at 1,000 THz.', 'kT = 1.381 × 10⁻²³ × 300 = 4.14 × 10⁻²¹ J.', 'The 1 GHz wave averages kT = 4.14 × 10⁻²¹ J.', 'The 1,000 THz wave also averages 4.14 × 10⁻²¹ J.', 'The frequency never appears in ⟨E⟩ = kT.'];
    const R2 = ['The springs show them slowed down enormously. The bars show each wave’s energy as heat kicks it.', 'The dashed line on each bar marks kT.', 'Its energy jumps up and down, but its average sits on the dashed line.', 'It wiggles a million times faster, yet it gets the same share.', 'Classical physics gives every wave the same share. Lesson 12 shows why that is a disaster.'];
    return {
      step(dt) { S.step(dt); [A, B].forEach(o => { o.ph += o.w * dt; if (R() < 1.3 * dt) o.E = expDraw(R, 1); }); },
      draw() {
        const k = S.k;
        [A, B].forEach((o, i) => {
          const [K] = o.KM, a = Math.sqrt(2 * o.E / K);
          o.rig.setX(o.eq + 22 * a * Math.cos(o.ph));
          const h = Math.min(144, 36 * o.E); o.fill.setAttribute('y', (236 - h).toFixed(1)); o.fill.setAttribute('height', h.toFixed(1));
          op(o.kL, k >= 1 ? 1 : 0); op(o.kT, k >= 1 ? 1 : 0);
          const on = k === 4 || k === 2 + i;
          op(o.avg, on ? (k === 4 ? 1 : S.e(0.8)) : 0);
          setAttr(o.tr, 'stroke-width', on ? 2.2 : 1);
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-e3: how far heat makes a spring jiggle */
  addAnim('fig-L11-e3', () => {
    const g = $('L11e3-g'), svg = g.ownerSVGElement, r1 = $('L11e3-r1'), r2 = $('L11e3-r2');
    const S = stager('L11e3', 6, [4.6, 4.8, 4.8, 4.8, 5.6, 5.6], 'L11-ex3-w');
    const rig = L11rig(g, svg, 34, 80, 60, 230, 30, 8);
    txt(g, 130, 64, 'K = 100 N/m, at 300 K', 'lb-xs');
    txt(g, 130, 160, 'jiggle drawn hugely enlarged', 'lb-xs');
    // the ruler of sizes
    const RX = 470, YP = p => 40 - 17 * p;
    lineEl(g, 's-ink3', 1.6, { x1: RX, y1: YP(0), x2: RX, y2: YP(-12) });
    txt(g, RX, 24, 'size', 'lb-xs');
    for (let p = 0; p >= -12; p--) lineEl(g, 's-ink3', 1, { x1: RX - (p % 3 === 0 ? 7 : 4), y1: YP(p), x2: RX, y2: YP(p) });
    [[0, '1 m'], [-3, '1 mm'], [-6, '1 µm'], [-9, '1 nm'], [-12, '1 pm']].forEach(([p, s]) => txt(g, RX - 11, YP(p), s, 'lb-m', 'end'));
    const atom = mk('g', {}, g); circ(atom, 'f-violet', RX + 26, YP(-10), 4.5); txt(atom, RX + 38, YP(-10), 'an atom, about 10⁻¹⁰ m', 'lb-xs tc-violet', 'start');
    const PJ = Math.log10(6.4366e-12);
    const jig = mk('g', {}, g); circ(jig, 'f-heat', RX + 26, YP(PJ), 4.5); txt(jig, RX + 38, YP(PJ), 'the jiggle, 6.4 × 10⁻¹² m', 'lb-xs tc-heat', 'start');
    const ptr = mk('path', { class: 'f-gold' }, g);
    const MX = 300, panes = [mk('g', {}, g)];
    const pane = lines => { const p = mk('g', {}, g); lines.forEach(([y, parts, cls]) => L11sup(p, MX, y, parts, cls)); panes.push(p); };
    pane([[100, [['average of ½Kx² = ½kT', '']], 'lb-mth'], [126, [['the stretch gets half of kT', '']], 'lb-xs']]);
    pane([[100, [['average of x² = kT ÷ K', '']], 'lb-mth'], [126, [['double, then divide by K', '']], 'lb-xs']]);
    pane([[100, [['kT ÷ K = 4.14 × 10⁻²¹ ÷ 100', '']], 'lb-m'], [126, [['= 4.14 × 10⁻²³ m²', '']], 'lb-s']]);
    pane([[100, [['x ≈ √(4.14 × 10⁻²³)', '']], 'lb-m'], [126, [['= 6.4 × 10⁻¹² m', '']], 'lb-s']]);
    pane([[100, [['6.4 × 10⁻¹² m ÷ (10⁻¹⁰ m)', '']], 'lb-m'], [126, [['≈ 0.06 of an atom', '']], 'lb-s']]);
    const R1 = ['A spring with K = 100 N/m sits in a room at 300 K.', 'Its stretch energy ½Kx² averages ½kT.', 'Multiply both sides by 2 and divide by K, so the average of x² is kT ÷ K.', 'kT ÷ K = 4.14 × 10⁻²¹ ÷ 100 = 4.14 × 10⁻²³ m².', 'Typical stretch = √(4.14 × 10⁻²³) = 6.4 × 10⁻¹² m.', 'That is less than a tenth of an atom’s width.'];
    const R2 = ['Heat kicks it all the time. How far does it jiggle?', 'From step 12, the stretch part holds half of kT on average.', 'Both sides of an equation can be doubled, then divided, and stay equal.', 'This is the average of x², the square of a length, so its unit is m².', 'The marker slides down the ruler of sizes to 6.4 trillionths of a meter.', 'Far too small to see, which is why we never notice a spring’s heat jiggle.'];
    const Rj = mul(5);
    let t = 0, jx = 0, jv = 0;
    return {
      step(dt) { t += dt; S.step(dt); jv += (-40 * jx - 3 * jv) * dt + gaussR(Rj) * 60 * Math.sqrt(dt); jx += jv * dt; },
      draw() {
        const k = S.k;
        rig.setX(150 + clamp(jx, -14, 14));
        panes.forEach((p, i) => { show(p, i === k); op(p, i === k ? S.e(0.6) : 0); });
        const pt = k === 4 ? lerp(0, PJ, S.e(2.4)) : k === 5 ? PJ : null;
        if (pt === null) ptr.setAttribute('d', 'M0 0');
        else { const y = YP(pt); ptr.setAttribute('d', `M${RX + 3} ${y.toFixed(1)} L${RX + 15} ${(y - 6).toFixed(1)} L${RX + 15} ${(y + 6).toFixed(1)} Z`); }
        show(jig, k >= 4); op(jig, k === 4 ? clamp(S.t - 2.2, 0, 1) : k === 5 ? 1 : 0);
        show(atom, k === 5); op(atom, k === 5 ? S.e(0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L11-m": {"steps": [[0, 0], [0, 80], [80, 240, 2], [240, 440, 2], [440, 640, 2]], "acts": [{"press": "L11m-b1", "at": 243}, {"turn": "L11m-T", "at": 441, "to": 460, "goal": 600.0}], "careful": 1},
    "fig-L11-s1": {"steps": [[0, 0], [0, 140], [140, 280]]},
    "fig-L11-s2": {"steps": [[99, 99], [100, 161], [200, 217], [289, 305]]},
    "fig-L11-s6": {"steps": [[91, 91], [92, 191], [192, 291], [292, 411]], "careful": 1},
    "fig-L11-s10": {"steps": [[91, 91], [92, 105], [184, 197], [276, 289], [373, 386]]},
    "fig-L11-e1": {"steps": [[87, 87], [88, 101], [180, 193], [276, 297], [385, 410]]},
    "fig-L11-e2": {"steps": [[99, 99], [100, 191], [192, 295], [296, 399], [400, 511]]},
    "fig-L11-e3": {"steps": [[91, 91], [92, 187], [188, 283], [284, 379], [380, 491], [492, 603]]}
  });
})();
