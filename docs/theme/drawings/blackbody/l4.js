// The drawings of lesson 4, "Which waves fit between two walls?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, areaPath, arrowEl, bracket, circ, clear, hatch, humpPath, line, lineEl, mk, mul, op, pathEl, pathOf, pressed, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // shared drawing for this lesson: a metal wall block
  const L4wall = (g, x, y, w, h) => rectEl(g, 'f-metal s-ink3', x, y, w, h, { 'stroke-width': 1, rx: 2 });

  /* fig-L4-m: slide the frequency, only some fit */
  addAnim('fig-L4-m', () => {
    const g = $('L4m-g'), sl = $('L4m-f'), out = $('L4m-fo'), r1 = $('L4m-r1'), r2 = $('L4m-r2');
    const XL = 110, XR = 570, W = XR - XL, YC = 108, A = 50;
    L4wall(g, XL - 14, 46, 14, 124); L4wall(g, XR, 46, 14, 124);
    txt(g, XL - 7, 184, 'metal wall', 'lb-xs'); txt(g, XR + 7, 184, 'metal wall', 'lb-xs');
    bracket(g, 's-ink3', 'lb-xs').set(XL, XR, 34, 'gap L = 1 m');
    lineEl(g, 's-line', 1, { x1: XL, y1: YC, x2: XR, y2: YC, 'stroke-dasharray': '3 4' });
    const wave = pathEl(g, 's-ice', 3);
    const zg = mk('g', {}, g);
    const endDot = circ(g, 'f-heat', XR, YC, 6.5);
    // frequency scale
    const FY = 214, F0 = 0, F1 = 650, FX = f => XL + (f - F0) / (F1 - F0) * W;
    lineEl(g, 's-ink3', 1, { x1: XL, y1: FY, x2: XR, y2: FY });
    txt(g, XL, FY + 14, '0', 'lb-m');
    [150, 300, 450, 600].forEach(f => { circ(g, 'f-green', FX(f), FY, 5); txt(g, FX(f), FY + 14, String(f), 'lb-m'); });
    txt(g, (XL + XR) / 2, FY + 34, 'frequency in MHz · green dots are the ones that fit', 'lb-xs');
    const ptr = mk('path', { class: 'f-ink' }, g);
    const demoList = [300, 375, 450, 520, 150, 225, 600, 260];
    let t = 0, demo = !reduceMotion, di = 0, dt0 = 0, fShow = 300;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        t += dt;
        if (demo) {
          dt0 += dt;
          if (dt0 > 3.4) { dt0 = 0; di = (di + 1) % demoList.length; }
          const target = demoList[di];
          fShow += (target - fShow) * Math.min(1, dt * 5);
          if (Math.abs(target - fShow) < 1) fShow = target;
          sl.value = String(5 * Math.round(fShow / 5));
        }
      },
      draw() {
        const f = Number(sl.value), h = f / 150, nh = Math.round(h), fits = Math.abs(h - nh) < 0.017 && nh >= 1;
        setText(out, f + ' MHz');
        const c = Math.cos(TAU * 0.7 * t);
        wave.setAttribute('d', humpPath(XL, XR, YC, A, h, c));
        setAttr(wave, 'class', fits ? 's-ice' : 's-heat');
        setAttr(wave, 'stroke-dasharray', fits ? 'none' : '7 5');
        clear(zg);
        for (let j = 0; j <= Math.floor(h + 1e-9); j++) { const x = XL + W * j / h; if (x <= XR + 0.5) circ(zg, fits ? 'f-green' : 'f-ink2', x, YC, 4.5); }
        show(endDot, !fits);
        endDot.setAttribute('cy', (YC - A * Math.sin(Math.PI * h) * c).toFixed(1));
        const px = FX(f);
        ptr.setAttribute('d', `M${px.toFixed(1)} ${FY - 3} L${(px - 6).toFixed(1)} ${FY - 14} L${(px + 6).toFixed(1)} ${FY - 14} Z`);
        if (fits) {
          setText(r1, f + ' MHz fits. Exactly ' + nh + (nh === 1 ? ' hump fills' : ' humps fill') + ' the 1 m gap.');
          setText(r2, 'Frequencies that fit this box are 150, 300, 450, 600 MHz and so on, 150 MHz apart.');
        } else {
          const lo = 150 * Math.floor(h), hi = 150 * Math.ceil(h);
          setText(r1, f + ' MHz doesn’t fit. ' + h.toFixed(2) + ' humps would leave the right end moving.');
          setText(r2, 'The closest frequencies that fit are ' + (lo > 0 ? lo + ' MHz and ' : '') + hi + ' MHz.');
        }
      }
    };
  });

  /* fig-L4-s1: one hump is half a wave, zero points every half wave */
  addAnim('fig-L4-s1', () => {
    const g = $('L4s1-g'), r1 = $('L4s1-r1'), r2 = $('L4s1-r2');
    const X0 = 60, X1 = 620, LAM = 280, YC = 118, A = 50;
    const S = stager('L4s1', 4, [4.2, 3.6, 3.6, 4.8]);
    lineEl(g, 's-line', 1, { x1: X0, y1: YC, x2: X1, y2: YC, 'stroke-dasharray': '3 4' });
    const fillUp = mk('path', { class: 'f-ice-soft' }, g), fillDn = mk('path', { class: 'f-gold-soft' }, g);
    const wave = pathEl(g, 's-ice', 3);
    const bTop = bracket(g, 's-ink2', 'lb-xs'), bBot = bracket(g, 's-ink2', 'lb-xs');
    const zg = mk('g', {}, g);
    const zx = [0, 1, 2, 3, 4].map(k => X0 + k * LAM / 2), zl = ['0', 'λ/2', 'λ', '3λ/2', '2λ'];
    const dots = zx.map(x => circ(zg, 'f-heat', x, YC, 5.5));
    const labs = zx.map((x, k) => txt(zg, x, YC + 76, zl[k], 'lb-m tc-heat'));
    const yAt = x => YC - A * Math.sin(TAU * (x - X0) / LAM);
    const seg = (a, b) => { const pts = []; for (let x = a; x <= b + 0.01; x += 3) pts.push([x, yAt(x)]); return pts; };
    const R1 = ['One full wave is one hump up plus one hump down.', 'The hump up is half of the wave.', 'The hump down is the other half.', 'The wave crosses the middle line every half wave.'];
    const R2 = ['Its length is called λ.', 'So one hump is λ ÷ 2 long.', 'Two humps make one full wave, λ.', 'These zero points sit at 0, λ/2, λ, 3λ/2, 2λ and so on.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        const xEnd = k === 0 ? X0 + (X1 - X0) * S.e(1.6) : X1;
        wave.setAttribute('d', pathOf(seg(X0, Math.max(X0 + 3, xEnd))));
        const up = seg(X0, X0 + LAM / 2), dn = seg(X0 + LAM / 2, X0 + LAM);
        fillUp.setAttribute('d', areaPath(up, YC)); fillDn.setAttribute('d', areaPath(dn, YC));
        op(fillUp, k === 1 ? e : k === 2 ? 1 : 0); op(fillDn, k === 2 ? e : 0);
        if (k === 0) { show(bTop.g, true); bTop.set(X0, X0 + LAM, 40, 'one full wave = λ'); op(bTop.g, S.e(1.4)); }
        else if (k === 1) { show(bTop.g, true); bTop.set(X0, X0 + LAM / 2, 40, 'one hump = λ ÷ 2'); op(bTop.g, e); }
        else if (k === 2) { show(bTop.g, true); bTop.set(X0 + LAM / 2, X0 + LAM, 196, 'another hump = λ ÷ 2', true); op(bTop.g, e); }
        else show(bTop.g, false);
        show(bBot.g, k === 2); if (k === 2) { bBot.set(X0, X0 + LAM, 40, 'two humps = one full wave, λ'); op(bBot.g, e); }
        dots.forEach((d, i) => op(d, k === 3 ? sm(S.t * 1.6 - i * 0.5) : 0));
        labs.forEach((d, i) => op(d, k === 3 ? sm(S.t * 1.6 - i * 0.5) : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L4-s2: tied rope ends, and light at metal walls */
  addAnim('fig-L4-s2', () => {
    const g = $('L4s2-g'), r1 = $('L4s2-r1'), r2 = $('L4s2-r2'), svg = g.ownerSVGElement;
    const btns = [$('L4s2-b0'), $('L4s2-b1')];
    const YC = 122, A = 56;
    const rope = mk('g', {}, g), metal = mk('g', {}, g);
    // rope view
    const PL = 100, PR = 580;
    rectEl(rope, 'f-ink2', PL - 16, 52, 16, 150, { rx: 3 }); rectEl(rope, 'f-ink2', PR, 52, 16, 150, { rx: 3 });
    const envR1 = pathEl(rope, 's-gold', 1, { opacity: 0.45, 'stroke-dasharray': '4 4' }), envR2 = pathEl(rope, 's-gold', 1, { opacity: 0.45, 'stroke-dasharray': '4 4' });
    envR1.setAttribute('d', humpPath(PL, PR, YC, A, 1, 1)); envR2.setAttribute('d', humpPath(PL, PR, YC, A, 1, -1));
    const rp = pathEl(rope, 's-gold', 4);
    circ(rope, 'f-heat', PL, YC, 6); circ(rope, 'f-heat', PR, YC, 6);
    txt(rope, PL - 8, 36, 'tied end', 'lb-xs tc-heat'); txt(rope, PR + 8, 36, 'tied end', 'lb-xs tc-heat');
    txt(rope, (PL + PR) / 2, 218, 'the dashed lines show how far each point swings', 'lb-xs');
    // metal view
    const ML = 110, MR = 570, hf = hatch(svg);
    mk('rect', { x: ML - 44, y: 46, width: 44, height: 152, fill: hf, class: 's-ink3', 'stroke-width': 1 }, metal);
    mk('rect', { x: MR, y: 46, width: 44, height: 152, fill: hf, class: 's-ink3', 'stroke-width': 1 }, metal);
    txt(metal, ML - 22, 34, 'metal', 'lb-xs'); txt(metal, MR + 22, 34, 'metal', 'lb-xs');
    lineEl(metal, 's-line', 1, { x1: ML, y1: YC, x2: MR, y2: YC, 'stroke-dasharray': '3 4' });
    const lw = pathEl(metal, 's-ice', 3);
    const arrows = []; for (let i = 1; i <= 9; i++) arrows.push({ u: i / 10, a: arrowEl(metal, 'violet', 2, 8) });
    circ(metal, 'f-heat', ML, YC, 6); circ(metal, 'f-heat', MR, YC, 6);
    txt(metal, (ML + MR) / 2, 218, 'violet arrows show the light’s push, which shrinks to zero at each wall', 'lb-xs');
    let mode = 0, t = 0, demo = !reduceMotion, dm = 0;
    const setMode = k => { mode = k; pressed(btns, k); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    return {
      step(dt) { t += dt; if (demo) { dm += dt; if (dm > 6.5) { dm = 0; setMode(1 - mode); } } },
      draw() {
        const c = Math.cos(TAU * 0.6 * t);
        show(rope, mode === 0); show(metal, mode === 1);
        if (mode === 0) {
          rp.setAttribute('d', humpPath(PL, PR, YC, A, 1, c));
          setText(r1, 'The tied ends never move.');
          setText(r2, 'Every other point of the rope swings up and down, while the two ends stay on the middle line.');
        } else {
          lw.setAttribute('d', humpPath(ML, MR, YC, A, 1, c));
          arrows.forEach(o => { const x = ML + (MR - ML) * o.u, y = YC - A * Math.sin(Math.PI * o.u) * c; if (Math.abs(y - YC) < 4) { show(o.a.g, false); } else { show(o.a.g, true); o.a.set(x, YC, x, y); } });
          setText(r1, 'Light’s push is zero inside the metal.');
          setText(r2, 'A wave can’t jump, so the push is zero right at each wall too. The walls are zero points, like the tied ends.');
        }
      }
    };
  });

  /* fig-L4-s4: lay humps between the walls */
  addAnim('fig-L4-s4', () => {
    const g = $('L4s4-g'), sl = $('L4s4-n'), out = $('L4s4-no'), r1 = $('L4s4-r1'), r2 = $('L4s4-r2');
    const XL = 120, XR = 560, W = XR - XL, YC = 130, A = 55;
    L4wall(g, XL - 14, 60, 14, 140); L4wall(g, XR, 60, 14, 140);
    lineEl(g, 's-line', 1, { x1: XL, y1: YC, x2: XR, y2: YC, 'stroke-dasharray': '3 4' });
    const br = bracket(g, 's-ink2', 'lb-xs');
    const wave = pathEl(g, 's-ice', 3);
    const zg = mk('g', {}, g);
    const endDot = circ(g, 'f-heat', XR, YC, 6.5);
    bracket(g, 's-ink3', 'lb-xs').set(XL, XR, 222, 'gap L = 1 m', true);
    txt(g, XL - 7, 246, 'metal wall', 'lb-xs'); txt(g, XR + 7, 246, 'metal wall', 'lb-xs');
    const demoList = [2, 2.5, 3, 1.5, 1, 4, 3.5];
    let t = 0, demo = !reduceMotion, di = 0, dd = 0;
    sl.addEventListener('input', () => { demo = false; });
    const nf = v => String(Number(v.toFixed(2)));
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 3.2) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } } },
      draw() {
        const n = Number(sl.value), whole = Math.abs(n - Math.round(n)) < 1e-9;
        setText(out, nf(n));
        const c = Math.cos(TAU * 0.6 * t);
        wave.setAttribute('d', humpPath(XL, XR, YC, A, n, c));
        clear(zg);
        for (let j = 0; j <= Math.floor(n + 1e-9); j++) circ(zg, 'f-green', XL + W * j / n, YC, 5);
        show(endDot, !whole);
        endDot.setAttribute('cy', (YC - A * Math.sin(Math.PI * n) * c).toFixed(1));
        br.set(XL, XL + W / n, 64, 'one hump = λ ÷ 2');
        if (whole) {
          setText(r1, (n === 1 ? '1 hump fits.' : n + ' humps fit.'));
          setText(r2, 'λ = 2L ÷ n = 2 m ÷ ' + n + ' = ' + nf(2 / n) + ' m, and f = c ÷ λ = ' + Math.round(150 * n) + ' MHz.');
        } else {
          setText(r1, nf(n) + ' humps don’t fit.');
          setText(r2, 'The right wall lands in the middle of a hump, so the end there would have to move (red dot). The metal won’t let it.');
        }
      }
    };
  });

  /* fig-L4-s7: six pizzas cut into halves */
  addAnim('fig-L4-s7', () => {
    const g = $('L4s7-g'), r1 = $('L4s7-r1'), r2 = $('L4s7-r2');
    const S = stager('L4s7', 4, [3.6, 3.6, 4.8, 5.6]);
    const R = mul(7), CY = 92, RAD = 38;
    const piz = [];
    for (let i = 0; i < 6; i++) {
      const cx = 90 + i * 100;
      const L = mk('g', {}, g), Rt = mk('g', {}, g);
      mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 2, d: `M${cx} ${CY - RAD} A${RAD} ${RAD} 0 0 0 ${cx} ${CY + RAD} Z` }, L);
      mk('path', { class: 'f-gold-soft s-gold', 'stroke-width': 2, d: `M${cx} ${CY - RAD} A${RAD} ${RAD} 0 0 1 ${cx} ${CY + RAD} Z` }, Rt);
      for (let k = 0; k < 9; k++) { const a = R() * TAU, r = 8 + R() * 24, x = cx + r * Math.cos(a), y = CY + r * Math.sin(a); const nearNum = Math.hypot(Math.abs(x - cx) - 17, y - CY) < 13; if (Math.abs(x - cx) > 5 && !nearNum) circ(x < cx ? L : Rt, 'f-heat', x, y, 3); }
      const cut = lineEl(g, 's-ink', 2, { x1: cx, y1: CY - RAD - 6, x2: cx, y2: CY + RAD + 6, 'stroke-dasharray': '4 3' });
      const nL = txt(g, cx - 17, CY, '', 'lb-s'), nR = txt(g, cx + 17, CY, '', 'lb-s');
      const lab = txt(g, cx, CY + RAD + 22, String(i + 1), 'lb-m');
      piz.push({ cx, L, Rt, cut, nL, nR, lab });
    }
    const big = txt(g, 340, 190, '', 'lb-xl');
    const R1 = ['Here are 6 pizzas.', 'Cut each pizza into 2 halves.', 'There are 12 halves.', 'So 6 ÷ ½ = 6 × 2 = 12.'];
    const R2 = ['How many halves are in 6? That’s the sum 6 ÷ ½.', 'Each pizza gives 2 halves.', '6 pizzas × 2 halves each = 12.', 'Dividing by ½ is the same as multiplying by 2, which is ½ turned upside down. In the same way, ÷ (2L ÷ n) is the same as × (n ÷ 2L).'];
    const BIG = ['6 pizzas', 'cut each one in half', 'count the halves', '6 ÷ ½ = 6 × 2 = 12'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, sep = k >= 1 ? 5 * S.e(0.8) : 0;
        piz.forEach((p, i) => {
          const s = k >= 1 ? (k === 1 ? sep : 5) : 0;
          p.L.setAttribute('transform', `translate(${-s} 0)`); p.Rt.setAttribute('transform', `translate(${s} 0)`);
          op(p.cut, k === 1 ? 1 - S.e(1.6) * 0.6 : 0);
          const shownL = k >= 2 && (k > 2 || S.t > i * 0.36), shownR = k >= 2 && (k > 2 || S.t > i * 0.36 + 0.18);
          setText(p.nL, shownL ? String(2 * i + 1) : ''); setText(p.nR, shownR ? String(2 * i + 2) : '');
          op(p.lab, k === 0 ? 1 : 0.35);
        });
        setText(big, BIG[k]); setAttr(big, 'class', k === 3 ? 'lb-xl' : 'lb-s');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L4-e1: walls 1 m apart, the first three waves */
  addAnim('fig-L4-e1', () => {
    const g = $('L4e1-g'), r1 = $('L4e1-r1'), r2 = $('L4e1-r2');
    const S = stager('L4e1', 6, [4, 5, 4.6, 4.6, 4.6, 5.2], 'L4-ex1-w');
    const XL = 60, XR = 390, YC = 122, A = 48;
    L4wall(g, XL - 12, 60, 12, 124); L4wall(g, XR, 60, 12, 124);
    bracket(g, 's-ink3', 'lb-xs').set(XL, XR, 40, 'L = 1 m');
    lineEl(g, 's-line', 1, { x1: XL, y1: YC, x2: XR, y2: YC, 'stroke-dasharray': '3 4' });
    const wave = pathEl(g, 's-ice', 3);
    const boxNote = txt(g, (XL + XR) / 2, 210, '', 'lb');
    // frequency ladder
    const AX = 520, FY = f => 226 - f / 500 * 184;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: FY(0), x2: AX, y2: FY(500) });
    txt(g, AX, FY(500) - 12, 'frequency', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: AX - 6, y1: FY(0), x2: AX + 6, y2: FY(0) }); txt(g, AX + 14, FY(0), '0 MHz', 'lb-m', 'start');
    const rungs = [150, 300, 450].map(f => ({ f, ln: lineEl(g, 's-dot', 3, { x1: AX - 40, y1: FY(f), x2: AX + 40, y2: FY(f), 'stroke-linecap': 'round' }), lb: txt(g, AX + 50, FY(f), f + ' MHz', 'lb-m', 'start') }));
    const gapArrow = arrowEl(g, 'heat', 1.6, 8), gapLab = txt(g, AX - 48, (FY(0) + FY(150)) / 2, '150 MHz', 'lb-xs tc-heat', 'end');
    const N = [0, 0, 1, 2, 3, 3];
    const R1 = ['Two metal walls, 1 m apart.', 'Rung gap c ÷ 2L = 150 MHz.', 'n = 1 gives 150 MHz and λ = 2 m.', 'n = 2 gives 300 MHz and λ = 1 m.', 'n = 3 gives 450 MHz and λ = 0.67 m.', 'Check f × λ = 450,000,000 × 0.667 = 3.0 × 10⁸ m/s ✔'];
    const R2 = ['Which waves fit? Follow the working below, one line at a time.', '3.00 × 10⁸ ÷ 2 = 1.5 × 10⁸ Hz. Each allowed frequency is one rung above the last.', 'One hump fills the gap, and one hump is half a wave, so the full wave is 2 m long.', 'Two humps fill the gap, so exactly one full wave fits.', 'Three humps, each 0.33 m long, fill the 1 m gap.', 'All three waves fit, and nothing below 150 MHz fits.'];
    const NOTE = ['', 'first find the rung gap', '1 hump · λ = 2 m', '2 humps · λ = 1 m', '3 humps · λ = 0.67 m', '3 humps · λ = 0.67 m'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, n = N[k];
        wave.setAttribute('d', n ? humpPath(XL, XR, YC, A, n, Math.cos(TAU * 0.45 * n * t)) : 'M0 0');
        op(wave, n ? Math.min(1, S.t * 2) : 0);
        setText(boxNote, NOTE[k]);
        rungs.forEach((r, i) => {
          const lit = k === 5 ? true : (k >= 2 && i === k - 2), seen = k >= 1;
          setAttr(r.ln, 'class', lit ? 's-green' : 's-dot');
          op(r.ln, seen ? (lit ? 1 : 0.5) : 0); op(r.lb, seen ? (lit ? 1 : 0.55) : 0);
          setAttr(r.ln, 'stroke-width', lit ? 5 : 3);
        });
        show(gapArrow.g, k === 1); show(gapLab, k === 1);
        if (k === 1) gapArrow.set(AX - 30, FY(0) - 2, AX - 30, FY(0) + (FY(150) - FY(0)) * S.e(1.2));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L4-e2: a rope 3 m long at its real swing speeds */
  addAnim('fig-L4-e2', () => {
    const g = $('L4e2-g'), r1 = $('L4e2-r1'), r2 = $('L4e2-r2');
    const S = stager('L4e2', 5, [3.6, 4.4, 6.5, 6.5, 6.5], 'L4-ex2-w');
    const PL = 84, PR = 596, YC = 124, A = 52;
    rectEl(g, 'f-ink2', PL - 14, 62, 14, 124, { rx: 3 }); rectEl(g, 'f-ink2', PR, 62, 14, 124, { rx: 3 });
    lineEl(g, 's-line', 1, { x1: PL, y1: YC, x2: PR, y2: YC, 'stroke-dasharray': '3 4' });
    const rope = pathEl(g, 's-gold', 4);
    circ(g, 'f-heat', PL, YC, 5.5); circ(g, 'f-heat', PR, YC, 5.5);
    bracket(g, 's-ink3', 'lb-xs').set(PL, PR, 206, 'L = 3 m', true);
    const clock = txt(g, PL, 34, '', 'lb-m', 'start'), mid = txt(g, 340, 34, '', 'lb-s'), cnt = txt(g, PR, 34, '', 'lb-m', 'end');
    const N = [0, 0, 1, 2, 3], F = [0, 0, 2, 4, 6], LAMS = ['', '', '6 m', '3 m', '2 m'];
    const R1 = ['A rope tied between posts 3 m apart.', 'Rung gap = 12 ÷ 6 = 2 swings per second.', '1 hump, λ = 6 m, 2 swings per second.', '2 humps, λ = 3 m, 4 swings per second.', '3 humps, λ = 2 m, 6 swings per second.'];
    const R2 = ['Waves run along it at 12 m/s.', 'Each allowed swing is 2 per second faster than the one before.', 'Check f × λ = 2 × 6 = 12 m/s ✔ Count the swings against the clock.', 'Check f × λ = 4 × 3 = 12 m/s ✔', 'Check f × λ = 6 × 2 = 12 m/s ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, n = N[k], f = F[k], tt = S.t;
        rope.setAttribute('d', n ? humpPath(PL, PR, YC, A, n, Math.cos(TAU * f * tt)) : humpPath(PL, PR, YC, A, 1, 0));
        if (n) { setText(clock, 'clock ' + tt.toFixed(1) + ' s'); setText(cnt, 'swings ' + Math.floor(f * tt)); setText(mid, n + (n === 1 ? ' hump' : ' humps') + ' · λ = ' + LAMS[k] + ' · ' + f + ' per second'); }
        else { setText(clock, ''); setText(cnt, ''); setText(mid, k === 1 ? 'rung gap = 12 ÷ (2 × 3) = 2 per second' : 'speed of waves on this rope 12 m/s'); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L4-e3: red light in a 1 mm gap */
  addAnim('fig-L4-e3', () => {
    const g = $('L4e3-g'), r1 = $('L4e3-r1'), r2 = $('L4e3-r2');
    const S = stager('L4e3', 6, [4.2, 4.6, 4.6, 4.6, 5.6, 5.8], 'L4-ex3-w');
    // top: a zoom on the right wall, humps 56 px each; the 2,857th hump ends 0.1429 hump before the wall
    const WX = 520, HW = 56, FR = 2 * 0.001 / 7e-7 - 2857, YC = 86, A = 32, X0 = 40;
    const endK = WX - FR * HW;           // where hump 2,857 ends
    rectEl(g, 'f-metal s-ink3', WX, 40, 14, 92, { 'stroke-width': 1, rx: 2 });
    txt(g, WX + 22, YC, 'wall', 'lb-xs', 'start');
    lineEl(g, 's-line', 1, { x1: X0, y1: YC, x2: WX, y2: YC, 'stroke-dasharray': '3 4' });
    const shade = mk('g', {}, g);
    const red = pathEl(g, 's-heat', 2.6), grn = pathEl(g, 's-green', 2.4, { 'stroke-dasharray': '6 4' });
    const endDot = circ(g, 'f-heat', WX, YC, 6), okDot = circ(g, 'f-green', WX, YC, 5);
    const lHump = txt(g, endK - HW / 2, 36, 'hump 2,857', 'lb-xs'), lPart = txt(g, WX - 4, 136, '0.14 of a hump', 'lb-xs tc-heat', 'end');
    const lLeft = txt(g, X0, 30, '← the first 2,848 humps are off to the left', 'lb-xs', 'start');
    const lGap = txt(g, 60, 150, '', 'lb-xs', 'start');
    const wavePts = shift => { const pts = []; for (let x = X0; x <= WX + 0.01; x += 2) pts.push([x, YC - A * Math.sin(Math.PI * (x - (endK + shift)) / HW)]); return pts; };
    // bottom: a number line of wavelengths in nm
    const NX = l => 80 + (l - 699.7) / 0.4 * 520, NY = 200;
    const nl = mk('g', {}, g);
    lineEl(nl, 's-ink3', 1.2, { x1: NX(699.7), y1: NY, x2: NX(700.1), y2: NY });
    txt(nl, NX(699.7), NY + 14, '699.7', 'lb-m'); txt(nl, NX(700.1), NY + 14, '700.1', 'lb-m');
    txt(nl, 340, 258, 'wavelength in nm', 'lb-xs');
    lineEl(nl, 's-heat', 2.4, { x1: NX(700), y1: NY - 12, x2: NX(700), y2: NY + 12 }); txt(nl, NX(700), NY - 22, 'red 700', 'lb-xs tc-heat');
    [[699.790, '699.790', 'n = 2,858'], [700.035, '700.035', 'n = 2,857']].forEach(([l, a, b]) => { lineEl(nl, 's-green', 2.4, { x1: NX(l), y1: NY - 10, x2: NX(l), y2: NY + 10 }); txt(nl, NX(l), NY + 26, a, 'lb-m tc-green'); txt(nl, NX(l), NY + 41, b, 'lb-xs'); });
    const miss = mk('g', {}, g);
    mk('path', { class: 's-ink', fill: 'none', 'stroke-width': 1.4, d: `M${NX(700).toFixed(1)} ${NY - 6} V${NY - 14} H${NX(700.035).toFixed(1)} V${NY - 6}` }, miss);
    txt(miss, 640, NY - 22, '0.035 nm gap', 'lb-xs tc-ink', 'end');
    const R1 = ['Metal walls 1 mm apart, and red light 700 nm long.', 'Count the humps with n = 2L ÷ λ.', 'n = 2 × 0.001 ÷ 0.000 000 7 = 2,857.1', '2,857.1 is not a whole number, so 700 nm doesn’t fit.', 'The closest fits are 700.035 nm (n = 2,857) and 699.790 nm (n = 2,858).', 'The closest one misses by only 0.035 nm.'];
    const R2 = ['1 mm is 1,000,000 nm, so a huge number of humps fit across.', 'Each hump is λ ÷ 2 = 350 nm long, and the gap is 1,000,000 nm.', 'So the right wall cuts the 2,858th hump just after it starts.', 'Right at the wall the wave isn’t zero (red dot), and the metal needs zero.', 'Stretching every hump a tiny bit (green dashes) lands hump 2,857 exactly on the wall.', 'That’s 1/20,000 of a wavelength, so in a wide box every color fits almost perfectly.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        red.setAttribute('d', pathOf(wavePts(0)));
        clear(shade);
        if (k === 1) { for (let j = 0; j < 9; j++) { const b = endK - j * HW, a = Math.max(X0, b - HW); if (b <= X0) break; if (j % 2 === 0) rectEl(shade, 'f-ice-soft', a, YC - A - 6, b - a, 2 * A + 12, { opacity: Math.min(1, S.t * 2) }); } }
        if (k >= 2) rectEl(shade, 'f-heat-soft', endK, YC - A - 6, WX - endK, 2 * A + 12);
        op(lHump, k >= 2 ? 1 : 0); op(lPart, k >= 2 && k <= 3 ? 1 : 0);
        show(endDot, k >= 3 && k <= 3 || k >= 4); setAttr(endDot, 'cy', (YC - A * Math.sin(Math.PI * (WX - endK) / HW)).toFixed(1));
        op(endDot, k >= 3 ? 1 : 0);
        show(grn, k >= 4); if (k >= 4) grn.setAttribute('d', pathOf(wavePts(FR * HW * S.e(k === 4 ? 1.6 : 0.01))));
        show(okDot, k >= 4); op(okDot, k >= 4 ? S.e(1.6) : 0);
        setText(lGap, k === 0 ? 'zoom on the right wall · each hump here is 350 nm' : '');
        op(lLeft, 1);
        show(nl, k >= 4); op(nl, k >= 4 ? (k === 4 ? S.e(0.8) : 1) : 0);
        show(miss, k === 5); op(miss, k === 5 ? S.e(0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L4-m": {"steps": [[0, 0], [0, 68], [68, 136], [136, 204], [204, 273], [273, 341], [341, 409]]},
    "fig-L4-s1": {"steps": [[83, 83], [84, 101], [156, 173], [228, 267]]},
    "fig-L4-s2": {"steps": [[0, 0], [0, 130], [130, 260]]},
    "fig-L4-s4": {"steps": [[0, 0], [0, 64], [64, 128], [128, 192], [192, 257], [257, 321], [321, 385], [385, 450]]},
    "fig-L4-s7": {"steps": [[71, 71], [72, 104], [144, 185], [240, 241]]},
    "fig-L4-e1": {"steps": [[79, 79], [80, 104], [180, 271], [272, 363], [364, 455], [456, 559]]},
    "fig-L4-e2": {"steps": [[71, 71], [72, 73], [160, 289], [290, 419], [420, 549]]},
    "fig-L4-e3": {"steps": [[83, 83], [84, 95], [176, 177], [268, 269], [361, 394], [473, 506]]}
  });
})();
