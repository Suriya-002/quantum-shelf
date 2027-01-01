// The drawings of the guide "How a silicon spin quantum computer works". Each one says how it moves on by a little time and how it is drawn.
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
  const mul = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gaussR = R => { let a = 0, b = 0; while (a === 0) a = R(); while (b === 0) b = R(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
  const pressed = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k ? 'true' : 'false'));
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
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const pct = (x, d) => (100 * x).toFixed(d || 0) + '%';
  const along = el => {
    const L = el.getTotalLength();
    return f => { const p = el.getPointAtLength(clamp(f, 0, 1) * L); return [p.x, p.y]; };
  };
  const pos = (el, x, y) => { el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1)); };
  const op = (el, v) => el.setAttribute('opacity', clamp(v, 0, 1).toFixed(3));
  const line = (el, x1, y1, x2, y2) => { el.setAttribute('x1', x1.toFixed(1)); el.setAttribute('y1', y1.toFixed(1)); el.setAttribute('x2', x2.toFixed(1)); el.setAttribute('y2', y2.toFixed(1)); };
  // a spin arrow on a dial: theta 0 points down (0), pi points up (1)
  const spinArrow = (ln, tip, cx, cy, L, th) => { const x = cx + L * Math.sin(th), y = cy + L * Math.cos(th); line(ln, cx, cy, x, y); if (tip) pos(tip, x, y); };
  const fmtK = T => (T >= 1 ? T.toFixed(1) : T >= 0.1 ? T.toFixed(2) : T.toFixed(3)) + ' K';
  /* fig-0: the whole machine */
  addAnim('fig-0', () => {
    const plates = $('q0-plates'), gates = $('q0-gates'), sig = $('q0-sig'), ctl = $('q0-ctl');
    const pp = $('q0-pp'), mw = $('q0-mw'), bg = $('q0-bg'), e1 = $('q0-e1'), e2 = $('q0-e2'), a1 = $('q0-a1'), a2 = $('q0-a2'), sf = $('q0-sf'), ans = $('q0-ans'), st = $('q0-status');
    [[74, '50 K'], [124, '4 K'], [174, '0.8 K'], [224, '0.1 K'], [258, '0.01 K']].forEach(([y, l]) => {
      mk('line', { class: 's-ice', x1: 244, y1: y, x2: 396, y2: y, 'stroke-width': 3, opacity: 0.45 }, plates);
      mk('text', { class: 'lb-xs', x: 396, y: y - 9, 'text-anchor': 'end', 'dominant-baseline': 'central' }, plates).textContent = l;
    });
    [[450, 20, 'B'], [474, 38, 'P'], [516, 20, 'B'], [540, 38, 'P'], [582, 20, 'B'], [614, 40, 'S']].forEach(([x, w, l]) => {
      mk('rect', { class: 'f-metal s-ink3', x, y: 138, width: w, height: 16, rx: 2, 'stroke-width': 1 }, gates);
      mk('text', { class: 'lb-xs on-metal', x: x + w / 2, y: 146, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gates).textContent = l;
    });
    const ppAt = along(pp), mwAt = along(mw), snAt = along($('q0-sn'));
    const CY = 9;
    let T = 0;
    const dots = [];
    const mkDot = cls => { const c = mk('circle', { class: cls, r: 3.6, opacity: 0 }, sig); dots.push(c); return c; };
    const pD = [0, 1, 2].map(() => mkDot('f-violet')), mD = [0, 1, 2, 3].map(() => mkDot('f-heat')), sD = [0, 1, 2].map(() => mkDot('f-ink2'));
    const run = (arr, at, t, t0, dur, gap) => arr.forEach((c, i) => { const f = (t - t0 - i * gap) / dur; if (f > 0 && f < 1) { const [x, y] = at(f); pos(c, x, y); op(c, 1); } else op(c, 0); });
    return {
      step(dt) { T += dt; },
      draw() {
        const t = T % CY;
        if (t < 2) run(pD, ppAt, t, 0, 0.9, 0.18); else run(pD, ppAt, t, 3.3, 0.8, 0.16);
        run(mD, mwAt, t, 1.3, 0.8, 0.2);
        run(sD, snAt, t, 5.0, 0.9, 0.22);
        op(pp, (t < 1.3 || (t > 3.2 && t < 4.6)) ? 0.85 : 0); pp.setAttribute('stroke-dashoffset', (-T * 40).toFixed(1));
        op(mw, t > 1.2 && t < 3.3 ? 0.85 : 0); mw.setAttribute('stroke-dashoffset', (-T * 40).toFixed(1));
        const load = t < 7.6 ? sm(clamp((t - 0.8) / 0.5, 0, 1)) : 1 - sm(clamp((t - 7.6) / 0.6, 0, 1));
        op(e1, load); op(e2, load); op(a1, load); op(a2, load);
        let th1 = 0, th2 = 0;
        th1 = Math.PI * sm(clamp((t - 2.0) / 0.8, 0, 1));
        th2 = Math.PI / 2 * sm(clamp((t - 2.3) / 0.8, 0, 1));
        const ex = sm(clamp((t - 3.9) / 0.7, 0, 1));
        th1 = lerp(th1, Math.PI * 0.7, ex); th2 = lerp(th2, Math.PI * 0.8, ex);
        if (t > 4.9) { th1 = Math.PI; th2 = Math.PI; }
        if (t > 5.5) th2 = 0;
        if (t > 7.6) { th1 = 0; th2 = 0; }
        spinArrow(a1, null, 493, 184, 18, th1); spinArrow(a2, null, 559, 184, 18, th2);
        op(bg, t > 3.9 && t < 4.7 ? 0.45 + 0.15 * Math.sin(T * 12) : 0);
        op(sf, (t > 4.9 && t < 5.25) || (t > 5.5 && t < 5.85) ? 0.95 : 0);
        ctl.classList.toggle('on', t > 5.9 && t < 6.5);
        if (t > 6.4 && t < 7.4) { op(ans, 1); pos(ans, 105, lerp(186, 318, (t - 6.4) / 1.0)); } else op(ans, 0);
        st.textContent = t < 1.4 ? 'Voltage pulses (purple) load one electron under each plunger gate.'
          : t < 3.3 ? 'Microwaves (orange) at each spin\'s own frequency turn the spins.'
          : t < 4.8 ? 'A pulse on the barrier between them lets the two electrons overlap, which links the qubits.'
          : t < 6.3 ? 'The sensor next to the dots reads each spin, and its signal travels back up.'
          : t < 7.5 ? 'The control electronics turn the readings into the answer.'
          : 'Then the dots are emptied and refilled for the next run.';
      }
    };
  }, 0.3);

  /* fig-1: what spin is */
  addAnim('fig-1', () => {
    const fg = $('q1-field'), a = $('q1-a'), tp = $('q1-t'), up = $('q1-up'), dn = $('q1-dn'), lu = $('q1-lu'), ld = $('q1-ld'), gap = $('q1-gap'), fz = $('q1-f');
    const r1 = $('q1-r1'), r2 = $('q1-r2'), r3 = $('q1-r3'), sl = $('q1-b'), out = $('q1-out');
    const lines = [70, 110, 190, 230].map(x => mk('line', { class: 's-ice', x1: x, y1: 248, x2: x, y2: 44, 'stroke-width': 1.5, 'marker-end': 'url(#q1-ar)' }, fg));
    lines.push(mk('line', { class: 's-ice', x1: 150, y1: 248, x2: 150, y2: 202, 'stroke-width': 1.5 }, fg));
    let T = 0, phi = 0.8;
    return {
      step(dt) { T += dt; const B = Number(sl.value); phi += dt * 2 * Math.PI * (B > 0 ? 0.2 + 0.7 * B : 0); },
      draw() {
        const B = Number(sl.value), f = 28.0 * B;
        lines.forEach(l => op(l, 0.12 + 0.6 * B / 1.5));
        const L = 50, th = 25 * Math.PI / 180;
        const x = 150 + L * Math.sin(th) * Math.cos(phi), y = 145 - L * Math.cos(th) + L * Math.sin(th) * Math.sin(phi) * 0.33;
        line(a, 150, 145, x, y); pos(tp, x, y);
        const g = 120 * B / 1.5, yu = 150 - g / 2, yd = 150 + g / 2;
        line(up, 340, yu, 470, yu); line(dn, 340, yd, 470, yd);
        lu.setAttribute('y', Math.min(yu, 141).toFixed(1)); ld.setAttribute('y', Math.max(yd, 159).toFixed(1));
        if (g > 14) { line(gap, 405, yu + 3, 405, yd - 3); op(gap, 1); fz.setAttribute('y', '150'); fz.textContent = f.toFixed(1) + ' GHz'; op(fz, 1); }
        else { op(gap, 0); op(fz, 0); }
        out.textContent = B.toFixed(2) + ' T';
        if (B === 0) {
          r1.textContent = 'With no field, both spin directions have the same energy.';
          r2.textContent = 'No gap means no way to tell 0 from 1, and nothing for microwaves to match.';
          r3.textContent = '';
        } else {
          r1.textContent = 'At ' + B.toFixed(2) + ' T, the spin wobbles ' + f.toFixed(1) + ' billion times a second.';
          r2.textContent = f < 2.45 ? 'That\'s a radio frequency, below a microwave oven\'s 2.45 GHz.' : 'That\'s a microwave frequency, ' + (f / 2.45).toFixed(1) + ' times a microwave oven\'s 2.45 GHz.';
          r3.textContent = 'A hydrogen nucleus in the same field would wobble only ' + fmt(42.58 * B) + ' million times a second.';
        }
      }
    };
  });

  /* fig-2: natural versus purified silicon */
  addAnim('fig-2', () => {
    const lat = $('q2-lat'), arrG = $('q2-arr'), cN = $('q2-cN'), cP = $('q2-cP'), mkr = $('q2-mk'), ax = $('q2-ax'), c1 = $('q2-c1'), c2 = $('q2-c2');
    const bN = $('q2-nat'), bP = $('q2-pur');
    const COLS = 18, ROWS = 11, R = mul(29);
    const atoms = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const x = 44 + c * 16.3, y = 52 + r * 17.5;
      atoms.push({ x, y, el: mk('circle', { class: 'f-dot', cx: x.toFixed(1), cy: y.toFixed(1), r: 3.6 }, lat), si29: R() < 0.047 });
    }
    const special = atoms.filter(a => a.si29).map(a => {
      const g = mk('circle', { class: 'f-gold', cx: a.x.toFixed(1), cy: a.y.toFixed(1), r: 5.2 }, lat);
      const l = mk('line', { class: 's-ink2', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, lat);
      return { ...a, g, l, up: R() < 0.5, next: R() * 2 };
    });
    const TQ = [-1.6, -1.0, -0.65, -0.35, -0.1, 0.1, 0.35, 0.65, 1.0, 1.6];
    const arrs = TQ.map(() => mk('line', { class: 's-violet', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.8 }, arrG));
    const XL = lt => 492 + (lt + 7) / 4 * 160, YS = s => 190 - 120 * s;
    const curve = T2 => { let d = ''; for (let i = 0; i <= 160; i++) { const lt = -7 + 4 * i / 160, t = Math.pow(10, lt); d += (i ? 'L' : 'M') + XL(lt).toFixed(1) + ' ' + YS(Math.exp(-Math.pow(t / T2, 2))).toFixed(1); } return d; };
    cN.setAttribute('d', curve(1e-6)); cP.setAttribute('d', curve(1e-4));
    [[-7, '0.1 µs', 'start'], [-5, '10 µs', 'middle'], [-3, '1 ms', 'end']].forEach(([lt, s, an]) => {
      mk('line', { class: 's-ink3', x1: XL(lt), x2: XL(lt), y1: 190, y2: 195, 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: XL(lt), y: 206, 'text-anchor': an, 'dominant-baseline': 'central' }, ax).textContent = s;
    });
    [-6, -4].forEach(lt => mk('line', { class: 's-ink3', x1: XL(lt), x2: XL(lt), y1: 190, y2: 194, 'stroke-width': 1 }, ax));
    let nat = true, T = 0;
    const setMode = v => { nat = v; pressed([bN, bP], v ? 0 : 1); T = 0; };
    bN.addEventListener('click', () => setMode(true)); bP.addEventListener('click', () => setMode(false));
    const SWEEP = 8, HOLD = 1.6;
    return {
      step(dt) {
        T += dt;
        special.forEach(s => { s.next -= dt; if (s.next <= 0) { s.up = !s.up; s.next = 0.6 + Drawings.random() * 2.2; } });
      },
      draw() {
        const u = clamp((T % (SWEEP + HOLD)) / SWEEP, 0, 1), lt = -7 + 4 * u, t = Math.pow(10, lt);
        const T2 = nat ? 1e-6 : 1e-4, sig = Math.SQRT2 / T2;
        arrs.forEach((l, i) => { const ph = TQ[i] * sig * t; const a = -Math.PI / 2 + ph; line(l, 412, 132, 412 + 52 * Math.cos(a), 132 + 52 * Math.sin(a)); });
        mkr.setAttribute('x1', XL(lt).toFixed(1)); mkr.setAttribute('x2', XL(lt).toFixed(1));
        cN.setAttribute('opacity', nat ? 1 : 0.45); cP.setAttribute('opacity', nat ? 0.45 : 1);
        special.forEach(s => {
          op(s.g, nat ? 1 : 0); op(s.l, nat ? 1 : 0); op(s.el, nat ? 0 : 1);
          const d = s.up ? -1 : 1; line(s.l, s.x, s.y - 5 * d, s.x, s.y + 5 * d);
        });
        c1.textContent = nat ? 'About 47,000 silicon-29 atoms sit under one electron.' : 'About 800 silicon-29 atoms sit under one electron.';
        c2.textContent = nat ? 'Natural silicon is 4.7% silicon-29, and the arrows fan out within about a microsecond.' : 'This purified layer has 0.08% silicon-29, and the arrows stay together about 100 times longer.';
      }
    };
  });

  /* fig-3: a pocket for one electron */
  addAnim('fig-3', () => {
    const res = $('q3-res'), pot = $('q3-pot'), lev = $('q3-lev'), mv = $('q3-mv'), stp = $('q3-st'), mkk = $('q3-mk'), ax = $('q3-ax'), r1 = $('q3-r1'), sl = $('q3-v'), out = $('q3-out'), pgl = $('q3-pgl');
    const E0 = 1.2, AL = 4.2, EC = 0.9, Y = E => 150 - 30 * E;
    const En = (n, V) => E0 - AL * V + EC * (n - 1);
    const count = V => { let n = 0; for (let k = 1; k <= 4; k++) if (En(k, V) < 0) n = k; return n; };
    const rr = mul(5);
    for (let i = 0; i < 46; i++) mk('circle', { class: 'f-ice', cx: (46 + rr() * 70).toFixed(1), cy: (156 + rr() * 36).toFixed(1), r: 2.4, opacity: 0.8 }, res);
    const levels = [1, 2, 3, 4].map(() => ({ ln: mk('line', { 'stroke-width': 2 }, lev), e: mk('circle', { class: 'f-ice', r: 6 }, lev) }));
    const XV = V => 400 + V * 240, YN = n => 232 - 40 * n;
    let d = 'M' + XV(0) + ' ' + YN(0), prev = 0;
    for (let k = 1; k <= 4; k++) { const vk = (E0 + EC * (k - 1)) / AL; d += ' H' + XV(vk).toFixed(1) + ' V' + YN(k); prev = k; }
    stp.setAttribute('d', d + ' H' + XV(1));
    for (let n = 0; n <= 4; n++) mk('text', { class: 'lb-m', x: 392, y: YN(n), 'text-anchor': 'end', 'dominant-baseline': 'central' }, ax).textContent = n;
    let demo = !reduceMotion, T = 0, shown = count(Number(sl.value)), anim = null;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        T += dt;
        if (demo) sl.value = (0.5 - 0.5 * Math.cos(2 * Math.PI * T / 14)).toFixed(3);
        const n = count(Number(sl.value));
        if (anim) { anim.f += dt / 0.55; if (anim.f >= 1) { shown = anim.to; anim = null; } }
        if (!anim && n !== shown) anim = { from: shown, to: shown + (n > shown ? 1 : -1), f: 0 };
      },
      draw() {
        const V = Number(sl.value), n = count(V);
        const fl = Y(En(1, V) - 0.6), top = Y(2.2);
        pot.setAttribute('d', 'M40 ' + Y(-1.6) + ' H118 C132 ' + Y(-1.6) + ' 138 ' + top + ' 150 ' + top + ' C162 ' + top + ' 168 ' + fl.toFixed(1) + ' 192 ' + fl.toFixed(1) + ' H256 C280 ' + fl.toFixed(1) + ' 286 ' + top + ' 298 ' + top + ' C310 ' + top + ' 316 ' + Y(-1.0) + ' 330 ' + Y(-1.0));
        const filled = anim ? Math.min(anim.from, anim.to) : shown;
        levels.forEach((L, i) => {
          const k = i + 1, E = En(k, V), y = Y(E);
          if (E > 2.0) { op(L.ln, 0); op(L.e, 0); return; }
          line(L.ln, 200, y, 248, y); op(L.ln, 1);
          const full = k <= filled;
          L.ln.setAttribute('class', full ? 's-violet' : 's-ink3'); L.ln.setAttribute('stroke-dasharray', full ? 'none' : '3 3');
          pos(L.e, 224, y - 7); op(L.e, full ? 1 : 0);
        });
        if (anim) {
          const k = Math.max(anim.from, anim.to), yL = Y(En(k, V)) - 7, f = sm(anim.f);
          const inward = anim.to > anim.from, g = inward ? f : 1 - f;
          const x = lerp(96, 224, g), y = lerp(150, yL, g) - 34 * Math.sin(Math.PI * g);
          pos(mv, x, y); op(mv, 1);
        } else op(mv, 0);
        pos(mkk, XV(V), YN(n));
        op(pgl, 0.08 + 0.4 * V);
        out.textContent = V.toFixed(2);
        r1.textContent = n === 0 ? 'With the plunger at ' + V.toFixed(2) + ', the dot is empty.' : 'With the plunger at ' + V.toFixed(2) + ', the dot holds ' + n + (n === 1 ? ' electron.' : ' electrons.');
      }
    };
  });

  /* fig-4: heat versus the spin's gap */
  addAnim('fig-4', () => {
    const g = $('q4-sp'), cnt = $('q4-c'), band = $('q4-band'), r1 = $('q4-r1'), r2 = $('q4-r2'), sl = $('q4-t'), out = $('q4-out');
    const GAP = 14, kT = T => 20.837 * T, P1 = T => 1 / (1 + Math.exp(GAP / kT(T)));
    const S = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const x = 70 + 46 * c, y = 74 + 44 * r;
      mk('circle', { class: 'f-ice', cx: x, cy: y, r: 6, opacity: 0.9 }, g);
      S.push({ x, y, up: false, ln: mk('line', { 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g), tp: mk('circle', { r: 3 }, g) });
    }
    let acc = 0;
    const resample = () => { const p = P1(Math.pow(10, Number(sl.value))); S.forEach(s => { s.up = Drawings.random() < p; }); };
    resample();
    return {
      step(dt) { acc += dt; if (acc > 0.3) { acc = 0; resample(); } },
      draw() {
        const T = Math.pow(10, Number(sl.value)), p = P1(T), k = kT(T);
        let n1 = 0;
        S.forEach(s => {
          const d = s.up ? -1 : 1; if (s.up) n1++;
          line(s.ln, s.x, s.y, s.x, s.y + 17 * d); pos(s.tp, s.x, s.y + 17 * d);
          s.ln.setAttribute('class', s.up ? 's-heat' : 's-violet'); s.tp.setAttribute('class', s.up ? 'f-heat' : 'f-violet');
        });
        cnt.textContent = (24 - n1) + ' spins in 0 and ' + n1 + ' in 1 right now';
        const h = 110 * Math.min(1.4, k / GAP);
        band.setAttribute('y', (206 - h).toFixed(1)); band.setAttribute('height', Math.max(2, h).toFixed(1));
        out.textContent = fmtK(T);
        const p0 = 1 - p;
        r1.textContent = 'At ' + fmtK(T) + ', a resting spin is in 0 ' + (p < 1e-4 ? 'essentially all of the time.' : 'about ' + pct(p0, p0 > 0.99 ? 1 : 0) + ' of the time.');
        r2.textContent = 'Heat\'s typical energy here is ' + Number(k.toPrecision(2)) + ' GHz, against the spin\'s 14 GHz gap.';
      }
    };
  });

  /* fig-5: addressing by frequency */
  addAnim('fig-5', () => {
    const pk = $('q5-pk'), ax = $('q5-ax'), l1 = $('q5-l1'), l2 = $('q5-l2'), mwl = $('q5-mw'), mwt = $('q5-mwl');
    const a1 = $('q5-a1'), t1 = $('q5-t1'), a2 = $('q5-a2'), t2 = $('q5-t2'), p1 = $('q5-p1'), p2 = $('q5-p2'), rd = $('q5-r'), sl = $('q5-f'), out = $('q5-out');
    const F1 = 14.0, F2 = 14.03, OM = 2;
    const X = f => 60 + (f - 13.95) / 0.13 * 580;
    let d = '';
    for (let i = 0; i <= 520; i++) { const f = 13.95 + 0.13 * i / 520, h = 50 / (1 + Math.pow((f - F1) / 0.003, 2)) + 50 / (1 + Math.pow((f - F2) / 0.003, 2)); d += (i ? 'L' : 'M') + X(f).toFixed(1) + ' ' + (96 - h).toFixed(1); }
    pk.setAttribute('d', d);
    l1.setAttribute('x', X(F1)); l2.setAttribute('x', X(F2));
    [[13.95, '13.95', 'start'], [14.0, '14.00', 'middle'], [14.05, '14.05 GHz', 'middle']].forEach(([f, s, an]) => {
      mk('line', { class: 's-ink3', x1: X(f), x2: X(f), y1: 96, y2: 101, 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: X(f), y: 112, 'text-anchor': an, 'dominant-baseline': 'central' }, ax).textContent = s;
    });
    let tau = 0;
    sl.addEventListener('input', () => { tau = 0; });
    const pp = x => x < 0.01 ? pct(x, 1) : pct(x);
    return {
      step(dt) { tau += dt * 0.16; },
      draw() {
        const f = Number(sl.value), xm = X(f);
        mwl.setAttribute('x1', xm.toFixed(1)); mwl.setAttribute('x2', xm.toFixed(1)); mwt.setAttribute('x', clamp(xm, 90, 610).toFixed(1));
        const one = (F, ln, tp, cx, txt) => {
          const D = (f - F) * 1000, W = Math.sqrt(OM * OM + D * D), A = OM * OM / (W * W), P = A * Math.pow(Math.sin(Math.PI * W * tau), 2);
          spinArrow(ln, tp, cx, 208, 36, 2 * Math.asin(Math.sqrt(clamp(P, 0, 1))));
          txt.textContent = pp(A);
          return A;
        };
        const A1 = one(F1, a1, t1, 200, p1), A2 = one(F2, a2, t2, 480, p2);
        out.textContent = f.toFixed(3) + ' GHz';
        rd.textContent = 'At ' + f.toFixed(3) + ' GHz, qubit 1 can flip with up to ' + pp(A1) + ' chance and qubit 2 with up to ' + pp(A2) + '.';
      }
    };
  });

  /* fig-6: reading a spin through charge */
  addAnim('fig-6', () => {
    const sea = $('q6-sea'), e = $('q6-e'), a = $('q6-a'), e2 = $('q6-e2'), a2 = $('q6-a2'), tr = $('q6-tr'), r1 = $('q6-r1'), r2 = $('q6-r2'), st = $('q6-status');
    const rr = mul(11);
    for (let i = 0; i < 48; i++) mk('circle', { class: 'f-ice', cx: (46 + rr() * 84).toFixed(1), cy: (156 + rr() * 78).toFixed(1), r: 2.4, opacity: 0.8 }, sea);
    const CY = 3.8, W0 = 0.3, W1 = 2.7, XT = t => 380 + t / CY * 260, YUP = 112, YDN = 190;
    let T = 0, cyc = -1, run = null, n0 = 0, n1 = 0, nErr = 0, nRun = 0, trace = [];
    const newRun = () => {
      const up = Drawings.random() < 0.5;
      const r = { up, out: null, inn: null, kind: 'ok', done: false };
      if (up) { if (Drawings.random() < 0.04) r.kind = 'miss'; else { r.out = 0.45 + Drawings.random() * 0.9; r.inn = r.out + 0.35 + Drawings.random() * 0.45; } }
      else if (Drawings.random() < 0.03) { r.kind = 'heat'; r.out = 0.6 + Drawings.random() * 1.2; r.inn = r.out + 0.3 + Drawings.random() * 0.3; }
      return r;
    };
    const empty = (r, t) => r.out !== null && t > r.out + 0.12 && t < r.inn + 0.12;
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) { cyc = k; run = newRun(); trace = []; nRun++; }
        const t = T - k * CY;
        trace.push([t, (empty(run, t) ? 92 : 170) + (Drawings.random() - 0.5) * 6]);
        if (!run.done && t > W1) {
          run.done = true;
          const blip = run.out !== null && run.out < W1;
          const read = blip ? 1 : 0, truth = run.up ? 1 : 0;
          if (read) n1++; else n0++;
          if (read !== truth) nErr++;
          run.read = read;
        }
      },
      draw() {
        const t = T - Math.max(cyc, 0) * CY, r = run;
        if (!r) return;
        const yS = r.up ? YUP : YDN;
        let x = 230, y = yS - 8, vis = 1;
        if (r.out !== null && t > r.out) { const f = clamp((t - r.out) / 0.28, 0, 1); x = lerp(230, 96, f); y = lerp(yS - 8, 150 - 6, f) - 26 * Math.sin(Math.PI * f); vis = 1 - clamp((t - r.out - 0.22) / 0.15, 0, 1); }
        pos(e, x, y); op(e, vis);
        line(a, x, y, x, y + (r.up ? -15 : 15)); op(a, vis);
        if (r.inn !== null && t > r.inn) { const f = clamp((t - r.inn) / 0.28, 0, 1); const xx = lerp(96, 230, f), yy = lerp(158, YDN - 8, f) - 26 * Math.sin(Math.PI * f); pos(e2, xx, yy); op(e2, 1); line(a2, xx, yy, xx, yy + 15); op(a2, 1); }
        else { op(e2, 0); op(a2, 0); }
        let d = '';
        for (const [tt, yy] of trace) d += (d ? 'L' : 'M') + XT(tt).toFixed(1) + ' ' + yy.toFixed(1);
        tr.setAttribute('d', d);
        if (t < W1) { r1.textContent = 'Run ' + fmt(nRun) + '. Watching for a blip.'; r1.setAttribute('class', 'lb-s'); }
        else {
          const wrong = r.read !== (r.up ? 1 : 0);
          r1.textContent = 'Run ' + fmt(nRun) + '. ' + (r.read ? 'Blip seen, so it reads 1.' : 'No blip, so it reads 0.') + (wrong ? ' Misread.' : '');
          r1.setAttribute('class', 'lb-s' + (wrong ? ' tc-heat' : ''));
        }
        r2.textContent = 'So far ' + fmt(n0) + (n0 === 1 ? ' zero' : ' zeros') + ' and ' + fmt(n1) + (n1 === 1 ? ' one' : ' ones') + ', with ' + fmt(nErr) + ' misread.';
        st.textContent = t < W0 ? 'The spin was left in a 50/50 superposition, so it comes out up or down at random.'
          : t < W1 ? (r.out !== null && t > r.out ? (r.kind === 'heat' ? 'Heat kicked a spin-down electron out by accident, which will read as a wrong 1.' : 'A spin-up electron hopped out. The sensor\'s current jumps until a spin-down electron refills the dot.') : 'The reading window is open. Only a spin-up electron can hop out.')
          : r.kind === 'miss' ? 'This spin was up, but the electron didn\'t hop out in time, so it was misread as 0.'
          : r.read ? 'The blip crossed the threshold during the window, so the machine records 1.' : 'Nothing crossed the threshold, so the machine records 0.';
      }
    };
  }, 0.4);

  /* fig-7: dephasing and echo */
  addAnim('fig-7', () => {
    const g = $('q7-arr'), fl = $('q7-fl'), c0 = $('q7-c0'), c1 = $('q7-c1'), mkk = $('q7-mk'), fm = $('q7-fm'), fml = $('q7-fml'), st = $('q7-status');
    const bN = $('q7-no'), bE = $('q7-ec');
    const TQ = [-1.6, -1.0, -0.65, -0.35, -0.1, 0.1, 0.35, 0.65, 1.0, 1.6], SIG = 3.2, TAU = 1, T2 = 8;
    const arrs = TQ.map(() => mk('line', { class: 's-violet', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0.85 }, g));
    const XT = t => 330 + t / 2 * 310, YS = s => 222 - 160 * s;
    const s0 = t => Math.exp(-SIG * SIG * t * t / 2 * 0.35) * Math.exp(-t / T2);
    const s1 = t => (t < TAU ? s0(t) : Math.exp(-SIG * SIG * (t - 2 * TAU) * (t - 2 * TAU) / 2 * 0.35) * Math.exp(-t / T2));
    let d0 = '', d1 = '';
    for (let i = 0; i <= 200; i++) { const t = 2 * i / 200; d0 += (i ? 'L' : 'M') + XT(t).toFixed(1) + ' ' + YS(s0(t)).toFixed(1); d1 += (i ? 'L' : 'M') + XT(t).toFixed(1) + ' ' + YS(s1(t)).toFixed(1); }
    c0.setAttribute('d', d0); c1.setAttribute('d', d1);
    fm.setAttribute('x1', XT(TAU)); fm.setAttribute('x2', XT(TAU)); fml.setAttribute('x', XT(TAU));
    let echo = false, T = 0, noise = TQ.map(() => 0), lastT = 0;
    const setMode = v => { echo = v; pressed([bN, bE], v ? 1 : 0); T = 0; noise = noise.map(() => 0); };
    bN.addEventListener('click', () => setMode(false)); bE.addEventListener('click', () => setMode(true));
    const RUN = 6, HOLD = 1.4;
    return {
      step(dt) {
        const prev = (T % (RUN + HOLD)) / RUN;
        T += dt;
        const u = (T % (RUN + HOLD)) / RUN;
        if (u < prev) noise = noise.map(() => 0);
        if (u <= 1) noise = noise.map(n => n + (Drawings.random() - 0.5) * 0.09);
      },
      draw() {
        const u = clamp((T % (RUN + HOLD)) / RUN, 0, 1), t = 2 * u;
        arrs.forEach((l, i) => {
          const dl = TQ[i] * SIG * 0.6;
          const ph = (echo && t >= TAU) ? dl * (t - 2 * TAU) : dl * t;
          const a = -Math.PI / 2 + ph + noise[i];
          line(l, 170, 140, 170 + 86 * Math.cos(a), 140 + 86 * Math.sin(a));
        });
        mkk.setAttribute('x1', XT(t).toFixed(1)); mkk.setAttribute('x2', XT(t).toFixed(1));
        c0.setAttribute('opacity', echo ? 0.4 : 1); c1.setAttribute('opacity', echo ? 1 : 0.4);
        op(fm, echo ? 0.8 : 0); op(fml, echo ? 1 : 0);
        op(fl, echo ? Math.max(0, 1 - Math.abs(t - TAU) / 0.12) : 0);
        st.textContent = !echo ? (u < 1 ? 'Without an echo, the arrows keep fanning out and the signal fades.' : 'The timing is lost. Measuring now would give a coin flip.')
          : t < TAU - 0.05 ? 'Each repeat wobbles at a slightly different speed, so the arrows fan out.'
          : t < TAU + 0.15 ? 'The flip turns every arrow over, so the fast ones now trail behind.'
          : u < 1 ? 'The fast ones catch up, and the arrows realign.' : 'Most of the signal is back. Slow random noise took the rest.';
      }
    };
  });

  /* fig-8: exchange between two dots */
  addAnim('fig-8', () => {
    const pot = $('q8-pot'), cA = $('q8-cA'), cB = $('q8-cB'), ov = $('q8-ov'), aA = $('q8-aA'), tA = $('q8-tA'), aB = $('q8-aB'), tB = $('q8-tB');
    const bA = $('q8-bA'), bB = $('q8-bB'), bgl = $('q8-bgl'), ax = $('q8-ax'), cv = $('q8-cv'), mkk = $('q8-mk'), r1 = $('q8-r1'), r2 = $('q8-r2'), sl = $('q8-v'), out = $('q8-out');
    const XV = V => 380 + V * 260, YJ = lj => 200 - (lj - 3) / 5 * 160;
    cv.setAttribute('d', 'M' + XV(0) + ' ' + YJ(3) + ' L' + XV(1) + ' ' + YJ(8));
    [[3, '1 kHz'], [6, '1 MHz'], [8, '100 MHz']].forEach(([lj, s]) => {
      mk('line', { class: 's-ink3', x1: 375, x2: 380, y1: YJ(lj), y2: YJ(lj), 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: 372, y: YJ(lj), 'text-anchor': 'end', 'dominant-baseline': 'central' }, ax).textContent = s;
    });
    [4, 5, 7].forEach(lj => mk('line', { class: 's-ink3', x1: 376, x2: 380, y1: YJ(lj), y2: YJ(lj), 'stroke-width': 1 }, ax));
    let psi = 0;
    sl.addEventListener('input', () => { psi = 0; });
    const fHz = j => j >= 1e6 ? Number((j / 1e6).toPrecision(2)) + ' MHz' : j >= 1e3 ? Number((j / 1e3).toPrecision(2)) + ' kHz' : Math.round(j) + ' Hz';
    const fT = s => s >= 1e-3 ? Number((s * 1e3).toPrecision(2)) + ' ms' : s >= 1e-6 ? Number((s * 1e6).toPrecision(2)) + ' µs' : Number((s * 1e9).toPrecision(2)) + ' ns';
    return {
      step(dt) { const V = Number(sl.value); psi += dt * 2 * Math.PI * 0.55 * V * V; },
      draw() {
        const V = Number(sl.value), J = Math.pow(10, 3 + 5 * V), yb = lerp(64, 158, V);
        pot.setAttribute('d', 'M60 58 C70 58 72 172 90 172 H130 C150 172 160 ' + yb.toFixed(1) + ' 180 ' + yb.toFixed(1) + ' C200 ' + yb.toFixed(1) + ' 210 172 230 172 H270 C288 172 290 58 300 58');
        const rx = 30 + 16 * V;
        cA.setAttribute('rx', rx.toFixed(1)); cB.setAttribute('rx', rx.toFixed(1));
        cA.setAttribute('cx', (110 + 8 * V).toFixed(1)); cB.setAttribute('cx', (250 - 8 * V).toFixed(1));
        cA.setAttribute('cy', 152); cB.setAttribute('cy', 152); ov.setAttribute('cy', 152);
        op(ov, 0.55 * sm(clamp((V - 0.3) / 0.55, 0, 1)));
        op(bgl, 0.1 + 0.45 * V);
        const PA = Math.pow(Math.cos(psi / 2), 2), PB = 1 - PA;
        spinArrow(aA, tA, 110, 152, 22, 2 * Math.asin(Math.sqrt(PA)));
        spinArrow(aB, tB, 250, 152, 22, 2 * Math.asin(Math.sqrt(PB)));
        bA.setAttribute('width', (100 * PA).toFixed(1)); bB.setAttribute('width', (100 * PB).toFixed(1));
        pos(mkk, XV(V), YJ(3 + 5 * V));
        out.textContent = V.toFixed(2);
        r1.textContent = 'Exchange is ' + fHz(J) + ', so one full swap takes ' + fT(1 / (2 * J)) + '.';
        r2.textContent = V < 0.3 ? 'The wall is high, so the spins all but ignore each other.' : V < 0.7 ? 'The wall is lower, and the spins trade places slowly.' : 'The wall is low, and the spins swap fast enough for a gate.';
      }
    };
  });

  /* fig-9: temperatures */
  addAnim('fig-9', () => {
    const mks = $('q9-mks'), ax = $('q9-ax'), mkl = $('q9-mk'), md = $('q9-md'), r1 = $('q9-r1'), r2 = $('q9-r2'), r3 = $('q9-r3'), sl = $('q9-t'), out = $('q9-out');
    const LT0 = Math.log10(0.005), SPAN = 1 - LT0;
    const X = lt => 40 + (lt - LT0) / SPAN * 600;
    [[0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10']].forEach(([T, s]) => {
      const x = X(Math.log10(T));
      mk('line', { class: 's-ink3', x1: x, x2: x, y1: 172, y2: 179, 'stroke-width': 1.2 }, ax);
      mk('text', { class: 'lb-m', x, y: 190, 'text-anchor': T === 10 ? 'end' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = s;
    });
    const M = [
      { T: 0.012, label: 'superconducting chips', y: 62 },
      { band: [0.02, 0.1], label: 'most silicon spin chips', y: 98 },
      { T: 0.3, label: 'Equal1 Bell-1', y: 134 },
      { T: 1.1, label: 'hot silicon qubits', y: 62 },
      { band: [2, 4], label: 'photonic detectors', y: 98 }
    ];
    M.forEach(m => {
      let xc;
      if (m.band) {
        const xa = X(Math.log10(m.band[0])), xb = X(Math.log10(m.band[1]));
        mk('rect', { class: 'f-violet-soft s-violet', x: xa, y: 163, width: xb - xa, height: 9, rx: 3, 'stroke-width': 1 }, mks);
        xc = (xa + xb) / 2;
      } else { xc = X(Math.log10(m.T)); mk('circle', { class: 'f-violet', cx: xc, cy: 167, r: 4.5 }, mks); }
      mk('line', { class: 's-line', x1: xc, x2: xc, y1: m.y + 9, y2: 160, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, mks);
      mk('text', { class: 'lb-xs', x: xc, y: m.y, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, mks).textContent = m.label;
    });
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    const P1 = Tk => 1 / (1 + Math.exp(14 / (20.837 * Tk)));
    const fW = w => w >= 1 ? Number(w.toPrecision(2)) + ' watts' : w >= 1e-3 ? Number((w * 1e3).toPrecision(2)) + ' milliwatts' : Number((w * 1e6).toPrecision(2)) + ' microwatts';
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = (-0.65 + 1.6 * Math.sin(2 * Math.PI * T / 22 - 0.35)).toFixed(2); },
      draw() {
        const lt = Number(sl.value), Tk = Math.pow(10, lt), x = X(lt);
        mkl.setAttribute('x1', x.toFixed(1)); mkl.setAttribute('x2', x.toFixed(1)); pos(md, x, 172);
        out.textContent = fmtK(Tk);
        const p = P1(Tk);
        r1.textContent = 'At ' + fmtK(Tk) + ', heat flips a resting spin ' + (p < 1e-4 ? 'almost never.' : 'about ' + pct(p, p < 0.01 ? 2 : 0) + ' of the time.');
        r2.textContent = 'A typical fridge stage here can remove roughly ' + fW(0.1 * Tk * Tk) + '.';
        r3.textContent = Tk < 0.016 ? 'Superconducting chips run down here.'
          : Tk < 0.12 ? 'Most silicon spin chips run in this range.'
          : Tk < 0.6 ? 'Equal1\'s Bell-1 runs its silicon qubits near 0.3 K.'
          : Tk < 1.8 ? 'Hot silicon qubits have run two-qubit gates at about 99% here.'
          : Tk < 4.5 ? 'Photonic detectors run here, and liquid helium boils at 4.2 K.'
          : 'This is warmer than any machine on this scale runs today.';
      }
    };
  });

  /* fig-10: valley splitting across dots */
  addAnim('fig-10', () => {
    const bars = $('q10-bars'), ax = $('q10-ax'), z = $('q10-z'), zl = $('q10-zl'), bad = $('q10-bad'), r1 = $('q10-r1'), r2 = $('q10-r2'), sl = $('q10-b'), out = $('q10-out');
    const X = E => 60 + (Math.log10(E) - 1) / 2 * 580;
    const R = mul(101), vals = [];
    for (let i = 0; i < 300; i++) vals.push(clamp(Math.exp(Math.log(160) + 0.75 * gaussR(R)), 10.5, 990));
    const NB = 40, cnt = new Array(NB).fill(0);
    vals.forEach(v => { cnt[clamp(Math.floor((Math.log10(v) - 1) / 2 * NB), 0, NB - 1)]++; });
    const mx = Math.max(...cnt), BW = 580 / NB;
    const rects = cnt.map((c, i) => mk('rect', { x: (60 + i * BW + 1).toFixed(1), y: (220 - 170 * c / mx).toFixed(1), width: (BW - 2).toFixed(1), height: (170 * c / mx).toFixed(1), rx: 1.5 }, bars));
    [[10, '10'], [30, '30'], [100, '100'], [300, '300'], [1000, '1,000']].forEach(([E, s]) => {
      mk('line', { class: 's-ink3', x1: X(E), x2: X(E), y1: 220, y2: 226, 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: X(E), y: 236, 'text-anchor': E === 10 ? 'start' : E === 1000 ? 'end' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = s;
    });
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = (0.8 - 0.7 * Math.cos(2 * Math.PI * T / 18)).toFixed(2); },
      draw() {
        const B = Number(sl.value), EZ = 115.8 * B, lim = 2 * EZ, xz = X(EZ);
        z.setAttribute('x1', xz.toFixed(1)); z.setAttribute('x2', xz.toFixed(1)); zl.setAttribute('x', clamp(xz, 100, 600).toFixed(1));
        bad.setAttribute('width', Math.max(0, X(Math.min(990, lim)) - 60).toFixed(1));
        rects.forEach((r, i) => { const c = Math.pow(10, 1 + (i + 0.5) / NB * 2); r.setAttribute('class', c < lim ? 'f-heat' : 'f-ice'); });
        const nb = vals.filter(v => v < lim).length;
        out.textContent = B.toFixed(2) + ' T';
        r1.textContent = 'At ' + B.toFixed(2) + ' T the spin\'s gap is ' + Math.round(EZ) + ' µeV, so ' + nb + ' of 300 dots (' + pct(nb / 300) + ') sit too close.';
        r2.textContent = 'A stronger field helps readout, but it puts more dots at risk.';
      }
    };
  });

  /* fig-11: one full run */
  addAnim('fig-11', () => {
    const lanes = $('q11-lanes'), ph = $('q11-ph'), aA = $('q11-aA'), tA = $('q11-tA'), aB = $('q11-aB'), tB = $('q11-tB'), ent = $('q11-ent'), entl = $('q11-entl'), logT = $('q11-log'), cnt = $('q11-cnt'), st = $('q11-status');
    const LN = [['plunger A', 60], ['plunger B', 100], ['barrier', 140], ['microwaves', 180], ['sensor', 220]];
    const X = u => 120 + 400 * u;
    LN.forEach(([l, y]) => {
      mk('text', { class: 'lb-xs', x: 40, y, 'dominant-baseline': 'central' }, lanes).textContent = l;
      mk('line', { class: 's-line', x1: 120, y1: y + 10, x2: 520, y2: y + 10, 'stroke-width': 1 }, lanes);
    });
    const step = (y, segs) => { let d = 'M' + X(0) + ' ' + (y + 10); segs.forEach(([a, b, h]) => { d += ' H' + X(a).toFixed(1) + ' V' + (y + 10 - h) + ' H' + X(b).toFixed(1) + ' V' + (y + 10); }); return d + ' H' + X(1); };
    const pl = [[0.02, 0.12, 14], [0.66, 0.96, 8]];
    mk('path', { class: 's-violet', d: step(60, pl), fill: 'none', 'stroke-width': 2 }, lanes);
    mk('path', { class: 's-violet', d: step(100, pl), fill: 'none', 'stroke-width': 2 }, lanes);
    mk('path', { class: 's-violet', d: step(140, [[0.33, 0.45, 14]]), fill: 'none', 'stroke-width': 2 }, lanes);
    let dm = 'M' + X(0) + ' 190';
    for (let i = 0; i <= 400; i++) {
      const u = i / 400, on = (u > 0.16 && u < 0.28) || (u > 0.5 && u < 0.6);
      dm += ' L' + X(u).toFixed(1) + ' ' + (190 + (on ? -7 * Math.sin(u * 900) : 0)).toFixed(1);
    }
    mk('path', { class: 's-heat', d: dm, fill: 'none', 'stroke-width': 1.6 }, lanes);
    const sens = mk('path', { class: 's-ink2', fill: 'none', 'stroke-width': 1.6 }, lanes);
    const RUN = 6, HOLD = 1.2;
    let T = 0, cyc = -1, res = [0, 0], log = [], nRun = 0, n00 = 0, n11 = 0, nE = 0, counted = false;
    const newRes = () => { const b = Drawings.random() < 0.5 ? 1 : 0; return Drawings.random() < 0.05 ? [b, 1 - b] : [b, b]; };
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / (RUN + HOLD));
        if (k !== cyc) { cyc = k; res = newRes(); counted = false; nRun++; }
        const u = (T - k * (RUN + HOLD)) / RUN;
        if (!counted && u >= 0.97) {
          counted = true; log.unshift(res.join('')); if (log.length > 10) log.pop();
          if (res[0] === res[1]) { if (res[0]) n11++; else n00++; } else nE++;
        }
      },
      draw() {
        const u = clamp((T - Math.max(cyc, 0) * (RUN + HOLD)) / RUN, 0, 1);
        ph.setAttribute('x1', X(u).toFixed(1)); ph.setAttribute('x2', X(u).toFixed(1));
        let d = 'M' + X(0) + ' 230';
        for (let i = 0; i <= 200; i++) {
          const v = i / 200; if (v > u) break;
          const blipA = res[0] && v > 0.7 && v < 0.75, blipB = res[1] && v > 0.82 && v < 0.87;
          d += ' L' + X(v).toFixed(1) + ' ' + (230 - (blipA || blipB ? 16 : 0)).toFixed(1);
        }
        sens.setAttribute('d', d);
        const sup = Math.PI / 2 * sm(clamp((u - 0.16) / 0.12, 0, 1));
        let thA = sup, thB = sup, L = 24;
        const e = u > 0.4 && u < 0.7;
        if (e) L = 14;
        if (u >= 0.72) thA = res[0] ? Math.PI : 0;
        if (u >= 0.84) thB = res[1] ? Math.PI : 0;
        if (u < 0.02) { thA = 0; thB = 0; }
        spinArrow(aA, tA, 600, 92, u >= 0.72 ? 24 : L, thA);
        spinArrow(aB, tB, 600, 202, u >= 0.84 ? 24 : L, thB);
        op(ent, e ? 1 : 0); op(entl, e ? 1 : 0);
        logT.textContent = log.length ? 'Recent results: ' + log.join('  ') : 'Results will appear here.';
        const tot = n00 + n11 + nE;
        cnt.textContent = tot ? 'Out of ' + tot + ' runs, ' + n00 + ' gave 00, ' + n11 + ' gave 11 and ' + nE + (nE === 1 ? ' was an error.' : ' were errors.') : '';
        st.textContent = u < 0.14 ? 'Plunger pulses pull one spin-down electron into each dot, so both qubits start at 0.'
          : u < 0.31 ? 'Microwave bursts at each spin\'s frequency tip both arrows into superpositions.'
          : u < 0.48 ? 'A barrier pulse turns exchange on, which entangles the two qubits.'
          : u < 0.64 ? 'One more microwave burst finishes the circuit.'
          : u < 0.97 ? 'The plungers move each dot to its reading position, and the sensor checks for blips.'
          : 'This run gave ' + res.join('') + (res[0] === res[1] ? '.' : ', an error.');
      }
    };
  });

  /* fig-12: a wafer of devices */
  addAnim('fig-12', () => {
    const dg = $('q12-dies'), scan = $('q12-scan'), band = $('q12-band'), hist = $('q12-hist'), r1 = $('q12-r1'), r2 = $('q12-r2'), sl = $('q12-u'), out = $('q12-out');
    const R = mul(7), dies = [];
    for (let j = 0; j < 17; j++) for (let i = 0; i < 17; i++) {
      const cx = 32 + 16 * i, cy = 32 + 16 * j, rr = Math.hypot(cx - 160, cy - 160);
      if (rr > 124) continue;
      dies.push({ cx, cy, rr, z: gaussR(R), el: mk('rect', { x: cx - 7, y: cy - 7, width: 14, height: 14, rx: 2 }, dg) });
    }
    const HX = v => 340 + (clamp(v, -100, 99.9) + 100) / 200 * 300;
    band.setAttribute('x', HX(-25)); band.setAttribute('width', HX(25) - HX(-25));
    const NB = 40, BW = 300 / NB;
    const hr = Array.from({ length: NB }, (_, i) => mk('rect', { x: (340 + i * BW + 0.6).toFixed(1), y: 220, width: (BW - 1.2).toFixed(1), height: 0, rx: 1 }, hist));
    let spread = -1, k = 0, acc = 0, hold = 0;
    const val = d => spread * d.z + 0.9 * spread * (Math.pow(d.rr / 124, 2) - 0.35);
    const ok = v => Math.abs(v) <= 25;
    sl.addEventListener('input', () => { k = 0; hold = 0; });
    return {
      step(dt) {
        if (k >= dies.length) { hold += dt; if (hold > 2) { k = 0; hold = 0; } return; }
        acc += dt;
        while (acc > 0.05 && k < dies.length) { acc -= 0.05; k++; }
      },
      draw() {
        const s = Number(sl.value);
        if (s !== spread) { spread = s; }
        out.textContent = s + ' mV';
        const cnt = new Array(NB).fill(0);
        let good = 0;
        dies.forEach((d, i) => {
          const v = val(d);
          if (i < k) {
            d.el.setAttribute('class', ok(v) ? 'f-green' : 'f-heat'); op(d.el, 0.85);
            cnt[clamp(Math.floor((clamp(v, -100, 99.9) + 100) / 200 * NB), 0, NB - 1)]++;
            if (ok(v)) good++;
          } else { d.el.setAttribute('class', 'f-dot'); op(d.el, 0.35); }
        });
        const mx = Math.max(10, ...cnt);
        hr.forEach((r, i) => { const h = 165 * cnt[i] / mx, c = -100 + (i + 0.5) * 5; r.setAttribute('y', (220 - h).toFixed(1)); r.setAttribute('height', h.toFixed(1)); r.setAttribute('class', Math.abs(c) <= 25 ? 'f-green' : 'f-heat'); });
        const cur = dies[Math.min(k, dies.length - 1)];
        scan.setAttribute('x', cur.cx - 8); scan.setAttribute('y', cur.cy - 8); op(scan, k < dies.length ? 1 : 0);
        const all = dies.filter(d => ok(val(d))).length / dies.length;
        r1.textContent = k ? fmt(good) + ' of ' + fmt(k) + ' devices tested so far are usable (' + pct(good / k) + ').' : 'The scan is starting.';
        r2.textContent = 'With a ' + s + ' mV spread, about ' + pct(all) + ' of this wafer would be usable.';
      }
    };
  });

  /* fig-13: placing single phosphorus atoms */
  addAnim('fig-13', () => {
    const surf = $('q13-surf'), gas = $('q13-gas'), cap = $('q13-cap'), pP = $('q13-pP'), tip = $('q13-tip'), m1 = $('q13-m1'), m2 = $('q13-m2'), zoom = $('q13-zoom'), nA = $('q13-nA'), eA = $('q13-eA'), st = $('q13-status');
    const site = (c, r) => [70 + 30 * c, 70 + 30 * r];
    const H = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) {
      const [x, y] = site(c, r);
      mk('circle', { class: 'f-dot', cx: x, cy: y, r: 9, opacity: 0.5 }, surf);
      H.push({ c, r, x, y, el: mk('circle', { class: 'f-surface s-ink3', cx: x - 3, cy: y - 3, r: 4.5, 'stroke-width': 1.2 }, surf) });
    }
    const TG = [[3, 2], [6, 3], [9, 2]].map(([c, r]) => H.find(h => h.c === c && h.r === r));
    const bare = TG.map(t => mk('circle', { class: 's-heat', cx: t.x, cy: t.y, r: 11, fill: 'none', 'stroke-width': 2, opacity: 0 }, surf));
    const Ps = TG.map(t => { const g = mk('g', { opacity: 0 }, pP); mk('circle', { class: 'f-violet-soft s-violet', cx: t.x, cy: t.y, r: 10, 'stroke-width': 1.4 }, g); mk('text', { class: 'lb-xs', x: t.x, y: t.y, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = 'P'; return g; });
    const R = mul(13);
    const mol = Array.from({ length: 9 }, (_, i) => ({ x0: 60 + R() * 340, tgt: i < 3 ? TG[i] : null, ex: 60 + R() * 340, el: mk('circle', { class: 'f-violet', r: 5, opacity: 0 }, gas) }));
    const CY = 13;
    let T = 0;
    const setTip = (x, y, o) => { tip.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); op(tip, o); };
    return {
      step(dt) { T += dt; },
      draw() {
        const t = T % CY;
        let tx = 230, ty = 30, to = 0;
        TG.forEach((g, i) => {
          const t0 = 1 + i * 1.4;
          const plucked = t > t0 + 0.9;
          op(g.el, plucked ? 0 : 1);
          if (t > t0 + 0.9 && t < t0 + 1.4) { g.el.setAttribute('cy', (g.y - 3 - 30 * (t - t0 - 0.9) / 0.5).toFixed(1)); op(g.el, 1 - (t - t0 - 0.9) / 0.5); }
          else g.el.setAttribute('cy', (g.y - 3).toFixed(1));
          op(bare[i], plucked && t < 7.6 ? 0.9 : 0);
          if (t >= t0 && t < t0 + 1.4) {
            const f = t - t0, from = i ? site(TG[i - 1].c, TG[i - 1].r) : [230, 40], to2 = [g.x, g.y];
            const m = sm(clamp(f / 0.6, 0, 1));
            tx = lerp(from[0], to2[0], m); ty = lerp((i ? from[1] - 14 : 30), to2[1] - 14, m) + (f > 0.6 && f < 1.0 ? 8 * Math.sin(Math.PI * (f - 0.6) / 0.4) : 0);
            to = 1;
          }
        });
        if (t >= 5.2 && t < 5.6) { const last = TG[2]; tx = last.x; ty = last.y - 14 - 60 * (t - 5.2) / 0.4; to = 1 - (t - 5.2) / 0.4; }
        setTip(tx, ty, to);
        mol.forEach(m => {
          if (t < 5.4 || t > 8.0) { op(m.el, 0); return; }
          const f = clamp((t - 5.4) / 1.8, 0, 1);
          if (m.tgt) { pos(m.el, lerp(m.x0, m.tgt.x, sm(f)), lerp(30, m.tgt.y, sm(f))); op(m.el, t > 7.6 ? 0 : 1); }
          else { const y = f < 0.55 ? lerp(30, 120, f / 0.55) : lerp(120, 30, (f - 0.55) / 0.45); pos(m.el, lerp(m.x0, m.ex, f), y); op(m.el, f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45); }
        });
        Ps.forEach(g => op(g, t > 7.6 && t < 12.4 ? sm(clamp((t - 7.6) / 0.6, 0, 1)) : 0));
        op(cap, t > 8.8 && t < 12.4 ? 0.62 * sm(clamp((t - 8.8) / 0.8, 0, 1)) : 0);
        const zo = t > 9.8 && t < 12.4 ? sm(clamp((t - 9.8) / 0.6, 0, 1)) : 0;
        op(zoom, zo);
        const wob = Math.sin(T * 1.3) * 0.5, we = Math.sin(T * 3.1) * 0.9;
        line(nA, 551, 146, 551 + 26 * Math.sin(wob), 146 - 26 * Math.cos(wob));
        line(eA, 606, 104, 606 + 24 * Math.sin(we), 104 - 24 * Math.cos(we));
        if (t > 12.4) { H.forEach(h => op(h.el, 1)); }
        const ph = t < 1 ? 0 : t < 5.4 ? 1 : t < 7.6 ? 2 : t < 9.8 ? 3 : 4;
        m1.textContent = ['The surface starts fully covered in hydrogen atoms.', 'The microscope tip plucks hydrogen off three chosen spots.', 'Phosphine molecules stick only where the hydrogen is gone.', 'The phosphorus settles into the crystal, and fresh silicon covers it.', 'Each phosphorus atom now holds two qubits.'][ph];
        m2.textContent = ['Each white dot is a hydrogen atom sitting on a silicon atom.', 'The bare spots (orange rings) mark where qubits will go.', 'The others bounce off the hydrogen and drift away.', 'Heating lets each phosphorus atom swap into the silicon lattice.', 'Its loosely bound electron and its nucleus each have a spin.'][ph];
        st.textContent = 'Stage ' + (ph + 1) + ' of 5';
      }
    };
  });

  /* fig-14: electron versus hole control */
  addAnim('fig-14', () => {
    const mm = $('q14-mm'), fl = $('q14-fl'), e = $('q14-e'), h = $('q14-h'), ea = $('q14-ea'), et = $('q14-et'), ha = $('q14-ha'), ht = $('q14-ht'), m1 = $('q14-m1'), bt = $('q14-mag');
    const lines = [90, 118, 146, 174, 202, 230].map(x => mk('line', { class: 's-ice', x1: x, y1: 80, x2: x + (x - 160) * 0.45, y2: 196, 'stroke-width': 1.3, 'stroke-dasharray': '4 4', opacity: 0.6 }, fl));
    let mag = true, T = 0, thE = 0, thH = 0;
    bt.addEventListener('click', () => { mag = !mag; bt.setAttribute('aria-pressed', mag ? 'true' : 'false'); bt.textContent = 'Micromagnet: ' + (mag ? 'on' : 'off'); });
    return {
      step(dt) { T += dt; if (mag) thE += dt * 1.1; thH += dt * 1.1; },
      draw() {
        const dx = 14 * Math.sin(2 * Math.PI * 1.3 * T);
        pos(e, 160 + dx, 140); pos(h, 490 + dx, 140);
        op(mm, mag ? 1 : 0.2); lines.forEach(l => op(l, mag ? 0.6 : 0.08));
        spinArrow(ea, et, 280, 140, 24, thE); spinArrow(ha, ht, 610, 140, 24, thH);
        m1.textContent = mag ? 'the shaking moves it through an uneven field' : 'with no magnet, the shaking does nothing';
      }
    };
  });

  /* fig-15: shuttling */
  addAnim('fig-15', () => {
    const gG = $('q15-gates'), pot = $('q15-pot'), e = $('q15-e'), a = $('q15-a'), at = $('q15-at'), xf = $('q15-x'), r1 = $('q15-r1'), r2 = $('q15-r2'), bC = $('q15-cv'), bB = $('q15-bb');
    const GX = Array.from({ length: 16 }, (_, i) => 48 + 37.5 * i);
    const glow = GX.map(x => { mk('rect', { class: 'f-metal s-ink3', x, y: 40, width: 26, height: 16, rx: 2, 'stroke-width': 1 }, gG); return mk('rect', { class: 'f-violet', x, y: 40, width: 26, height: 16, rx: 2, opacity: 0 }, gG); });
    const LAM = 150, K = 2 * Math.PI / LAM, V = 62, PXUM = 10 / 580;
    let conv = true, T = 0, W = 20, W0 = 0, x0 = 70, xe = 70, dots = 0, fails = 0, idx = 0, hop = 0, dead = 0, spinT = 0;
    const newTrip = () => { const wm = W % LAM; let k = -1; while (40 + wm + k * LAM < 52) k++; x0 = 40 + wm + k * LAM; W0 = W; xe = x0; };
    const setMode = v => { conv = v; pressed([bC, bB], v ? 0 : 1); T = 0; idx = 0; hop = 0; dead = 0; dots = 0; newTrip(); };
    newTrip();
    bC.addEventListener('click', () => setMode(true)); bB.addEventListener('click', () => setMode(false));
    const DX = i => 64 + 37.5 * i;
    return {
      step(dt) {
        T += dt; spinT += dt;
        if (conv) { W += V * dt; xe = x0 + (W - W0); if (xe > 626) newTrip(); }
        else {
          if (dead > 0) { dead -= dt; if (dead <= 0) { idx = 0; dots = 0; } return; }
          hop += dt;
          if (hop > 0.6) { hop = 0; if (Drawings.random() < 0.04) { fails++; dead = 0.9; } else { idx++; dots++; if (idx > 15) { idx = 0; dots = 0; } } }
        }
      },
      draw() {
        let d = '';
        if (conv) {
          const wm = W % LAM;
          for (let x = 40; x <= 640; x += 4) { const y = 140 + 30 * Math.sin(K * (x - 40 - wm) + Math.PI / 2); d += (d ? 'L' : 'M') + x + ' ' + y.toFixed(1); }
          glow.forEach((g, i) => op(g, 0.08 + 0.45 * (0.5 + 0.5 * Math.sin(K * (GX[i] + 13 - 40 - wm) + Math.PI / 2))));
          pos(e, xe, 160); op(e, 1); op(xf, 0);
        } else {
          for (let x = 40; x <= 640; x += 3) {
            let y = 140;
            for (let i = 0; i < 16; i++) { const g = Math.exp(-Math.pow((x - DX(i)) / 9, 2)); const depth = i === idx ? 26 : i === idx + 1 && hop > 0.42 ? 20 : 12; y += depth * g; }
            d += (d ? 'L' : 'M') + x + ' ' + y.toFixed(1);
          }
          glow.forEach((g, i) => op(g, i === idx ? 0.45 : i === idx + 1 && hop > 0.42 ? 0.35 : 0.06));
          let x = DX(idx), y = 160;
          if (hop > 0.42 && dead <= 0) { const f = sm((hop - 0.42) / 0.18); x = lerp(DX(idx), DX(idx + 1), f); y = 160 - 18 * Math.sin(Math.PI * f); }
          pos(e, x, y); op(e, dead > 0 ? 0 : 1);
          pos(xf, DX(idx), 160); op(xf, dead > 0 ? 0.6 * dead : 0);
        }
        pot.setAttribute('d', d);
        const ex = Number(e.getAttribute('cx')), ey = Number(e.getAttribute('cy')), th = Math.PI * 0.72 + 0.12 * Math.sin(spinT * 1.6);
        line(a, ex, ey, ex + 20 * Math.sin(th), ey + 20 * Math.cos(th)); pos(at, ex + 20 * Math.sin(th), ey + 20 * Math.cos(th));
        op(a, Number(e.getAttribute('opacity'))); op(at, Number(e.getAttribute('opacity')));
        if (conv) {
          r1.textContent = 'Carried ' + ((xe - x0) * PXUM).toFixed(1) + ' µm so far on this trip.';
          r2.textContent = 'QuTech\'s conveyor carried spins 10 µm in under 200 ns with 99.5% fidelity.';
        } else {
          r1.textContent = 'Handed along ' + dots + (dots === 1 ? ' dot' : ' dots') + ' so far on this trip.';
          r2.textContent = 'Each handoff carries a risk, and ' + fails + (fails === 1 ? ' has' : ' have') + ' failed so far.';
        }
      }
    };
  });

  /* fig-16: the wiring problem */
  addAnim('fig-16', () => {
    const ax = $('q16-ax'), b = [0, 1, 2].map(i => $('q16-b' + i)), tx = [0, 1, 2].map(i => $('q16-t' + i)), r1 = $('q16-r1'), r2 = $('q16-r2'), sl = $('q16-n'), out = $('q16-out');
    const W = c => Math.log10(Math.max(1, c)) / 7 * 410;
    [[1, '1'], [100, '100'], [1e4, '10,000'], [1e6, '1 million']].forEach(([c, s]) => {
      const x = 230 + W(c);
      mk('line', { class: 's-line', x1: x, x2: x, y1: 56, y2: 196, 'stroke-width': 1, 'stroke-dasharray': '2 4' }, ax);
      mk('text', { class: 'lb-m', x, y: 208, 'text-anchor': c === 1 ? 'start' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = s;
    });
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = (3.5 - 2.5 * Math.cos(2 * Math.PI * T / 16)).toFixed(2); },
      draw() {
        const N = Number(Math.pow(10, Number(sl.value)).toPrecision(2));
        const c = [3 * N, Math.round(6 * Math.sqrt(N)), Math.ceil(Math.log2(N)) + 2];
        c.forEach((v, i) => {
          const w = W(v); b[i].setAttribute('width', Math.max(2, w).toFixed(1));
          tx[i].textContent = fmt(v); tx[i].setAttribute('x', (230 + Math.max(2, w) + 6).toFixed(1));
          if (w > 330) { tx[i].setAttribute('x', (230 + w - 6).toFixed(1)); tx[i].setAttribute('text-anchor', 'end'); tx[i].setAttribute('class', 'lb-m on-metal'); }
          else { tx[i].setAttribute('text-anchor', 'start'); tx[i].setAttribute('class', 'lb-m'); }
        });
        out.textContent = fmt(N);
        r1.textContent = fmt(N) + ' qubits need about ' + fmt(c[0]) + ' cables with one per gate.';
        r2.textContent = 'Shared lines cut that to about ' + fmt(c[1]) + ', and switches inside the fridge to about ' + fmt(c[2]) + '.';
      }
    };
  });

  /* fig-17: five kinds compared */
  addAnim('fig-17', () => {
    const gS = $('q17-sc'), gI = $('q17-ion'), gN = $('q17-na'), gP = $('q17-ph'), gSi = $('q17-si');
    mk('rect', { class: 'f-metal s-ink3', x: 84, y: 78, width: 36, height: 36, rx: 4, 'stroke-width': 1 }, gS);
    mk('rect', { class: 'f-metal s-ink3', x: 230, y: 78, width: 36, height: 36, rx: 4, 'stroke-width': 1 }, gS);
    const coil = mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, gS);
    const eA = mk('circle', { class: 'f-gold', cx: 102, cy: 96, r: 9 }, gS), eB = mk('circle', { class: 'f-gold', cx: 248, cy: 96, r: 9 }, gS);
    mk('text', { class: 'lb-xs', x: 102, y: 126, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gS).textContent = 'qubit A';
    mk('text', { class: 'lb-xs', x: 248, y: 126, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gS).textContent = 'qubit B';
    mk('text', { class: 'lb-xs', x: 175, y: 80, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gS).textContent = 'coupler';
    mk('rect', { class: 'f-metal s-ink3', x: 386, y: 77, width: 9, height: 40, rx: 3, 'stroke-width': 1 }, gI);
    mk('rect', { class: 'f-metal s-ink3', x: 617, y: 77, width: 9, height: 40, rx: 3, 'stroke-width': 1 }, gI);
    const springs = [0, 1, 2].map(() => mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.3 }, gI));
    const lasers = [1, 2].map(() => mk('line', { class: 's-heat', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, gI));
    const ions = [0, 1, 2, 3].map(() => mk('circle', { class: 'f-ice', r: 7 }, gI));
    const NX = [70, 120, 170, 220, 270], NYA = 262;
    NX.forEach(x => mk('circle', { class: 'f-heat', cx: x, cy: NYA, r: 12, opacity: 0.14 }, gN));
    const blk = mk('circle', { class: 's-violet', cy: NYA, r: 36, fill: 'none', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, gN);
    const halo = mk('circle', { class: 'f-violet', cy: NYA, r: 0, opacity: 0.3 }, gN);
    const atoms = NX.map(x => mk('circle', { class: 'f-gold', cx: x, cy: NYA, r: 5 }, gN));
    const blkTxt = mk('text', { class: 'lb-xs tc-violet', y: 290, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gN);
    const RAIL = [229, 248, 280, 296];
    mk('line', { class: 'wg-thin', x1: 370, y1: RAIL[0], x2: 650, y2: RAIL[0] }, gP);
    mk('line', { class: 'wg-thin', x1: 370, y1: RAIL[3], x2: 650, y2: RAIL[3] }, gP);
    mk('path', { class: 'wg-thin', d: 'M370 248 H500 C522 248 524 258 540 258' }, gP);
    mk('path', { class: 'wg-thin', d: 'M370 280 H500 C522 280 524 270 540 270' }, gP);
    mk('rect', { class: 'f-violet', x: 540, y: 250, width: 36, height: 28, rx: 7, opacity: 0.2 }, gP);
    mk('line', { class: 'wg-thin', x1: 576, y1: 257, x2: 602, y2: 257 }, gP);
    mk('line', { class: 'wg-thin', x1: 576, y1: 271, x2: 602, y2: 271 }, gP);
    const dets = [251, 265].map(y => { mk('rect', { class: 'f-sub', x: 602, y, width: 16, height: 12, rx: 3 }, gP); return mk('rect', { class: 'f-gold', x: 602, y, width: 16, height: 12, rx: 3, opacity: 0 }, gP); });
    mk('text', { class: 'lb-xs', x: 558, y: 241, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gP).textContent = 'fusion';
    const flyers = [0, 1, 2, 3].map(() => mk('circle', { class: 'f-gold', r: 4.5 }, gP));
    [[262, 40, 'P'], [306, 28, 'B'], [338, 40, 'P']].forEach(([x, w, l]) => {
      mk('rect', { class: 'f-metal s-ink3', x, y: 396, width: w, height: 16, rx: 2, 'stroke-width': 1 }, gSi);
      mk('text', { class: 'lb-xs on-metal', x: x + w / 2, y: 404, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gSi).textContent = l;
    });
    const sbar = mk('rect', { class: 'f-violet', x: 306, y: 414, width: 28, height: 38, opacity: 0 }, gSi);
    const cl = [282, 358].map(x => mk('ellipse', { class: 'f-ice', cx: x, cy: 436, rx: 20, ry: 11, opacity: 0.3 }, gSi));
    const el = [282, 358].map(x => mk('circle', { class: 'f-ice', cx: x, cy: 436, r: 7 }, gSi));
    const sa = [0, 1].map(() => mk('line', { class: 's-violet', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, gSi));
    const stp = [0, 1].map(() => mk('circle', { class: 'f-violet', r: 3.2 }, gSi));
    mk('text', { class: 'lb-xs', x: 420, y: 404, 'dominant-baseline': 'central' }, gSi).textContent = 'gates on top';
    mk('text', { class: 'lb-xs', x: 420, y: 436, 'dominant-baseline': 'central' }, gSi).textContent = 'one electron under each plunger';
    let T = 0, psi = 0;
    return {
      step(dt) { T += dt; const on = (T % 4) < 2.2; if (on) psi += dt * Math.PI / 1.1; },
      draw() {
        const w = Math.cos(Math.PI * T / 3) ** 2;
        op(eA, 0.15 + 0.85 * w); op(eB, 0.15 + 0.85 * (1 - w));
        coil.setAttribute('d', spring(120, 96, 230, 96, 12, 5));
        const dx = 6 * Math.sin(2 * Math.PI * T / 1.1), IX = [420, 470, 520, 570].map(x => x + dx);
        ions.forEach((c, i) => pos(c, IX[i], 97));
        springs.forEach((s, i) => s.setAttribute('d', spring(IX[i] + 7, 97, IX[i + 1] - 7, 97, 8, 4)));
        const lz = 0.35 + 0.65 * Math.abs(Math.sin(T * 2.2));
        lasers.forEach((l, j) => { const x = IX[j + 1]; line(l, x, 60, x, 88); op(l, lz); });
        const ph = (T % 4) / 4, who = ph < 0.5 ? 1 : 2, sw = Math.sin(Math.PI * ((ph % 0.5) / 0.5));
        const cx = NX[who];
        blk.setAttribute('cx', cx); halo.setAttribute('cx', cx); halo.setAttribute('r', (5 + 17 * sw).toFixed(1));
        op(blk, sw * 0.9); op(halo, 0.3 * sw);
        atoms.forEach((a, i) => a.setAttribute('r', i === who ? (5 + 3 * sw).toFixed(1) : 5));
        blkTxt.setAttribute('x', NX[who === 1 ? 2 : 1]); blkTxt.textContent = sw > 0.5 ? 'blocked' : ''; op(blkTxt, sw);
        const u = (T % 2.4) / 2.4;
        const fx = lerp(370, 556, clamp(u / 0.8, 0, 1));
        const fy = (y0, y1) => fx < 500 ? y0 : lerp(y0, y1, sm(clamp((fx - 500) / 56, 0, 1)));
        pos(flyers[0], fx, fy(248, 258)); pos(flyers[1], fx, fy(280, 270));
        op(flyers[0], u < 0.8 ? 1 : 0); op(flyers[1], u < 0.8 ? 1 : 0);
        pos(flyers[2], lerp(370, 650, (T % 3.1) / 3.1), RAIL[0]); pos(flyers[3], lerp(370, 650, ((T + 1.3) % 3.1) / 3.1), RAIL[3]);
        const click = u >= 0.8 && u < 0.95;
        op(dets[0], click ? 1 : 0); op(dets[1], click ? 1 : 0);
        const on = (T % 4) < 2.2;
        op(sbar, on ? 0.35 + 0.1 * Math.sin(T * 10) : 0);
        cl.forEach((c, i) => { c.setAttribute('rx', on ? 30 : 20); c.setAttribute('cx', i ? (on ? 350 : 358) : (on ? 290 : 282)); });
        const PA = Math.pow(Math.cos(psi / 2), 2);
        spinArrow(sa[0], stp[0], 282, 436, 20, 2 * Math.asin(Math.sqrt(PA)));
        spinArrow(sa[1], stp[1], 358, 436, 20, 2 * Math.asin(Math.sqrt(1 - PA)));
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-0": {"steps": [[0, 0], [0, 21], [22, 60], [61, 90], [91, 120], [121, 144], [145, 173]], "careful": 1},
    "fig-1": {"steps": [[2, 2], [2, 80], [80, 180]], "acts": [{"turn": "q1-b", "at": 0, "to": 2, "goal": 0.5}, {"turn": "q1-b", "at": 81, "to": 110, "goal": 1.4}]},
    "fig-2": {"steps": [[0, 0], [0, 160, 2], [160, 360, 2]], "acts": [{"press": "q2-nat", "at": 0}, {"press": "q2-pur", "at": 161}]},
    "fig-3": {"steps": [[2, 2], [2, 48], [63, 100], [123, 172]], "acts": [{"turn": "q3-v", "at": 0, "to": 2, "goal": 0.05}, {"turn": "q3-v", "at": 3, "to": 42, "goal": 0.3}, {"turn": "q3-v", "at": 61, "to": 100, "goal": 0.55}, {"turn": "q3-v", "at": 121, "to": 172, "goal": 0.98}], "careful": 1},
    "fig-4": {"steps": [[2, 2], [4, 41], [63, 127]], "acts": [{"turn": "q4-t", "at": 0, "to": 2, "goal": -2.0}, {"turn": "q4-t", "at": 3, "to": 42, "goal": -1.0}, {"turn": "q4-t", "at": 61, "to": 120, "goal": 0.4}]},
    "fig-5": {"steps": [[2, 2], [3, 64], [64, 190]], "acts": [{"turn": "q5-f", "at": 0, "to": 2, "goal": 13.975}, {"turn": "q5-f", "at": 3, "to": 8, "goal": 14.0}, {"turn": "q5-f", "at": 65, "to": 74, "goal": 14.03}]},
    "fig-6": {"steps": [[0, 0], [0, 46], [47, 68]]},
    "fig-7": {"steps": [[0, 0], [0, 120], [148, 204], [204, 217], [217, 267], [267, 268]], "acts": [{"press": "q7-ec", "at": 149}]},
    "fig-8": {"steps": [[2, 2], [5, 70], [70, 180]], "acts": [{"turn": "q8-v", "at": 0, "to": 2, "goal": 0.05}, {"turn": "q8-v", "at": 3, "to": 50, "goal": 0.55}, {"turn": "q8-v", "at": 71, "to": 94, "goal": 0.9}]},
    "fig-9": {"steps": [[2, 2], [4, 45], [62, 103], [122, 151]], "acts": [{"turn": "q9-t", "at": 0, "to": 2, "goal": -1.8}, {"turn": "q9-t", "at": 3, "to": 46, "goal": -1.0}, {"turn": "q9-t", "at": 61, "to": 104, "goal": 0.0}, {"turn": "q9-t", "at": 121, "to": 152, "goal": 0.6}]},
    "fig-10": {"steps": [[2, 2], [5, 44], [63, 114]], "acts": [{"turn": "q10-b", "at": 0, "to": 2, "goal": 0.1}, {"turn": "q10-b", "at": 3, "to": 46, "goal": 0.5}, {"turn": "q10-b", "at": 61, "to": 116, "goal": 1.5}]},
    "fig-11": {"steps": [[0, 0], [0, 16], [17, 37], [38, 57], [58, 76], [77, 116], [117, 121]], "seed": "4"},
    "fig-12": {"steps": [[1, 1], [1, 186, 2], [200, 390, 2]], "acts": [{"turn": "q12-u", "at": 201, "to": 206, "goal": 50.0}]},
    "fig-13": {"steps": [[0, 0], [0, 108], [108, 152], [152, 195], [195, 244]]},
    "fig-14": {"steps": [[0, 0], [0, 80], [80, 180], [180, 280]], "acts": [{"press": "q14-mag", "at": 181}]},
    "fig-15": {"steps": [[0, 0], [0, 80], [80, 172], [172, 258]], "acts": [{"press": "q15-cv", "at": 0}, {"press": "q15-bb", "at": 173}], "seed": "3"},
    "fig-16": {"steps": [[2, 2], [6, 41], [64, 107], [124, 167]], "acts": [{"turn": "q16-n", "at": 0, "to": 2, "goal": 1.0}, {"turn": "q16-n", "at": 3, "to": 42, "goal": 2.0}, {"turn": "q16-n", "at": 61, "to": 108, "goal": 4.0}, {"turn": "q16-n", "at": 121, "to": 168, "goal": 6.0}]},
    "fig-17": {"steps": [[0, 0], [0, 38], [38, 76], [76, 102], [102, 142], [142, 200]]}
  });
})();
