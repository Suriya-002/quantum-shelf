// The drawings of the guide "How quantum annealing works". Each one says how it moves on by a little time and how it is drawn.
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
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const pos = (el, x, y) => { el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1)); };
  const op = (el, v) => el.setAttribute('opacity', clamp(v, 0, 1).toFixed(3));
  const line = (el, x1, y1, x2, y2) => { el.setAttribute('x1', x1.toFixed(1)); el.setAttribute('y1', y1.toFixed(1)); el.setAttribute('x2', x2.toFixed(1)); el.setAttribute('y2', y2.toFixed(1)); };
  const setText = (el, s) => { if (el.textContent !== s) el.textContent = s; };
  const now = () => Drawings.clock;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || c).join('');
  const sci = x => { const e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return m.toFixed(1) + ' × 10' + sup(e); };
  const pathOf = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  // illustrative anneal schedules for Advantage_system4.1: A = B near 1.4 GHz (1D-chain critical point), B(0.612) = 3.91 GHz at single-qubit freeze-out
  const schedA = s => 9.0 * Math.pow(Math.max(0, 1 - s), 2.2) * Math.exp(-3.2 * s);
  const schedB = s => 0.05 + 8.47 * Math.pow(s, 1.6);
  /* fig-0: the whole idea */
  addAnim('fig-0', () => {
    const land = $('a0-land'), den = $('a0-den'), sbar = $('a0-sbar'), st = $('a0-st'), dg = $('a0-dials'), r1 = $('a0-r1'), r2 = $('a0-r2'), r3 = $('a0-r3'), status = $('a0-status');
    const WELLS = [[0.16, 0.72, 0.06], [0.4, 0.58, 0.06], [0.68, 1.0, 0.06], [0.88, 0.8, 0.05]];
    const f = x => -WELLS.reduce((acc, [c, d, w]) => acc + d * Math.exp(-(((x - c) / w) ** 2)), 0);
    const X = x => 40 + 382 * x;
    const dials = [];
    for (let i = 0; i < 8; i++) {
      const cx = 492 + 44 * (i % 4), cy = 98 + 58 * Math.floor(i / 4);
      mk('circle', { class: 'f-surface s-line', cx, cy, r: 17, 'stroke-width': 1 }, dg);
      const ln = mk('line', { class: 's-violet', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, dg);
      const tp = mk('circle', { class: 'f-violet', r: 3 }, dg);
      dials.push({ cx, cy, ln, tp });
    }
    const ANS = [{ bits: [1, 0, 0, 1, 1, 0, 1, 0], E: -12, p: 0.6 }, { bits: [1, 0, 1, 1, 1, 0, 1, 0], E: -11, p: 0.3 }, { bits: [0, 0, 1, 1, 0, 0, 1, 1], E: -10, p: 0.1 }];
    const R = mul(3);
    const pick = () => { const u = R(); return u < 0.6 ? ANS[0] : u < 0.9 ? ANS[1] : ANS[2]; };
    let T = reduceMotion ? 5.6 : 0, run = 1, cur = pick(), best = null;
    const RUN = 5, HOLD = 1.6;
    return {
      step(dt) {
        T += dt;
        if (T >= RUN && !cur.done) { cur.done = true; best = best === null ? cur.E : Math.min(best, cur.E); }
        if (T >= RUN + HOLD) { T = 0; run++; cur = Object.assign({}, pick()); }
      },
      draw() {
        const s = clamp(T / RUN, 0, 1), ss = sm(s);
        const pts = [], dpts = [], beta = 16 * ss;
        let mx = 0; const ws = [];
        for (let i = 0; i <= 120; i++) { const x = i / 120, e = ss * f(x); pts.push([X(x), 110 - e * 85]); const w = Math.exp(-beta * e); ws.push(w); if (w > mx) mx = w; }
        land.setAttribute('d', pathOf(pts));
        let d = 'M' + X(0) + ' 264';
        ws.forEach((w, i) => { d += ' L' + X(i / 120).toFixed(1) + ' ' + (264 - 34 * w / mx).toFixed(1); });
        den.setAttribute('d', d + ' L' + X(1) + ' 264 Z');
        line(sbar, 40, 282, 40 + 382 * s, 282);
        setText(st, 'anneal progress, s = ' + s.toFixed(2));
        const g = sm(clamp((s - 0.25) / 0.6, 0, 1));
        dials.forEach((dl, i) => {
          const target = cur.bits[i] ? 0 : Math.PI, th = lerp(Math.PI / 2, target, g);
          const x = dl.cx + 13 * Math.sin(th), y = dl.cy - 13 * Math.cos(th);
          line(dl.ln, dl.cx, dl.cy, x, y); pos(dl.tp, x, y);
        });
        setText(r1, 'Run ' + run);
        setText(r2, T >= RUN ? 'This run found energy ' + cur.E : 'Annealing…');
        setText(r3, best === null ? 'Best so far, none yet' : 'Best so far ' + best);
        setText(status, T < RUN * 0.3 ? 'The qubits start undecided, spread over every answer.' : T < RUN ? 'The hills and valleys grow, and the state gathers in the valleys.' : 'Each qubit is read as up or down, and the run starts over.');
      }
    };
  });

  /* fig-1: too many choices */
  addAnim('fig-1', () => {
    const n = $('a1-n'), r1 = $('a1-r1'), r2 = $('a1-r2'), ax = $('a1-ax'), mkr = $('a1-mk'), sl = $('a1-v'), out = $('a1-out');
    const LX = lg => 40 + (lg + 6) * (600 / 34);
    [[-6, 'a microsecond', 1], [0, 'a second', 0], [Math.log10(86400), 'a day', 1], [Math.log10(3.156e7), 'a year', 0], [Math.log10(4.35e17), 'age of the universe', 1]].forEach(([lg, l, up]) => {
      const x = LX(lg);
      mk('line', { class: 's-ink3', x1: x, y1: 152, x2: x, y2: 168, 'stroke-width': 1.2 }, ax);
      mk('text', { class: 'lb-xs', x, y: up ? 140 : 184, 'text-anchor': lg < -5 ? 'start' : lg > 16 ? 'end' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = l;
    });
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    const human = s => {
      if (s < 1) return 'under a second';
      if (s < 60) return Math.round(s) + ' seconds';
      if (s < 3600) return Math.round(s / 60) + ' minutes';
      if (s < 86400) return Math.round(s / 3600) + ' hours';
      if (s < 3.156e7) return Math.round(s / 86400) + ' days';
      const y = s / 3.156e7;
      if (y < 1e6) return fmt(y) + ' years';
      if (y < 1e9) return (y / 1e6).toPrecision(2) + ' million years';
      return sci(y) + ' years';
    };
    return {
      step(dt) { T += dt; if (demo) sl.value = String(Math.round(65 - 55 * Math.cos(2 * Math.PI * T / 18))); },
      draw() {
        const N = Number(sl.value), lg = N * Math.log10(2), secs = Math.pow(10, lg - 9);
        setText(n, N <= 30 ? '2' + sup(N) + ' = ' + fmt(Math.pow(2, N)) + ' combinations' : '2' + sup(N) + ' ≈ ' + sci(Math.pow(2, N)) + ' combinations');
        setText(r1, 'Checking a billion a second would take ' + human(secs) + '.');
        const ag = secs / 4.35e17;
        setText(r2, ag >= 1 ? 'That is ' + (ag < 1000 ? ag.toPrecision(2) : sci(ag)) + ' times the age of the universe.' : ag > 0.01 ? 'That is ' + Math.round(ag * 100) + '% of the age of the universe.' : 'Each extra choice doubles the time.');
        pos(mkr, LX(clamp(lg - 9, -6, 28)), 160);
        out.textContent = String(N);
      }
    };
  });

  /* fig-2: spins, biases and couplings */
  addAnim('fig-2', () => {
    const g = $('a2-g'), r1 = $('a2-r1'), r2 = $('a2-r2'), r3 = $('a2-r3'), btns = [$('a2-k0'), $('a2-k1')];
    const MODES = [
      { n: 5, P: [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [210 + 105 * Math.cos(a), 150 + 105 * Math.sin(a)]; }), h: [0.5, -0.5, 0, 0, 0.5], J: [[0, 1, 1], [1, 2, -1], [2, 3, 1], [3, 4, -1], [4, 0, 1], [0, 2, -1]], best: -4.5 },
      { n: 3, P: [[210, 60], [310, 230], [110, 230]], h: [0, 0, 0], J: [[0, 1, 1], [1, 2, 1], [2, 0, 1]], best: -1 }
    ];
    const R = mul(8);
    let mode = 0, s = [], view = [], edges = [], nodes = [], T = 0;
    const energy = () => { const M = MODES[mode]; let e = 0; M.h.forEach((h, i) => { e += h * s[i]; }); M.J.forEach(([a, b, j]) => { e += j * s[a] * s[b]; }); return e; };
    const build = () => {
      while (g.firstChild) g.removeChild(g.firstChild);
      const M = MODES[mode];
      s = Array.from({ length: M.n }, () => (R() < 0.5 ? 1 : -1)); view = s.map(v => (v > 0 ? 0 : Math.PI));
      edges = M.J.map(([a, b, j]) => ({ a, b, j, el: mk('line', { class: j < 0 ? 's-ice' : 's-heat', x1: M.P[a][0], y1: M.P[a][1], x2: M.P[b][0], y2: M.P[b][1], 'stroke-width': 3 }, g) }));
      nodes = M.P.map(([x, y], i) => {
        mk('circle', { class: 'f-surface s-ink3', cx: x, cy: y, r: 21, 'stroke-width': 1.5 }, g);
        const ln = mk('line', { class: 's-violet', 'stroke-width': 3, 'stroke-linecap': 'round' }, g), tp = mk('circle', { class: 'f-violet', r: 4 }, g);
        if (M.h[i] !== 0) { const dx = x - 210, dy = y - 150, side = Math.abs(dx) > 0.6 * Math.abs(dy); mk('text', { class: 'lb-m', x: side ? x + (dx > 0 ? 28 : -28) : x, y: side ? y : y + (dy > 0 ? 36 : -36), 'text-anchor': side ? (dx > 0 ? 'start' : 'end') : 'middle', 'dominant-baseline': 'central' }, g).textContent = 'h ' + (M.h[i] > 0 ? '+' : '−') + Math.abs(M.h[i]); }
        return { x, y, ln, tp };
      });
    };
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); build(); }));
    build();
    return {
      step(dt) {
        T += dt;
        if (T > 0.8) {
          T = 0;
          const i = Math.floor(R() * s.length), e0 = energy(); s[i] = -s[i]; const e1 = energy();
          const keep = mode === 1 ? (e1 <= e0 || R() < 0.12) : (e1 < e0 || (e1 === e0 && R() < 0.5) || R() < 0.06);
          if (!keep) s[i] = -s[i];
        }
      },
      draw() {
        nodes.forEach((n, i) => {
          const tgt = s[i] > 0 ? 0 : Math.PI; view[i] += (tgt - view[i]) * 0.2;
          const x = n.x + 15 * Math.sin(view[i]), y = n.y - 15 * Math.cos(view[i]);
          line(n.ln, n.x, n.y, x, y); pos(n.tp, x, y);
        });
        let ok = 0;
        edges.forEach(ed => { const sat = ed.j * s[ed.a] * s[ed.b] < 0; if (sat) ok++; ed.el.setAttribute('stroke-dasharray', sat ? 'none' : '6 5'); op(ed.el, sat ? 1 : 0.7); });
        const e = energy(), M = MODES[mode];
        setText(r1, 'Energy ' + (e < 0 ? '−' : '') + Math.abs(e));
        setText(r2, ok + ' of ' + edges.length + ' couplings satisfied');
        Drawings.lines(r3, mode === 0 ? 'Lowest possible −4.5' : 'Lowest possible −1, |with one coupling always unhappy');
      }
    };
  });

  /* fig-3: Max-Cut */
  addAnim('fig-3', () => {
    const g = $('a3-g'), r1 = $('a3-r1'), r2 = $('a3-r2'), r3 = $('a3-r3'), bb = $('a3-best');
    const P = [[200, 150], [130, 60], [130, 240], [370, 60], [370, 240], [300, 150]];
    const E = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5], [0, 5]];
    const els = E.map(([a, b]) => {
      const d = `M${P[a][0]} ${P[a][1]} L${P[b][0]} ${P[b][1]}`;
      return mk('path', { d, fill: 'none' }, g);
    });
    const nodes = P.map(([x, y]) => mk('circle', { cx: x, cy: y, r: 15, 'stroke-width': 1.5 }, g));
    const cut = s => E.reduce((acc, [a, b]) => acc + (s[a] !== s[b] ? 1 : 0), 0);
    let bestS = null, bestC = -1;
    for (let m = 0; m < 64; m++) { const s = [0, 1, 2, 3, 4, 5].map(i => (m >> i) & 1), c = cut(s); if (c > bestC) { bestC = c; bestS = s; } }
    const R = mul(12);
    let s = [0, 0, 1, 1, 0, 1], found = -1, T = 0, k = 0, hold = 0;
    bb.addEventListener('click', () => { s = bestS.slice(); hold = 3; });
    return {
      step(dt) {
        T += dt; if (hold > 0) { hold -= dt; return; }
        if (T > 0.7) {
          T = 0; k++;
          const temp = Math.max(0.15, 1.6 * Math.pow(0.88, k));
          const i = Math.floor(R() * 6), c0 = cut(s); s[i] = 1 - s[i]; const c1 = cut(s);
          if (c1 < c0 && R() > Math.exp((c1 - c0) / temp)) s[i] = 1 - s[i];
          if (k > 26) { k = 0; s = s.map(() => (R() < 0.5 ? 1 : 0)); }
        }
      },
      draw() {
        const c = cut(s); if (c > found) found = c;
        E.forEach(([a, b], i) => {
          const cutE = s[a] !== s[b];
          els[i].setAttribute('class', cutE ? 's-violet' : 's-ink3');
          els[i].setAttribute('stroke-width', cutE ? 4 : 1.5);
          els[i].setAttribute('stroke-dasharray', cutE ? 'none' : '4 3');
        });
        nodes.forEach((n, i) => n.setAttribute('class', s[i] ? 'f-gold s-surface' : 'f-ice s-surface'));
        setText(r1, 'This split cuts ' + c + ' of 9 connections.');
        const en = 9 - 2 * c;
        setText(r2, 'Energy ' + (en < 0 ? '−' : en > 0 ? '+' : '') + Math.abs(en));
        setText(r3, 'Best so far cuts ' + found + ', energy ' + (9 - 2 * found < 0 ? '−' : '+') + Math.abs(9 - 2 * found));
      }
    };
  });

  /* fig-4: simulated annealing */
  addAnim('fig-4', () => {
    const land = $('a4-land'), ball = $('a4-ball'), th = $('a4-th'), dl = $('a4-dl'), r1 = $('a4-r1'), r2 = $('a4-r2'), sl = $('a4-v'), out = $('a4-out');
    const W = [[0.12, 0.55, 0.065], [0.33, 0.70, 0.065], [0.55, 0.50, 0.065], [0.78, 1.0, 0.07], [0.93, 0.6, 0.05]];
    const f = x => -W.reduce((acc, [c, d, w]) => acc + d * Math.exp(-(((x - c) / w) ** 2)), 0) + 400 * (Math.max(0, 0.03 - x) ** 2 + Math.max(0, x - 0.97) ** 2);
    const X = x => 40 + 480 * x;
    // screen height of the landscape: f = -1 at the deepest valley, which sits lowest
    const yS = x => clamp(70 - 150 * f(x), 44, 226);
    const pp = []; for (let i = 0; i <= 200; i++) { const x = i / 200; pp.push([X(x), yS(x)]); }
    land.setAttribute('d', pathOf(pp));
    dl.setAttribute('x', X(0.78)); dl.setAttribute('y', yS(0.78) + 14);
    const R = mul(19);
    let x = 0.12, t = 0, runs = 0, wins = 0, phase = 0, acc = 0, lastWin = null;
    const T0 = 0.9;
    sl.addEventListener('input', () => { runs = 0; wins = 0; x = 0.12; t = 0; phase = 0; });
    return {
      step(dt) {
        const D = Number(sl.value);
        if (phase === 0) {
          t += dt; acc += dt * 200;
          while (acc >= 1) {
            acc -= 1;
            const u = Math.min(1, t / D), temp = T0 * (1 - u) * (1 - u) + 0.004;
            const xp = clamp(x + 0.04 * gaussR(R), 0.01, 0.99), dE = f(xp) - f(x);
            if (dE < 0 || R() < Math.exp(-dE / temp)) x = xp;
          }
          if (t >= D) { phase = 1; t = 0; runs++; lastWin = Math.abs(x - 0.78) < 0.09; if (lastWin) wins++; }
        } else { t += dt; if (t > 0.9) { phase = 0; t = 0; x = 0.12; } }
      },
      draw() {
        const D = Number(sl.value), u = phase === 0 ? Math.min(1, t / D) : 1, temp = T0 * (1 - u) * (1 - u);
        pos(ball, X(x), yS(x) - 8);
        const hgt = 160 * temp / T0;
        th.setAttribute('y', (216 - hgt).toFixed(1)); th.setAttribute('height', Math.max(4, hgt).toFixed(1));
        setText(r1, wins + ' of ' + runs + ' runs found the deepest valley');
        setText(r2, phase === 1 ? (lastWin ? 'This run reached the deepest valley.' : 'This run froze in a shallower valley.') : 'Cooling over ' + D.toFixed(1) + ' seconds. Slower cooling gives more chances to escape.');
        out.textContent = D.toFixed(1) + ' s per run';
      }
    };
  });

  /* fig-5: over or through */
  addAnim('fig-5', () => {
    const pot = $('a5-pot'), ov = $('a5-ov'), tw = $('a5-tw'), ball = $('a5-ball'), lo = $('a5-lo'), lt = $('a5-lt'), bh = $('a5-bh'), bt = $('a5-bt'), r1 = $('a5-r1'), r2 = $('a5-r2'), sh = $('a5-h'), sw = $('a5-w');
    const C = 2.041;
    let T = 0;
    const yAt = (x, H, Wd) => {
      const hw = 36 * Wd, bump = 14 * H * Math.exp(-Math.pow((x - 290) / hw, 6));
      const wall = 0.02 * Math.pow(Math.max(0, 100 - x), 2) + 0.02 * Math.pow(Math.max(0, x - 480), 2);
      return clamp(204 - bump - wall, 30, 204);
    };
    const oneIn = r => r > 0.5 ? 'about even' : 'about 1 in ' + fmt(Number((1 / r).toPrecision(2)));
    return {
      step(dt) { T += dt; },
      draw() {
        const H = Number(sh.value), Wd = Number(sw.value), hw = 36 * Wd;
        const pts = []; for (let x = 60; x <= 520; x += 3) pts.push([x, yAt(x, H, Wd)]);
        pot.setAttribute('d', pathOf(pts));
        const top = yAt(290, H, Wd);
        pos(ball, 150, 196);
        ov.setAttribute('d', `M150 188 Q290 ${(top - 60).toFixed(1)} 430 188`);
        lo.setAttribute('x', 290); lo.setAttribute('y', Math.max(18, top - 44));
        const kap = C * Math.sqrt(H) / (2 * hw);
        let d = '';
        for (let x = 100; x <= 480; x += 2) {
          let amp;
          if (x < 290 - hw) amp = 12; else if (x <= 290 + hw) amp = 12 * Math.exp(-kap * (x - (290 - hw))); else amp = 12 * Math.exp(-kap * 2 * hw);
          const y = 186 - Math.max(0, amp) * Math.sin(0.12 * x - 6 * T);
          d += (d ? ' L' : 'M') + x + ' ' + y.toFixed(1);
        }
        tw.setAttribute('d', d);
        lt.setAttribute('x', 290); lt.setAttribute('y', 226);
        const rh = Math.exp(-H), rt = Math.exp(-C * Wd * Math.sqrt(H));
        const hb = r => clamp((6 + Math.log10(r)) / 6, 0.02, 1) * 190;
        bh.setAttribute('y', (230 - hb(rh)).toFixed(1)); bh.setAttribute('height', hb(rh).toFixed(1));
        bt.setAttribute('y', (230 - hb(rt)).toFixed(1)); bt.setAttribute('height', hb(rt).toFixed(1));
        setText(r1, 'Climbing over, ' + oneIn(rh) + '. Tunneling through, ' + oneIn(rt) + '.');
        const ratio = rt / rh;
        setText(r2, ratio > 1.5 ? 'Tunneling wins here, because the ridge is tall and thin.' : ratio < 0.67 ? 'Heat wins here, because the ridge is low or wide.' : 'The two are about even here.');
      }
    };
  });

  /* fig-6: the two knobs */
  addAnim('fig-6', () => {
    const ax = $('a6-ax'), pA = $('a6-A'), pB = $('a6-B'), vl = $('a6-vl'), dA = $('a6-dA'), dB = $('a6-dB'), fz = $('a6-fz'), fzt = $('a6-fzt'), arr = $('a6-arr'), tip = $('a6-tip'), r1 = $('a6-r1'), r2 = $('a6-r2'), sl = $('a6-v'), out = $('a6-out');
    const X = s => 60 + 380 * s, Y = e => 220 - e * 17;
    [0, 0.5, 1].forEach(s => { mk('text', { class: 'lb-m', x: X(s), y: 234, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ax).textContent = s; });
    [0, 5, 10].forEach(e => { mk('text', { class: 'lb-m', x: 52, y: Y(e), 'text-anchor': 'end', 'dominant-baseline': 'central' }, ax).textContent = e; });
    mk('text', { class: 'lb-xs', x: 250, y: 252, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ax).textContent = 'anneal fraction s';
    mk('text', { class: 'lb-xs', x: 20, y: 130, 'text-anchor': 'middle', 'dominant-baseline': 'central', transform: 'rotate(-90 20 130)' }, ax).textContent = 'energy (GHz)';
    const a = [], b = [];
    for (let i = 0; i <= 100; i++) { const s = i / 100; a.push([X(s), Y(schedA(s))]); b.push([X(s), Y(schedB(s))]); }
    pA.setAttribute('d', pathOf(a)); pB.setAttribute('d', pathOf(b));
    line(fz, X(0.612), 40, X(0.612), 220); fzt.setAttribute('x', X(0.612));
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { T += dt; if (demo) sl.value = (0.5 - 0.5 * Math.cos(2 * Math.PI * T / 12)).toFixed(3); },
      draw() {
        const s = Number(sl.value), A = schedA(s), B = schedB(s);
        line(vl, X(s), 40, X(s), 220); pos(dA, X(s), Y(A)); pos(dB, X(s), Y(B));
        const h = 0.6, nx = A, nz = -B * h, L = Math.hypot(nx, nz) || 1;
        const x = 568 + 56 * nx / L, y = 124 - 56 * nz / L;
        line(arr, 568, 124, x, y); pos(tip, x, y);
        setText(r1, 'At s = ' + s.toFixed(2) + ', A is ' + A.toFixed(A < 0.1 ? 3 : 1) + ' GHz and B is ' + B.toFixed(1) + ' GHz.');
        setText(r2, s >= 0.612 ? 'Past freeze-out, the qubit has settled and stops changing.' : A > 2 * B ? 'The transverse field dominates, so the qubit is mostly undecided.' : A > 0.5 * B ? 'The two are comparable, and the qubit is tipping toward its answer.' : 'The problem dominates, so the qubit points toward down.');
        out.textContent = s.toFixed(2);
      }
    };
  });

  /* fig-7: Landau-Zener */
  addAnim('fig-7', () => {
    const d1 = $('a7-d1'), d2 = $('a7-d2'), up = $('a7-up'), lo = $('a7-lo'), dot = $('a7-dot'), r1 = $('a7-r1'), r2 = $('a7-r2'), r3 = $('a7-r3'), r4 = $('a7-r4'), sl = $('a7-v'), out = $('a7-out');
    const K = 0.36, G = 18, yU = x => 130 - Math.sqrt(((x - 290) * K) ** 2 + G * G), yL = x => 130 + Math.sqrt(((x - 290) * K) ** 2 + G * G), yD = x => 130 - (x - 290) * K;
    const P = f => { const a = []; for (let x = 60; x <= 520; x += 4) a.push([x, f(x)]); return pathOf(a); };
    up.setAttribute('d', P(yU)); lo.setAttribute('d', P(yL));
    d1.setAttribute('d', `M60 ${yD(60)} L520 ${yD(520)}`); d2.setAttribute('d', `M60 ${130 + (60 - 290) * K} L520 ${130 + (520 - 290) * K}`);
    const R = mul(27);
    let T = 0, runs = 0, stays = 0, jump = false;
    const pStay = () => 1 - Math.pow(0.5, Number(sl.value));
    const newRun = () => { jump = R() > pStay(); };
    newRun();
    sl.addEventListener('input', () => { runs = 0; stays = 0; });
    return {
      step(dt) { T += dt; if (T > 3.6) { T = 0; runs++; if (!jump) stays++; newRun(); } },
      draw() {
        const u = clamp(T / 3.0, 0, 1), x = 60 + 460 * u;
        let y;
        if (!jump) y = yL(x);
        else { const b = Math.exp(-(((x - 290) / 44) ** 2)); y = x < 290 ? yL(x) + (yD(x) - yL(x)) * b : yU(x) + (yD(x) - yU(x)) * b; }
        pos(dot, x, y);
        dot.setAttribute('class', u >= 1 ? (jump ? 'f-heat' : 'f-green') : 'f-violet');
        setText(r1, 'Runs ' + runs);
        setText(r2, 'Stayed lowest ' + stays);
        const p = pStay();
        setText(r3, 'Staying in the lowest state has a ' + Math.round(100 * p) + '% chance at this speed.');
        setText(r4, 'Each extra unit of crossing time halves the chance of a jump.');
        out.textContent = Number(sl.value).toFixed(1) + '×';
      }
    };
  });

  /* fig-8: the smallest gap */
  addAnim('fig-8', () => {
    const e0 = $('a8-e0'), e1 = $('a8-e1'), gl = $('a8-gl'), gt = $('a8-gt'), ax = $('a8-ax'), ce = $('a8-ce'), ch = $('a8-ch'), mkr = $('a8-mk'), r1 = $('a8-r1'), r2 = $('a8-r2'), sl = $('a8-v'), out = $('a8-out'), btns = [$('a8-k0'), $('a8-k1')];
    const gap = (fam, N) => fam === 0 ? 4 / N : Math.pow(0.85, N - 4);
    const XN = N => 380 + (N - 4) / 56 * 260, YT = lg => 230 - lg * 22.5;
    [[0, '1×'], [2, '100×'], [4, '10' + sup(4) + '×'], [6, '10' + sup(6) + '×'], [8, '10' + sup(8) + '×']].forEach(([lg, l]) => {
      mk('line', { class: 's-line', x1: 380, y1: YT(lg), x2: 640, y2: YT(lg), 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: 374, y: YT(lg), 'text-anchor': 'end', 'dominant-baseline': 'central' }, ax).textContent = l;
    });
    [4, 32, 60].forEach(N => { mk('text', { class: 'lb-m', x: XN(N), y: 244, 'text-anchor': N === 4 ? 'start' : N === 60 ? 'end' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = N + ' spins'; });
    const cv = fam => { const a = []; for (let N = 4; N <= 60; N++) a.push([XN(N), YT(Math.min(8.2, -2 * Math.log10(gap(fam, N))))]); return pathOf(a); };
    ce.setAttribute('d', cv(0)); ch.setAttribute('d', cv(1));
    let fam = 1, demo = !reduceMotion, T = 0;
    btns.forEach((b, i) => b.addEventListener('click', () => { fam = i; pressed(btns, i); }));
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { T += dt; if (demo) sl.value = String(Math.round(32 - 28 * Math.cos(2 * Math.PI * T / 14))); },
      draw() {
        const N = Number(sl.value), g = gap(fam, N);
        const half = 55 * g + 0.6, a = [], b = [];
        for (let i = 0; i <= 100; i++) { const s = i / 100, x = 40 + 280 * s, v = Math.sqrt(((s - 0.55) * 150) ** 2 + half * half); a.push([x, 140 + v]); b.push([x, 140 - v]); }
        e0.setAttribute('d', pathOf(a)); e1.setAttribute('d', pathOf(b));
        const xm = 40 + 280 * 0.55; line(gl, xm, 140 - half, xm, 140 + half);
        gt.setAttribute('x', xm + 8); gt.setAttribute('y', 140);
        pos(mkr, XN(N), YT(Math.min(8.2, -2 * Math.log10(g))));
        const pct = 100 * g, tFac = 1 / (g * g);
        setText(r1, (fam ? 'Hard family' : 'Easy family') + ', ' + N + ' spins. The smallest gap is ' + (pct >= 1 ? pct.toFixed(1) : pct.toPrecision(2)) + '% of its size at 4 spins.');
        setText(r2, 'The anneal needs about ' + (tFac < 1e6 ? fmt(Number(tFac.toPrecision(2))) : sci(tFac)) + ' times longer than at 4 spins.');
        out.textContent = N + ' spins';
      }
    };
  });

  /* fig-9: many reads */
  addAnim('fig-9', () => {
    const ax = $('a9-ax'), bg = $('a9-bars'), drop = $('a9-drop'), r1 = $('a9-r1'), r2 = $('a9-r2'), r3 = $('a9-r3'), r4 = $('a9-r4'), sl = $('a9-v'), out = $('a9-out');
    const G = [1, 3, 6, 10, 15, 20, 24, 28], NB = 8, BX = k => 50 + k * 42;
    const bars = G.map((_, k) => mk('rect', { class: k === 0 ? 'f-green' : 'f-violet', x: BX(k), width: 30, y: 230, height: 0, rx: 3, opacity: k === 0 ? 1 : 0.55 }, bg));
    G.forEach((_, k) => mk('text', { class: 'lb-m', x: BX(k) + 15, y: 246, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ax).textContent = k === 0 ? 'best' : '+' + k);
    const R = mul(33);
    let counts = new Array(NB).fill(0), total = 0, T = 0, fall = null, lastT = sl.value;
    const probs = () => { const t = Number(sl.value), w = G.map((g, k) => g * Math.exp(-k / t)), z = w.reduce((a, b) => a + b, 0); return w.map(x => x / z); };
    const sample = () => { const p = probs(); let u = R(), k = 0; while (k < NB - 1 && u > p[k]) { u -= p[k]; k++; } return k; };
    const prefill = n => { for (let i = 0; i < n; i++) { counts[sample()]++; total++; } };
    prefill(reduceMotion ? 300 : 40);
    return {
      step(dt) {
        T += dt;
        if (!fall && T > 0.22) { T = 0; fall = { k: sample(), t: 0 }; }
        if (fall) { fall.t += dt; if (fall.t > 0.3) { counts[fall.k]++; total++; fall = null; } }
      },
      draw() {
        if (sl.value !== lastT) { lastT = sl.value; counts = new Array(NB).fill(0); total = 0; prefill(40); }
        const mx = Math.max(10, ...counts);
        bars.forEach((b, k) => { const h = 170 * counts[k] / mx; b.setAttribute('y', (230 - h).toFixed(1)); b.setAttribute('height', h.toFixed(1)); });
        if (fall) { drop.setAttribute('x', BX(fall.k)); drop.setAttribute('y', lerp(40, 222 - 170 * counts[fall.k] / mx, fall.t / 0.3).toFixed(1)); op(drop, 1); } else op(drop, 0);
        const p = total ? counts[0] / total : 0, pt = probs()[0];
        setText(r1, fmt(total) + ' runs so far');
        setText(r2, Math.round(100 * p) + '% of them found the lowest energy.');
        const need = pt >= 0.99 ? 1 : Math.ceil(Math.log(0.01) / Math.log(1 - pt));
        setText(r3, 'For 99% confidence of seeing it,');
        setText(r4, 'about ' + fmt(need) + (need === 1 ? ' run is' : ' runs are') + ' needed.');
        out.textContent = Number(sl.value).toFixed(1);
      }
    };
  });

  /* fig-10: embedding */
  addAnim('fig-10', () => {
    const g = $('a10-g'), r1 = $('a10-r1'), r2 = $('a10-r2'), sl = $('a10-v'), out = $('a10-out');
    const VARS = [{ n: 'A', cls: 'f-violet-soft s-violet', s: 's-violet' }, { n: 'B', cls: 'f-gold-soft s-gold', s: 's-gold' }, { n: 'C', cls: 'f-ice-soft s-ice', s: 's-ice' }, { n: 'D', cls: 'f-green-soft s-green', s: 's-green' }];
    const LP = [[100, 110], [220, 110], [100, 230], [220, 230]];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) mk('line', { class: 's-ink3', x1: LP[i][0], y1: LP[i][1], x2: LP[j][0], y2: LP[j][1], 'stroke-width': 1.5 }, g);
    LP.forEach(([x, y], i) => { mk('circle', { class: VARS[i].cls, cx: x, cy: y, r: 17, 'stroke-width': 2.5 }, g); mk('text', { class: 'lb-s', x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = VARS[i].n; });
    const ASSIGN = { '1,1': 0, '0,0': 1, '1,0': 1, '0,1': 2, '0,2': 2, '1,2': 2, '2,0': 3, '2,1': 3, '2,2': 3 };
    const QX = c => 410 + 95 * c, QY = r => 90 + 80 * r;
    const q = [];
    for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) q.push({ c, r, v: ASSIGN[c + ',' + r] });
    const at = (c, r) => q.find(o => o.c === c && o.r === r);
    q.forEach(o => {
      [[1, 0], [0, 1]].forEach(([dc, dr]) => {
        const o2 = at(o.c + dc, o.r + dr); if (!o2) return;
        const same = o.v === o2.v;
        mk('line', { class: same ? VARS[o.v].s : 's-ink3', x1: QX(o.c), y1: QY(o.r), x2: QX(o2.c), y2: QY(o2.r), 'stroke-width': same ? 7 : 1.5, opacity: same ? 0.75 : 1 }, g);
      });
    });
    q.forEach(o => { o.ring = mk('circle', { class: 's-heat', cx: QX(o.c), cy: QY(o.r), r: 20, fill: 'none', 'stroke-width': 3, opacity: 0 }, g); o.dot = mk('circle', { class: VARS[o.v].cls, cx: QX(o.c), cy: QY(o.r), r: 14, 'stroke-width': 2.5 }, g); mk('text', { class: 'lb-s', x: QX(o.c), y: QY(o.r), 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = VARS[o.v].n; });
    const multi = q.filter(o => q.filter(p => p.v === o.v).length > 1);
    const R = mul(44);
    let T = 0, runs = 0, broke = 0, bad = null, lastS = sl.value;
    return {
      step(dt) {
        T += dt;
        if (T > 1.1) {
          T = 0; runs++;
          const pb = Math.exp(-1.5 * Number(sl.value));
          bad = R() < pb ? multi[Math.floor(R() * multi.length)] : null;
          if (bad) broke++;
        }
      },
      draw() {
        if (sl.value !== lastS) { lastS = sl.value; runs = 0; broke = 0; }
        q.forEach(o => { op(o.ring, o === bad ? 1 : 0); });
        const st = Number(sl.value);
        setText(r1, '9 qubits stand in for 4 variables, using chains of up to three.');
        const rate = runs ? Math.round(100 * broke / runs) : 0;
        setText(r2, 'Chains broke in ' + rate + '% of runs.' + (st > 2.4 ? ' Chains this strong squeeze the problem’s own couplings.' : st < 0.8 ? ' Chains this weak break often.' : ''));
        out.textContent = st.toFixed(1);
      }
    };
  });

  /* fig-11: schedules */
  addAnim('fig-11', () => {
    const ax = $('a11-ax'), sch = $('a11-sch'), mkr = $('a11-mk'), blur = $('a11-blur'), core = $('a11-core'), r1 = $('a11-r1'), r2 = $('a11-r2'), btns = [0, 1, 2, 3].map(i => $('a11-k' + i));
    const X = t => 60 + 400 * t, Y = s => 200 - 160 * s;
    [0, 0.5, 1].forEach(s => mk('text', { class: 'lb-m', x: 52, y: Y(s), 'text-anchor': 'end', 'dominant-baseline': 'central' }, ax).textContent = s);
    const F = [
      t => t,
      t => t < 0.35 ? t / 0.7 : t < 0.65 ? 0.5 : 0.5 + (t - 0.65) / 0.7,
      t => t < 0.6 ? t : t < 0.63 ? 0.6 + (t - 0.6) / 0.03 * 0.4 : 1,
      t => t < 0.35 ? 1 - (t / 0.35) * 0.55 : t < 0.6 ? 0.45 : t < 0.9 ? 0.45 + (t - 0.6) / 0.3 * 0.55 : 1
    ];
    const TXT = [
      ['Standard anneal', 's rises steadily from 0 to 1.'],
      ['Anneal with a pause', 's holds at 0.5 for a while, giving the state time to relax.'],
      ['Quench', 's races to 1 partway through, freezing the state at that moment.'],
      ['Reverse anneal', 'Starts from a known answer at s = 1, goes back to 0.45 and returns.']
    ];
    let mode = 0, T = 0;
    const draw0 = () => { const a = []; for (let i = 0; i <= 200; i++) { const t = i / 200; a.push([X(t), Y(F[mode](t))]); } sch.setAttribute('d', pathOf(a)); };
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); T = 0; draw0(); }));
    draw0();
    return {
      step(dt) { T += dt; if (T > 5.5) T = 0; },
      draw() {
        const t = clamp(T / 4.6, 0, 1), s = F[mode](t);
        pos(mkr, X(t), Y(s));
        blur.setAttribute('r', (10 + 46 * (1 - s)).toFixed(1)); op(blur, 0.12 + 0.18 * (1 - s));
        core.setAttribute('r', (3 + 7 * s).toFixed(1)); op(core, s);
        setText(r1, TXT[mode][0]); setText(r2, TXT[mode][1]);
      }
    };
  });

  /* fig-12: hybrid solver */
  addAnim('fig-12', () => {
    const g = $('a12-g'), r1 = $('a12-r1'), r2 = $('a12-r2');
    const BOX = [[20, 'your problem', '2 million variables', 'f-panel s-line'], [180, 'classical software', 'splits it into pieces', 'f-panel s-line'], [352, 'quantum processor', 'works on small pieces', 'f-violet-soft s-violet'], [524, 'classical software', 'merges and improves', 'f-panel s-line']];
    BOX.forEach(([x, t1, t2, cls]) => {
      mk('rect', { class: cls, x, y: 60, width: 136, height: 80, rx: 10, 'stroke-width': 1.2 }, g);
      mk('text', { class: 'lb-s', x: x + 68, y: 90, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = t1;
      mk('text', { class: 'lb-xs', x: x + 68, y: 112, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = t2;
    });
    [[156, 180], [316, 352], [488, 524]].forEach(([a, b]) => { mk('line', { class: 's-ink3', x1: a, y1: 100, x2: b - 4, y2: 100, 'stroke-width': 1.5 }, g); mk('path', { class: 'f-ink3', d: `M${b - 2} 100 L${b - 10} 95 L${b - 10} 105 Z` }, g); });
    mk('path', { class: 's-ink3', d: 'M592 140 C592 196 248 196 248 146', fill: 'none', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, g);
    mk('path', { class: 'f-ink3', d: 'M248 142 L243 152 L253 152 Z' }, g);
    mk('text', { class: 'lb-xs', x: 420, y: 194, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = 'next round';
    const pk = [0, 1, 2, 3].map(() => mk('rect', { class: 'f-violet', width: 10, height: 10, rx: 2 }, g));
    const big = mk('rect', { class: 'f-ink3', width: 18, height: 18, rx: 3 }, g);
    let T = 0, round = 1, cost = 1000;
    const CYC = 3.2;
    return {
      step(dt) { T += dt; if (T > CYC) { T = 0; round++; cost = 400 + (cost - 400) * 0.62; } },
      draw() {
        const u = T / CYC;
        if (u < 0.2) { const f = sm(u / 0.2); big.setAttribute('x', lerp(80, 240, f)); big.setAttribute('y', 91); op(big, 1); pk.forEach(p => op(p, 0)); }
        else if (u < 0.75) {
          op(big, 0); const f = sm((u - 0.2) / 0.55);
          pk.forEach((p, i) => { const y0 = 100, y1 = 72 + i * 18, x = f < 0.5 ? lerp(250, 410, f / 0.5) : lerp(410, 580, (f - 0.5) / 0.5), y = f < 0.5 ? lerp(y0, y1, f / 0.5) : lerp(y1, y0, (f - 0.5) / 0.5); p.setAttribute('x', (x - 5).toFixed(1)); p.setAttribute('y', (y - 5).toFixed(1)); op(p, 1); });
        } else {
          pk.forEach(p => op(p, 0)); const f = sm((u - 0.75) / 0.25);
          const x = lerp(592, 248, f), y = 140 + 52 * Math.sin(Math.PI * f) - 6 * f;
          big.setAttribute('x', (x - 9).toFixed(1)); big.setAttribute('y', (y - 9).toFixed(1)); op(big, 1);
        }
        setText(r1, 'Round ' + round + '. Best cost so far ' + Math.round(cost) + '.');
        setText(r2, 'Each round, classical software picks new pieces to send to the quantum processor.');
      }
    };
  });

  /* fig-13: two kinds of speedup */
  addAnim('fig-13', () => {
    const ax = $('a13-ax'), pc = $('a13-c'), pq = $('a13-q'), vl = $('a13-vl'), mc = $('a13-mc'), mq = $('a13-mq'), r1 = $('a13-r1'), r2 = $('a13-r2'), r3 = $('a13-r3'), sl = $('a13-v'), btns = [$('a13-k0'), $('a13-k1')];
    const XN = N => 70 + (N - 100) / 1900 * 390, YL = lg => 230 - (lg + 4) * 27.7;
    [[-4, '0.1 ms'], [-2, '10 ms'], [0, '1 s'], [2, '100 s']].forEach(([lg, l]) => { mk('line', { class: 's-line', x1: 70, y1: YL(lg), x2: 460, y2: YL(lg), 'stroke-width': 1 }, ax); mk('text', { class: 'lb-m', x: 64, y: YL(lg), 'text-anchor': 'end', 'dominant-baseline': 'central' }, ax).textContent = l; });
    [100, 1000, 2000].forEach(N => mk('text', { class: 'lb-m', x: XN(N), y: 244, 'text-anchor': N === 100 ? 'start' : N === 2000 ? 'end' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = fmt(N));
    const tc = N => 1e-3 * Math.pow(10, N / 400);
    const tq = (m, N) => m === 0 ? tc(N) / 30 : 1e-2 * Math.pow(10, N / 700);
    let mode = 0, demo = !reduceMotion, T = 0;
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); }));
    sl.addEventListener('input', () => { demo = false; });
    const curve = fn => { const a = []; for (let N = 100; N <= 2000; N += 20) a.push([XN(N), clamp(YL(Math.log10(fn(N))), 36, 230)]); return pathOf(a); };
    return {
      step(dt) { T += dt; if (demo) sl.value = (0.5 - 0.5 * Math.cos(2 * Math.PI * T / 12)).toFixed(3); },
      draw() {
        pc.setAttribute('d', curve(tc)); pq.setAttribute('d', curve(N => tq(mode, N)));
        const N = 100 + 1900 * Number(sl.value), c = tc(N), qv = tq(mode, N);
        line(vl, XN(N), 36, XN(N), 230); pos(mc, XN(N), clamp(YL(Math.log10(c)), 36, 230)); pos(mq, XN(N), clamp(YL(Math.log10(qv)), 36, 230));
        setText(r1, 'Size ' + fmt(N));
        const ratio = c / qv;
        setText(r2, ratio >= 1 ? 'The annealer is ' + fmt(Number(ratio.toPrecision(2))) + ' times faster.' : 'The classical method is ' + fmt(Number((1 / ratio).toPrecision(2))) + ' times faster.');
        setText(r3, mode === 0 ? 'The lead stays 30 times at every size, and faster classical hardware could close it.' : 'The annealer starts slower, and its lead grows with size.');
      }
    };
  });

  /* fig-14: QAOA layers */
  addAnim('fig-14', () => {
    const top = $('a14-top'), bot = $('a14-bot'), r1 = $('a14-r1'), sl = $('a14-v'), out = $('a14-out');
    const X0 = 40, X1 = 640, Af = t => 1 - t, Bf = t => t;
    const aP = [[X0, 110]], bP = [[X0, 110]];
    for (let i = 0; i <= 100; i++) { const t = i / 100, x = X0 + (X1 - X0) * t; aP.push([x, 110 - 70 * Af(t)]); bP.push([x, 110 - 70 * Bf(t)]); }
    aP.push([X1, 110]); bP.push([X1, 110]);
    mk('path', { class: 'f-heat', d: pathOf(aP) + ' Z', opacity: 0.35 }, top);
    mk('path', { class: 'f-ice', d: pathOf(bP) + ' Z', opacity: 0.35 }, top);
    mk('text', { class: 'lb-xs tc-heat', x: X0 + 6, y: 50, 'dominant-baseline': 'central' }, top).textContent = 'mixing, fading';
    mk('text', { class: 'lb-xs tc-ice', x: X1 - 6, y: 50, 'text-anchor': 'end', 'dominant-baseline': 'central' }, top).textContent = 'problem, growing';
    const cur = mk('line', { class: 's-violet', y1: 34, y2: 112, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, top);
    const cur2 = mk('line', { class: 's-violet', y1: 154, y2: 210, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, top);
    let T = 0, lastP = -1;
    const build = p => {
      while (bot.firstChild) bot.removeChild(bot.firstChild);
      const slot = (X1 - X0) / p;
      for (let k = 0; k < p; k++) {
        const t = (k + 0.5) / p, a = Af(t), b = Bf(t), x = X0 + k * slot, wB = slot * b / (a + b), wA = slot - wB;
        mk('rect', { class: 'f-ice', x: (x + 1).toFixed(1), y: 160, width: Math.max(1, wB - 2).toFixed(1), height: 46, rx: 3, opacity: 0.75 }, bot);
        mk('rect', { class: 'f-heat', x: (x + wB + 1).toFixed(1), y: 160, width: Math.max(1, wA - 2).toFixed(1), height: 46, rx: 3, opacity: 0.75 }, bot);
      }
      mk('text', { class: 'lb-xs', x: X0, y: 220, 'dominant-baseline': 'central' }, bot).textContent = 'each layer, a problem block (blue) then a mixing block (orange)';
    };
    return {
      step(dt) { T += dt; },
      draw() {
        const p = Number(sl.value);
        if (p !== lastP) { lastP = p; build(p); }
        const x = X0 + (X1 - X0) * ((T % 6) / 6);
        line(cur, x, 34, x, 112); line(cur2, x, 154, x, 210);
        setText(r1, p + (p === 1 ? ' layer' : ' layers') + ', each a pair of gate blocks. More layers follow the smooth anneal more closely.');
        out.textContent = p + (p === 1 ? ' layer' : ' layers');
      }
    };
  });

  /* fig-15: paint shop sequencing */
  addAnim('fig-15', () => {
    const cg = $('a15-cars'), r1 = $('a15-r1'), r2 = $('a15-r2'), nb = $('a15-new');
    const CLS = ['f-heat', 'f-ice', 'f-gold', 'f-green'], N = 24, XC = i => 40 + i * 25;
    const R = mul(55);
    let seq = [], cars = [], start = 0, tries = 0, T = 0, swap = null, hold = 0, temp = 1.5;
    const changes = s => { let c = 0; for (let i = 0; i + 1 < s.length; i++) if (s[i] !== s[i + 1]) c++; return c; };
    const shuffle = () => {
      seq = []; for (let i = 0; i < N; i++) seq.push(i % 4);
      for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [seq[i], seq[j]] = [seq[j], seq[i]]; }
      while (cg.firstChild) cg.removeChild(cg.firstChild);
      cars = seq.map((c, i) => ({ c, x: XC(i), el: mk('rect', { class: CLS[c], y: 84, width: 20, height: 40, rx: 5 }, cg) }));
      start = changes(seq); tries = 0; temp = 1.5; hold = 0;
    };
    nb.addEventListener('click', shuffle);
    shuffle();
    return {
      step(dt) {
        T += dt;
        if (hold > 0) { hold -= dt; if (hold <= 0) shuffle(); return; }
        if (swap) { swap.t += dt / 0.28; if (swap.t >= 1) { swap = null; } return; }
        if (T > 0.12) {
          T = 0; tries++; temp = Math.max(0.05, temp * 0.975);
          const i = Math.floor(R() * N), j = clamp(i + 1 + Math.floor(R() * 3) * (R() < 0.5 ? -1 : 1), 0, N - 1);
          if (i === j || seq[i] === seq[j]) return;
          const c0 = changes(seq); [seq[i], seq[j]] = [seq[j], seq[i]]; const c1 = changes(seq);
          if (c1 > c0 && R() > Math.exp((c0 - c1) / temp)) { [seq[i], seq[j]] = [seq[j], seq[i]]; return; }
          const a = cars[i], b = cars[j]; cars[i] = b; cars[j] = a; swap = { a, b, ax: a.x, bx: b.x, t: 0 }; a.tx = XC(j); b.tx = XC(i);
          if (changes(seq) <= 4 || tries > 260) hold = 2.4;
        }
      },
      draw() {
        cars.forEach((c, i) => {
          if (swap && (c === swap.a || c === swap.b)) { const f = sm(clamp(swap.t, 0, 1)); const x0 = c === swap.a ? swap.ax : swap.bx; c.x = lerp(x0, c.tx, f); c.el.setAttribute('y', (84 - 22 * Math.sin(Math.PI * f) * (c === swap.a ? 1 : -1)).toFixed(1)); }
          else { c.x = XC(i); c.el.setAttribute('y', 84); }
          c.el.setAttribute('x', c.x.toFixed(1));
        });
        setText(r1, 'Color changes ' + start + ' → ' + changes(seq));
        setText(r2, 'Swaps tried ' + tries + (hold > 0 ? '. Grouped well enough, so a new line-up comes next.' : ''));
      }
    };
  });

  /* fig-16: annealer and gate-based */
  addAnim('fig-16', () => {
    const L = $('a16-l'), Rg = $('a16-r');
    mk('line', { class: 's-ink3', x1: 40, y1: 150, x2: 310, y2: 150, 'stroke-width': 1 }, L);
    mk('path', { class: 's-heat', d: 'M40 76 C120 90 200 140 310 148', fill: 'none', 'stroke-width': 2.5 }, L);
    mk('path', { class: 's-ice', d: 'M40 148 C140 140 220 100 310 78', fill: 'none', 'stroke-width': 2.5 }, L);
    mk('text', { class: 'lb-xs tc-heat', x: 44, y: 66, 'dominant-baseline': 'central' }, L).textContent = 'transverse field';
    mk('text', { class: 'lb-xs tc-ice', x: 306, y: 66, 'text-anchor': 'end', 'dominant-baseline': 'central' }, L).textContent = 'problem';
    const cur = mk('line', { class: 's-violet', y1: 76, y2: 152, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, L);
    const R = mul(66), qs = [];
    for (let i = 0; i < 9; i++) {
      const x = 120 + 54 * (i % 3), y = 180 + 30 * Math.floor(i / 3);
      qs.push({ x, y, halo: mk('circle', { class: 'f-violet', cx: x, cy: y, r: 13, opacity: 0.2 }, L), dot: mk('circle', { class: 'f-violet', cx: x, cy: y, r: 4 }, L), ar: mk('line', { class: 's-violet', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0 }, L), up: R() < 0.5 });
    }
    const QY = [100, 150, 200];
    QY.forEach((y, i) => { mk('line', { class: 's-ink3', x1: 376, y1: y, x2: 636, y2: y, 'stroke-width': 1.2 }, Rg); mk('text', { class: 'lb-m', x: 368, y, 'text-anchor': 'end', 'dominant-baseline': 'central' }, Rg).textContent = 'q' + (i + 1); });
    const GATES = [[0, 0, 'H'], [1, 0, 'X'], [2, 1, 'H'], [3, 0, '•'], [4, 2, 'Z'], [5, 1, 'H'], [6, 0, 'X'], [7, 2, 'H']];
    const gEl = GATES.map(([k, q, l]) => { const gr = mk('g', {}, Rg); if (l === '•') { mk('line', { class: 's-ink2', x1: 0, y1: QY[0], x2: 0, y2: QY[1], 'stroke-width': 2 }, gr); mk('circle', { class: 'f-ink2', cx: 0, cy: QY[0], r: 5 }, gr); mk('circle', { class: 's-ink2', cx: 0, cy: QY[1], r: 9, fill: 'none', 'stroke-width': 2 }, gr); mk('line', { class: 's-ink2', x1: -9, y1: QY[1], x2: 9, y2: QY[1], 'stroke-width': 2 }, gr); } else { mk('rect', { class: 'f-surface s-ink2', x: -13, y: QY[q] - 13, width: 26, height: 26, rx: 4, 'stroke-width': 1.5 }, gr); mk('text', { class: 'lb-s', x: 0, y: QY[q], 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gr).textContent = l; } return { k, gr }; });
    const meters = QY.map(y => mk('rect', { class: 'f-panel s-ink3', x: 640, y: y - 11, width: 18, height: 22, rx: 3, 'stroke-width': 1.2 }, Rg));
    let T = 0;
    return {
      step(dt) { T += dt; },
      draw() {
        const u = (T % 6) / 6;
        line(cur, 40 + 270 * u, 76, 40 + 270 * u, 152);
        const g = sm(clamp((u - 0.35) / 0.5, 0, 1));
        qs.forEach(q => { q.halo.setAttribute('r', (13 * (1 - g) + 3).toFixed(1)); op(q.halo, 0.25 * (1 - g)); const y2 = q.y + (q.up ? -11 : 11) * g; line(q.ar, q.x, q.y, q.x, y2); op(q.ar, g); });
        if (u < 0.02) qs.forEach(q => { q.up = R() < 0.5; });
        const shift = (T * 40) % 50;
        gEl.forEach(o => { const x = 640 - ((o.k * 50 + shift) % 400) + 10; o.gr.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 0)'); op(o.gr, x < 380 || x > 628 ? 0 : 1); });
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-0": {"steps": [[0, 0], [0, 30], [30, 100], [100, 101]]},
    "fig-1": {"steps": [[2, 2], [7, 46], [64, 105], [124, 177]], "acts": [{"turn": "a1-v", "at": 0, "to": 2, "goal": 10.0}, {"turn": "a1-v", "at": 3, "to": 50, "goal": 30.0}, {"turn": "a1-v", "at": 61, "to": 108, "goal": 60.0}, {"turn": "a1-v", "at": 121, "to": 180, "goal": 100.0}]},
    "fig-2": {"steps": [[0, 0], [63, 236, 2], [240, 480, 2]], "acts": [{"press": "a2-k0", "at": 0}, {"press": "a2-k1", "at": 241}], "careful": 1},
    "fig-3": {"steps": [[0, 0], [13, 140, 2], [260, 261]], "acts": [{"press": "a3-best", "at": 261}]},
    "fig-4": {"steps": [[2, 2], [2, 62], [75, 211, 2], [219, 738, 5]], "acts": [{"turn": "a4-v", "at": 0, "to": 2, "goal": 3.0}, {"turn": "a4-v", "at": 76, "to": 78, "goal": 1.0}, {"turn": "a4-v", "at": 220, "to": 222, "goal": 8.0}]},
    "fig-5": {"steps": [[2, 2], [2, 80], [80, 160], [160, 240]], "acts": [{"turn": "a5-h", "at": 0, "to": 2, "goal": 5.0}, {"turn": "a5-w", "at": 0, "to": 2, "goal": 1.0}, {"turn": "a5-h", "at": 81, "to": 120, "goal": 9.0}, {"turn": "a5-h", "at": 161, "to": 170, "goal": 5.0}, {"turn": "a5-w", "at": 161, "to": 200, "goal": 1.8}]},
    "fig-6": {"steps": [[2, 2], [6, 59], [83, 158]], "acts": [{"turn": "a6-v", "at": 0, "to": 2, "goal": 0.0}, {"turn": "a6-v", "at": 3, "to": 62, "goal": 0.3}, {"turn": "a6-v", "at": 81, "to": 160, "goal": 1.0}]},
    "fig-7": {"steps": [[2, 2], [2, 61], [72, 278, 3], [288, 495, 3]], "acts": [{"turn": "a7-v", "at": 0, "to": 2, "goal": 1.0}, {"turn": "a7-v", "at": 73, "to": 75, "goal": 0.25}, {"turn": "a7-v", "at": 289, "to": 291, "goal": 3.5}]},
    "fig-8": {"steps": [[2, 2], [7, 66], [80, 86], [105, 164]], "acts": [{"press": "a8-k0", "at": 0}, {"turn": "a8-v", "at": 0, "to": 2, "goal": 8.0}, {"turn": "a8-v", "at": 3, "to": 70, "goal": 56.0}, {"press": "a8-k1", "at": 81}, {"turn": "a8-v", "at": 81, "to": 86, "goal": 8.0}, {"turn": "a8-v", "at": 101, "to": 168, "goal": 56.0}]},
    "fig-9": {"steps": [[2, 2], [4, 280, 3], [280, 600, 4], [600, 920, 4]], "acts": [{"turn": "a9-v", "at": 0, "to": 2, "goal": 1.0}, {"turn": "a9-v", "at": 281, "to": 282, "goal": 0.4}, {"turn": "a9-v", "at": 601, "to": 602, "goal": 2.8}], "careful": 1},
    "fig-10": {"steps": [[2, 2], [61, 286, 3], [301, 308, 3]], "acts": [{"turn": "a10-v", "at": 0, "to": 2, "goal": 1.6}, {"turn": "a10-v", "at": 61, "to": 62, "goal": 0.5}, {"turn": "a10-v", "at": 301, "to": 302, "goal": 2.8}], "careful": 1},
    "fig-11": {"steps": [[0, 0], [0, 92], [108, 200], [216, 308], [324, 416]], "acts": [{"press": "a11-k0", "at": 0}, {"press": "a11-k1", "at": 109}, {"press": "a11-k2", "at": 217}, {"press": "a11-k3", "at": 325}]},
    "fig-12": {"steps": [[0, 0], [0, 62], [62, 260, 2]], "careful": 1},
    "fig-13": {"steps": [[2, 2], [5, 68], [80, 88], [103, 166]], "acts": [{"press": "a13-k0", "at": 0}, {"turn": "a13-v", "at": 0, "to": 2, "goal": 0.05}, {"turn": "a13-v", "at": 3, "to": 70, "goal": 0.95}, {"press": "a13-k1", "at": 81}, {"turn": "a13-v", "at": 81, "to": 88, "goal": 0.05}, {"turn": "a13-v", "at": 101, "to": 168, "goal": 0.95}]},
    "fig-14": {"steps": [[2, 2], [2, 80], [80, 160]], "acts": [{"turn": "a14-v", "at": 0, "to": 2, "goal": 2.0}, {"turn": "a14-v", "at": 81, "to": 140, "goal": 9.0}]},
    "fig-15": {"steps": [[0, 0], [2, 120], [122, 480, 3]]},
    "fig-16": {"steps": [[0, 0], [0, 110], [110, 180]], "careful": 1}
  });
})();
