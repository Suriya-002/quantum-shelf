// The drawings of lesson 2, "The dilution fridge". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, TAU, arrowEl, axes, bracket, circ, clamp, clear, fmt, lerp, line, lineEl, mk, mul, op, pathClip, pathEl, pathOf, pos, rectEl, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a temperature as text: whole kelvin above 10 K, two decimals above 1 K, three below
  const L2fT = T => (T >= 10 ? String(Math.round(T)) : T >= 1 ? T.toFixed(2) : T.toFixed(3)) + ' K';
  const L2lg = (T, hi, lo, a, b) => a + (Math.log10(hi) - Math.log10(T)) / (Math.log10(hi) - Math.log10(lo)) * (b - a);
  // a vertical bracket at x from y1 to y2, label on the right
  const L2vbr = (g, cls, tcls) => {
    const gr = mk('g', {}, g);
    const p = mk('path', { class: cls, fill: 'none', 'stroke-width': 1.6 }, gr);
    const t = txt(gr, 0, 0, '', tcls, 'start');
    return { g: gr, t, set(x, y1, y2, s) { p.setAttribute('d', `M${x - 6} ${y1.toFixed(1)} H${x} V${y2.toFixed(1)} H${x - 6}`); t.setAttribute('x', x + 8); t.setAttribute('y', ((y1 + y2) / 2).toFixed(1)); setText(t, s); return this; } };
  };

  /* fig-L2-m: a cutaway fridge and a 24 hour cooldown */
  addAnim('fig-L2-m', () => {
    const g = $('L2m-g'), r1 = $('L2m-r1'), r2 = $('L2m-r2');
    const PL = [
      { nm: '50 K plate', y: 66, x0: 40, x1: 220, c: 'heat', end: 35 },
      { nm: '4 K plate', y: 110, x0: 50, x1: 210, c: 'gold', end: 2.85 },
      { nm: 'still', y: 154, x0: 60, x1: 200, c: 'green', end: 0.882, tau: 8.3, fin: 22.4 },
      { nm: 'cold plate', y: 196, x0: 70, x1: 190, c: 'violet', end: 0.082, tau: 8.6, fin: 23.1 },
      { nm: 'mixing chamber', y: 236, x0: 80, x1: 180, c: 'ice', end: 0.006, tau: 8.9, fin: 23.7 }
    ];
    // the cutaway
    rectEl(g, 'f-ink3', 30, 22, 200, 8, { rx: 2 });
    txt(g, 238, 18, 'room temperature', 'lb-xs', 'start'); txt(g, 238, 34, '300 K', 'lb-m', 'start');
    [[30, 22, 40, 66], [230, 22, 220, 66], [40, 66, 50, 110], [220, 66, 210, 110], [50, 110, 60, 154], [210, 110, 200, 154], [60, 154, 70, 196], [200, 154, 190, 196], [70, 196, 80, 236], [190, 196, 180, 236]].forEach(([a, b, c, d]) => lineEl(g, 's-ink3', 1.2, { x1: a + 4 * Math.sign(c - a || 1), y1: b + 8, x2: c + 4 * Math.sign(c - a || 1), y2: d, opacity: 0.6 }));
    rectEl(g, 'f-metal s-ink3', 168, 30, 12, 80, { rx: 3, 'stroke-width': 1 });
    txt(g, 174, 14, 'pulse tube', 'lb-xs tc-ink3');
    pathEl(g, 's-gold', 1.6, { d: 'M96 30 V150 M96 158 V232', 'stroke-dasharray': '4 3', opacity: 0.8 });
    rectEl(g, 'f-gold-soft s-gold', 86, 142, 22, 12, { rx: 3, 'stroke-width': 1 });
    rectEl(g, 'f-gold-soft s-gold', 112, 224, 30, 12, { rx: 3, 'stroke-width': 1 });
    rectEl(g, 'f-ink s-ink', 118, 246, 24, 16, { rx: 2 });
    txt(g, 130, 276, 'the chip', 'lb-xs');
    PL.forEach(p => {
      p.rect = rectEl(g, 'f-' + p.c, p.x0, p.y, p.x1 - p.x0, 8, { rx: 2 });
      txt(g, 238, p.y - 4, p.nm, 'lb-xs', 'start');
      p.lab = txt(g, 238, p.y + 12, '', 'lb-m tc-' + p.c, 'start');
    });
    // the chart
    const X = t => 404 + t / 24 * 252, Y = T => L2lg(T, 300, 0.004, 24, 246);
    axes(g, { x0: 404, x1: 656, y0: 246, y1: 24, X, Y, xt: [[0, '0'], [6, '6'], [12, '12'], [18, '18'], [24, '24 h']], yt: [[300, '300 K'], [10, '10 K'], [1, '1 K'], [0.1, '0.1 K'], [0.01, '0.01 K']] });
    txt(g, 530, 284, 'hours since the pulse tube was switched on', 'lb-xs');
    const now = lineEl(g, 's-ink3', 1, { y1: 24, y2: 246, 'stroke-dasharray': '3 4' });
    PL.forEach(p => { p.path = pathEl(g, 's-' + p.c, 2.4); p.dot = circ(g, 'f-' + p.c, 0, 0, 4.5); });
    // the cooldown, in hours (a sketch whose times follow Bluefors and the Aalto LD manual)
    const lowT = (t, tau) => 2.85 + 297.15 * Math.exp(-Math.pow(t / tau, 1.5));
    const temp = (p, t) => {
      if (p.c === 'heat') return 35 + 265 * Math.exp(-t / 2.6);
      if (p.c === 'gold') return 2.85 + 297.15 * Math.exp(-Math.pow(t / 3.6, 1.6));
      if (t <= 20) return lowT(t, p.tau);
      const a = Math.log10(lowT(20, p.tau)), b = Math.log10(p.end);
      return Math.pow(10, lerp(a, b, sm((t - 20) / (p.fin - 20))));
    };
    const HPS = 1 / 1.1, HOLD = 6;
    let t = 0;
    $('L2m-run').addEventListener('click', () => { t = 0; });
    $('L2m-end').addEventListener('click', () => { t = 24; });
    return {
      step(dt) { t += dt * HPS; if (t > 24 + HOLD * HPS) t = 0; },
      draw() {
        const h = Math.min(24, t);
        PL.forEach(p => {
          const T = temp(p, h);
          setText(p.lab, L2fT(T));
          const pts = []; for (let s = 0; s <= h + 1e-9; s += 0.2) pts.push([X(s), Y(temp(p, s))]);
          pts.push([X(h), Y(T)]);
          p.path.setAttribute('d', pathOf(pts));
          pos(p.dot, X(h), Y(T));
        });
        line(now, X(h), 24, X(h), 246);
        const T = PL.map(p => temp(p, h)), H = Math.floor(h);
        if (h < 0.5) { setText(r1, 'Hour 0. Every plate starts at room temperature, about 300 K.'); setText(r2, 'The pulse tube is switched on and starts to cool the top two plates.'); }
        else if (h < 12) { setText(r1, 'Hour ' + H + '. The pulse tube cools the top two plates.'); setText(r2, 'The 50 K plate is at ' + L2fT(T[0]) + ' and the 4 K plate at ' + L2fT(T[1]) + '. The plates below are linked to the 4 K plate by heat switches, links that carry heat only while switched on, so they follow more slowly.'); }
        else if (h < 20) { setText(r1, 'Hour ' + H + '. The top plates are nearly cold, and the lower plates follow.'); setText(r2, 'The still is at ' + L2fT(T[2]) + '. Heat switches carry heat up to the 4 K plate more and more slowly as everything gets colder.'); }
        else if (h < 24) { setText(r1, 'Hour ' + H + '. The helium mixture is condensed and starts to go round.'); setText(r2, 'Dilution takes over. The mixing chamber is at ' + L2fT(T[4]) + ' and falling fast.'); }
        else { setText(r1, 'Hour 24. Cold. The bottom plate is at 0.006 K, which is 6 mK.'); setText(r2, 'These are the readings one real fridge reached, 35 K, 2.85 K, 0.882 K, 0.082 K and 0.006 K. An empty Bluefors LD fridge gets to 10 mK in under 24 hours.'); }
      }
    };
  });

  /* fig-L2-s1: each way of cooling works over a range */
  addAnim('fig-L2-s1', () => {
    const g = $('L2s1-g'), r1 = $('L2s1-r1'), r2 = $('L2s1-r2');
    const S = stager('L2s1', 5, [4.4, 5, 5, 5, 6]);
    const X = T => L2lg(T, 300, 0.001, 40, 640), AY = 232;
    lineEl(g, 's-ink3', 1.2, { x1: 40, y1: AY, x2: 640, y2: AY });
    [[300, '300 K'], [10, '10 K'], [1, '1 K'], [0.1, '0.1 K'], [0.01, '0.01 K'], [0.001, '0.001 K']].forEach(([T, s]) => { lineEl(g, 's-ink3', 1, { x1: X(T), y1: AY - 4, x2: X(T), y2: AY + 4 }); txt(g, X(T), AY + 16, s, 'lb-m'); });
    lineEl(g, 's-ice', 1.6, { x1: X(0.01), y1: 40, x2: X(0.01), y2: AY, 'stroke-dasharray': '5 4' });
    txt(g, X(0.01), 30, 'the chip, 0.01 K', 'lb-xs tc-ice');
    const B = [
      { a: 300, b: 3, y: 64, c: 'heat', nm: 'pulse tube, gas spreading out', end: 'about 3 K', ex: 'start' },
      { a: 4.2, b: 1.3, y: 110, c: 'gold', nm: 'evaporating helium-4', end: '1.3 K', ex: 'start' },
      { a: 3.2, b: 0.2, y: 156, c: 'violet', nm: 'evaporating helium-3', end: 'about 0.2 K', ex: 'start' },
      { a: 0.87, b: 0.002, y: 202, c: 'green', nm: 'dilution, helium-3 into helium-4', end: '2 mK', ex: 'start' }
    ].map(o => {
      const gr = mk('g', {}, g), x0 = X(o.a), x1 = X(o.b);
      o.r = rectEl(gr, 'f-' + o.c, x0, o.y - 9, x1 - x0, 18, { rx: 9, opacity: 0.85 });
      txt(gr, x0, o.y - 22, o.nm, 'lb-xs tc-ink', 'start');
      txt(gr, o.ex === 'start' ? x1 + 8 : x1, o.ex === 'start' ? o.y : o.y - 22, o.end, 'lb-m', o.ex);
      o.g = gr; o.x0 = x0; o.x1 = x1;
      return o;
    });
    const R1 = ['From room temperature to the chip is a long way down.', 'A pulse tube gets to about 3 K.', 'Pumping on liquid helium-4 gets to about 1.3 K.', 'Pumping on liquid helium-3 gets to about 0.2 K.', 'Dilution keeps going, past the chip’s 0.01 K.'];
    const R2 = ['300 K to 0.01 K is a drop of 30,000 times. On this log scale every tenfold drop takes the same distance.', 'It squeezes helium gas and lets it spread out, and spreading gas cools. Below about 3 K it can’t cool any further.', 'Evaporation cools, yet below about 1.3 K almost no atoms can escape the liquid any more (step 2).', 'Helium-3 escapes more easily than helium-4, so it gets colder. It runs out in the same way, only lower down.', 'It works from about 0.87 K down to about 2 mK in practice. Of these four, it is the only way that reaches the chip.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        B.forEach((o, i) => {
          const on = k > i, cur = k === i + 1;
          show(o.g, on);
          if (on) { const f = cur ? S.e(0.6) : 1; o.r.setAttribute('width', Math.max(1, (o.x1 - o.x0) * f).toFixed(1)); op(o.g, cur ? Math.min(1, S.e(0.6) + 0.2) : 0.75); }
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-s4: helium-3 crossing into helium-4 and taking heat with it */
  addAnim('fig-L2-s4', () => {
    const g = $('L2s4-g'), r1 = $('L2s4-r1'), r2 = $('L2s4-r2');
    const S = stager('L2s4', 5, [5, 6, 6, 6, 7]);
    const CX0 = 60, CX1 = 300, CY0 = 100, CB = 146, CY1 = 224;
    rectEl(g, 'f-gold-soft', CX0, CY0, CX1 - CX0, CB - CY0);
    rectEl(g, 'f-ice-soft', CX0, CB, CX1 - CX0, CY1 - CB);
    rectEl(g, 's-ink2', CX0, CY0, CX1 - CX0, CY1 - CY0, { fill: 'none', 'stroke-width': 2, rx: 4 });
    lineEl(g, 's-ink3', 1.4, { x1: CX0, y1: CB, x2: CX1, y2: CB, 'stroke-dasharray': '5 4' });
    rectEl(g, 'f-ice', CX0 - 10, 228, CX1 - CX0 + 20, 8, { rx: 2 });
    txt(g, 180, 252, 'the bottom plate', 'lb-xs');
    txt(g, 180, 88, 'mixing chamber', 'lb-s');
    txt(g, 310, 112, 'rich in helium-3', 'lb-xs tc-gold', 'start');
    txt(g, 310, 160, 'mostly helium-4,', 'lb-xs tc-ice', 'start'); txt(g, 310, 176, 'with 6.6% helium-3', 'lb-xs tc-ice', 'start');
    // still
    const SX0 = 440, SX1 = 560, SY0 = 60, SY1 = 110, SL = 88;
    rectEl(g, 'f-ice-soft', SX0, SL, SX1 - SX0, SY1 - SL);
    rectEl(g, 's-ink2', SX0, SY0, SX1 - SX0, SY1 - SY0, { fill: 'none', 'stroke-width': 2, rx: 4 });
    txt(g, 500, 126, 'the still, about 0.8 K', 'lb-xs');
    // tubes
    const sup = 'M300 206 H424 V100 H440', ret = 'M30 14 V124 H60', pump = 'M500 60 V14';
    pathEl(g, 's-ink3', 5, { d: sup, opacity: 0.35 }); pathEl(g, 's-ink3', 5, { d: ret, opacity: 0.35 }); pathEl(g, 's-ink3', 5, { d: pump, opacity: 0.35 });
    txt(g, 508, 22, 'to the pumps', 'lb-xs', 'start'); txt(g, 40, 22, 'back from the pumps', 'lb-xs', 'start');
    const R = mul(21);
    const top = [], bot = [], he3 = [];
    for (let i = 0; i < 38; i++) top.push({ x: CX0 + 10 + R() * (CX1 - CX0 - 20), y: CY0 + 8 + R() * (CB - CY0 - 16), p: R() * TAU, el: circ(g, 'f-gold', 0, 0, 3.6) });
    for (let i = 0; i < 56; i++) bot.push({ x: CX0 + 10 + R() * (CX1 - CX0 - 20), y: CB + 8 + R() * (CY1 - CB - 16), p: R() * TAU, el: circ(g, 'f-ice', 0, 0, 3.6) });
    for (let i = 0; i < 4; i++) he3.push({ x: CX0 + 20 + R() * 200, y: CB + 14 + R() * 60, p: R() * TAU, el: circ(g, 'f-gold', 0, 0, 3.6) });
    for (let i = 0; i < 4; i++) circ(g, 'f-gold', SX0 + 14 + i * 28, SL + 11, 3.6);
    const cross = circ(g, 'f-gold s-ink', 0, 0, 5, { 'stroke-width': 1.2 }), heat = [circ(g, 'f-heat', 0, 0, 4), circ(g, 'f-heat', 0, 0, 4)];
    const flowS = [0, 1, 2, 3, 4].map(() => circ(g, 'f-gold', 0, 0, 3.4)), flowR = [0, 1, 2, 3, 4].map(() => circ(g, 'f-gold', 0, 0, 3.4)), flowP = [0, 1, 2].map(() => circ(g, 'f-gold', 0, 0, 3.4));
    const cnt = txt(g, 500, 160, '', 'lb-m tc-ink');
    // a point a fraction u along a path given as corner points
    const along = (pts, u) => { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } let d = u * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const f = d / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } d -= seg[i]; } return pts[pts.length - 1]; };
    const SUP = [[300, 206], [424, 206], [424, 100], [440, 100]], RET = [[30, 14], [30, 124], [60, 124]], PUMP = [[500, 86], [500, 14]];
    const R1 = ['Two liquids in the mixing chamber.', 'A helium-3 atom crosses down into the helium-4.', 'The still takes helium-3 away from the bottom liquid.', 'The pumped helium-3 comes back to the top liquid.', 'Round and round, the crossing never stops.'];
    const R2 = ['The top one is rich in helium-3 (gold). The bottom one is mostly helium-4 (blue) with 6.6% helium-3 dissolved in it.', 'As it crosses the dashed boundary it soaks up a little heat (orange) from the chamber walls and the bottom plate. That is the cooling.', 'The bottom liquid flows up a tube to the still. There helium-3 boils off far more easily than helium-4, and the pump pulls it away.', 'On its way back it is cooled by each plate it passes, and then it rejoins the top liquid, ready to cross again.', 'Cooling power = atoms crossing each second × heat taken by each one. The pump keeps the first number steady.'];
    let t = 0, n = 0, lastC = 0;
    return {
      step(dt) { S.step(dt); t += dt; },
      draw() {
        const k = S.k;
        const jig = (o, cls) => pos(o.el, o.x + 2.2 * Math.sin(t * 3 + o.p), o.y + 2.2 * Math.cos(t * 2.6 + o.p * 1.3));
        top.forEach(jig); bot.forEach(jig); he3.forEach(jig);
        const cyc = 2.6, u = (t % cyc) / cyc, crossing = k >= 1;
        show(cross, crossing); heat.forEach(h => show(h, crossing && u > 0.25 && u < 0.75));
        if (crossing) {
          const cx = 180 + 30 * Math.sin(Math.floor(t / cyc) * 2.1), cy = lerp(CB - 26, CB + 30, sm(u * 1.3));
          pos(cross, cx, cy);
          const hu = clamp((u - 0.25) / 0.5, 0, 1);
          pos(heat[0], lerp(CX0 + 4, cx - 6, hu), lerp(CB + 40, cy, hu)); pos(heat[1], lerp(cx + 30, cx + 6, hu), lerp(232, cy + 4, hu));
          const c = Math.floor(t / cyc); if (c !== lastC) { lastC = c; n += 1; }
        }
        const fl = (arr, pts, on, sp) => arr.forEach((d, i) => { show(d, on); if (on) { const p = along(pts, ((t * sp + i / arr.length) % 1)); pos(d, p[0], p[1]); } });
        fl(flowS, SUP, k >= 2, 0.18); fl(flowP, PUMP, k >= 2, 0.35); fl(flowR, RET, k >= 3, 0.22);
        setText(cnt, k === 4 ? n + ' crossings so far' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-s8: only atoms near the top of the pile can take heat */
  addAnim('fig-L2-s8', () => {
    const g = $('L2s8-g'), sl = $('L2s8-T'), out = $('L2s8-To'), r1 = $('L2s8-r1'), r2 = $('L2s8-r2');
    const RY = r => 250 - r * 11.6, LX0 = 110, LX1 = 290, TOPR = 13;
    const band = rectEl(g, 'f-heat-soft', LX0 - 14, RY(TOPR), LX1 - LX0 + 28, 10, { rx: 4 });
    for (let r = 0; r <= 18; r++) lineEl(g, r <= TOPR ? 's-ink3' : 's-line', 1.2, { x1: LX0, y1: RY(r), x2: LX1, y2: RY(r) });
    txt(g, LX0 - 22, RY(0), 'bottom', 'lb-xs', 'end');
    txt(g, LX0 - 22, RY(TOPR), 'top of the pile', 'lb-xs', 'end');
    const kbr = L2vbr(g, 's-heat', 'lb-mth');
    const at = [];
    for (let r = 0; r <= TOPR; r++) for (let j = 0; j < 2; j++) at.push({ r, x: LX0 + 70 + j * 40, y: RY(r) - 5, jump: 0, to: r, el: circ(g, 'f-gold', LX0 + 70 + j * 40, RY(r) - 5, 4.4) });
    const RX = 410;
    const t1 = txt(g, RX, 50, '', 'lb-s', 'start'), t2 = txt(g, RX, 76, '', 'lb-m', 'start'), t3 = txt(g, RX, 100, '', 'lb-m', 'start');
    txt(g, RX, 136, 'heat held, in steps of', 'lb-xs tc-ink', 'start'); txt(g, RX, 152, '(share) × kT ∝ T²', 'lb-xs tc-ink', 'start');
    const hb = [1, 2, 3, 4].map(T => { const x = RX + 10 + (T - 1) * 54, h = T * T * 4.6; const r = rectEl(g, 'f-gold-soft s-gold', x, 250 - h, 30, h, { 'stroke-width': 1.2 }); txt(g, x + 15, 262, 'T = ' + T, 'lb-xs'); const v = txt(g, x + 15, 250 - h - 9, String(T * T), 'lb-m'); return { r, v }; });
    const R = mul(3);
    let demo = !reduceMotion, dd = 0, tick = 0, ran = false;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        ran = true;
        const T = Number(sl.value);
        tick += dt;
        if (tick > 0.32) { tick = 0; at.forEach(a => { if (a.r > TOPR - T && R() < 0.35) a.to = a.to === a.r ? TOPR + 1 + Math.floor(R() * T) : a.r; if (a.r <= TOPR - T) a.to = a.r; }); }
        at.forEach(a => { a.y += (RY(a.to) - 5 - a.y) * Math.min(1, dt * 10); });
        if (demo) { dd += dt; if (dd > 4.2) { dd = 0; sl.value = String(Number(sl.value) % 4 + 1); } }
      },
      draw() {
        const T = Number(sl.value), act = 2 * T;
        if (!ran) at.forEach(a => { a.to = a.r; a.y = RY(a.r) - 5; });
        ran = false;
        setText(out, T + (T === 1 ? ' unit' : ' units'));
        band.setAttribute('y', RY(TOPR + T) - 4); band.setAttribute('height', (RY(TOPR - T + 0.5) - RY(TOPR + T) + 4).toFixed(1));
        kbr.set(LX1 + 22, RY(TOPR + 0.5), RY(TOPR - T + 0.5), 'kT');
        at.forEach(a => { pos(a.el, a.x, a.y); setAttr(a.el, 'class', a.r > TOPR - T ? 'f-heat' : 'f-gold'); });
        setText(t1, 'temperature ' + T + (T === 1 ? ' unit' : ' units'));
        setText(t2, act + ' of 28 atoms can take heat');
        setText(t3, 'share = ' + act + ' ÷ 28 = ' + (act / 28).toFixed(2));
        hb.forEach((b, i) => { setAttr(b.r, 'class', i + 1 === T ? 'f-gold s-gold' : 'f-gold-soft s-gold'); });
        setText(r1, 'At ' + T + (T === 1 ? ' unit' : ' units') + ' of temperature, ' + act + ' of the 28 atoms can take heat.');
        setText(r2, 'Atoms deep in the pile can’t move, because every rung near them is full. Only those inside the orange band at the top can jump, and the heat held is ' + (T * T === 1 ? 'the starting amount, 1 step.' : T * T + ' times what it is at 1 unit.'));
      }
    };
  });

  /* fig-L2-s13: the T squared curve, halving and zooming */
  addAnim('fig-L2-s13', () => {
    const g = $('L2s13-g'), r1 = $('L2s13-r1'), r2 = $('L2s13-r2');
    const S = stager('L2s13', 5, [4.4, 4.4, 6, 6.4, 6]);
    const X0 = 90, X1 = 620, Y0 = 236, Y1 = 30;
    const ax = mk('g', {}, g), curve = pathEl(g, 's-ice', 3);
    const pts = [[100, 450, 'f-gold'], [50, 112.5, 'f-gold'], [20, 18, 'f-gold'], [20, 14, 'f-green']].map(([T, P, c]) => ({ T, P, el: circ(g, c + ' s-ink', 0, 0, 6, { 'stroke-width': 1 }), lab: txt(g, 0, 0, '', 'lb-m', 'start') }));
    const aT = arrowEl(g, 'heat', 1.8, 8), aP = arrowEl(g, 'heat', 1.8, 8), tT = txt(g, 0, 0, 'T ÷ 2', 'lb-m tc-heat'), tP = txt(g, 0, 0, 'P ÷ 4', 'lb-m tc-heat', 'start');
    const note = txt(g, 355, 18, '', 'lb-xs tc-ink');
    let zLast = -1;
    const drawAxes = z => {
      clear(ax);
      const tm = 110 / z, pm = 500 / (z * z), X = T => X0 + T / tm * (X1 - X0), Y = P => Y0 - P / pm * (Y0 - Y1);
      const nice = z > 4.99 || z < 1.01;
      const xt = nice ? [0, 1, 2, 3, 4, 5].map(i => [20 * i / z, String(+(20 * i / z).toFixed(2))]) : [], yt = nice ? [0, 1, 2, 3, 4, 5].map(i => [100 * i / (z * z), String(+(100 * i / (z * z)).toFixed(2))]) : [];
      axes(ax, { x0: X0, x1: X1, y0: Y0, y1: Y1, X, Y, xt, yt, xl: 'plate temperature T in mK', yl: 'cooling power P in µW', ylx: X0 + 8, yly: Y1 + 2 });
      return { X, Y, tm, pm };
    };
    let A = drawAxes(1);
    const R1 = ['The square rule as a curve.', '450 µW at 100 mK.', '50 mK gives 450 × (½)² = 112.5 µW.', '20 mK gives 450 × (0.2)² = 18 µW.', 'Bluefors guarantees more than 14 µW at 20 mK.'];
    const R2 = ['This fridge gives 450 µW at 100 mK. Rule (9) gives every other point on the curve.', 'Start from one point we know.', 'Half the temperature leaves a quarter of the cooling, 450 ÷ 4 = 112.5.', 'Zoom in 5 times on T and 25 times on P, and the curve looks exactly the same. That is what P ∝ T² means. Five times colder leaves a twenty-fifth.', 'A real fridge sits a little under the rule at the very bottom, at least 14 ÷ 18 = 78% of it.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, z = k < 3 ? 1 : k === 3 ? lerp(1, 5, S.e(0.7)) : 5;
        if (Math.abs(z - zLast) > 1e-6) { A = drawAxes(z); zLast = z; }
        const c = []; for (let i = 0; i <= 120; i++) { const T = A.tm * i / 120; c.push([A.X(T), A.Y(450 * (T / 100) * (T / 100))]); }
        curve.setAttribute('d', pathClip(c, Y1 - 2, Y0));
        const vis = [k >= 1 && k < 3, k === 2, k >= 3, k === 4];
        pts.forEach((p, i) => {
          const on = vis[i] && p.T <= A.tm * 1.001;
          show(p.el, on); show(p.lab, on);
          if (on) {
            const px = A.X(p.T), py = A.Y(p.P), right = px > 420;
            pos(p.el, px, py);
            const lx = i === 3 ? px : right ? px - 12 : px + 12, ly = i === 3 ? py + 18 : right ? py - 12 : py + 14;
            p.lab.setAttribute('x', lx.toFixed(1)); p.lab.setAttribute('y', ly.toFixed(1)); setAttr(p.lab, 'text-anchor', i === 3 ? 'middle' : right ? 'end' : 'start');
            setText(p.lab, i === 3 ? 'real, over 14 µW' : p.P + ' µW at ' + p.T + ' mK');
          }
        });
        const hv = k === 2;
        [aT.g, aP.g, tT, tP].forEach(el => show(el, hv));
        if (hv) {
          const e = S.e(0.7), xa = A.X(100), xb = A.X(50), ya = A.Y(450), yb = A.Y(112.5);
          aT.set(xa - 8, ya + 26, lerp(xa - 8, xb + 8, e), ya + 26); tT.setAttribute('x', ((xa + xb) / 2).toFixed(1)); tT.setAttribute('y', (ya + 40).toFixed(1));
          aP.set(xb + 20, ya, xb + 20, lerp(ya, yb - 8, e)); tP.setAttribute('x', (xb + 28).toFixed(1)); tP.setAttribute('y', ((ya + yb) / 2).toFixed(1));
        }
        setText(note, k >= 3 ? 'zoomed in, 5 times on T and 25 times on P' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-e1: 270 times colder than outer space */
  addAnim('fig-L2-e1', () => {
    const g = $('L2e1-g'), r1 = $('L2e1-r1'), r2 = $('L2e1-r2');
    const S = stager('L2e1', 6, [4.4, 4.8, 4, 5.2, 6, 6.4], 'L2-ex1-w');
    const Y = T => L2lg(T, 300, 0.01, 34, 236), AX = 96;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(300), x2: AX, y2: Y(0.01) });
    [[300, '300 K'], [10, '10 K'], [1, '1 K'], [0.1, '0.1 K'], [0.01, '0.01 K']].forEach(([T, s]) => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(T), x2: AX, y2: Y(T) }); txt(g, AX - 9, Y(T), s, 'lb-m', 'end'); });
    const mkM = (T, s, c) => { const gr = mk('g', {}, g); circ(gr, 'f-' + c, AX, Y(T), 6); txt(gr, AX + 14, Y(T), s, 'lb-xs tc-' + c, 'start'); return gr; };
    const mRoom = mkM(300, 'a room, 300 K', 'heat'), mSpace = mkM(2.7, 'outer space, 2.7 K', 'violet'), mPlate = mkM(0.01, 'the bottom plate, 0.01 K', 'ice');
    const R = mul(9), stars = mk('g', {}, g);
    for (let i = 0; i < 14; i++) circ(stars, 'f-violet', 230 + R() * 100, Y(2.7) - 26 + R() * 52, 1 + R() * 1.4);
    const br = L2vbr(g, 's-gold', 'lb-m tc-gold');
    const BX = 400;
    const kb = mk('g', {}, g);
    txt(kb, BX, 64, 'a heat kick kT', 'lb-s', 'start');
    const bS = rectEl(kb, 'f-violet', BX, 84, 1, 16, { rx: 2 }), bP = rectEl(kb, 'f-ice', BX, 124, 1, 16, { rx: 1 });
    const lS = txt(kb, BX, 112, 'in space, 3.73 × 10⁻²³ J', 'lb-xs', 'start'), lP = txt(kb, BX, 152, 'on the plate, 1.38 × 10⁻²⁵ J', 'lb-xs', 'start');
    const q = mk('g', {}, g);
    txt(q, BX, 186, 'a 5 GHz qubit', 'lb-s', 'start');
    txt(q, BX, 210, 'in space, kick ratio 0.91', 'lb-m tc-heat', 'start'); txt(q, BX, 232, 'on the plate, 3.8 × 10⁻¹¹', 'lb-m tc-green', 'start');
    const R1 = ['Outer space at 2.7 K, and the bottom plate at 0.01 K.', 'Space far from stars is at 2.725 K, about 2.7 K.', 'The bottom plate is at 0.01 K.', '2.7 ÷ 0.01 = 2.7 × 100 = 270.', 'kT in space ÷ kT on the plate = 3.73 × 10⁻²³ ÷ 1.38 × 10⁻²⁵ = 270 ✔', 'In space, x = 0.048 × 5 ÷ 2.7 = 0.089 and the kick ratio is 0.91.'];
    const R2 = ['How many times colder is the plate? Follow the working below, one line at a time.', 'It is filled with a faint glow left over from the Big Bang.', 'That is a hundredth of a kelvin, 10 mK.', 'Dividing by 0.01 is the same as multiplying by 100.', 'Heat kicks shrink in step with the temperature, so the plate’s kicks are 270 times smaller.', 'A qubit in deep space would be in 1 almost half the time. The fridge has to make a cold that nature doesn’t have.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.6);
        op(mRoom, 1); op(mSpace, k >= 1 ? 1 : 0.3); op(mPlate, k >= 2 ? 1 : 0.3);
        show(stars, k >= 1); op(stars, k === 1 ? e : 0.6);
        show(br.g, k >= 3); if (k >= 3) { br.set(AX + 150, Y(2.7), lerp(Y(2.7), Y(0.01), k === 3 ? e : 1), k === 3 && e < 0.95 ? '' : '270 times colder'); }
        show(kb, k >= 4); if (k >= 4) { const f = k === 4 ? e : 1; bS.setAttribute('width', (1 + 240 * f).toFixed(1)); bP.setAttribute('width', (1 + 240 / 270 * f).toFixed(1)); op(lS, f); op(lP, f); }
        show(q, k === 5); op(q, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-e2: squaring as an area, (1/5)² = 1/25 */
  addAnim('fig-L2-e2', () => {
    const g = $('L2e2-g'), r1 = $('L2e2-r1'), r2 = $('L2e2-r2');
    const S = stager('L2e2', 6, [4.4, 5, 5, 4.8, 5.6, 5.6], 'L2-ex2-w');
    const SX = 70, SY = 40, SD = 200, C = SD / 5;
    rectEl(g, 'f-ice-soft s-ice', SX, SY, SD, SD, { 'stroke-width': 2 });
    txt(g, SX + SD / 2, SY - 14, '450 µW at 100 mK', 'lb-s');
    const grid = mk('g', {}, g);
    for (let i = 1; i < 5; i++) { lineEl(grid, 's-ice', 1, { x1: SX + i * C, y1: SY, x2: SX + i * C, y2: SY + SD, opacity: 0.6 }); lineEl(grid, 's-ice', 1, { x1: SX, y1: SY + i * C, x2: SX + SD, y2: SY + i * C, opacity: 0.6 }); }
    const cell = rectEl(g, 'f-gold s-gold', SX, SY + SD - C, C, C, { 'stroke-width': 2 });
    const real = rectEl(g, 'f-green', SX + 2, SY + SD - 2 - C * Math.sqrt(0.78) + 0, C * Math.sqrt(0.78) - 2, C * Math.sqrt(0.78) - 2);
    const bx = bracket(g, 's-heat', 'lb-xs tc-heat'), by = L2vbr(g, 's-heat', 'lb-xs tc-heat');
    const RX = 330;
    const w1 = txt(g, RX, 70, '', 'lb-xl', 'start'), w2 = txt(g, RX, 104, '', 'lb-m', 'start'), w3 = txt(g, RX, 136, '', 'lb-xs tc-ink', 'start');
    const W1 = ['', '20 ÷ 100 = 0.2', '0.2² = 0.04', '450 × 0.04 = 18 µW', 'real, more than 14 µW', 'T ÷ 5, P ÷ 25'];
    const W2 = ['', 'one fifth of each side', 'one cell of 25', 'the gold cell', '14 ÷ 18 = 0.78', 'five times colder'];
    const W3 = ['', '', '5 × 5 = 25 cells in the big square', '', 'the green patch is 78% of the cell', 'leaves a twenty-fifth of the cooling'];
    const R1 = ['450 µW at 100 mK. What is left at 20 mK?', 'The temperature ratio is 20 ÷ 100 = 0.2, one fifth.', '0.2² = 0.2 × 0.2 = 0.04, one twenty-fifth.', 'P(20 mK) = 450 µW × 0.04 = 18 µW.', 'Bluefors guarantees more than 14 µW, and 14 ÷ 18 = 0.78.', 'Five times colder leaves a twenty-fifth.'];
    const R2 = ['The big square stands for the 450 µW. Follow the working below, one line at a time.', 'Shrink both sides of the square to a fifth, because P goes as T × T.', 'A square with sides a fifth as long is one cell of a 5 by 5 grid, a twenty-fifth of the area.', 'That one gold cell is the cooling left at 20 mK, 450 ÷ 25 = 18 µW.', 'The real fridge gives at least 78% of the rule, the green patch inside the gold cell.', 'So going from 100 mK to 20 mK costs about 96% of the cooling power.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        show(bx.g, k === 1); show(by.g, k === 1);
        if (k === 1) { bx.set(SX, SX + C, SY + SD + 10, '÷ 5', true); by.set(SX + SD + 12, SY + SD - C, SY + SD, '÷ 5'); op(bx.g, e); op(by.g, e); }
        show(grid, k >= 2); op(grid, k === 2 ? e : 1);
        show(cell, k >= 1); op(cell, k === 1 ? e : 1);
        show(real, k >= 4); op(real, k === 4 ? e : 1);
        [w1, w2, w3].forEach(w => op(w, k ? S.e(0.9) : 0));
        setText(w1, W1[k]); setText(w2, W2[k]); setText(w3, W3[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L2-e3: the heat budgets of the bottom plate and the cold plate */
  addAnim('fig-L2-e3', () => {
    const g = $('L2e3-g'), r1 = $('L2e3-r1'), r2 = $('L2e3-r2');
    const S = stager('L2e3', 6, [4.4, 6, 6, 5.6, 6.4, 6.4], 'L2-ex3-w');
    const BX = 170, BW = 440;
    const mkBar = (y, nm, bud) => {
      txt(g, BX - 12, y - 8, nm, 'lb-xs', 'end'); txt(g, BX - 12, y + 8, bud, 'lb-m', 'end');
      rectEl(g, 'f-panel s-ink3', BX, y - 14, BW, 28, { rx: 4, 'stroke-width': 1.2 });
      const a = rectEl(g, 'f-heat', BX, y - 14, 1, 28, { rx: 4 }), b = rectEl(g, 'f-gold', BX, y - 14, 1, 28);
      const lab = txt(g, BX + BW + 8, y, '', 'lb-xs', 'start');
      return { a, b, lab };
    };
    const MX = mkBar(86, 'bottom plate', '19 µW'), CP = mkBar(156, 'cold plate', '200 µW');
    const cnt = txt(g, 390, 36, '', 'lb-xl');
    const leg = mk('g', {}, g);
    rectEl(leg, 'f-heat', BX, 184, 12, 12, { rx: 2 }); txt(leg, BX + 18, 190, 'heat leaking down the lines', 'lb-xs', 'start');
    rectEl(leg, 'f-gold', BX + 210, 184, 12, 12, { rx: 2 }); txt(leg, BX + 228, 190, 'heat left by the pulses', 'lb-xs', 'start');
    const q = mk('g', {}, g);
    for (let i = 0; i < 50; i++) rectEl(q, 'f-ice', BX + (i % 25) * 17.6, 206 + Math.floor(i / 25) * 17, 12, 12, { rx: 2 });
    txt(q, BX - 12, 222, '50 qubits', 'lb-xs', 'end');
    const set = (B, frac, pulse) => { const w = Math.min(1, frac) * BW; B.a.setAttribute('width', Math.max(1, w).toFixed(1)); const pw = Math.min(1 - Math.min(1, frac), pulse || 0) * BW; B.b.setAttribute('x', (BX + w).toFixed(1)); B.b.setAttribute('width', Math.max(0.01, pw).toFixed(1)); show(B.b, !!pulse); };
    const R1 = ['Two plates, two heat budgets.', 'Bottom plate, 19 ÷ 0.013 = 1,462 lines.', 'Cold plate, 200 ÷ 0.4 = 500 lines.', 'The cold plate runs out first, at about 500 lines.', 'A 50-qubit chip needs 124 lines.', '124 ÷ 50 = 2.48, about 2.5 lines per qubit.'];
    const R2 = ['Every line spends a little of each budget. Follow the working below, one line at a time.', 'Each line leaks 0.013 µW into the bottom plate, so 1,462 lines would fill its 19 µW.', 'Each line leaks 0.4 µW into the cold plate, so its 200 µW is full at 500 lines.', 'At 500 lines the bottom plate has used only 500 × 0.013 = 6.5 µW, about a third of its budget.', 'Leaks (orange) are about half of it, because many lines leak less than a pulse line, and the heat of the pulses (gold) is the other half. Together they use about 30% of each plate, leaving room to spare.', 'The team judged that this fridge could serve about 150 qubits with three times as many lines fitted in.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.7);
        let n = 0;
        if (k === 1) { n = Math.round(1462 * e); set(MX, n * 0.013 / 19); set(CP, 0); setText(MX.lab, n * 0.013 / 19 > 0.999 ? 'full' : ''); setText(CP.lab, ''); }
        else if (k === 2) { n = Math.round(500 * e); set(MX, 0); set(CP, n * 0.4 / 200); setText(MX.lab, ''); setText(CP.lab, n >= 500 ? 'full' : ''); }
        else if (k === 3) { n = 500; set(MX, 6.5 / 19); set(CP, 1); setText(MX.lab, '34%'); setText(CP.lab, 'full'); }
        else if (k >= 4) { n = 124; set(MX, 0.15, 0.15); set(CP, 0.15, 0.15); setText(MX.lab, 'about 30%'); setText(CP.lab, 'about 30%'); }
        else { set(MX, 0); set(CP, 0); setText(MX.lab, ''); setText(CP.lab, ''); }
        setText(cnt, k ? fmt(n) + ' lines' : '');
        show(q, k === 5); op(q, S.e(0.7));
        show(leg, k >= 1); op(leg, k >= 4 ? 1 : 0.6);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L2-m": {"steps": [[8, 8], [8, 248, 2], [248, 424], [424, 480], [480, 528]], "acts": [{"press": "L2m-run", "at": 0}], "pace": 60, "live": 34},
    "fig-L2-s1": {"steps": [[87, 87], [88, 101], [188, 201], [288, 301], [389, 402]]},
    "fig-L2-s4": {"steps": [[99, 99], [100, 219], [220, 339], [340, 459], [460, 599]], "careful": 1},
    "fig-L2-s8": {"steps": [[0, 0], [0, 80], [80, 160], [160, 260]], "acts": [{"turn": "L2s8-T", "at": 0, "to": 1, "goal": 1.0}, {"turn": "L2s8-T", "at": 81, "to": 92, "goal": 2.0}, {"turn": "L2s8-T", "at": 161, "to": 176, "goal": 4.0}]},
    "fig-L2-s13": {"steps": [[87, 87], [88, 89], [176, 191], [296, 311], [424, 426]]},
    "fig-L2-e1": {"steps": [[87, 87], [88, 101], [184, 197], [264, 277], [369, 382], [489, 502]]},
    "fig-L2-e2": {"steps": [[87, 87], [88, 113], [188, 213], [288, 307], [385, 410], [497, 516]]},
    "fig-L2-e3": {"steps": [[87, 87], [88, 103], [208, 223], [328, 343], [441, 456], [569, 584]]}
  });
})();
