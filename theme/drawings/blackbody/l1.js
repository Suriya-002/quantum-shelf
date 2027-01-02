// The drawings of lesson 1, "What is a blackbody?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, arrowEl, bbColor, circ, clamp, fmt, lerp, line, lineEl, mk, mul, num, op, pathEl, pathOf, pos, pressed, rectEl, rgbCss, setAttr, setText, show, sig, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // glow color and strength of a blackbody at temperature T (strength 0 = no visible glow, 1 = full)
  const L1glow = (T, soft) => { const c = bbColor(T); const a = soft ? clamp((c.lum + 0.8) / 3, 0.12, 1) : clamp((c.lum + 0.5) / 3.5, 0, 1); return { css: rgbCss(c.rgb, 1), a }; };
  const L1name = T => T < 798 ? 'no glow you can see' : T < 880 ? 'a faint dull red' : T < 1050 ? 'dark red' : T < 1250 ? 'bright red' : T < 1600 ? 'orange' : T < 2300 ? 'yellow-orange' : T < 3500 ? 'yellowish white' : T < 5000 ? 'warm white' : 'white';
  const L1C = T => fmt(T - 273.15);
  // a box with a small hole in its left wall; returns the inner rectangle
  const L1box = (g, x0, y0, x1, y1, w, holeY, holeH) => {
    rectEl(g, 'f-panel', x0, y0, x1 - x0, y1 - y0);
    rectEl(g, 'f-sub', x0 - w, y0 - w, x1 - x0 + 2 * w, w);
    rectEl(g, 'f-sub', x0 - w, y1, x1 - x0 + 2 * w, w);
    rectEl(g, 'f-sub', x1, y0, w, y1 - y0);
    rectEl(g, 'f-sub', x0 - w, y0, w, holeY - holeH / 2 - y0);
    rectEl(g, 'f-sub', x0 - w, holeY + holeH / 2, w, y1 - holeY - holeH / 2);
  };
  // reflect a ray around inside a rectangle; returns the points, starting at (x, y)
  const L1trace = (x, y, dx, dy, n, X0, X1, Y0, Y1) => {
    const pts = [[x, y]]; const L = Math.hypot(dx, dy); dx /= L; dy /= L;
    for (let k = 0; k < n; k++) {
      const tx = dx > 0 ? (X1 - x) / dx : dx < 0 ? (X0 - x) / dx : Infinity, ty = dy > 0 ? (Y1 - y) / dy : dy < 0 ? (Y0 - y) / dy : Infinity;
      const t = Math.min(tx, ty); x += dx * t; y += dy * t; pts.push([x, y]);
      if (tx < ty) dx = -dx; else dy = -dy;
    }
    return pts;
  };
  // where a pulse is after travelling distance d along a polyline; returns [x, y, segment index]
  const L1along = (pts, d) => {
    for (let i = 1; i < pts.length; i++) {
      const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (d <= L) { const f = d / L; return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f), i - 1]; }
      d -= L;
    }
    const p = pts[pts.length - 1]; return [p[0], p[1], pts.length - 2];
  };
  const L1len = pts => { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; };
  const L1pct = v => (v >= 0.1 ? String(sig(100 * v, 3)) : v >= 0.001 ? String(sig(100 * v, 3)) : String(sig(100 * v, 2))) + '%';

  /* fig-L1-m: heat a poker and watch its glow */
  addAnim('fig-L1-m', () => {
    const g = $('L1m-g'), sl = $('L1m-t'), out = $('L1m-to'), r1 = $('L1m-r1'), r2 = $('L1m-r2');
    const T0 = 300, T1 = 3000, XA = 60, XB = 620, X = T => XA + (T - T0) / (T1 - T0) * (XB - XA);
    // infrared shimmer lines above the rod
    const waves = [];
    for (let i = 0; i < 6; i++) waves.push(pathEl(g, 's-heat', 1.6, { opacity: 0 }));
    const halo = rectEl(g, '', 140, 86, 470, 46, { rx: 22, opacity: 0 });
    rectEl(g, 'f-gold-soft s-gold', 56, 96, 92, 28, { rx: 9, 'stroke-width': 1.5 });
    rectEl(g, 'f-sub', 146, 103, 458, 14, { rx: 4 });
    const glow = rectEl(g, '', 146, 103, 458, 14, { rx: 4, opacity: 0 });
    txt(g, 102, 140, 'handle', 'lb-xs');
    // glow color ruler
    rectEl(g, 'f-sub', XA, 168, XB - XA, 16, { rx: 3 });
    for (let T = T0; T < T1; T += 20) { const c = L1glow(T + 10); if (c.a > 0.01) rectEl(g, '', X(T), 168, X(T + 20) - X(T) + 0.6, 16, { fill: c.css, opacity: c.a.toFixed(3) }); }
    [[300, '300 K'], [1000, '1,000'], [1500, '1,500'], [2000, '2,000'], [2500, '2,500'], [3000, '3,000 K']].forEach(([T, s]) => { lineEl(g, 's-ink3', 1, { x1: X(T), y1: 184, x2: X(T), y2: 189 }); txt(g, X(T), 200, s, 'lb-m'); });
    [[798, 'Draper point 798 K'], [2800, 'bulb filament near 2,800 K']].forEach(([T, s]) => { lineEl(g, 's-gold', 1.4, { x1: X(T), y1: 186, x2: X(T), y2: 214, 'stroke-dasharray': '2 2' }); txt(g, X(T), 226, s, 'lb-xs tc-gold'); });
    txt(g, (XA + XB) / 2, 248, 'the strip shows the glow color at every temperature', 'lb-xs');
    const ptr = mk('path', { class: 'f-ink' }, g);
    let t = 0, demo = !reduceMotion;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { t += dt; if (demo) { const T = T0 + (T1 - T0) * 0.5 * (1 - Math.cos(TAU * t / 24)); sl.value = String(10 * Math.round(T / 10)); } },
      draw() {
        const T = Number(sl.value), c = L1glow(T);
        setText(out, fmt(T) + ' K');
        setAttr(glow, 'fill', c.css); op(glow, c.a);
        setAttr(halo, 'fill', c.css); op(halo, c.a * 0.3);
        const ir = clamp((T - 360) / 500, 0, 1) * 0.65;
        waves.forEach((w, i) => { const x = 190 + i * 72, pts = []; for (let k = 0; k <= 24; k++) { const y = 92 - k * 2.2; pts.push([x + 4 * Math.sin(k * 0.7 - t * 5 + i), y]); } w.setAttribute('d', pathOf(pts)); op(w, ir * (0.55 + 0.45 * Math.sin(t * 2 + i))); });
        const px = X(T);
        ptr.setAttribute('d', `M${px.toFixed(1)} 166 L${(px - 6).toFixed(1)} 155 L${(px + 6).toFixed(1)} 155 Z`);
        const nm = L1name(T);
        setText(r1, fmt(T) + ' K, which is ' + L1C(T) + ' °C. ' + (T < 798 ? 'No glow you can see.' : 'It glows ' + nm + '.'));
        setText(r2, T < 798 ? 'It still gives out infrared, which you can feel as heat. A visible glow starts near 798 K, the Draper point.' : 'Iron, brick and pottery all glow about this color at this temperature.');
      }
    };
  });

  /* fig-L1-s2: light hitting a surface is absorbed or reflected */
  addAnim('fig-L1-s2', () => {
    const g = $('L1s2-g'), sl = $('L1s2-a'), out = $('L1s2-ao'), r1 = $('L1s2-r1'), r2 = $('L1s2-r2');
    const SX = 470;
    rectEl(g, 'f-metal s-ink3', SX, 30, 40, 180, { 'stroke-width': 1 });
    const dark = rectEl(g, 'f-sub', SX, 30, 40, 180, { opacity: 0.7 });
    txt(g, SX + 20, 20, 'surface', 'lb-xs');
    txt(g, SX + 20, 224, 'absorbed light warms it', 'lb-xs');
    txt(g, 40, 30, 'incoming light', 'lb-xs tc-ice', 'start');
    txt(g, 40, 222, 'reflected light', 'lb-xs tc-ice', 'start');
    arrowEl(g, 'ice', 1.6, 8).set(130, 30, 175, 36);
    arrowEl(g, 'ice', 1.6, 8).set(175, 216, 128, 222);
    const cA = txt(g, 530, 100, '', 'lb-m', 'start'), cB = txt(g, 530, 120, '', 'lb-m tc-heat', 'start'), cC = txt(g, 530, 140, '', 'lb-m tc-ice', 'start');
    const pool = [];
    for (let i = 0; i < 14; i++) pool.push({ dot: circ(g, 'f-ice', 0, 0, 5, { visibility: 'hidden' }), fl: circ(g, 'f-heat', 0, 0, 7, { opacity: 0 }), on: false });
    let t = 0, spawnT = 0, idx = 0, nIn = 0, nAb = 0, nRe = 0;
    const reset = () => { idx = 0; nIn = 0; nAb = 0; nRe = 0; pool.forEach(p => { p.on = false; show(p.dot, false); op(p.fl, 0); }); };
    sl.addEventListener('input', reset);
    const V = 260;
    return {
      step(dt) {
        t += dt; spawnT += dt;
        const a = Number(sl.value);
        if (spawnT > 0.32) {
          spawnT = 0;
          const p = pool.find(q => !q.on && q.flash === undefined || (!q.on && q.flash <= 0));
          if (p) {
            const yA = 44 + ((idx * 37) % 50);
            p.on = true; p.s = 0; p.yA = yA; p.ab = Math.floor((idx + 1) * a + 1e-9) > Math.floor(idx * a + 1e-9); p.flash = 0; p.hit = false; idx++;
          }
        }
        pool.forEach(p => {
          if (p.flash > 0) p.flash = Math.max(0, p.flash - dt * 2.5);
          if (!p.on) return;
          p.s += V * dt;
          const L1 = Math.hypot(SX - 40, 60);
          if (!p.hit && p.s >= L1) { p.hit = true; nIn++; if (p.ab) { nAb++; p.on = false; p.flash = 1; p.fx = SX; p.fy = p.yA + 60; } else nRe++; }
          if (p.hit && !p.ab && p.s >= 2 * L1) p.on = false;
        });
      },
      draw() {
        const a = Number(sl.value);
        setText(out, a.toFixed(2)); op(dark, a);
        const L1 = Math.hypot(SX - 40, 60);
        pool.forEach(p => {
          if (p.on) {
            show(p.dot, true);
            const back = p.s > L1;
            setAttr(p.dot, 'class', back ? 'f-surface s-ice' : 'f-ice'); setAttr(p.dot, 'stroke-width', back ? 2.2 : 0);
            const f = p.s / L1;
            if (f <= 1) pos(p.dot, 40 + (SX - 40) * f, p.yA + 60 * f);
            else { const f2 = f - 1; pos(p.dot, SX - (SX - 40) * f2, p.yA + 60 + 60 * f2); }
          } else show(p.dot, false);
          if (p.flash > 0) { pos(p.fl, p.fx, p.fy); op(p.fl, p.flash); } else op(p.fl, 0);
        });
        setText(cA, 'arrived ' + nIn); setText(cB, 'absorbed ' + nAb); setText(cC, 'reflected ' + nRe);
        const A = Math.round(100 * a);
        if (A === 0) { setText(r1, 'This surface absorbs none of the rays, so a = 0.'); setText(r2, 'Every ray bounces off, so the fraction reflected is 1 − a = 1. It is a perfect mirror.'); }
        else if (A === 100) { setText(r1, 'This surface absorbs every ray, so a = 1.'); setText(r2, 'Nothing bounces off, 1 − a = 0. A perfect absorber like this is called a blackbody.'); }
        else { setText(r1, 'This surface absorbs ' + A + ' of every 100 rays, so a = ' + a.toFixed(2) + '.'); setText(r2, 'The other ' + (100 - A) + ' bounce off, so the fraction reflected is 1 − a = ' + (1 - a).toFixed(2) + '.'); }
      }
    };
  }, 3);

  /* fig-L1-s4: two plates trading light inside an oven */
  addAnim('fig-L1-s4', () => {
    const g = $('L1s4-g'), sl = $('L1s4-a'), out = $('L1s4-ao'), r1 = $('L1s4-r1'), r2 = $('L1s4-r2');
    const PL = 96, PR = 450, V = 300;
    rectEl(g, 'f-heat-soft s-heat', 30, 24, 490, 176, { rx: 18, 'stroke-width': 1.5 });
    txt(g, 275, 40, 'closed oven at temperature T', 'lb-xs tc-heat');
    rectEl(g, 'f-sub', PL - 16, 60, 16, 124, { rx: 2 });
    rectEl(g, 'f-metal s-ink3', PR, 60, 16, 124, { rx: 2, 'stroke-width': 1 });
    const grayOver = rectEl(g, 'f-sub', PR, 60, 16, 124, { rx: 2, opacity: 0.4 });
    txt(g, PL - 8, 214, 'black plate, a = 1', 'lb-xs');
    txt(g, PR + 8, 214, 'gray plate', 'lb-xs');
    txt(g, 140, 232, 'blue dots, light from the black plate', 'lb-xs tc-ice');
    txt(g, 420, 232, 'gold dots, the gray plate’s own glow', 'lb-xs tc-gold');
    // bars
    txt(g, 592, 30, 'gray plate, each second', 'lb-xs');
    const BY = 182, BH = 130;
    lineEl(g, 's-ink3', 1, { x1: 540, y1: BY, x2: 644, y2: BY });
    const bIn = rectEl(g, 'f-ice', 548, BY, 30, 0), bOut = rectEl(g, 'f-gold', 606, BY, 30, 0);
    const tIn = txt(g, 563, BY, '', 'lb-m'), tOut = txt(g, 621, BY, '', 'lb-m');
    txt(g, 563, BY + 14, 'takes in', 'lb-xs'); txt(g, 621, BY + 14, 'gives out', 'lb-xs');
    const pool = [];
    for (let i = 0; i < 40; i++) pool.push({ c: circ(g, 'f-ice', 0, 0, 4, { visibility: 'hidden' }), on: false });
    const get = () => pool.find(p => !p.on);
    let t = 0, sB = 0, idx = 0, acc = 0, lane = 0;
    sl.addEventListener('input', () => { idx = 0; acc = 0; });
    return {
      step(dt) {
        t += dt; sB += dt;
        const a = Number(sl.value);
        if (sB > 0.16) {
          sB = 0;
          const p = get();
          if (p) { p.on = true; p.x = PL; p.dir = 1; p.y = 70 + ((lane++ * 41) % 104); p.kind = 'b'; p.ab = Math.floor((idx + 1) * a + 1e-9) > Math.floor(idx * a + 1e-9); idx++; }
          acc += a;
          if (acc >= 1) { acc -= 1; const q = get(); if (q) { q.on = true; q.x = PR; q.dir = -1; q.y = 70 + ((lane++ * 29) % 104); q.kind = 'g'; } }
        }
        pool.forEach(p => {
          if (!p.on) return;
          p.x += p.dir * V * dt;
          if (p.dir > 0 && p.x >= PR) { if (p.kind === 'b' && !p.ab) { p.dir = -1; p.x = PR; } else p.on = false; }
          if (p.dir < 0 && p.x <= PL) p.on = false;
        });
      },
      draw() {
        const a = Number(sl.value);
        setText(out, Math.round(100 * a) + '%'); op(grayOver, a);
        pool.forEach(p => { show(p.c, p.on); if (p.on) { pos(p.c, p.x, p.y); setAttr(p.c, 'class', p.kind === 'g' ? 'f-gold' : 'f-ice'); } });
        const h = BH * a;
        bIn.setAttribute('y', (BY - h).toFixed(1)); bIn.setAttribute('height', h.toFixed(1));
        bOut.setAttribute('y', (BY - h).toFixed(1)); bOut.setAttribute('height', h.toFixed(1));
        tIn.setAttribute('y', (BY - h - 10).toFixed(1)); tOut.setAttribute('y', (BY - h - 10).toFixed(1));
        setText(tIn, a.toFixed(2) + ' B'); setText(tOut, a.toFixed(2) + ' B');
        setText(r1, 'The gray plate absorbs ' + Math.round(100 * a) + '% of the light that falls on it.');
        setText(r2, 'To stay at the oven’s temperature it must give out exactly as much, so its glow is e = ' + a.toFixed(2) + ' × B.');
      }
    };
  }, 3);

  /* fig-L1-s6: a ray bouncing inside a hollow box */
  addAnim('fig-L1-s6', () => {
    const g = $('L1s6-g'), sl = $('L1s6-a'), out = $('L1s6-ao'), r1 = $('L1s6-r1'), r2 = $('L1s6-r2');
    const X0 = 102, X1 = 458, Y0 = 42, Y1 = 198, HY = 120;
    L1box(g, X0, Y0, X1, Y1, 12, HY, 16);
    txt(g, 280, 20, 'hollow box with a small hole', 'lb-xs');
    txt(g, 52, HY + 24, 'hole', 'lb-xs');
    const path = [[30, HY]].concat(L1trace(X0, HY, 1, -0.6, 9, X0, X1, Y0, Y1));
    const segs = [];
    for (let i = 1; i < path.length; i++) segs.push(lineEl(g, 's-heat', 3, { 'stroke-linecap': 'round', opacity: 0 }));
    const dot = circ(g, 'f-heat', 30, HY, 6);
    // bars: one row per bounce
    txt(g, 578, 30, 'bounces · still bouncing', 'lb-xs');
    const rows = [];
    for (let k = 0; k <= 8; k++) { const y = 52 + k * 17; txt(g, 512, y, String(k), 'lb-m'); rows.push({ b: rectEl(g, 'f-ice', 522, y - 5, 0, 10, { rx: 2 }), t: txt(g, 0, y, '', 'lb-m', 'start') }); }
    const total = L1len(path);
    let d = reduceMotion ? total : 0, hold = 0;
    sl.addEventListener('input', () => { d = 0; hold = 0; });
    return {
      step(dt) { if (d < total) d = Math.min(total, d + 230 * dt); else { hold += dt; if (hold > 1.8) { hold = 0; d = 0; } } },
      draw() {
        const a = Number(sl.value), q = 1 - a;
        setText(out, a.toFixed(2));
        const [x, y, si] = L1along(path, d);
        const kNow = Math.max(0, si - 1); // bounces done (segment 0 is outside the box)
        segs.forEach((s, i) => { if (i <= si) { const b = Math.pow(q, Math.max(0, i - 1)); line(s, path[i][0], path[i][1], i < si ? path[i + 1][0] : x, i < si ? path[i + 1][1] : y); op(s, Math.max(0.06, b)); s.setAttribute('stroke-width', (1.2 + 2.2 * Math.max(0.15, b)).toFixed(2)); } else op(s, 0); });
        pos(dot, x, y); op(dot, Math.max(0.12, Math.pow(q, kNow)));
        rows.forEach((r, k) => { const v = Math.pow(q, k), w = 80 * v; r.b.setAttribute('width', Math.max(0.6, w).toFixed(1)); setAttr(r.b, 'class', k === kNow ? 'f-gold' : 'f-ice'); op(r.b, k <= kNow ? 1 : 0.25); r.t.setAttribute('x', (526 + Math.max(w, 1)).toFixed(1)); setText(r.t, L1pct(v)); op(r.t, k <= kNow ? 1 : 0.35); });
        setText(r1, 'Each bounce keeps 1 − a = ' + q.toFixed(2) + ' of the light.');
        setText(r2, kNow === 0 ? 'The light has just come in through the hole, 100% of it.' : 'After ' + kNow + (kNow === 1 ? ' bounce, ' : ' bounces, ') + q.toFixed(2) + supS(kNow) + ' = ' + num(Math.pow(q, kNow), 3) + ' is still bouncing, that is ' + L1pct(Math.pow(q, kNow)) + '.');
      }
    };
  });

  /* fig-L1-s7: two boxes at the same temperature, hole to hole */
  addAnim('fig-L1-s7', () => {
    const g = $('L1s7-g'), r1 = $('L1s7-r1'), r2 = $('L1s7-r2'), btns = [$('L1s7-b0'), $('L1s7-b1')];
    const hot = L1glow(1500);
    const box = (x0, x1, holeRight) => {
      rectEl(g, 'f-sub', x0, 54, x1 - x0, 132, { rx: 6 });
      rectEl(g, '', x0 + 12, 66, x1 - x0 - 24, 108, { rx: 3, fill: hot.css, opacity: 0.85 });
      rectEl(g, '', holeRight ? x1 - 12 : x0, 112, 12, 16, { fill: hot.css });
    };
    box(70, 270, true); box(410, 610, false);
    txt(g, 170, 38, 'box A, made of iron', 'lb-xs'); txt(g, 510, 38, 'box B, made of pottery', 'lb-xs');
    const ab = arrowEl(g, 'heat', 3, 10), ba = arrowEl(g, 'heat', 3, 10);
    txt(g, 340, 96, 'A to B', 'lb-xs tc-heat'); txt(g, 340, 146, 'B to A', 'lb-xs tc-heat');
    // thermometers
    const therm = (x) => { rectEl(g, 'f-panel s-ink3', x - 5, 62, 10, 118, { rx: 5, 'stroke-width': 1 }); circ(g, 'f-heat', x, 186, 8); return rectEl(g, 'f-heat', x - 3, 180, 6, 0, { rx: 3 }); };
    const mA = therm(40), mB = therm(640);
    const tA = txt(g, 40, 210, '1,500 K', 'lb-m', 'middle'), tB = txt(g, 640, 210, '1,500 K', 'lb-m', 'middle');
    const never = txt(g, 340, 222, 'heat flowing between equal temperatures never happens', 'lb-xs tc-heat');
    const cross = txt(g, 340, 196, '✗', 'lb-xl tc-heat');
    let mode = 0, t = 0, tb = 1500, demo = !reduceMotion, dm = 0;
    const setMode = k => { mode = k; pressed(btns, k); tb = 1500; };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const lev = T => 110 * clamp((T - 1000) / 700, 0, 1);
    return {
      step(dt) { t += dt; if (mode === 1) tb = Math.min(1620, tb + dt * 30); if (demo) { dm += dt; if (dm > 6.5) { dm = 0; setMode(1 - mode); } } },
      draw() {
        const wAB = mode === 1 ? 7 : 3, wBA = mode === 1 ? 1.6 : 3, pulse = 0.5 + 0.5 * Math.sin(t * 4);
        ab.g.querySelector('line').setAttribute('stroke-width', wAB); ba.g.querySelector('line').setAttribute('stroke-width', wBA);
        ab.set(286, 112, 394, 112); ba.set(394, 128, 286, 128);
        op(ab.g, 0.75 + 0.25 * pulse); op(ba.g, 0.75 + 0.25 * pulse);
        const hA = lev(1500), hB = lev(tb);
        mA.setAttribute('y', (180 - hA).toFixed(1)); mA.setAttribute('height', hA.toFixed(1));
        mB.setAttribute('y', (180 - hB).toFixed(1)); mB.setAttribute('height', hB.toFixed(1));
        setText(tB, fmt(10 * Math.round(tb / 10)) + ' K');
        show(never, mode === 1); show(cross, mode === 1);
        if (mode === 0) { setText(r1, 'Both holes glow the same, so the light flowing each way balances.'); setText(r2, 'No heat flows, and both boxes stay at 1,500 K.'); }
        else { setText(r1, 'If A’s hole glowed more, more light would flow from A into B than back.'); setText(r2, 'Box B would heat up above box A all by itself. That never happens, so the two glows must be equal.'); }
      }
    };
  });

  /* fig-L1-e1: walls absorb 70%, five bounces */
  addAnim('fig-L1-e1', () => {
    const g = $('L1e1-g'), r1 = $('L1e1-r1'), r2 = $('L1e1-r2');
    const S = stager('L1e1', 5, [4, 4.6, 6, 6, 5.2], 'L1-ex1-w');
    const X0 = 102, X1 = 458, Y0 = 42, Y1 = 198, HY = 120;
    L1box(g, X0, Y0, X1, Y1, 12, HY, 16);
    const holeDark = rectEl(g, 'f-sub', X0 - 12, HY - 8, 12, 16, { opacity: 0 });
    txt(g, 280, 20, 'inside walls absorb 70% at each bounce', 'lb-xs');
    txt(g, 52, HY + 24, 'hole', 'lb-xs');
    // a path that leaves the hole, bounces 5 times and comes back to the hole
    const path = [[30, HY], [102, 120], [191, 198], [369, 42], [458, 120], [369, 198], [191, 42], [102, 120], [40, 120]];
    const segs = [];
    for (let i = 1; i < path.length; i++) segs.push(lineEl(g, 's-heat', 3, { 'stroke-linecap': 'round', opacity: 0 }));
    const dot = circ(g, 'f-heat', 30, HY, 6);
    const kept = txt(g, 191, 214, '', 'lb-xs tc-heat');
    const bigNote = txt(g, 280, 230, '', 'lb-s');
    txt(g, 578, 30, 'bounces · still bouncing', 'lb-xs');
    const rows = [];
    for (let k = 0; k <= 5; k++) { const y = 60 + k * 26; txt(g, 512, y, String(k), 'lb-m'); rows.push({ b: rectEl(g, 'f-ice', 522, y - 6, 0, 12, { rx: 2 }), t: txt(g, 0, y, '', 'lb-m', 'start') }); }
    const VALS = [1, 0.3, 0.09, 0.027, 0.0081, 0.00243], LAB = ['100%', '30%', '9%', '2.7%', '0.81%', '0.243%'];
    const cum = [0]; for (let i = 1; i < path.length; i++) cum.push(cum[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
    const R1 = ['A hollow box whose walls absorb 70% at each bounce.', 'At each bounce 1 − a = 1 − 0.7 = 0.3 is kept.', 'After 5 bounces, (1 − a)⁵ = 0.3⁵ is still bouncing.', '0.3 × 0.3 × 0.3 × 0.3 × 0.3 = 0.00243, which is 0.243%.', 'The hole absorbs 1 − 0.00243 = 0.99757, so 99.76%.'];
    const R2 = ['The light bounces 5 times before it finds the hole again. Follow the working below.', 'So after the first bounce only 30% of the light is left.', 'The ray gets fainter at every bounce on its way round.', 'Bounce by bounce, 30%, 9%, 2.7%, 0.81% and 0.243%.', 'Almost nothing comes back out, so the hole looks almost perfectly black.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        // how far along the path the pulse is
        let d;
        if (k === 0) d = cum[1] * S.e(2.5);
        else if (k === 1) d = cum[1] + (cum[2] - cum[1]) * S.e(1.6);
        else if (k === 2) d = cum[2] + (cum[8] - cum[2]) * S.e(4.5);
        else d = cum[8];
        let x = path[0][0], y = path[0][1], si = 0;
        for (let i = 1; i < path.length; i++) { if (d <= cum[i] + 1e-6) { const f = (d - cum[i - 1]) / (cum[i] - cum[i - 1]); x = lerp(path[i - 1][0], path[i][0], f); y = lerp(path[i - 1][1], path[i][1], f); si = i - 1; break; } si = i - 1; x = path[i][0]; y = path[i][1]; }
        const nb = clamp(si - 1, 0, 5); // bounces done
        segs.forEach((s, i) => { if (i <= si) { const b = VALS[clamp(i - 1, 0, 5)]; line(s, path[i][0], path[i][1], i < si ? path[i + 1][0] : x, i < si ? path[i + 1][1] : y); op(s, Math.max(0.07, Math.sqrt(b))); s.setAttribute('stroke-width', (1.2 + 2.4 * Math.sqrt(b)).toFixed(2)); } else op(s, 0); });
        pos(dot, x, y); op(dot, k >= 3 ? 0 : Math.max(0.12, Math.sqrt(VALS[nb])));
        setText(kept, k === 1 && S.t > 1.6 ? '30% kept' : '');
        const shown = k === 0 ? 0 : k === 1 ? 1 : k === 2 ? nb : 5;
        rows.forEach((r, i) => { const w = 80 * VALS[i]; r.b.setAttribute('width', Math.max(0.6, w).toFixed(1)); op(r.b, i <= shown ? 1 : 0.18); setAttr(r.b, 'class', i === shown ? 'f-gold' : 'f-ice'); r.t.setAttribute('x', (526 + Math.max(w, 1)).toFixed(1)); setText(r.t, LAB[i]); op(r.t, i <= shown ? 1 : 0.3); });
        op(holeDark, k === 4 ? S.e(1) : 0);
        setText(bigNote, k === 4 ? 'the hole absorbs 99.76%' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L1-e2: shiny metal and soot at the same temperature */
  addAnim('fig-L1-e2', () => {
    const g = $('L1e2-g'), r1 = $('L1e2-r1'), r2 = $('L1e2-r2');
    const S = stager('L1e2', 5, [4, 4.6, 5, 5, 6], 'L1-ex2-w');
    const hot = L1glow(1200);
    const P = [{ x: 110, name: 'soot, a = 1', base: 'f-sub', e: 1, form: 'e = 1 × B = B' }, { x: 430, name: 'polished metal, a = 0.1', base: 'f-metal s-ink3', e: 0.1, form: 'e = 0.1 × B' }];
    P.forEach(p => {
      rectEl(g, p.base, p.x, 96, 140, 70, { rx: 6, 'stroke-width': 1 });
      p.glow = rectEl(g, '', p.x, 96, 140, 70, { rx: 6, fill: hot.css, opacity: 0 });
      p.q = txt(g, p.x + 70, 131, '?', 'lb-xl');
      txt(g, p.x + 70, 184, p.name, 'lb-xs');
      txt(g, p.x + 70, 202, 'at 1,200 K', 'lb-m');
      p.f = txt(g, p.x + 70, 222, '', 'lb-s');
      p.cnt = txt(g, p.x + 70, 16, '', 'lb-m');
      p.dots = []; for (let i = 0; i < 26; i++) p.dots.push({ c: circ(g, 'f-heat', 0, 0, 3.6, { visibility: 'hidden' }), on: false });
      p.acc = 0; p.n = 0;
    });
    const ratio = txt(g, 340, 131, '', 'lb-s');
    const R1 = ['A soot plate and a polished metal plate, both at 1,200 K.', 'Kirchhoff’s rule, e = a × B, for each plate.', 'Soot has a = 1, so e = B.', 'The metal has a = 0.1, so e = 0.1 × B.', 'Metal ÷ soot = 0.1 B ÷ B = 0.1.'];
    const R2 = ['Same temperature. Do they glow the same?', 'Both are at 1,200 K, so B is the same for both.', 'The soot gives out the full blackbody glow, 12 dots of light every second here.', 'The metal gives out one tenth as much, 1.2 dots a second.', 'For every 10 dots from the soot, the metal sends out 1.'];
    let R = mul(5), lastK = -1;
    return {
      step(dt) {
        S.step(dt);
        const k = S.k;
        if (k !== lastK) { lastK = k; if (k === 4 || k <= 1) P.forEach(p => { p.n = 0; p.acc = 0; }); }
        P.forEach((p, i) => {
          const lit = (i === 0 && k >= 2) || (i === 1 && k >= 3);
          if (lit) { p.acc += dt * 12 * p.e; while (p.acc >= 1) { p.acc -= 1; p.n++; const d = p.dots.find(q => !q.on); if (d) { d.on = true; d.x = p.x + 10 + R() * 120; d.y = 92; d.vy = -(60 + R() * 40); d.vx = (R() - 0.5) * 30; } } }
          p.dots.forEach(d => { if (!d.on) return; d.x += d.vx * dt; d.y += d.vy * dt; if (d.y < 28) d.on = false; });
        });
      },
      draw() {
        const k = S.k;
        P.forEach((p, i) => {
          const lit = (i === 0 && k >= 2) || (i === 1 && k >= 3);
          op(p.glow, lit ? (i === 0 ? 0.92 : 0.092 + 0.05) * Math.min(1, S.t * 2 + (k > (i === 0 ? 2 : 3) ? 1 : 0)) : 0);
          op(p.q, lit ? 0 : 1);
          setText(p.f, k >= 1 ? (k >= (i === 0 ? 2 : 3) ? p.form : 'e = a × B') : '');
          p.dots.forEach(d => { show(d.c, d.on); if (d.on) { pos(d.c, d.x, d.y); op(d.c, clamp((d.y - 28) / 30, 0, 1)); } });
          setText(p.cnt, k === 4 ? 'light sent out ' + Math.floor(12 * p.e * S.t + 1e-9) : '');
        });
        setText(ratio, k === 4 ? '10 to 1' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L1-e3: four temperatures, in °C and as glow colors */
  addAnim('fig-L1-e3', () => {
    const g = $('L1e3-g'), r1 = $('L1e3-r1'), r2 = $('L1e3-r2');
    const S = stager('L1e3', 6, [4, 4.6, 4.4, 4.4, 4.8, 4.8], 'L1-ex3-w');
    // thermometer with a kelvin scale on the left and a Celsius scale on the right
    const TX = 110, Y = T => 214 - T / 6000 * 176;
    rectEl(g, 'f-panel s-ink3', TX - 7, 34, 14, 184, { rx: 7, 'stroke-width': 1 });
    circ(g, 'f-heat', TX, 226, 10);
    const merc = rectEl(g, 'f-heat', TX - 4, 214, 8, 0, { rx: 3 });
    txt(g, TX - 30, 24, 'K', 'lb-s'); txt(g, TX + 34, 24, '°C', 'lb-s');
    [0, 2000, 4000, 6000].forEach(T => { lineEl(g, 's-ink3', 1, { x1: TX - 12, y1: Y(T), x2: TX - 7, y2: Y(T) }); lineEl(g, 's-ink3', 1, { x1: TX + 7, y1: Y(T), x2: TX + 12, y2: Y(T) }); txt(g, TX - 16, Y(T), fmt(T), 'lb-m', 'end'); txt(g, TX + 16, Y(T), (T === 0 ? '−273' : fmt(T - 273)), 'lb-m', 'start'); });
    const rule = txt(g, 420, 238, '', 'lb-s');
    const TS = [800, 1500, 3000, 5800];
    const tiles = TS.map((T, i) => {
      const cx = 250 + 110 * i, c = L1glow(T, true);
      rectEl(g, 'f-sub', cx - 40, 52, 80, 80, { rx: 10 });
      const gl = rectEl(g, '', cx - 40, 52, 80, 80, { rx: 10, fill: c.css, opacity: 0 });
      txt(g, cx, 150, fmt(T) + ' K', 'lb-s');
      const tc = txt(g, cx, 170, '', 'lb-m'), tn = txt(g, cx, 190, '', 'lb-xs');
      return { T, cx, c, gl, tc, tn };
    });
    const R1 = ['Four blackbodies at 800 K, 1,500 K, 3,000 K and 5,800 K.', 'Temperature in °C = temperature in K − 273.15.', '800 K − 273.15 = 527 °C.', '1,500 K − 273.15 = 1,227 °C.', '3,000 K − 273.15 = 2,727 °C.', '5,800 K − 273.15 = 5,527 °C.'];
    const R2 = ['Change each one to °C, then look at its glow.', 'The two scales on the thermometer are the same, shifted by 273.15.', 'Just above the Draper point, so a faint dull red glow.', 'An orange glow.', 'A yellowish white glow, a little hotter than a light bulb filament.', 'A white glow, like the surface of the Sun.'];
    const NM = ['faint dull red', 'orange', 'yellowish white', 'white'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const Tnow = k >= 2 ? TS[k - 2] : 293;
        const prevT = k >= 3 ? TS[k - 3] : 293;
        const Tm = lerp(prevT, Tnow, S.e(1.2));
        const h = 214 - Y(Tm);
        merc.setAttribute('y', (214 - h).toFixed(1)); merc.setAttribute('height', h.toFixed(1));
        setText(rule, k >= 1 ? '°C = K − 273.15' : '');
        tiles.forEach((tl, i) => {
          const on = k >= i + 2;
          op(tl.gl, on ? tl.c.a * (k === i + 2 ? S.e(1.2) : 1) : 0);
          setText(tl.tc, on ? L1C(tl.T) + ' °C' : '');
          setText(tl.tn, on ? NM[i] : '');
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L1-m": {"steps": [[2, 2], [2, 80], [80, 160], [160, 240], [240, 320]], "acts": [{"turn": "L1m-t", "at": 0, "to": 2, "goal": 300.0}, {"turn": "L1m-t", "at": 3, "to": 62, "goal": 800.0}, {"turn": "L1m-t", "at": 81, "to": 132, "goal": 1200.0}, {"turn": "L1m-t", "at": 161, "to": 212, "goal": 1800.0}, {"turn": "L1m-t", "at": 241, "to": 308, "goal": 3000.0}]},
    "fig-L1-s2": {"steps": [[0, 0], [0, 80], [80, 160], [160, 240]], "acts": [{"turn": "L1s2-a", "at": 83, "to": 102, "goal": 1.0}, {"turn": "L1s2-a", "at": 163, "to": 194, "goal": 0.2}], "careful": 1},
    "fig-L1-s4": {"steps": [[0, 0], [0, 100], [100, 200]], "acts": [{"turn": "L1s4-a", "at": 103, "to": 130, "goal": 0.9}], "careful": 1},
    "fig-L1-s6": {"steps": [[0, 0], [0, 19], [19, 42], [42, 72], [72, 98], [98, 151]]},
    "fig-L1-s7": {"steps": [[0, 0], [0, 130], [130, 260]]},
    "fig-L1-e1": {"steps": [[79, 79], [80, 113], [172, 263], [292, 293], [413, 434]]},
    "fig-L1-e2": {"steps": [[79, 79], [80, 81], [172, 271], [272, 371], [372, 491]], "careful": 1},
    "fig-L1-e3": {"steps": [[79, 79], [80, 81], [172, 197], [260, 285], [349, 374], [445, 470]]}
  });
})();
