// The drawing of the whole machine at the start of the course. Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, bracket, circ, clamp, gaussR, lerp, line, lineEl, mk, mul, op, pathEl, pathOf, pos, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager;

  // a polyline you can walk along: at(s) gives the point s pixels from the start and the direction of travel there
  const H0poly = pts => {
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = cum[cum.length - 1];
    const at = s => {
      s = clamp(s, 0, L);
      let i = 1;
      while (i < cum.length - 1 && cum[i] < s) i++;
      const a = pts[i - 1], b = pts[i], seg = (cum[i] - cum[i - 1]) || 1, f = (s - cum[i - 1]) / seg;
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, (b[0] - a[0]) / seg, (b[1] - a[1]) / seg];
    };
    return { L, at, d: pathOf(pts) };
  };
  // a short wave packet centred s0 pixels along the polyline P, len pixels long, amplitude A, phase ph
  const H0packet = (P, s0, len, A, ph) => {
    const out = [];
    for (let u = -len / 2; u <= len / 2 + 0.01; u += 1.5) {
      const s = s0 + u;
      if (s < 0 || s > P.L) continue;
      const [x, y, ux, uy] = P.at(s), w = A * Math.exp(-Math.pow(u / (len * 0.28), 2)) * Math.sin(TAU * u / 9 - ph);
      out.push([x - uy * w, y + ux * w]);
    }
    return out.length > 1 ? pathOf(out) : 'M0 0';
  };
  // a numbered marker; the numbers match the lines of the list under the figure
  const H0mark = (g, x, y, n) => {
    const gr = mk('g', {}, g);
    const c = circ(gr, 'f-surface s-ink3', x, y, 8, { 'stroke-width': 1.2 });
    const t = txt(gr, x, y, String(n), 'lb-g tc-ink3');
    return { g: gr, c, t, n };
  };
  // an amplifier triangle pointing up (up = true) or down, centred at (x, y)
  const H0amp = (g, x, y, s, up) => mk('path', { class: 'f-gold s-gold', 'stroke-width': 1, 'stroke-linejoin': 'round', d: up ? `M${x - s} ${y + s * 0.8} L${x + s} ${y + s * 0.8} L${x} ${y - s} Z` : `M${x - s} ${y - s * 0.8} L${x + s} ${y - s * 0.8} L${x} ${y + s} Z` }, g);
  // an isolator, a one-way part, drawn as a circle with an arrow pointing up
  const H0iso = (g, x, y) => {
    circ(g, 'f-surface s-ink2', x, y, 6.5, { 'stroke-width': 1.3 });
    lineEl(g, 's-ink2', 1.4, { x1: x, y1: y + 4, x2: x, y2: y - 1 });
    mk('path', { class: 'f-ink2', d: `M${x} ${y - 4.5} L${x + 3.2} ${y} L${x - 3.2} ${y} Z` }, g);
  };
  const H0att = (g, x, y) => rectEl(g, 'f-surface s-ink2', x - 7, y - 6, 14, 12, { rx: 2, 'stroke-width': 1.3 });

  /* fig-H0-m: follow one pulse down to the chip and the reply back up */
  addAnim('fig-H0-m', () => {
    const g = $('H0m-g'), r1 = $('H0m-r1'), r2 = $('H0m-r2');
    const DUR = [8, 6, 6.5, 9, 6.5, 8, 6.5, 6.5, 8];
    const S = stager('H0m', 9, DUR, 'H0-w');
    const CX = 400, PY = [44, 84, 124, 164, 194, 244], PW = [150, 136, 122, 108, 94, 80];
    const PCL = ['f-heat', 'f-heat', 'f-ice', 'f-ice', 'f-ice', 'f-ice'], POP = [1, 0.55, 0.45, 0.62, 0.8, 1];
    const PLAB = ['300 K · top plate', '50 K', '4 K', '0.8 K · still', '0.1 K · cold plate', '0.01 K · mixing chamber'];

    // the rack of electronics at room temperature
    txt(g, 75, 16, 'electronics rack', 'lb-xs');
    rectEl(g, 'f-panel s-ink3', 14, 28, 122, 96, { rx: 8, 'stroke-width': 1.2 });
    rectEl(g, 'f-surface s-line', 20, 34, 110, 20, { rx: 4, 'stroke-width': 1 });
    txt(g, 75, 44, 'your program', 'lb-xs');
    rectEl(g, 'f-surface s-line', 20, 60, 110, 20, { rx: 4, 'stroke-width': 1 });
    txt(g, 48, 70, 'makes pulses', 'lb-xs', 'start');
    rectEl(g, 'f-surface s-line', 20, 94, 110, 20, { rx: 4, 'stroke-width': 1 });
    txt(g, 48, 104, 'reads replies', 'lb-xs', 'start');

    // the fridge: support rods, plates warm (orange) to cold (blue), and their temperatures
    for (let i = 0; i < 5; i++) [-1, 1].forEach(sg => lineEl(g, 's-ink3', 1, { x1: CX + sg * (PW[i + 1] - 6), y1: PY[i] + 4, x2: CX + sg * (PW[i + 1] - 6), y2: PY[i + 1] - 4, opacity: 0.55 }));
    const plates = PY.map((y, i) => rectEl(g, PCL[i], CX - PW[i], y - 4, 2 * PW[i], 8, { rx: 2, 'fill-opacity': POP[i], 'stroke-width': 0 }));
    const plabs = PY.map((y, i) => txt(g, CX + PW[i] + 8, y, PLAB[i], 'lb-xs', 'start'));

    // the chip hangs below the coldest plate
    rectEl(g, 'f-metal s-ink3', 396, 248, 8, 14, { 'stroke-width': 0.8 });
    rectEl(g, 'f-sub', 378, 262, 44, 22, { rx: 3 });
    rectEl(g, 'f-metal', 384, 266, 12, 14, { rx: 1 });
    rectEl(g, 'f-metal', 404, 266, 12, 14, { rx: 1 });
    lineEl(g, 's-metal', 2, { x1: 396, y1: 273, x2: 404, y2: 273 });
    const chipRing = rectEl(g, 's-gold', 373, 258, 54, 28, { fill: 'none', 'stroke-width': 2.2, rx: 7, opacity: 0 });
    txt(g, 430, 296, 'the chip', 'lb-xs', 'start');

    // the two cables: blue goes down to the chip, gold comes back up
    const DP = H0poly([[130, 70], [150, 70], [150, 16], [440, 16], [440, 273], [422, 273]]);
    const UP = H0poly([[378, 273], [360, 273], [360, 30], [166, 30], [166, 104], [130, 104]]);
    const nbti = lineEl(g, 's-gold', 7, { x1: 360, y1: 244, x2: 360, y2: 124, 'stroke-linecap': 'round', opacity: 0 });
    pathEl(g, 's-ice', 2.2, { d: DP.d, opacity: 0.9 });
    pathEl(g, 's-gold', 2.2, { d: UP.d, opacity: 0.9 });
    // each part sits on top of the plate it is bolted to
    [114, 184, 234].forEach(y => H0att(g, 440, y));
    H0iso(g, 360, 233);
    H0amp(g, 360, 221, 6, true);
    H0amp(g, 360, 113, 8, true);
    H0amp(g, 166, 66, 7, false);

    // numbered markers, one per line of the list under the figure
    const marks = [[1, 33, 70], [2, 238, 44], [3, 462, 114], [3, 462, 184], [3, 462, 234], [4, 388, 296], [5, 412, 296], [6, 337, 227], [7, 335, 113], [8, 33, 104]].map(([n, x, y]) => H0mark(g, x, y, n));

    // gold rings around the part each step is about
    const rings = [0, 1, 2].map(() => rectEl(g, 's-gold', 0, 0, 10, 10, { fill: 'none', 'stroke-width': 2, rx: 6, opacity: 0 }));
    const RING = { 1: [[18, 57, 116, 26]], 3: [[429, 105, 22, 16], [429, 175, 22, 16], [429, 225, 22, 16]], 6: [[350, 211, 20, 30]], 7: [[350, 101, 20, 20]], 8: [[18, 91, 116, 26], [155, 54, 22, 24]] };

    // the moving things: the pulse, the reply, heat noise riding along, and the two dots of the overview
    const pk = pathEl(g, 's-ice', 2.6), pkU = pathEl(g, 's-gold', 2.6);
    const R = mul(11), noise = [];
    for (let i = 0; i < 14; i++) noise.push({ u: (R() * 2 - 1) * 34, v: (R() < 0.5 ? -1 : 1) * (5 + R() * 6.5), ph: R() * TAU, el: circ(g, 'f-heat', 0, 0, 2.3) });
    const dot0 = circ(g, 'f-ice', 0, 0, 5.5), dot1 = circ(g, 'f-gold', 0, 0, 5.5);

    // the side panel, one picture per step
    rectEl(g, 'f-panel s-line', 14, 142, 230, 160, { rx: 10, 'stroke-width': 1 });
    const IX = 129, P = [];
    const panel = title => { const q = mk('g', {}, g); txt(q, IX, 158, title, 'lb-s'); P.push(q); return q; };
    { // 0 · how to read it
      const q = panel('how to read it'), row = (y, s) => txt(q, 62, y, s, 'lb-xs', 'start');
      lineEl(q, 's-ice', 2.4, { x1: 26, y1: 180, x2: 52, y2: 180 }); row(180, 'pulse going down');
      lineEl(q, 's-gold', 2.4, { x1: 26, y1: 201, x2: 52, y2: 201 }); row(201, 'reply coming up');
      H0att(q, 39, 222); row(222, 'attenuator, lets 1% through');
      H0amp(q, 39, 244, 7, true); row(243, 'amplifier, makes it bigger');
      H0iso(q, 39, 264); row(264, 'isolator, one way only');
      H0mark(q, 39, 286, 1); row(286, 'parts match the list below');
    }
    { // 1 · the pulse
      const q = panel('the pulse'), pts = [];
      for (let x = 34; x <= 224; x += 1) { const u = x - IX; pts.push([x, 210 - 28 * Math.exp(-Math.pow(u / 52, 2)) * Math.sin(TAU * u / 14)]); }
      pathEl(q, 's-ice', 2.2, { d: pathOf(pts) });
      bracket(q, 's-ink2', 'lb-xs').set(IX - 60, IX + 60, 250, 'about 40 ns', true);
      txt(q, IX, 286, '5 GHz · 200 wiggles in 40 ns', 'lb-xs');
    }
    { // 2 · how cold it gets, on a scale where each step down is ten times colder
      const q = panel('how cold it gets');
      const Y = T => 178 + (Math.log10(300) - Math.log10(T)) * 24.5;
      lineEl(q, 's-ink3', 1.2, { x1: 44, y1: Y(300), x2: 44, y2: Y(0.01) });
      lineEl(q, 's-ink2', 1.4, { x1: 37, y1: Y(2.7), x2: 51, y2: Y(2.7) });
      [300, 50, 4, 0.8, 0.1, 0.01].forEach((T, i) => circ(q, PCL[i], 44, Y(T), 4, { 'fill-opacity': POP[i] }));
      txt(q, 58, Y(300), 'room, 300 K', 'lb-xs', 'start');
      txt(q, 58, Y(2.7), 'outer space, 2.7 K', 'lb-xs', 'start');
      txt(q, 58, Y(0.01), 'the chip, 0.01 K', 'lb-xs tc-ice', 'start');
      arrowEl(q, 'gold', 1.6, 8).set(204, Y(2.7) + 6, 204, Y(0.01) - 6);
      txt(q, 196, (Y(2.7) + Y(0.01)) / 2, '270 times colder', 'lb-xs tc-gold', 'end');
    }
    const P3rows = [];
    { // 3 · heat noise after each attenuator
      const q = panel('heat noise at 5 GHz');
      [['leaving the rack, 300 K', '1,250'], ['after the 4 K attenuator', '28.5'], ['after the 0.1 K attenuator', '0.38'], ['after the 0.01 K attenuator', '0.004']].forEach(([a, b], i) => {
        const y = 184 + i * 24;
        P3rows.push([txt(q, 26, y, a, 'lb-xs', 'start'), txt(q, 234, y, b, 'lb-m', 'end')]);
      });
      txt(q, IX, 284, 'average noise photons', 'lb-xs');
    }
    let qArrow, qVal;
    { // 4 · the qubit's arrow turns from 0 (top) to 1 (bottom)
      const q = panel('the qubit turns');
      circ(q, 'f-surface s-ink3', IX, 228, 42, { 'stroke-width': 1.2 });
      mk('ellipse', { class: 's-ink3', fill: 'none', 'stroke-width': 1, 'stroke-dasharray': '3 3', cx: IX, cy: 228, rx: 42, ry: 12 }, q);
      txt(q, IX, 178, '0', 'lb-m'); txt(q, IX, 280, '1', 'lb-m');
      qArrow = arrowEl(q, 'ice', 3, 10).set(IX, 228, IX, 194);
      txt(q, 208, 212, 'chance of 1', 'lb-xs');
      qVal = txt(q, 208, 230, '0.00', 'lb-m');
    }
    { // 5 · the resonator's dip sits a little lower or higher, depending on the qubit
      const q = panel('the resonator');
      const dip = x0 => { const pts = []; for (let x = 30; x <= 230; x += 2) pts.push([x, 184 + 62 / (1 + Math.pow((x - x0) / 7, 2))]); return pathOf(pts); };
      lineEl(q, 's-ink3', 1, { x1: 30, y1: 262, x2: 230, y2: 262 });
      pathEl(q, 's-ice', 1.6, { d: dip(159), 'stroke-dasharray': '5 4', opacity: 0.8 });
      pathEl(q, 's-gold', 2.4, { d: dip(99) });
      lineEl(q, 's-ink2', 1.2, { x1: IX, y1: 180, x2: IX, y2: 262, 'stroke-dasharray': '3 3' });
      circ(q, 'f-gold', IX, 184 + 62 / (1 + Math.pow(30 / 7, 2)), 3.5);
      txt(q, IX, 172, 'probe', 'lb-xs');
      txt(q, 99, 276, 'if 1', 'lb-xs tc-gold'); txt(q, 159, 276, 'if 0', 'lb-xs tc-ice');
      txt(q, 232, 290, 'frequency', 'lb-xs', 'end');
    }
    const P67 = [];
    let P67note;
    { // 6 and 7 · the reply grows at each amplifier
      const q = panel('the reply grows');
      [[58, 3, 'at the chip'], [IX, 8, 'quantum amp'], [200, 16, 'HEMT']].forEach(([x, a, s]) => {
        const pts = [];
        for (let u = -26; u <= 26; u += 1) pts.push([x + u, 212 - a * Math.exp(-Math.pow(u / 12, 2)) * Math.sin(TAU * u / 9)]);
        P67.push({ w: pathEl(q, 's-gold', 2.2, { d: pathOf(pts) }), t: txt(q, x, 248, s, 'lb-xs') });
      });
      P67note = txt(q, IX, 278, '', 'lb-xs');
    }
    let ansDot, ansTxt;
    { // 8 · each reply becomes one dot, and the dot's cloud says 0 or 1
      const q = panel('the answer as a dot'), Rr = mul(5);
      rectEl(q, 'f-surface s-line', 54, 168, 150, 106, { rx: 6, 'stroke-width': 1 });
      for (let i = 0; i < 24; i++) {
        circ(q, 'f-ice', 96 + 6 * gaussR(Rr), 238 + 6 * gaussR(Rr), 2.2, { opacity: 0.7 });
        circ(q, 'f-gold', 162 + 6 * gaussR(Rr), 204 + 6 * gaussR(Rr), 2.2, { opacity: 0.7 });
      }
      lineEl(q, 's-ink3', 1, { x1: 105, y1: 175, x2: 153, y2: 267, 'stroke-dasharray': '4 3' });
      txt(q, 82, 264, 'reads 0', 'lb-xs tc-ice'); txt(q, 176, 180, 'reads 1', 'lb-xs tc-gold');
      ansDot = circ(q, 'f-gold s-ink', IX, 221, 5, { 'stroke-width': 1.4 });
      ansTxt = txt(q, IX, 290, 'this shot reads 1', 'lb-xs tc-gold');
    }

    const R1 = [
      'The whole machine, from the rack of electronics to the chip at 0.01 K.',
      'The control electronics turn one gate into a microwave pulse.',
      'The dilution fridge has six plates, from 300 K down to 0.01 K.',
      'Each attenuator lets through only 1% of what goes in.',
      'The pulse reaches the chip and turns the qubit from 0 to 1.',
      'A weak probe tone bounces off the qubit’s readout resonator.',
      'An isolator and a quantum amplifier sit on the coldest plate.',
      'A superconducting cable carries the reply up to a HEMT amplifier at 4 K.',
      'Back in the rack, the reply becomes a 0 or a 1.'
    ];
    const R2 = [
      'Follow one pulse down to the chip (blue) and the qubit’s reply back up (gold). The numbers on the parts match the list below.',
      'It wiggles at 5 GHz for about 40 ns, which is about 200 wiggles. Warm noise from the cable rides along with it (orange dots).',
      'Each plate is colder than the one above. The coldest is 270 times colder than outer space, which is 2.7 K.',
      'The warm noise falls from 1,250 photons to 28.5, then 0.38, then about 0.004 at the chip. The pulse shrinks too, so the rack sends it a million times stronger.',
      'At 0.01 K heat kicks the qubit up only about 4 times in 100 billion, so the pulse is the only thing that moves it.',
      'The qubit moves the resonator’s frequency about a megahertz up or down, so the wave that comes back carries the answer in its phase.',
      'The reply is only a few photons. The isolator lets it go up and stops noise from coming down, and the amplifier makes it bigger.',
      'The niobium-titanium cable loses almost nothing on the way, and the HEMT, a transistor amplifier, makes the reply much bigger again.',
      'One more amplifier at room temperature, then the electronics read the phase and mark it as a dot. From pulse to answer takes about a microsecond.'
    ];
    const PAN = [0, 1, 2, 3, 4, 5, 6, 6, 7];
    const ampD = s => s < 456 ? 9 : s < 526 ? 6.5 : s < 576 ? 4.5 : 3;   // the pulse shrinks at each attenuator (drawn by eye)
    const nNoise = s => s < 456 ? 14 : s < 526 ? 6 : s < 576 ? 1 : 0;      // noise dots riding along with it
    const ampU = s => s < 70 ? 2 : s < 178 ? 4.5 : s < 491 ? 8 : 11;      // the reply grows at each amplifier
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, T = S.t, ph = t * 9;
        let sD = -1, aD = 0, sU = -1, aU = 0, d0 = -1, d1 = -1, hot = 0, withNoise = false;
        if (k === 0) { if (T < 3.2) d0 = T / 3.2 * DP.L; else if (T < 3.8) hot = 1; else if (T < 7) d1 = (T - 3.8) / 3.2 * UP.L; }
        else if (k === 1) { aD = 9 * clamp(T / 0.8, 0, 1); sD = lerp(10, 372, sm((T - 0.6) / 4)); withNoise = true; }
        else if (k === 2) { sD = lerp(372, 446, sm(T / 5)); aD = 9; withNoise = true; }
        else if (k === 3) { sD = lerp(446, 612, clamp(T / 7.5, 0, 1)); aD = ampD(sD); withNoise = true; }
        else if (k === 4) { if (T < 0.9) { sD = lerp(612, 633, T / 0.9); aD = 3; } hot = clamp((T - 0.6) / 0.5, 0, 1); }
        else if (k === 5) { if (T < 2.8) { sD = lerp(372, 633, T / 2.8); aD = 2.6; } else if (T < 3.6) hot = 1; else { sU = lerp(4, 40, sm((T - 3.6) / 3)); aU = 2; } }
        else if (k === 6) { sU = lerp(40, 100, sm(T / 5)); aU = ampU(sU); }
        else if (k === 7) { sU = lerp(100, 200, sm(T / 5)); aU = ampU(sU); }
        else if (k === 8 && T < 5) { sU = lerp(200, 552, sm(T / 5)); aU = ampU(sU); }

        show(pk, sD >= 0); if (sD >= 0) pk.setAttribute('d', H0packet(DP, sD, 46, aD, ph));
        show(pkU, sU >= 0); if (sU >= 0) pkU.setAttribute('d', H0packet(UP, sU, 34, aU, ph));
        const nOn = withNoise && sD >= 0 ? nNoise(sD) : 0;
        noise.forEach((n, i) => {
          const on = i < nOn && sD + n.u >= 22;
          show(n.el, on);
          if (!on) return;
          const [x, y, ux, uy] = DP.at(sD + n.u), v = n.v + 1.6 * Math.sin(t * 5 + n.ph);
          pos(n.el, x - uy * v, y + ux * v);
        });
        show(dot0, d0 >= 0); if (d0 >= 0) { const p = DP.at(d0); pos(dot0, p[0], p[1]); }
        show(dot1, d1 >= 0); if (d1 >= 0) { const p = UP.at(d1); pos(dot1, p[0], p[1]); }
        op(chipRing, k === 4 ? hot : k === 5 ? 0.45 + 0.55 * hot : k === 0 ? hot : 0);

        const rs = RING[k] || [];
        rings.forEach((r, i) => { const b = rs[i]; show(r, !!b); if (b) { setAttr(r, 'x', b[0]); setAttr(r, 'y', b[1]); setAttr(r, 'width', b[2]); setAttr(r, 'height', b[3]); op(r, 0.35 + 0.65 * S.e(0.7)); } });
        marks.forEach(m => { const on = m.n === k; setAttr(m.c, 'class', on ? 'f-gold-soft s-gold' : 'f-surface s-ink3'); setAttr(m.t, 'class', on ? 'lb-g tc-gold' : 'lb-g tc-ink3'); });
        plates.forEach((p, i) => { const on = k === 2 && T > 0.4 + i * 0.75; setAttr(p, 'class', on ? PCL[i] + ' s-gold' : PCL[i]); setAttr(p, 'stroke-width', on ? 1.8 : 0); setAttr(plabs[i], 'class', on ? 'lb-xs tc-gold' : 'lb-xs'); });
        op(nbti, k === 7 ? 0.35 * S.e(0.8) : 0);

        P.forEach((q, i) => show(q, i === PAN[k]));
        if (k === 3) {
          const got = sD < 456 ? 0 : sD < 526 ? 1 : sD < 576 ? 2 : 3;
          P3rows.forEach(([a, b], i) => { setAttr(a, 'class', i === got ? 'lb-xs tc-gold' : 'lb-xs'); setAttr(b, 'class', i === got ? 'lb-m tc-gold' : 'lb-m'); op(a, i <= got ? 1 : 0.3); op(b, i <= got ? 1 : 0.3); });
        }
        if (k === 4) {
          const th = Math.PI * sm((T - 0.8) / 2.6);
          qArrow.set(IX, 228, IX + 34 * Math.sin(th), 228 - 34 * Math.cos(th));
          setText(qVal, Math.pow(Math.sin(th / 2), 2).toFixed(2));
        }
        if (k === 6 || k === 7) {
          const lit = sU >= 178 ? 3 : sU >= 70 ? 2 : 1;
          P67.forEach((o, i) => { op(o.w, i < lit ? 1 : 0.22); op(o.t, i < lit ? 1 : 0.4); });
          setText(P67note, k === 6 ? 'isolators block noise from above' : 'the cable loses almost nothing');
        }
        if (k === 8) {
          const f = sm((T - 4.6) / 1.4);
          pos(ansDot, lerp(IX, 160, f), lerp(221, 202, f));
          op(ansDot, T > 4.6 ? 1 : 0); op(ansTxt, f);
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-H0-m": {"steps": [[159, 159], [160, 279], [280, 409], [410, 589, 2], [590, 659], [721, 879, 2], [880, 1009], [1010, 1139], [1140, 1262]], "careful": 1}
  });
})();
