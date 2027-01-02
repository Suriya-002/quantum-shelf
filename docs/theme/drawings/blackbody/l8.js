// The drawings of lesson 8, "What does temperature measure?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, axes, bracket, circ, clamp, fmt, fx, gaussR, line, lineEl, mk, mul, op, pathEl, pos, rectEl, sciN, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L8k = 1.381e-23, L8m = 4.65e-26;

  /* fig-L8-m: molecules in a box, the push on the wall and the jiggle energy */
  addAnim('fig-L8-m', () => {
    const g = $('L8m-g'), sl = $('L8m-T'), out = $('L8m-To'), r1 = $('L8m-r1'), r2 = $('L8m-r2');
    const BX0 = 40, BX1 = 400, BY0 = 40, BY1 = 230, RR = 5, NM = 40, S0 = 62;
    rectEl(g, 'f-panel s-ink3', BX0, BY0, BX1 - BX0, BY1 - BY0, { 'stroke-width': 1.5, rx: 3 });
    lineEl(g, 's-ink2', 3.5, { x1: BX1, y1: BY0, x2: BX1, y2: BY1 });
    txt(g, BX1, BY0 - 14, 'right wall', 'lb-xs');
    txt(g, (BX0 + BX1) / 2, BY1 + 18, 'molecules drawn huge and slowed way down', 'lb-xs');
    const flashes = []; for (let i = 0; i < 14; i++) flashes.push({ el: lineEl(g, 's-heat', 5, { 'stroke-linecap': 'round', opacity: 0 }), a: 0 });
    let fi = 0;
    const R = mul(808), mols = [];
    let T = Number(sl.value), Tp = T;
    const sigT = () => S0 * Math.sqrt(T / 300);
    for (let i = 0; i < NM; i++) {
      const s = sigT();
      mols.push({ x: BX0 + RR + R() * (BX1 - BX0 - 2 * RR), y: BY0 + RR + R() * (BY1 - BY0 - 2 * RR), vx: s * gaussR(R), vy: s * gaussR(R), el: circ(g, 'f-ice', 0, 0, RR) });
    }
    // two bars
    const BASE = 230, HM = 165, We = BX1 - BX0 - 2 * RR, BXS = [495, 595];
    BXS.forEach(x => rectEl(g, 'track', x - 24, BASE - 175, 48, 175, { rx: 3 }));
    const barP = rectEl(g, 'f-heat', BXS[0] - 24, BASE, 48, 0, { rx: 3 }), barE = rectEl(g, 'f-ice', BXS[1] - 24, BASE, 48, 0, { rx: 3 });
    txt(g, BXS[0], BASE + 16, 'push on the', 'lb-xs'); txt(g, BXS[0], BASE + 30, 'right wall', 'lb-xs');
    txt(g, BXS[1], BASE + 16, 'jiggle energy', 'lb-xs'); txt(g, BXS[1], BASE + 30, '½ m⟨vx²⟩', 'lb-xs');
    const P1200 = NM * S0 * S0 * 4 / We, E1200 = 0.5 * S0 * S0 * 4;
    let ema = NM * sigT() * sigT() / We, acc = 0;
    const demoList = [300, 1200, 100, 600];
    let demo = !reduceMotion, di = 0, dd = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        if (demo) { dd += dt; if (dd > 4.5) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } }
        T = Number(sl.value);
        if (T !== Tp) { const f = Math.sqrt(T / Tp); mols.forEach(m => { m.vx *= f; m.vy *= f; }); ema *= T / Tp; Tp = T; }
        acc = 0;
        mols.forEach(m => {
          m.x += m.vx * dt; m.y += m.vy * dt;
          if (m.x < BX0 + RR) { m.x = 2 * (BX0 + RR) - m.x; m.vx = Math.abs(m.vx); }
          if (m.x > BX1 - RR) { m.x = 2 * (BX1 - RR) - m.x; acc += 2 * Math.abs(m.vx); m.vx = -Math.abs(m.vx); const f = flashes[fi]; fi = (fi + 1) % flashes.length; f.a = 1; line(f.el, BX1, m.y - 7, BX1, m.y + 7); }
          if (m.y < BY0 + RR) { m.y = 2 * (BY0 + RR) - m.y; m.vy = Math.abs(m.vy); }
          if (m.y > BY1 - RR) { m.y = 2 * (BY1 - RR) - m.y; m.vy = -Math.abs(m.vy); }
        });
        if (dt > 0) ema += (acc / dt - ema) * Math.min(1, dt / 2.5);
        flashes.forEach(f => { f.a = Math.max(0, f.a - dt * 2.5); });
      },
      draw() {
        setText(out, fmt(T) + ' K');
        mols.forEach(m => pos(m.el, m.x, m.y));
        flashes.forEach(f => op(f.el, f.a));
        let e = 0; mols.forEach(m => { e += 0.5 * m.vx * m.vx; }); e /= NM;
        const hp = clamp(HM * ema / P1200, 0, 175), he = clamp(HM * e / E1200, 0, 175);
        barP.setAttribute('y', (BASE - hp).toFixed(1)); barP.setAttribute('height', hp.toFixed(1));
        barE.setAttribute('y', (BASE - he).toFixed(1)); barE.setAttribute('height', he.toFixed(1));
        setText(r1, 'T = ' + fmt(T) + ' K. Each direction of jiggling holds ½kT = ' + sciN(L8k * T / 2, 2) + ' J on average.');
        setText(r2, 'For a nitrogen molecule that means a typical left-right speed of √(kT ÷ m) = ' + Math.round(Math.sqrt(L8k * T / L8m)) + ' m/s. Hotter gas jiggles faster and pushes harder on the walls.');
      }
    };
  });

  /* fig-L8-s3: a steady push on a cart, and its speed graph */
  addAnim('fig-L8-s3', () => {
    const g = $('L8s3-g'), r1 = $('L8s3-r1'), r2 = $('L8s3-r2');
    const S = stager('L8s3', 4, [5, 4.2, 4.6, 5.4]);
    const TY = 132, X0 = 100, PXM = 90;
    lineEl(g, 's-ink3', 2, { x1: 30, y1: TY, x2: 410, y2: TY });
    for (let k = 0; k <= 3; k++) { const x = X0 + PXM * k; lineEl(g, 's-ink3', 1, { x1: x, y1: TY + 4, x2: x, y2: TY + 10 }); txt(g, x, TY + 22, k + ' m', 'lb-m'); }
    const cart = mk('g', {}, g);
    rectEl(cart, 'f-ice-soft s-ice', -26, -32, 52, 22, { 'stroke-width': 1.6, rx: 4 });
    circ(cart, 'f-ink2', -14, -6, 6); circ(cart, 'f-ink2', 14, -6, 6);
    txt(cart, 0, -21, '2 kg', 'lb-xs tc-ink');
    const push = arrowEl(g, 'heat', 3, 10), pushT = txt(g, 0, TY - 38, 'push 3 N', 'lb-xs tc-heat');
    const spd = txt(g, 0, TY - 60, '', 'lb-m tc-ice'), work = txt(g, 0, TY - 80, '', 'lb-s tc-gold');
    // speed graph
    const GX = t => 460 + t * 85, GY = v => 216 - v * 46;
    axes(g, { x0: 460, x1: 640, y0: 216, y1: 60, X: GX, Y: GY, xt: [[0, '0'], [1, '1 s'], [2, '2 s']], yt: [[0, '0'], [1.5, '1.5'], [3, '3 m/s']] });
    txt(g, 640, 244, 'time', 'lb-xs', 'end'); txt(g, 466, 52, 'speed', 'lb-xs', 'start');
    const tri = mk('path', { class: 'f-gold-soft' }, g);
    const box = mk('rect', { class: 's-gold', fill: 'none', 'stroke-width': 1.2, 'stroke-dasharray': '4 3', x: GX(0), y: GY(1.5), width: GX(2) - GX(0), height: GY(0) - GY(1.5) }, g);
    const avg = lineEl(g, 's-gold', 2, { x1: GX(0), y1: GY(1.5), x2: GX(2), y2: GY(1.5), 'stroke-dasharray': '6 4' });
    const avgT = txt(g, 580, GY(1.5) + 15, 'average 1.5 m/s', 'lb-xs tc-gold');
    const areaT = txt(g, GX(1.3), 198, 'area = 3 m', 'lb-xs tc-ink');
    const vline = pathEl(g, 's-ice', 3), vdot = circ(g, 'f-ice', 0, 0, 4.5);
    const R1 = ['A steady push of 3 N speeds up a 2 kg cart.', 'The speed grew evenly from 0 to 3 m/s.', 'Distance = average speed × time = 1.5 × 2 = 3 m.', 'Work = force × distance = 3 N × 3 m = 9 J.'];
    const R2 = ['Its speed grows by 1.5 m/s every second, so after 2 s it moves at 3 m/s. The graph draws its speed.', 'So the average speed is halfway, 3 ÷ 2 = 1.5 m/s.', 'It is also the shaded area under the speed line, which has the same area as the dashed 2 s × 1.5 m/s box.', 'And ½mv² = ½ × 2 × 3² = 9 J, the same. The work is stored in the motion.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, t = k === 0 ? Math.min(2, S.t) : 2, v = 1.5 * t, d = 0.75 * t * t, cx = X0 + PXM * d;
        cart.setAttribute('transform', `translate(${cx.toFixed(1)} ${TY})`);
        push.set(cx - 70, TY - 21, cx - 30, TY - 21); pushT.setAttribute('x', (cx - 50).toFixed(1));
        show(push.g, t < 2 || k === 0); show(pushT, t < 2 || k === 0);
        spd.setAttribute('x', cx.toFixed(1)); setText(spd, v.toFixed(1) + ' m/s');
        work.setAttribute('x', cx.toFixed(1)); setText(work, k === 3 ? '9 J of motion energy' : '');
        vline.setAttribute('d', `M${GX(0)} ${GY(0)} L${GX(t).toFixed(1)} ${GY(v).toFixed(1)}`); pos(vdot, GX(t), GY(v));
        show(avg, k >= 1); show(avgT, k >= 1); op(avg, k === 1 ? S.e(0.8) : 1);
        show(tri, k >= 2); tri.setAttribute('d', `M${GX(0)} ${GY(0)} L${GX(2)} ${GY(3)} L${GX(2)} ${GY(0)} Z`); op(tri, k === 2 ? S.e(0.8) : 1);
        show(box, k >= 2); show(areaT, k >= 2);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-s6: a ball bounces off a wall, momentum swings by 2mv */
  addAnim('fig-L8-s6', () => {
    const g = $('L8s6-g'), r1 = $('L8s6-r1'), r2 = $('L8s6-r2');
    const S = stager('L8s6', 3, [3.6, 3.6, 5.4]);
    const WX = 560, BY = 106, BRd = 14, XS = 110, XE = WX - BRd;
    rectEl(g, 'f-metal s-ink3', WX, 44, 16, 104, { 'stroke-width': 1, rx: 2 });
    txt(g, WX + 8, 32, 'wall', 'lb-xs');
    const ball = circ(g, 'f-ice', XS, BY, BRd);
    const aP = arrowEl(g, 'gold', 3, 11), aN = arrowEl(g, 'heat', 3, 11);
    const tP = txt(g, 0, BY - 48, '+m v', 'lb-s tc-gold'), tN = txt(g, 0, BY - 48, '−m v', 'lb-s tc-heat');
    const wallA = arrowEl(g, 'heat', 3, 10), wallT = txt(g, WX - 8, BY - 30, '2mv given to the wall', 'lb-xs tc-heat', 'end');
    const NY = 198, XN = 140, XP = 500, XZ = 320;
    txt(g, 40, NY, 'momentum', 'lb-xs', 'start');
    lineEl(g, 's-ink3', 1.2, { x1: XN - 24, y1: NY, x2: XP + 24, y2: NY });
    [[XN, '−mv'], [XZ, '0'], [XP, '+mv']].forEach(([x, s]) => { lineEl(g, 's-ink3', 1, { x1: x, y1: NY - 5, x2: x, y2: NY + 5 }); txt(g, x, NY + 17, s, 'lb-m'); });
    const dP = circ(g, 'f-gold', XP, NY, 6.5), dN = circ(g, 'f-heat', XN, NY, 6.5);
    const sw = bracket(g, 's-ink', 'lb-xs tc-ink');
    const R1 = ['Before the hit, the momentum is +m v.', 'After the bounce, the momentum is −m v.', 'Change = after − before = (−mv) − (+mv) = −2mv, a swing of size 2mv.'];
    const R2 = ['Momentum is mass × speed, with a direction. Toward the wall counts as plus.', 'Same speed, opposite direction, so the sign flips.', 'The wall gave the ball that change, and the ball gave the wall the same push back, 2mv toward the wall.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        let x;
        if (k === 0) x = XS + (XE - XS) * sm(S.t / 2.6);
        else if (k === 1) x = XE - (XE - XS) * sm(S.t / 2.6);
        else x = 330;
        pos(ball, x, BY);
        show(aP.g, k !== 1); show(tP, k !== 1); show(aN.g, k >= 1); show(tN, k >= 1);
        if (k === 0) { aP.set(x - 30, BY - 30, x + 30, BY - 30); tP.setAttribute('x', x.toFixed(1)); tP.setAttribute('y', BY - 48); }
        if (k === 1) { aN.set(x + 30, BY - 30, x - 30, BY - 30); tN.setAttribute('x', x.toFixed(1)); tN.setAttribute('y', BY - 48); }
        if (k === 2) {
          aP.set(x - 30, BY - 30, x + 30, BY - 30); tP.setAttribute('x', (x - 64).toFixed(1)); tP.setAttribute('y', BY - 30);
          aN.set(x + 30, BY + 30, x - 30, BY + 30); tN.setAttribute('x', (x + 64).toFixed(1)); tN.setAttribute('y', BY + 30);
        }
        show(wallA.g, k === 2); show(wallT, k === 2); if (k === 2) wallA.set(WX - 50, BY, WX - 4, BY);
        op(dP, k === 1 ? 0.35 : 1); show(dN, k >= 1);
        show(sw.g, k === 2); if (k === 2) sw.set(XN, XP, NY - 15, 'swing = 2mv');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-s8: one molecule's hits make a staircase of momentum; its slope is the average force */
  addAnim('fig-L8-s8', () => {
    const g = $('L8s8-g'), r1 = $('L8s8-r1'), r2 = $('L8s8-r2');
    const S = stager('L8s8', 4, [10, 5.5, 5.5, 6.5]);
    const BL = 60, BR = 400, BY0 = 36, BY1 = 90, MY = 63, MR = 7;
    rectEl(g, 'f-panel s-ink3', BL, BY0, BR - BL, BY1 - BY0, { 'stroke-width': 1.2 });
    lineEl(g, 's-ink2', 3.5, { x1: BR, y1: BY0, x2: BR, y2: BY1 });
    txt(g, (BL + BR) / 2, 22, 'walls L apart, one molecule', 'lb-xs'); txt(g, BR, 22, 'right wall', 'lb-xs');
    const flash = rectEl(g, 'f-heat', BR - 3, BY0, 6, BY1 - BY0, { opacity: 0 });
    const mol = circ(g, 'f-ice', BL + MR, MY, MR);
    const GX = c => 80 + c * 54, GY = p => 246 - p * 24;
    lineEl(g, 's-ink3', 1, { x1: 80, y1: 246, x2: 630, y2: 246 }); lineEl(g, 's-ink3', 1, { x1: 80, y1: 246, x2: 80, y2: 116 });
    txt(g, 630, 260, 'time', 'lb-xs', 'end'); txt(g, 86, 110, 'momentum given to the right wall', 'lb-xs', 'start');
    const stair = pathEl(g, 's-heat', 2.6);
    const riser = lineEl(g, 's-gold', 5, { x1: GX(5), y1: GY(2), x2: GX(5), y2: GY(3), 'stroke-linecap': 'round' });
    const runB = bracket(g, 's-ink2', 'lb-xs tc-ink');
    const riseT = txt(g, GX(5) + 8, (GY(2) + GY(3)) / 2, '2m vx', 'lb-xs tc-gold', 'start');
    const avg = lineEl(g, 's-ink', 1.6, { x1: GX(0), y1: GY(0), x2: GX(10), y2: GY(5), 'stroke-dasharray': '7 5' });
    const avgT = txt(g, 236, 168, 'average force = slope', 'lb-xs tc-ink', 'end');
    let tau = 0, fl = 0;
    const hitsIn = c => [1, 3, 5, 7, 9].filter(h => h <= c);
    const stairD = c => { let d = `M${GX(0)} ${GY(0)}`, p = 0; hitsIn(c).forEach(h => { d += ` L${GX(h).toFixed(1)} ${GY(p)} L${GX(h).toFixed(1)} ${GY(p + 1)}`; p++; }); return d + ` L${GX(c).toFixed(1)} ${GY(p)}`; };
    const R1 = ['One molecule bounces between the walls.', 'Hits come every 2L ÷ vx seconds.', 'Each step is 2m vx tall.', 'Average force = rise ÷ run = 2m vx ÷ (2L ÷ vx) = m vx² ÷ L.'];
    const R2 = ['Each hit on the right wall adds a step of momentum to the wall.', 'Between hits the molecule flies to the far wall and back, a distance of 2L.', 'That is the momentum swing of one bounce, from step 6.', 'The dashed line has the staircase’s average slope. A steady push with that slope gives the wall the same momentum.'];
    return {
      step(dt) {
        const before = Math.floor((tau + 1) / 2);
        tau += dt; S.step(dt);
        if (Math.floor((tau + 1) / 2) !== before) fl = 1;
        fl = Math.max(0, fl - dt * 3);
      },
      draw() {
        const k = S.k, ph = tau % 2, W = BR - BL - 2 * MR;
        const x = ph < 1 ? BL + MR + W * ph : BR - MR - W * (ph - 1);
        pos(mol, x, MY); op(flash, fl);
        const c = k === 0 && S.t < 10 ? tau % 10 : 10;
        stair.setAttribute('d', stairD(c));
        show(runB.g, k === 1); if (k === 1) runB.set(GX(3), GX(5), GY(2) + 10, '2L ÷ vx', true);
        show(riser, k === 2); show(riseT, k === 2);
        show(avg, k === 3); show(avgT, k === 3);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-e1: kT at 300 K and at 6000 K */
  addAnim('fig-L8-e1', () => {
    const g = $('L8e1-g'), r1 = $('L8e1-r1'), r2 = $('L8e1-r2');
    const S = stager('L8e1', 4, [4.2, 4.6, 4.6, 5.2], 'L8-ex1-w');
    const BY0 = 56, BY1 = 214, R = mul(51), MRd = 4.5;
    const boxes = [{ x0: 40, x1: 220, T: 300, label: 'room, 300 K', cls: 'f-ice' }, { x0: 240, x1: 420, T: 6000, label: 'hot gas, 6,000 K', cls: 'f-heat' }];
    boxes.forEach(b => {
      rectEl(g, 'f-panel s-ink3', b.x0, BY0, b.x1 - b.x0, BY1 - BY0, { 'stroke-width': 1.2, rx: 3 });
      txt(g, (b.x0 + b.x1) / 2, BY0 - 16, b.label, 'lb');
      const s = 22 * Math.sqrt(b.T / 300);
      b.mols = [];
      for (let i = 0; i < 14; i++) b.mols.push({ x: b.x0 + 10 + R() * (b.x1 - b.x0 - 20), y: BY0 + 10 + R() * (BY1 - BY0 - 20), vx: s * gaussR(R), vy: s * gaussR(R), el: circ(g, b.cls, 0, 0, MRd) });
    });
    const BASE = 226, HMAX = 168, bx = [500, 600];
    lineEl(g, 's-ink3', 1, { x1: 456, y1: BASE, x2: 650, y2: BASE });
    const bars = [rectEl(g, 'f-ice', bx[0] - 22, BASE, 44, 0), rectEl(g, 'f-heat', bx[1] - 22, BASE, 44, 0)];
    txt(g, bx[0], BASE + 14, '300 K', 'lb-m'); txt(g, bx[1], BASE + 14, '6,000 K', 'lb-m');
    const hs = [HMAX / 20, HMAX];
    const vl = [txt(g, bx[0], BASE - hs[0] - 12, '4.14 × 10⁻²¹ J', 'lb-xs tc-ink'), txt(g, bx[1], BASE - hs[1] - 12, '8.29 × 10⁻²⁰ J', 'lb-xs tc-ink')];
    const ra = arrowEl(g, 'gold', 2, 9), rt = txt(g, 520, 122, '20 ×', 'lb-s tc-gold', 'end');
    const R1 = ['Two gases, one at room temperature and one as hot as the Sun’s surface.', 'At 300 K, kT = 1.381 × 10⁻²³ × 300 = 4.14 × 10⁻²¹ J.', 'At 6,000 K, kT = 1.381 × 10⁻²³ × 6,000 = 8.29 × 10⁻²⁰ J.', '8.29 × 10⁻²⁰ ÷ (4.14 × 10⁻²¹) = 20.'];
    const R2 = ['kT gives the energy scale of each one’s jiggling.', 'The blue bar shows this energy.', 'The hot molecules move √20 = 4.5 times faster.', 'kT grows in step with T, so 20 times the temperature means 20 times the jiggle energy.'];
    return {
      step(dt) {
        S.step(dt);
        boxes.forEach(b => b.mols.forEach(m => {
          m.x += m.vx * dt; m.y += m.vy * dt;
          if (m.x < b.x0 + MRd) { m.x = 2 * (b.x0 + MRd) - m.x; m.vx = Math.abs(m.vx); }
          if (m.x > b.x1 - MRd) { m.x = 2 * (b.x1 - MRd) - m.x; m.vx = -Math.abs(m.vx); }
          if (m.y < BY0 + MRd) { m.y = 2 * (BY0 + MRd) - m.y; m.vy = Math.abs(m.vy); }
          if (m.y > BY1 - MRd) { m.y = 2 * (BY1 - MRd) - m.y; m.vy = -Math.abs(m.vy); }
        }));
      },
      draw() {
        const k = S.k;
        boxes.forEach(b => b.mols.forEach(m => pos(m.el, m.x, m.y)));
        [0, 1].forEach(i => {
          const f = k > i + 1 ? 1 : k === i + 1 ? S.e(1.2) : 0, h = hs[i] * f;
          bars[i].setAttribute('y', (BASE - h).toFixed(1)); bars[i].setAttribute('height', h.toFixed(1));
          op(vl[i], f); vl[i].setAttribute('y', (BASE - h - 12).toFixed(1));
        });
        show(ra.g, k === 3); show(rt, k === 3);
        if (k === 3) ra.set(bx[0] + 30, BASE - hs[0] - 26, bx[0] + 30 + 44 * S.e(1), BASE - hs[0] - 26 - 126 * S.e(1));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-e2: how fast a nitrogen molecule flies */
  addAnim('fig-L8-e2', () => {
    const g = $('L8e2-g'), r1 = $('L8e2-r1'), r2 = $('L8e2-r2');
    const S = stager('L8e2', 5, [4.2, 4.4, 4.8, 5.4, 6], 'L8-ex2-w');
    const BX0 = 40, BX1 = 290, BY0 = 50, BY1 = 220, MR = 9;
    rectEl(g, 'f-panel s-ink3', BX0, BY0, BX1 - BX0, BY1 - BY0, { 'stroke-width': 1.2, rx: 3 });
    txt(g, (BX0 + BX1) / 2, BY0 - 16, 'one nitrogen molecule at 300 K', 'lb');
    const mol = mk('g', {}, g); circ(mol, 'f-ice', -5, 0, 7); circ(mol, 'f-ice', 5, 0, 7);
    let mx = 120, my = 120, mvx = 150, mvy = 96;
    const P = [0, 1, 2, 3, 4].map(() => mk('g', {}, g));
    txt(P[0], 330, 92, 'mass m = 4.65 × 10⁻²⁶ kg', 'lb', 'start');
    txt(P[0], 330, 122, 'temperature T = 300 K', 'lb', 'start');
    txt(P[0], 330, 152, 'kT = 4.14 × 10⁻²¹ J', 'lb', 'start');
    txt(P[1], 330, 96, 'from step 12, m⟨vx²⟩ = kT, so', 'lb', 'start');
    txt(P[1], 330, 132, '⟨vx²⟩ = kT ÷ m', 'lb-mth', 'start');
    txt(P[2], 330, 100, '⟨vx²⟩ = 4.14 × 10⁻²¹ ÷ (4.65 × 10⁻²⁶)', 'lb', 'start');
    txt(P[2], 330, 136, '= 89,000 m²/s²', 'lb-s tc-gold', 'start');
    const RX = v => 340 + v, RY = 150;
    lineEl(P[3], 's-ink3', 1.4, { x1: RX(0), y1: RY, x2: RX(300), y2: RY });
    [0, 100, 200, 300].forEach(v => { lineEl(P[3], 's-ink3', 1, { x1: RX(v), y1: RY - 5, x2: RX(v), y2: RY + 5 }); txt(P[3], RX(v), RY + 17, v + ' m', 'lb-m'); });
    txt(P[3], RX(150), 200, 'distance covered in one second', 'lb-xs');
    const rmol = mk('g', {}, P[3]); circ(rmol, 'f-ice', -4, 0, 5); circ(rmol, 'f-ice', 4, 0, 5);
    const rlab = txt(P[3], 0, RY - 22, '', 'lb-s tc-gold');
    const cube = P[4];
    const A = [380, 212], B = [480, 212], C = [480, 112], D = [380, 112], o = [60, -40];
    const sh = p => [p[0] + o[0], p[1] + o[1]];
    [[A, B], [B, C], [C, D], [D, A], [sh(A), sh(B)], [sh(B), sh(C)], [sh(C), sh(D)], [sh(D), sh(A)], [A, sh(A)], [B, sh(B)], [C, sh(C)], [D, sh(D)]].forEach(([p, q], i) => lineEl(cube, i >= 4 && i <= 8 && i !== 8 ? 's-line' : 's-ink3', 1.2, { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }));
    lineEl(cube, 's-ice', 3, { x1: A[0], y1: A[1], x2: B[0], y2: B[1] }); lineEl(cube, 's-ice', 3, { x1: B[0], y1: B[1], x2: sh(B)[0], y2: sh(B)[1] }); lineEl(cube, 's-ice', 3, { x1: sh(B)[0], y1: sh(B)[1], x2: sh(C)[0], y2: sh(C)[1] });
    txt(cube, (A[0] + B[0]) / 2, A[1] + 14, '298', 'lb-m tc-ice'); txt(cube, (B[0] + sh(B)[0]) / 2 + 12, (B[1] + sh(B)[1]) / 2 + 8, '298', 'lb-m tc-ice', 'start'); txt(cube, sh(B)[0] + 8, (sh(B)[1] + sh(C)[1]) / 2, '298', 'lb-m tc-ice', 'start');
    const diag = arrowEl(cube, 'gold', 3, 11); diag.set(A[0], A[1], sh(C)[0], sh(C)[1]);
    txt(cube, sh(C)[0] + 8, sh(C)[1] - 6, '517 m/s', 'lb-s tc-gold', 'start');
    const R1 = ['One nitrogen molecule, m = 4.65 × 10⁻²⁶ kg, in air at 300 K.', '⟨vx²⟩ = kT ÷ m.', '⟨vx²⟩ = 4.14 × 10⁻²¹ ÷ (4.65 × 10⁻²⁶) = 89,000 m²/s².', '√89,000 = 298 m/s, the typical left-right speed.', '⟨v²⟩ = 3 × 89,000 = 267,000, so √267,000 = 517 m/s.'];
    const R2 = ['How fast does it fly? Follow the working below, one line at a time.', 'Divide both sides of m⟨vx²⟩ = kT by m.', 'Divide the fronts and subtract the powers of ten. 4.14 ÷ 4.65 = 0.89, and 10⁻²¹ ÷ 10⁻²⁶ = 10⁵.', 'In one second the molecule could cover 298 m, if it never hit anything.', 'Three equal parts of 298 m/s, along three directions at right angles, add up along the diagonal of a cube.'];
    return {
      step(dt) {
        S.step(dt);
        mx += mvx * dt; my += mvy * dt;
        if (mx < BX0 + MR + 5) { mx = BX0 + MR + 5; mvx = Math.abs(mvx); }
        if (mx > BX1 - MR - 5) { mx = BX1 - MR - 5; mvx = -Math.abs(mvx); }
        if (my < BY0 + MR) { my = BY0 + MR; mvy = Math.abs(mvy); }
        if (my > BY1 - MR) { my = BY1 - MR; mvy = -Math.abs(mvy); }
      },
      draw() {
        const k = S.k;
        mol.setAttribute('transform', `translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${(Math.atan2(mvy, mvx) * 180 / Math.PI).toFixed(0)})`);
        P.forEach((p, i) => { show(p, i === k); op(p, i === k ? S.e(0.7) : 0); });
        if (k === 3) { const d = 298 * S.e(2.6); rmol.setAttribute('transform', `translate(${RX(d).toFixed(1)} ${RY})`); rlab.setAttribute('x', RX(d).toFixed(1)); setText(rlab, Math.round(d) + ' m'); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L8-e3: how many molecules are in a cubic meter of air */
  addAnim('fig-L8-e3', () => {
    const g = $('L8e3-g'), r1 = $('L8e3-r1'), r2 = $('L8e3-r2');
    const S = stager('L8e3', 5, [4.2, 4.2, 4, 4.8, 5.6], 'L8-ex3-w');
    const R = mul(303);
    mk('polygon', { class: 'f-panel s-ice', 'stroke-width': 1.2, points: '60,80 100,50 250,50 210,80' }, g);
    mk('polygon', { class: 'f-panel s-ice', 'stroke-width': 1.2, points: '210,80 250,50 250,200 210,230' }, g);
    rectEl(g, 'f-ice-soft s-ice', 60, 80, 150, 150, { 'stroke-width': 1.4 });
    txt(g, 135, 248, '1 m³ of air', 'lb');
    const dots = []; for (let i = 0; i < 110; i++) dots.push({ x: 66 + R() * 138, y: 86 + R() * 138, el: circ(g, 'f-ice-strong', 0, 0, 1.8) });
    const corner = rectEl(g, 's-heat', 199, 219, 8, 8, { fill: 'none', 'stroke-width': 1.6 });
    const fx = [txt(g, 345, 74, 'n = P ÷ kT', 'lb-mth'), txt(g, 345, 104, 'kT = 4.14 × 10⁻²¹ J', 'lb'), txt(g, 345, 134, 'n = 2.45 × 10²⁵ per m³', 'lb-s tc-gold')];
    const small = mk('g', {}, g);
    lineEl(small, 's-ink3', 1, { x1: 207, y1: 219, x2: 500, y2: 120, 'stroke-dasharray': '4 4' });
    lineEl(small, 's-ink3', 1, { x1: 207, y1: 227, x2: 500, y2: 180, 'stroke-dasharray': '4 4' });
    mk('polygon', { class: 'f-panel s-heat', 'stroke-width': 1.2, points: '500,120 516,108 576,108 560,120' }, small);
    mk('polygon', { class: 'f-panel s-heat', 'stroke-width': 1.2, points: '560,120 576,108 576,168 560,180' }, small);
    rectEl(small, 'f-heat-soft s-heat', 500, 120, 60, 60, { 'stroke-width': 1.4 });
    const sd = []; for (let i = 0; i < 24; i++) sd.push({ x: 504 + R() * 52, y: 124 + R() * 52, el: circ(small, 'f-heat', 0, 0, 1.8) });
    txt(small, 538, 198, '1 cm³, a sugar cube', 'lb');
    txt(small, 538, 218, '2.45 × 10¹⁹ molecules', 'lb-s tc-gold');
    const R1 = ['One cubic meter of air at 300 K and normal pressure.', 'From P = nkT, the number per m³ is n = P ÷ kT.', 'At 300 K, kT = 4.14 × 10⁻²¹ J.', 'n = 101,325 ÷ (4.14 × 10⁻²¹) = 2.45 × 10²⁵ per m³.', 'A sugar cube, 1 cm³ = 10⁻⁶ m³, holds 2.45 × 10¹⁹.'];
    const R2 = ['How many molecules are inside? The gas law knows.', 'Divide both sides of the gas law by kT.', 'From step 15.', 'That is 2.45 with the decimal point moved 25 places to the right.', 'Each cm³ is a millionth of a m³, so it holds a millionth as many molecules.'];
    let t = 0;
    return {
      step(dt) { S.step(dt); t += dt; },
      draw() {
        const k = S.k;
        dots.forEach((d, i) => pos(d.el, d.x + 2.2 * Math.sin(3.1 * t + i), d.y + 2.2 * Math.cos(2.7 * t + 1.7 * i)));
        sd.forEach((d, i) => pos(d.el, d.x + 1.6 * Math.sin(3.4 * t + i), d.y + 1.6 * Math.cos(2.9 * t + 1.3 * i)));
        fx.forEach((e, i) => op(e, k > i + 1 ? 1 : k === i + 1 ? S.e(0.7) : 0));
        show(small, k === 4); op(small, k === 4 ? S.e(0.9) : 0); show(corner, k === 4);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L8-m": {"steps": [[0, 0], [0, 90], [90, 180], [180, 270], [270, 361]]},
    "fig-L8-s3": {"steps": [[99, 99], [100, 117], [184, 201], [276, 277]]},
    "fig-L8-s6": {"steps": [[71, 71], [72, 125], [144, 145]]},
    "fig-L8-s8": {"steps": [[199, 199], [200, 309], [310, 419], [420, 549]]},
    "fig-L8-e1": {"steps": [[83, 83], [84, 175], [176, 267], [268, 371]]},
    "fig-L8-e2": {"steps": [[83, 83], [84, 171], [172, 267], [268, 375], [376, 495]]},
    "fig-L8-e3": {"steps": [[83, 83], [84, 167], [168, 247], [248, 343], [344, 455]]}
  });
})();
