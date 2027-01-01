// The drawings of the guide "How a trapped-ion quantum computer works". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const addAnim = Drawings.add, reduceMotion = false;

  const NS = 'http://www.w3.org/2000/svg';
  const $ = id => document.getElementById(id);
  const mk = (tag, at, par) => {
    const e = document.createElementNS(NS, tag);
    for (const k in at) e.setAttribute(k, at[k]);
    if (par) par.appendChild(e);
    return e;
  };
  const sm = x => x * x * (3 - 2 * x);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const gauss = () => { let a = 0, b = 0; while (a === 0) a = Drawings.random(); while (b === 0) b = Drawings.random(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
  const poisson = m => { const L = Math.exp(-m); let k = 0, p = 1; do { k++; p *= Drawings.random(); } while (p > L); return k - 1; };
  const probit = p => {
    const q = p < 0.5 ? p : 1 - p, t = Math.sqrt(-2 * Math.log(q));
    const x = t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t * t * t);
    return p < 0.5 ? -x : x;
  };
  const spring = (ax, ay, bx, by, zig, amp) => {
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const lead = Math.min(8, L / 4), seg = (L - 2 * lead) / zig;
    let d = 'M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' L' + (ax + ux * lead).toFixed(1) + ' ' + (ay + uy * lead).toFixed(1);
    for (let i = 1; i < zig; i++) {
      const t = lead + seg * i, sg = i % 2 ? 1 : -1;
      d += ' L' + (ax + ux * t + nx * amp * sg).toFixed(1) + ' ' + (ay + uy * t + ny * amp * sg).toFixed(1);
    }
    return d + ' L' + (bx - ux * lead).toFixed(1) + ' ' + (by - uy * lead).toFixed(1) + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1);
  };
  const packet = (xc, yc, ph, amp, half) => {
    let d = '';
    for (let s = -half; s <= half + 0.01; s += 1.5) {
      const e = Math.exp(-(s * s) / (half * half / 3));
      d += (s === -half ? 'M' : 'L') + (xc + s).toFixed(1) + ' ' + (yc + amp * e * Math.sin(0.8 * s - ph)).toFixed(1);
    }
    return d;
  };
  addAnim('fig-0', () => {
    const beamOn = $('t0-beamOn'), wireOn = $('t0-wireOn'), out = $('t0-out'), ans = $('t0-ans'), st = $('t0-status'), gp = $('t0-ph');
    const halos = [0, 1, 2, 3, 4, 5].map(i => $('t0-h' + i));
    const xs = [425, 443, 461, 479, 497, 515], bright = [1, 0, 1, 1, 0, 1];
    const lit = xs.filter((x, i) => bright[i]);
    const Lout = out.getTotalLength();
    const CYC = 10;
    let T = 0.3, acc = 0, ph = [];
    return {
      step(dt) {
        T += dt;
        const t = T % CYC;
        if (t > 5.2 && t < 7.8) {
          acc += dt * 9;
          while (acc >= 1) { acc -= 1; ph.push({ x0: lit[Math.floor(Drawings.random() * lit.length)], s: 0, el: mk('circle', { r: 3, class: 'f-gold' }, gp) }); }
        }
        ph = ph.filter(p => { p.s += dt / 0.7; if (p.s >= 1) { p.el.remove(); return false; } return true; });
      },
      draw() {
        const t = T % CYC;
        const p1 = t < 2.6, p2 = t >= 2.6 && t < 5.2, p3 = t >= 5.2 && t < 8.2, p4 = t >= 8.2 && t < 9.6;
        wireOn.setAttribute('opacity', p1 ? 1 : 0);
        wireOn.setAttribute('stroke-dashoffset', (-T * 40).toFixed(1));
        beamOn.setAttribute('opacity', p2 || p3 ? 1 : 0);
        beamOn.setAttribute('stroke-dashoffset', (-T * 80).toFixed(1));
        halos.forEach((h, i) => {
          const g = p2 ? 0.35 + 0.25 * Math.sin(T * 8 + i) : p3 ? (bright[i] ? 0.6 + 0.2 * Math.sin(T * 10 + i) : 0.05) : 0.18;
          h.setAttribute('opacity', g.toFixed(2));
        });
        for (const p of ph) {
          let x, y;
          if (p.s < 0.5) { const f = p.s / 0.5; x = p.x0 + (470 - p.x0) * f; y = 170 - 62 * f; }
          else { const f = (p.s - 0.5) / 0.5; x = 470; y = 108 - 68 * f; }
          p.el.setAttribute('cx', x.toFixed(1)); p.el.setAttribute('cy', y.toFixed(1));
        }
        if (p4) {
          const q = out.getPointAtLength(Lout * (t - 8.2) / 1.4);
          ans.setAttribute('cx', q.x.toFixed(1)); ans.setAttribute('cy', q.y.toFixed(1)); ans.setAttribute('opacity', 1);
        } else ans.setAttribute('opacity', 0);
        st.textContent = p1 ? 'The control system sets the chip voltages that hold the ions in place.'
          : p2 ? 'Laser pulses run your program on the ions.'
          : p3 ? 'A readout laser makes the ions in 1 glow. Their light goes up to the camera.'
          : 'The camera counts the light, and the counts become your answer.';
      }
    };
  });

  addAnim('fig-1', () => {
    const g = $('t1-parts'), cnt = $('t1-count'), st = $('t1-status');
    const SLOTS = [500, 528, 556, 584, 612];
    let atoms = [], electrons = [], ions = [], spawn = 0.2, hold = 0;
    function reset() { atoms.concat(electrons, ions).forEach(a => a.el.remove()); atoms = []; electrons = []; ions = []; hold = 0; }
    const api = {
      step(dt) {
        if (ions.length >= 5) { hold += dt; if (hold > 3.2) reset(); }
        spawn -= dt;
        if (spawn <= 0 && ions.length < 5) {
          spawn = 0.28 + Drawings.random() * 0.2;
          atoms.push({ x: 92, y: 150 + (Drawings.random() - 0.5) * 14, vx: 95 + Drawings.random() * 60, vy: (Drawings.random() - 0.5) * 14, done: false, el: mk('circle', { r: 5, class: 'f-dot', cx: 92, cy: 150 }, g) });
        }
        for (let i = atoms.length - 1; i >= 0; i--) {
          const a = atoms[i];
          a.x += a.vx * dt; a.y += a.vy * dt;
          if (!a.done && a.x >= 330) {
            a.done = true;
            if (Drawings.random() < 0.32 && ions.length < 5) {
              a.el.setAttribute('class', 'f-gold'); a.el.setAttribute('r', 6);
              ions.push({ x: a.x, y: a.y, slot: SLOTS[ions.length], el: a.el, ph: Drawings.random() * 6 });
              electrons.push({ x: a.x, y: a.y, vx: (Drawings.random() - 0.5) * 60, vy: -110 - Drawings.random() * 40, age: 0, el: mk('circle', { r: 3.5, class: 'f-ice', cx: a.x, cy: a.y }, g) });
              atoms.splice(i, 1);
              continue;
            }
          }
          if (a.x > 690) { a.el.remove(); atoms.splice(i, 1); }
        }
        electrons = electrons.filter(e => { e.age += dt; e.x += e.vx * dt; e.y += e.vy * dt; if (e.age > 1) { e.el.remove(); return false; } return true; });
        for (const o of ions) { const k = Math.min(1, dt * 2.2); o.x += (o.slot - o.x) * k; o.y += (150 - o.y) * k; o.ph += dt * 7; }
      },
      draw() {
        for (const a of atoms) { a.el.setAttribute('cx', a.x.toFixed(1)); a.el.setAttribute('cy', a.y.toFixed(1)); a.el.setAttribute('opacity', clamp((680 - a.x) / 30, 0, 1).toFixed(2)); }
        for (const e of electrons) { e.el.setAttribute('cx', e.x.toFixed(1)); e.el.setAttribute('cy', e.y.toFixed(1)); e.el.setAttribute('opacity', (1 - e.age).toFixed(2)); }
        const fade = ions.length >= 5 && hold > 2.5 ? clamp(1 - (hold - 2.5) / 0.7, 0, 1) : 1;
        for (const o of ions) {
          o.el.setAttribute('cx', (o.x + 1.5 * Math.sin(o.ph)).toFixed(1));
          o.el.setAttribute('cy', (o.y + 1.2 * Math.cos(o.ph * 1.3)).toFixed(1));
          o.el.setAttribute('opacity', fade.toFixed(2));
        }
        cnt.textContent = 'Ions trapped: ' + ions.length + ' of 5';
        st.textContent = ions.length >= 5 ? 'Five ions caught. Next, lasers cool them (step 4).'
          : ions.length === 0 ? 'The oven sends out a stream of neutral atoms.'
          : 'Where the lasers cross, an atom can lose an electron. Only the ions get caught.';
      }
    };
    for (let i = 0; i < 300; i++) api.step(1 / 60);
    return api;
  });

  addAnim('fig-2', () => {
    const K2 = 40, R = 110, CL = [175, 160], CR = [505, 160];
    const wedge = (cx, cy, a) => {
      const r = R - 1, a1 = a - Math.PI / 4, a2 = a + Math.PI / 4;
      return 'M' + cx + ' ' + cy + ' L' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy + r * Math.sin(a1)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a2)).toFixed(1) + ' ' + (cy + r * Math.sin(a2)).toFixed(1) + ' Z';
    };
    const lobes = (g, cx, cy, xCls, yCls) => {
      [0, Math.PI].forEach(a => mk('path', { d: wedge(cx, cy, a), class: xCls }, g));
      [Math.PI / 2, 3 * Math.PI / 2].forEach(a => mk('path', { d: wedge(cx, cy, a), class: yCls }, g));
    };
    lobes($('t2-L'), CL[0], CL[1], 'f-heat-soft', 'f-ice-soft');
    lobes($('t2-RA'), CR[0], CR[1], 'f-heat-soft', 'f-ice-soft');
    lobes($('t2-RB'), CR[0], CR[1], 'f-ice-soft', 'f-heat-soft');
    const gA = $('t2-RA'), gB = $('t2-RB'), bL = $('t2-bL'), bR = $('t2-bR'), trL = $('t2-trL'), trR = $('t2-trR'), sR = $('t2-sR'), sl = $('t2-speed'), out = $('t2-out');
    const period = () => 0.9 * Math.pow(0.2222, Number(sl.value) / 100);
    let Om = 2 * Math.PI / period();
    let L, S;
    const resetL = () => { L = { x: 14, y: 0.6, vx: 0, vy: 0, t: 0, wait: 0.8, esc: false, hold: 0, tr: [] }; };
    const resetR = () => { S = { x: 16, y: 12, vx: 0, vy: 0, t: 0, esc: false, hold: 0, tr: [] }; };
    resetL(); resetR();
    const fmt = () => { out.textContent = (2 / period()).toFixed(1) + ' flips a second'; };
    fmt();
    sl.addEventListener('input', () => { Om = 2 * Math.PI / period(); fmt(); resetR(); });
    const sub = (s, h, still) => {
      const c = still ? 1 : Math.cos(Om * s.t);
      s.vx += -K2 * c * s.x * h; s.vy += K2 * c * s.y * h;
      s.x += s.vx * h; s.y += s.vy * h; s.t += h;
    };
    const push = (s, max) => {
      const p = s.tr[s.tr.length - 1];
      if (!p || Math.hypot(p[0] - s.x, p[1] - s.y) > 1.2) { s.tr.push([s.x, s.y]); if (max && s.tr.length > max) s.tr.shift(); }
    };
    const run = (s, dt, still) => {
      const n = Math.ceil(dt * 2000);
      for (let i = 0; i < n; i++) { sub(s, dt / n, still); if (Math.hypot(s.x, s.y) > R - 8) { s.esc = true; break; } }
    };
    const path = (C, tr) => tr.length > 1 ? tr.map((q, i) => (i ? 'L' : 'M') + (C[0] + q[0]).toFixed(1) + ' ' + (C[1] + q[1]).toFixed(1)).join('') : '';
    return {
      step(dt) {
        if (L.esc) { L.hold += dt; if (L.hold > 1.0) resetL(); }
        else if (L.wait > 0) L.wait -= dt;
        else { run(L, dt, true); push(L, 0); }
        if (S.esc) { S.hold += dt; if (S.hold > 1.1) resetR(); }
        else { run(S, dt, false); push(S, 160); if (S.t > 40) resetR(); }
      },
      draw() {
        const c = Math.cos(Om * S.t);
        gA.setAttribute('opacity', 1);
        gB.setAttribute('opacity', clamp(0.5 - 2 * c, 0, 1).toFixed(3));
        bL.setAttribute('cx', (CL[0] + L.x).toFixed(1)); bL.setAttribute('cy', (CL[1] + L.y).toFixed(1));
        bR.setAttribute('cx', (CR[0] + S.x).toFixed(1)); bR.setAttribute('cy', (CR[1] + S.y).toFixed(1));
        const dL = path(CL, L.tr), dR = path(CR, S.tr);
        if (dL) trL.setAttribute('d', dL); else trL.removeAttribute('d');
        if (dR) trR.setAttribute('d', dR); else trR.removeAttribute('d');
        sR.textContent = S.esc ? 'Too slow: the ball escapes' : 'Fast enough: the ball stays';
      }
    };
  });

  addAnim('fig-3', () => {
    const wave = $('t3-wave'), eg = $('t3-earrow'), ball = $('t3-ball'), st = $('t3-status');
    const Y0 = 191, Y1 = 71, CY = 7.2;
    let T = 0.2;
    return {
      step(dt) { T += dt; },
      draw() {
        const t = T % CY, ph = T * 9;
        let ang = 180, by = Y0, wv = 0, wx = 0, msg;
        if (t < 1.4) { wv = 1; wx = -20 + 142 * (t / 1.4); msg = 'A 12.6 GHz microwave pulse arrives.'; }
        else if (t < 2.0) { const f = sm((t - 1.4) / 0.6); ang = 180 - 180 * f; by = Y0 + (Y1 - Y0) * f; msg = 'It flips the electron\'s tiny magnet, and the ion moves up to 1.'; }
        else if (t < 3.6) { ang = 0; by = Y1; msg = 'State 1: both tiny magnets point the same way.'; }
        else if (t < 5.0) { wv = 1; wx = -20 + 142 * ((t - 3.6) / 1.4); ang = 0; by = Y1; msg = 'Another pulse at the same frequency arrives.'; }
        else if (t < 5.6) { const f = sm((t - 5.0) / 0.6); ang = 180 * f; by = Y1 + (Y0 - Y1) * f; msg = 'It flips the electron back, and the ion drops to 0.'; }
        else { msg = 'State 0: the tiny magnets point opposite ways.'; }
        wave.setAttribute('opacity', wv);
        if (wv) wave.setAttribute('d', packet(wx, 72, ph, 7, 20));
        eg.setAttribute('transform', 'rotate(' + ang.toFixed(1) + ' 150 72)');
        ball.setAttribute('cy', by.toFixed(1));
        st.textContent = msg;
      }
    };
  });

  addAnim('fig-4', () => {
    const ion = $('t4-ion'), flash = $('t4-flash'), gp = $('t4-ph'), ge = $('t4-em'), sp = $('t4-speed'), tp = $('t4-temp'), bar = $('t4-bar'), st = $('t4-status');
    const CX = 290, curveY = x => 230 - (x - CX) * (x - CX) / 400;
    const A0 = 150, AMIN = 2.2, W = 2 * Math.PI / 1.5;
    let A = A0, ph = 0, hold = 0, fl = 1, em = [];
    const stream = [];
    for (let k = 0; k < 12; k++) stream.push({ x: 120 + Drawings.random() * 428, y: 160 + Drawings.random() * 58, el: mk('circle', { r: 2.6, class: 'f-violet', opacity: 0.55 }, gp) });
    const fmtV = v => v >= 10 ? Math.round(v) + ' m/s' : v >= 1 ? v.toFixed(1) + ' m/s' : Math.round(v * 100) + ' cm/s';
    const fmtT = T => { if (T >= 1) return Math.round(T) + ' K'; const m = T * 1000; return (m >= 10 ? Math.round(m) : m.toFixed(1)) + ' mK'; };
    return {
      step(dt) {
        ph += W * dt;
        for (const s of stream) { s.x -= 220 * dt; if (s.x < 120) { s.x = 548; s.y = 160 + Drawings.random() * 58; } }
        const v = -A * W * Math.sin(ph);
        if (A > AMIN + 0.4) {
          const toward = v > 0.2 * A * W;
          if (Drawings.random() < (toward ? 9 : 0.7) * dt) {
            A = toward ? Math.max(AMIN, A * 0.91) : A * 1.02;
            fl = 0;
            const a = Drawings.random() * 2 * Math.PI, x = CX + A * Math.cos(ph), y = curveY(x) - 10;
            em.push({ x, y, vx: 170 * Math.cos(a), vy: 170 * Math.sin(a), age: 0, el: mk('circle', { r: 2.6, class: 'f-gold' }, ge) });
          }
        } else { hold += dt; if (hold > 3.2) { A = A0; hold = 0; } }
        fl += dt;
        em = em.filter(e => { e.age += dt; e.x += e.vx * dt; e.y += e.vy * dt; if (e.age > 0.7) { e.el.remove(); return false; } return true; });
      },
      draw() {
        const x = CX + A * Math.cos(ph), y = curveY(x) - 10;
        ion.setAttribute('cx', x.toFixed(1)); ion.setAttribute('cy', y.toFixed(1));
        flash.setAttribute('cx', x.toFixed(1)); flash.setAttribute('cy', y.toFixed(1));
        const f = Math.min(1, fl / 0.35);
        flash.setAttribute('r', (9 + 14 * f).toFixed(1)); flash.setAttribute('opacity', (1 - f).toFixed(2));
        for (const s of stream) { s.el.setAttribute('cx', s.x.toFixed(1)); s.el.setAttribute('cy', s.y.toFixed(1)); }
        for (const e of em) { e.el.setAttribute('cx', e.x.toFixed(1)); e.el.setAttribute('cy', e.y.toFixed(1)); e.el.setAttribute('opacity', (1 - e.age / 0.7).toFixed(2)); }
        const vr = 200 * Math.pow(A / A0, 1.58), Tk = 300 * Math.pow(vr / 200, 2);
        sp.textContent = 'Speed: ' + fmtV(vr);
        tp.textContent = 'Temperature: ' + fmtT(Tk);
        bar.setAttribute('width', clamp(380 * (Math.log10(vr) + 1) / 3.477, 2, 380).toFixed(1));
        st.textContent = A <= AMIN + 0.4 ? 'Cooled to about half a thousandth of a degree above absolute zero.'
          : 'The ion mostly absorbs light while moving toward the laser, so each kick slows it.';
      }
    };
  });

  addAnim('fig-5', (ctl) => {
    const N = 8, CX = 340, CY = 116, KX = 9.87, KY = 395, C = 5.85e6, EPS2 = 36, GAM = 2.0;
    const g = $('t5-ions'), lab = $('t5-mode'), fq = $('t5-freq');
    const P = [];
    for (let i = 0; i < N; i++) {
      const gg = mk('g', {}, g);
      P.push({ x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, halo: mk('circle', { r: 12, class: 'f-gold', opacity: 0.3 }, gg), core: mk('circle', { r: 5, class: 'f-gold' }, gg) });
    }
    let mode = 'still', mt = 0, demo = !reduceMotion, eq = null, di = 0;
    const seq = [['still', 1.8], ['sway', 4.2], ['breathe', 4.2], ['melt', 5.6]];
    function melt() {
      for (const p of P) { p.x = (Drawings.random() - 0.5) * 480; p.y = (Drawings.random() - 0.5) * 120; p.vx = (Drawings.random() - 0.5) * 400; p.vy = (Drawings.random() - 0.5) * 300; }
      eq = null;
    }
    function sim(h, noise) {
      for (const a of P) { a.ax = -KX * a.x - GAM * a.vx; a.ay = -KY * a.y - GAM * a.vy; }
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = P[i], b = P[j], dx = a.x - b.x, dy = a.y - b.y, r2 = dx * dx + dy * dy + EPS2, f = C / (r2 * Math.sqrt(r2));
        a.ax += f * dx; a.ay += f * dy; b.ax -= f * dx; b.ay -= f * dy;
      }
      for (const a of P) {
        if (noise > 0) { a.ax += noise * gauss(); a.ay += noise * gauss(); }
        a.vx += a.ax * h; a.vy += a.ay * h; a.x += a.vx * h; a.y += a.vy * h;
        if (a.x > 290) { a.x = 290; a.vx = -Math.abs(a.vx) * 0.5; }
        if (a.x < -290) { a.x = -290; a.vx = Math.abs(a.vx) * 0.5; }
        if (a.y > 72) { a.y = 72; a.vy = -Math.abs(a.vy) * 0.5; }
        if (a.y < -72) { a.y = -72; a.vy = Math.abs(a.vy) * 0.5; }
      }
    }
    function capture() {
      eq = P.map(p => ({ x: p.x, y: p.y }));
      const mx = Math.max(...eq.map(e => Math.abs(e.x))) || 1;
      eq.forEach(e => { e.u = e.x / mx; });
    }
    function settle() { for (let k = 0; k < 4800; k++) sim(1 / 800, 0); capture(); }
    function setMode(m) { if (m === 'melt') melt(); else if (!eq) settle(); mode = m; mt = 0; }
    melt(); settle();
    $('t5-melt').addEventListener('click', () => { demo = false; setMode('melt'); ctl.resume(); });
    $('t5-sway').addEventListener('click', () => { demo = false; setMode('sway'); ctl.resume(); });
    $('t5-breathe').addEventListener('click', () => { demo = false; setMode('breathe'); ctl.resume(); });
    return {
      step(dt) {
        mt += dt;
        if (demo && mt >= seq[di % seq.length][1]) { di++; setMode(seq[di % seq.length][0]); }
        if (mode === 'melt') {
          const n = Math.max(1, Math.round(dt * 800)), h = dt / n, noise = 1400 * Math.max(0, 1 - mt / 2.6);
          for (let k = 0; k < n; k++) sim(h, noise);
          if (mt > 5.0 && !eq) capture();
        }
      },
      draw() {
        const amp = 13;
        for (let i = 0; i < N; i++) {
          const p = P[i];
          let x = p.x, y = p.y;
          if (mode !== 'melt' && eq) {
            const e = eq[i];
            x = e.x; y = e.y;
            if (mode === 'sway') x += amp * Math.sin(2 * Math.PI * 0.8 * mt);
            if (mode === 'breathe') x += amp * e.u * Math.sin(2 * Math.PI * 0.8 * Math.sqrt(3) * mt);
          }
          p.core.setAttribute('cx', (CX + x).toFixed(1)); p.core.setAttribute('cy', (CY + y).toFixed(1));
          p.halo.setAttribute('cx', (CX + x).toFixed(1)); p.halo.setAttribute('cy', (CY + y).toFixed(1));
        }
        lab.textContent = mode === 'melt' ? (mt < 2.6 ? 'Hot ions jiggle around the trap' : 'As they cool, they settle into a line')
          : mode === 'still' ? 'A line of ions, about 5 µm apart'
          : mode === 'sway' ? 'Swaying together' : 'Breathing in and out';
        fq.textContent = mode === 'sway' ? 'In a real trap: about a million times a second'
          : mode === 'breathe' ? 'Always √3 times faster than the sway: about 1.73 million times a second'
          : mode === 'still' ? 'Each dot is one qubit, glowing in the cooling laser' : '';
      }
    };
  });

  addAnim('fig-6', (ctl) => {
    const N = 5, X = [140, 240, 340, 440, 540], th = [0, 0, 0, 0, 0];
    const gs = $('t6-static'), arr = [], tips = [], halos = [], groups = [];
    X.forEach((x, k) => {
      mk('circle', { class: 's-ink3', cx: x, cy: 96, r: 28, fill: 'none', 'stroke-width': 1 }, gs);
      mk('line', { class: 's-ink3', x1: x, y1: 68, x2: x, y2: 124, 'stroke-width': 0.8, 'stroke-dasharray': '3 3' }, gs);
      mk('text', { class: 'lb-m', x: x, y: 56, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gs).textContent = '0';
      mk('text', { class: 'lb-m', x: x, y: 137, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gs).textContent = '1';
      arr.push(mk('line', { class: 's-violet', x1: x, y1: 96, x2: x, y2: 68, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, gs));
      tips.push(mk('circle', { class: 'f-violet', cx: x, cy: 68, r: 4 }, gs));
      mk('text', { class: 'lb', x: x, y: 166, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gs).textContent = 'ion ' + (k + 1);
      const grp = mk('g', { class: 'ionbtn', role: 'button', tabindex: '0', 'aria-label': 'Flip ion ' + (k + 1) }, gs);
      mk('circle', { class: 'ring', cx: x, cy: 200, r: 19, fill: 'transparent', 'stroke-width': 2 }, grp);
      halos.push(mk('circle', { class: 'f-gold', cx: x, cy: 200, r: 13, opacity: 0.2 }, grp));
      mk('circle', { class: 'f-gold', cx: x, cy: 200, r: 6 }, grp);
      groups.push(grp);
    });
    const beam = $('t6-beam'), gbeam = $('t6-gbeam'), st = $('t6-status');
    let pulse = null, demo = !reduceMotion, wait = 1.0, di = 0, msg = 'All five ions start in 0.';
    const seq = [['one', 1], ['one', 3], ['all'], ['reset']];
    function start(kind, i) {
      if (kind === 'reset') { for (let k = 0; k < N; k++) th[k] = 0; pulse = null; msg = 'All five ions start in 0.'; return; }
      const targets = kind === 'all' ? [0, 1, 2, 3, 4] : [i];
      pulse = { targets, from: targets.map(k => th[k]), d: kind === 'all' ? Math.PI / 2 : Math.PI, t: 0, dur: 1.1, kind, i };
      msg = kind === 'all' ? 'One wide beam turns every ion a quarter turn, into 50/50 superpositions.' : 'The beam lands on ion ' + (i + 1) + ' and flips only that qubit.';
    }
    groups.forEach((grp, i) => {
      const go = () => { demo = false; start('one', i); ctl.resume(); };
      grp.addEventListener('click', go);
      grp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $('t6-all').addEventListener('click', () => { demo = false; start('all'); ctl.resume(); });
    $('t6-reset').addEventListener('click', () => { demo = false; start('reset'); ctl.resume(); });
    return {
      step(dt) {
        if (demo && !pulse) { wait -= dt; if (wait <= 0) { const s = seq[di % seq.length]; di++; start(s[0], s[1]); wait = s[0] === 'reset' ? 1.2 : 1.5; } }
        if (pulse) {
          pulse.t += dt;
          const f = Math.min(1, pulse.t / pulse.dur), e = sm(f);
          pulse.targets.forEach((k, j) => { th[k] = pulse.from[j] + pulse.d * e; });
          if (f >= 1) pulse = null;
        }
      },
      draw() {
        for (let k = 0; k < N; k++) {
          const tx = X[k] + 28 * Math.sin(th[k]), ty = 96 - 28 * Math.cos(th[k]);
          arr[k].setAttribute('x2', tx.toFixed(1)); arr[k].setAttribute('y2', ty.toFixed(1));
          tips[k].setAttribute('cx', tx.toFixed(1)); tips[k].setAttribute('cy', ty.toFixed(1));
        }
        const on = !!pulse;
        if (on && pulse.kind === 'one') {
          const x = X[pulse.i];
          beam.setAttribute('points', (x - 16) + ',292 ' + (x + 16) + ',292 ' + (x + 4) + ',208 ' + (x - 4) + ',208');
          beam.setAttribute('opacity', 0.4);
        } else beam.setAttribute('opacity', 0);
        gbeam.setAttribute('opacity', on && pulse.kind === 'all' ? 0.3 : 0);
        halos.forEach((h, k) => h.setAttribute('opacity', on && pulse.targets.includes(k) ? 0.55 : 0.2));
        const p1 = th.map(t => Math.round(100 * (1 - Math.cos(t)) / 2));
        st.textContent = msg + ' Chance of reading 1: ' + p1.map((p, k) => 'ion ' + (k + 1) + ' ' + p + '%').join(', ') + '.';
      }
    };
  });

  addAnim('fig-7', () => {
    const X = [115, 205, 295, 385, 475, 565], N = 6, BW = 560 / 36;
    const gi = $('t7-ions'), gp = $('t7-ph'), gt = $('t7-txt'), gb = $('t7-bars'), nTxt = $('t7-n'), st = $('t7-status');
    const halos = [], cores = [], cTxt = [], bTxt = [];
    X.forEach(x => {
      halos.push(mk('circle', { class: 'f-gold', cx: x, cy: 102, r: 15, opacity: 0 }, gi));
      cores.push(mk('circle', { class: 'f-dot', cx: x, cy: 102, r: 6 }, gi));
      cTxt.push(mk('text', { class: 'lb-m', x: x, y: 170, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gt));
      bTxt.push(mk('text', { class: 'lb-s', x: x, y: 192, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gt));
    });
    const h0 = new Array(36).fill(0), h1 = new Array(36).fill(0);
    const r0 = [], r1 = [];
    for (let c = 0; c < 36; c++) {
      r0.push(mk('rect', { class: 'f-ice', x: (60 + c * BW + 1).toFixed(1), y: 330, width: (BW - 2).toFixed(1), height: 0 }, gb));
      r1.push(mk('rect', { class: 'f-gold', x: (60 + c * BW + 1).toFixed(1), y: 330, width: (BW - 2).toFixed(1), height: 0 }, gb));
    }
    const brightCount = () => Drawings.random() < 0.005 ? poisson(3) : poisson(20);
    const addSample = (bit, c) => { const k = Math.min(35, c); if (bit) h1[k]++; else h0[k]++; };
    let total = 0;
    const WIN = 2.2, SHOW = 1.4;
    let t = 0, bits = [], counts = [], shown = [], dots = [], plan = [];
    function newShot() {
      bits = X.map(() => (Drawings.random() < 0.5 ? 1 : 0));
      counts = bits.map(b => (b ? brightCount() : poisson(0.2)));
      shown = X.map(() => 0);
      plan = [];
      counts.forEach((c, i) => { for (let k = 0; k < c; k++) plan.push({ i, at: Drawings.random() * (WIN - 0.45) }); });
      plan.sort((a, b) => a.at - b.at);
      t = 0;
    }
    function bank() {
      bits.forEach((b, i) => addSample(b, counts[i]));
      for (let k = 0; k < 40; k++) { const b = Drawings.random() < 0.5 ? 1 : 0; addSample(b, b ? brightCount() : poisson(0.2)); }
      total += 46;
    }
    for (let k = 0; k < 7; k++) { newShot(); bank(); }
    newShot();
    return {
      step(dt) {
        t += dt;
        while (plan.length && plan[0].at <= t) { const p = plan.shift(); dots.push({ i: p.i, age: 0, dx: (Drawings.random() - 0.5) * 20, el: mk('circle', { class: 'f-gold', r: 2.6 }, gp) }); }
        dots = dots.filter(d => { d.age += dt; if (d.age >= 0.4) { shown[d.i]++; d.el.remove(); return false; } return true; });
        if (t >= WIN + SHOW) { bank(); newShot(); }
      },
      draw() {
        const win = t < WIN;
        X.forEach((x, i) => {
          const lit = bits[i] === 1 && win;
          halos[i].setAttribute('opacity', lit ? (0.55 + 0.15 * Math.sin(t * 14 + i)).toFixed(2) : 0);
          cores[i].setAttribute('class', bits[i] === 1 ? 'f-gold' : 'f-dot');
          cTxt[i].textContent = String(win ? shown[i] : counts[i]) + ' photons';
          bTxt[i].textContent = win ? '' : String(bits[i]);
        });
        for (const d of dots) {
          const f = d.age / 0.4;
          d.el.setAttribute('cx', (X[d.i] + d.dx * f).toFixed(1));
          d.el.setAttribute('cy', (96 - 56 * f).toFixed(1));
        }
        let mx = 1;
        for (let c = 0; c < 36; c++) mx = Math.max(mx, h0[c] + h1[c]);
        const sc = 95 / mx;
        for (let c = 0; c < 36; c++) {
          const a = h0[c] * sc, b = h1[c] * sc;
          r0[c].setAttribute('y', (330 - a).toFixed(1)); r0[c].setAttribute('height', a.toFixed(1));
          r1[c].setAttribute('y', (330 - a - b).toFixed(1)); r1[c].setAttribute('height', b.toFixed(1));
        }
        nTxt.textContent = 'Shots in chart: ' + total.toLocaleString();
        st.textContent = win ? 'The readout laser is on. Bright ions send photons to the camera.' : 'Result of this shot: ' + bits.join('') + '. Bright means 1, dark means 0.';
      }
    };
  });

  addAnim('fig-8', (ctl) => {
    const a = $('t8-a'), b = $('t8-b'), spr = $('t8-spring'), area = $('t8-area'), trace = $('t8-trace'), dot = $('t8-dot'), st = $('t8-status');
    const bars = [0, 1, 2, 3].map(k => $('t8-p' + k)), pct = [0, 1, 2, 3].map(k => $('t8-t' + k));
    const OX = 360, OY = 170, RL = 60;
    const P = th => [OX + RL * Math.sin(th), OY - RL + RL * Math.cos(th)];
    const DUR = { idle: 1.0, gate: 4.0, done: 2.6 };
    let phase = 'idle', pt = 0, demo = !reduceMotion, T = 0;
    const go = p => { phase = p; pt = 0; };
    $('t8-run').addEventListener('click', () => { demo = false; go('gate'); ctl.resume(); });
    $('t8-reset').addEventListener('click', () => { demo = false; go('idle'); ctl.resume(); });
    return {
      step(dt) {
        T += dt; pt += dt;
        if (phase === 'gate' && pt >= DUR.gate) go('done');
        else if (demo && phase === 'idle' && pt >= DUR.idle) go('gate');
        else if (demo && phase === 'done' && pt >= DUR.done) go('idle');
      },
      draw() {
        const th = phase === 'idle' ? 0 : phase === 'gate' ? 2 * Math.PI * Math.min(1, pt / DUR.gate) : 2 * Math.PI;
        const env = phase === 'gate' ? Math.sin(th / 2) : 0;
        const d = 16 * env * Math.sin(2 * Math.PI * 2.2 * T);
        const xa = 90 + d, xb = 170 + d;
        a.setAttribute('cx', xa.toFixed(1)); b.setAttribute('cx', xb.toFixed(1));
        spr.setAttribute('d', spring(xa + 10, 110, xb - 10, 110, 10, 5));
        if (th > 0.001) {
          const n = Math.max(2, Math.round(th / (2 * Math.PI) * 80));
          let dd = 'M' + OX + ' ' + OY;
          for (let k = 1; k <= n; k++) { const q = P(th * k / n); dd += ' L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
          trace.setAttribute('d', dd); area.setAttribute('d', dd + ' Z');
        } else { trace.removeAttribute('d'); area.removeAttribute('d'); }
        const q = P(th);
        dot.setAttribute('cx', q[0].toFixed(1)); dot.setAttribute('cy', q[1].toFixed(1));
        const phi = (Math.PI / 4) * (th - Math.sin(th)) / (2 * Math.PI);
        const pr = [Math.cos(phi) ** 2, 0, 0, Math.sin(phi) ** 2];
        pr.forEach((p, k) => { bars[k].setAttribute('width', (110 * p).toFixed(1)); pct[k].textContent = Math.round(100 * p) + '%'; });
        st.textContent = phase === 'idle' ? 'Both ions start in 0, so the pair reads 00.'
          : phase === 'gate' ? (th < Math.PI ? 'The laser pushes the pair, and their shared motion grows.' : 'The motion loops back toward rest, leaving a shift that depends on both qubits.')
          : 'The motion is back at rest and the pair is entangled: 50% 00, 50% 11.';
      }
    };
  });

  addAnim('fig-9', (ctl) => {
    const RUN = 8, HOLD = 1.5, RATIO = 450;
    const X1 = t => 50 + 250 * t / RUN, X2 = t => 380 + 250 * t / RUN, Y = f => 300 - 76 * f;
    const qs = Array.from({ length: 24 }, (_, i) => probit((i + 0.5) / 24));
    const sl = $('t9-noise'), out = $('t9-out'), st = $('t9-status');
    const names = ['very low', 'very low', 'low', 'low', 'medium', 'medium', 'high', 'high', 'very high', 'very high'];
    let sig = 0.14 * Number(sl.value);
    const mkArrows = (g, cx) => qs.map(() => mk('line', { x1: cx, y1: 108, x2: cx + 58, y2: 108, class: 's-ice', 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: 0.55 }, g));
    const aL = mkArrows($('t9-arrL'), 175), aR = mkArrows($('t9-arrR'), 505);
    const avL = $('t9-avL'), avLt = $('t9-avLt'), avR = $('t9-avR'), avRt = $('t9-avRt');
    const l1 = $('t9-l1'), l2 = $('t9-l2'), i1 = $('t9-i1'), i2 = $('t9-i2');
    const avg = (t, s) => { let x = 0, y = 0; qs.forEach(g => { x += Math.cos(s * g * t); y += Math.sin(s * g * t); }); return [x / qs.length, y / qs.length]; };
    function ideal() {
      let d1 = '', d2 = '';
      for (let k = 0; k <= 80; k++) {
        const t = k / 80 * RUN;
        d1 += (k ? 'L' : 'M') + X1(t).toFixed(1) + ' ' + Y(Math.exp(-((sig * t) ** 2) / 2)).toFixed(1);
        d2 += (k ? 'L' : 'M') + X2(t).toFixed(1) + ' ' + Y(Math.exp(-((sig / RATIO * t) ** 2) / 2)).toFixed(1);
      }
      i1.setAttribute('d', d1); i2.setAttribute('d', d2);
    }
    let tRun = 0, nextS = 0, s1 = [], s2 = [];
    function sample(t) {
      while (nextS <= t + 1e-9) {
        const a = avg(nextS, sig), b = avg(nextS, sig / RATIO);
        s1.push([nextS, Math.hypot(a[0], a[1])]); s2.push([nextS, Math.hypot(b[0], b[1])]);
        nextS += 0.1;
      }
    }
    function reset() { tRun = 0; nextS = 0; s1 = []; s2 = []; sample(0); }
    const fmt = () => { out.textContent = names[Number(sl.value) - 1]; };
    sl.addEventListener('input', () => { sig = 0.14 * Number(sl.value); fmt(); ideal(); reset(); ctl.resume(); });
    fmt(); ideal(); reset();
    const setAvg = (ln, tp, cx, m) => { const x = (cx + 58 * m[0]).toFixed(1), y = (108 - 58 * m[1]).toFixed(1); ln.setAttribute('x2', x); ln.setAttribute('y2', y); tp.setAttribute('cx', x); tp.setAttribute('cy', y); };
    const line = (s, X) => s.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('');
    return {
      step(dt) { tRun += dt; if (tRun > RUN + HOLD) reset(); else if (tRun <= RUN) sample(tRun); },
      draw() {
        const t = Math.min(tRun, RUN);
        qs.forEach((g, i) => {
          const a1 = sig * g * t, a2 = sig / RATIO * g * t;
          aL[i].setAttribute('x2', (175 + 58 * Math.cos(a1)).toFixed(1)); aL[i].setAttribute('y2', (108 - 58 * Math.sin(a1)).toFixed(1));
          aR[i].setAttribute('x2', (505 + 58 * Math.cos(a2)).toFixed(1)); aR[i].setAttribute('y2', (108 - 58 * Math.sin(a2)).toFixed(1));
        });
        const m1 = avg(t, sig), m2 = avg(t, sig / RATIO);
        setAvg(avL, avLt, 175, m1); setAvg(avR, avRt, 505, m2);
        l1.setAttribute('d', line(s1, X1)); l2.setAttribute('d', line(s2, X2));
        st.textContent = 'Average arrow length: ordinary levels ' + Math.round(100 * Math.hypot(m1[0], m1[1])) + '%, clock levels ' + Math.round(100 * Math.hypot(m2[0], m2[1])) + '%.';
      }
    };
  });

  addAnim('fig-10', () => {
    const pts = [[125, 68], [340, 68], [555, 68], [555, 178], [340, 178], [125, 178], [125, 68]];
    const seg = [];
    let tot = 0;
    for (let i = 0; i < 6; i++) { const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(L); tot += L; }
    const S_RES = seg[0] + seg[1] + seg[2] + seg[3] + seg[4];
    const posAt = s0 => {
      let s = s0, i = 0;
      while (i < 5 && s > seg[i]) { s -= seg[i]; i++; }
      const f = Math.min(1, s / seg[i]);
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    };
    const boxes = [[40, 40], [255, 40], [470, 40], [470, 150], [255, 150], [40, 150]].map((b, k) => ({ x: b[0], y: b[1], g: $('t10-b' + k) }));
    const inBox = (b, p) => p[0] >= b.x && p[0] <= b.x + 170 && p[1] >= b.y && p[1] <= b.y + 56;
    const OUT = ['00', '01', '10', '11'], PRB = [0.4975, 0.0025, 0.0025, 0.4975];
    const sample = () => { let rr = Drawings.random(), k = 0; while (k < 3 && rr > PRB[k]) { rr -= PRB[k]; k++; } return k; };
    const TARGET = 4000;
    const dur = n => n < 3 ? 4.0 : n < 6 ? [2.0, 1.0, 0.5][n - 3] : 0;
    let cnt = [0, 0, 0, 0], total = 0, shotN = 0, s = 0, counted = false, holdT = 0, mode = 'slow';
    const shotTxt = $('t10-shot'), pk = $('t10-pk'), ht = $('t10-ht');
    const bars = [0, 1, 2, 3].map(k => ({ r: $('t10-h' + k), t: $('t10-p' + k) }));
    function addShot() { const k = sample(); cnt[k]++; total++; shotTxt.textContent = 'this shot: ' + OUT[k]; }
    function reset() { cnt = [0, 0, 0, 0]; total = 0; shotN = 0; s = 0; counted = false; holdT = 0; mode = 'slow'; shotTxt.textContent = 'waiting for a shot'; }
    return {
      step(dt) {
        if (mode === 'slow') {
          const D = dur(shotN);
          if (D === 0) { mode = 'fast'; return; }
          s += tot * dt / D;
          if (!counted && s >= S_RES) { addShot(); counted = true; }
          if (s >= tot) { s -= tot; shotN++; counted = false; }
        } else if (mode === 'fast') {
          for (let i = 0; i < 40 && total < TARGET; i++) addShot();
          if (total >= TARGET) { mode = 'hold'; holdT = 0; }
        } else {
          holdT += dt;
          if (holdT > 3.5) reset();
        }
      },
      draw() {
        if (mode === 'slow') {
          const p = posAt(s), inside = boxes.some(b => inBox(b, p));
          pk.setAttribute('cx', p[0].toFixed(1)); pk.setAttribute('cy', p[1].toFixed(1));
          pk.setAttribute('opacity', inside ? 0 : 1);
          boxes.forEach(b => b.g.setAttribute('class', inBox(b, p) ? 'bx on' : 'bx'));
        } else {
          pk.setAttribute('opacity', 0);
          boxes.forEach(b => b.g.setAttribute('class', mode === 'fast' ? 'bx on' : 'bx'));
        }
        ht.textContent = mode === 'fast' ? 'Fast-forwarding: ' + total.toLocaleString() + ' shots'
          : 'Results after ' + total.toLocaleString() + (total === 1 ? ' shot' : ' shots');
        bars.forEach((b, k) => {
          const f = total ? cnt[k] / total : 0, h = Math.min(100, 180 * f);
          b.r.setAttribute('y', (360 - h).toFixed(1)); b.r.setAttribute('height', h.toFixed(1));
          b.t.setAttribute('y', (350 - h).toFixed(1));
          b.t.textContent = total ? (f > 0 && f < 0.01 ? '<1%' : Math.round(100 * f) + '%') : '';
        });
      }
    };
  });

  addAnim('fig-11', () => {
    const gE = $('t11-el'), curve = $('t11-curve'), ia = $('t11-a'), ib = $('t11-b'), ha = $('t11-ha'), hb = $('t11-hb'), link = $('t11-link'), glow = $('t11-glow'), gp = $('t11-ph'), st = $('t11-status');
    const els = [];
    for (let k = 0; k < 14; k++) { const at = { x: 60 + 40 * k, y: 196, width: 36, height: 26, rx: 3 }; mk('rect', { ...at, class: 'f-metal' }, gE); els.push(mk('rect', { ...at, class: 'f-violet-soft', opacity: 0.12 }, gE)); }      // kraft under violet, so that more violet is darker
    const S = 18;
    const depth = (x, w) => Math.min(1.3, w.reduce((acc, c) => acc + Math.exp(-((x - c) ** 2) / (2 * S * S)), 0));
    const yAt = (x, w) => 80 + 70 * depth(x, w);
    const segs = [[0, 1.0, [98, 178], [98, 178]], [1.0, 3.4, [98, 178], [326, 352]], [3.4, 5.0, [326, 352], [326, 352]], [5.0, 7.4, [326, 352], [498, 578]], [7.4, 9.0, [498, 578], [498, 578]], [9.0, 11.8, [498, 578], [98, 178]], [11.8, 12.5, [98, 178], [98, 178]]];
    const CY = 12.5;
    const posAt = t => {
      for (const sg of segs) if (t < sg[1]) { const f = sm(clamp((t - sg[0]) / (sg[1] - sg[0]), 0, 1)); return [sg[2][0] + (sg[3][0] - sg[2][0]) * f, sg[2][1] + (sg[3][1] - sg[2][1]) * f]; }
      return segs[0][2].slice();
    };
    let T = 0.3, ph = [], spawn = 0;
    return {
      step(dt) {
        T += dt;
        const t = T % CY;
        if (t > 7.5 && t < 8.9) {
          spawn += dt * 10;
          while (spawn >= 1) { spawn -= 1; const w = posAt(t), x = w[Drawings.random() < 0.5 ? 0 : 1]; ph.push({ x, y: yAt(x, w) - 12, age: 0, el: mk('circle', { r: 2.6, class: 'f-gold' }, gp) }); }
        }
        ph = ph.filter(p => { p.age += dt; p.y -= 110 * dt; if (p.age > 0.45) { p.el.remove(); return false; } return true; });
      },
      draw() {
        const t = T % CY, w = posAt(t);
        let d = '';
        for (let x = 60; x <= 620; x += 4) d += (x === 60 ? 'M' : 'L') + x + ' ' + yAt(x, w).toFixed(1);
        curve.setAttribute('d', d);
        els.forEach((e, k) => {
          const xc = 78 + 40 * k, v = Math.min(1, w.reduce((acc, c) => acc + Math.exp(-((xc - c) ** 2) / (2 * 26 * 26)), 0));
          e.setAttribute('opacity', (0.1 + 0.75 * v).toFixed(2));
        });
        const ya = yAt(w[0], w) - 9, yb = yAt(w[1], w) - 9;
        ia.setAttribute('cx', w[0].toFixed(1)); ia.setAttribute('cy', ya.toFixed(1));
        ib.setAttribute('cx', w[1].toFixed(1)); ib.setAttribute('cy', yb.toFixed(1));
        ha.setAttribute('cx', w[0].toFixed(1)); ha.setAttribute('cy', ya.toFixed(1));
        hb.setAttribute('cx', w[1].toFixed(1)); hb.setAttribute('cy', yb.toFixed(1));
        const gate = t >= 3.4 && t < 5.0, read = t >= 7.4 && t < 9.0;
        const hOp = read ? 0.6 + 0.15 * Math.sin(T * 12) : gate ? 0.35 : 0;
        ha.setAttribute('opacity', hOp.toFixed(2)); hb.setAttribute('opacity', hOp.toFixed(2));
        glow.setAttribute('opacity', gate ? (0.16 + 0.08 * Math.sin(T * 9)).toFixed(2) : 0);
        const linked = t >= 4.0 && t < 9.0;
        link.setAttribute('x1', w[0].toFixed(1)); link.setAttribute('y1', ya.toFixed(1));
        link.setAttribute('x2', w[1].toFixed(1)); link.setAttribute('y2', yb.toFixed(1));
        link.setAttribute('opacity', linked ? 1 : 0);
        for (const p of ph) { p.el.setAttribute('cx', p.x.toFixed(1)); p.el.setAttribute('cy', p.y.toFixed(1)); p.el.setAttribute('opacity', (1 - p.age / 0.45).toFixed(2)); }
        st.textContent = t < 1.0 ? 'Two ions wait in storage, each in its own pocket.'
          : t < 3.4 ? 'Changing the voltages slides the pockets along, carrying the ions to the gate zone.'
          : t < 5.0 ? 'The two pockets merge so the ions sit close together, and the lasers entangle them.'
          : t < 7.4 ? 'The pockets split and carry the ions on to the readout zone.'
          : t < 9.0 ? 'In the readout zone, a laser makes the ions glow to read their states.'
          : 'Then they head back to storage, ready for the next job.';
      }
    };
  });

  addAnim('fig-12', () => {
    const Q = [[85, 100], [175, 100], [265, 100], [85, 190], [175, 190], [265, 190]];
    const E = [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [1, 4], [2, 5]];
    const ge = $('t12-edges'), gq = $('t12-qs');
    const edges = E.map(([a, b]) => mk('line', { x1: Q[a][0], y1: Q[a][1], x2: Q[b][0], y2: Q[b][1], class: 's-line', 'stroke-width': 5, 'stroke-linecap': 'round' }, ge));
    Q.forEach(([x, y]) => mk('circle', { cx: x, cy: y, r: 18, class: 'f-panel s-ink3', 'stroke-width': 1.5 }, gq));
    const tA = $('t12-ta'), arc = $('t12-arc'), cL = $('t12-cL'), cR = $('t12-cR'), st = $('t12-status');
    const lerp = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    let T = 0.4;
    return {
      step(dt) { T += dt; },
      draw() {
        const t = T % 10;
        let pos = Q[0], count = 0, active = -1, cz = false;
        if (t < 1.2) { }
        else if (t < 2.8) { const f = (t - 1.2) / 1.6; pos = lerp(Q[0], Q[1], sm(f)); count = Math.min(3, 1 + Math.floor(3 * f)); active = 0; }
        else if (t < 4.4) { const f = (t - 2.8) / 1.6; pos = lerp(Q[1], Q[4], sm(f)); count = 3 + Math.min(3, 1 + Math.floor(3 * f)); active = 5; }
        else if (t < 5.6) { pos = Q[4]; count = 7; active = 3; cz = true; }
        else { pos = Q[4]; count = 7; }
        tA.setAttribute('transform', 'translate(' + pos[0].toFixed(1) + ' ' + pos[1].toFixed(1) + ')');
        tA.setAttribute('opacity', (t > 9.3 ? Math.max(0, 1 - (t - 9.3) / 0.7) : Math.min(1, t / 0.4)).toFixed(2));
        edges.forEach((e, i) => e.setAttribute('class', i === active ? (cz ? 's-green' : 's-violet') : 's-line'));
        cL.textContent = 'Two-qubit gates used: ' + count;
        const gate = t >= 1.2 && t < 2.4, done = t >= 2.4;
        arc.setAttribute('class', gate ? 's-violet' : done ? 's-green' : 's-heat');
        arc.setAttribute('stroke-dasharray', gate || done ? 'none' : '5 4');
        cR.textContent = 'Two-qubit gates used: ' + (t >= 1.2 ? 1 : 0);
        st.textContent = t < 1.2 ? 'Both machines need a CNOT between qubit A and qubit B.'
          : t < 5.6 ? 'Chip: SWAP gates walk A across the grid. Ions: the gate runs directly.'
          : 'Chip: 7 two-qubit gates. Ion chain: 1.';
      }
    };
  });

  addAnim('fig-13', (ctl) => {
    const gL = $('t13-L'), gEl = $('t13-E'), wave = $('t13-wave'), cnt = $('t13-count'), st = $('t13-status');
    const beams = [0, 1, 2, 3, 4, 5].map(i => $('t13-bm' + i)), halos = [0, 1, 2, 3, 4, 5].map(i => $('t13-h' + i));
    let mode = 'laser', mt = 0, T = 0, demo = !reduceMotion;
    const set = m => { mode = m; mt = 0; };
    $('t13-laser').addEventListener('click', () => { demo = false; set('laser'); ctl.resume(); });
    $('t13-elec').addEventListener('click', () => { demo = false; set('elec'); ctl.resume(); });
    return {
      step(dt) { T += dt; mt += dt; if (demo && mt > 6.5) set(mode === 'laser' ? 'elec' : 'laser'); },
      draw() {
        const L = mode === 'laser';
        gL.setAttribute('opacity', L ? 1 : 0.12);
        gEl.setAttribute('opacity', L ? 0 : 1);
        const k = Math.floor((T * 1.6) % 6), frac = (T * 1.6) % 1;
        beams.forEach((b, i) => b.setAttribute('opacity', L && i === k ? (0.95 - 0.5 * frac).toFixed(2) : (L ? 0.15 : 0.05)));
        let d = '';
        for (let x = 64; x <= 616; x += 4) d += (x === 64 ? 'M' : 'L') + x + ' ' + (214 + 5 * Math.sin(2 * Math.PI * x / 60 - T * 7)).toFixed(1);
        wave.setAttribute('d', d);
        halos.forEach((h, i) => h.setAttribute('opacity', i === k ? (0.75 - 0.45 * frac).toFixed(2) : 0.15));
        cnt.textContent = L ? 'Laser beams to aim for gates: 12, two per ion' : 'Laser beams to aim for gates: none. Lasers still cool and read the ions.';
        st.textContent = L ? 'Laser control: the optics steer a pair of beams onto each ion that needs a gate.'
          : 'Electronic control: signals in the chip wiring drive the gates on the ions right above it.';
      }
    };
  });

  addAnim('fig-14', () => {
    const fA = $('t14-fA'), fB = $('t14-fB'), LA = fA.getTotalLength(), LB = fB.getTotalLength();
    const pA = $('t14-pA'), pB = $('t14-pB'), hA = $('t14-hA'), hB = $('t14-hB'), bs = $('t14-bs'), d1 = $('t14-d1'), d2 = $('t14-d2');
    const link = $('t14-link'), ent = $('t14-ent'), cnt = $('t14-count'), st = $('t14-status');
    let at = 0, n = 0, wins = 0, cur = null;
    function next() {
      n++;
      cur = { a: Drawings.random() < 0.55, b: Drawings.random() < 0.55, la: 0.3 + 0.55 * Drawings.random(), lb: 0.3 + 0.55 * Drawings.random(), ok: Drawings.random() < 0.5, counted: false };
      cur.win = cur.a && cur.b && cur.ok;
      cur.dur = cur.win ? 4.2 : 2.0;
      at = 0;
    }
    next();
    const show = (p, path, L, alive, lost, t) => {
      if (t < 0.3 || t > 1.25) { p.setAttribute('opacity', 0); return; }
      const f = clamp((t - 0.3) / 0.9, 0, 1), ff = alive ? f : Math.min(f, lost);
      const q = path.getPointAtLength(L * ff);
      p.setAttribute('cx', q.x.toFixed(1)); p.setAttribute('cy', q.y.toFixed(1));
      p.setAttribute('opacity', alive || f < lost ? 1 : Math.max(0, 1 - (f - lost) * 6).toFixed(2));
    };
    return {
      step(dt) { at += dt; if (at >= cur.dur) next(); },
      draw() {
        const t = at, c = cur;
        const exc = t < 0.3 ? 1 - t / 0.3 : 0;
        hA.setAttribute('opacity', (0.25 + 0.6 * exc).toFixed(2));
        hB.setAttribute('opacity', (0.25 + 0.6 * exc).toFixed(2));
        show(pA, fA, LA, c.a, c.la, t);
        show(pB, fB, LB, c.b, c.lb, t);
        const both = c.a && c.b, after = t >= 1.2;
        bs.setAttribute('class', both && t >= 1.15 && t < 1.6 ? 'f-gold s-gold' : 'f-ice-soft s-ice');
        d1.setAttribute('class', after && both ? 'f-gold s-gold' : 'f-panel s-ink3');
        d2.setAttribute('class', after && c.win ? 'f-gold s-gold' : 'f-panel s-ink3');
        if (after && c.win && !c.counted) { c.counted = true; wins++; }
        link.setAttribute('opacity', after && c.win ? 1 : 0);
        ent.setAttribute('opacity', after && c.win ? 1 : 0);
        cnt.textContent = 'Attempts: ' + n + ' · Links made: ' + wins;
        st.textContent = t < 0.3 ? 'Attempt ' + n + ': a laser makes each network ion send out one photon.'
          : !after ? 'The photons travel down optical fibers toward the beam splitter.'
          : !both ? 'A photon was lost on the way. Try again.'
          : c.win ? 'Both detectors clicked in the right pattern, so the two ions are now entangled.'
          : 'The clicks came in the wrong pattern. Try again.';
      }
    };
  });

  addAnim('fig-15', () => {
    const X = t => 60 + 58 * (Math.log10(t) + 8);
    const ax = $('t15-axis');
    mk('line', { class: 's-ink3', x1: 60, y1: 232, x2: 640, y2: 232, 'stroke-width': 1 }, ax);
    const labs = ['10 ns', '', '1 µs', '', '100 µs', '', '10 ms', '', '1 s', '', '100 s'];
    for (let k = 0; k <= 10; k++) {
      const x = 60 + 58 * k;
      mk('line', { class: 's-ink3', x1: x, y1: 228, x2: x, y2: 236, 'stroke-width': 1 }, ax);
      if (labs[k]) mk('text', { class: 'lb-m', x: x, y: 250, 'text-anchor': k === 0 ? 'start' : k === 10 ? 'end' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = labs[k];
    }
    const sl = $('t15-n'), out = $('t15-out'), mS = $('t15-mS'), mI = $('t15-mI'), barS = $('t15-barS'), barI = $('t15-barI'), rd = $('t15-read');
    const GS = 5e-8, MS = 1e-4, GI = 1e-4, MI = 10;
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    const fmtT = s => {
      const f = (v, u) => (v >= 10 ? Math.round(v) : v.toFixed(1)) + ' ' + u;
      return s >= 1 ? f(s, 's') : s >= 1e-3 ? f(s * 1e3, 'ms') : s >= 1e-6 ? f(s * 1e6, 'µs') : Math.round(s * 1e9) + ' ns';
    };
    const tri = (x, y) => (x - 7).toFixed(1) + ',' + (y - 24) + ' ' + (x + 7).toFixed(1) + ',' + (y - 24) + ' ' + x.toFixed(1) + ',' + (y - 12);
    return {
      step(dt) {
        if (!demo) return;
        T += dt;
        sl.value = (3.15 + 1.65 * Math.sin(2 * Math.PI * T / 14 - Math.PI / 2)).toFixed(2);
      },
      draw() {
        const N = Number(Math.pow(10, Number(sl.value)).toPrecision(2));
        const rS = N * GS, rI = N * GI, fS = rS <= MS, fI = rI <= MI;
        mS.setAttribute('points', tri(X(rS), 96));
        mI.setAttribute('points', tri(X(rI), 186));
        barS.setAttribute('class', fS ? 'f-ice-soft s-ice' : 'f-heat-soft s-heat');
        barI.setAttribute('class', fI ? 'f-ice-soft s-ice' : 'f-heat-soft s-heat');
        out.textContent = N.toLocaleString() + ' gates';
        rd.textContent = N.toLocaleString() + ' gates in a row take ' + fmtT(rS) + ' on a superconducting chip' + (fS ? ' (fits in memory)' : ' (runs out of memory)') + ' and ' + fmtT(rI) + ' on trapped ions' + (fI ? ' (fits in memory).' : ' (runs out of memory).');
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-0": {"steps": [[0, 0], [0, 46], [47, 98], [99, 158], [159, 193]], "careful": 1},
    "fig-1": {"steps": [[101, 101], [101, 136], [136, 205], [205, 269]]},
    "fig-2": {"steps": [[0, 0], [0, 40], [40, 126], [126, 182]], "acts": [{"turn": "t2-speed", "at": 127, "to": 146, "goal": 5.0}]},
    "fig-3": {"steps": [[0, 0], [0, 23], [24, 36], [69, 96], [97, 108]]},
    "fig-4": {"steps": [[0, 0], [0, 100], [100, 203], [203, 260]]},
    "fig-5": {"steps": [[34, 34], [36, 119], [119, 203], [203, 255], [255, 314]]},
    "fig-6": {"steps": [[1, 1], [20, 94], [124, 146]], "careful": 1},
    "fig-7": {"steps": [[0, 0], [0, 43], [43, 45], [72, 320, 2]]},
    "fig-8": {"steps": [[1, 1], [20, 60], [61, 100]]},
    "fig-9": {"steps": [[0, 0], [0, 80], [80, 160], [188, 352, 2]], "acts": [{"turn": "t9-noise", "at": 189, "to": 198, "goal": 10.0}]},
    "fig-10": {"steps": [[0, 0], [0, 80], [240, 344]]},
    "fig-11": {"steps": [[1, 1], [14, 62], [63, 94], [95, 142], [143, 173], [174, 230]]},
    "fig-12": {"steps": [[1, 1], [16, 81], [178, 191]]},
    "fig-13": {"steps": [[0, 0], [0, 130], [130, 260]]},
    "fig-14": {"steps": [[0, 0], [0, 5], [5, 23], [23, 25], [40, 64], [64, 73]], "careful": 1},
    "fig-15": {"steps": [[2, 2], [6, 49], [53, 69], [93, 148]], "acts": [{"turn": "t15-n", "at": 0, "to": 2, "goal": 2.0}, {"turn": "t15-n", "at": 3, "to": 50, "goal": 3.3}, {"turn": "t15-n", "at": 51, "to": 70, "goal": 3.6}, {"turn": "t15-n", "at": 91, "to": 150, "goal": 5.0}]}
  });
})();
