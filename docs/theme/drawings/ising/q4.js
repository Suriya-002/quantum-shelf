// The drawings of lesson Q4, "Finding the lowest energy". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, arrowEl, axes, circ, clamp, clear, line, lineEl, minus, mk, mul, num, op, pathClip, pathEl, pathOf, pos, pressed, rectEl, sciN, setAttr, setText, share, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // ---------- shared drawing for this lesson ----------
  const Q4html = (el, s) => { if (el && el._q4 !== s) { el._q4 = s; el.innerHTML = s; } };
  const Q4sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + String(Math.abs(v));
  const Q4arrowD = r => { const w = r * 0.17, hw = r * 0.46, tip = -r * 0.7, hb = -r * 0.08, tail = r * 0.62; return `M${(-w).toFixed(1)} ${tail.toFixed(1)} L${(-w).toFixed(1)} ${hb.toFixed(1)} L${(-hw).toFixed(1)} ${hb.toFixed(1)} L0 ${tip.toFixed(1)} L${hw.toFixed(1)} ${hb.toFixed(1)} L${w.toFixed(1)} ${hb.toFixed(1)} L${w.toFixed(1)} ${tail.toFixed(1)} Z`; };
  // a spin: a circle with an arrow inside; set(up) or set(up, angle) while it turns over
  const Q4spin = (g, x, y, r) => {
    const gr = mk('g', {}, g);
    const c = circ(gr, 'f-ice-soft s-ice', x, y, r, { 'stroke-width': 2 });
    const a = mk('path', { class: 'f-ice', d: Q4arrowD(r), transform: `translate(${x} ${y})` }, gr);
    return {
      g: gr, c, x, y,
      set(up, ang) {
        const A = ang == null ? (up ? 0 : 180) : ang, m = ((A % 360) + 360) % 360, u = ang == null ? up : (m < 90 || m > 270);
        setAttr(c, 'class', u ? 'f-ice-soft s-ice' : 'f-surface s-ink3');
        setAttr(a, 'class', u ? 'f-ice' : 'f-ink2');
        setAttr(a, 'transform', `translate(${x} ${y}) rotate(${A.toFixed(1)})`);
      }
    };
  };
  // a bond from circle edge to circle edge: green when happy, orange dashed when not
  const Q4bond = (g, p, q, r) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const ln = lineEl(g, 's-green', 3, { x1: (p[0] + ux * r).toFixed(1), y1: (p[1] + uy * r).toFixed(1), x2: (q[0] - ux * r).toFixed(1), y2: (q[1] - uy * r).toFixed(1), 'stroke-linecap': 'round' });
    return { ln, set(h) { setAttr(ln, 'class', h ? 's-green' : 's-heat'); setAttr(ln, 'stroke-dasharray', h ? 'none' : '6 5'); } };
  };
  const Q4badge = (g, x, y, s, r) => { const gr = mk('g', {}, g); circ(gr, 'f-surface s-ink3', x, y, r || 10, { 'stroke-width': 1 }); txt(gr, x, y, s, 'lb-g tc-ink'); return gr; };
  // a pill label with a border
  const Q4pill = (g, w) => {
    const gr = mk('g', {}, g), rc = rectEl(gr, 'f-surface s-gold', 0, 0, w, 20, { rx: 10, 'stroke-width': 1.5 }), t = txt(gr, 0, 0, '', 'lb-m tc-ink');
    return { g: gr, rc, t, set(x, y, s, cls) { setAttr(rc, 'x', (x - w / 2).toFixed(1)); setAttr(rc, 'y', (y - 10).toFixed(1)); setAttr(rc, 'class', 'f-surface ' + (cls || 's-gold')); setAttr(t, 'x', x.toFixed(1)); setAttr(t, 'y', y.toFixed(1)); setText(t, s); } };
  };

  // ---------- the 8-spin network of the main picture (minus-sign form, no fields) ----------
  // spins 1..8: diamond A = 1 left, 2 top, 3 lower middle, 4 right; diamond B = 5 right, 6 upper middle, 7 bottom, 8 left
  const Q4N = {
    P: [[96, 80], [186, 38], [186, 122], [276, 80], [276, 220], [186, 178], [186, 262], [96, 220]],
    B: [[0, 1, 1], [0, 2, 1], [1, 2, -1], [1, 3, -1], [2, 3, -1], [4, 5, 1], [4, 6, 1], [5, 6, -1], [5, 7, 1], [6, 7, 1], [3, 4, 1], [0, 7, -1]],
    NUM: [[-22, -22], [-24, -16], [-22, 18], [22, -22], [22, 22], [-22, -18], [-22, 20], [-22, 22]]
  };
  Q4N.E = s => -Q4N.B.reduce((a, [i, j, J]) => a + J * s[i] * s[j], 0);
  Q4N.L = (s, i) => Q4N.B.reduce((a, [p, q, J]) => a + (p === i ? J * s[q] : q === i ? J * s[p] : 0), 0);
  Q4N.dE = (s, i) => 2 * s[i] * Q4N.L(s, i);
  Q4N.E0 = (() => { let m = Infinity; for (let k = 0; k < 256; k++) { const s = []; for (let i = 0; i < 8; i++) s.push((k >> i) & 1 ? 1 : -1); m = Math.min(m, Q4N.E(s)); } return m; })();   // brute force over all 256 arrangements, gives −8
  const Q4net = g => {
    const R = 15, bg = mk('g', {}, g);
    const bonds = Q4N.B.map(([i, j]) => Q4bond(bg, Q4N.P[i], Q4N.P[j], R + 2));
    Q4N.B.forEach(([i, j, J]) => { const p = Q4N.P[i], q = Q4N.P[j]; Q4badge(bg, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, J > 0 ? '+1' : '−1'); });
    const spins = Q4N.P.map(([x, y]) => Q4spin(g, x, y, R));
    Q4N.P.forEach(([x, y], k) => txt(g, x + Q4N.NUM[k][0], y + Q4N.NUM[k][1], String(k + 1), 'lb-xs tc-ink3'));
    return { spins, bonds, set(s) { bonds.forEach((b, k) => { const [i, j, J] = Q4N.B[k]; b.set(J * s[i] * s[j] > 0); }); spins.forEach((sp, k) => sp.set(s[k] > 0)); } };
  };

  /* fig-Q4-m: simulated annealing on the 8-spin network */
  addAnim('fig-Q4-m', () => {
    const g = $('Q4m-g'), sl = $('Q4m-T'), out = $('Q4m-To'), r1 = $('Q4m-r1'), r2 = $('Q4m-r2');
    const bCool = $('Q4m-cool'), bFreeze = $('Q4m-freeze'), bReset = $('Q4m-reset'), spd = [$('Q4m-slow'), $('Q4m-fast')];
    const net = Q4net(g);
    const ring = circ(g, 's-gold', 0, 0, 21, { fill: 'none', 'stroke-width': 3 });
    const tag = Q4pill(g, 70);
    const TAG = [[42, 80], [238, 24], [236, 140], [338, 80], [322, 188], [236, 160], [238, 278], [42, 220]];
    // the chart: energy after every try, and the temperature under it
    const X0 = 400, X1 = 668, WIN = 300, XS = k => X0 + k * (X1 - X0) / WIN;
    const EY = e => 34 + (4 - e) * 154 / 13, TY = t => 246 - t * 10;
    [4, 0, -4].forEach(e => lineEl(g, 's-line', 1, { x1: X0, y1: EY(e), x2: X1, y2: EY(e) }));
    lineEl(g, 's-ink3', 1, { x1: X0, y1: 30, x2: X0, y2: 190 });
    [[4, '+4'], [0, '0'], [-4, '−4'], [-8, '−8']].forEach(([e, l]) => txt(g, X0 - 7, EY(e), l, 'lb-m', 'end'));
    lineEl(g, 's-green', 1.6, { x1: X0, y1: EY(Q4N.E0), x2: X1, y2: EY(Q4N.E0), 'stroke-dasharray': '6 4' });
    txt(g, X0 + 4, EY(Q4N.E0) + 11, 'lowest possible ' + Q4sg(Q4N.E0), 'lb-xs tc-green', 'start');
    txt(g, X0, 16, 'energy after each try', 'lb-xs', 'start');
    const eNow = txt(g, X1, 16, '', 'lb-m tc-gold', 'end');
    rectEl(g, 'track', X0, TY(4), X1 - X0, TY(0) - TY(4));
    txt(g, X0 - 7, TY(4), 'T = 4', 'lb-m tc-heat', 'end'); txt(g, X0 - 7, TY(0), 'T = 0', 'lb-m tc-heat', 'end');
    const tNow = txt(g, X1, 198, '', 'lb-xs tc-heat', 'end');
    const xt = [0, 100, 200, 300].map(k => txt(g, XS(k), 259, String(k), 'lb-m'));
    txt(g, (X0 + X1) / 2, 280, 'tries', 'lb-xs');
    const ePath = pathEl(g, 's-gold', 2), tPath = pathEl(g, 's-heat', 1.6), eDot = circ(g, 'f-gold', X0, EY(0), 3.5);
    // the search
    const R = mul(4), s = [1, -1, -1, -1, -1, -1, -1, 1];
    let E = Q4N.E(s), T = 3, cooling = false, coolK = 0, fast = false, n = 0, nAcc = 0, cur = null, acc = 0, done = false;
    let demo = !reduceMotion, dph = 0, dHold = 0;
    const tr = []; let k0 = 0;
    const restart = () => { tr.length = 0; k0 = 0; n = 0; nAcc = 0; cur = null; acc = 0; tr.push({ e: E, t: T }); };
    const scramble = () => { for (let i = 0; i < 8; i++) s[i] = R() < 0.5 ? 1 : -1; E = Q4N.E(s); };
    const setFast = f => { fast = f; pressed(spd, f ? 1 : 0); };
    const setT = v => { T = v; sl.value = String(Math.round(v * 20) / 20); };
    const startCool = () => { cooling = true; coolK = 0; done = false; setT(3); setFast(true); restart(); };
    restart();
    const newTry = () => {
      const i = Math.floor(R() * 8), d = Q4N.dE(s, i);
      const P = d <= 0 ? 1 : T > 0 ? Math.exp(-d / T) : 0;
      const r = d > 0 ? R() : null;
      cur = { i, d, P, r, ok: d <= 0 || r < P, t: 0, done: false, T };   // rule (13); every spin has 3 bonds, so ΔE is ±2 or ±6, never 0
    };
    const apply = () => {
      if (!cur || cur.done) return;
      cur.done = true; n++;
      if (cur.ok) { s[cur.i] = -s[cur.i]; E += cur.d; nAcc++; }
      if (cooling) { coolK++; setT(T * 0.9887); if (coolK >= 300) { cooling = false; done = true; } }
      tr.push({ e: E, t: T });
      if (tr.length > WIN + 1) { tr.shift(); k0++; }
    };
    const stopDemo = () => { demo = false; };
    sl.addEventListener('input', () => { stopDemo(); cooling = false; done = false; T = Number(sl.value); });
    bCool.addEventListener('click', () => { stopDemo(); startCool(); });
    bFreeze.addEventListener('click', () => { stopDemo(); cooling = false; done = false; setT(0); });
    bReset.addEventListener('click', () => { stopDemo(); cooling = false; done = false; scramble(); restart(); });
    spd.forEach((b, k) => b.addEventListener('click', () => { stopDemo(); setFast(k === 1); }));
    const per = () => fast ? 1 / 14 : 0.75;
    return {
      step(dt) {
        if (demo) {
          if (dph === 0 && n >= 6) { dph = 1; startCool(); }
          else if (dph === 1 && done) { dph = 2; dHold = 0; }
          else if (dph === 2) { dHold += dt; if (dHold > 5) { dph = 0; done = false; scramble(); setT(3); setFast(false); restart(); } }
        }
        if (dph === 2 && demo) return;
        const p = per();
        if (cur && !cur.done) { cur.t += dt; if (fast || cur.t >= p * 0.5) apply(); }
        else if (cur) cur.t += dt;
        acc += dt;
        while (acc >= p) { acc -= p; if (cur && !cur.done) apply(); newTry(); if (fast) apply(); }
      },
      draw() {
        const p = per(), u = cur ? cur.t / p : 1;
        setText(out, T.toFixed(2));
        net.bonds.forEach((b, k) => { const [i, j, J] = Q4N.B[k]; b.set(J * s[i] * s[j] > 0); });
        net.spins.forEach((sp, k) => {
          let ang = null;
          if (!fast && cur && cur.i === k && cur.ok && cur.done && u < 0.85) { const f = sm((u - 0.5) / 0.32); ang = (s[k] > 0 ? 180 : 0) + 180 * f; }
          sp.set(s[k] > 0, ang);
        });
        const showTry = cur && (fast || u < 1.6);
        show(ring, !!showTry); show(tag.g, !!showTry);
        if (cur) {
          const [x, y] = Q4N.P[cur.i], decided = fast || u >= 0.3;
          pos(ring, x, y); setAttr(ring, 'class', !decided ? 's-gold' : cur.ok ? 's-green' : 's-heat');
          tag.set(TAG[cur.i][0], TAG[cur.i][1], 'ΔE ' + Q4sg(cur.d) + (decided ? (cur.ok ? ' ✔' : ' ✗') : ''), !decided ? 's-gold' : cur.ok ? 's-green' : 's-heat');
        }
        // chart
        const ep = [], tp = [];
        tr.forEach((q, k) => { const x = XS(k); if (k > 0) { ep.push([x, EY(tr[k - 1].e)]); tp.push([x, TY(tr[k - 1].t)]); } ep.push([x, EY(q.e)]); tp.push([x, TY(q.t)]); });
        ePath.setAttribute('d', pathClip(ep, 30, 190)); tPath.setAttribute('d', pathOf(tp));
        const last = tr[tr.length - 1];
        pos(eDot, XS(tr.length - 1), clamp(EY(last.e), 30, 190));
        xt.forEach((t, k) => setText(t, String(k0 + 100 * k)));
        setText(eNow, 'E now ' + Q4sg(E)); setText(tNow, 'temperature T = ' + T.toFixed(2));
        // readouts
        const atE0 = E === Q4N.E0, stuck = T === 0 && s.every((v, i) => Q4N.dE(s, i) > 0);
        let a;
        if (cooling) a = 'Cooling slowly, try ' + coolK + ' of 300. T is multiplied by 0.9887 after every try, now T = ' + T.toFixed(2) + '.';
        else if (done) a = atE0 ? 'Cooling done at T = ' + T.toFixed(2) + '. The search settled at ' + Q4sg(E) + ', the lowest possible.' : 'Cooling done at T = ' + T.toFixed(2) + '. The search froze at ' + Q4sg(E) + ', a trap. Press Cool slowly to try again.';
        else if (stuck) a = atE0 ? 'Frozen at E = ' + Q4sg(E) + ', the lowest possible. Every flip from here climbs.' : 'Stuck at E = ' + Q4sg(E) + '. Every flip from here climbs, and at T = 0 no climb is taken.';
        else if (fast) a = 'Trying 14 flips a second at T = ' + T.toFixed(2) + '. Press Slow to watch one try at a time.';
        else if (!cur) a = 'Each try picks one spin at random and works out its ΔE.';
        else if (cur.d < 0) a = 'Spin ' + (cur.i + 1) + ', ΔE = ' + Q4sg(cur.d) + ', downhill, so it is always accepted.';
        else if (cur.T === 0) a = 'Spin ' + (cur.i + 1) + ', ΔE = ' + Q4sg(cur.d) + ', uphill. At T = 0 a climb is never accepted.';
        else a = 'Spin ' + (cur.i + 1) + ', ΔE = ' + Q4sg(cur.d) + ', uphill. Chance e<sup>−' + cur.d + '/' + cur.T.toFixed(2) + '</sup> = ' + num(cur.P, 3) + ', roll ' + cur.r.toFixed(2) + ', so ' + (cur.ok ? 'accepted.' : 'refused.');
        Q4html(r1, a);
        let b = 'Energy now ' + Q4sg(E) + (atE0 ? ', the lowest possible' : '') + '. The lowest possible is ' + Q4sg(Q4N.E0) + ', found by checking all 256 arrangements. Accepted ' + nAcc + ' of ' + n + ' tries.';
        if (stuck && !atE0) b = 'This is a trap, 4 above the lowest possible ' + Q4sg(Q4N.E0) + '. Press Cool slowly to anneal from here.';
        setText(r2, b);
      }
    };
  });

  /* fig-Q4-s2: the landscape of the 3-spin chain */
  addAnim('fig-Q4-s2', () => {
    const g = $('Q4s2-g'), r1 = $('Q4s2-r1'), r2 = $('Q4s2-r2');
    const S = stager('Q4s2', 5, [4.2, 5.2, 5.2, 4.6, 5]);
    const Y = { 2: 52, 0: 140, '-2': 228 };
    lineEl(g, 's-ink3', 1, { x1: 46, y1: 34, x2: 46, y2: 246 });
    [[2, '+2'], [0, '0'], [-2, '−2']].forEach(([e, l]) => { txt(g, 38, Y[e], l, 'lb-m', 'end'); lineEl(g, 's-line', 1, { x1: 50, y1: Y[e], x2: 650, y2: Y[e], 'stroke-dasharray': '2 5' }); });
    txt(g, 46, 18, 'energy E', 'lb-xs', 'start');
    const PL = { '↓↑↓': [240, 2], '↑↓↑': [450, 2], '↓↑↑': [110, 0], '↑↑↓': [270, 0], '↑↓↓': [420, 0], '↓↓↑': [580, 0], '↑↑↑': [190, -2], '↓↓↓': [500, -2] };
    const at = k => [PL[k][0], Y[PL[k][1]]];
    const LINKS = [['↑↓↑', '↓↓↑'], ['↑↓↑', '↑↑↑'], ['↑↓↑', '↑↓↓'], ['↓↑↓', '↑↑↓'], ['↓↑↓', '↓↓↓'], ['↓↑↓', '↓↑↑'], ['↑↑↑', '↓↑↑'], ['↑↑↑', '↑↑↓'], ['↓↓↓', '↑↓↓'], ['↓↓↓', '↓↓↑'], ['↑↑↓', '↑↓↓'], ['↓↑↑', '↓↓↑']];
    const lg = mk('g', {}, g);
    const links = LINKS.map(([a, b]) => {
      const [x1, y1] = at(a), [x2, y2] = at(b);
      const d = (y1 === y2 && Math.abs(x2 - x1) > 300) ? `M${x1} ${y1 + 15} Q${(x1 + x2) / 2} ${y1 + 62} ${x2} ${y2 + 15}` : `M${x1} ${y1} L${x2} ${y2}`;
      return { a, b, p: mk('path', { class: 's-dot', fill: 'none', 'stroke-width': 1.5, d }, lg) };
    });
    const cards = {};
    Object.keys(PL).forEach(k => {
      const [x, y] = at(k), gr = mk('g', {}, g);
      const rc = rectEl(gr, 'f-surface s-ink3', x - 30, y - 14, 60, 28, { rx: 8, 'stroke-width': 1.2 });
      txt(gr, x, y, k, 'lb-s');
      cards[k] = { gr, rc };
    });
    const hl = mk('g', {}, g);
    const STEP = {
      1: ['↑↓↑', [['↓↓↑', 'flip 1 · −2', 612, 114], ['↑↑↑', 'flip 2 · −4', 190, 254], ['↑↓↓', 'flip 3 · −2', 372, 166]]],
      2: ['↑↑↓', [['↓↑↓', 'flip 1 · +2', 180, 30], ['↑↓↓', 'flip 2 · 0', 430, 168], ['↑↑↑', 'flip 3 · −2', 190, 254]]]
    };
    const R1 = ['The 8 arrangements of the chain, each at the height of its energy.', '↑↓↑ has 3 neighbors, one for each spin you can flip.', 'From ↑↑↓ at 0, flip 1 climbs by 2. Flip 3 drops by 2.', 'All 12 links. Every place has exactly 3 neighbors.', 'The two lowest places, ↑↑↑ and ↓↓↓, are the ground states.'];
    const R2 = ['Two sit at +2 and two sit at −2. The other four sit at 0.', 'Every one of its steps goes down. Flip 2 is the steepest, ΔE = −4.', 'Flip 2 leads to ↑↓↓, which is also at 0, so ΔE = 0 there.', '8 places × 3 neighbors ÷ 2 = 12 links, since each link has two ends.', 'On this small map every downhill walk ends in one of them, so greedy can’t get trapped here.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        links.forEach(L => { op(L.p, k === 3 || k === 4 ? (k === 3 ? e : 0.6) : 0.18); setAttr(L.p, 'class', 's-dot'); setAttr(L.p, 'stroke-width', 1.5); });
        clear(hl);
        Object.keys(cards).forEach(c => setAttr(cards[c].rc, 'class', 'f-surface s-ink3'));
        if (STEP[k]) {
          const [from, nb] = STEP[k];
          setAttr(cards[from].rc, 'class', 'f-gold-soft s-gold');
          nb.forEach(([to, lab, lx, ly], j) => {
            const L = links.find(q => (q.a === from && q.b === to) || (q.b === from && q.a === to));
            const f = sm(S.t * 1.4 - j * 0.55);
            setAttr(L.p, 'class', 's-gold'); setAttr(L.p, 'stroke-width', 2.6); op(L.p, f);
            const y1 = at(from)[1], y2 = at(to)[1], up = y2 < y1, lvl = y2 === y1;
            const t = txt(hl, lx, ly, lab, 'lb-xs ' + (up ? 'tc-heat' : lvl ? 'tc-ink' : 'tc-green'));
            op(t, f);
          });
        }
        if (k === 4) ['↑↑↑', '↓↓↓'].forEach(c => setAttr(cards[c].rc, 'class', 'f-green-soft s-green'));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q4-s6: greedy on the 8-spin network gets stuck at −4 */
  addAnim('fig-Q4-s6', () => {
    const g = $('Q4s6-g'), r1 = $('Q4s6-r1'), r2 = $('Q4s6-r2');
    const S = stager('Q4s6', 6, [4.6, 4.6, 4.6, 4.6, 5, 5.4]);
    const net = Q4net(g);
    const LAB = [[52, 80], [222, 24], [216, 130], [306, 80], [306, 220], [216, 170], [222, 278], [52, 220]];
    const labs = LAB.map(([x, y]) => txt(g, x, y, '', 'lb-m'));
    const ring = circ(g, 's-gold', 0, 0, 21, { fill: 'none', 'stroke-width': 3 });
    // states along the greedy path, from the numbers script
    const ST = [[1, -1, -1, -1, -1, -1, -1, 1], [-1, -1, -1, -1, -1, -1, -1, 1], [-1, 1, -1, -1, -1, -1, -1, 1], [-1, 1, -1, -1, -1, 1, -1, 1]];
    const FL = [0, 1, 5];   // spins flipped, 0-based
    // right: the energy after each flip
    const X0 = 420, X1 = 650, EY = e => 40 + (7 - e) * 13;
    lineEl(g, 's-ink3', 1, { x1: X0, y1: EY(7), x2: X0, y2: EY(-9) });
    [[6, '+6'], [0, '0'], [-4, '−4'], [-8, '−8']].forEach(([e, l]) => { txt(g, X0 - 7, EY(e), l, 'lb-m', 'end'); lineEl(g, 's-line', 1, { x1: X0, y1: EY(e), x2: X1, y2: EY(e) }); });
    lineEl(g, 's-green', 1.6, { x1: X0, y1: EY(-8), x2: X1, y2: EY(-8), 'stroke-dasharray': '6 4' });
    txt(g, X1, EY(-8) + 12, 'lowest possible −8', 'lb-xs tc-green', 'end');
    txt(g, X0, 22, 'energy after each greedy flip', 'lb-xs', 'start');
    const XS = k => X0 + 30 + k * 62;
    const stair = pathEl(g, 's-gold', 2.4), dots = [0, 1, 2, 3].map(k => circ(g, 'f-gold', XS(k), EY(6), 4.5));
    const EL = [6, 0, -2, -4];
    const elab = [0, 1, 2, 3].map(k => txt(g, XS(k) + 9, EY(EL[k]) - 11, Q4sg(EL[k]), 'lb-m tc-gold', 'start'));
    const flab = [1, 2, 3].map(k => txt(g, (XS(k - 1) + XS(k)) / 2, 268, 'flip ' + (FL[k - 1] + 1), 'lb-xs'));
    const stuck = txt(g, XS(3), EY(-4) + 22, 'stuck', 'lb-s tc-heat');
    const R1 = ['Start at ↑↓↓↓↓↓↓↑ with E = +6.', 'Flip spin 1, ΔE = −6. Now E = 0.', 'Flip spin 2, ΔE = −2. Now E = −2.', 'Flip spin 6, ΔE = −2. Now E = −4.', 'Every spin now has ΔE = +2. No step goes down, so greedy stops.', 'The lowest possible is −8, at ↑↑↑↓↓↓↓↓, but every way there climbs first.'];
    const R2 = ['Each spin shows its ΔE. Four of them are −6, the steepest way down. Spin 1 is the lowest-numbered of those.', 'Six spins now have ΔE = −2. The tie goes to the lowest-numbered, spin 2.', 'Three spins still have ΔE = −2. Spin 6 is the lowest-numbered, so it goes first.', 'The energy fell 6 + 2 + 2 = 10 in three flips.', 'This place is a local minimum. Four bonds are unhappy, the orange dashed ones.', 'Greedy is trapped 4 above the ground state. Only a step uphill can get it out.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, si = Math.min(k, 3), s = ST[si];
        net.bonds.forEach((b, j) => { const [p, q, J] = Q4N.B[j]; b.set(J * s[p] * s[q] > 0); });
        net.spins.forEach((sp, j) => {
          let ang = null;
          if (k >= 1 && k <= 3 && j === FL[k - 1]) { const f = S.e(1.2); ang = (s[j] > 0 ? 180 : 0) + 180 * f; if (f >= 1) ang = null; }
          sp.set(s[j] > 0, ang);
        });
        labs.forEach((t, j) => { const d = Q4N.dE(s, j); setText(t, Q4sg(d)); setAttr(t, 'class', 'lb-m ' + (d < 0 ? 'tc-green' : 'tc-heat')); op(t, k >= 1 && k <= 3 ? S.e(1.8) : 1); });
        show(ring, k >= 1 && k <= 3);
        if (k >= 1 && k <= 3) { const [x, y] = Q4N.P[FL[k - 1]]; pos(ring, x, y); }
        const shown = Math.min(k, 3);
        const pts = [];
        for (let j = 0; j <= shown; j++) { if (j > 0) pts.push([XS(j), EY(EL[j - 1])]); pts.push([XS(j), EY(EL[j])]); }
        stair.setAttribute('d', pathOf(pts));
        dots.forEach((d, j) => { show(d, j <= shown); pos(d, XS(j), EY(EL[j])); });
        elab.forEach((t, j) => show(t, j <= shown));
        flab.forEach((t, j) => show(t, j < shown));
        show(stuck, k >= 4);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q4-s9: two places, a steady crowd, equal traffic */
  addAnim('fig-Q4-s9', () => {
    const g = $('Q4s9-g'), r1 = $('Q4s9-r1'), r2 = $('Q4s9-r2');
    const S = stager('Q4s9', 5, [4.6, 4.6, 5, 5.4, 5.6]);
    // A low on the left, B high on the right
    const AY = 214, BY = 112;
    rectEl(g, 'f-ink3', 60, AY, 230, 6, { rx: 3 }); rectEl(g, 'f-ink3', 390, BY, 230, 6, { rx: 3 });
    txt(g, 175, AY + 22, 'place A · energy E', 'lb-xs');
    txt(g, 505, BY + 22, 'place B · energy E + 1', 'lb-xs');
    const dg = mk('g', {}, g);
    const dotsA = [], dotsB = [];
    for (let i = 0; i < 125; i++) dotsA.push(circ(dg, 'f-violet', 72 + (i % 25) * 8.6, AY - 7 - Math.floor(i / 25) * 8.6, 3));
    for (let i = 0; i < 46; i++) dotsB.push(circ(dg, 'f-violet', 402 + (i % 23) * 9.2, BY - 7 - Math.floor(i / 23) * 8.6, 3));
    const nA = txt(g, 175, AY - 62, '1,000 copies', 'lb-s'), nB = txt(g, 505, BY - 34, '368 copies', 'lb-s');
    const key = txt(g, 640, 254, 'one dot = 8 copies', 'lb-xs', 'end');
    const up = arrowEl(g, 'heat', 2.4, 10), dn = arrowEl(g, 'green', 2.4, 10);
    const upL = txt(g, 318, 118, '', 'lb-xs tc-heat', 'end'), dnL = txt(g, 362, 196, '', 'lb-xs tc-green', 'start');
    const mv = mk('g', {}, g), mvU = [], mvD = [];
    for (let i = 0; i < 4; i++) { mvU.push(circ(mv, 'f-violet', 0, 0, 3.4)); mvD.push(circ(mv, 'f-violet', 0, 0, 3.4)); }
    const eq = txt(g, 340, 30, '', 'lb-s');
    const R1 = ['Two neighbor places at T = 1. A is low, and B is higher by ΔE = 1.', 'A steady crowd of copies, 1,000 at A and 368 at B.', 'Every drop from B is accepted, so 368 × 1 = 368 copies drop each round.', 'For a steady crowd, 368 copies must climb each round, so 1,000 × p<sub>up</sub> = 368.', 'Both flows are 368, and p<sub>up</sub> = 0.368 = e<sup>−1</sup> = e<sup>−ΔE/T</sup>.'];
    const R2 = ['Boltzmann’s rule says B is visited 0.368 times as often as A.', 'That is the ratio 368 ÷ 1,000 = 0.368 from Boltzmann’s rule.', 'A step down is always taken, p<sub>down</sub> = 1.', 'So p<sub>up</sub> = 368 ÷ 1,000 = 0.368.', 'Equal traffic both ways keeps both crowds the same size, round after round.'];
    const EQ = ['visits to B ÷ visits to A = e⁻¹ = 0.368', '1,000 copies at A · 368 copies at B', 'drops per round = 368 × 1 = 368', 'climbs per round = 1,000 × chance up = 368', 'chance up = 368 ÷ 1,000 = 0.368 = e⁻¹'];
    let t = 0;
    return {
      step(dt) { t += dt; S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        op(dg, k >= 1 ? (k === 1 ? e : 1) : 0.15); op(nA, k >= 1 ? 1 : 0); op(nB, k >= 1 ? 1 : 0); op(key, k >= 1 ? 1 : 0);
        const showD = k >= 2, showU = k >= 3;
        show(dn.g, showD); show(dnL, showD); show(up.g, showU); show(upL, showU);
        if (showU) up.set(296, 196, 384, 124);
        if (showD) dn.set(384, 140, 296, 212);
        setText(upL, k >= 3 ? 'climbs 1,000 × 0.368 = 368' : '');
        setText(dnL, k >= 2 ? 'drops 368 × 1 = 368' : '');
        mvU.forEach((d, i) => { const f = ((t * 0.5 + i / 4) % 1); show(d, showU); if (showU) pos(d, 300 + 80 * f, 192 - 64 * f); });
        mvD.forEach((d, i) => { const f = ((t * 0.5 + i / 4) % 1); show(d, showD); if (showD) pos(d, 380 - 80 * f, 144 + 64 * f); });
        setText(eq, EQ[k]);
        Q4html(r1, R1[k]); Q4html(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q4-s12: chance of accepting a step against ΔE, for T = 1 and T = 0.25 */
  addAnim('fig-Q4-s12', () => {
    const g = $('Q4s12-g'), sl = $('Q4s12-d'), out = $('Q4s12-do'), r1 = $('Q4s12-r1'), r2 = $('Q4s12-r2');
    const X = d => 90 + (d + 2) / 8 * 550, Y = p => 222 - p * 180;
    axes(g, { x0: 90, x1: 640, y0: Y(0), y1: Y(1) - 14, X, Y, xt: [[-2, '−2'], [0, '0'], [2, '+2'], [4, '+4'], [6, '+6']], yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'ΔE of the step · below 0 is downhill', xly: 258, yl: 'chance of accepting' });
    lineEl(g, 's-line', 1, { x1: X(0), y1: Y(0), x2: X(0), y2: Y(1) });
    const P = (d, T) => d <= 0 ? 1 : Math.exp(-d / T);
    const curve = T => { const pts = []; for (let d = -2; d <= 6.001; d += 0.02) pts.push([X(d), Y(P(d, T))]); return pathOf(pts); };
    mk('path', { class: 's-ice', fill: 'none', 'stroke-width': 2.6, d: curve(0.25) }, g);
    mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 2.6, 'stroke-dasharray': '7 4', d: curve(1) }, g);
    lineEl(g, 's-heat', 2.6, { x1: 500, y1: 52, x2: 530, y2: 52, 'stroke-dasharray': '7 4' }); txt(g, 538, 52, 'T = 1, warm', 'lb-s tc-heat', 'start');
    lineEl(g, 's-ice', 2.6, { x1: 500, y1: 74, x2: 530, y2: 74 }); txt(g, 538, 74, 'T = 0.25, cold', 'lb-s tc-ice', 'start');
    const vl = lineEl(g, 's-ink2', 1, { 'stroke-dasharray': '3 3' });
    const dH = circ(g, 'f-heat', 0, 0, 5.5), dC = circ(g, 'f-ice', 0, 0, 5.5);
    const lH = txt(g, 0, 0, '', 'lb-m tc-heat', 'start'), lC = txt(g, 0, 0, '', 'lb-m tc-ice', 'start');
    const demoList = [1, 2, 0, 3, -1, 0.5, 4, 1.5];
    let demo = !reduceMotion, di = 0, dd = 0;
    sl.addEventListener('input', () => { demo = false; });
    const f3 = v => v >= 0.01 ? v.toFixed(3) : v >= 1e-5 ? String(Number(v.toPrecision(3))) : sciN(v, 2);
    return {
      step(dt) { if (demo) { dd += dt; if (dd > 3.4) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } } },
      draw() {
        const d = Number(sl.value), ph = P(d, 1), pc = P(d, 0.25);
        setText(out, d > 0 ? '+' + d : d < 0 ? '−' + Math.abs(d) : '0');
        line(vl, X(d), Y(0), X(d), Y(1) - 6);
        pos(dH, X(d), Y(ph)); pos(dC, X(d), Y(pc));
        // warm value above and to the right of its dot, cold value low on the left, where no curve runs
        const far = d > 4.2;
        setAttr(lH, 'text-anchor', far ? 'end' : 'start'); setAttr(lC, 'text-anchor', 'end');
        lH.setAttribute('x', (X(d) + (far ? -10 : 10)).toFixed(1)); lH.setAttribute('y', (Y(ph) - (far ? 28 : 12)).toFixed(1));
        lC.setAttribute('x', (X(d) - 10).toFixed(1)); lC.setAttribute('y', (pc < 0.3 ? Y(0) - 12 : Y(pc) + 14).toFixed(1));
        setText(lH, d <= 0 ? '' : f3(ph)); setText(lC, d <= 0 ? '' : f3(pc));
        if (d <= 0) {
          setText(r1, d === 0 ? 'A level step, ΔE = 0.' : 'A step down, ΔE = −' + Math.abs(d) + '.');
          Q4html(r2, 'At every temperature the chance is 1, so it is always accepted.');
        } else {
          setText(r1, 'A climb of ΔE = +' + d + '.');
          Q4html(r2, 'At T = 1 the chance is e<sup>−' + d + '</sup> = ' + f3(ph) + '. At T = 0.25 it is e<sup>−' + d + '/0.25</sup> = e<sup>−' + (4 * d) + '</sup> = ' + f3(pc) + '.');
        }
      }
    };
  });

  /* fig-Q4-s13: a random roll lands in the yes zone P of the time */
  addAnim('fig-Q4-s13', () => {
    const g = $('Q4s13-g'), r1 = $('Q4s13-r1'), r2 = $('Q4s13-r2');
    const S = stager('Q4s13', 4, [4.6, 5, 6, 6.4]);
    const X = v => 60 + v * 560, LY = 132, P = Math.exp(-1);
    rectEl(g, 'f-violet-soft', X(0), LY - 70, X(P) - X(0), 70);
    lineEl(g, 's-ink3', 1.4, { x1: X(0), y1: LY, x2: X(1), y2: LY });
    [[0, '0'], [P, '0.368'], [1, '1']].forEach(([v, l]) => { lineEl(g, 's-ink3', 1.2, { x1: X(v), y1: LY, x2: X(v), y2: LY + 6 }); txt(g, X(v), LY + 18, l, 'lb-m'); });
    txt(g, (X(0) + X(P)) / 2, LY - 82, 'yes zone · roll below 0.368', 'lb-xs tc-violet');
    txt(g, (X(P) + X(1)) / 2, LY - 82, 'no zone', 'lb-xs');
    txt(g, 340, LY + 44, 'random number r from 0 to 1', 'lb-xs');
    const R = mul(2), rs = []; for (let i = 0; i < 100; i++) rs.push(R());
    const dots = rs.map((r, i) => circ(g, r < P ? 'f-violet' : 'f-dot', X(r), LY - 8 - (i % 7) * 8.4, 3.4));
    const cnt = txt(g, 340, 192, '', 'lb-s');
    const NN = [0, 10, 50, 100];
    const R1 = ['The yes zone runs from 0 to 0.368.', '10 rolls, and 4 land in the yes zone.', '50 rolls, and 21 land in the yes zone.', '100 rolls, and 37 land in the yes zone.'];
    const R2 = ['It is 0.368 of the whole line, so a random roll lands in it 0.368 of the time.', 'Few rolls give a rough count. 4 of 10 is 0.4.', '21 of 50 is 0.42. The count wobbles.', '37 of 100 is 0.37, close to 0.368. More rolls get closer.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, prev = k > 0 ? NN[k - 1] : 0, now = NN[k];
        const m = k === 0 ? 0 : Math.round(prev + (now - prev) * S.e(2.6));
        dots.forEach((d, i) => show(d, i < m));
        let yes = 0; for (let i = 0; i < m; i++) if (rs[i] < P) yes++;
        setText(cnt, m ? yes + ' of ' + m + ' rolls in the yes zone' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q4-s15: share of time at each energy level of the 8-spin network */
  addAnim('fig-Q4-s15', () => {
    const g = $('Q4s15-g'), sl = $('Q4s15-T'), out = $('Q4s15-To'), r1 = $('Q4s15-r1'), r2 = $('Q4s15-r2');
    // how many of the 256 arrangements sit at each energy, by brute force
    const cnt = {};
    for (let k = 0; k < 256; k++) { const s = []; for (let i = 0; i < 8; i++) s.push((k >> i) & 1 ? 1 : -1); const e = Q4N.E(s); cnt[e] = (cnt[e] || 0) + 1; }
    const LV = []; for (let e = -8; e <= 12; e += 2) LV.push(e);
    const X = j => 100 + j * 54, BW = 34, Y0 = 214, H = 160;
    [0.25, 0.5, 0.75, 1].forEach(v => { lineEl(g, 's-line', 1, { x1: 70, y1: Y0 - H * v, x2: 650, y2: Y0 - H * v, 'stroke-dasharray': '2 5' }); txt(g, 62, Y0 - H * v, (100 * v) + '%', 'lb-m', 'end'); });
    lineEl(g, 's-ink3', 1, { x1: 70, y1: Y0, x2: 650, y2: Y0 });
    txt(g, 70, 22, 'share of time at each energy level', 'lb-xs', 'start');
    txt(g, 650, 22, 'under each bar · its E and ×count', 'lb-xs', 'end');
    const bars = LV.map((e, j) => {
      txt(g, X(j), Y0 + 14, Q4sg(e), 'lb-m');
      txt(g, X(j), Y0 + 30, '×' + (cnt[e] || 0), 'lb-xs tc-ink3');
      return { e, n: cnt[e] || 0, r: rectEl(g, e === Q4N.E0 ? 'f-green' : 'f-violet', X(j) - BW / 2, Y0, BW, 0, { rx: 2 }), t: txt(g, X(j), Y0 - 10, '', 'lb-m') };
    });
    const demoList = [1, 2, 3, 5, 3, 1.5, 1, 0.5, 0.25];
    let demo = !reduceMotion, di = 0, dd = 0;
    sl.addEventListener('input', () => { demo = false; });
    const pct = v => (100 * v >= 10 ? (100 * v).toFixed(0) : (100 * v).toFixed(1)) + '%';
    return {
      step(dt) { if (demo) { dd += dt; if (dd > 3) { dd = 0; di = (di + 1) % demoList.length; sl.value = String(demoList[di]); } } },
      draw() {
        const T = Number(sl.value);
        setText(out, T.toFixed(2));
        const w = bars.map(b => b.n * Math.exp(-(b.e - Q4N.E0) / T)), Z = w.reduce((a, v) => a + v, 0);
        bars.forEach((b, j) => {
          const sh = w[j] / Z, h = Math.max(0, H * sh);
          setAttr(b.r, 'y', (Y0 - h).toFixed(1)); setAttr(b.r, 'height', h.toFixed(1));
          setText(b.t, sh >= 0.0005 ? pct(sh) : '');
          setAttr(b.t, 'y', (Y0 - h - 10).toFixed(1));
        });
        const g0 = w[0] / Z;
        setText(r1, 'At T = ' + T.toFixed(2) + ' the lowest level, E = −8, holds ' + (100 * g0).toFixed(1) + '% of the time.');
        setText(r2, g0 >= 0.9 ? 'Cold, so nearly all the time is spent at −8. Low levels win more and more as T drops.' : g0 >= 0.45 ? 'Only 2 of the 256 arrangements sit at −8, yet at this temperature they hold about half the time or more.' : 'Warm, so the time spreads over many levels. The 34 arrangements at −4 and the 72 at −2 outnumber the 2 at −8.');
      }
    };
  });

  /* fig-Q4-s18: greedy from every start, and running it again */
  addAnim('fig-Q4-s18', () => {
    const g = $('Q4s18-g'), r1 = $('Q4s18-r1'), r2 = $('Q4s18-r2');
    const S = stager('Q4s18', 4, [5, 5, 5, 5.4]);
    // greedy (steepest, lower number on a tie) from all 256 starts, computed here
    const ends = {};
    for (let k = 0; k < 256; k++) {
      const s = []; for (let i = 0; i < 8; i++) s.push((k >> i) & 1 ? 1 : -1);
      for (;;) { let m = 0, mi = -1; for (let i = 0; i < 8; i++) { const d = Q4N.dE(s, i); if (d < m) { m = d; mi = i; } } if (mi < 0) break; s[mi] = -s[mi]; }
      const e = Q4N.E(s); ends[e] = (ends[e] || 0) + 1;
    }
    const nG = ends[Q4N.E0] || 0, nT = 256 - nG, q = nT / 256;
    const Y0 = 210, H = 160;
    lineEl(g, 's-ink3', 1, { x1: 50, y1: Y0, x2: 300, y2: Y0 });
    txt(g, 50, 22, 'where greedy ends, from all 256 starts', 'lb-xs', 'start');
    const bG = rectEl(g, 'f-green', 90, Y0, 60, 0, { rx: 2 }), bT = rectEl(g, 'f-heat', 200, Y0, 60, 0, { rx: 2 });
    txt(g, 120, Y0 + 14, 'at −8', 'lb-m'); txt(g, 230, Y0 + 14, 'trapped at −4', 'lb-m');
    const tG = txt(g, 120, 0, String(nG), 'lb-s'), tT = txt(g, 230, 0, String(nT), 'lb-s');
    lineEl(g, 's-ink3', 1, { x1: 380, y1: Y0, x2: 650, y2: Y0 });
    txt(g, 380, 22, 'chance that all k runs miss −8', 'lb-xs', 'start');
    const KV = [q, q * q, q * q * q], KL = [q.toFixed(3), (q * q).toFixed(3), (q * q * q).toFixed(4)];
    const kb = [0, 1, 2].map(j => ({ r: rectEl(g, 'f-violet', 420 + j * 80, Y0, 50, 0, { rx: 2 }), t: txt(g, 445 + j * 80, 0, KL[j], 'lb-m tc-violet'), l: txt(g, 445 + j * 80, Y0 + 14, 'k = ' + (j + 1), 'lb-m') }));
    const KH = 600;   // pixels per unit chance on the right
    const R1 = ['Greedy from all 256 starts ends at −8 from ' + nG + ' and at −4 from ' + nT + '.', 'One run misses with chance q = ' + nT + ' ÷ 256 = ' + q.toFixed(3) + '.', 'Two runs both miss with chance ' + q.toFixed(3) + '² = ' + (q * q).toFixed(3) + '.', 'Three runs all miss with chance ' + q.toFixed(3) + '³ = ' + (q * q * q).toFixed(4) + '.'];
    const R2 = ['So one run misses the ground state with chance ' + nT + ' ÷ 256 = ' + q.toFixed(3) + '.', 'That is about 18 runs in 100.', 'Runs miss on their own, so the chances multiply. About 3 in 100.', 'About 6 in 1,000. Keep the lowest energy found, and a few runs almost always find −8.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.4);
        const hG = H * nG / 256 * (k === 0 ? e : 1), hT = H * nT / 256 * (k === 0 ? e : 1);
        setAttr(bG, 'y', (Y0 - hG).toFixed(1)); setAttr(bG, 'height', hG.toFixed(1));
        setAttr(bT, 'y', (Y0 - hT).toFixed(1)); setAttr(bT, 'height', hT.toFixed(1));
        tG.setAttribute('y', (Y0 - hG - 11).toFixed(1)); tT.setAttribute('y', (Y0 - hT - 11).toFixed(1));
        kb.forEach((b, j) => {
          const on = k >= j + 1, h = on ? Math.min(H, KH * KV[j]) * (k === j + 1 ? e : 1) : 0;
          setAttr(b.r, 'y', (Y0 - h).toFixed(1)); setAttr(b.r, 'height', h.toFixed(1));
          b.t.setAttribute('y', (Y0 - Math.max(h, 0) - 11).toFixed(1)); show(b.t, on); show(b.l, true); op(b.l, on ? 1 : 0.35);
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q4-e1: greedy on the chain from ↑↓↑ */
  addAnim('fig-Q4-e1', () => {
    const g = $('Q4e1-g'), r1 = $('Q4e1-r1'), r2 = $('Q4e1-r2');
    const S = stager('Q4e1', 7, [4.2, 4.6, 4.8, 4.8, 5, 4.6, 5.2], 'Q4-ex1-w');
    const XS = [110, 250, 390], YC = 112, RR = 22;
    const bonds = [Q4bond(g, [XS[0], YC], [XS[1], YC], RR + 2), Q4bond(g, [XS[1], YC], [XS[2], YC], RR + 2)];
    Q4badge(g, 180, YC, '1'); Q4badge(g, 320, YC, '1');
    const sp = XS.map(x => Q4spin(g, x, YC, RR));
    XS.forEach((x, i) => txt(g, x, YC - 40, 'spin ' + (i + 1), 'lb-xs'));
    const bp = [txt(g, 180, YC - 26, '', 'lb-m'), txt(g, 320, YC - 26, '', 'lb-m')];
    const Lt = XS.map(x => txt(g, x, YC + 44, '', 'lb-m')), Dt = XS.map(x => txt(g, x, YC + 66, '', 'lb-m'));
    const ring = circ(g, 's-gold', XS[1], YC, 29, { fill: 'none', 'stroke-width': 3 });
    const note = txt(g, 250, 222, '', 'lb-s');
    // the energy scale
    const AX = 560, EY = e => 130 - e * 32;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: EY(3), x2: AX, y2: EY(-3) });
    txt(g, AX, EY(3) - 12, 'energy E', 'lb-xs');
    [[2, '+2'], [0, '0'], [-2, '−2']].forEach(([e, l]) => { lineEl(g, 's-ink3', 1, { x1: AX - 5, y1: EY(e), x2: AX + 5, y2: EY(e) }); txt(g, AX - 12, EY(e), l, 'lb-m', 'end'); });
    const mkr = mk('path', { class: 'f-gold' }, g), mlab = txt(g, AX + 22, EY(2), '', 'lb-m tc-gold', 'start');
    const S0 = [1, -1, 1], S1 = [1, 1, 1];
    const R1 = ['A chain of 3 spins, J₁₂ = J₂₃ = 1, starting at ↑↓↑.', 'E = +1 + 1 = +2. Both bonds disagree.', 'L₁ = −1, L₂ = 1 + 1 = 2, L₃ = −1.', 'ΔE₁ = −2, ΔE₂ = 2 × (−1) × 2 = −4, ΔE₃ = −2.', 'Flip spin 2. E = +2 + (−4) = −2.', 'Check E(↑↑↑) = −1 − 1 = −2 ✔', 'From ↑↑↑ the steps are +2, +4, +2. Greedy stops.'];
    const R2 = ['Where does greedy flipping end? Follow the working below, one line at a time.', 'Each bond part is −J s s = −(1)(+1)(−1) = +1, an unhappy bond.', 'Each L adds J × (the neighbor’s spin) over the spin’s neighbors.', 'All three go down. The steepest is spin 2.', 'Now both bonds agree. Both are happy and turn green.', 'Each bond part is −(1)(1)(1) = −1.', 'No step is below 0. Two happy bonds can give no less than −2, so this is a ground state.'];
    const NOTE = ['start at ↑↓↑', '', 'local fields L', 'steps ΔE = 2sL', 'flip spin 2', '', 'no step below 0 · stop'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, s = k >= 4 ? S1 : S0;
        bonds.forEach((b, i) => b.set(s[i] * s[i + 1] > 0));
        sp.forEach((p, i) => { let ang = null; if (k === 4 && i === 1) { const f = S.e(1.2); ang = 180 + 180 * f; if (f >= 1) ang = null; } p.set(s[i] > 0, ang); });
        bp.forEach((t, i) => { const v = -s[i] * s[i + 1]; setText(t, k === 1 || k === 5 ? Q4sg(v) : ''); setAttr(t, 'class', 'lb-m ' + (v < 0 ? 'tc-green' : 'tc-heat')); });
        const L0 = [-1, 2, -1], D0 = [-2, -4, -2], D1 = [2, 4, 2];
        Lt.forEach((t, i) => setText(t, k >= 2 && k <= 3 ? 'L' + '₁₂₃'[i] + ' = ' + Q4sg(L0[i]) : k === 6 ? 'L' + '₁₂₃'[i] + ' = ' + Q4sg([1, 2, 1][i]) : ''));
        Dt.forEach((t, i) => { const d = k === 6 ? D1[i] : D0[i]; setText(t, k === 3 || k === 6 ? 'ΔE' + '₁₂₃'[i] + ' = ' + Q4sg(d) : ''); setAttr(t, 'class', 'lb-m ' + (d < 0 ? 'tc-green' : 'tc-heat')); });
        show(ring, k === 3 || k === 4);
        setText(note, NOTE[k]); setAttr(note, 'class', 'lb-s ' + (k === 6 ? 'tc-green' : 'tc-ink'));
        const Ev = k === 0 ? null : k >= 4 ? (k === 4 ? 2 - 4 * S.e(1.4) : -2) : 2;
        show(mkr, Ev !== null); show(mlab, Ev !== null);
        if (Ev !== null) { const y = EY(Ev); mkr.setAttribute('d', `M${AX + 4} ${y.toFixed(1)} L${AX + 16} ${(y - 7).toFixed(1)} L${AX + 16} ${(y + 7).toFixed(1)} Z`); mlab.setAttribute('y', y.toFixed(1)); setText(mlab, 'E = ' + (k >= 4 ? '−2' : '+2')); }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  // the four places of the trap pair, for examples 2 and 3
  const Q4kite = g => {
    const EY = e => 52 + (2 - e) * 26;
    lineEl(g, 's-ink3', 1, { x1: 46, y1: EY(2.6), x2: 46, y2: EY(-5.6) });
    txt(g, 46, 18, 'energy E', 'lb-xs', 'start');
    [[2, '+2'], [0, '0'], [-2, '−2'], [-4, '−4']].forEach(([e, l]) => { lineEl(g, 's-ink3', 1, { x1: 42, y1: EY(e), x2: 50, y2: EY(e) }); txt(g, 36, EY(e), l, 'lb-m', 'end'); });
    const PL = { '↑↓': [130, 2], '↓↑': [330, 2], '↑↑': [230, 1], '↓↓': [230, -5] };
    const at = k => [PL[k][0], EY(PL[k][1])];
    const edges = [['↑↑', '↑↓'], ['↑↑', '↓↑'], ['↑↓', '↓↓'], ['↓↑', '↓↓']].map(([a, b]) => { const [x1, y1] = at(a), [x2, y2] = at(b); return { a, b, l: lineEl(g, 's-dot', 2, { x1, y1, x2, y2 }) }; });
    Object.keys(PL).forEach(k => circ(g, 'f-ink2', at(k)[0], at(k)[1], 5));
    const labs = {};
    labs['↑↓'] = txt(g, 130, EY(2) - 18, '↑↓ · E = 2', 'lb-m');
    labs['↓↑'] = txt(g, 330, EY(2) - 18, '↓↑ · E = 2', 'lb-m');
    labs['↑↑'] = txt(g, 230, EY(1) + 20, '↑↑ · E = 1', 'lb-m');
    labs['↓↓'] = txt(g, 230, EY(-5) + 20, '↓↓ · E = −5', 'lb-m');
    const ball = circ(g, 'f-gold', 0, 0, 9);
    const edge = (a, b) => edges.find(q => (q.a === a && q.b === b) || (q.a === b && q.b === a));
    return { EY, at, edges, labs, ball, edge, put(x, y) { pos(ball, x, y - 12); } };
  };
  const Q4pair = (g, x0) => {
    // two spins with a bond of 2 and a field of −1.5 on each
    const P = [[x0, 112], [x0 + 130, 112]];
    const b = Q4bond(g, P[0], P[1], 22);
    Q4badge(g, x0 + 65, 112, '2', 11);
    const sp = P.map(([x, y]) => Q4spin(g, x, y, 20));
    P.forEach(([x, y], i) => { txt(g, x, y - 36, 'spin ' + (i + 1), 'lb-xs'); txt(g, x, y + 36, 'h = −1.5', 'lb-xs tc-violet'); });
    return { b, sp, set(s) { b.set(s[0] * s[1] > 0); sp.forEach((p, i) => p.set(s[i] > 0)); } };
  };

  /* fig-Q4-e2: the trap */
  addAnim('fig-Q4-e2', () => {
    const g = $('Q4e2-g'), r1 = $('Q4e2-r1'), r2 = $('Q4e2-r2');
    const S = stager('Q4e2', 7, [4.4, 5.2, 5, 5, 4.6, 4.6, 5.4], 'Q4-ex2-w');
    const K = Q4kite(g), pr = Q4pair(g, 470);
    const f1 = txt(g, 535, 200, '', 'lb-mth'), f2 = txt(g, 535, 226, '', 'lb-m');
    const tryA = arrowEl(g, 'heat', 2, 9), tryL = txt(g, 0, 0, '', 'lb-xs tc-heat');
    const halo = circ(g, 's-heat', 0, 0, 20, { fill: 'none', 'stroke-width': 2.4, 'stroke-dasharray': '4 3' });
    const tryRing = circ(g, 's-heat', 470, 112, 27, { fill: 'none', 'stroke-width': 2.6 });
    const R1 = ['Two spins, J₁₂ = 2, h₁ = h₂ = −1.5, starting at ↑↑.', 'E = −2s₁s₂ + 1.5s₁ + 1.5s₂.', 'The four energies are 1, 2, 2 and −5.', 'Spin 1 from ↑↑, L₁ = 0.5 and ΔE₁ = +1. Uphill, refused.', 'Spin 2 is the same, ΔE₂ = +1. Refused.', 'No step goes down, so greedy stops at ↑↑ with E = 1.', 'The ground state ↓↓ sits 6 lower, at −5, past a climb to 2.'];
    const R2 = ['The bond wants the pair to agree. The fields want each spin down.', 'Minus times a negative field gives plus, so each up spin costs +1.5.', '↑↑ is lower than both its neighbors, yet far above ↓↓.', 'Breaking the bond costs 4, and the field gives back only 3.', 'Flipping spin 2 leads to ↑↓, also at 2.', 'This is a local minimum above the ground state, a trap.', 'Greedy only steps down, so it can never cross the hill.'];
    const F1 = ['', 'E = −2s₁s₂ + 1.5s₁ + 1.5s₂', '', 'L₁ = −1.5 + 2 × 1 = 0.5', 'L₂ = −1.5 + 2 × 1 = 0.5', '', ''];
    const F2 = ['', 'each up spin costs +1.5', '', 'ΔE₁ = 2 × (+1) × 0.5 = +1', 'ΔE₂ = 2 × (+1) × 0.5 = +1', 'stuck at E = 1', 'ground state −5'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        pr.set([1, 1]);
        Object.keys(K.labs).forEach(c => op(K.labs[c], k >= 2 ? 1 : (c === '↑↑' ? 1 : 0.0)));
        K.edges.forEach(q => { setAttr(q.l, 'class', 's-dot'); setAttr(q.l, 'stroke-width', 2); });
        const [bx, by] = K.at('↑↑');
        K.put(bx, by);
        show(tryA.g, k === 3 || k === 4); show(tryL, k === 3 || k === 4);
        if (k === 3 || k === 4) {
          const to = k === 3 ? '↓↑' : '↑↓', [tx, ty] = K.at(to), f = S.e(1.2);
          tryA.set(bx, by, bx + (tx - bx) * 0.8 * f, by + (ty - by) * 0.8 * f);
          tryL.setAttribute('x', ((bx + tx) / 2).toFixed(1)); tryL.setAttribute('y', ((by + ty) / 2 + 16).toFixed(1));
          setText(tryL, 'ΔE = +1 ✗');
        }
        show(halo, k === 5); pos(halo, bx, by - 12);
        show(tryRing, k === 3 || k === 4); pos(tryRing, k === 4 ? 600 : 470, 112);
        if (k === 6) { const e1 = K.edge('↑↑', '↑↓'), e2 = K.edge('↑↓', '↓↓'); [e1, e2].forEach(q => { setAttr(q.l, 'class', 's-gold'); setAttr(q.l, 'stroke-width', 3); }); }
        setText(f1, F1[k]); setText(f2, F2[k]); setAttr(f2, 'class', 'lb-m ' + (k === 5 ? 'tc-heat' : k === 6 ? 'tc-green' : 'tc-ink'));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q4-e3: annealing climbs out of the trap */
  addAnim('fig-Q4-e3', () => {
    const g = $('Q4e3-g'), r1 = $('Q4e3-r1'), r2 = $('Q4e3-r2');
    const S = stager('Q4e3', 7, [4.4, 6, 5.4, 5, 5.6, 5.4, 5.4], 'Q4-ex3-w');
    const K = Q4kite(g);
    // right: a chance bar from 0 to 1, with the roll
    const BX0 = 430, BX1 = 650, BX = v => BX0 + v * (BX1 - BX0);
    const head = txt(g, 540, 40, '', 'lb-s');
    const bars = [0, 1].map(j => {
      const y = 96 + j * 64;
      return { y, tr: rectEl(g, 'track', BX0, y, BX1 - BX0, 18, { rx: 4 }), f: rectEl(g, 'f-violet', BX0, y, 0, 18, { rx: 4 }), lab: txt(g, BX0, y - 12, '', 'lb-xs', 'start'), val: txt(g, BX1, y - 12, '', 'lb-m tc-violet', 'end') };
    });
    const scale = mk('g', {}, g);
    txt(scale, BX0, 222, '0', 'lb-m'); txt(scale, BX1, 222, '1', 'lb-m'); txt(scale, 540, 222, 'chance, from 0 to 1', 'lb-xs');
    lineEl(scale, 's-ink3', 1, { x1: BX0, y1: 210, x2: BX1, y2: 210 });
    const roll = mk('path', { class: 'f-ink' }, g), rollLn = lineEl(g, 's-ink', 2, {}), rollL = txt(g, 0, 132, '', 'lb-m tc-ink', 'middle');
    const verdict = txt(g, 540, 258, '', 'lb-s');
    const BALL = ['↑↑', '↑↓', '↓↓', '↑↑', '↑↑', '↑↑', '↓↓'];
    const R1 = ['The pair sits in the trap at ↑↑, E = 1.', 'At T = 1 the climb has chance e⁻¹ = 0.368. The roll 0.21 is below it, so the climb is taken.', 'From ↑↓, spin 1 has ΔE₁ = −7. Downhill, always accepted. E = −5.', 'If spin 2 is picked instead, ΔE₂ = −1 and the pair slides back to ↑↑.', 'At T = 0.25 the chance is e⁻⁴ = 0.018. The roll 0.53 says no.', 'A climb of 2 has 0.135 at T = 1 and 0.000335 at T = 0.25.', 'From ↓↓ the climb back is +7, chance e⁻⁷ = 0.000912 at T = 1.'];
    const R2 = ['Both ways out climb by ΔE = +1. Now uphill steps are allowed sometimes.', 'About 37 tries in 100 are accepted. The pair moves up to ↑↓ at E = 2.', 'L₁ = −1.5 + 2 × (−1) = −3.5, so ΔE₁ = 2 × (+1) × (−3.5) = −7.', 'Then the search simply tries again from the trap.', 'About 2 tries in 100 are accepted, so a cold search waits much longer.', 'About 3 tries in 10,000 at T = 0.25. Colder means far fewer climbs.', 'Once in the deep valley, the search stays. Start hot, then cool slowly.'];
    const HEAD = ['', 'climb of +1 at T = 1', 'step of −7, always taken', 'step of −1, always taken', 'climb of +1 at T = 0.25', 'climb of +2', 'climb of +7 at T = 1'];
    const BARS = [null, [['T = 1', Math.exp(-1), '0.368']], [['downhill', 1, '1']], [['downhill', 1, '1']], [['T = 0.25', Math.exp(-4), '0.018']], [['T = 1', Math.exp(-2), '0.135'], ['T = 0.25', Math.exp(-8), '0.000335']], [['T = 1', Math.exp(-7), '0.000912']]];
    const ROLL = [null, 0.21, null, null, 0.53, null, null];
    const VER = ['', 'roll 0.21 < 0.368 · yes', 'always yes', 'always yes', 'roll 0.53 > 0.018 · no', '', 'the search stays at −5'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.3);
        K.edges.forEach(q => { setAttr(q.l, 'class', 's-dot'); setAttr(q.l, 'stroke-width', 2); });
        // ball position, moving during stages 1 to 3
        let from = k === 0 ? '↑↑' : BALL[k - 1], to = BALL[k];
        if (k === 1) from = '↑↑';
        if (k === 3) from = '↑↓';
        if (k === 4 || k === 5) from = '↑↑';
        const [ax, ay] = K.at(from), [bx, by] = K.at(to), f = (k >= 1 && k <= 3) ? e : 1;
        K.put(ax + (bx - ax) * f, ay + (by - ay) * f);
        if (k === 1) { const q = K.edge('↑↑', '↑↓'); setAttr(q.l, 'class', 's-violet'); setAttr(q.l, 'stroke-width', 3); }
        if (k === 2) { const q = K.edge('↑↓', '↓↓'); setAttr(q.l, 'class', 's-green'); setAttr(q.l, 'stroke-width', 3); }
        if (k === 3) { const q = K.edge('↑↑', '↑↓'); setAttr(q.l, 'class', 's-green'); setAttr(q.l, 'stroke-width', 3); }
        setText(head, HEAD[k]); show(scale, k > 0);
        bars.forEach((b, j) => {
          const d = BARS[k] && BARS[k][j];
          show(b.tr, !!d); show(b.f, !!d); show(b.lab, !!d); show(b.val, !!d);
          if (d) { setAttr(b.f, 'width', Math.max(d[1] * (BX1 - BX0) * (k === 5 ? 1 : e), d[1] > 0 ? 1.5 : 0).toFixed(1)); setText(b.lab, d[0]); setText(b.val, d[2]); }
        });
        const rv = ROLL[k];
        show(roll, rv != null); show(rollL, rv != null); show(rollLn, rv != null);
        if (rv != null) { const x = BX(rv), y = bars[0].y; line(rollLn, x, y - 4, x, y + 22); roll.setAttribute('d', `M${x.toFixed(1)} ${y + 22} L${(x - 6).toFixed(1)} ${y + 32} L${(x + 6).toFixed(1)} ${y + 32} Z`); rollL.setAttribute('x', x.toFixed(1)); rollL.setAttribute('y', (y + 44).toFixed(1)); setText(rollL, 'roll ' + rv.toFixed(2)); }
        setText(verdict, VER[k]); setAttr(verdict, 'class', 'lb-s ' + (k === 4 ? 'tc-heat' : 'tc-green'));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-Q4-m": {"steps": [[0, 0], [14, 20], [22, 58], [59, 80], [82, 95], [97, 200], [200, 300], [300, 527, 2]]},
    "fig-Q4-s2": {"steps": [[83, 83], [84, 115], [188, 219], [292, 313], [384, 386]]},
    "fig-Q4-s6": {"steps": [[91, 91], [92, 128], [184, 221], [276, 313], [368, 370]]},
    "fig-Q4-s9": {"steps": [[91, 91], [92, 117], [184, 283], [284, 391], [392, 503]]},
    "fig-Q4-s12": {"steps": [[2, 2], [11, 22], [69, 92], [148, 185], [228, 237]], "acts": [{"turn": "Q4s12-d", "at": 0, "to": 2, "goal": 1.0}, {"turn": "Q4s12-d", "at": 3, "to": 30, "goal": 2.0}, {"turn": "Q4s12-d", "at": 61, "to": 100, "goal": 4.0}, {"turn": "Q4s12-d", "at": 141, "to": 192, "goal": 0.0}, {"turn": "Q4s12-d", "at": 221, "to": 244, "goal": -1.0}]},
    "fig-Q4-s13": {"steps": [[91, 91], [99, 138], [196, 242], [316, 362]]},
    "fig-Q4-s15": {"steps": [[2, 2], [6, 35], [83, 130], [163, 226], [264, 277]], "acts": [{"turn": "Q4s15-T", "at": 0, "to": 2, "goal": 1.0}, {"turn": "Q4s15-T", "at": 3, "to": 38, "goal": 2.0}, {"turn": "Q4s15-T", "at": 81, "to": 132, "goal": 5.0}, {"turn": "Q4s15-T", "at": 161, "to": 228, "goal": 0.5}, {"turn": "Q4s15-T", "at": 261, "to": 280, "goal": 0.25}]},
    "fig-Q4-s18": {"steps": [[99, 99], [100, 128], [200, 229], [300, 328]]},
    "fig-Q4-e1": {"steps": [[83, 83], [84, 85], [176, 177], [272, 273], [369, 398], [468, 470], [560, 562]]},
    "fig-Q4-e2": {"steps": [[87, 87], [88, 89], [192, 193], [292, 317], [393, 418], [484, 486], [576, 578]]},
    "fig-Q4-e3": {"steps": [[87, 87], [88, 114], [208, 235], [316, 343], [417, 442], [528, 530], [636, 638]]}
  });
})();
