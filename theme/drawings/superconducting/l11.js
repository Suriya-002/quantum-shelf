// The drawings of lesson 11, "Reading the answer". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, axes, bracket, circ, clamp, gaussR, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, share, show, sig, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // the share of a probe that gets past a resonator hanging off a line: S = ix / (1 + ix), x = 2 × (probe − dip) ÷ width
  const L11s21 = (d, w) => { const x = 2 * d / w, den = 1 + x * x; return { re: x * x / den, im: x / den, a: Math.abs(x) / Math.sqrt(den) }; };
  // path of the size of the reply against frequency (offsets in MHz), for a dip at d0
  const L11dip = (X, Y, f0, f1, d0, w) => { const pts = []; for (let f = f0; f <= f1 + 1e-9; f += (f1 - f0) / 240) pts.push([X(f), Y(L11s21(f - d0, w).a)]); return pathOf(pts); };
  const L11deg = r => Math.round(r * 180 / Math.PI);
  const L11mhz = v => (v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toFixed(3));
  // a zigzag spring path between two points
  const L11spring = (ax, ay, bx, by, zig, amp) => {
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, lead = 8, seg = (L - 2 * lead) / zig;
    let d = 'M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' L' + (ax + ux * lead).toFixed(1) + ' ' + (ay + uy * lead).toFixed(1);
    for (let i = 1; i < zig; i++) { const t = lead + seg * i, sg = i % 2 ? 1 : -1; d += ' L' + (ax + ux * t + nx * amp * sg).toFixed(1) + ' ' + (ay + uy * t + ny * amp * sg).toFixed(1); }
    return d + ' L' + (bx - ux * lead).toFixed(1) + ' ' + (by - uy * lead).toFixed(1) + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1);
  };
  // svg text with _{sub} and ^{sup} parts drawn small and shifted
  const L11setRich = (el, s) => {
    if (el.L11s === s) return;
    el.L11s = s;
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
  const L11rich = (g, x, y, s, cls, anchor) => { const e = mk('text', { class: cls || 'lb-xs', x, y, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, g); L11setRich(e, s); return e; };

  /* fig-L11-m: two dips, a probe in the middle, and the two replies */
  addAnim('fig-L11-m', () => {
    const g = $('L11m-g'), sg = $('L11m-gs'), sd = $('L11m-ds'), og = $('L11m-go'), od = $('L11m-do'), r1 = $('L11m-r1'), r2 = $('L11m-r2');
    const W = 10, X = f => 60 + (f + 30) / 60 * 320, Y = a => 222 - a * 170;
    axes(g, { x0: 60, x1: 380, y0: 222, y1: 40, X, Y, xt: [[-30, '6.97'], [-20, '6.98'], [-10, '6.99'], [0, '7.00'], [10, '7.01'], [20, '7.02'], [30, '7.03']], yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'frequency in GHz', yl: 'share of the probe that gets past', xly: 254, yly: 26 });
    const c0 = pathEl(g, 's-ice', 2.6), c1 = pathEl(g, 's-gold', 2.6);
    lineEl(g, 's-ink2', 1.4, { x1: X(0), y1: 44, x2: X(0), y2: 222, 'stroke-dasharray': '5 4' });
    txt(g, X(0), 274, 'probe at 7.0000 GHz', 'lb-xs tc-ink');
    const l0 = txt(g, 0, 192, 'qubit 0', 'lb-xs tc-ice'), l1 = txt(g, 0, 192, 'qubit 1', 'lb-xs tc-gold');
    const ring = circ(g, 's-ink', X(0), Y(0.8), 7, { fill: 'none', 'stroke-width': 1.6 }), pdot = circ(g, 'f-ink', X(0), Y(0.8), 3.2);
    // the reply dial
    const CX = 500, CY = 140, R = 100;
    circ(g, 's-line', CX, CY, R, { fill: 'none', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' });
    lineEl(g, 's-ink3', 1, { x1: CX - 18, y1: CY, x2: CX + R + 22, y2: CY }); lineEl(g, 's-ink3', 1, { x1: CX, y1: CY - R - 10, x2: CX, y2: CY + R + 10 });
    txt(g, CX + R + 32, CY - 2, 'I', 'lb-m', 'start'); txt(g, CX + 10, CY - R - 4, 'Q', 'lb-m', 'start');
    const sent = arrowEl(g, 'ink3', 1.4, 8); sent.set(CX, CY, CX + R, CY);
    txt(g, CX + R + 6, CY + 18, 'sent', 'lb-xs', 'start');
    const a0 = arrowEl(g, 'ice', 3, 11), a1 = arrowEl(g, 'gold', 3, 11);
    const t0 = txt(g, 0, 0, '', 'lb-m tc-ice', 'start'), t1 = txt(g, 0, 0, '', 'lb-m tc-gold', 'start');
    const arc0 = pathEl(g, 's-ice', 1.4), arc1 = pathEl(g, 's-gold', 1.4);
    const demoList = [[100, 1.5], [150, 1.5], [150, 1], [70, 1.5], [40, 2.5], [100, 2.2]];
    let demo = !reduceMotion, di = 0, dd = 0, t = 0;
    const stop = () => { demo = false; };
    sg.addEventListener('input', stop); sd.addEventListener('input', stop);
    return {
      step(dt) {
        t += dt;
        if (demo) { dd += dt; if (dd > 3.6) { dd = 0; di = (di + 1) % demoList.length; sg.value = String(demoList[di][0]); sd.value = String(demoList[di][1]); } }
      },
      draw() {
        const gM = Number(sg.value), D = Number(sd.value), gG = gM / 1000, chiG = gG * gG / D, chi = chiG * 1000; // chi in MHz
        setText(og, gM + ' MHz'); setText(od, D.toFixed(1) + ' GHz');
        c0.setAttribute('d', L11dip(X, Y, -30, 30, chi, W)); c1.setAttribute('d', L11dip(X, Y, -30, 30, -chi, W));
        l0.setAttribute('x', Math.min(366, X(chi) + 30).toFixed(1)); l1.setAttribute('x', Math.max(80, X(-chi) - 30).toFixed(1));
        const s0 = L11s21(-chi, W), s1 = L11s21(chi, W);
        pos(pdot, X(0), Y(s0.a)); pos(ring, X(0), Y(s0.a));
        ring.setAttribute('r', (7 + 3 * (0.5 + 0.5 * Math.sin(TAU * 0.8 * t))).toFixed(1));
        const P0 = [CX + R * s0.re, CY - R * s0.im], P1 = [CX + R * s1.re, CY - R * s1.im];
        a0.set(CX, CY, P0[0], P0[1]); a1.set(CX, CY, P1[0], P1[1]);
        const th = Math.atan2(s1.im, s1.re), deg = L11deg(th);
        t0.setAttribute('x', (CX + 40).toFixed(1)); t0.setAttribute('y', (CY + R + 14).toFixed(1)); setText(t0, 'reply for 0 · −' + deg + '°');
        t1.setAttribute('x', (CX + 40).toFixed(1)); t1.setAttribute('y', (CY - R - 6).toFixed(1)); setText(t1, 'reply for 1 · +' + deg + '°');
        const ra = 30, arcP = sgn => { const pts = []; for (let k = 0; k <= 24; k++) { const a = sgn * th * k / 24; pts.push([CX + ra * Math.cos(a), CY - ra * Math.sin(a)]); } return pathOf(pts); };
        arc0.setAttribute('d', arcP(-1)); arc1.setAttribute('d', arcP(1));
        const sep = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) / R;
        setText(r1, 'χ = g² ÷ Δ = ' + String(gG) + '² ÷ ' + D.toFixed(1) + ' = ' + sig(chiG, 3) + ' GHz = ' + L11mhz(chi) + ' MHz. Qubit 0 puts the dip at ' + (7 + chiG).toFixed(4) + ' GHz, qubit 1 at ' + (7 - chiG).toFixed(4) + ' GHz.');
        let tail = ' The gap between the two arrow tips is ' + sep.toFixed(2);
        tail += sep < 0.5 ? (chi < 2.5 ? ', so they are hard to tell apart, because both dips sit almost on the probe.' : ', so they are hard to tell apart, because both dips sit far from the probe.') : ', so they are easy to tell apart.';
        setText(r2, 'At the 7.0000 GHz probe both replies keep ' + Math.round(100 * s0.a) + '% of their size. The reply for 0 is turned −' + deg + '° and the reply for 1 is turned +' + deg + '°.' + tail);
      }
    };
  });

  /* fig-L11-s2: two swings on a weak spring, different rhythms and the same rhythm */
  addAnim('fig-L11-s2', () => {
    const g = $('L11s2-g'), r1 = $('L11s2-r1'), r2 = $('L11s2-r2'), btns = [$('L11s2-b0'), $('L11s2-b1')];
    const PY = 34, PA = 250, PB = 430, AT = 56, K = 2.0, TH0 = 0.36;
    lineEl(g, 's-ink2', 3, { x1: 160, y1: PY, x2: 520, y2: PY, 'stroke-linecap': 'round' });
    circ(g, 'f-ink2', PA, PY, 3); circ(g, 'f-ink2', PB, PY, 3);
    const sp = pathEl(g, 's-violet', 1.6);
    const rA = lineEl(g, 's-ink2', 1.5), rB = lineEl(g, 's-ink2', 1.5);
    const bA = circ(g, 'f-gold', PA, 180, 16), bB = circ(g, 'f-dot', PB, 180, 16);
    const nA = txt(g, 110, 100, '', 'lb-xs'), nB = txt(g, 570, 100, '', 'lb-xs');
    rectEl(g, 'track', 180, 232, 140, 10, { rx: 3 }); rectEl(g, 'track', 360, 232, 140, 10, { rx: 3 });
    const fA = rectEl(g, 'f-gold', 180, 232, 140, 10, { rx: 3 }), fB = rectEl(g, 'f-gold', 360, 232, 0, 10, { rx: 3 });
    const tA = txt(g, 250, 256, '', 'lb-m'), tB = txt(g, 430, 256, '', 'lb-m');
    txt(g, 340, 237, 'energy', 'lb-xs');
    const MODES = [{ wA: TAU * 0.5, wB: TAU * 1.3, LA: 158, LB: 96, la: 'slow swing', lb: 'fast swing' }, { wA: TAU * 0.7, wB: TAU * 0.7, LA: 132, LB: 132, la: 'same rate', lb: 'same rate' }];
    let mode = 0, s = { a: TH0, va: 0, b: 0, vb: 0 }, tc = 0, demo = !reduceMotion, dm = 0;
    const reset = () => { s = { a: TH0, va: 0, b: 0, vb: 0 }; tc = 0; };
    const setMode = k => { mode = k; pressed(btns, k); reset(); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const sub = (h, M) => { const aA = -M.wA * M.wA * s.a - K * (s.a - s.b), aB = -M.wB * M.wB * s.b - K * (s.b - s.a); s.va += aA * h; s.vb += aB * h; s.a += s.va * h; s.b += s.vb * h; };
    return {
      step(dt) {
        const M = MODES[mode];
        if (demo) { dm += dt; if (dm > (mode ? 15 : 9)) { dm = 0; setMode(1 - mode); } }
        const n = Math.max(1, Math.round(dt * 800)), h = dt / n;
        for (let i = 0; i < n; i++) sub(h, M);
        tc += dt; if (tc > 16) reset();
      },
      draw() {
        const M = MODES[mode];
        const xa = PA + M.LA * Math.sin(s.a), ya = PY + M.LA * Math.cos(s.a), xb = PB + M.LB * Math.sin(s.b), yb = PY + M.LB * Math.cos(s.b);
        line(rA, PA, PY, xa, ya); line(rB, PB, PY, xb, yb); pos(bA, xa, ya); pos(bB, xb, yb);
        sp.setAttribute('d', L11spring(PA + AT * Math.sin(s.a), PY + AT * Math.cos(s.a), PB + AT * Math.sin(s.b), PY + AT * Math.cos(s.b), 12, 5));
        const EA = 0.5 * s.va * s.va + 0.5 * M.wA * M.wA * s.a * s.a, EB = 0.5 * s.vb * s.vb + 0.5 * M.wB * M.wB * s.b * s.b;
        const f = EA / ((EA + EB) || 1);
        fA.setAttribute('width', (140 * f).toFixed(1)); fB.setAttribute('width', (140 * (1 - f)).toFixed(1));
        setText(tA, Math.round(100 * f) + '%'); setText(tB, Math.round(100 * (1 - f)) + '%');
        setAttr(bB, 'class', 1 - f > 0.5 ? 'f-gold' : 'f-dot'); setAttr(bA, 'class', f > 0.5 ? 'f-gold' : 'f-dot');
        setText(nA, M.la); setText(nB, M.lb);
        if (mode === 0) {
          setText(r1, 'Different rhythms · the left swing keeps almost all its energy.');
          setText(r2, 'The spring only nudges each swing’s rate a little. Less than 4% of the energy ever reaches the right swing. This is how a qubit and its readout resonator sit.');
        } else {
          setText(r1, 'Same rhythm · all the energy flows across and back.');
          setText(r2, 'With matching rates even a weak spring passes everything across, given time. Lesson 12 uses this to make two qubits work together.');
        }
      }
    };
  });

  /* fig-L11-s3: the avoided crossing */
  addAnim('fig-L11-s3', () => {
    const g = $('L11s3-g'), r1 = $('L11s3-r1'), r2 = $('L11s3-r2');
    const S = stager('L11s3', 5, [4.4, 4.8, 4.6, 5.6, 6.4]);
    const G = 0.1, X = f => 80 + (f - 5) * 90, Y = f => 240 - (f - 5) * 52;
    axes(g, { x0: 80, x1: 440, y0: 240, y1: 26, X, Y, xt: [[5, '5'], [6, '6'], [7, '7'], [8, '8'], [9, '9']], yt: [[5, '5'], [6, '6'], [7, '7'], [8, '8'], [9, '9']], xl: 'the qubit’s own frequency, GHz', yl: 'levels, GHz', xly: 270, yly: 14 });
    const bare = mk('g', {}, g);
    lineEl(bare, 's-ink3', 1.6, { x1: X(5), y1: Y(7), x2: X(9), y2: Y(7), 'stroke-dasharray': '6 4' });
    lineEl(bare, 's-ink3', 1.6, { x1: X(5), y1: Y(5), x2: X(9), y2: Y(9), 'stroke-dasharray': '6 4' });
    txt(g, X(9) - 4, Y(7) + 14, 'resonator', 'lb-xs', 'end'); txt(g, X(8.6) - 8, Y(8.6) - 14, 'qubit', 'lb-xs', 'end');
    const lev = (fq, sgn) => 0.5 * (fq + 7) + sgn * 0.5 * Math.sqrt((7 - fq) ** 2 + 4 * G * G);
    const up = pathEl(g, 's-gold', 3), dn = pathEl(g, 's-ice', 3);
    const pth = sgn => { const pts = []; for (let f = 5; f <= 9.0001; f += 0.02) pts.push([X(f), Y(lev(f, sgn))]); return pathOf(pts); };
    up.setAttribute('d', pth(1)); dn.setAttribute('d', pth(-1));
    const gapBr = mk('g', {}, g);
    lineEl(gapBr, 's-heat', 2.2, { x1: X(7), y1: Y(lev(7, 1)), x2: X(7), y2: Y(lev(7, -1)) });
    txt(gapBr, X(7) + 8, Y(7) + 26, '2g = 200 MHz', 'lb-xs tc-heat', 'start');
    const mark = mk('g', {}, g);
    const mk1 = circ(mark, 'f-gold', 0, 0, 5), mk2 = circ(mark, 'f-ice', 0, 0, 5);
    const mline = lineEl(mark, 's-ink2', 1, { 'stroke-dasharray': '3 4' });
    const mlab = txt(mark, 0, 40, '', 'lb-xs tc-ink', 'start');
    // the zoom window
    const zoom = mk('g', {}, g);
    rectEl(zoom, 'f-panel s-ink3', 470, 36, 196, 196, { rx: 10, 'stroke-width': 1 });
    const zt = txt(zoom, 568, 54, '', 'lb-xs tc-ink');
    const zBare = lineEl(zoom, 's-ink3', 1.6, { 'stroke-dasharray': '6 4' }), zNew = lineEl(zoom, 's-gold', 3);
    const zl1 = txt(zoom, 568, 0, 'no link, 7.0000 GHz', 'lb-xs'), zl2 = txt(zoom, 568, 0, '', 'lb-xs tc-gold');
    const zArr = arrowEl(zoom, 'heat', 1.6, 7), zPush = txt(zoom, 568, 212, '', 'lb-xs tc-heat');
    const R1 = ['Two levels with no link.', 'Switch the link on, g = 100 MHz.', 'Right at the crossing they split by 2g.', 'Far away, at Δ = 1.5 GHz, the push is tiny.', 'The closer they are, the harder they push.'];
    const R2 = ['The resonator stays at 7.0 GHz while the qubit is tuned from 5 to 9 GHz. Without a link the two lines simply cross.', 'The lines bend away from each other and never cross. This is called an avoided crossing.', 'With Δ = 0 the square root in (2) is 2g, so the gap is 2 × 100 = 200 MHz.', 'The resonator level moves up from 7.0000 to 7.0066 GHz, which is 6.64 MHz. The small-push rule gives g² ÷ Δ = 6.67 MHz.', 'At Δ = 0.5 GHz each level moves 19.3 MHz, three times more. The rule gives 0.01 ÷ 0.5 = 20 MHz.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        op(up, k >= 1 ? (k === 1 ? e : 1) : 0); op(dn, k >= 1 ? (k === 1 ? e : 1) : 0);
        op(bare, k === 0 ? 1 : 0.45);
        show(gapBr, k === 2); op(gapBr, S.e(1));
        const fqm = k === 4 ? lerp(5.5, 6.5, S.e(2)) : 5.5;
        show(mark, k >= 3);
        pos(mk1, X(fqm), Y(lev(fqm, 1))); pos(mk2, X(fqm), Y(lev(fqm, -1)));
        line(mline, X(fqm), 30, X(fqm), 240); mlab.setAttribute('x', (X(fqm) + 6).toFixed(1)); setText(mlab, 'Δ = ' + (7 - fqm).toFixed(1) + ' GHz');
        show(zoom, k >= 3);
        if (k >= 3) {
          const D = 7 - fqm, push = (Math.sqrt(D * D + 4 * G * G) - D) / 2 * 1000, yb = 160, yn = yb - push * 4;
          setText(zt, 'zoom near 7 GHz, Δ = ' + D.toFixed(1) + ' GHz');
          line(zBare, 490, yb, 646, yb); line(zNew, 490, yn, 646, yn);
          zl1.setAttribute('y', yb + 14); zl2.setAttribute('y', (yn - 12).toFixed(1)); setText(zl2, 'with link, ' + (7 + push / 1000).toFixed(4) + ' GHz');
          zArr.set(530, yb - 2, 530, yn + 3); setText(zPush, 'pushed up ' + (push >= 10 ? push.toFixed(1) : push.toFixed(2)) + ' MHz');
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-s5: (Δ + s)² as areas */
  addAnim('fig-L11-s5', () => {
    const g = $('L11s5-g'), r1 = $('L11s5-r1'), r2 = $('L11s5-r2');
    const S = stager('L11s5', 5, [4, 4.6, 4.6, 6, 6]);
    const X0 = 70, Y0 = 26, A = 150, B = 48;
    const big = rectEl(g, 'f-ice-soft s-ice', X0, Y0 + B, A, A, { 'stroke-width': 1.4 });
    const st1 = rectEl(g, 'f-gold-soft s-gold', X0, Y0, A, B, { 'stroke-width': 1.4 });
    const st2 = rectEl(g, 'f-gold-soft s-gold', X0 + A, Y0 + B, B, A, { 'stroke-width': 1.4 });
    const cor = rectEl(g, 'f-heat-soft s-heat', X0 + A, Y0, B, B, { 'stroke-width': 1.4 });
    const whole = rectEl(g, 'f-panel s-ink2', X0, Y0, A + B, A + B, { 'stroke-width': 2 });
    const labs = [txt(g, X0 + A / 2, Y0 + B + A / 2, 'Δ × Δ', 'lb-s'), txt(g, X0 + A / 2, Y0 + B / 2, 'Δ × s', 'lb-s'), txt(g, X0 + A + B / 2, Y0 + B + A / 2, 'Δ × s', 'lb-s'), txt(g, X0 + A + B / 2, Y0 + B / 2, 's²', 'lb-s')];
    const wl = txt(g, X0 + (A + B) / 2, Y0 + (A + B) / 2, '(Δ + s)²', 'lb-xl');
    bracket(g, 's-ink3', 'lb-xs').set(X0, X0 + A, Y0 + A + B + 8, 'Δ', true);
    bracket(g, 's-ink3', 'lb-xs').set(X0 + A, X0 + A + B, Y0 + A + B + 8, 's', true);
    txt(g, X0 + (A + B) / 2, 262, 'thin parts drawn far wider than real', 'lb-xs');
    const TX = 318, lines = [0, 1, 2, 3, 4].map(i => txt(g, TX, 46 + i * 36, '', 'lb-m tc-ink', 'start'));
    const T = [
      ['area = (Δ + s) × (Δ + s) = (Δ + s)²'],
      ['area = (Δ + s)²', '= Δ² + Δs + Δs + s²'],
      ['area = (Δ + s)²', '= Δ² + Δs + Δs + s²', '= Δ² + 2Δs + s²'],
      ['Δ² = 1.5 × 1.5 = 2.25', 'each strip Δs = 1.5 × 0.013275 = 0.019912', 'corner s² = 0.013275² = 0.000176', 'total = 2.25 + 0.039824 + 0.000176', '= 2.29 = Δ² + 4g² ✔'],
      ['corner ÷ strips = 0.000176 ÷ 0.039824', '= 0.0044, under half a percent', 'so drop it, 4g² ≈ 2Δs']
    ];
    const R1 = ['A square with sides Δ + s.', 'Cut it at Δ along both sides.', 'The two strips are the same size.', 'Now the real numbers.', 'The corner is tiny, so we drop it.'];
    const R2 = ['Its area is (Δ + s) × (Δ + s), which we write (Δ + s)². The thin parts are drawn far wider than real so you can see them.', 'It falls into a big square Δ × Δ, two thin strips Δ × s and a tiny corner s × s.', 'So (Δ + s)² = Δ² + 2Δs + s², the right side of (5).', 'With Δ = 1.5 and s = 0.013275, the pieces add up to 2.29, which is Δ² + 4g² = 2.25 + 0.04 ✔', 'The corner is 0.44% of the two strips, so dropping it changes s by less than half a percent. That gives (7).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(whole, k === 0 ? 1 : k === 1 ? 1 - e : 0); op(wl, k === 0 ? 1 : k === 1 ? 1 - e : 0);
        [big, st1, st2].forEach(r => op(r, k >= 1 ? (k === 1 ? e : 1) : 0));
        op(cor, k >= 1 ? (k === 1 ? e : k === 4 ? 1 - 0.75 * e : 1) : 0);
        labs.forEach((l, i) => op(l, k >= 1 ? (k === 1 ? e : (k === 4 && i === 3 ? 1 - 0.75 * e : 1)) : 0));
        setAttr(st1, 'stroke-width', k === 2 ? 3 : 1.4); setAttr(st2, 'stroke-width', k === 2 ? 3 : 1.4);
        const L = T[k];
        lines.forEach((t, i) => { setText(t, L[i] || ''); op(t, i < L.length ? (k >= 1 && i === L.length - 1 ? e : 1) : 0); setAttr(t, 'class', 'lb-m ' + (k === 3 && i === 4 ? 'tc-green' : k === 4 && i === 2 ? 'tc-gold' : 'tc-ink')); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-s11: the ladder of the qubit and resonator together */
  addAnim('fig-L11-s11', () => {
    const g = $('L11s11-g'), r1 = $('L11s11-r1'), r2 = $('L11s11-r2');
    const S = stager('L11s11', 6, [4.6, 5, 4.8, 4.8, 5.2, 6.4]);
    const Y = E => 276 - E * 16, CH = 9;   // the push χ drawn as 9 px, far bigger than real
    const XL = 80, XR = 250, W = 90;
    txt(g, XL + W / 2, 16, 'qubit 0', 'lb-s tc-ice'); txt(g, XR + W / 2, 16, 'qubit 1', 'lb-s tc-gold');
    const st = [
      { k: '|0, 0⟩', x: XL, E: 0, push: 0 }, { k: '|0, 1⟩', x: XL, E: 7, push: 1 }, { k: '|0, 2⟩', x: XL, E: 14, push: 2 },
      { k: '|1, 0⟩', x: XR, E: 5.5, push: -1 }, { k: '|1, 1⟩', x: XR, E: 12.5, push: -2 }
    ].map(o => { const ln = lineEl(g, 's-ink2', 3, { 'stroke-linecap': 'round' }); const t = o.x === XL ? txt(g, o.x - 8, 0, o.k, 'lb-m', 'end') : txt(g, o.x + W + 8, 0, o.k, 'lb-m', 'start'); return Object.assign(o, { ln, t }); });
    const link1 = pathEl(g, 's-violet', 1.6, { 'stroke-dasharray': '5 4' }), link2 = pathEl(g, 's-violet', 1.6, { 'stroke-dasharray': '5 4' });
    const ll1 = txt(g, 0, 0, 'link g', 'lb-m tc-violet', 'start'), ll2 = txt(g, 0, 0, 'link √2 g', 'lb-m tc-violet', 'start');
    const pr0 = arrowEl(g, 'ice', 2.4, 10), pr1 = arrowEl(g, 'gold', 2.4, 10);
    const pl0 = L11rich(g, XL + 30, 0, 'f_{r} + χ', 'lb-m tc-ice', 'start'), pl1 = L11rich(g, XR + 30, 0, 'f_{r} − χ', 'lb-m tc-gold', 'start');
    txt(g, 640, 288, 'not to scale', 'lb-xs', 'end');
    const side = [0, 1, 2, 3, 4, 5].map(i => txt(g, 430, 46 + i * 26, '', 'lb-m tc-ink', 'start'));
    const yNow = (o, k) => Y(o.E) - (k >= (Math.abs(o.push) === 1 ? 2 : 3) ? o.push * CH : 0);
    const SIDE = [['no link', '|0, 0⟩ = 0', '|1, 0⟩ = 5.5', '|0, 1⟩ = 7.0', '|1, 1⟩ = 12.5', '|0, 2⟩ = 14.0'], ['partners', '|1, 0⟩ with |0, 1⟩', 'link g', '|1, 1⟩ with |0, 2⟩', 'link √2 g', '|0, 0⟩ alone'], ['first pair, push χ', '|0, 1⟩ = 7.0 + χ', '= 7.00667', '|1, 0⟩ = 5.5 − χ', '= 5.49333'], ['second pair, push 2χ', '|1, 1⟩ = 12.5 − 2χ', '= 12.48667', '|0, 2⟩ = 14.0 + 2χ', '= 14.01333'], ['qubit 0, one photon', '(7.0 + χ) − 0', '= 7.00667 GHz'], ['qubit 1, one photon', '(12.5 − 2χ) − (5.5 − χ)', '= 7.0 − χ', '= 6.99333 GHz']];
    const R1 = ['The qubit and resonator together, with no link.', 'Each state finds its partner.', 'The first pair pushes apart by χ.', 'The second pair pushes apart by 2χ.', 'Qubit 0 · a photon costs 7.0 + χ = 7.0067 GHz.', 'Qubit 1 · a photon costs 7.0 − χ = 6.9933 GHz.'];
    const R2 = ['Left, the qubit is 0 with 0, 1 or 2 photons. Right, the qubit is 1 with 0 or 1 photon. Not to scale.', 'The link trades the qubit’s 1 for one photon, so |1, 0⟩ pairs with |0, 1⟩ and |1, 1⟩ pairs with |0, 2⟩. |0, 0⟩ has no partner. The second link is √2 times stronger.', '|0, 1⟩ is the upper one of its pair, so it goes up by χ. |1, 0⟩ goes down by χ.', 'The link is √2 g, so the push is (√2 g)² ÷ Δ = 2χ. |1, 1⟩ is the lower one, so it goes down.', 'From |0, 0⟩, which never moved, up to |0, 1⟩, which went up χ. So the resonator rings at 7.0067 GHz.', 'From |1, 0⟩ (down χ) up to |1, 1⟩ (down 2χ). The top fell more than the bottom, so the step is χ smaller, 6.9933 GHz.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        st.forEach(o => {
          const moving = (k === 2 && Math.abs(o.push) === 1) || (k === 3 && Math.abs(o.push) === 2);
          const y = moving ? lerp(Y(o.E), Y(o.E) - o.push * CH, e) : yNow(o, k);
          line(o.ln, o.x, y, o.x + W, y); o.t.setAttribute('y', y.toFixed(1));
          setAttr(o.ln, 'class', moving ? 's-heat' : 's-ink2');
        });
        const yo = o => yNow(o, k);
        const [s00, s01, s02, s10, s11] = st;
        const curve = (a, b) => `M${(a.x + W).toFixed(1)} ${yo(a).toFixed(1)} C${(a.x + W + 40).toFixed(1)} ${yo(a).toFixed(1)} ${(b.x - 40).toFixed(1)} ${yo(b).toFixed(1)} ${b.x.toFixed(1)} ${yo(b).toFixed(1)}`;
        link1.setAttribute('d', curve(s01, s10)); link2.setAttribute('d', curve(s02, s11));
        const lk = k >= 1 && k <= 3;
        [link1, link2, ll1, ll2].forEach(el => { show(el, lk); op(el, k === 1 ? e : 1); });
        ll1.setAttribute('x', (s01.x + W + 12).toFixed(1)); ll1.setAttribute('y', (yo(s01) - 13).toFixed(1));
        ll2.setAttribute('x', (s02.x + W + 12).toFixed(1)); ll2.setAttribute('y', (yo(s02) - 13).toFixed(1));
        show(pr0.g, k === 4); show(pl0, k === 4); show(pr1.g, k === 5); show(pl1, k === 5);
        if (k === 4) { pr0.set(XL + 18, yo(s00) - 3, XL + 18, lerp(yo(s00), yo(s01), S.e(1.4)) + 3); pl0.setAttribute('y', ((yo(s00) + yo(s01)) / 2).toFixed(1)); }
        if (k === 5) { pr1.set(XR + 18, yo(s10) - 3, XR + 18, lerp(yo(s10), yo(s11), S.e(1.4)) + 3); pl1.setAttribute('y', ((yo(s10) + yo(s11)) / 2).toFixed(1)); }
        const L = SIDE[k];
        side.forEach((t, i) => { setText(t, L[i] || ''); op(t, i < L.length ? (k >= 1 && i === L.length - 1 ? e : 1) : 0); setAttr(t, 'class', i === 0 ? 'lb-xs tc-ink' : 'lb-m tc-ink'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-s15: shots on the I-Q plane */
  addAnim('fig-L11-s15', () => {
    const g = $('L11s15-g'), r1 = $('L11s15-r1'), r2 = $('L11s15-r2'), btns = [$('L11s15-b0'), $('L11s15-b1'), $('L11s15-b2')];
    const OX = 110, OY = 145, U = 180, X = I => OX + I * U, Y = Q => OY - Q * U;
    lineEl(g, 's-ink3', 1, { x1: 60, y1: OY, x2: 420, y2: OY }); lineEl(g, 's-ink3', 1, { x1: OX, y1: 18, x2: OX, y2: 272 });
    txt(g, 428, OY, 'I', 'lb-m', 'start'); txt(g, OX + 10, 16, 'Q', 'lb-m', 'start');
    lineEl(g, 's-heat', 1.6, { x1: 150, y1: OY, x2: 420, y2: OY, 'stroke-dasharray': '6 5' });
    txt(g, 412, OY + 13, 'decide here', 'lb-xs tc-heat', 'end');
    const C0 = [0.64, -0.48], C1 = [0.64, 0.48];
    const ar0 = arrowEl(g, 'ice', 1.4, 8), ar1 = arrowEl(g, 'gold', 1.4, 8);
    ar0.set(OX, OY, X(C0[0]) - 8, Y(C0[1]) - 6); ar1.set(OX, OY, X(C1[0]) - 8, Y(C1[1]) + 6);
    op(ar0.g, 0.5); op(ar1.g, 0.5);
    txt(g, X(1.25), Y(C1[1]), 'reads 1', 'lb-s tc-gold', 'start'); txt(g, X(1.25), Y(C0[1]), 'reads 0', 'lb-s tc-ice', 'start');
    const dg = mk('g', {}, g);
    // counters
    const PX = 470;
    txt(g, PX, 34, 'shots so far', 'lb-xs', 'start');
    const nT = txt(g, PX, 58, '0', 'lb-xl', 'start');
    const n0 = txt(g, PX, 100, '', 'lb-m tc-ice', 'start'), n1 = txt(g, PX, 124, '', 'lb-m tc-gold', 'start');
    rectEl(g, 'track', PX, 146, 180, 12, { rx: 3 }); rectEl(g, 'track', PX, 170, 180, 12, { rx: 3 });
    const b0 = rectEl(g, 'f-ice', PX, 146, 0, 12, { rx: 3 }), b1 = rectEl(g, 'f-gold', PX, 170, 0, 12, { rx: 3 });
    txt(g, PX, 218, 'dots between the clouds are', 'lb-xs', 'start'); txt(g, PX, 234, 'qubits that dropped to 0', 'lb-xs', 'start');
    txt(g, PX, 250, 'mid-readout (8 times too many)', 'lb-xs', 'start');
    const R = mul(11);
    let p1 = 0.5, dots = [], cnt = [0, 0], acc = 0, warm = false;
    const P1S = [0, 0.5, 1];
    const clearAll = () => { dots.forEach(d => d.el.remove()); dots = []; cnt = [0, 0]; };
    const shot = fresh => {
      const one = R() < p1, sgm = 0.13;
      let I, Q;
      if (one && R() < 0.04) { const f = 0.2 + 0.7 * R(); I = C1[0] + 0.05 * gaussR(R); Q = C1[1] + (C0[1] - C1[1]) * f + 0.05 * gaussR(R); }
      else { const c = one ? C1 : C0; I = c[0] + sgm * gaussR(R); Q = c[1] + sgm * gaussR(R); }
      I = clamp(I, 0.1, 1.6); Q = clamp(Q, -0.68, 0.68);
      const rd = Q > 0 ? 1 : 0; cnt[rd]++;
      const el = circ(dg, rd ? 'f-gold' : 'f-ice', X(I), Y(Q), fresh ? 5.5 : 3, { opacity: 0.85 });
      dots.push({ el, age: fresh ? 0 : 1 });
      if (dots.length > 260) dots.shift().el.remove();
    };
    const setP = k => { pressed(btns, k); p1 = P1S[k]; clearAll(); for (let i = 0; i < 40; i++) shot(false); };
    btns.forEach((b, i) => b.addEventListener('click', () => setP(i)));
    return {
      step(dt) {
        acc += dt; while (acc >= 0.1) { acc -= 0.1; shot(true); }
        for (const d of dots) if (d.age < 0.3) { d.age += dt; d.el.setAttribute('r', (5.5 - 2.5 * Math.min(1, d.age / 0.3)).toFixed(2)); }
      },
      draw() {
        if (!warm) { warm = true; for (let i = 0; i < 60; i++) shot(false); }
        const n = cnt[0] + cnt[1];
        setText(nT, String(n));
        setText(n0, 'read 0 · ' + cnt[0] + (n ? ' (' + Math.round(100 * cnt[0] / n) + '%)' : ''));
        setText(n1, 'read 1 · ' + cnt[1] + (n ? ' (' + Math.round(100 * cnt[1] / n) + '%)' : ''));
        b0.setAttribute('width', (n ? 180 * cnt[0] / n : 0).toFixed(1)); b1.setAttribute('width', (n ? 180 * cnt[1] / n : 0).toFixed(1));
        setText(r1, 'Shots ' + n + '. Read 0 in ' + cnt[0] + ', read 1 in ' + cnt[1] + '.');
        setText(r2, p1 === 0 ? 'The qubit was prepared in 0, so every dot lands in the blue cloud around I = 0.64, Q = −0.48.' : p1 === 1 ? 'The qubit was prepared in 1, so the dots land in the gold cloud around I = 0.64, Q = +0.48. A few slide toward 0, from qubits that dropped during the readout.' : 'An even mix gives 0 or 1 at random, each about half the time. Each single shot still lands in one cloud or the other.');
      }
    };
  });

  /* fig-L11-e1: how hard the qubit pushes */
  addAnim('fig-L11-e1', () => {
    const g = $('L11e1-g'), r1 = $('L11e1-r1'), r2 = $('L11e1-r2');
    const S = stager('L11e1', 6, [4, 4.6, 4.6, 4.6, 5.4, 6], 'L11-ex1-w');
    const AX = 66, Y = f => 236 - (f - 5) * 74;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(5), x2: AX, y2: Y(7.6) });
    [5, 5.5, 6, 6.5, 7, 7.5].forEach(f => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(f), x2: AX, y2: Y(f) }); txt(g, AX - 8, Y(f), f.toFixed(1), 'lb-m', 'end'); });
    txt(g, AX, Y(7.6) - 12, 'GHz', 'lb-xs');
    const LX0 = AX + 34, LX1 = AX + 190;
    const ghostQ = lineEl(g, 's-ink3', 1.4, { x1: LX0, y1: Y(5.5), x2: LX1, y2: Y(5.5), 'stroke-dasharray': '5 4' }), ghostR = lineEl(g, 's-ink3', 1.4, { x1: LX0, y1: Y(7), x2: LX1, y2: Y(7), 'stroke-dasharray': '5 4' });
    const lq = lineEl(g, 's-ice', 4, { 'stroke-linecap': 'round' }), lr = lineEl(g, 's-gold', 4, { 'stroke-linecap': 'round' });
    const tq = txt(g, LX0, 0, '', 'lb-xs tc-ice', 'start'), tr = txt(g, LX0, 0, '', 'lb-xs tc-gold', 'start');
    const sp = pathEl(g, 's-violet', 1.6); sp.setAttribute('d', L11spring(LX0 + 120, Y(5.5) - 4, LX0 + 120, Y(7) + 4, 10, 6));
    const spl = txt(g, LX0 + 134, (Y(5.5) + Y(7)) / 2 + 14, '', 'lb-xs tc-violet', 'start');
    mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.4, d: `M${LX0 + 22} ${Y(7) + 6} H${LX0 + 16} V${Y(5.5) - 6} H${LX0 + 22}` }, g);
    const dLab = txt(g, LX0 + 28, (Y(5.5) + Y(7)) / 2, '', 'lb-m', 'start');
    const big = 14;  // the push drawn 14 px, about 30 times bigger than real
    const pushNote = txt(g, (LX0 + LX1) / 2, 262, 'push drawn about 30 times bigger', 'lb-xs');
    const TX = 330, lines = [0, 1, 2, 3, 4].map(i => txt(g, TX, 46 + i * 40, '', 'lb-m tc-ink', 'start'));
    const W = ['g = 0.1 GHz, Δ = 1.5 GHz', 'g² = 0.1 × 0.1 = 0.01', 'χ = 0.01 ÷ 1.5 = 0.00667 GHz', 'χ = 6.67 MHz', 'g ÷ Δ = 0.067, exact 6.64 MHz ✔'];
    const R1 = ['A qubit at 5.5 GHz and a resonator at 7.0 GHz, linked with g = 100 MHz.', 'Same units · g = 0.1 GHz and Δ = 1.5 GHz.', 'Square the link · g² = 0.1 × 0.1 = 0.01.', 'Divide by the gap · χ = 0.01 ÷ 1.5 = 0.00667 GHz.', 'In MHz · χ = 6.67 MHz.', 'The rule may be used · g ÷ Δ = 0.067.'];
    const R2 = ['Find χ. Follow the working below, one line at a time.', '100 MHz is 0.1 GHz, and the gap is 7.0 − 5.5 = 1.5 GHz.', 'Squaring a small number makes it much smaller. 0.1 becomes 0.01.', 'This is rule (9), χ = g² ÷ Δ.', 'Multiply GHz by 1,000 to get MHz. The resonator goes up to 7.0067 GHz and the qubit level comes down to 5.4933 GHz.', 'The link is 15 times smaller than the gap. The exact rule (2) gives 6.64 MHz, within 0.5% ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        const pu = k >= 4 ? (k === 4 ? e : 1) * big : 0;
        line(lq, LX0, Y(5.5) + pu, LX1, Y(5.5) + pu); line(lr, LX0, Y(7) - pu, LX1, Y(7) - pu);
        tq.setAttribute('y', (Y(5.5) + pu + 14).toFixed(1)); tr.setAttribute('y', (Y(7) - pu - 13).toFixed(1));
        setText(tq, k >= 4 ? 'qubit 5.4933 GHz' : 'qubit 5.5 GHz'); setText(tr, k >= 4 ? 'resonator 7.0067 GHz' : 'resonator 7.0 GHz');
        show(ghostQ, k >= 4); show(ghostR, k >= 4); show(pushNote, k >= 4);
        setText(dLab, k >= 1 ? 'Δ = 1.5' : 'Δ');
        setText(spl, k >= 1 ? 'g = 0.1 GHz' : 'g = 100 MHz');
        lines.forEach((t, i) => { setText(t, W[i]); op(t, k > i ? (k === i + 1 ? e : 1) : 0); setAttr(t, 'class', i === 3 ? 'lb-xl tc-gold' : i === 4 ? 'lb-m tc-green' : 'lb-m tc-ink'); });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-e2: where the two dips sit, and the probe in the middle */
  addAnim('fig-L11-e2', () => {
    const g = $('L11e2-g'), r1 = $('L11e2-r1'), r2 = $('L11e2-r2');
    const S = stager('L11e2', 6, [4, 4.6, 4.6, 4.8, 5.2, 6], 'L11-ex2-w');
    const W = 6, X = d => 70 + (d + 20) / 40 * 540, Y = a => 196 - a * 150, chi = 0.01 / 1.5 * 1000;
    axes(g, { x0: 70, x1: 610, y0: 196, y1: 40, X, Y, xt: [[-20, '6.980'], [-10, '6.990'], [0, '7.000'], [10, '7.010'], [20, '7.020']], yt: [[0, '0'], [1, '1']], xl: 'GHz', xlx: 654, xly: 209 });
    const cBare = pathEl(g, 's-ink3', 2, { 'stroke-dasharray': '6 4' }), c0 = pathEl(g, 's-ice', 2.6), c1 = pathEl(g, 's-gold', 2.6);
    cBare.setAttribute('d', L11dip(X, Y, -20, 20, 0, W));
    const lb = txt(g, X(0), 30, 'alone, 7.000 GHz', 'lb-xs');
    const t0 = txt(g, X(chi), 30, 'qubit 0 · 7.0067', 'lb-m tc-ice'), t1 = txt(g, X(-chi), 30, 'qubit 1 · 6.9933', 'lb-m tc-gold');
    const gap = bracket(g, 's-heat', 'lb-xs tc-heat');
    const probe = lineEl(g, 's-ink', 1.6, { x1: X(0), y1: 44, x2: X(0), y2: 196, 'stroke-dasharray': '5 4' });
    const pl = txt(g, X(0), 262, 'probe 7.0000 GHz', 'lb-s');
    const h0 = bracket(g, 's-ice', 'lb-xs tc-ice'), h1 = bracket(g, 's-gold', 'lb-xs tc-gold');
    const ratio = txt(g, 340, 262, '6.67 MHz ÷ 7,000 MHz = 0.00095', 'lb-s tc-ink');
    const R1 = ['The resonator alone would ring at 7.0 GHz, and χ = 6.67 MHz.', 'Qubit 0 · the dip moves up to 7.0 + 0.00667 = 7.0067 GHz.', 'Qubit 1 · the dip moves down to 7.0 − 0.00667 = 6.9933 GHz.', 'The gap is 13.3 MHz, which is 2χ ✔', 'The probe goes in the middle, at 7.0000 GHz.', 'The shift is 1 part in 1,050 of the frequency.'];
    const R2 = ['Find its frequency for each qubit state, and the best place for the probe.', 'Rule (12). The qubit in 0 pushes the dip up by χ (blue).', 'Rule (13). The qubit in 1 pushes the dip down by χ (gold).', '7.0067 − 6.9933 = 0.0133 GHz = 13.3 MHz, rule (14).', '(7.0067 + 6.9933) ÷ 2 = 7.0000 GHz, 6.67 MHz from each dip, so both replies come back the same size.', '6.67 MHz ÷ 7,000 MHz = 0.00095. The readout has to tell apart frequencies that differ by about a thousandth.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        const d0 = k >= 1 ? chi * (k === 1 ? e : 1) : 0, d1 = k >= 2 ? -chi * (k === 2 ? e : 1) : 0;
        c0.setAttribute('d', L11dip(X, Y, -20, 20, d0, W)); c1.setAttribute('d', L11dip(X, Y, -20, 20, d1, W));
        show(c0, k >= 1); show(c1, k >= 2);
        op(cBare, k === 0 ? 1 : 0.35); show(lb, k === 0);
        show(t0, k >= 1); show(t1, k >= 2);
        t0.setAttribute('x', X(d0).toFixed(1)); t1.setAttribute('x', X(d1).toFixed(1));
        show(gap.g, k === 3); if (k === 3) { gap.set(X(-chi), X(chi), 230, '13.3 MHz = 2χ', true); op(gap.g, e); }
        show(probe, k >= 4); op(probe, k === 4 ? e : 1);
        show(pl, k === 4);
        show(h0.g, k === 4); show(h1.g, k === 4);
        if (k === 4) { h0.set(X(0), X(chi), 230, '6.67 MHz', true); h1.set(X(-chi), X(0), 230, '6.67 MHz', true); op(h0.g, e); op(h1.g, e); }
        show(ratio, k === 5); op(ratio, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L11-e3: 1,000 shots of a qubit in 1 during a 500 ns readout */
  addAnim('fig-L11-e3', () => {
    const g = $('L11e3-g'), r1 = $('L11e3-r1'), r2 = $('L11e3-r2');
    const S = stager('L11e3', 6, [4, 4.4, 4.4, 4.8, 4.8, 6], 'L11-ex3-w');
    const dots = [];
    for (let r = 0; r < 25; r++) for (let c = 0; c < 40; c++) dots.push(circ(g, 'f-gold', 34 + c * 7.4, 46 + r * 7.6, 2.5));
    txt(g, 178, 28, '1,000 shots, each prepared in 1', 'lb-xs');
    const dropIdx = [137, 402, 618, 751, 903];
    const rings = dropIdx.map(i => circ(g, 's-ice', Number(dots[i].getAttribute('cx')), Number(dots[i].getAttribute('cy')), 7, { fill: 'none', 'stroke-width': 1.6 }));
    const dropL = txt(g, 178, 252, '5 shots dropped to 0', 'lb-s tc-ice');
    const BX = 360, BW = 290;
    txt(g, BX, 34, 'lifetime T₁ = 100 µs', 'lb-xs', 'start');
    rectEl(g, 'f-gold-soft s-gold', BX, 46, BW, 14, { rx: 3, 'stroke-width': 1 });
    const sliver = rectEl(g, 'f-heat', BX, 42, 1.6, 22);
    const slL = txt(g, BX, 80, 'readout 0.5 µs, this thin sliver', 'lb-xs tc-heat', 'start');
    const lines = [0, 1, 2, 3].map(i => L11rich(g, BX, 118 + i * 36, '', 'lb-m tc-ink', 'start'));
    const W = ['t ÷ T₁ = 0.5 ÷ 100 = 0.005', 'still 1 · e^{−0.005} = 0.99501', 'dropped · 1 − 0.99501 = 0.00499', '1,000 × 0.005 = 5 shots'];
    const R1 = ['1,000 shots of a qubit prepared in 1, read for 500 ns each.', 'Same units · 500 ns = 0.5 µs, and T₁ = 100 µs.', 't ÷ T₁ = 0.5 ÷ 100 = 0.005.', 'The chance it is still 1 is e raised to −0.005, which is 0.99501.', 'So 1 − 0.99501 = 0.00499, about 0.5%, drop.', 'About 5 of the 1,000 shots drop to 0.'];
    const R2 = ['Its lifetime is T₁ = 100 µs. Follow the working below.', 'The readout is the thin orange sliver at the start of the gold bar. It is 1/200 of the lifetime.', 'The readout lasts half a percent of the lifetime.', 'This is the rule from Lesson 13, the chance still 1 is e raised to −t ÷ T₁.', 'The short rule (16) gives t ÷ T₁ = 0.005, within 0.3% ✔', 'They are ringed in blue. Some drop near the end and still read 1, so 0.5% is the most this costs.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        op(sliver, k >= 1 ? 1 : 0.25); op(slL, k >= 1 ? (k === 1 ? e : 1) : 0);
        lines.forEach((t, i) => { L11setRich(t, W[i]); op(t, k > i + 1 ? (k === i + 2 ? e : 1) : 0); });
        dropIdx.forEach((di, j) => { const on = k === 5 && S.t > 0.4 + j * 0.45; setAttr(dots[di], 'class', on ? 'f-ice' : 'f-gold'); setAttr(dots[di], 'r', on ? 3.2 : 2.5); show(rings[j], on); });
        show(dropL, k === 5); op(dropL, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L11-m": {"steps": [[0, 0], [0, 60], [60, 120], [120, 180]], "acts": [{"turn": "L11m-gs", "at": 0, "to": 1, "goal": 100.0}, {"turn": "L11m-ds", "at": 0, "to": 1, "goal": 1.5}, {"turn": "L11m-gs", "at": 1, "to": 40, "goal": 130.0}, {"turn": "L11m-ds", "at": 1, "to": 40, "goal": 1.0}, {"turn": "L11m-gs", "at": 61, "to": 108, "goal": 40.0}, {"turn": "L11m-ds", "at": 61, "to": 108, "goal": 2.5}, {"turn": "L11m-gs", "at": 121, "to": 160, "goal": 100.0}, {"turn": "L11m-ds", "at": 121, "to": 160, "goal": 1.5}]},
    "fig-L11-s2": {"steps": [[0, 0], [0, 160, 2], [160, 460, 2]], "acts": [{"press": "L11s2-b0", "at": 0}, {"press": "L11s2-b1", "at": 161}]},
    "fig-L11-s3": {"steps": [[87, 87], [88, 113], [184, 205], [276, 297], [389, 429]]},
    "fig-L11-s5": {"steps": [[79, 79], [80, 101], [172, 193], [264, 285], [385, 406]]},
    "fig-L11-s11": {"steps": [[91, 91], [92, 117], [192, 217], [288, 313], [385, 414], [489, 518]]},
    "fig-L11-s15": {"steps": [[0, 0], [2, 80], [80, 180], [180, 280]], "acts": [{"press": "L11s15-b0", "at": 0}, {"press": "L11s15-b2", "at": 81}, {"press": "L11s15-b1", "at": 181}]},
    "fig-L11-e1": {"steps": [[79, 79], [80, 105], [172, 197], [265, 289], [357, 382], [465, 490]]},
    "fig-L11-e2": {"steps": [[79, 79], [80, 109], [172, 201], [264, 293], [361, 389], [465, 494]]},
    "fig-L11-e3": {"steps": [[79, 79], [80, 105], [168, 193], [256, 281], [353, 378], [449, 494]]}
  });
})();
