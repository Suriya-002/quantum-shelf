// The drawings of lesson 12, "The Rayleigh–Jeans law and the ultraviolet catastrophe". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, AREAD, CL, H, KB, NS, X3, areaPath, arrowEl, axes, circ, exitL, fmt, fx, g1, line, lineEl, mk, num, op, pathClip, pathEl, pathOf, pctS, planckF, pos, rectEl, rjF, sciN, setAttr, setText, share, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // the doc's rounded constants, so figure numbers match the text
  const L12h = 6.626e-34, L12k = 1.381e-23, L12c = 3.00e8, L12a = 7.566e-16;
  const L12g = f => 8 * Math.PI * f * f / (L12c * L12c * L12c);            // waves per m³ per Hz
  const L12rj = (f, T) => L12g(f) * L12k * T;
  const L12pl = (f, T) => { const x = L12h * f / (L12k * T); return L12g(f) * L12k * T * share(x); };
  const L12pct = p => (p < 10 ? p.toFixed(1) : String(Math.round(p))) + '%';

  /* fig-L12-m: classical against measured, and the two totals */
  addAnim('fig-L12-m', () => {
    const g = $('L12m-g'), sT = $('L12m-T'), sF = $('L12m-f'), oT = $('L12m-To'), oF = $('L12m-fo'), r1 = $('L12m-r1'), r2 = $('L12m-r2');
    const X0 = 70, X1 = 620, Y0 = 244, Y1 = 44, FM = 400e12;
    const FX = f => X0 + f / FM * (X1 - X0);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1 - 4, X: v => FX(v * 1e12), Y: v => v, xt: [[0, '0'], [100, '100'], [200, '200'], [300, '300'], [400, '400']], xl: 'frequency in THz', xly: Y0 + 30 });
    txt(g, X0, 22, 'energy per slice, u(f)', 'lb-xs', 'start');
    const aRJ = mk('path', { class: 'f-heat-soft', opacity: 0.9 }, g), aPL = mk('path', { class: 'f-ice-soft' }, g);
    const cRJ = pathEl(g, 's-heat', 2.6), cPL = pathEl(g, 's-ice', 3);
    const cut = lineEl(g, 's-ink2', 1.4, { 'stroke-dasharray': '5 4' });
    const exitL = txt(g, 0, Y1 - 8, 'classical runs off the top ↑', 'lb-xs tc-heat', 'start');
    txt(g, X1 - 10, 58, 'measured glow', 'lb-xs tc-ice', 'end');
    txt(g, X1 - 10, 76, 'classical, Rayleigh–Jeans', 'lb-xs tc-heat', 'end');
    let t = 0, demo = !reduceMotion, ph = 0;
    sF.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        t += dt;
        if (demo) { ph += dt; if (ph > 14) ph = 0; const u = Math.min(1, ph / 11); sF.value = String(5 * Math.round((10 + 390 * sm(u)) / 5)); }
      },
      draw() {
        const T = Number(sT.value), fT = Number(sF.value), fm = fT * 1e12;
        setText(oT, fmt(T) + ' K'); setText(oF, fT + ' THz');
        const top = 1.3 * planckF(X3 * KB * T / H, T);
        const Y = u => Y0 - u / top * (Y0 - Y1);
        const ptsP = [], ptsR = [], aP = [], aR = [];
        for (let i = 0; i <= 220; i++) {
          const f = Math.max(1e9, FM * i / 220), x = FX(f), yp = Y(planckF(f, T)), yr = Y(rjF(f, T));
          ptsP.push([x, yp]); ptsR.push([x, yr]);
          if (f <= fm + 1) { aP.push([x, yp]); aR.push([x, Math.max(Y1, yr)]); }
        }
        const xe = FX(fm); aP.push([xe, Y(planckF(fm, T))]); aR.push([xe, Math.max(Y1, Y(rjF(fm, T)))]);
        cPL.setAttribute('d', pathOf(ptsP)); cRJ.setAttribute('d', pathClip(ptsR, Y1, Y0));
        aPL.setAttribute('d', areaPath(aP, Y0)); aRJ.setAttribute('d', areaPath(aR, Y0));
        line(cut, xe, Y0, xe, Y1);
        // where the classical curve leaves the top: rjF = top
        const fx = Math.sqrt(top * CL * CL * CL / (8 * Math.PI * KB * T));
        exitL.setAttribute('x', (FX(fx) + 6).toFixed(1));
        // totals
        let Up = 0; const N = 300, df = fm / N;
        for (let i = 0; i < N; i++) Up += planckF((i + 0.5) * df, T) * df;
        const Ur = 8 * Math.PI * KB * T * fm * fm * fm / (3 * CL * CL * CL), aT4 = AREAD * Math.pow(T, 4);
        setText(r1, 'Up to ' + fT + ' THz at ' + fmt(T) + ' K, the classical total is ' + num(Ur, 2) + ' J/m³ and the real total is ' + num(Up, 2) + ' J/m³.');
        setText(r2, 'The real total levels off at aT⁴ = ' + num(aT4, 3) + ' J/m³. The classical total grows like the top frequency cubed and never stops.');
      }
    };
  });

  /* fig-L12-s2: waves per slice grow like f², each holds kT */
  addAnim('fig-L12-s2', () => {
    const g = $('L12s2-g'), r1 = $('L12s2-r1'), r2 = $('L12s2-r2');
    const S = stager('L12s2', 3, [4.6, 4.6, 5.6]);
    const BASE = 214, PX = 3, SP = 9;
    const colX = i => 110 + (i - 1) * 75;
    lineEl(g, 's-ink3', 1, { x1: 60, y1: BASE, x2: 620, y2: BASE });
    const bars = [], dots = [], counts = [];
    const curve = pathEl(g, 's-heat', 2.6);
    const cpts = []; for (let f = 0.3; f <= 7.42; f += 0.05) cpts.push([110 + (f - 1) * 75, BASE - PX * f * f]);
    curve.setAttribute('d', pathOf(cpts));
    for (let i = 1; i <= 7; i++) {
      const n = i * i, x = colX(i);
      bars.push(rectEl(g, 'f-heat-soft s-heat', x - 31, BASE, 62, 0, { 'stroke-width': 1 }));
      const ds = [];
      for (let j = 0; j < n; j++) { const cx = x - 27 + (j % 7) * SP, cy = BASE - 6 - Math.floor(j / 7) * SP; ds.push(circ(g, 'f-ice', cx, cy, 3.4, { 'stroke-width': 1.6 })); }
      dots.push(ds);
      const rows = Math.ceil(n / 7);
      counts.push(txt(g, x, BASE - 6 - (rows - 1) * SP - 15, String(n), 'lb-m'));
      txt(g, x, BASE + 14, String(i), 'lb-m');
    }
    txt(g, 340, BASE + 34, 'frequency slice in THz', 'lb-xs');
    circ(g, 'f-ice', 52, 32, 3.6); txt(g, 62, 32, 'one wave', 'lb-xs', 'start');
    const coinKey = mk('g', {}, g);
    circ(coinKey, 'f-ice s-gold', 152, 32, 3.6, { 'stroke-width': 1.8 }); txt(coinKey, 162, 32, 'gold ring = holds kT, the same for every wave', 'lb-xs', 'start');
    const cLab = txt(g, 430, 52, 'energy per slice grows like f²', 'lb-xs tc-heat', 'end');
    const R1 = ['Lesson 6 showed that the number of waves in each slice grows like f².', 'Classical physics gives every wave the same energy, kT (Lesson 11).', 'Energy in a slice = (waves in it) × kT, so it grows like f² too.'];
    const R2 = ['The 2 THz slice holds 4 times as many waves as the 1 THz slice, and the 7 THz slice 49 times as many.', 'A wave in the 7 THz slice holds exactly as much as a wave in the 1 THz slice.', 'The curve through the bar tops is the Rayleigh–Jeans law, u = 8πf²kT ÷ c³.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        dots.forEach((ds, i) => ds.forEach((d, j) => {
          const vis = k > 0 ? 1 : sm(S.t * 2.2 - i * 0.35);
          op(d, vis);
          setAttr(d, 'class', k >= 1 ? 'f-ice s-gold' : 'f-ice');
        }));
        counts.forEach((c, i) => op(c, k === 2 ? 0 : (k > 0 ? 1 : sm(S.t * 2.2 - i * 0.35))));
        op(coinKey, k >= 1 ? 1 : 0);
        const e = k === 2 ? S.e(1.4) : 0;
        bars.forEach((b, i) => { const hgt = PX * (i + 1) * (i + 1) * e; b.setAttribute('y', (BASE - hgt).toFixed(1)); b.setAttribute('height', hgt.toFixed(1)); });
        op(curve, k === 2 ? sm(S.t - 1) : 0); op(cLab, k === 2 ? sm(S.t - 1.4) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-s4: the low-frequency check at 300 K */
  addAnim('fig-L12-s4', () => {
    const g = $('L12s4-g'), sl = $('L12s4-f'), out = $('L12s4-fo'), r1 = $('L12s4-r1'), r2 = $('L12s4-r2');
    const T = 300, X0 = 80, X1 = 600, Y0 = 220, Y1 = 46, FMAX = 6, UMAX = 1.5e-19;
    const FX = f => X0 + f / FMAX * (X1 - X0), Y = u => Y0 - u / UMAX * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: FX, Y: v => Y(v * 1e-19), xt: [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1.0'], [1.5, '1.5']], xl: 'frequency in THz (box at 300 K)', xly: Y0 + 32 });
    txt(g, X0, 26, 'u in units of 10⁻¹⁹ J/(m³·Hz)', 'lb-xs', 'start');
    const pr = [], pp = [];
    for (let i = 0; i <= 160; i++) { const f = Math.max(0.005, FMAX * i / 160); pr.push([FX(f), Y(L12rj(f * 1e12, T))]); pp.push([FX(f), Y(L12pl(f * 1e12, T))]); }
    pathEl(g, 's-heat', 2.6).setAttribute('d', pathClip(pr, Y1, Y0));
    pathEl(g, 's-ice', 3).setAttribute('d', pathOf(pp));
    txt(g, X0 + 14, 62, 'classical (Rayleigh–Jeans)', 'lb-xs tc-heat', 'start');
    txt(g, X0 + 14, 80, 'measured', 'lb-xs tc-ice', 'start');
    const mline = lineEl(g, 's-ink3', 1.2, { 'stroke-dasharray': '4 4' });
    const dR = circ(g, 'f-heat', 0, 0, 5), dP = circ(g, 'f-ice', 0, 0, 5);
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { const u = (t % 16) / 16, w = u < 0.5 ? 2 * u : 2 - 2 * u; sl.value = (0.2 + 5.8 * sm(w)).toFixed(1); } },
      draw() {
        const f = Number(sl.value), uR = L12rj(f * 1e12, T), uP = L12pl(f * 1e12, T), x = FX(f);
        setText(out, f.toFixed(1) + ' THz');
        line(mline, x, Y0, x, Y1); pos(dR, x, Y(uR)); pos(dP, x, Y(uP));
        setText(r1, 'At ' + f.toFixed(1) + ' THz the classical law gives ' + sciN(uR, 2) + ' and the measured value is ' + sciN(uP, 2) + ' J/(m³·Hz).');
        setText(r2, 'The classical law is ' + L12pct(100 * (uR / uP - 1)) + ' too high here. The lower the frequency, the closer they get.');
      }
    };
  });

  /* fig-L12-s6: the area under f² grows like the top frequency cubed */
  addAnim('fig-L12-s6', () => {
    const g = $('L12s6-g'), r1 = $('L12s6-r1'), r2 = $('L12s6-r2');
    const S = stager('L12s6', 4, [4.2, 4.6, 4.6, 5.8]);
    const X0 = 80, X1 = 600, Y0 = 222, Y1 = 40, FU = 4.3, YU = 18.5;
    const FX = f => X0 + f / FU * (X1 - X0), FY = v => Y0 - v / YU * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: FX, Y: v => v, xt: [[0, '0'], [1, '100'], [2, '200'], [3, '300'], [4, '400']], xl: 'top frequency in THz', xly: Y0 + 30 });
    const area = mk('path', { class: 'f-heat-soft' }, g);
    const olds = [1, 2, 3].map(() => lineEl(g, 's-ink3', 1, { 'stroke-dasharray': '3 4' }));
    const pts = []; for (let f = 0; f <= FU + 1e-9; f += 0.02) pts.push([FX(f), FY(f * f)]);
    pathEl(g, 's-heat', 2.6).setAttribute('d', pathClip(pts, Y1, Y0));
    txt(g, X1 - 6, FY(18.4) + 2, 'f²', 'lb-s tc-heat', 'end');
    const big = txt(g, 110, 70, '', 'lb-xl', 'start'), sub = txt(g, 110, 98, '', 'lb', 'start');
    const BIG = ['1 unit', '8 units', '27 units', '64 units'], SUB = ['1³ = 1', '2³ = 8', '3³ = 27', '4³ = 64'];
    const R1 = ['Up to 100 THz, call the total 1 unit.', 'Double the top to 200 THz and the total is 2³ = 8 units.', 'Three times the top, 300 THz, gives 3³ = 27 units.', 'Four times the top, 400 THz, gives 4³ = 64 units.'];
    const R2 = ['The area under f² up to f_max is (f_max)³ ÷ 3, from Toolkit A9.', 'The curve keeps rising, so each new stretch adds more than the last.', 'Nothing in the counting of waves ever makes the curve stop rising.', 'Keep going and the total grows without limit. That is the ultraviolet catastrophe.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, fm = k + S.e(1.3), ap = [];
        for (let f = 0; f <= fm + 1e-9; f += 0.02) ap.push([FX(f), FY(f * f)]);
        ap.push([FX(fm), FY(fm * fm)]);
        area.setAttribute('d', areaPath(ap, Y0));
        olds.forEach((l, i) => { const fo = i + 1; show(l, fo <= k); line(l, FX(fo), Y0, FX(fo), FY(fo * fo)); });
        setText(big, BIG[k]); setText(sub, SUB[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-s7: a fixed amount of heat drains up the frequencies */
  addAnim('fig-L12-s7', () => {
    const g = $('L12s7-g'), r1 = $('L12s7-r1'), r2 = $('L12s7-r2');
    const X0 = 70, X1 = 610, Y0 = 212, NS = 16, SW = (X1 - X0) / NS, HS = 250;
    const FX = f => X0 + f / 8 * (X1 - X0);
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 });
    [0, 2, 4, 6, 8].forEach(v => { lineEl(g, 's-ink3', 1, { x1: FX(v), y1: Y0, x2: FX(v), y2: Y0 + 4 }); txt(g, FX(v), Y0 + 14, String(v), 'lb-m'); });
    txt(g, 340, Y0 + 34, 'frequency in THz', 'lb-xs');
    txt(g, X0, 30, 'the total heat stays the same', 'lb-xs', 'start');
    const bars = []; for (let i = 0; i < NS; i++) bars.push(rectEl(g, 'f-heat', X0 + i * SW + 3, Y0, SW - 6, 0, { opacity: 0.85 }));
    const door = lineEl(g, 's-ink2', 1.6, { 'stroke-dasharray': '6 4' });
    const doorL = txt(g, 0, 48, 'door', 'lb-xs');
    let t = 0;
    const dAt = tt => { const u = (tt % 15) / 12; return 2 + 6 * sm(Math.min(1, u)); };
    return {
      step(dt) { t += dt; },
      draw() {
        const d = dAt(t), d3 = d * d * d;
        bars.forEach((b, i) => { const a = 0.5 * i, bb = a + 0.5, E = (Math.pow(Math.min(bb, d), 3) - Math.pow(Math.min(a, d), 3)) / d3, hgt = E * HS; b.setAttribute('y', (Y0 - hgt).toFixed(1)); b.setAttribute('height', hgt.toFixed(1)); });
        const x = FX(d); line(door, x, Y0, x, 58); doorL.setAttribute('x', x.toFixed(1));
        setText(r1, 'The heat is shared by every wave below ' + d.toFixed(1) + ' THz.');
        setText(r2, d < 2.05 ? 'Classical sharing gives each wave the same amount, so every new wave that joins takes its share from the rest.' : 'Each wave now holds ' + L12pct(100 * Math.pow(2 / d, 3)) + ' of what it held with the door at 2 THz, and most of the heat sits in the top slices.');
      }
    };
  });

  /* fig-L12-s8: what one wave really holds, as a share of kT */
  addAnim('fig-L12-s8', () => {
    const g = $('L12s8-g'), sl = $('L12s8-f'), out = $('L12s8-fo'), r1 = $('L12s8-r1'), r2 = $('L12s8-r2');
    const T = 300, X0 = 80, X1 = 610, Y0 = 210, Y1 = 58, NB = 15, SW = (X1 - X0) / NB;
    const Y = v => Y0 - v * (Y0 - Y1);
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X1, y2: Y0 });
    lineEl(g, 's-ink3', 1, { x1: X0, y1: Y0, x2: X0, y2: Y1 - 8 });
    [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(([v, l]) => { lineEl(g, 's-ink3', 1, { x1: X0 - 4, y1: Y(v), x2: X0, y2: Y(v) }); txt(g, X0 - 8, Y(v), l, 'lb-m', 'end'); });
    txt(g, X0, 30, 'what one wave holds, as a share of kT', 'lb-xs', 'start');
    lineEl(g, 's-heat', 2, { x1: X0, y1: Y(1), x2: X1, y2: Y(1), 'stroke-dasharray': '7 5' });
    txt(g, X1, Y(1) - 12, 'classical, every wave holds kT', 'lb-xs tc-heat', 'end');
    const bars = [];
    for (let i = 0; i < NB; i++) {
      const f = 4 * (i + 1), x = X0 + i * SW + SW / 2, s = share(L12h * f * 1e12 / (L12k * T));
      bars.push({ f, s, r: rectEl(g, 'f-ice', x - 11, Y(s), 22, Y0 - Y(s)) });
      txt(g, x, Y0 + 13, String(f), 'lb-m');
    }
    txt(g, 345, Y0 + 34, 'frequency in THz (box at 300 K)', 'lb-xs');
    const lab = txt(g, 0, 0, '', 'lb-xs tc-ink');
    let t = 0, demo = !reduceMotion, dd = 0, di = 6;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 1.6) { dd = 0; di = (di + 1) % NB; sl.value = String(4 * (di + 1)); } } },
      draw() {
        const f = Number(sl.value), b = bars[Math.round(f / 4) - 1];
        setText(out, f + ' THz');
        bars.forEach(o => setAttr(o.r, 'class', o === b ? 'f-ice-strong' : 'f-ice'));
        const x = Number(b.r.getAttribute('x')) + 11;
        lab.setAttribute('x', x.toFixed(1)); lab.setAttribute('y', (Y(b.s) - 12).toFixed(1)); setText(lab, pctS(b.s));
        setText(r1, 'At ' + f + ' THz a wave really holds ' + pctS(b.s) + ' of kT.');
        setText(r2, 'Classical physics says 100%. The higher the frequency, the bigger the shortfall.');
      }
    };
  });

  /* fig-L12-e1: 1 THz at 300 K */
  addAnim('fig-L12-e1', () => {
    const g = $('L12e1-g'), r1 = $('L12e1-r1'), r2 = $('L12e1-r2');
    const S = stager('L12e1', 5, [4, 4.6, 5, 4.6, 5.6], 'L12-ex1-w');
    // left: building the sum
    const rows = [];
    const row = (y, cls) => { const gr = mk('g', {}, g); rows.push(gr); return gr; };
    const g1 = row(); circ(g1, 'f-gold-soft s-gold', 44, 66, 10, { 'stroke-width': 2 }); txt(g1, 44, 66, 'kT', 'lb-g tc-gold'); txt(g1, 64, 66, 'kT = 4.143 × 10⁻²¹ J', 'lb-s', 'start');
    const g2 = row(); for (let j = 0; j < 3; j++) circ(g2, 'f-ice', 34 + j * 10, 116, 3.6); txt(g2, 64, 116, '0.931 waves per m³ per Hz', 'lb-s', 'start');
    const g3 = row(); txt(g3, 34, 166, 'u = 0.931 × kT = 3.86 × 10⁻²¹', 'lb-s tc-heat', 'start');
    const g4 = row(); txt(g4, 34, 210, 'measured 3.56 × 10⁻²¹', 'lb-s tc-ice', 'start'); txt(g4, 34, 230, '3.86 ÷ 3.56 = 1.08, so 8% high', 'lb tc-ink', 'start');
    // right: the curves near 1 THz
    const T = 300, X0 = 380, X1 = 650, Y0 = 220, Y1 = 50, FM = 1.2, UM = 5e-21;
    const FX = f => X0 + f / FM * (X1 - X0), Y = u => Y0 - u / UM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: FX, Y: v => Y(v * 1e-21), xt: [[0, '0'], [0.5, '0.5'], [1, '1.0']], yt: [[0, '0'], [2, '2'], [4, '4']], xl: 'frequency in THz', xly: Y0 + 30 });
    txt(g, X0, 30, 'u in units of 10⁻²¹', 'lb-xs', 'start');
    const pr = [], pp = []; for (let i = 0; i <= 120; i++) { const f = Math.max(0.004, FM * i / 120); pr.push([FX(f), Y(L12rj(f * 1e12, T))]); pp.push([FX(f), Y(L12pl(f * 1e12, T))]); }
    pathEl(g, 's-heat', 2.4).setAttribute('d', pathClip(pr, Y1, Y0));
    pathEl(g, 's-ice', 2.8).setAttribute('d', pathOf(pp));
    const xm = FX(1);
    lineEl(g, 's-ink3', 1.2, { x1: xm, y1: Y0, x2: xm, y2: Y1, 'stroke-dasharray': '4 4' });
    const yR = Y(L12rj(1e12, T)), yP = Y(L12pl(1e12, T));
    const dR = mk('g', {}, g); circ(dR, 'f-heat', xm, yR, 5.5); txt(dR, xm - 10, yR - 4, '3.86', 'lb-g tc-heat', 'end');
    const dP = mk('g', {}, g); circ(dP, 'f-ice', xm, yP, 5.5); txt(dP, xm + 10, yP + 4, '3.56', 'lb-g tc-ice', 'start');
    txt(g, X0 + 10, 64, 'classical', 'lb-xs tc-heat', 'start'); txt(g, X0 + 10, 82, 'measured', 'lb-xs tc-ice', 'start');
    const R1 = ['A box at 300 K, and the slice at 1 THz.', 'kT = 1.381 × 10⁻²³ × 300 = 4.143 × 10⁻²¹ J.', 'Waves per slice, 8πf² ÷ c³ = 0.931 per m³ per Hz.', 'u = 0.931 × 4.143 × 10⁻²¹ = 3.86 × 10⁻²¹ J/(m³·Hz).', 'Measured value 3.56 × 10⁻²¹, so the law is 8% high.'];
    const R2 = ['Build u(f) = (waves per slice) × kT, then compare it with the measured curve.', 'This is what classical physics gives each wave, the gold coin on the left.', '25.13 × 10²⁴ ÷ (2.70 × 10²⁵) = 0.931.', 'That is the orange dot on the classical curve at 1 THz.', '3.86 ÷ 3.56 = 1.08. At low frequency the classical answer is close.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        rows.forEach((r, i) => op(r, k > i + 1 ? 1 : k === i + 1 ? S.e(0.8) : 0));
        op(dR, k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0); op(dP, k >= 4 ? S.e(0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-e2: 300 THz at 300 K, on a ladder of powers of ten */
  addAnim('fig-L12-e2', () => {
    const g = $('L12e2-g'), r1 = $('L12e2-r1'), r2 = $('L12e2-r2');
    const S = stager('L12e2', 5, [4, 5, 4.6, 5, 6], 'L12-ex2-w');
    const AX = 430, YB = 245, PD = 10, LO = -36;
    const LY = lg => YB - (lg - LO) * PD;
    lineEl(g, 's-ink3', 1.4, { x1: AX, y1: LY(-36), x2: AX, y2: LY(-15) });
    for (let e = -36; e <= -15; e++) lineEl(g, 's-ink3', 1, { x1: AX - (e % 3 === 0 ? 6 : 3), y1: LY(e), x2: AX, y2: LY(e) });
    for (let e = -36; e <= -15; e += 3) txt(g, AX - 10, LY(e), '10' + supS(e), 'lb-m', 'end');
    txt(g, AX, 22, 'u in J/(m³·Hz)', 'lb-xs');
    const uR = L12rj(3e14, 300), uP = L12pl(3e14, 300);
    const pR = mk('g', {}, g); lineEl(pR, 's-heat', 2.4, { x1: AX - 8, y1: LY(Math.log10(uR)), x2: AX + 8, y2: LY(Math.log10(uR)) }); circ(pR, 'f-heat', AX, LY(Math.log10(uR)), 5); txt(pR, AX + 16, LY(Math.log10(uR)), 'classical 3.47 × 10⁻¹⁶', 'lb-g tc-heat', 'start');
    const pP = mk('g', {}, g); lineEl(pP, 's-ice', 2.4, { x1: AX - 8, y1: LY(Math.log10(uP)), x2: AX + 8, y2: LY(Math.log10(uP)) }); circ(pP, 'f-ice', AX, LY(Math.log10(uP)), 5); txt(pP, AX + 16, LY(Math.log10(uP)), 'true 2.42 × 10⁻³⁵', 'lb-g tc-ice', 'start');
    const arr = mk('g', {}, g); const ar = arrowEl(arr, 'ink', 1.8, 9); ar.set(600, LY(Math.log10(uP)) - 6, 600, LY(Math.log10(uR)) + 8);
    txt(arr, 592, (LY(Math.log10(uP)) + LY(Math.log10(uR))) / 2, '19 powers of ten', 'lb-s', 'end');
    // left: the numbers
    const rows = [];
    const r = () => { const gr = mk('g', {}, g); rows.push(gr); return gr; };
    const a1 = r(); txt(a1, 30, 62, 'waves per slice 0.931 → 83,800', 'lb-s', 'start'); txt(a1, 30, 82, '300² = 90,000 times more', 'lb tc-ink', 'start');
    const a2 = r(); txt(a2, 30, 122, 'classical u = 3.47 × 10⁻¹⁶', 'lb-s tc-heat', 'start');
    const a3 = r(); txt(a3, 30, 162, 'true u = 2.42 × 10⁻³⁵', 'lb-s tc-ice', 'start');
    const a4 = r(); txt(a4, 30, 210, 'ratio 1.4 × 10¹⁹', 'lb-xl', 'start');
    const R1 = ['The same 300 K box, now at 300 THz.', 'Waves per slice grow 300² = 90,000 times, to 83,800 per m³ per Hz.', 'Classical u = 83,800 × 4.143 × 10⁻²¹ = 3.47 × 10⁻¹⁶ J/(m³·Hz).', 'The true value from Planck’s law is 2.42 × 10⁻³⁵ J/(m³·Hz).', 'The classical law is 1.4 × 10¹⁹ times too big.'];
    const R2 = ['The numbers will be so far apart that we compare them on a scale of powers of ten.', '0.931 × 90,000 = 83,800.', 'It sits near the top of the ladder of powers of ten.', 'That is near the bottom of the ladder.', '3.47 × 10⁻¹⁶ ÷ (2.42 × 10⁻³⁵) = 1.4 × 10¹⁹, about 19 powers of ten.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        rows.forEach((rw, i) => op(rw, k > i + 1 ? 1 : k === i + 1 ? S.e(0.8) : 0));
        op(pR, k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0); op(pP, k >= 3 ? (k === 3 ? S.e(0.8) : 1) : 0); op(arr, k >= 4 ? S.e(1) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L12-e3: the total up to 1000 THz at 300 K */
  addAnim('fig-L12-e3', () => {
    const g = $('L12e3-g'), r1 = $('L12e3-r1'), r2 = $('L12e3-r2');
    const S = stager('L12e3', 7, [4, 4.6, 4.6, 4.6, 5, 5, 6], 'L12-ex3-w');
    const T = 300, X0 = 60, X1 = 420, Y0 = 222, Y1 = 50, FM = 1000, UM = 4e-15;
    const FX = f => X0 + f / FM * (X1 - X0), Y = u => Y0 - u / UM * (Y0 - Y1);
    axes(g, { x0: X0, x1: X1, y0: Y0, y1: Y1, X: FX, Y: v => v, xt: [[0, '0'], [500, '500'], [1000, '1,000']], xl: 'frequency in THz', xly: Y0 + 30 });
    txt(g, X0, 30, 'classical curve, box at 300 K', 'lb-xs tc-heat', 'start');
    const area = mk('path', { class: 'f-heat-soft' }, g), outline = pathEl(g, 's-heat', 1.2, { 'stroke-dasharray': '4 4' });
    const pts = []; for (let i = 0; i <= 160; i++) { const f = FM * i / 160; pts.push([FX(f), Y(L12rj(Math.max(1, f) * 1e12, T))]); }
    pathEl(g, 's-heat', 2.6).setAttribute('d', pathOf(pts));
    outline.setAttribute('d', areaPath(pts, Y0));
    // zoom inset with the true hump
    const ins = mk('g', {}, g);
    rectEl(ins, 'f-surface s-ink3', 78, 56, 190, 102, { 'stroke-width': 1, rx: 6 });
    const IX0 = 92, IX1 = 256, IY0 = 142, IY1 = 82, IFM = 60, IUM = 2.4e-19;
    lineEl(ins, 's-ink3', 1, { x1: IX0, y1: IY0, x2: IX1, y2: IY0 });
    const hp = []; for (let i = 0; i <= 80; i++) { const f = Math.max(0.05, IFM * i / 80); hp.push([IX0 + f / IFM * (IX1 - IX0), IY0 - L12pl(f * 1e12, T) / IUM * (IY0 - IY1)]); }
    mk('path', { class: 'f-ice-soft', d: areaPath(hp, IY0) }, ins); pathEl(ins, 's-ice', 2.2).setAttribute('d', pathOf(hp));
    txt(ins, 173, 68, 'true glow, zoomed in', 'lb-xs tc-ice');
    txt(ins, IX0, IY0 + 9, '0', 'lb-xs'); txt(ins, IX1, IY0 + 9, '60 THz', 'lb-xs', 'end');
    // calculator lines and the comparison bars
    const calc = [mk('g', {}, g), mk('g', {}, g), mk('g', {}, g), mk('g', {}, g)];
    txt(calc[0], 460, 48, '8πkT = 1.041 × 10⁻¹⁹ J', 'lb-m', 'start');
    txt(calc[1], 460, 70, 'f³ ÷ (3c³) = 1.235 × 10¹⁹', 'lb-m', 'start');
    txt(calc[2], 460, 92, 'U = 1.29 J/m³', 'lb-s tc-heat', 'start');
    txt(calc[3], 460, 114, 'true aT⁴ = 6.13 × 10⁻⁶ J/m³', 'lb-s tc-ice', 'start');
    const cmp = mk('g', {}, g);
    rectEl(cmp, 'f-heat', 478, 148, 54, 80); rectEl(cmp, 'f-ice', 578, 227, 54, 1);
    lineEl(cmp, 's-ink3', 1, { x1: 460, y1: 228, x2: 650, y2: 228 });
    txt(cmp, 505, 242, 'classical', 'lb-xs'); txt(cmp, 605, 242, 'true', 'lb-xs');
    txt(cmp, 605, 212, 'too thin to see', 'lb-xs tc-ice');
    txt(cmp, 555, 136, 'about 210,000 times', 'lb-s');
    const R1 = ['A box at 300 K. Add every slice from 0 up to 1,000 THz.', 'The total is the area under the classical curve up to 1,000 THz.', 'The front part, 8π × kT = 1.041 × 10⁻¹⁹ J.', 'The rest, (f_max)³ ÷ (3c³) = 10⁴⁵ ÷ (8.10 × 10²⁵) = 1.235 × 10¹⁹.', 'U = 1.041 × 10⁻¹⁹ × 1.235 × 10¹⁹ = 1.29 J/m³.', 'The true total is aT⁴ = 6.13 × 10⁻⁶ J/m³.', 'Classical physics predicts about 210,000 times too much.'];
    const R2 = ['Use the total from equation (6), U = 8πkT (f_max)³ ÷ (3c³).', 'Equation (6) gives that whole area in one go.', '25.13 × 4.143 × 10⁻²¹ = 1.041 × 10⁻¹⁹.', 'Cubing 10¹⁵ gives 10⁴⁵, and 3c³ = 3 × 2.70 × 10²⁵ = 8.10 × 10²⁵.', 'The whole orange area holds 1.29 joules in every cubic meter.', 'The real glow is a tiny hump near 0, shown zoomed in.', '1.29 ÷ (6.13 × 10⁻⁶) = about 210,000. With no top frequency at all, it would be endless.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(outline, k >= 1 && k < 4 ? 1 : 0);
        const fill = k >= 4 ? (k === 4 ? S.e(1.6) : 1) : 0, ap = [];
        for (let i = 0; i <= 160; i++) { const f = FM * fill * i / 160; ap.push([FX(f), Y(L12rj(Math.max(1, f) * 1e12, T))]); }
        area.setAttribute('d', fill > 0 ? areaPath(ap, Y0) : 'M0 0');
        calc.forEach((c, i) => op(c, k > i + 2 ? 1 : k === i + 2 ? S.e(0.8) : 0));
        op(ins, k >= 5 ? (k === 5 ? S.e(0.8) : 1) : 0); show(ins, k >= 5);
        op(cmp, k >= 6 ? S.e(0.8) : 0); show(cmp, k >= 6);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L12-m": {"steps": [[2, 2], [7, 46], [85, 124], [165, 220], [245, 288]], "acts": [{"turn": "L12m-f", "at": 0, "to": 2, "goal": 10.0}, {"turn": "L12m-f", "at": 3, "to": 50, "goal": 100.0}, {"turn": "L12m-f", "at": 81, "to": 128, "goal": 200.0}, {"turn": "L12m-f", "at": 161, "to": 224, "goal": 400.0}, {"turn": "L12m-T", "at": 241, "to": 292, "goal": 2000.0}]},
    "fig-L12-s2": {"steps": [[91, 91], [92, 93], [184, 233]]},
    "fig-L12-s4": {"steps": [[2, 2], [8, 37], [85, 128], [165, 216]], "acts": [{"turn": "L12s4-f", "at": 0, "to": 2, "goal": 0.2}, {"turn": "L12s4-f", "at": 3, "to": 42, "goal": 1.0}, {"turn": "L12s4-f", "at": 81, "to": 132, "goal": 3.0}, {"turn": "L12s4-f", "at": 161, "to": 220, "goal": 6.0}]},
    "fig-L12-s6": {"steps": [[83, 83], [84, 111], [176, 203], [268, 295]]},
    "fig-L12-s7": {"steps": [[0, 0], [0, 40], [40, 100], [100, 239]]},
    "fig-L12-s8": {"steps": [[2, 2], [11, 22], [69, 80], [129, 152], [187, 214]], "acts": [{"turn": "L12s8-f", "at": 0, "to": 2, "goal": 4.0}, {"turn": "L12s8-f", "at": 3, "to": 30, "goal": 12.0}, {"turn": "L12s8-f", "at": 61, "to": 88, "goal": 20.0}, {"turn": "L12s8-f", "at": 121, "to": 160, "goal": 36.0}, {"turn": "L12s8-f", "at": 181, "to": 220, "goal": 60.0}]},
    "fig-L12-e1": {"steps": [[79, 79], [80, 97], [172, 189], [273, 289], [365, 382]]},
    "fig-L12-e2": {"steps": [[79, 79], [80, 97], [180, 197], [273, 289], [373, 394]]},
    "fig-L12-e3": {"steps": [[79, 79], [80, 81], [172, 189], [265, 281], [357, 390], [457, 474], [557, 574]]}
  });
})();
