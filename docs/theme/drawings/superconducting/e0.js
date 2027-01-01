// The drawing of one full run at the end of the course. Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, TAU, areaPath, arrowEl, axes, bracket, circ, clamp, fmt, gaussR, lerp, line, lineEl, minus, mk, mul, op, pathEl, pathOf, pos, rectEl, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager;

  /* fig-E0-m: one program from cooldown to the averaged answer */
  addAnim('fig-E0-m', () => {
    const g = $('E0m-g'), r1 = $('E0m-r1'), r2 = $('E0m-r2');
    const S = stager('E0m', 11, [6, 9, 9, 9, 8, 7, 9, 8, 8, 9, 9], 'E0-w');
    const OUT = ['00', '01', '10', '11'];
    let t = 0;

    /* left column: your program, the compiler, the results */
    rectEl(g, 'f-panel s-line', 12, 12, 170, 84, { rx: 8, 'stroke-width': 1.2 });
    txt(g, 97, 26, 'your program', 'lb-s');
    [52, 78].forEach(y => lineEl(g, 's-ink3', 1.2, { x1: 46, y1: y, x2: 172, y2: y }));
    txt(g, 32, 52, 'A', 'lb-m'); txt(g, 32, 78, 'B', 'lb-m');
    rectEl(g, 'f-surface s-ink2', 60, 42, 20, 20, { rx: 3, 'stroke-width': 1.2 }); txt(g, 70, 52, 'H', 'lb-s');
    lineEl(g, 's-ink2', 1.4, { x1: 112, y1: 52, x2: 112, y2: 70 });
    circ(g, 'f-ink', 112, 52, 4);
    circ(g, 'f-surface s-ink2', 112, 78, 8, { 'stroke-width': 1.4 });
    lineEl(g, 's-ink2', 1.4, { x1: 104, y1: 78, x2: 120, y2: 78 }); lineEl(g, 's-ink2', 1.4, { x1: 112, y1: 70, x2: 112, y2: 86 });
    [52, 78].forEach(y => {
      rectEl(g, 'f-surface s-ink2', 142, y - 9, 20, 18, { rx: 3, 'stroke-width': 1.2 });
      pathEl(g, 's-ink2', 1.2).setAttribute('d', `M146 ${y + 5} A6 6 0 0 1 158 ${y + 5}`);
      lineEl(g, 's-ink2', 1.2, { x1: 152, y1: y + 5, x2: 156, y2: y - 4 });
    });
    const hiP = rectEl(g, 's-gold', 57, 39, 26, 26, { rx: 5, fill: 'none', 'stroke-width': 2 });
    rectEl(g, 'f-panel s-line', 12, 108, 170, 42, { rx: 8, 'stroke-width': 1.2 });
    txt(g, 97, 121, 'compiler', 'lb-s');
    const cSub = txt(g, 97, 139, '', 'lb-xs');
    rectEl(g, 'f-panel s-line', 12, 162, 170, 126, { rx: 8, 'stroke-width': 1.2 });
    txt(g, 97, 176, 'results', 'lb-s');
    const shotT = txt(g, 97, 193, '', 'lb-m');
    const HX = [34, 75, 116, 157], HB = 262;
    lineEl(g, 's-ink3', 1, { x1: 20, y1: HB, x2: 174, y2: HB });
    const mini = HX.map((x, i) => ({ r: rectEl(g, 'f-violet-soft s-violet', x - 12, HB, 24, 0, { 'stroke-width': 1 }), n: txt(g, x, HB - 8, '', 'lb-xs'), l: txt(g, x, 276, OUT[i], 'lb-m') }));

    /* the electronics and the arrows to and from them */
    rectEl(g, 'f-panel s-ink3', 214, 10, 158, 32, { rx: 6, 'stroke-width': 1 });
    txt(g, 293, 26, 'electronics · 300 K', 'lb');
    pathEl(g, 's-ink3', 1.4).setAttribute('d', 'M182 129 H196 V20 H204');
    arrowEl(g, 'ink3', 1.4, 7).set(203, 20, 213, 20);
    pathEl(g, 's-ink3', 1.4).setAttribute('d', 'M214 34 H205 V232 H192');
    arrowEl(g, 'ink3', 1.4, 7).set(193, 232, 183, 232);

    /* the fridge: five plates, the chip, the line down and the line up */
    const PLT = [[70, 218, 368, '50 K'], [108, 222, 364, '4 K'], [146, 226, 360, '0.8 K'], [184, 230, 356, '0.1 K'], [220, 234, 352, '0.01 K']];
    for (let i = 0; i < 4; i++) { const ya = PLT[i][0], yb = PLT[i + 1][0], xa = PLT[i + 1][1], xb = PLT[i + 1][2]; [xa + 5, xb - 5].forEach(x => lineEl(g, 's-ink3', 1, { x1: x, y1: ya + 6, x2: x, y2: yb, opacity: 0.55 })); }
    const plates = PLT.map(([y, x0, x1, lab]) => ({ warm: rectEl(g, 'f-heat', x0, y, x1 - x0, 6, { rx: 2 }), cold: rectEl(g, 'f-ice', x0, y, x1 - x0, 6, { rx: 2 }), lab: txt(g, 374, y + 3, lab, 'lb-m', 'start') }));
    rectEl(g, 'f-surface s-ink2', 270, 244, 48, 26, { rx: 3, 'stroke-width': 1.2 });
    rectEl(g, 'f-t01', 282, 249, 24, 16, { rx: 2 });
    const chipHi = rectEl(g, 's-gold', 265, 239, 58, 36, { rx: 6, fill: 'none', 'stroke-width': 2 });
    txt(g, 374, 257, 'chip', 'lb-m', 'start');
    pathEl(g, 's-ice', 2).setAttribute('d', 'M258 42 V257 H270');
    pathEl(g, 's-gold', 2).setAttribute('d', 'M318 257 H330 V42');
    const ATT = [1, 3, 4].map(i => PLT[i][0] - 13);
    ATT.forEach(y => rectEl(g, 'f-surface s-ice', 252, y, 12, 9, { rx: 2, 'stroke-width': 1.4 }));
    const attL = ATT.map(y => txt(g, 247, y + 4.5, '1%', 'lb-xs tc-ice', 'end'));
    [91, 203].forEach(cy => mk('path', { class: 'f-gold', d: `M330 ${cy - 7} L337 ${cy + 7} L323 ${cy + 7} Z` }, g));
    circ(g, 'f-surface s-gold', 330, 236, 5.5, { 'stroke-width': 1.4 });
    mk('path', { class: 'f-gold', d: 'M330 232.5 L333.2 238.5 L326.8 238.5 Z' }, g);
    const ampL = [txt(g, 322, 91, 'HEMT', 'lb-xs tc-gold', 'end'), txt(g, 322, 203, 'TWPA', 'lb-xs tc-gold', 'end'), txt(g, 322, 236, 'isolator', 'lb-xs tc-gold', 'end')];
    // things that travel: a pulse with heat noise around it on the way down, and the reply on the way up
    const NR = mul(11), noise = [];
    for (let i = 0; i < 10; i++) { const a = NR() * TAU, rr = 8 + NR() * 6; noise.push({ dx: rr * Math.cos(a), dy: rr * Math.sin(a), c: circ(g, 'f-heat', 0, 0, 2.2) }); }
    const pulse = circ(g, 'f-ice', 258, 42, 5), reply = circ(g, 'f-gold', 330, 257, 4);
    const downAt = s => { const d = clamp(s, 0, 1) * 227; return d <= 215 ? [258, 42 + d] : [258 + d - 215, 257]; };
    const upAt = s => { const d = clamp(s, 0, 1) * 227; return d <= 12 ? [318 + d, 257] : [330, 257 - (d - 12)]; };

    /* the close-up panel on the right, one group per stage */
    rectEl(g, 'f-panel s-line', 426, 8, 242, 284, { rx: 10, 'stroke-width': 1.2 });
    const title = txt(g, 547, 26, '', 'lb-s');
    const TITLE = ['the goal', 'cool down', 'calibrate qubit A', 'compile', 'heat noise at 5 GHz', 'π/2 pulse on A', 'CZ, then H on B', 'read out', 'the reply from qubit A', '4,000 shots', 'the counts'];
    const P = []; for (let k = 0; k < 11; k++) P.push(mk('g', {}, g));

    // stage 0: the goal
    {
      const G = P[0], X = [470, 520, 570, 620], B0 = 236;
      txt(G, 547, 52, 'H on A, then CNOT from A to B', 'lb-xs');
      txt(G, 547, 70, 'ideal shares of the answers', 'lb-xs');
      lineEl(G, 's-ink3', 1, { x1: 446, y1: B0, x2: 648, y2: B0 });
      [0.5, 0, 0, 0.5].forEach((v, i) => {
        const h = v * 240;
        if (h > 0) rectEl(G, 'f-violet-soft s-violet', X[i] - 15, B0 - h, 30, h, { 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
        txt(G, X[i], B0 - h - 11, v ? '50%' : '0%', 'lb-m'); txt(G, X[i], B0 + 14, OUT[i], 'lb-m');
      });
    }

    // stage 1: the cooldown, the coldest plate's temperature against time (a sketch of the shape)
    const CD = (() => {
      const G = P[1], X0 = 484, X1 = 640, YB = 250, YT = 64, L300 = Math.log10(300);
      const Y = lt => YB - (lt + 2) / (L300 + 2) * (YB - YT), X = hr => X0 + hr / 24 * (X1 - X0);
      axes(G, { x0: X0, x1: X1, y0: YB, y1: YT - 4, X, Y, xt: [[0, '0 h'], [12, '12 h'], [24, '24 h']], yt: [[L300, '300 K'], [Math.log10(4), '4 K'], [-1, '0.1 K'], [-2, '0.01 K']] });
      const PTS = [[0, L300], [3, 2.35], [6, 2.05], [9, 1.65], [12, 1.2], [14, 0.85], [16, 0.62], [17, 0.55], [18, 0.2], [19, -0.3], [20, -1.0], [21, -1.6], [21.8, -1.95], [22.5, -2.0], [24, -2.0]];
      const lt = hr => { for (let i = 1; i < PTS.length; i++) if (hr <= PTS[i][0]) { const a = PTS[i - 1], b = PTS[i]; return lerp(a[1], b[1], (hr - a[0]) / (b[0] - a[0])); } return -2; };
      const cv = pathEl(G, 's-ice', 2.4), dot = circ(G, 'f-gold', X0, Y(L300), 4.5);
      txt(G, 524, 130, 'pulse tube', 'lb-xs tc-heat');
      txt(G, 600, 232, 'helium mixture', 'lb-xs tc-ice', 'end');
      txt(G, 440, 46, 'coldest plate, a sketch', 'lb-xs', 'start');
      const clock = txt(G, 640, 46, '', 'lb-m', 'end');
      return { draw(hr) { const pts = []; for (let h = 0; h <= hr + 1e-9; h += 0.2) pts.push([X(h), Y(lt(h))]); pts.push([X(hr), Y(lt(hr))]); cv.setAttribute('d', pathOf(pts)); pos(dot, X(hr), Y(lt(hr))); setText(clock, 'hour ' + Math.floor(hr + 1e-6)); } };
    })();

    // stage 2: calibration, a frequency scan on top and a Rabi sweep below
    const CA = (() => {
      const G = P[2], R = mul(5);
      const fX = f => 470 + (f - 4.90) / 0.20 * 180, fY = p => 120 - p * 56;
      axes(G, { x0: 470, x1: 650, y0: 120, y1: 60, X: fX, Y: fY, xt: [[4.90, '4.90'], [5.00, '5.00'], [5.10, '5.10']], yt: [[0, '0'], [1, '1']], xl: 'pulse frequency in GHz', xly: 147, yl: 'P₁', yly: 48 });
      const fd = []; for (let i = 0; i <= 20; i++) { const f = 4.90 + 0.01 * i, p = clamp(0.96 / (1 + Math.pow((f - 5.0) / 0.012, 2)) + 0.02 + (R() - 0.5) * 0.05, 0, 1); fd.push(circ(G, 'f-violet', fX(f), fY(p), 3)); }
      const fMk = lineEl(G, 's-gold', 1.6, { x1: fX(5), y1: 120, x2: fX(5), y2: 62, 'stroke-dasharray': '4 3' });
      const fLb = txt(G, fX(5) + 6, 48, 'found 5.00 GHz', 'lb-xs tc-gold', 'start');
      const rX = ns => 470 + ns / 120 * 180, rY = p => 248 - p * 60;
      axes(G, { x0: 470, x1: 650, y0: 248, y1: 184, X: rX, Y: rY, xt: [[0, '0'], [40, '40'], [80, '80'], [120, '120']], yt: [[0, '0'], [1, '1']], xl: 'pulse length in ns', xly: 276 });
      const fit = pathEl(G, 's-violet', 1.4, { 'stroke-dasharray': '5 4' });
      const fp = []; for (let ns = 0; ns <= 120.01; ns += 1) fp.push([rX(ns), rY(Math.pow(Math.sin(Math.PI * ns / 80), 2))]);
      fit.setAttribute('d', pathOf(fp));
      const rd = []; for (let ns = 0; ns <= 120.01; ns += 5) { const p = clamp(0.95 * Math.pow(Math.sin(Math.PI * ns / 80), 2) + 0.025 + (R() - 0.5) * 0.04, 0, 1); rd.push(circ(G, 'f-violet', rX(ns), rY(p), 3)); }
      const rMk = lineEl(G, 's-gold', 1.6, { x1: rX(40), y1: 248, x2: rX(40), y2: 186, 'stroke-dasharray': '4 3' });
      const rLb = txt(G, rX(40), 170, 'π pulse 40 ns', 'lb-xs tc-gold');
      return { draw(tt) {
        const nf = Math.floor(21 * clamp(tt / 3.2, 0, 1) + 1e-9), nr = Math.floor(25 * clamp((tt - 3.6) / 3.6, 0, 1) + 1e-9);
        fd.forEach((d, i) => op(d, i < nf ? 1 : 0)); rd.forEach((d, i) => op(d, i < nr ? 1 : 0));
        op(fMk, tt > 3.3 ? 1 : 0); op(fLb, tt > 3.3 ? 1 : 0); op(fit, tt > 7.3 ? 1 : 0); op(rMk, tt > 7.3 ? 1 : 0); op(rLb, tt > 7.3 ? 1 : 0);
      } };
    })();

    // stage 3: the compiler's rewrite and the pulse schedule
    const CO = (() => {
      const G = P[3];
      txt(G, 547, 50, 'H becomes rz · sx · rz', 'lb-m');
      txt(G, 547, 68, 'CNOT becomes H · CZ · H', 'lb-m');
      txt(G, 547, 86, 'rz takes no time', 'lb-xs');
      const tX = ns => ns <= 75.36 ? 490 + ns * 1.375 : 612 + (ns - 75.36) / 500 * 40;
      const RY = [116, 148, 180, 212], RL = ['A', 'B', 'coupler', 'readout'];
      RY.forEach((y, i) => { txt(G, 440, y, RL[i], 'lb-xs', 'start'); lineEl(G, 's-line', 1, { x1: 488, y1: y + 8, x2: 654, y2: y + 8 }); });
      const bump = (cls, x0, x1, yb, hgt, flat) => {
        const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = lerp(x0, x1, u); const e = flat ? sm(Math.min(u, 1 - u) * 6) : Math.exp(-Math.pow((u - 0.5) / 0.2, 2)); pts.push([x, yb - hgt * e]); }
        mk('path', { class: cls, 'stroke-width': 1.4, d: areaPath(pts, yb) }, G);
      };
      bump('f-ice-soft s-ice', tX(0), tX(20), 124, 14, false);
      bump('f-ice-soft s-ice', tX(0), tX(20), 156, 14, false);
      bump('f-ice-soft s-ice', tX(55.36), tX(75.36), 156, 14, false);
      bump('f-gold-soft s-gold', tX(20), tX(55.36), 188, 12, true);
      bump('f-ice-soft s-ice', 612, 652, 220, 10, true);
      txt(G, tX(10), 102, 'sx', 'lb-xs'); txt(G, tX(10), 134, 'sx', 'lb-xs'); txt(G, tX(65.36), 134, 'sx', 'lb-xs');
      txt(G, tX(37.7), 166, 'CZ 35.4 ns', 'lb-xs tc-gold'); txt(G, 632, 198, '500 ns', 'lb-xs');
      lineEl(G, 's-ink3', 1, { x1: 488, y1: 236, x2: 600, y2: 236 }); lineEl(G, 's-ink3', 1, { x1: 612, y1: 236, x2: 654, y2: 236 });
      [602, 608].forEach(x => lineEl(G, 's-ink3', 1.2, { x1: x - 2, y1: 241, x2: x + 2, y2: 231 }));
      [[0, '0'], [20, '20'], [55.36, '55'], [75.36, '75']].forEach(([ns, l]) => { lineEl(G, 's-ink3', 1, { x1: tX(ns), y1: 236, x2: tX(ns), y2: 240 }); txt(G, tX(ns), 249, l, 'lb-m'); });
      txt(G, 652, 249, '575', 'lb-m', 'end');
      txt(G, 560, 266, 'time in ns', 'lb-xs');
      const cur = lineEl(G, 's-violet', 1.6, { x1: 490, y1: 96, x2: 490, y2: 236 });
      return { draw(tt) { const ns = 575.36 * clamp((tt - 1) / 7, 0, 1), x = tX(ns); line(cur, x, 96, x, 236); op(cur, tt > 1 && tt < 8.2 ? 1 : 0); } };
    })();

    // stage 4: heat photons left after each attenuator, on a log scale
    const DW = (() => {
      const G = P[4], X = [474, 526, 578, 630], B0 = 240, V = [1249.7, 28.51, 0.3839, 0.003839], VL = ['1,250', '28.5', '0.384', '0.0038'], TL = ['300 K', '4 K', '0.1 K', '0.01 K'];
      txt(G, 547, 50, 'pulse power × 10⁻⁶, −60 dB', 'lb-xs');
      const eq = txt(G, 547, 68, 'like a wire at 0.043 K', 'lb-xs tc-ice');
      lineEl(G, 's-ink3', 1, { x1: 448, y1: B0, x2: 652, y2: B0 });
      const bars = V.map((v, i) => { const h = (Math.log10(v) + 3) * 23; return [rectEl(G, 'f-heat-soft s-heat', X[i] - 17, B0 - h, 34, h, { 'stroke-width': 1.2 }), txt(G, X[i], B0 - h - 10, VL[i], 'lb-m'), txt(G, X[i], B0 + 13, TL[i], 'lb-xs')]; });
      txt(G, 547, 272, 'photons after each stage', 'lb-xs');
      return { draw(n) { bars.forEach((b, i) => b.forEach(e => op(e, i < n ? 1 : 0))); op(eq, n >= 4 ? 1 : 0); } };
    })();

    // stage 5: the π/2 pulse turns qubit A's arrow a quarter turn
    const TA = (() => {
      const G = P[5], CX = 516, CY = 144, R = 56;
      circ(G, 's-ink3', CX, CY, R, { fill: 'none', 'stroke-width': 1.2 });
      mk('ellipse', { class: 's-line', fill: 'none', cx: CX, cy: CY, rx: R, ry: 15, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, G);
      txt(G, CX, CY - R - 11, '0', 'lb-m'); txt(G, CX, CY + R + 11, '1', 'lb-m');
      const arr = arrowEl(G, 'violet', 3, 10);
      rectEl(G, 'track', 612, 90, 18, 112, { rx: 4 });
      const fill = rectEl(G, 'f-violet', 612, 202, 18, 0, { rx: 4 });
      txt(G, 621, 78, 'P₁', 'lb-m'); const pv = txt(G, 621, 216, '0.00', 'lb-m');
      const pp = pathEl(G, 's-ice', 1.6);
      txt(G, 516, 272, '20 ns at 5.00 GHz', 'lb-xs');
      return { draw(tt) {
        const fr = clamp((tt - 1) / 4, 0, 1), th = Math.PI / 2 * fr, p1 = Math.pow(Math.sin(th / 2), 2);
        arr.set(CX, CY, CX + R * Math.sin(th), CY - R * Math.cos(th));
        const h = 112 * p1; fill.setAttribute('y', (202 - h).toFixed(1)); fill.setAttribute('height', h.toFixed(1)); setText(pv, p1.toFixed(2));
        const pts = []; for (let x = 466; x <= 466 + 100 * fr + 1e-9; x += 1) pts.push([x, 244 - 12 * Math.exp(-Math.pow((x - 516) / 24, 2)) * Math.sin(TAU * (x - 466) / 7)]);
        pp.setAttribute('d', pts.length > 1 ? pathOf(pts) : 'M0 0');
      } };
    })();

    // stage 6: CZ, the |11⟩ part visits |20⟩ and comes back with a minus sign, then H on B
    const CZ = (() => {
      const G = P[6], X = [464, 512, 560, 608, 650], Z = 166, SC = 90, LB = ['00', '01', '10', '11', '20'];
      const lab = txt(G, 547, 50, '', 'lb-xs');
      lineEl(G, 's-ink3', 1, { x1: 444, y1: Z, x2: 664, y2: Z });
      const bars = X.map((x, i) => ({ r: rectEl(G, i < 4 ? 'f-violet-soft s-violet' : 'f-heat-soft s-heat', x - (i < 4 ? 15 : 11), Z, i < 4 ? 30 : 22, 0, { 'stroke-width': 1.2 }), v: txt(G, x, Z, '', 'lb-m'), l: txt(G, x, 262, LB[i], i < 4 ? 'lb-m' : 'lb-m tc-heat') }));
      txt(G, 547, 278, 'amplitude on each state', 'lb-xs');
      const fmtA = (a, fin) => Math.abs(a) < 0.004 ? '0' : (a < 0 ? '−' : '') + (fin ? Math.abs(a).toFixed(3) : Math.abs(a).toFixed(2));
      return { draw(tt) {
        let a = [0.5, 0.5, 0.5, 0.5], a20 = 0, fin = false;
        if (tt < 1.5) setText(lab, 'after H on A and on B');
        else if (tt < 5) { const s = sm((tt - 1.5) / 3.5); a[3] = 0.5 * Math.cos(Math.PI * s); a20 = 0.5 * Math.abs(Math.sin(Math.PI * s)); setText(lab, 'CZ, 11 visits 20 and comes back'); }
        else { const u = sm((tt - 5) / 2); const A0 = [0.5, 0.5, 0.5, -0.5], A1 = [Math.SQRT1_2, 0, 0, Math.SQRT1_2]; a = A0.map((v, i) => lerp(v, A1[i], u)); fin = u > 0.999; setText(lab, 'H on B, a Bell pair'); }
        a.concat([a20]).forEach((v, i) => {
          const b = bars[i], h = Math.abs(v) * SC;
          b.r.setAttribute('y', (v >= 0 ? Z - h : Z).toFixed(1)); b.r.setAttribute('height', h.toFixed(1));
          if (i < 4) { setText(b.v, fmtA(v, fin)); b.v.setAttribute('y', (v >= 0 ? Z - h - 10 : Z + h + 11).toFixed(1)); }
        });
      } };
    })();

    // stage 7: the resonator's dip for A = 0 and A = 1, and the probe between them
    const RO = (() => {
      const G = P[7], fX = f => 456 + (f - 6.48) / 0.04 * 194, BY = 90, DEP = 84, HW = 0.0022;
      const curve = f0 => { const pts = []; for (let f = 6.48; f <= 6.52001; f += 0.0004) pts.push([fX(f), BY + DEP / (1 + Math.pow((f - f0) / HW, 2))]); return pathOf(pts); };
      const c0 = pathEl(G, 's-ice', 2.4), c1 = pathEl(G, 's-gold', 2.4);
      c0.setAttribute('d', curve(6.506667)); c1.setAttribute('d', curve(6.493333));
      lineEl(G, 's-ink3', 1, { x1: 452, y1: 236, x2: 652, y2: 236 });
      [[6.49, '6.49'], [6.50, '6.50'], [6.51, '6.51']].forEach(([f, l]) => { lineEl(G, 's-ink3', 1, { x1: fX(f), y1: 236, x2: fX(f), y2: 240 }); txt(G, fX(f), 249, l, 'lb-m'); });
      txt(G, 552, 265, 'frequency in GHz', 'lb-xs');
      const probe = lineEl(G, 's-violet', 1.6, { x1: fX(6.5), y1: 78, x2: fX(6.5), y2: 200, 'stroke-dasharray': '5 4' });
      txt(G, fX(6.5), 66, 'probe 6.50', 'lb-xs tc-violet');
      const l0 = txt(G, fX(6.506667) + 5, 194, 'if A is 0', 'lb-xs tc-ice', 'start'), l1 = txt(G, fX(6.493333) - 5, 194, 'if A is 1', 'lb-xs tc-gold', 'end');
      const br = bracket(G, 's-ink2', 'lb-xs').set(fX(6.493333), fX(6.506667), 212, '13.3 MHz apart', true);
      txt(G, 650, 46, '500 ns', 'lb-m', 'end'); txt(G, 440, 46, 'two-level numbers', 'lb-xs', 'start');
      return { draw(tt) {
        op(c0, sm(tt / 1.2)); op(l0, sm(tt / 1.2)); op(c1, sm((tt - 1.2) / 1.2)); op(l1, sm((tt - 1.2) / 1.2)); op(br.g, sm((tt - 2.6) / 1));
        probe.setAttribute('stroke-dashoffset', (-18 * t % 9).toFixed(1));
      } };
    })();

    // stage 8: the reply lands as a dot on the IQ plane
    const RU = (() => {
      const G = P[8], R = mul(9), C0 = [500, 206], C1 = [596, 152];
      txt(G, 547, 46, 'TWPA ×100 to ×1,000', 'lb-xs');
      txt(G, 547, 62, 'HEMT ×10,000 more', 'lb-xs');
      lineEl(G, 's-line', 1, { x1: 452, y1: 180, x2: 642, y2: 180 }); lineEl(G, 's-line', 1, { x1: 547, y1: 84, x2: 547, y2: 274 });
      txt(G, 648, 180, 'I', 'lb-m', 'start'); txt(G, 553, 88, 'Q', 'lb-m', 'start');
      lineEl(G, 's-ink3', 1.2, { x1: 499, y1: 92, x2: 597, y2: 266, 'stroke-dasharray': '4 4' });
      for (let i = 0; i < 60; i++) { const c = i % 2 ? C1 : C0; circ(G, i % 2 ? 'f-gold' : 'f-ice', c[0] + 11 * gaussR(R), c[1] + 11 * gaussR(R), 2.4, { opacity: 0.45 }); }
      txt(G, 470, 246, '0', 'lb-s tc-ice'); txt(G, 640, 138, '1', 'lb-s tc-gold');
      const shot = circ(G, 'f-gold s-ink', 604, 142, 6, { 'stroke-width': 1.5 }), shotL = txt(G, 606, 116, 'this shot', 'lb-xs tc-ink');
      return { draw(tt) { const e = sm((tt - 3.1) / 0.6); op(shot, e); op(shotL, e); shot.setAttribute('r', (6 + 6 * (1 - e)).toFixed(1)); } };
    })();

    // stage 9: 4,000 shots, one square per 100
    const RP = (() => {
      const G = P[9], big = txt(G, 547, 62, '', 'lb-xl'), sq = [];
      for (let i = 0; i < 40; i++) { const c = i % 8, r = Math.floor(i / 8); sq.push(rectEl(G, 'f-violet-soft s-violet', 451 + c * 25, 84 + r * 25, 21, 21, { rx: 3, 'stroke-width': 1 })); }
      txt(G, 547, 222, 'each square is 100 shots', 'lb-xs');
      txt(G, 547, 244, 'Heron, about 4,000 shots a second', 'lb-xs');
      const tm = txt(G, 547, 264, '', 'lb-m');
      return { draw(n) { setText(big, 'shot ' + fmt(n)); sq.forEach((s, i) => op(s, 0.15 + 0.85 * clamp((n - 100 * i) / 100, 0, 1))); setText(tm, 'time so far ' + (n * 0.00025).toFixed(2) + ' s'); } };
    })();

    // stage 10: the counts, against a perfect machine
    const AV = (() => {
      const G = P[10], X = [470, 520, 570, 620], B0 = 226, CNT = [1950, 50, 50, 1950], PCT = ['48.75%', '1.25%', '1.25%', '48.75%'];
      txt(G, 547, 46, 'dashes show a perfect machine', 'lb-xs');
      lineEl(G, 's-ink3', 1, { x1: 446, y1: B0, x2: 648, y2: B0 });
      [0, 3].forEach(i => rectEl(G, 's-violet', X[i] - 20, B0 - 120, 40, 120, { fill: 'none', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }));
      const bars = CNT.map((n, i) => ({ h: n / 4000 * 240, r: rectEl(G, 'f-violet s-violet', X[i] - 16, B0, 32, 0, { 'stroke-width': 1 }), t: txt(G, X[i], B0, fmt(n), 'lb-m'), l: txt(G, X[i], B0 + 13, OUT[i], 'lb-m'), p: txt(G, X[i], B0 + 30, PCT[i], 'lb-xs') }));
      txt(G, 547, 277, 'A and B agree in 3,900 of 4,000', 'lb-xs');
      return { draw(tt) { const e = sm(tt / 2); bars.forEach((b, i) => { const h = b.h * e; b.r.setAttribute('y', (B0 - h).toFixed(1)); b.r.setAttribute('height', h.toFixed(1)); b.t.setAttribute('y', (B0 - h - (i % 3 === 0 ? 14 : 10)).toFixed(1)); op(b.t, e); op(b.p, sm((tt - 1.5) / 0.8)); }); } };
    })();

    const R1 = [
      'One program, from your laptop to the chip and back.',
      'Cool down. About a day to reach 0.01 K.',
      'Calibrate. Qubit A answers at 5.00 GHz, and a 40 ns pulse flips it.',
      'Compile. H becomes rz · sx · rz, and the CNOT becomes H · CZ · H.',
      'Down the wires. Each attenuator keeps 1%.',
      'Turn A. A 20 ns pulse tips its arrow a quarter turn.',
      'Link A and B. The coupler is on for 35.4 ns.',
      'Read out. A probe at 6.50 GHz asks the resonator where it sits.',
      'Bring the reply up. Shot 1 reads 11.',
      'Reset and repeat, 4,000 times.',
      'Average. 1,950 of 00, 50 of 01, 50 of 10 and 1,950 of 11.'
    ];
    const R2 = [
      'It makes a Bell pair from qubits A and B. A perfect machine would answer 00 half the time and 11 the other half.',
      'The pulse tube cools the top plates, then the helium mixture takes the bottom to 0.01 K. There hf/kT = 24 for a 5 GHz qubit, so heat flips it about 4 times in 100 billion.',
      'A frequency scan finds the qubit. Then a Rabi sweep finds the first peak of P₁ = sin²(Ωt/2) at 40 ns, the π pulse, so 20 ns is the π/2 pulse.',
      'A and B are neighbors, so no SWAP is needed. The gates take 20 + 35.4 + 20 ns, then the readout takes 500 ns, about 575 ns in all.',
      'Heat photons at 5 GHz fall from 1,250 to 28.5, then 0.384, then 0.0038, like a wire at 0.043 K. The pulse ends 10⁻⁶ as strong, so it was sent a million times stronger.',
      'Now P₁ = sin²(45°) = 0.5, so 0 and 1 are equally likely. B gets the same kind of pulse at its own frequency.',
      'The 11 part visits 20 and comes back with a minus sign, cos π = −1. Then H on B leaves 0.707 on 00 and 0.707 on 11, the Bell pair.',
      'A pulls its resonator up to 6.5067 GHz when it is 0 and down to 6.4933 GHz when it is 1, χ = 6.7 MHz each way, and the reply’s phase tells which in 500 ns. These are the two-level numbers. A real transmon’s third rung cuts the push to about 0.94 MHz, so its dips sit only about 1.9 MHz apart.',
      'The quantum amplifier boosts the power 100 to 1,000 times and the 4 K amplifier about 10,000 times more. At the top the reply becomes a dot on the IQ plane.',
      'Each qubit is reset to 0 and the schedule runs again. Heron runs about 4,000 shots a second, so the whole job takes about 1 s.',
      'The shares are 48.75%, 1.25%, 1.25% and 48.75%. The 100 shots that disagree are errors, and another run would move each count by about 32.'
    ];
    const SUB = ['waiting for your program', 'waiting for the fridge', 'waiting for calibration'];
    const COOL = [10, 16, 19, 20, 21.5];   // hours at which each plate is cold, in the sketch
    const HI = [null, null, null, null, null, [57, 39, 26, 26], [100, 40, 24, 50], [139, 40, 26, 50], [139, 40, 26, 50], null, null];

    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, tt = S.t;
        setText(title, TITLE[k]);
        P.forEach((G, i) => show(G, i === k));
        // plates warm at the start, cooling in stage 1, cold after
        const hr = k === 1 ? 24 * clamp((tt - 0.4) / 7.4, 0, 1) : k === 0 ? 0 : 24;
        plates.forEach((p, i) => { const c = k === 0 ? 0 : k === 1 ? sm((hr - COOL[i] + 3) / 3) : 1; op(p.cold, c); op(p.warm, 1 - c); });
        if (k === 1) CD.draw(hr);
        if (k === 2) CA.draw(tt);
        if (k === 3) CO.draw(tt);
        if (k === 5) TA.draw(tt);
        if (k === 6) CZ.draw(tt);
        if (k === 7) RO.draw(tt);
        if (k === 8) RU.draw(tt);
        if (k === 10) AV.draw(tt);
        // labels on the fridge parts
        attL.forEach(l => op(l, k === 0 || k === 4 ? 1 : 0.35));
        ampL.forEach(l => op(l, k === 0 || k === 8 ? 1 : 0.35));
        // the program box highlight and the chip highlight
        const hp = HI[k]; show(hiP, !!hp);
        if (hp) { hiP.setAttribute('x', hp[0]); hiP.setAttribute('y', hp[1]); hiP.setAttribute('width', hp[2]); hiP.setAttribute('height', hp[3]); }
        show(chipHi, k >= 5 && k <= 7); op(chipHi, 0.55 + 0.45 * Math.cos(TAU * 0.8 * t));
        setText(cSub, k < 3 ? SUB[k] : k === 3 ? (tt < 3 ? 'A and B are neighbors' : 'rewriting gates as pulses') : 'schedule sent');
        // travelling pulse, noise and reply
        show(pulse, false); show(reply, false); noise.forEach(nz => show(nz.c, false));
        if (k === 2 || k === 9) {
          const ph = (tt * (k === 2 ? 0.8 : 3)) % 1;
          if (ph < 0.5) { const [x, y] = downAt(ph / 0.5); show(pulse, true); pos(pulse, x, y); pulse.setAttribute('r', '3.5'); }
          else { const [x, y] = upAt((ph - 0.5) / 0.5); show(reply, true); pos(reply, x, y); reply.setAttribute('r', '3'); }
        }
        if (k === 4) {
          const s = clamp((tt - 0.5) / 5.5, 0, 1), [x, y] = downAt(s), past = ATT.filter(a => y > a + 4.5).length;
          show(pulse, s < 1); pos(pulse, x, y); pulse.setAttribute('r', [6, 4.8, 3.8, 3][past]);
          const nn = [10, 6, 3, 0][past];
          noise.forEach((nz, i) => { show(nz.c, s < 1 && i < nn); pos(nz.c, x + nz.dx, y + nz.dy); });
          DW.draw(1 + past);
        }
        if (k === 7) { const s = clamp((tt - 0.3) / 2.2, 0, 1), [x, y] = downAt(s); show(pulse, s < 1); pos(pulse, x, y); pulse.setAttribute('r', '3.5'); }
        if (k === 8) {
          const s = clamp((tt - 0.3) / 2.8, 0, 1), [x, y] = upAt(s);
          show(reply, s < 1); pos(reply, x, y); reply.setAttribute('r', y < 98 ? '6' : y < 210 ? '4' : '2.4');
        }
        // the shot counter and the small histogram in the results box
        let n = 0;
        if (k === 8) n = tt > 3.2 ? 1 : 0;
        if (k === 9) n = Math.max(1, Math.round(4000 * Math.pow(clamp((tt - 0.5) / 6.5, 0, 1), 2)));
        if (k === 10) n = 4000;
        if (k === 9) RP.draw(n);
        const cnt = n === 1 ? [0, 0, 0, 1] : [Math.round(n * 0.4875), Math.round(n * 0.0125), Math.round(n * 0.0125), 0];
        if (n > 1) cnt[3] = n - cnt[0] - cnt[1] - cnt[2];
        mini.forEach((m, i) => { const h = cnt[i] / 1950 * 46; m.r.setAttribute('y', (HB - h).toFixed(1)); m.r.setAttribute('height', h.toFixed(1)); setText(m.n, n ? fmt(cnt[i]) : ''); m.n.setAttribute('y', (HB - h - 8).toFixed(1)); });
        setText(shotT, k < 8 ? 'no shots yet' : k === 8 ? (n ? 'shot 1 reads 11' : 'shot 1 on its way') : 'shots ' + fmt(n));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-E0-m": {"steps": [[119, 119], [120, 299, 2], [300, 479, 2], [480, 659, 2], [660, 819, 2], [820, 959], [960, 1139, 2], [1140, 1299, 2], [1300, 1459, 2], [1460, 1639, 2], [1640, 1819, 2]], "careful": 1}
  });
})();
