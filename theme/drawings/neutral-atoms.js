// The drawings of the guide "How a neutral-atom quantum computer works". Each one says how it moves on by a little time and how it is drawn.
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
  const lerp = (a, b, f) => a + (b - a) * f;
  const gauss = () => { let a = 0, b = 0; while (a === 0) a = Drawings.random(); while (b === 0) b = Drawings.random(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
  const poisson = m => { const L = Math.exp(-m); let k = 0, p = 1; do { k++; p *= Drawings.random(); } while (p > L); return k - 1; };
  const probit = p => {
    const q = p < 0.5 ? p : 1 - p, t = Math.sqrt(-2 * Math.log(q));
    const x = t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t * t * t);
    return p < 0.5 ? -x : x;
  };
  const packet = (xc, yc, ph, amp, half) => {
    let d = '';
    for (let s = -half; s <= half + 0.01; s += 1.5) {
      const e = Math.exp(-(s * s) / (half * half / 3));
      d += (s === -half ? 'M' : 'L') + (xc + s).toFixed(1) + ' ' + (yc + amp * e * Math.sin(0.8 * s - ph)).toFixed(1);
    }
    return d;
  };
  const pressed = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k ? 'true' : 'false'));
  /* fig-0: the whole machine */
  addAnim('fig-0', () => {
    const grid = $('n0-grid'), cone = $('n0-cone'), band = $('n0-band'), gateOn = $('n0-gateOn'), twOn = $('n0-twOn'), gp = $('n0-ph'), ans = $('n0-ans'), st = $('n0-status');
    const P = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
      const x = 374 + 26 * c, y = 102 + 26 * r;
      P.push({ x, y, bit: 0,
        spot: mk('circle', { cx: x, cy: y, r: 9, class: 'f-heat', opacity: 0 }, grid),
        halo: mk('circle', { cx: x, cy: y, r: 10, class: 'f-gold', opacity: 0 }, grid),
        core: mk('circle', { cx: x, cy: y, r: 4.5, class: 'f-gold', opacity: 0 }, grid) });
    }
    const CYC = 12;
    let T = 1.5, acc = 0, ph = [], cyc = -1;
    return {
      step(dt) {
        T += dt;
        const t = T % CYC, k = Math.floor(T / CYC);
        if (k !== cyc) { cyc = k; P.forEach(p => { p.bit = Drawings.random() < 0.45 ? 1 : 0; }); }
        if (t > 6.6 && t < 8.6) {
          acc += dt * 10;
          const lit = P.filter(p => !p.bit);
          while (acc >= 1) {
            acc -= 1;
            const p = lit[Math.floor(Drawings.random() * lit.length)];
            if (p) ph.push({ x0: p.x, y0: p.y, s: 0, el: mk('circle', { r: 2.8, class: 'f-gold' }, gp) });
          }
        }
        ph = ph.filter(p => { p.s += dt / 0.8; if (p.s >= 1) { p.el.remove(); return false; } return true; });
      },
      draw() {
        const t = T % CYC;
        const ramp = clamp(t / 1.2, 0, 1);
        cone.setAttribute('opacity', (0.1 * ramp).toFixed(3));
        twOn.setAttribute('opacity', ramp.toFixed(2));
        twOn.setAttribute('stroke-dashoffset', (-T * 50).toFixed(1));
        const gate = t >= 2.6 && t < 5.2;
        gateOn.setAttribute('opacity', gate ? 1 : 0);
        gateOn.setAttribute('stroke-dashoffset', (-T * 80).toFixed(1));
        band.setAttribute('opacity', gate ? (0.12 + 0.07 * Math.sin(T * 9)).toFixed(3) : 0);
        const load = clamp((t - 0.7) / 0.7, 0, 1);
        const fade = t >= 10.4 ? clamp(1 - (t - 10.4) / 0.6, 0, 1) : 1;
        P.forEach((p, i) => {
          p.spot.setAttribute('opacity', (0.28 * ramp).toFixed(3));
          let op = load * fade, y = p.y;
          if (p.bit && t >= 5.2) { const f = clamp((t - 5.2) / 1.0, 0, 1); y = p.y - 34 * sm(f); op *= 1 - f; }
          p.core.setAttribute('cy', y.toFixed(1));
          p.core.setAttribute('opacity', op.toFixed(2));
          const glow = (!p.bit && t >= 6.4 && t < 8.8) ? 0.5 + 0.15 * Math.sin(T * 11 + i) : 0;
          p.halo.setAttribute('opacity', (glow * fade).toFixed(2));
        });
        for (const q of ph) {
          let x, y;
          if (q.s < 0.55) { const f = q.s / 0.55; x = lerp(q.x0, 465, f); y = lerp(q.y0, 262, f); }
          else if (q.s < 0.8) { const f = (q.s - 0.55) / 0.25; x = 465; y = lerp(262, 304, f); }
          else { const f = (q.s - 0.8) / 0.2; x = 465; y = lerp(304, 336, f); }
          q.el.setAttribute('cx', x.toFixed(1)); q.el.setAttribute('cy', y.toFixed(1));
        }
        if (t >= 8.8 && t < 10.4) {
          const f = (t - 8.8) / 1.6;
          ans.setAttribute('cx', (415 - 223 * f).toFixed(1)); ans.setAttribute('opacity', 1);
        } else ans.setAttribute('opacity', 0);
        st.textContent = t < 2.6 ? 'One laser, split into a grid of spots, holds one atom in each spot.'
          : t < 5.2 ? 'Laser pulses and microwaves run your program on the atoms.'
          : t < 6.4 ? 'A beam pushes away every atom that ended in 1.'
          : t < 8.8 ? 'The atoms left behind glow. Their light goes back down through the lens to the camera.'
          : t < 10.4 ? 'The camera picture becomes the answer. An atom there reads 0, and an empty spot reads 1.'
          : 'Then the atoms are reloaded and the run repeats.';
      }
    };
  });

  /* fig-1: the magneto-optical trap */
  addAnim('fig-1', () => {
    const g = $('n1-atoms'), cnt = $('n1-count'), st = $('n1-status');
    const dl = [0, 1, 2, 3].map(i => $('n1-d' + i));
    const CX = 430, CY = 140, GAM = 3.2, K = 6, AMAX = 430, SIGV = 40;
    let atoms = [], spawn = 0, T = 0, nCloud = 0;
    function add() {
      const is87 = Drawings.random() < 0.3;
      atoms.push({ x: 80, y: CY + (Drawings.random() - 0.5) * 28, vx: 140 + Drawings.random() * 560, vy: (Drawings.random() - 0.5) * 44, is87, age: 0, dying: 0,
        el: mk('circle', { r: 3.6, class: is87 ? 'f-gold' : 'f-dot', cx: 80, cy: CY }, g) });
    }
    const api = {
      step(dt) {
        T += dt;
        spawn -= dt;
        if (spawn <= 0) { spawn = 0.16 + Drawings.random() * 0.12; add(); }
        const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n;
        for (const a of atoms) {
          a.age += dt;
          for (let s = 0; s < n; s++) {
            let ax = 0, ay = 0;
            if (a.is87) {
              const inH = a.x > 250 && a.x < 610 && Math.abs(a.y - CY) < 40;
              const inV = Math.abs(a.x - CX) < 40 && a.y > 22 && a.y < 258;
              if (inH) ax = clamp(-GAM * a.vx - K * (a.x - CX), -AMAX, AMAX);
              if (inV) ay = clamp(-GAM * a.vy - K * (a.y - CY), -AMAX, AMAX);
              if (inH && inV) { const q = SIGV * Math.sqrt(h); a.vx += q * gauss(); a.vy += q * gauss(); }
            }
            a.vx += ax * h; a.vy += ay * h; a.x += a.vx * h; a.y += a.vy * h;
          }
          if (a.dying) a.dying += dt;
        }
        const cloud = atoms.filter(a => a.is87 && !a.dying && Math.abs(a.x - CX) < 32 && Math.abs(a.y - CY) < 32 && Math.hypot(a.vx, a.vy) < 70);
        nCloud = cloud.length;
        if (cloud.length > 30) { cloud.sort((p, q) => q.age - p.age); cloud[0].dying = 0.0001; }
        atoms = atoms.filter(a => {
          const gone = a.x > 690 || a.x < -10 || a.y < -10 || a.y > 330 || a.dying > 0.6;
          if (gone) a.el.remove();
          return !gone;
        });
      },
      draw() {
        for (const a of atoms) {
          a.el.setAttribute('cx', a.x.toFixed(1)); a.el.setAttribute('cy', a.y.toFixed(1));
          const op = a.dying ? Math.max(0, 1 - a.dying / 0.6) : clamp((690 - a.x) / 30, 0, 1);
          a.el.setAttribute('opacity', op.toFixed(2));
        }
        dl.forEach(l => l.setAttribute('stroke-dashoffset', (-T * 60).toFixed(1)));
        cnt.textContent = 'Rubidium-87 atoms in the cloud: ' + nCloud;
        st.textContent = 'Slow rubidium-87 atoms get braked and gather in the middle. Fast ones overshoot, and rubidium-85 ignores the light.';
      }
    };
    for (let i = 0; i < 1500; i++) api.step(1 / 60);
    return api;
  });

  /* fig-2: how light holds an atom */
  addAnim('fig-2', (ctl) => {
    const field = $('n2-field'), cloud = $('n2-cloud'), nuc = $('n2-nuc'), plus = $('n2-plus'), minus = $('n2-minus'), stepT = $('n2-step');
    const beam = $('n2-beam'), beamT = $('n2-beamT'), curve = $('n2-curve'), ball = $('n2-ball'), depth = $('n2-depth'), depthT = $('n2-depthT'), msg = $('n2-msg');
    const bRed = $('n2-red'), bBlue = $('n2-blue'), sl = $('n2-temp'), out = $('n2-out');
    const BX = 505, Y0 = 230, D = 52, W = 40, G = 123;
    const TEMPS = [['10 µK', 0.02], ['100 µK', 0.2], ['1 mK', 1.08], ['10 mK', 10], ['300 K, room temperature', 3e5]];
    let red = true, x = 0, v = 0, T = 0, esc = false, hold = 0;
    let L = '', R = '';
    for (let y = 26; y <= 166; y += 4) {
      const w = 10 * Math.sqrt(1 + ((y - 96) / 22) ** 2);
      L += (y === 26 ? 'M' : 'L') + (BX - w).toFixed(1) + ' ' + y;
      R = 'L' + (BX + w).toFixed(1) + ' ' + y + R;
    }
    beam.setAttribute('d', L + R + 'Z');
    const yCurve = u => Y0 + (red ? 1 : -1) * D * Math.exp(-2 * u * u / (W * W));
    function drawCurve() {
      let d = '';
      for (let px = 345; px <= 655; px += 3) d += (px === 345 ? 'M' : 'L') + px + ' ' + yCurve(px - BX).toFixed(1);
      curve.setAttribute('d', d);
    }
    function reset() {
      const E = TEMPS[Number(sl.value)][1];
      esc = false; hold = 0;
      if (red) { x = 0; v = Math.sqrt(2 * G * E * D) * (Drawings.random() < 0.5 ? 1 : -1); }
      else { x = (Drawings.random() < 0.5 ? -1 : 1) * (0.5 + Drawings.random()); v = Math.sign(x) * (4 + Math.sqrt(2 * G * Math.min(E, 50) * D) * 0.05); }
    }
    function setRed(on) {
      red = on;
      pressed([bRed, bBlue], on ? 0 : 1);
      beam.setAttribute('class', on ? 'f-heat' : 'f-ice');
      beamT.textContent = on ? 'tweezer beam' : 'bluer beam';
      depth.setAttribute('opacity', on ? 1 : 0); depthT.setAttribute('opacity', on ? 1 : 0);
      drawCurve(); reset();
    }
    bRed.addEventListener('click', () => { setRed(true); ctl.resume(); });
    bBlue.addEventListener('click', () => { setRed(false); ctl.resume(); });
    sl.addEventListener('input', () => { out.textContent = TEMPS[Number(sl.value)][0]; reset(); ctl.resume(); });
    out.textContent = TEMPS[Number(sl.value)][0];
    setRed(true);
    return {
      step(dt) {
        T += dt;
        if (esc) { hold += dt; if (hold > 1.4) reset(); return; }
        const n = Math.max(1, Math.ceil(dt * 400)), h = dt / n, s = red ? 1 : -1;
        for (let k = 0; k < n; k++) {
          const e = Math.exp(-2 * x * x / (W * W));
          const a = G * s * D * (-4 * x / (W * W)) * e;
          v += a * h; x += v * h;
          if (Math.abs(x) > 165) { esc = true; break; }
        }
      },
      draw() {
        const Ef = Math.cos(2 * Math.PI * 0.55 * T), s = red ? 1 : -1;
        field.setAttribute('x1', (160 - 44 * Ef).toFixed(1)); field.setAttribute('x2', (160 + 44 * Ef).toFixed(1));
        field.setAttribute('opacity', Math.abs(Ef) < 0.1 ? 0 : 1);
        const dsp = 10 * Ef * s;
        cloud.setAttribute('cx', (160 - dsp).toFixed(1)); cloud.setAttribute('rx', (40 + 5 * Math.abs(Ef)).toFixed(1));
        nuc.setAttribute('cx', (160 + 0.4 * dsp).toFixed(1));
        const side = (Ef * s) >= 0 ? 1 : -1, po = Math.min(1, Math.abs(Ef) * 1.6).toFixed(2);
        plus.setAttribute('x', (160 + 58 * side).toFixed(1)); minus.setAttribute('x', (160 - 58 * side).toFixed(1));
        plus.setAttribute('opacity', po); minus.setAttribute('opacity', po);
        stepT.textContent = red ? 'Redder light: stretches in step' : 'Bluer light: stretches against it';
        if (esc || Math.abs(x) > 160) ball.setAttribute('opacity', 0);
        else { ball.setAttribute('opacity', 1); ball.setAttribute('cx', (BX + x).toFixed(1)); ball.setAttribute('cy', (yCurve(x) - 7).toFixed(1)); }
        const k = Number(sl.value);
        msg.textContent = !red ? 'Pushed out of the bright spot.'
          : esc ? (k === 4 ? 'A room-temperature atom flies straight out.' : 'Too warm: it climbs over the rim and escapes.')
          : k <= 1 ? 'Trapped: it barely moves in the bowl.' : 'Just about holding on near the rim.';
      }
    };
  });

  /* fig-3: one laser, many spots */
  addAnim('fig-3', (ctl) => {
    const gs = $('n3-spots'), gslm = $('n3-slm'), btns = [0, 1, 2].map(i => $('n3-p' + i));
    const CX = 550, CY = 142;
    const pats = [[], [], []];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) pats[0].push([CX - 78 + 26 * c, CY - 78 + 26 * r]);
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) pats[1].push([CX - 84.5 + 26 * c + (r % 2 ? 13 : 0), CY - 67.5 + 22.5 * r]);
    pats[2].push([CX, CY]);
    [[8, 30], [16, 60], [24, 90]].forEach(([n, R]) => { for (let k = 0; k < n; k++) { const a = 2 * Math.PI * k / n + (n === 16 ? Math.PI / 16 : 0); pats[2].push([CX + R * Math.cos(a), CY + R * Math.sin(a)]); } });
    const px = [];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 16; j++) px.push({ i, j, el: mk('rect', { x: 200 + 8 * i, y: 78 + 8 * j, width: 8, height: 8, class: 'f-ink2' }, gslm) });
    const shade = (i, j, p) => { const v = Math.sin(i * 12.9898 + j * 78.233 + (p + 1) * 37.719) * 43758.5453; return v - Math.floor(v); };
    const spots = pats[0].map(([x, y]) => ({
      halo: mk('circle', { cx: x, cy: y, r: 9, class: 'f-heat', opacity: 0.3 }, gs),
      core: mk('circle', { cx: x, cy: y, r: 3.4, class: 'f-heat' }, gs) }));
    let cur = 0, from = 0, f = 1, demo = !reduceMotion, wait = 2.6, T = 0;
    function go(p) { if (p === cur && f >= 1) return; from = cur; cur = p; f = 0; pressed(btns, p); }
    btns.forEach((b, k) => b.addEventListener('click', () => { demo = false; go(k); ctl.resume(); }));
    return {
      step(dt) {
        T += dt;
        if (f < 1) f = Math.min(1, f + dt / 1.2);
        else if (demo) { wait -= dt; if (wait <= 0) { wait = 2.6; go((cur + 1) % 3); } }
      },
      draw() {
        const e = sm(f);
        spots.forEach((s, i) => {
          const a = pats[from][i], b = pats[cur][i];
          const x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e);
          s.halo.setAttribute('cx', x.toFixed(1)); s.halo.setAttribute('cy', y.toFixed(1));
          s.core.setAttribute('cx', x.toFixed(1)); s.core.setAttribute('cy', y.toFixed(1));
          s.halo.setAttribute('opacity', (0.26 + 0.06 * Math.sin(T * 3 + i)).toFixed(3));
        });
        px.forEach(p => p.el.setAttribute('opacity', (0.12 + 0.62 * lerp(shade(p.i, p.j, from), shade(p.i, p.j, cur), e)).toFixed(3)));
      }
    };
  });

  /* fig-4: loading and rearranging */
  addAnim('fig-4', (ctl) => {
    const gS = $('n4-sites'), gF = $('n4-fx'), gA = $('n4-atoms'), tw = $('n4-tw'), tFill = $('n4-fill'), tTar = $('n4-target'), st = $('n4-status');
    const X = c => 133 + 46 * c, Y = r => 70 + 40 * r;
    const inT = s => s.c >= 2 && s.c <= 7 && s.r >= 1 && s.r <= 4;
    const sites = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) {
      mk('circle', { cx: X(c), cy: Y(r), r: 9, class: 'f-heat', opacity: 0.16 }, gS);
      sites.push({ c, r, x: X(c), y: Y(r), atoms: [] });
    }
    const OFF = { 1: [[0, 0]], 2: [[-5, 0], [5, 0]], 3: [[0, -5], [-5, 4], [5, 4]], 4: [[-5, -5], [5, -5], [-5, 5], [5, 5]] };
    let atoms = [], fx = [], phase = 'load', pt = 0, moves = [], mi = 0, mt = 0, twx = 340, twy = 300, twOn = false, carry = null, collided = false, failInfo = null;
    const live = s => s.atoms.filter(a => !a.dying);
    function setPhase(p) { phase = p; pt = 0; }
    function startLoad() {
      atoms.forEach(a => { a.el.remove(); a.halo.remove(); });
      atoms = []; collided = false; failInfo = null; moves = []; mi = 0; carry = null; twOn = false;
      for (const s of sites) {
        s.atoms = [];
        const n = poisson(2.0);
        for (let k = 0; k < n; k++) {
          const a = { site: s, born: Drawings.random() * 1.0, ox: 0, oy: 0, dying: 0, vx: 0, vy: 0,
            halo: mk('circle', { r: 11, class: 'f-gold', opacity: 0 }, gA), el: mk('circle', { r: 5.5, class: 'f-gold', opacity: 0 }, gA) };
          s.atoms.push(a); atoms.push(a);
        }
        const n2 = s.atoms.length, o = OFF[Math.min(n2, 4)];
        s.atoms.forEach((a, k) => { if (n2 > 4 && k >= 4) { a.ox = (Drawings.random() - 0.5) * 8; a.oy = (Drawings.random() - 0.5) * 8; } else if (o) { a.ox = o[k][0]; a.oy = o[k][1]; } });
      }
      setPhase('load');
    }
    function doCollide() {
      collided = true;
      for (const s of sites) {
        const n = s.atoms.length;
        if (n < 2) continue;
        const kill = n - (n % 2);
        s.atoms.slice(0, kill).forEach(a => { const ang = Drawings.random() * 2 * Math.PI; a.dying = 0.0001; a.vx = 130 * Math.cos(ang); a.vy = 130 * Math.sin(ang); });
        s.atoms = s.atoms.slice(kill);
        fx.push({ x: s.x, y: s.y, age: 0, el: mk('circle', { cx: s.x, cy: s.y, r: 6, class: 's-heat', fill: 'none', 'stroke-width': 2 }, gF) });
      }
    }
    function plan() {
      const holes = sites.filter(s => inT(s) && live(s).length === 0);
      const spares = sites.filter(s => !inT(s) && live(s).length === 1).map(s => ({ s, used: false }));
      if (spares.length < holes.length) { failInfo = { spares: spares.length, holes: holes.length }; return; }
      moves = [];
      for (const h of holes) {
        let best = null, bd = 1e9;
        for (const sp of spares) { if (sp.used) continue; const d = Math.hypot(sp.s.x - h.x, sp.s.y - h.y); if (d < bd) { bd = d; best = sp; } }
        best.used = true;
        moves.push({ from: best.s, to: h, atom: live(best.s)[0], stage: 0 });
      }
      if (moves.length) {
        const m = moves[0];
        twx = m.from.x; twy = Math.min(296, m.from.y + 30);
        m.sx = twx; m.sy = twy; m.d1 = 0.14; m.d2 = 0.16 + Math.hypot(m.to.x - m.from.x, m.to.y - m.from.y) / 1100;
      }
      mi = 0; mt = 0;
    }
    function stepMove(dt) {
      const m = moves[mi];
      if (!m) { twOn = false; setPhase('pic2'); return; }
      twOn = true; mt += dt;
      if (m.stage === 0) {
        const e = sm(clamp(mt / m.d1, 0, 1));
        twx = lerp(m.sx, m.from.x, e); twy = lerp(m.sy, m.from.y, e);
        if (mt >= m.d1) { m.stage = 1; mt = 0; }
      } else if (m.stage === 1) {
        if (mt >= 0.06) { m.stage = 2; mt = 0; carry = m.atom; }
      } else if (m.stage === 2) {
        const e = sm(clamp(mt / m.d2, 0, 1));
        twx = lerp(m.from.x, m.to.x, e); twy = lerp(m.from.y, m.to.y, e);
        if (mt >= m.d2) {
          const a = m.atom;
          m.from.atoms = m.from.atoms.filter(q => q !== a); m.to.atoms.push(a); a.site = m.to; a.ox = 0; a.oy = 0; carry = null;
          m.stage = 3; mt = 0;
        }
      } else if (mt >= 0.06) {
        mi++; mt = 0;
        const nm = moves[mi];
        if (nm) { nm.sx = twx; nm.sy = twy; nm.d1 = 0.08 + Math.hypot(nm.from.x - twx, nm.from.y - twy) / 2000; nm.d2 = 0.16 + Math.hypot(nm.to.x - nm.from.x, nm.to.y - nm.from.y) / 1100; }
        else { twOn = false; setPhase('pic2'); }
      }
    }
    $('n4-again').addEventListener('click', () => { startLoad(); ctl.resume(); });
    startLoad();
    const api = {
      step(dt) {
        pt += dt;
        fx = fx.filter(f => { f.age += dt; if (f.age > 0.5) { f.el.remove(); return false; } return true; });
        for (const a of atoms) {
          if (a.dying) { a.dying += dt; a.ox += a.vx * dt; a.oy += a.vy * dt; }
          else if (phase !== 'load') { a.ox *= Math.exp(-dt * 8); a.oy *= Math.exp(-dt * 8); }
        }
        atoms = atoms.filter(a => { if (a.dying > 0.55) { a.el.remove(); a.halo.remove(); return false; } return true; });
        if (phase === 'load') { if (pt >= 1.4) setPhase('collide'); }
        else if (phase === 'collide') { if (!collided && pt >= 0.15) doCollide(); if (pt >= 1.0) setPhase('pic1'); }
        else if (phase === 'pic1') { if (pt >= 1.0) { plan(); setPhase(failInfo ? 'fail' : moves.length ? 'move' : 'pic2'); } }
        else if (phase === 'move') stepMove(dt);
        else if (phase === 'pic2') { if (pt >= 1.2) setPhase('hold'); }
        else if (phase === 'hold') { if (pt >= 1.0) setPhase('clear'); }
        else if (phase === 'fail') { if (pt >= 2.6) setPhase('clear'); }
        else if (phase === 'clear') { if (pt >= 0.6) startLoad(); }
      },
      draw() {
        const glow = phase === 'pic1' || phase === 'pic2' || phase === 'hold' || phase === 'fail';
        const fade = phase === 'clear' ? clamp(1 - pt / 0.5, 0, 1) : 1;
        for (const a of atoms) {
          let x, y, op;
          if (a === carry) { x = twx; y = twy; op = 1; }
          else { x = a.site.x + a.ox; y = a.site.y + a.oy; op = 1; }
          if (phase === 'load') { const f = clamp((pt - a.born) / 0.3, 0, 1); op = f; y -= 16 * (1 - f); }
          if (a.dying) op = Math.max(0, 1 - a.dying / 0.55);
          op *= fade;
          a.el.setAttribute('cx', x.toFixed(1)); a.el.setAttribute('cy', y.toFixed(1)); a.el.setAttribute('opacity', op.toFixed(2));
          a.halo.setAttribute('cx', x.toFixed(1)); a.halo.setAttribute('cy', y.toFixed(1));
          a.halo.setAttribute('opacity', glow && !a.dying ? (0.45 * fade).toFixed(2) : 0);
        }
        for (const f of fx) { const k = f.age / 0.5; f.el.setAttribute('r', (6 + 12 * k).toFixed(1)); f.el.setAttribute('opacity', (1 - k).toFixed(2)); }
        tw.setAttribute('cx', twx.toFixed(1)); tw.setAttribute('cy', twy.toFixed(1)); tw.setAttribute('opacity', twOn ? 1 : 0);
        const occ = sites.filter(s => live(s).length > 0).length;
        const tg = sites.filter(s => inT(s) && live(s).length === 1).length;
        if (phase === 'load' || (phase === 'collide' && !collided)) tFill.textContent = 'Spots with at least one atom: ' + sites.filter(s => s.atoms.some(a => phase !== 'load' || pt >= a.born + 0.08)).length + ' of 60';
        else tFill.textContent = 'Spots with an atom: ' + occ + ' of 60 (' + Math.round(100 * occ / 60) + '%)';
        tTar.textContent = phase === 'load' ? 'Target: waiting' : 'Target: ' + tg + ' of 24 filled';
        st.textContent = phase === 'load' ? 'Tweezers dip into the cloud and catch atoms at random. Some spots catch several.'
          : phase === 'collide' ? 'Where atoms share a spot, they collide and get thrown out in pairs.'
          : phase === 'pic1' ? 'The camera photographs the array. Every spot now holds one atom or none.'
          : phase === 'move' ? 'The moving tweezer carries spare atoms into the gaps in the target pattern.'
          : phase === 'fail' ? 'Only ' + failInfo.spares + ' spare atoms for ' + failInfo.holes + ' gaps, so the pattern can\'t be finished. The machine loads again.'
          : phase === 'clear' ? 'Clearing the array to load again.'
          : 'A second picture confirms that every target spot holds exactly one atom.';
      }
    };
    for (let i = 0; i < 160; i++) api.step(1 / 60);
    return api;
  });

  /* fig-5: the qubit inside the atom */
  addAnim('fig-5', (ctl) => {
    const eL = $('n5-eL'), wL = $('n5-wL'), bL = $('n5-bL'), nucR = $('n5-nuc'), e1 = $('n5-e1'), e2 = $('n5-e2'), e2c = $('n5-e2c'), e2t = $('n5-e2t'), wR = $('n5-wR'), bR = $('n5-bR');
    const l1 = $('n5-l1'), l0 = $('n5-l0'), t1 = $('n5-t1'), t0 = $('n5-t0'), gap = $('n5-gap'), rt = $('n5-rt'), rs = $('n5-rs'), r1 = $('n5-r1'), r2 = $('n5-r2'), btn = $('n5-ion'), st = $('n5-status');
    let ion = false, T = 0.2;
    e2c.setAttribute('fill', 'none');
    function setMode(v) {
      ion = v;
      btn.setAttribute('aria-pressed', v ? 'true' : 'false');
      btn.textContent = v ? 'Show the neutral atom again' : 'Show the ytterbium-171 ion instead';
      rt.textContent = v ? 'Ytterbium-171 ion' : 'Ytterbium-171 atom';
      rs.textContent = v ? 'one outer electron removed' : 'two outer electrons, magnets cancel';
      const Y1 = v ? 110 : 136, Y0 = v ? 190 : 164;
      l1.setAttribute('y1', Y1); l1.setAttribute('y2', Y1); l0.setAttribute('y1', Y0); l0.setAttribute('y2', Y0);
      t1.setAttribute('y', Y1); t0.setAttribute('y', Y0);
      gap.textContent = v ? '12.6 GHz' : 'tiny gap';
      e2c.setAttribute('class', v ? 's-ink3' : 'f-ice-soft s-ice');
      if (v) e2c.setAttribute('stroke-dasharray', '3 3'); else e2c.removeAttribute('stroke-dasharray');
      e2.setAttribute('opacity', v ? 0 : 1); e2t.setAttribute('opacity', v ? 1 : 0);
      r1.textContent = v ? 'one electron is gone, so nothing cancels' : 'only the nucleus\'s magnet is left';
      r2.textContent = v ? '0 and 1: the same line-up as rubidium' : '0 and 1: the nucleus points down or up';
    }
    btn.addEventListener('click', () => { setMode(!ion); T = 0.2; ctl.resume(); });
    setMode(false);
    return {
      step(dt) { T += dt; },
      draw() {
        const t = T % 9.6;
        const sL = t < 1.4 ? 0 : t < 2.0 ? sm((t - 1.4) / 0.6) : t < 6.6 ? 1 : t < 7.2 ? 1 - sm((t - 6.6) / 0.6) : 0;
        const sR = t < 3.2 ? 0 : t < 3.8 ? sm((t - 3.2) / 0.6) : t < 6.6 ? 1 : t < 7.2 ? 1 - sm((t - 6.6) / 0.6) : 0;
        eL.setAttribute('transform', 'rotate(' + (180 - 180 * sL).toFixed(1) + ' 100 92)');
        bL.setAttribute('cy', (181 - 80 * sL).toFixed(1));
        const Y1 = ion ? 110 : 136, Y0 = ion ? 190 : 164;
        bR.setAttribute('cy', (Y0 - 9 - (Y0 - Y1) * sR).toFixed(1));
        if (ion) { e1.setAttribute('transform', 'rotate(' + (180 - 180 * sR).toFixed(1) + ' 580 92)'); nucR.setAttribute('transform', 'rotate(0 580 150)'); }
        else { e1.setAttribute('transform', 'rotate(0 580 92)'); nucR.setAttribute('transform', 'rotate(' + (180 - 180 * sR).toFixed(1) + ' 580 150)'); }
        const ph = T * 10;
        const pL = t < 1.4 ? t / 1.4 : (t >= 5.2 && t < 6.6) ? (t - 5.2) / 1.4 : -1;
        if (pL >= 0) { wL.setAttribute('opacity', 1); wL.setAttribute('d', packet(-20 + 104 * pL, 92, ph, 6, 18)); } else wL.setAttribute('opacity', 0);
        const pR = (t >= 2.0 && t < 3.2) ? (t - 2.0) / 1.2 : (t >= 5.2 && t < 6.6) ? (t - 5.2) / 1.4 : -1;
        if (pR >= 0) { wR.setAttribute('opacity', 1); wR.setAttribute('d', packet(700 - 104 * pR, ion ? 92 : 150, ph, 6, 18)); } else wR.setAttribute('opacity', 0);
        st.textContent = t < 1.4 ? 'A 6.8 GHz microwave pulse reaches the rubidium atom.'
          : t < 2.0 ? 'Its electron magnet flips to match the nucleus, so the atom moves up to 1.'
          : t < 3.2 ? (ion ? 'A 12.6 GHz pulse reaches the ion.' : 'A pulse tuned to the much smaller nuclear gap reaches the ytterbium atom.')
          : t < 3.8 ? (ion ? 'The ion\'s lone electron flips, just like rubidium\'s.' : 'The nucleus flips from down to up, which is this qubit\'s 0 to 1.')
          : t < 5.2 ? 'Both qubits are now in 1.'
          : t < 7.2 ? 'A second pulse at each qubit\'s own frequency flips both back down to 0.'
          : 'Same idea in both atoms. Only the magnets doing the flipping differ.';
      }
    };
  });

  /* fig-6: single-qubit gates */
  addAnim('fig-6', (ctl) => {
    const N = 6, X = [100, 196, 292, 388, 484, 580], th = new Array(N).fill(0), sh = new Array(N).fill(false);
    const gs = $('n6-static'), gb = $('n6-beams'), wave = $('n6-wave'), st = $('n6-status');
    const arr = [], tips = [], halos = [], beams = [], groups = [];
    X.forEach((x, k) => {
      mk('circle', { class: 's-ink3', cx: x, cy: 104, r: 30, fill: 'none', 'stroke-width': 1 }, gs);
      mk('line', { class: 's-ink3', x1: x, y1: 74, x2: x, y2: 134, 'stroke-width': 0.8, 'stroke-dasharray': '3 3' }, gs);
      mk('text', { class: 'lb-m', x, y: 62, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gs).textContent = '0';
      mk('text', { class: 'lb-m', x, y: 148, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gs).textContent = '1';
      arr.push(mk('line', { class: 's-violet', x1: x, y1: 104, x2: x, y2: 74, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, gs));
      tips.push(mk('circle', { class: 'f-violet', cx: x, cy: 74, r: 4 }, gs));
      mk('text', { class: 'lb', x, y: 176, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gs).textContent = 'atom ' + (k + 1);
      beams.push(mk('polygon', { class: 'f-green', points: (x - 14) + ',306 ' + (x + 14) + ',306 ' + (x + 4) + ',222 ' + (x - 4) + ',222', opacity: 0, 'pointer-events': 'none' }, gb));
      const grp = mk('g', { class: 'atombtn', role: 'button', tabindex: '0', 'aria-label': 'Toggle the green beam on atom ' + (k + 1), 'aria-pressed': 'false' }, gs);
      mk('circle', { class: 'ring', cx: x, cy: 214, r: 19, fill: 'transparent', 'stroke-width': 2 }, grp);
      halos.push(mk('circle', { class: 'f-gold', cx: x, cy: 214, r: 13, opacity: 0.2 }, grp));
      mk('circle', { class: 'f-gold', cx: x, cy: 214, r: 6 }, grp);
      groups.push(grp);
    });
    let pulse = null, demo = !reduceMotion, wait = 1.0, di = 0, msg = 'All six atoms start in 0.', T = 0;
    function start(d) {
      const targets = [];
      for (let k = 0; k < N; k++) if (!sh[k]) targets.push(k);
      pulse = { targets, from: targets.map(k => th[k]), d, t: 0, dur: 1.1 };
      const some = targets.length < N;
      msg = d > 2 ? (some ? 'The microwave flips every atom except the ones under a green beam.' : 'The microwave flips every atom at once.')
        : (some ? 'A half-turn pulse turns the unshielded atoms halfway, into 50/50 superpositions.' : 'A half-turn pulse turns every atom halfway, into 50/50 superpositions.');
    }
    function reset() { th.fill(0); sh.fill(false); pulse = null; msg = 'All six atoms start in 0.'; }
    const seq = [
      () => { sh.fill(false); sh[1] = true; sh[4] = true; msg = 'Green beams shine on atoms 2 and 5, shifting their levels.'; return 1.3; },
      () => { start(Math.PI); return 1.7; },
      () => { sh.fill(false); msg = 'The green beams switch off.'; return 0.9; },
      () => { start(Math.PI / 2); return 2.0; },
      () => { reset(); return 1.1; }
    ];
    groups.forEach((grp, k) => {
      const go = () => { demo = false; sh[k] = !sh[k]; msg = sh[k] ? 'Atom ' + (k + 1) + ' is under a green beam, so the next pulse will skip it.' : 'The green beam on atom ' + (k + 1) + ' is off.'; ctl.resume(); };
      grp.addEventListener('click', go);
      grp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $('n6-flip').addEventListener('click', () => { demo = false; start(Math.PI); ctl.resume(); });
    $('n6-half').addEventListener('click', () => { demo = false; start(Math.PI / 2); ctl.resume(); });
    $('n6-reset').addEventListener('click', () => { demo = false; reset(); ctl.resume(); });
    return {
      step(dt) {
        T += dt;
        if (demo && !pulse) { wait -= dt; if (wait <= 0) { wait = seq[di % seq.length](); di++; } }
        if (pulse) {
          pulse.t += dt;
          const f = Math.min(1, pulse.t / pulse.dur), e = sm(f);
          pulse.targets.forEach((k, j) => { th[k] = pulse.from[j] + pulse.d * e; });
          if (f >= 1) pulse = null;
        }
      },
      draw() {
        for (let k = 0; k < N; k++) {
          const tx = X[k] + 30 * Math.sin(th[k]), ty = 104 - 30 * Math.cos(th[k]);
          arr[k].setAttribute('x2', tx.toFixed(1)); arr[k].setAttribute('y2', ty.toFixed(1));
          tips[k].setAttribute('cx', tx.toFixed(1)); tips[k].setAttribute('cy', ty.toFixed(1));
          beams[k].setAttribute('opacity', sh[k] ? 0.4 : 0);
          groups[k].setAttribute('aria-pressed', sh[k] ? 'true' : 'false');
          halos[k].setAttribute('opacity', pulse && pulse.targets.includes(k) ? 0.55 : 0.2);
        }
        if (pulse) {
          let d = '';
          for (let x = 40; x <= 640; x += 4) d += (x === 40 ? 'M' : 'L') + x + ' ' + (36 + 6 * Math.sin(2 * Math.PI * x / 46 - T * 9)).toFixed(1);
          wave.setAttribute('d', d); wave.setAttribute('opacity', 1);
        } else wave.setAttribute('opacity', 0);
        const p1 = th.map(t => Math.round(100 * (1 - Math.cos(t)) / 2));
        st.textContent = msg + ' Chance of reading 1: ' + p1.map((p, k) => 'atom ' + (k + 1) + ' ' + p + '%').join(', ') + '.';
      }
    };
  });

  /* fig-7: Rydberg blockade */
  addAnim('fig-7', () => {
    const sl = $('n7-d'), out = $('n7-out'), st = $('n7-status');
    const A = 140, S = 16, RB = 8;
    const laser = $('n7-laser'), radA = $('n7-radA'), radB = $('n7-radB'), swA = $('n7-swA'), swB = $('n7-swB'), b = $('n7-b'), bl = $('n7-bl'), xg = $('n7-x');
    const rul = $('n7-rul'), tk = $('n7-tk'), dist = $('n7-dist'), curve = $('n7-curve'), mline = $('n7-mline'), mkr = $('n7-mk'), ticks = $('n7-ticks');
    const PX = d => 470 + (d - 2) * (170 / 12);
    const LV = d => 6 * Math.log10(RB / d);
    const PY = L => clamp(240 - (L + 2) * 32, 48, 240);
    let dd = '';
    for (let k = 0; k <= 120; k++) { const d = 2 + 12 * k / 120; dd += (k ? 'L' : 'M') + PX(d).toFixed(1) + ' ' + PY(LV(d)).toFixed(1); }
    curve.setAttribute('d', dd);
    [2, 5, 8, 11, 14].forEach(d => {
      mk('line', { class: 's-ink3', x1: PX(d), y1: 240, x2: PX(d), y2: 245, 'stroke-width': 1 }, ticks);
      mk('text', { class: 'lb-m', x: PX(d), y: 256, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ticks).textContent = String(d);
    });
    let d = Number(sl.value), T = 0, cyc = -1, outcome = null;
    const fmtD = v => (v % 1 ? v.toFixed(1) : String(v)) + ' µm';
    out.textContent = fmtD(d);
    sl.addEventListener('input', () => { d = Number(sl.value); out.textContent = fmtD(d); cyc = -1; T = 0.79; });
    const pBoth = () => 1 / (1 + Math.pow(10, 2 * LV(d)));
    function roll() { outcome = { both: Drawings.random() < pBoth(), who: Drawings.random() < 0.5 ? 'A' : 'B', blocked: LV(d) > 0 }; }
    return {
      step(dt) { T += dt; const k = Math.floor(T / 4.4); if (k !== cyc) { cyc = k; roll(); } },
      draw() {
        if (!outcome) roll();
        const t = T % 4.4, bx = A + S * d;
        b.setAttribute('cx', bx.toFixed(1)); bl.setAttribute('x', bx.toFixed(1));
        swB.setAttribute('cx', bx.toFixed(1)); radB.setAttribute('cx', bx.toFixed(1));
        rul.setAttribute('x2', bx.toFixed(1)); tk.setAttribute('x1', bx.toFixed(1)); tk.setAttribute('x2', bx.toFixed(1));
        dist.setAttribute('x', ((A + bx) / 2).toFixed(1)); dist.textContent = fmtD(d);
        const sw = t < 0.8 ? 0 : t < 1.8 ? sm((t - 0.8) / 1.0) : t < 3.2 ? 1 : t < 3.8 ? 1 - sm((t - 3.2) / 0.6) : 0;
        const on = t >= 0.8 && t < 3.8;
        laser.setAttribute('opacity', on ? (0.13 + 0.06 * Math.sin(T * 10)).toFixed(3) : 0.05);
        const o = outcome, aUp = o.both || o.who === 'A', bUp = o.both || o.who === 'B';
        swA.setAttribute('opacity', (aUp ? 0.4 * sw : 0).toFixed(2)); swA.setAttribute('r', (6 + 18 * sw).toFixed(1));
        swB.setAttribute('opacity', (bUp ? 0.4 * sw : 0).toFixed(2)); swB.setAttribute('r', (6 + 18 * sw).toFixed(1));
        radA.setAttribute('opacity', (aUp ? 0.85 * sw : 0).toFixed(2)); radB.setAttribute('opacity', (bUp ? 0.85 * sw : 0).toFixed(2));
        const xAt = o.who === 'A' ? bx : A;
        xg.setAttribute('transform', 'translate(' + (xAt + 15).toFixed(1) + ' 132)');
        xg.setAttribute('opacity', !o.both && o.blocked && sw > 0.5 ? 1 : 0);
        const L = LV(d), mx = PX(d), my = PY(L);
        mline.setAttribute('x1', mx.toFixed(1)); mline.setAttribute('x2', mx.toFixed(1)); mline.setAttribute('y1', my.toFixed(1));
        mkr.setAttribute('cx', mx.toFixed(1)); mkr.setAttribute('cy', my.toFixed(1));
        const pb = 100 * pBoth(), pbT = pb < 1 ? 'under 1%' : pb > 99 ? 'over 99%' : Math.round(pb) + '%';
        st.textContent = L > 0.15 ? 'Inside the bubble: only one atom can swell at a time. Chance both swell: ' + pbT + '.'
          : L < -0.15 ? 'Outside the bubble: each atom swells on its own. Chance both swell: ' + pbT + '.'
          : 'Right at the edge of the bubble: sometimes both swell, sometimes only one. Chance both swell: ' + pbT + '.';
      }
    };
  });

  /* fig-8: the controlled-Z gate */
  addAnim('fig-8', (ctl) => {
    const gR = $('n8-rows'), gP = $('n8-pulses'), hB = $('n8-hB'), st = $('n8-status');
    const btnC = $('n8-close'), btnF = $('n8-far');
    const YC = [72, 134, 196, 258], BITS = [[0, 0], [0, 1], [1, 0], [1, 1]], XA = 170;
    const LVL = { r: -20, 1: 6, 0: 20 };
    let close = true, xB = 270, T = 0;
    const rows = BITS.map((bits, k) => {
      const y = YC[k];
      const bg = mk('rect', { x: 24, y: y - 29, width: 632, height: 58, rx: 10, class: 'f-violet-soft', opacity: 0 }, gR);
      mk('text', { class: 'lb-xl', x: 56, y, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gR).textContent = '' + bits[0] + bits[1];
      ['r', 1, 0].forEach(l => {
        mk('line', { class: 's-ink3', x1: XA - 18, y1: y + LVL[l], x2: XA + 18, y2: y + LVL[l], 'stroke-width': 1.2 }, gR);
        mk('text', { class: 'lb-xs', x: XA - 25, y: y + LVL[l], 'text-anchor': 'end', 'dominant-baseline': 'central' }, gR).textContent = String(l);
      });
      const gB = mk('g', {}, gR);
      ['r', 1, 0].forEach(l => mk('line', { class: 's-ink3', x1: -18, y1: y + LVL[l], x2: 18, y2: y + LVL[l], 'stroke-width': 1.2 }, gB));
      const dA = mk('circle', { cx: XA, cy: y + LVL[bits[0]], r: 5.5, class: 'f-gold' }, gR);
      const dB = mk('circle', { cx: 0, cy: y + LVL[bits[1]], r: 5.5, class: 'f-gold' }, gB);
      const xm = mk('g', { opacity: 0 }, gB);
      mk('line', { class: 's-heat', x1: 20, y1: y - 26, x2: 30, y2: y - 16, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, xm);
      mk('line', { class: 's-heat', x1: 30, y1: y - 26, x2: 20, y2: y - 16, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, xm);
      const fl = mk('text', { class: 'lb-m', x: 460, y, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gR);
      const sg = mk('text', { class: 'lb-xl', x: 590, y, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gR);
      return { bits, y, bg, gB, dA, dB, xm, fl, sg };
    });
    const PB = [[40, 150, '1 · A goes up'], [202, 150, '2 · B round trip'], [364, 150, '3 · A comes down'], [526, 114, '4 · tidy up']].map(([x, w, lab]) => {
      const g = mk('g', { class: 'bx' }, gP);
      mk('rect', { x, y: 300, width: w, height: 30, rx: 8 }, g);
      mk('text', { class: 'lb-s', x: x + w / 2, y: 315, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = lab;
      return g;
    });
    function stateAt(t, bits) {
      const a = bits[0], b = bits[1];
      let ya = LVL[a], yb = LVL[b], tA = 0, tB = 0, blocked = false, shake = 0;
      if (a === 1) {
        if (t >= 1.0 && t < 2.2) ya = lerp(LVL[1], LVL.r, sm((t - 1.0) / 1.2));
        else if (t >= 2.2 && t < 4.0) ya = LVL.r;
        else if (t >= 4.0 && t < 5.2) ya = lerp(LVL.r, LVL[1], sm((t - 4.0) / 1.2));
        if (t >= 5.2) tA = 1;
      }
      if (b === 1 && t >= 2.2) {
        if (a === 1 && close) { if (t < 4.0) { blocked = true; shake = 2.5 * Math.sin(t * 55); } }
        else {
          if (t < 3.1) yb = lerp(LVL[1], LVL.r, sm((t - 2.2) / 0.9));
          else if (t < 4.0) yb = lerp(LVL.r, LVL[1], sm((t - 3.1) / 0.9));
          else tB = 1;
        }
      }
      const raw = (tA + tB) % 2 ? -1 : 1, own = (a + b) % 2 ? -1 : 1;
      return { ya, yb, tA, tB, blocked, shake, sign: t >= 5.9 ? raw * own : raw, tidy: t >= 5.9 };
    }
    function setClose(v) { close = v; pressed([btnC, btnF], v ? 0 : 1); T = 0; }
    btnC.addEventListener('click', () => { setClose(true); ctl.resume(); });
    btnF.addEventListener('click', () => { setClose(false); ctl.resume(); });
    $('n8-again').addEventListener('click', () => { T = 0; ctl.resume(); });
    return {
      step(dt) { T += dt; if (T >= 9.4) T = 0; xB += ((close ? 270 : 330) - xB) * Math.min(1, dt * 6); },
      draw() {
        const t = T;
        hB.setAttribute('x', xB.toFixed(1));
        rows.forEach(rw => {
          const s = stateAt(t, rw.bits);
          rw.gB.setAttribute('transform', 'translate(' + (xB + s.shake).toFixed(1) + ' 0)');
          rw.dA.setAttribute('cy', (rw.y + s.ya).toFixed(1));
          rw.dB.setAttribute('cy', (rw.y + s.yb).toFixed(1));
          rw.xm.setAttribute('opacity', s.blocked ? 1 : 0);
          rw.fl.textContent = s.tidy && (rw.bits[0] + rw.bits[1]) > 0 ? 'own flips undone' : 'A: ' + s.tA + '   B: ' + s.tB;
          rw.fl.setAttribute('class', s.tidy && (rw.bits[0] + rw.bits[1]) > 0 ? 'lb-xs' : 'lb-m');
          rw.sg.textContent = s.sign > 0 ? '+' : '−';
          const hl = s.tidy && s.sign < 0;
          rw.sg.setAttribute('class', hl ? 'lb-xl tc-heat' : 'lb-xl');
          rw.bg.setAttribute('opacity', hl && t >= 6.2 ? 1 : 0);
        });
        const k = t < 1.0 ? -1 : t < 2.2 ? 0 : t < 4.0 ? 1 : t < 5.2 ? 2 : t < 6.6 ? 3 : -1;
        PB.forEach((g, i) => g.setAttribute('class', i === k ? 'bx on' : 'bx'));
        st.textContent = t < 1.0 ? 'Four starting states side by side. Only atoms in 1 can reach the Rydberg level r.'
          : t < 2.2 ? 'Pulse 1 lifts atom A up to r, but only where A is in 1.'
          : t < 4.0 ? (close ? 'Pulse 2 tries to give B a round trip. Where A is already up, the blockade stops B.' : 'Pulse 2 gives B a round trip wherever B is in 1. The atoms are too far apart to block each other.')
          : t < 5.2 ? 'Pulse 3 brings A back down. Each finished round trip flipped that row\'s sign.'
          : t < 6.6 ? 'Single-qubit turns undo the flip each atom would make on its own.'
          : close ? 'Result: only 11 changed sign. That one minus is the controlled-Z gate.'
          : 'Result: nothing changed sign. Without the blockade the atoms ignore each other, so there\'s no gate.';
      }
    };
  });

  /* fig-9: reading the answer */
  addAnim('fig-9', (ctl) => {
    const gA = $('n9-atoms'), push = $('n9-push'), gPx = $('n9-px'), gBx = $('n9-boxes'), gBars = $('n9-bars'), nT = $('n9-n'), st = $('n9-status');
    const AX = c => 64 + 44 * c, AY = r => 62 + 40 * r, CXc = c => 400 + 44 * c, CYc = r => 56 + 40 * r;
    const atoms = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
      const x = AX(c), y = AY(r);
      mk('circle', { cx: x, cy: y, r: 9, class: 'f-heat', opacity: 0.14 }, gA);
      const ring = mk('circle', { cx: x, cy: y, r: 11, class: 's-heat', fill: 'none', 'stroke-width': 2, opacity: 0 }, gA);
      const halo = mk('circle', { cx: x, cy: y, r: 13, class: 'f-gold', opacity: 0 }, gA);
      const core = mk('circle', { cx: x, cy: y, r: 6, class: 'f-gold' }, gA);
      const lab = mk('text', { class: 'lb-xs', x, y: y + 22, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gA);
      mk('rect', { x: CXc(c) - 14, y: CYc(r) - 14, width: 28, height: 28, rx: 4, fill: 'none', class: 's-onsub', 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.5 }, gBx);
      const bt = mk('text', { class: 'lb-m on-sub', x: CXc(c), y: CYc(r), 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gBx);
      atoms.push({ r, c, x, y, cx: CXc(c), cy: CYc(r), core, halo, ring, lab, bt, bit: 0, present: true, lost: false, kick: -1, count: 0 });
    }
    const pix = [];
    for (let j = 0; j < 13; j++) for (let i = 0; i < 26; i++) pix.push({ x: 385 + 10 * i, y: 39 + 10 * j, n: 0, el: mk('rect', { x: 380 + 10 * i, y: 34 + 10 * j, width: 10, height: 10, class: 'f-gold', opacity: 0 }, gPx) });
    const NB = 36, BW = 560 / NB, h0 = new Array(NB).fill(0), h1 = new Array(NB).fill(0), r0 = [], r1 = [];
    for (let k = 0; k < NB; k++) {
      r0.push(mk('rect', { class: 'f-ice', x: (60 + k * BW + 1).toFixed(1), y: 380, width: (BW - 2).toFixed(1), height: 0 }, gBars));
      r1.push(mk('rect', { class: 'f-gold', x: (60 + k * BW + 1).toFixed(1), y: 380, width: (BW - 2).toFixed(1), height: 0 }, gBars));
    }
    const bright = () => Math.min(53, poisson(28)), dark = () => poisson(1.2);
    const addH = (present, c) => { const k = Math.min(NB - 1, Math.floor(c / 1.5)); if (present) h1[k]++; else h0[k]++; };
    let total = 0;
    for (let k = 0; k < 400; k++) { const p = Drawings.random() < 0.5; addH(p, p ? bright() : dark()); total++; }
    let phase = 'done', pt = 0, loseNext = false, lostAtom = null, mismatch = false, noiseT = 0, banked = false;
    function newShot() {
      atoms.forEach(a => { a.bit = Drawings.random() < 0.5 ? 1 : 0; a.present = true; a.lost = false; a.kick = -1; a.count = 0; a.rb = 0; });
      lostAtom = null; mismatch = false; banked = false;
      if (loseNext) { const zs = atoms.filter(a => a.bit === 0); lostAtom = zs[Math.floor(Drawings.random() * zs.length)] || null; loseNext = false; }
      phase = 'done'; pt = 0;
    }
    $('n9-lose').addEventListener('click', () => { loseNext = true; newShot(); ctl.resume(); });
    newShot();
    return {
      step(dt) {
        pt += dt; noiseT += dt;
        if (noiseT > 0.12) { noiseT = 0; pix.forEach(p => { p.n = 0.02 + 0.06 * Drawings.random(); }); }
        if (phase === 'done') {
          if (lostAtom && pt >= 0.5 && lostAtom.present) { lostAtom.present = false; lostAtom.lost = true; lostAtom.kick = 0; }
          if (pt >= 1.4) { phase = 'push'; pt = 0; }
        } else if (phase === 'push') {
          const bx = 40 + 234 * clamp(pt / 1.5, 0, 1) + 17;
          atoms.forEach(a => { if (a.bit === 1 && a.present && bx >= a.x) { a.present = false; a.kick = 0; } });
          if (pt >= 1.7) { phase = 'image'; pt = 0; atoms.forEach(a => { a.count = a.present ? bright() : dark(); }); }
        } else if (phase === 'image') {
          if (pt >= 1.8) { phase = 'read'; pt = 0; }
        } else if (phase === 'read') {
          if (!banked) {
            banked = true;
            atoms.forEach(a => {
              const rb = a.count >= 9 ? 0 : 1;
              a.rb = rb;
              if (rb !== a.bit) mismatch = true;
              addH(a.present, a.count); total++;
            });
            for (let k = 0; k < 30; k++) { const p = Drawings.random() < 0.5; addH(p, p ? bright() : dark()); total++; }
          }
          if (pt >= 2.6) { phase = 'reset'; pt = 0; }
        } else if (pt >= 0.5) newShot();
        atoms.forEach(a => { if (a.kick >= 0) a.kick += dt; });
      },
      draw() {
        const resetF = phase === 'reset' ? clamp(1 - pt / 0.4, 0, 1) : 1;
        atoms.forEach(a => {
          let x = a.x, y = a.y, op = 1;
          if (phase === 'reset') op = a.present ? 1 : 1 - resetF;
          else if (!a.present) {
            const f = clamp(a.kick / 0.45, 0, 1);
            if (a.lost) x = a.x + 26 * sm(f); else y = a.y - 30 * sm(f);
            op = 1 - f;
          }
          a.core.setAttribute('cx', x.toFixed(1)); a.core.setAttribute('cy', y.toFixed(1)); a.core.setAttribute('opacity', op.toFixed(2));
          a.halo.setAttribute('opacity', (phase === 'image' || phase === 'read') && a.present ? (0.45 + 0.12 * Math.sin(pt * 12 + a.c)).toFixed(2) : 0);
          a.ring.setAttribute('opacity', a.lost && phase !== 'reset' ? 1 : 0);
          a.lab.textContent = phase === 'reset' ? '' : String(a.bit);
          a.lab.setAttribute('class', a.lost ? 'lb-xs tc-heat' : 'lb-xs');
          const showBit = phase === 'read' && pt >= 0.5;
          a.bt.textContent = showBit ? String(a.rb) : '';
          a.bt.setAttribute('class', showBit && a.rb !== a.bit ? 'lb-m tc-heat' : 'lb-m on-sub');
        });
        if (phase === 'push') { push.setAttribute('x', (40 + 234 * clamp(pt / 1.5, 0, 1)).toFixed(1)); push.setAttribute('opacity', 0.28); }
        else push.setAttribute('opacity', 0);
        const E = phase === 'image' ? clamp(pt / 1.4, 0, 1) : phase === 'read' ? (pt < 0.5 ? 1 : 0.4) : 0;
        pix.forEach(p => {
          let I = 0;
          if (E > 0) for (const a of atoms) { if (!a.present) continue; const dx = p.x - a.cx, dy = p.y - a.cy; if (dx * dx + dy * dy < 1000) I += Math.exp(-(dx * dx + dy * dy) / 120); }
          p.el.setAttribute('opacity', clamp(E * (1.35 * I + p.n), 0, 1).toFixed(2));
        });
        let mx = 1;
        for (let k = 0; k < NB; k++) mx = Math.max(mx, h0[k] + h1[k]);
        const sc = 110 / mx;
        for (let k = 0; k < NB; k++) {
          const a = h0[k] * sc, b = h1[k] * sc;
          r0[k].setAttribute('y', (380 - a).toFixed(1)); r0[k].setAttribute('height', a.toFixed(1));
          r1[k].setAttribute('y', (380 - a - b).toFixed(1)); r1[k].setAttribute('height', b.toFixed(1));
        }
        nT.textContent = 'Spots in chart: ' + total.toLocaleString();
        st.textContent = phase === 'done' ? (lostAtom ? 'Mid-program, a stray gas molecule knocks out an atom whose qubit was 0.' : 'The program has finished. The small numbers show each qubit\'s hidden result.')
          : phase === 'push' ? 'The push-out beam sweeps across. Every atom in 1 gets kicked out of its tweezer.'
          : phase === 'image' ? 'The imaging light makes the remaining atoms glow, and the camera collects their light.'
          : phase === 'read' ? (pt < 0.5 ? 'The camera picture is done. Software adds up the light inside each spot\'s box.' : mismatch ? 'The lost atom\'s spot is empty, so it reads 1, but its qubit was 0. A lost atom looks just like a pushed-out one.'
            : 'Each spot\'s light is added up and compared with the threshold. Bright reads 0, empty reads 1, and every bit matches.')
          : 'Next shot.';
      }
    };
  });

  /* fig-10: memory and the echo */
  addAnim('fig-10', (ctl) => {
    const N = 24, RUN = 6, HOLD = 1.6, SIG = 0.52, DIF = 0.027;
    const gArr = $('n10-arr'), av = $('n10-av'), avt = $('n10-avt'), flash = $('n10-flash'), line = $('n10-line'), r0 = $('n10-r0'), r1 = $('n10-r1'), btn = $('n10-echo'), st = $('n10-status');
    const del = Array.from({ length: N }, (_, i) => SIG * probit((i + 0.5) / N));
    const arrows = del.map(() => mk('line', { x1: 170, y1: 132, x2: 236, y2: 132, class: 's-ice', 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: 0.55 }, gArr));
    const PXt = t => 360 + 280 * t / RUN, PYf = f => 230 - 170 * f;
    let d0 = '', d1 = '';
    for (let k = 0; k <= 120; k++) {
      const t = RUN * k / 120;
      const f0 = Math.exp(-((SIG * t) ** 2) / 2) * Math.exp(-DIF * t);
      const te = t < RUN / 2 ? t : RUN - t;
      const f1 = Math.exp(-((SIG * te) ** 2) / 2) * Math.exp(-DIF * t);
      d0 += (k ? 'L' : 'M') + PXt(t).toFixed(1) + ' ' + PYf(f0).toFixed(1);
      d1 += (k ? 'L' : 'M') + PXt(t).toFixed(1) + ' ' + PYf(f1).toFixed(1);
    }
    r0.setAttribute('d', d0); r1.setAttribute('d', d1);
    let echo = false, demo = !reduceMotion, t = 0, flipped = false, samples = [];
    const phi = new Array(N).fill(0);
    function reset() { t = 0; phi.fill(0); flipped = false; samples = [[0, 1]]; }
    function setEcho(v) { echo = v; btn.setAttribute('aria-pressed', v ? 'true' : 'false'); btn.textContent = v ? 'Echo: on' : 'Echo: off'; line.setAttribute('class', v ? 's-violet' : 's-ice'); }
    btn.addEventListener('click', () => { demo = false; setEcho(!echo); reset(); ctl.resume(); });
    setEcho(false); reset();
    const api = {
      step(dt) {
        t += dt;
        if (t > RUN + HOLD) { if (demo) setEcho(!echo); reset(); return; }
        if (t <= RUN) {
          const n = Math.max(1, Math.ceil(dt / 0.01)), h = dt / n;
          for (let s = 0; s < n; s++) for (let i = 0; i < N; i++) phi[i] += del[i] * h + Math.sqrt(2 * DIF * h) * gauss();
          if (echo && !flipped && t >= RUN / 2) { flipped = true; for (let i = 0; i < N; i++) phi[i] = -phi[i]; }
          let cx = 0, cy = 0;
          for (let i = 0; i < N; i++) { cx += Math.cos(phi[i]); cy += Math.sin(phi[i]); }
          samples.push([t, Math.hypot(cx, cy) / N]);
        }
      },
      draw() {
        let cx = 0, cy = 0;
        for (let i = 0; i < N; i++) {
          const c = Math.cos(phi[i]), s = Math.sin(phi[i]);
          cx += c; cy += s;
          arrows[i].setAttribute('x2', (170 + 66 * c).toFixed(1)); arrows[i].setAttribute('y2', (132 - 66 * s).toFixed(1));
        }
        cx /= N; cy /= N;
        av.setAttribute('x2', (170 + 66 * cx).toFixed(1)); av.setAttribute('y2', (132 - 66 * cy).toFixed(1));
        avt.setAttribute('cx', (170 + 66 * cx).toFixed(1)); avt.setAttribute('cy', (132 - 66 * cy).toFixed(1));
        const fl = echo && t >= RUN / 2 && t < RUN / 2 + 0.6 ? 0.85 * (1 - (t - RUN / 2) / 0.6) : 0;
        flash.setAttribute('opacity', fl.toFixed(2));
        line.setAttribute('d', samples.map((p, i) => (i ? 'L' : 'M') + PXt(p[0]).toFixed(1) + ' ' + PYf(p[1]).toFixed(1)).join(''));
        const L = Math.round(100 * Math.hypot(cx, cy));
        st.textContent = (echo ? 'Echo on. ' : 'No echo. ') + 'Average arrow length: ' + L + '%.' + (echo && t >= RUN / 2 && t < RUN / 2 + 0.6 ? ' The echo pulse flips every qubit.' : '');
      }
    };
    for (let i = 0; i < 60; i++) api.step(1 / 60);
    return api;
  });

  /* fig-10b: atoms vanishing */
  addAnim('fig-10b', () => {
    const gS = $('n10b-sites'), gA = $('n10b-atoms'), gG = $('n10b-gas'), tL = $('n10b-left'), tT = $('n10b-time'), tR = $('n10b-rate'), tN = $('n10b-note'), sl = $('n10b-life'), out = $('n10b-out');
    const LIFE = [[10, '10 s'], [30, '30 s'], [120, '2 min'], [1380, '23 min, as at Caltech'], [6000, '100 min, box cooled to 4 K']];
    const atoms = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 16; c++) {
      const x = 70 + 36 * c, y = 46 + 32 * r;
      atoms.push({ x, y, alive: true, hit: null, fly: 0, ox: 0, oy: 0, vx: 0, vy: 0,
        ring: mk('circle', { cx: x, cy: y, r: 6, fill: 'none', class: 's-ink3', 'stroke-width': 1, 'stroke-dasharray': '2 2', opacity: 0 }, gS),
        el: mk('circle', { cx: x, cy: y, r: 5, class: 'f-gold' }, gA) });
    }
    const bg = [];
    for (let k = 0; k < 7; k++) bg.push({ x: 50 + Drawings.random() * 580, y: 26 + Drawings.random() * 192, vx: (Drawings.random() - 0.5) * 120, vy: (Drawings.random() - 0.5) * 120, el: mk('circle', { r: 2.5, class: 'f-dot', opacity: 0.8 }, gG) });
    let T = 0;
    const life = () => LIFE[Number(sl.value)][0];
    const fmtOut = () => { out.textContent = LIFE[Number(sl.value)][1]; };
    const rate = r => r >= 1.5 ? 'about ' + Math.round(r) + ' atoms a second' : 'about one atom every ' + Math.round(1 / r) + ' seconds';
    function refill() { atoms.forEach(a => { a.alive = true; a.fly = 0; a.ox = 0; a.oy = 0; if (a.hit) { a.hit.el.remove(); a.hit = null; } }); T = 0; }
    fmtOut();
    sl.addEventListener('input', () => { fmtOut(); refill(); });
    $('n10b-refill').addEventListener('click', refill);
    const api = {
      step(dt) {
        T += dt;
        const p = dt / life();
        for (const a of atoms) {
          if (a.alive && !a.hit && Drawings.random() < p) {
            const side = Math.floor(Drawings.random() * 4);
            const sx = side === 0 ? 42 : side === 1 ? 638 : 42 + Drawings.random() * 596, sy = side === 2 ? 18 : side === 3 ? 226 : 18 + Drawings.random() * 208;
            a.hit = { sx, sy, t: 0, dur: 0.4, el: mk('circle', { r: 3, class: 'f-ink3', cx: sx, cy: sy }, gG) };
          }
          if (a.hit) {
            a.hit.t += dt;
            if (a.hit.t >= a.hit.dur) {
              const dx = a.x - a.hit.sx, dy = a.y - a.hit.sy, L = Math.hypot(dx, dy) || 1;
              a.vx = 170 * dx / L; a.vy = 170 * dy / L; a.alive = false; a.fly = 0.0001;
              a.hit.el.remove(); a.hit = null;
            }
          }
          if (a.fly) { a.fly += dt; a.ox += a.vx * dt; a.oy += a.vy * dt; }
        }
        for (const g of bg) { g.x += g.vx * dt; g.y += g.vy * dt; if (g.x < 44 || g.x > 636) g.vx *= -1; if (g.y < 20 || g.y > 224) g.vy *= -1; }
        const n = atoms.filter(a => a.alive).length;
        if (n < 0.4 * atoms.length && !atoms.some(a => a.hit)) refill();
      },
      draw() {
        for (const a of atoms) {
          a.el.setAttribute('cx', (a.x + a.ox).toFixed(1)); a.el.setAttribute('cy', (a.y + a.oy).toFixed(1));
          a.el.setAttribute('opacity', a.alive ? 1 : a.fly ? Math.max(0, 1 - a.fly / 0.5).toFixed(2) : 0);
          a.ring.setAttribute('opacity', a.alive ? 0 : 0.9);
          if (a.hit) { const f = a.hit.t / a.hit.dur; a.hit.el.setAttribute('cx', lerp(a.hit.sx, a.x, f).toFixed(1)); a.hit.el.setAttribute('cy', lerp(a.hit.sy, a.y, f).toFixed(1)); }
        }
        bg.forEach(g => { g.el.setAttribute('cx', g.x.toFixed(1)); g.el.setAttribute('cy', g.y.toFixed(1)); });
        const n = atoms.filter(a => a.alive).length, L = life();
        tL.textContent = 'Atoms left: ' + n + ' of ' + atoms.length;
        tT.textContent = 'Elapsed since refill: ' + Math.floor(T) + ' s';
        tR.textContent = 'At this lifetime, a 3,000-atom array loses ' + rate(3000 / L);
        tN.textContent = 'and a 6,100-atom array loses ' + rate(6100 / L);
      }
    };
    for (let i = 0; i < 240; i++) api.step(1 / 60);
    return api;
  });

  /* fig-11: one full run */
  addAnim('fig-11', () => {
    const gSeg = $('n11-segs'), head = $('n11-head'), tTime = $('n11-time'), gCloud = $('n11-cloud'), gL = $('n11-links'), gA = $('n11-atoms'), gRes = $('n11-res'), ht = $('n11-ht'), st = $('n11-status');
    const SEG = [['load the cloud', 100], ['catch', 20], ['sort', 20], ['check', 15], ['prep', 10], ['', 0.01], ['read', 25]];
    const ANIM = [1.6, 0.9, 1.1, 0.7, 0.6, 1.1, 1.3];
    const SC = 3.137, SHOT_S = 0.19;
    let x0 = 40;
    const segs = SEG.map(([lab, ms], i) => {
      const w = i === 5 ? 4 : ms * SC;
      const rect = mk('rect', { x: x0.toFixed(1), y: 36, width: w.toFixed(1), height: 44, class: i === 5 ? 'f-violet' : 'f-panel s-line', 'stroke-width': 1 }, gSeg);
      if (lab) mk('text', { class: lab === 'prep' ? 'lb-xs' : 'lb', x: (x0 + w / 2).toFixed(1), y: 58, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gSeg).textContent = lab;
      const s = { x0, x1: x0 + w, rect };
      x0 += w;
      return s;
    });
    const X = c => 85 + 56 * c, Y = r => 136 + 32 * r;
    const cl = [[250, 62, 0.08], [170, 42, 0.1], [90, 22, 0.14]].map(([rx, ry, o]) => ({ o, el: mk('ellipse', { cx: 340, cy: 184, rx, ry, class: 'f-gold', opacity: 0 }, gCloud) }));
    const prep = mk('rect', { x: 60, y: 152, width: 556, height: 64, rx: 10, class: 'f-violet', opacity: 0 }, gCloud);
    const links = Array.from({ length: 10 }, () => mk('line', { class: 's-violet', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0 }, gL));
    const resT = Array.from({ length: 10 }, (_, k) => mk('text', { class: 'lb-m', x: 130 + 50 * k, y: 272, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gRes));
    const OUT = ['00', '01', '10', '11'], PRB = [0.488, 0.012, 0.012, 0.488];
    const sample = () => { let r = Drawings.random(), k = 0; while (k < 3 && r > PRB[k]) { r -= PRB[k]; k++; } return k; };
    const bars = [0, 1, 2, 3].map(k => ({ r: $('n11-h' + k), t: $('n11-p' + k) }));
    let atoms = [], pairs = [], mode = 'slow', ph = 0, pt = 0, shotsDone = 0, cnt = [0, 0, 0, 0], total = 0, holdT = 0;
    function newShot() {
      atoms.forEach(a => { a.el.remove(); a.halo.remove(); });
      atoms = [];
      let fill;
      do { fill = Array.from({ length: 40 }, () => Drawings.random() < 0.62); } while (fill.filter(Boolean).length < 21);
      fill.forEach((on, i) => {
        if (!on) return;
        const c = i % 10, r = Math.floor(i / 10);
        atoms.push({ c, r, sx: X(c), sy: Y(r), tx: X(c), ty: Y(r), used: false, bit: 0,
          halo: mk('circle', { r: 11, class: 'f-gold', cx: X(c), cy: Y(r), opacity: 0 }, gA),
          el: mk('circle', { r: 5, class: 'f-gold', cx: X(c), cy: Y(r), opacity: 0 }, gA) });
      });
      const at = (c, r) => atoms.find(a => a.c === c && a.r === r);
      const targets = [];
      for (const r of [1, 2]) for (let c = 0; c < 10; c++) targets.push([c, r]);
      for (const [c, r] of targets) { const a = at(c, r); if (a) { a.used = true; a.tc = c; a.tr = r; } }
      for (const [c, r] of targets) {
        if (at(c, r)) continue;
        let best = null, bd = 1e9;
        for (const s of atoms) { if (s.used || (s.r !== 0 && s.r !== 3)) continue; const d = Math.hypot(X(s.c) - X(c), Y(s.r) - Y(r)); if (d < bd) { bd = d; best = s; } }
        if (best) { best.used = true; best.tc = c; best.tr = r; }
      }
      atoms.forEach(a => { if (a.used) { a.tx = X(a.tc); a.ty = Y(a.tr); } });
      pairs = [];
      for (const r of [1, 2]) for (let k = 0; k < 5; k++) pairs.push({ r, c0: 2 * k, c1: 2 * k + 1, res: sample() });
      atoms.forEach(a => {
        if (!a.used) return;
        const p = pairs.find(q => q.r === a.tr && (q.c0 === a.tc || q.c1 === a.tc));
        a.bit = Number(OUT[p.res][a.tc === p.c0 ? 0 : 1]);
      });
    }
    function bank() { pairs.forEach(p => { cnt[p.res]++; total++; }); }
    function reset() { cnt = [0, 0, 0, 0]; total = 0; shotsDone = 0; mode = 'slow'; ph = 0; pt = 0; newShot(); }
    newShot();
    const fmtS = s => s < 1 ? Math.round(s * 1000) + ' ms' : s.toFixed(1) + ' s';
    return {
      step(dt) {
        if (mode === 'slow') {
          pt += dt;
          if (pt >= ANIM[ph]) {
            pt = 0; ph++;
            if (ph >= 7) { bank(); shotsDone++; if (shotsDone >= 3) mode = 'fast'; else { ph = 0; newShot(); } }
          }
        } else if (mode === 'fast') {
          for (let k = 0; k < 2 && total < 4000; k++) { pairs.forEach(p => { p.res = sample(); cnt[p.res]++; total++; }); shotsDone++; }
          if (total >= 4000) { mode = 'hold'; holdT = 0; }
        } else { holdT += dt; if (holdT > 4) reset(); }
      },
      draw() {
        const slow = mode === 'slow';
        const f = slow ? clamp(pt / ANIM[ph], 0, 1) : 1;
        const P = slow ? ph : 7;
        const hx = slow ? lerp(segs[ph].x0, segs[ph].x1, f) : 640;
        head.setAttribute('x1', hx.toFixed(1)); head.setAttribute('x2', hx.toFixed(1));
        segs.forEach((s, i) => { if (i !== 5) s.rect.setAttribute('class', slow && i === ph ? 'f-violet-soft s-violet' : 'f-panel s-line'); });
        const ca = P === 0 ? sm(f) : P === 1 ? 1 - f : 0;
        cl.forEach(c => c.el.setAttribute('opacity', (c.o * ca).toFixed(3)));
        prep.setAttribute('opacity', P === 4 ? (0.1 + 0.06 * Math.sin(pt * 14)).toFixed(3) : 0);
        const dim = mode === 'fast' ? 0.35 : 1;
        atoms.forEach(a => {
          let x = a.sx, y = a.sy, op = 0, halo = 0;
          if (P === 1) op = f;
          else if (P >= 2) {
            if (a.used) { const e = P === 2 ? sm(f) : 1; x = lerp(a.sx, a.tx, e); y = lerp(a.sy, a.ty, e); op = 1; }
            else op = P === 2 ? 1 - f : 0;
          }
          if (P === 3 && a.used) halo = 0.45;
          if (P >= 6 && a.used) {
            if (a.bit === 1) { const e = P === 6 ? clamp(f / 0.5, 0, 1) : 1; y -= 22 * sm(e); op = 1 - e; }
            else halo = P === 6 ? (f > 0.4 ? 0.45 : 0) : 0.45;
          }
          a.el.setAttribute('cx', x.toFixed(1)); a.el.setAttribute('cy', y.toFixed(1)); a.el.setAttribute('opacity', (op * dim).toFixed(2));
          a.halo.setAttribute('cx', x.toFixed(1)); a.halo.setAttribute('cy', y.toFixed(1)); a.halo.setAttribute('opacity', (halo * dim).toFixed(2));
        });
        links.forEach((ln, k) => {
          const p = pairs[k];
          ln.setAttribute('x1', X(p.c0)); ln.setAttribute('x2', X(p.c1)); ln.setAttribute('y1', Y(p.r)); ln.setAttribute('y2', Y(p.r));
          ln.setAttribute('opacity', P === 5 ? f.toFixed(2) : P === 6 ? (1 - f).toFixed(2) : 0);
        });
        resT.forEach((tx, k) => { tx.textContent = P > 6 || (P === 6 && f > 0.5) ? OUT[pairs[k].res] : '··'; });
        bars.forEach((b, k) => {
          const fr = total ? cnt[k] / total : 0, h = Math.min(80, 150 * fr);
          b.r.setAttribute('y', (400 - h).toFixed(1)); b.r.setAttribute('height', h.toFixed(1));
          b.t.setAttribute('y', (390 - h).toFixed(1));
          b.t.textContent = total ? cnt[k].toLocaleString() : '';
        });
        const mt = shotsDone * SHOT_S + (slow ? (hx - 40) / SC / 1000 : 0);
        tTime.textContent = 'Shot ' + (shotsDone + (slow ? 1 : 0)) + ' · machine time so far: ' + fmtS(mt);
        ht.textContent = mode === 'fast' ? 'Fast-forwarding: ' + total.toLocaleString() + ' results' : 'Results so far: ' + total.toLocaleString() + ' from ' + shotsDone + (shotsDone === 1 ? ' shot' : ' shots');
        st.textContent = mode === 'fast' ? 'Fast-forwarding through hundreds of shots, ten results each.'
          : mode === 'hold' ? 'Done: ' + total.toLocaleString() + ' results from ' + shotsDone + ' shots, about ' + Math.round(shotsDone * SHOT_S) + ' seconds of machine time.'
          : ['Loading the cloud of cold atoms takes the biggest share of each shot.',
             'The tweezers catch atoms at random, and the camera takes a picture.',
             'Moving tweezers sort the atoms into two full rows.',
             'A check picture confirms every spot in the two rows is filled.',
             'The atoms are cooled and set to 0 by a laser.',
             'Your program runs: ten copies of a Bell circuit, one per pair. In real time it\'s the thin sliver on the bar.',
             'The push-out beam and one picture read all twenty qubits at once.'][ph];
      }
    };
  });

  /* fig-12: zones and moving qubits */
  addAnim('fig-12', () => {
    const gA = $('n12-atoms'), gL = $('n12-links'), gPh = $('n12-ph'), pulse = $('n12-pulse'), hA = $('n12-hA'), hB = $('n12-hB'), hC = $('n12-hC'), rd = $('n12-read'), st = $('n12-status');
    const XC = c => 150 + 60 * c, YS = [64, 94, 124], YE = 214, YR = 312, CY = 15;
    const mkAtom = () => {
      const g = mk('g', {}, gA);
      return { g, th: Drawings.random() * 2 * Math.PI,
        halo: mk('circle', { cx: 0, cy: 0, r: 12, class: 'f-gold', opacity: 0 }, g),
        core: mk('circle', { cx: 0, cy: 0, r: 6, class: 'f-gold' }, g),
        arr: mk('line', { x1: 0, y1: 0, x2: 11, y2: 0, class: 's-violet', 'stroke-width': 2, 'stroke-linecap': 'round' }, g) };
    };
    const rows = [0, 1, 2].map(() => Array.from({ length: 8 }, mkAtom));
    const links = Array.from({ length: 8 }, () => mk('line', { class: 's-violet', 'stroke-width': 2, opacity: 0 }, gL));
    const C3 = rows[2][3];
    let T = 0, ph = [], acc = 0, cyc = -1, readBit = 1;
    const place = (a, x, y, op) => {
      a.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
      a.g.setAttribute('opacity', op.toFixed(2));
      a.arr.setAttribute('x2', (11 * Math.cos(a.th)).toFixed(1)); a.arr.setAttribute('y2', (-11 * Math.sin(a.th)).toFixed(1));
    };
    const moveF = t => t < 1.2 ? 0 : t < 3.4 ? sm((t - 1.2) / 2.2) : t < 4.6 ? 1 : t < 6.8 ? 1 - sm((t - 4.6) / 2.2) : 0;
    return {
      step(dt) {
        T += dt;
        const t = T % CY, k = Math.floor(T / CY);
        if (k !== cyc) { cyc = k; C3.th = Drawings.random() * 2 * Math.PI; readBit = Drawings.random() < 0.5 ? 1 : 0; }
        if (t >= 12.0 && t < 12.1) C3.th = Math.PI / 2;
        if (t > 8.6 && t < 10.4) {
          acc += dt * 12;
          while (acc >= 1) { acc -= 1; const a = Drawings.random() * 2 * Math.PI; ph.push({ x: XC(3), y: YR, vx: 70 * Math.cos(a), vy: 70 * Math.sin(a), age: 0, el: mk('circle', { r: 2.4, class: 'f-gold' }, gPh) }); }
        }
        ph = ph.filter(p => { p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.age > 0.5) { p.el.remove(); return false; } return true; });
      },
      draw() {
        const t = T % CY, e = moveF(t);
        const moving = (t >= 1.2 && t < 3.4) || (t >= 4.6 && t < 6.8);
        for (let c = 0; c < 8; c++) {
          const ya = lerp(YS[0], YE, e), yb = lerp(YS[1], YE, e), xb = XC(c) + 14 * e;
          place(rows[0][c], XC(c), ya, 1);
          place(rows[1][c], xb, yb, 1);
          const lo = t >= 4.0 && t < 14.4 ? 1 : t >= 14.4 ? 1 - (t - 14.4) / 0.6 : 0;
          links[c].setAttribute('x1', XC(c)); links[c].setAttribute('y1', ya.toFixed(1)); links[c].setAttribute('x2', xb.toFixed(1)); links[c].setAttribute('y2', yb.toFixed(1));
          links[c].setAttribute('opacity', lo.toFixed(2));
          if (c !== 3) place(rows[2][c], XC(c), YS[2], 1);
        }
        hA.setAttribute('y1', lerp(YS[0], YE, e).toFixed(1)); hA.setAttribute('y2', lerp(YS[0], YE, e).toFixed(1)); hA.setAttribute('opacity', moving ? 0.7 : 0);
        hB.setAttribute('y1', lerp(YS[1], YE, e).toFixed(1)); hB.setAttribute('y2', lerp(YS[1], YE, e).toFixed(1)); hB.setAttribute('opacity', moving ? 0.7 : 0);
        let cy3 = YS[2], op3 = 1;
        if (t >= 6.8 && t < 8.6) cy3 = lerp(YS[2], YR, sm((t - 6.8) / 1.8));
        else if (t >= 8.6 && t < 12.0) { cy3 = YR; if (t >= 10.6) op3 = 1 - (t - 10.6) / 1.4; }
        else if (t >= 12.0 && t < 13.0) { cy3 = YS[2]; op3 = t - 12.0; }
        place(C3, XC(3), cy3, clamp(op3, 0, 1));
        C3.halo.setAttribute('opacity', t >= 8.6 && t < 10.6 ? (0.5 + 0.15 * Math.sin(T * 12)).toFixed(2) : 0);
        hC.setAttribute('x1', XC(3) - 40); hC.setAttribute('x2', XC(3) + 40); hC.setAttribute('y1', cy3.toFixed(1)); hC.setAttribute('y2', cy3.toFixed(1));
        hC.setAttribute('opacity', t >= 6.8 && t < 8.6 ? 0.7 : 0);
        pulse.setAttribute('opacity', t >= 3.4 && t < 4.6 ? (0.16 + 0.08 * Math.sin(T * 10)).toFixed(3) : 0);
        for (const p of ph) { p.el.setAttribute('cx', p.x.toFixed(1)); p.el.setAttribute('cy', p.y.toFixed(1)); p.el.setAttribute('opacity', (1 - p.age / 0.5).toFixed(2)); }
        rd.textContent = 'read: ' + readBit;
        rd.setAttribute('opacity', t >= 9.2 && t < 10.6 ? 1 : 0);
        st.textContent = t < 1.2 ? 'Atoms wait in the storage zone. The purple line on each atom stands for its qubit\'s state.'
          : t < 3.4 ? 'Moving tweezers carry rows A and B down to the entangling zone, pairing each atom with a partner.'
          : t < 4.6 ? 'One Rydberg pulse over the whole zone runs a gate on all eight pairs at once.'
          : t < 6.8 ? 'The rows go back to storage. Each pair is now entangled, shown by the purple links.'
          : t < 8.6 ? 'To read one qubit mid-program, its atom is carried down to the readout zone.'
          : t < 10.6 ? 'The imaging light there is far from the other atoms, so their qubits stay untouched.'
          : t < 13.0 ? 'The measured atom is dropped, and a fresh one, set to 0, takes its place in storage.'
          : 'Ready for the next round of gates.';
      }
    };
  });

  /* fig-13: refilling while running */
  addAnim('fig-13', (ctl) => {
    const gS = $('n13-sites'), gA = $('n13-atoms'), belt = $('n13-belt'), gR = $('n13-ride'), tw = $('n13-tw'), tIn = $('n13-in'), tCt = $('n13-ct'), tTime = $('n13-time'), btn = $('n13-tog'), st = $('n13-status');
    const BY = 262, V = 46, TAU = 28;
    const sites = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
      const x = 196 + 40 * c, y = 56 + 40 * r;
      const ring = mk('circle', { cx: x, cy: y, r: 7, fill: 'none', class: 's-ink3', 'stroke-width': 1, 'stroke-dasharray': '2 2', opacity: 0 }, gS);
      const g = mk('g', {}, gA);
      const core = mk('circle', { cx: 0, cy: 0, r: 6, class: 'f-gold' }, g);
      const arr = mk('line', { x1: 0, y1: 0, x2: 10, y2: 0, class: 's-violet', 'stroke-width': 2, 'stroke-linecap': 'round' }, g);
      sites.push({ x, y, ring, g, core, arr, alive: true, th: Drawings.random() * 2 * Math.PI, fly: 0, ox: 0, oy: 0, vx: 0, vy: 0 });
    }
    let riders = [], spawn = 0, T = 0, lost = 0, refilled = 0, on = true, demo = !reduceMotion, demoT = 0, job = null, twx = 600, twy = BY;
    const carried = mk('circle', { r: 5, class: 'f-gold', opacity: 0 }, gR);
    function setOn(v) { on = v; btn.setAttribute('aria-pressed', v ? 'true' : 'false'); btn.textContent = v ? 'Refilling: on' : 'Refilling: off'; }
    btn.addEventListener('click', () => { demo = false; setOn(!on); ctl.resume(); });
    const api = {
      step(dt) {
        T += dt;
        if (demo) { demoT += dt; if (demoT > 14) { demoT = 0; setOn(!on); } }
        spawn -= dt;
        if (spawn <= 0) { spawn = 0.45; const x = 120 + ((V * T) % 24); riders.push({ x, el: mk('circle', { r: 4, class: 'f-gold', cx: x, cy: BY + 1 }, gR) }); }
        riders.forEach(r => { r.x += V * dt; });
        riders = riders.filter(r => { if (r.x > 640) { r.el.remove(); return false; } return true; });
        for (const s of sites) {
          if (s.alive && Drawings.random() < dt / TAU) { const a = Drawings.random() * 2 * Math.PI; s.alive = false; s.fly = 0.0001; s.vx = 120 * Math.cos(a); s.vy = 120 * Math.sin(a) - 40; lost++; }
          if (s.fly) { s.fly += dt; s.ox += s.vx * dt; s.oy += s.vy * dt; }
        }
        if (!job && on) {
          const hole = sites.find(s => !s.alive && s.fly > 0.5);
          const rider = riders.filter(r => r.x > 430 && r.x < 620).sort((a, b) => b.x - a.x)[0];
          if (hole && rider) job = { stage: 0, t: 0, rider, site: hole, sx: twx, sy: twy };
        }
        if (job) {
          job.t += dt;
          if (job.stage === 0) {
            const f = sm(clamp(job.t / 0.25, 0, 1));
            twx = lerp(job.sx, job.rider.x, f); twy = lerp(job.sy, BY + 1, f);
            if (job.t >= 0.25) { job.stage = 1; job.t = 0; job.px = twx; job.py = twy; job.rider.el.remove(); riders = riders.filter(r => r !== job.rider); }
          } else if (job.stage === 1) {
            const f = sm(clamp(job.t / 0.35, 0, 1));
            twx = lerp(job.px, job.site.x, f); twy = lerp(job.py, job.site.y, f);
            if (job.t >= 0.35) {
              const s = job.site;
              s.alive = true; s.fly = 0; s.ox = 0; s.oy = 0; s.th = Math.PI / 2; refilled++;
              job = null;
            }
          }
        }
        const n = sites.filter(s => s.alive).length;
        if (!on && n < 10) { setOn(true); demoT = 0; }
      },
      draw() {
        let d = '';
        for (let x = 120; x <= 640; x += 4) d += (x === 120 ? 'M' : 'L') + x + ' ' + (BY + 5 * Math.cos(2 * Math.PI * (x - V * T) / 24)).toFixed(1);
        belt.setAttribute('d', d);
        riders.forEach(r => { r.el.setAttribute('cx', r.x.toFixed(1)); r.el.setAttribute('cy', (BY + 1).toFixed(1)); r.el.setAttribute('opacity', clamp((640 - r.x) / 20, 0, 1).toFixed(2)); });
        sites.forEach(s => {
          s.g.setAttribute('transform', 'translate(' + (s.x + s.ox).toFixed(1) + ' ' + (s.y + s.oy).toFixed(1) + ')');
          s.g.setAttribute('opacity', s.alive ? 1 : s.fly ? Math.max(0, 1 - s.fly / 0.5).toFixed(2) : 0);
          s.arr.setAttribute('x2', (10 * Math.cos(s.th)).toFixed(1)); s.arr.setAttribute('y2', (-10 * Math.sin(s.th)).toFixed(1));
          s.ring.setAttribute('opacity', s.alive ? 0 : 0.9);
        });
        tw.setAttribute('cx', twx.toFixed(1)); tw.setAttribute('cy', twy.toFixed(1)); tw.setAttribute('opacity', job ? 1 : 0);
        carried.setAttribute('cx', twx.toFixed(1)); carried.setAttribute('cy', twy.toFixed(1)); carried.setAttribute('opacity', job && job.stage === 1 ? 1 : 0);
        const n = sites.filter(s => s.alive).length;
        tIn.textContent = 'Atoms in place: ' + n + ' of 40';
        tCt.textContent = 'Lost: ' + lost + ' · Refilled: ' + refilled;
        tTime.textContent = 'Time: ' + Math.floor(T) + ' s';
        st.textContent = on ? 'Refilling is on. Each gap gets a fresh atom from the belt within about a second.'
          : 'Refilling is off. The array drains, losing an atom about every 0.7 seconds here.';
      }
    };
    for (let i = 0; i < 300; i++) api.step(1 / 60);
    return api;
  });

  /* fig-14: hidden errors vs erasures */
  addAnim('fig-14', () => {
    const sl = $('n14-p'), out = $('n14-out');
    let p = Number(sl.value) / 100, t = 0;
    const mkPanel = (g, cx, kind) => {
      const at = [-70, 0, 70].map(dx => ({
        c: mk('circle', { cx: cx + dx, cy: 78, r: 20, fill: 'none', class: 'f-panel s-ink3', 'stroke-width': 1.5 }, g),
        t: mk('text', { class: 'lb-xl', x: cx + dx, y: 78, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g) }));
      mk('text', { class: 'lb', x: cx, y: 118, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = kind === 'flip' ? 'decode by majority vote' : 'decode from any copy that survives';
      const res = mk('text', { class: 'lb-s', x: cx, y: 144, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
      const hist = Array.from({ length: 24 }, (_, k) => mk('circle', { cx: cx - 138 + 12 * k, cy: 178, r: 4.5, class: 'f-panel s-line', 'stroke-width': 1 }, g));
      mk('text', { class: 'lb-xs', x: cx, y: 198, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = 'last 24 trials: green right, orange wrong';
      const tally = mk('text', { class: 'lb-s', x: cx, y: 232, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
      const exp = mk('text', { class: 'lb', x: cx, y: 256, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
      return { kind, at, res, hist, tally, exp, n: 0, fail: 0, past: [], errs: [false, false, false], wrong: false, counted: true };
    };
    const PL = mkPanel($('n14-L'), 175, 'flip'), PR = mkPanel($('n14-R'), 505, 'erase');
    const both = [PL, PR];
    function trial(P) { P.errs = [0, 1, 2].map(() => Drawings.random() < p); const k = P.errs.filter(Boolean).length; P.wrong = P.kind === 'flip' ? k >= 2 : k === 3; P.counted = false; }
    function count(P) { if (P.counted) return; P.counted = true; P.n++; if (P.wrong) P.fail++; P.past.push(P.wrong); if (P.past.length > 24) P.past.shift(); }
    function prefill() { both.forEach(P => { P.n = 0; P.fail = 0; P.past = []; for (let k = 0; k < 400; k++) { trial(P); count(P); } trial(P); }); t = 0; }
    sl.addEventListener('input', () => { p = Number(sl.value) / 100; out.textContent = sl.value + '%'; prefill(); });
    out.textContent = sl.value + '%';
    prefill();
    const pc = x => x < 0.0005 ? 'under 0.1%' : (100 * x).toFixed(1) + '%';
    return {
      step(dt) {
        t += dt;
        if (t >= 0.9) { t = 0; both.forEach(trial); }
        if (t >= 0.3) both.forEach(count);
      },
      draw() {
        const show = t >= 0.12, done = t >= 0.3;
        both.forEach(P => {
          P.at.forEach((a, i) => {
            const e = show && P.errs[i];
            if (P.kind === 'flip') { a.c.setAttribute('class', e ? 'f-heat-soft s-heat' : 'f-panel s-ink3'); a.t.textContent = e ? '1' : '0'; }
            else { a.c.setAttribute('class', e ? 's-heat' : 'f-panel s-ink3'); if (e) a.c.setAttribute('stroke-dasharray', '4 3'); else a.c.removeAttribute('stroke-dasharray'); a.t.textContent = e ? '?' : '0'; }
            a.t.setAttribute('class', e ? 'lb-xl tc-heat' : 'lb-xl');
          });
          if (!done) { P.res.textContent = ''; }
          else if (P.kind === 'flip') { P.res.textContent = P.wrong ? 'majority says 1: wrong' : 'majority says 0: right'; P.res.setAttribute('class', P.wrong ? 'lb-s tc-heat' : 'lb-s tc-green'); }
          else { P.res.textContent = P.wrong ? 'no copies left: wrong' : 'surviving copies say 0: right'; P.res.setAttribute('class', P.wrong ? 'lb-s tc-heat' : 'lb-s tc-green'); }
          P.hist.forEach((c, k) => { const v = P.past[P.past.length - 24 + k]; c.setAttribute('class', v === undefined ? 'f-panel s-line' : v ? 'f-heat' : 'f-green'); });
          P.tally.textContent = 'Wrong: ' + P.fail + ' of ' + P.n + ' trials (' + (P.n ? (100 * P.fail / P.n).toFixed(1) : '0') + '%)';
          P.exp.textContent = 'Expected at this error rate: ' + pc(P.kind === 'flip' ? 3 * p * p - 2 * p * p * p : p * p * p);
        });
      }
    };
  });

  /* fig-15: analog mode */
  addAnim('fig-15', (ctl) => {
    const gC = $('n15-chain'), gH = $('n15-hist'), fill = $('n15-fill'), mark = $('n15-mark'), tDef = $('n15-def'), st = $('n15-status'), bS = $('n15-slow'), bF = $('n15-fast');
    const N = 13, X = i => 70 + 45 * i, YC = 104;
    const at = Array.from({ length: N }, (_, i) => ({
      halo: mk('circle', { cx: X(i), cy: YC, r: 8, class: 'f-violet', opacity: 0 }, gC),
      core: mk('circle', { cx: X(i), cy: YC, r: 5, class: 'f-gold' }, gC) }));
    const marks = Array.from({ length: N - 1 }, (_, i) => mk('rect', { x: X(i) - 4, y: YC + 26, width: 53, height: 4, rx: 2, class: 'f-heat', opacity: 0 }, gC));
    const hist = Array.from({ length: 8 }, (_, k) => Array.from({ length: N }, (_, i) => mk('circle', { cx: X(i), cy: 178 + 18 * k, r: 4.5, class: 'f-panel s-line', 'stroke-width': 1 }, gH)));
    let slow = true, demo = !reduceMotion, phase = 'sweep', pt = 0, snap = null, dk = 0;
    const DUR = () => slow ? 4.2 : 1.4;
    function sample(isSlow) { const q = isSlow ? 0.03 : 0.3, s = []; let prev = 0; for (let i = 0; i < N; i++) { const v = prev === 1 ? 0 : (Drawings.random() < q ? 0 : 1); s.push(v); prev = v; } return s; }
    const defects = s => { let k = 0; for (let i = 0; i < N - 1; i++) if (!s[i] && !s[i + 1]) k++; return k; };
    const past = [true, true, false, true, true, false, true, true].map(sample);
    function setSlow(v) { slow = v; pressed([bS, bF], v ? 0 : 1); phase = 'sweep'; pt = 0; snap = null; }
    bS.addEventListener('click', () => { demo = false; setSlow(true); ctl.resume(); });
    bF.addEventListener('click', () => { demo = false; setSlow(false); ctl.resume(); });
    const api = {
      step(dt) {
        pt += dt;
        if (phase === 'sweep' && pt >= DUR()) { phase = 'flash'; pt = 0; snap = sample(slow); past.unshift(snap); past.length = Math.min(past.length, 8); }
        else if (phase === 'flash' && pt >= 0.25) { phase = 'show'; pt = 0; }
        else if (phase === 'show' && pt >= 2.0) { phase = 'reset'; pt = 0; }
        else if (phase === 'reset' && pt >= 0.4) { if (demo) { dk++; const v = dk % 3 !== 2; slow = v; pressed([bS, bF], v ? 0 : 1); } phase = 'sweep'; pt = 0; snap = null; }
      },
      draw() {
        const s = phase === 'sweep' ? clamp(pt / DUR(), 0, 1) : phase === 'reset' ? 1 - clamp(pt / 0.4, 0, 1) : 1;
        fill.setAttribute('width', (490 * s).toFixed(1));
        const mx = 150 + 490 * s;
        mark.setAttribute('points', (mx - 7).toFixed(1) + ',8 ' + (mx + 7).toFixed(1) + ',8 ' + mx.toFixed(1) + ',19');
        const showSnap = (phase === 'flash' || phase === 'show') && snap;
        const rho = 0.52 * sm(s), m = sm(clamp((s - 0.35) / 0.5, 0, 1)) * (slow ? 0.95 : 0.45);
        at.forEach((a, i) => {
          let r, o;
          if (showSnap) { r = snap[i] ? 17 : 6; o = snap[i] ? (phase === 'flash' ? 0.8 : 0.55) : 0; }
          else { const q = clamp(rho * (1 + (i % 2 ? -1 : 1) * m), 0, 1); r = 6 + 12 * q; o = phase === 'reset' ? 0 : 0.1 + 0.45 * q; }
          a.halo.setAttribute('r', r.toFixed(1)); a.halo.setAttribute('opacity', o.toFixed(2));
        });
        marks.forEach((el, i) => el.setAttribute('opacity', showSnap && !snap[i] && !snap[i + 1] ? 1 : 0));
        hist.forEach((row, k) => row.forEach((c, i) => c.setAttribute('class', past[k] && past[k][i] ? 'f-violet' : 'f-panel s-line')));
        tDef.textContent = past[0] ? 'mistakes in the newest picture: ' + defects(past[0]) : '';
        const k = snap ? defects(snap) : 0;
        st.textContent = phase === 'sweep' ? (slow ? 'Slow sweep: the atoms keep up as swelling becomes favored.' : 'Fast sweep: the tuning changes faster than the atoms can follow.')
          : phase === 'reset' ? 'Resetting for the next run.'
          : k === 0 ? 'Picture: a clean alternating pattern, with no two swollen atoms side by side.'
          : 'Picture: ' + k + (k === 1 ? ' mistake' : ' mistakes') + ', where two normal atoms sit side by side.';
      }
    };
    for (let i = 0; i < 90; i++) api.step(1 / 60);
    return api;
  });

  /* fig-16: scaling limits */
  addAnim('fig-16', (ctl) => {
    const sl = $('n16-n'), out = $('n16-out'), sq = $('n16-sq'), gD = $('n16-dots'), gR = $('n16-rows'), tN = $('n16-N'), tW = $('n16-w');
    const PRE = [256, 1225, 6100, 11000, 100000];
    let demo = !reduceMotion, T = 0;
    PRE.forEach((n, k) => $('n16-b' + k).addEventListener('click', () => { demo = false; sl.value = Math.log10(n).toFixed(3); ctl.resume(); }));
    sl.addEventListener('input', () => { demo = false; });
    const mkRow = (y, title, note) => {
      mk('text', { class: 'lb-s', x: 350, y, 'dominant-baseline': 'central' }, gR).textContent = title;
      const val = mk('text', { class: 'lb-m', x: 640, y, 'text-anchor': 'end', 'dominant-baseline': 'central' }, gR);
      mk('rect', { class: 'track', x: 350, y: y + 14, width: 290, height: 12, rx: 6 }, gR);
      const bar = mk('rect', { class: 'f-violet', x: 350, y: y + 14, width: 12, height: 12, rx: 6, opacity: 0.75 }, gR);
      mk('text', { class: 'lb-xs', x: 350, y: y + 42, 'dominant-baseline': 'central' }, gR).textContent = note;
      return { val, bar };
    };
    const R1 = mkRow(40, 'Tweezer laser power', 'about 5 mW per atom, counting light lost in the optics');
    const R2 = mkRow(116, 'Atoms lost per second', 'each atom lasting 23 minutes on average, as at Caltech');
    const R3 = mkRow(192, 'Gate errors per round', 'every atom doing one two-qubit gate at 99.85%');
    const setBar = (R, f, txt) => { R.bar.setAttribute('width', (12 + 278 * clamp(f, 0, 1)).toFixed(1)); R.val.textContent = txt; };
    const dots = Array.from({ length: 196 }, () => mk('circle', { r: 1.3, class: 'f-green', opacity: 0 }, gD));
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = (3.5 + 1.5 * Math.sin(2 * Math.PI * T / 16 - Math.PI / 2)).toFixed(3); },
      draw() {
        const raw = Math.round(Math.pow(10, Number(sl.value)));
        const N = raw >= 10000 ? Math.round(raw / 100) * 100 : raw >= 1000 ? Math.round(raw / 25) * 25 : raw;
        out.textContent = N.toLocaleString();
        tN.textContent = N.toLocaleString() + ' atoms';
        const wmm = Math.sqrt(N) * 0.005;
        tW.textContent = 'array about ' + (wmm < 0.1 ? Math.round(wmm * 1000) + ' µm' : wmm.toFixed(2) + ' mm') + ' wide, with 5 µm between atoms';
        const side = Math.sqrt(N) * 1.2, fits = side <= 169.7;
        sq.setAttribute('x', (160 - side / 2).toFixed(1)); sq.setAttribute('y', (150 - side / 2).toFixed(1));
        sq.setAttribute('width', side.toFixed(1)); sq.setAttribute('height', side.toFixed(1));
        sq.setAttribute('class', fits ? 'f-green-soft s-green' : 'f-heat-soft s-heat');
        const k = Math.max(2, Math.min(14, Math.round(side / 9)));
        dots.forEach((d, i) => {
          const r = Math.floor(i / 14), c = i % 14;
          if (r < k && c < k && side > 10) {
            const gap = side / k;
            d.setAttribute('cx', (160 - side / 2 + gap * (c + 0.5)).toFixed(1)); d.setAttribute('cy', (150 - side / 2 + gap * (r + 0.5)).toFixed(1));
            d.setAttribute('opacity', 0.8); d.setAttribute('class', fits ? 'f-green' : 'f-heat');
          } else d.setAttribute('opacity', 0);
        });
        const P = N * 0.005, loss = N / 1380, errs = N * 0.00075;
        setBar(R1, (Math.log10(P) + 1) / 4, (P >= 10 ? Math.round(P) : P.toFixed(1)) + ' W');
        setBar(R2, (Math.log10(loss) + 2) / 4, loss >= 10 ? Math.round(loss) + ' a second' : loss >= 1 ? loss.toFixed(1) + ' a second' : 'one every ' + Math.round(1 / loss) + ' s');
        setBar(R3, (Math.log10(errs) + 2) / 4, errs >= 10 ? Math.round(errs) + ' per round' : errs >= 1 ? errs.toFixed(1) + ' per round' : 'one every ' + Math.round(1 / errs) + ' rounds');
      }
    };
  });

  /* fig-17: three platforms compared */
  addAnim('fig-17', () => {
    const X = t => 60 + (580 / 11) * (Math.log10(t) + 8);
    const ax = $('n17-axis');
    mk('line', { class: 's-ink3', x1: 60, y1: 262, x2: 640, y2: 262, 'stroke-width': 1 }, ax);
    const labs = { 0: '10 ns', 2: '1 µs', 4: '100 µs', 6: '10 ms', 8: '1 s', 10: '100 s' };
    for (let k = 0; k <= 11; k++) {
      const x = 60 + (580 / 11) * k;
      mk('line', { class: 's-ink3', x1: x, y1: 258, x2: x, y2: 266, 'stroke-width': 1 }, ax);
      if (labs[k]) mk('text', { class: 'lb-m', x, y: 282, 'text-anchor': k === 0 ? 'start' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = labs[k];
    }
    const sl = $('n17-n'), out = $('n17-out'), rd = $('n17-read');
    const mS = $('n17-mS'), mI = $('n17-mI'), mA = $('n17-mA'), mM = $('n17-mM'), barS = $('n17-barS'), barI = $('n17-barI'), barA = $('n17-barA');
    const GS = 5e-8, MS = 1e-4, GI = 1e-4, MI = 10, GA = 5e-7, GM = 5e-4, MA = 1;
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    const fmtT = s => {
      const f = (v, u) => (v >= 10 ? Math.round(v).toLocaleString() : v.toFixed(1)) + ' ' + u;
      return s >= 1 ? f(s, 's') : s >= 1e-3 ? f(s * 1e3, 'ms') : s >= 1e-6 ? f(s * 1e6, 'µs') : Math.round(s * 1e9) + ' ns';
    };
    const tri = (x, y) => { x = clamp(x, 60, 640); return (x - 7).toFixed(1) + ',' + (y - 24) + ' ' + (x + 7).toFixed(1) + ',' + (y - 24) + ' ' + x.toFixed(1) + ',' + (y - 12); };
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = (3 + 1.9 * Math.sin(2 * Math.PI * T / 14 - Math.PI / 2)).toFixed(2); },
      draw() {
        const N = Number(Math.pow(10, Number(sl.value)).toPrecision(2));
        const rS = N * GS, rI = N * GI, rA = N * GA, rM = N * GM;
        mS.setAttribute('points', tri(X(rS), 64));
        mI.setAttribute('points', tri(X(rI), 142));
        mA.setAttribute('points', tri(X(rA), 220));
        mM.setAttribute('points', tri(X(rM), 220));
        barS.setAttribute('class', rS <= MS ? 'f-ice-soft s-ice' : 'f-heat-soft s-heat');
        barI.setAttribute('class', rI <= MI ? 'f-ice-soft s-ice' : 'f-heat-soft s-heat');
        barA.setAttribute('class', rM <= MA ? 'f-ice-soft s-ice' : 'f-heat-soft s-heat');
        out.textContent = N.toLocaleString() + ' gates';
        const fit = ok => ok ? ' (fits in memory)' : ' (runs out of memory)';
        rd.textContent = N.toLocaleString() + ' gates in a row take ' + fmtT(rS) + ' on a superconducting chip' + fit(rS <= MS) + ', ' + fmtT(rI) + ' on trapped ions' + fit(rI <= MI)
          + ', and ' + fmtT(rA) + ' on neutral atoms, or ' + fmtT(rM) + ' if every step needs a move' + fit(rM <= MA) + '.';
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-0": {"steps": [[0, 0], [0, 22], [23, 74], [75, 98], [99, 145], [146, 177], [178, 209]]},
    "fig-1": {"steps": [[0, 0], [0, 80], [80, 160], [160, 240]]},
    "fig-2": {"steps": [[0, 0], [0, 80], [80, 170], [170, 260], [260, 340]], "acts": [{"turn": "n2-temp", "at": 171, "to": 178, "goal": 2.0}, {"press": "n2-blue", "at": 261}, {"turn": "n2-temp", "at": 261, "to": 262, "goal": 0.0}], "careful": 1},
    "fig-3": {"steps": [[0, 0], [0, 51], [51, 80], [80, 154], [154, 228]]},
    "fig-4": {"steps": [[253, 253], [253, 279], [280, 295], [300, 301], [320, 427], [427, 428]]},
    "fig-5": {"steps": [[0, 0], [0, 23], [24, 36], [37, 60], [61, 72], [101, 140]], "careful": 1},
    "fig-6": {"steps": [[1, 1], [20, 21], [46, 68], [102, 103], [120, 142]], "careful": 1},
    "fig-7": {"steps": [[2, 2], [2, 38], [38, 96], [96, 160]], "acts": [{"turn": "n7-d", "at": 0, "to": 2, "goal": 5.0}, {"turn": "n7-d", "at": 39, "to": 62, "goal": 12.0}, {"turn": "n7-d", "at": 97, "to": 126, "goal": 3.0}]},
    "fig-8": {"steps": [[1, 1], [20, 44], [45, 80], [81, 104], [118, 125], [133, 134]]},
    "fig-9": {"steps": [[0, 0], [27, 62], [62, 98], [98, 108], [108, 150], [150, 308, 2]], "acts": [{"press": "n9-lose", "at": 163}]},
    "fig-10": {"steps": [[0, 0], [0, 100], [132, 192], [192, 253]]},
    "fig-10b": {"steps": [[2, 2], [2, 120], [120, 230], [230, 390]], "acts": [{"turn": "n10b-life", "at": 0, "to": 2, "goal": 1.0}, {"turn": "n10b-life", "at": 121, "to": 128, "goal": 0.0}, {"turn": "n10b-life", "at": 231, "to": 238, "goal": 4.0}], "pace": 50},
    "fig-11": {"steps": [[0, 0], [0, 31], [31, 49], [49, 71], [71, 85], [85, 97], [97, 119], [119, 145], [438, 505], [505, 506]]},
    "fig-12": {"steps": [[0, 0], [0, 1], [24, 68], [69, 92], [93, 136], [137, 171], [172, 211], [212, 259], [288, 299]]},
    "fig-13": {"steps": [[0, 0], [0, 90], [90, 360, 2]], "acts": [{"press": "n13-tog", "at": 91}]},
    "fig-14": {"steps": [[0, 0], [5, 60], [71, 276, 3], [287, 510, 3], [520, 789, 3]], "acts": [{"turn": "n14-p", "at": 521, "to": 532, "goal": 30.0}]},
    "fig-15": {"steps": [[110, 110], [110, 192], [192, 198], [238, 274], [274, 280]]},
    "fig-16": {"steps": [[2, 2], [4, 31], [42, 76], [92, 112], [142, 179]], "acts": [{"turn": "n16-n", "at": 0, "to": 2, "goal": 2.408}, {"turn": "n16-n", "at": 3, "to": 32, "goal": 3.088}, {"turn": "n16-n", "at": 41, "to": 76, "goal": 3.785}, {"turn": "n16-n", "at": 91, "to": 114, "goal": 4.041}, {"turn": "n16-n", "at": 141, "to": 180, "goal": 5.0}], "careful": 1},
    "fig-17": {"steps": [[2, 2], [5, 49], [54, 77], [98, 135]], "acts": [{"turn": "n17-n", "at": 0, "to": 2, "goal": 1.5}, {"turn": "n17-n", "at": 3, "to": 50, "goal": 3.0}, {"turn": "n17-n", "at": 51, "to": 78, "goal": 3.6}, {"turn": "n17-n", "at": 97, "to": 136, "goal": 4.9}]}
  });
})();
