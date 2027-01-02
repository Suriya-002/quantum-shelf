// The drawings of lesson I3, "The full Ising energy". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, bracket, circ, clamp, lerp, line, lineEl, minus, mk, op, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const I3now = () => Drawings.clock / 1000;
  const I3n = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const I3sg = v => (v > 0 ? '+' : '') + I3n(v);
  const I3sp = s => (s > 0 ? '+1' : '−1');
  const I3ar = s => s.map(x => (x > 0 ? '↑' : '↓')).join('');
  const SUB = ['₁', '₂', '₃', '₄'];
  // a spin: circle with an arrow inside; set(v), v = +1 up, −1 down, in between while it turns
  const I3spin = (g, x, y, r) => {
    const gr = mk('g', { transform: `translate(${x} ${y})` }, g);
    const ring = circ(gr, 'f-gold-soft', 0, 0, r + 7, { opacity: 0 });
    const c = circ(gr, 'f-ice-soft s-ice', 0, 0, r, { 'stroke-width': 2 });
    const ar = mk('g', {}, gr);
    const ln = lineEl(ar, 's-ice', 3, { x1: 0, y1: (r * 0.6).toFixed(1), x2: 0, y2: (-r * 0.2).toFixed(1), 'stroke-linecap': 'round' });
    const hd = mk('path', { class: 'f-ice', d: `M0 ${(-r * 0.7).toFixed(1)} L${(-r * 0.4).toFixed(1)} ${(-r * 0.14).toFixed(1)} L${(r * 0.4).toFixed(1)} ${(-r * 0.14).toFixed(1)} Z` }, ar);
    let key = '';
    const o = {
      g: gr, ring,
      set(v) {
        const k = v >= 0 ? 'u' : 'd';
        if (k !== key) { key = k; setAttr(c, 'class', k === 'u' ? 'f-ice-soft s-ice' : 'f-surface s-ink2'); setAttr(ln, 'class', k === 'u' ? 's-ice' : 's-ink2'); setAttr(hd, 'class', k === 'u' ? 'f-ice' : 'f-ink2'); }
        setAttr(ar, 'transform', `rotate(${(90 * (1 - clamp(v, -1, 1))).toFixed(1)})`);
        return o;
      }
    };
    return o;
  };
  // a bond trimmed to the circle edges; set(h): h > 0 happy (green), h < 0 unhappy (orange dashed), 0 plain
  const I3bond = (g, x1, y1, x2, y2, r) => {
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const ln = lineEl(g, 's-dot', 3, { x1: (x1 + ux * r).toFixed(1), y1: (y1 + uy * r).toFixed(1), x2: (x2 - ux * r).toFixed(1), y2: (y2 - uy * r).toFixed(1), 'stroke-linecap': 'round' });
    return { ln, set(h) { setAttr(ln, 'class', h > 0 ? 's-green' : h < 0 ? 's-heat' : 's-dot'); setAttr(ln, 'stroke-dasharray', h < 0 ? '7 6' : 'none'); } };
  };
  // value of a spin that changes at this stage: eases from a to b
  const I3ease = (a, b, e) => a + (b - a) * e;

  /* fig-I3-m: four spins and the energy bill as a running sum */
  addAnim('fig-I3-m', () => {
    const g = $('I3m-g'), r1 = $('I3m-r1'), r2 = $('I3m-r2');
    const fb = [1, 2, 3, 4].map(k => $('I3m-f' + k)), bUp = $('I3m-up');
    const P = [[70, 80], [230, 80], [230, 222], [70, 222]], R = 19;
    const PR = [[0, 1, 2], [0, 2, -1], [0, 3, 1], [1, 2, 1], [1, 3, 0], [2, 3, -1]];
    const HF = [0.5, 0, -1, 0];
    const BL = { '01': [150, 63, 'middle'], '02': [150, 151, 'middle'], '03': [58, 151, 'end'], '12': [242, 151, 'start'], '23': [150, 240, 'middle'] };
    const bonds = PR.map(([i, j, J]) => (J === 0 ? null : I3bond(g, P[i][0], P[i][1], P[j][0], P[j][1], R)));
    PR.forEach(([i, j, J]) => {
      if (!J) return;
      const [x, y, a] = BL['' + i + j];
      if (i === 0 && j === 2) rectEl(g, 'f-surface', x - 32, y - 9, 64, 18, { rx: 9 });
      txt(g, x, y, 'J' + SUB[i] + SUB[j] + ' = ' + I3n(J), 'lb-xs', a);
    });
    const sp = P.map(([x, y]) => I3spin(g, x, y, R));
    [[36, 80], [264, 80], [264, 222], [36, 222]].forEach(([x, y], i) => txt(g, x, y, 's' + SUB[i], 'lb-s'));
    const fl = [[70, 42], [230, 42], [230, 262], [70, 262]].map(([x, y], i) => txt(g, x, y, 'h' + SUB[i] + ' = ' + I3n(HF[i]), 'lb-xs tc-ink3'));
    // the bill
    const LX = 300, VX = 380, ZX = 599, US = 11, RY = k => 48 + 20 * k, X = e => ZX + e * US;
    txt(g, LX, 22, 'the energy bill, one line per part', 'lb-xs', 'start');
    txt(g, ZX, 22, 'running total', 'lb-xs');
    const hl = mk('g', {}, g);
    lineEl(g, 's-line', 1, { x1: ZX, y1: 36, x2: ZX, y2: 238, 'stroke-dasharray': '3 4' });
    const rows = [];
    PR.forEach(([i, j, J], k) => rows.push({ i, j, J, has: [i, j], k }));
    HF.forEach((h, i) => rows.push({ i, h, has: [i], k: 6 + i }));
    rows.forEach(rw => {
      rw.hr = rectEl(hl, 'f-gold-soft', LX - 6, RY(rw.k) - 10, 374, 20, { rx: 5, opacity: 0 });
      rw.f = txt(g, LX, RY(rw.k), rw.J !== undefined ? '−J' + SUB[rw.i] + SUB[rw.j] + 's' + SUB[rw.i] + 's' + SUB[rw.j] : '−h' + SUB[rw.i] + 's' + SUB[rw.i], 'lb-mth', 'start');
      rw.v = txt(g, VX, RY(rw.k), '', 'lb-m', 'start');
      rw.bar = rectEl(g, 'f-green', ZX, RY(rw.k) - 6, 0, 12, { rx: 2 });
    });
    lineEl(g, 's-ink3', 1, { x1: LX, y1: 244, x2: 668, y2: 244 });
    const eLab = txt(g, LX, 262, '', 'lb-s tc-gold', 'start');
    const eLine = lineEl(g, 's-gold', 2, { x1: ZX, y1: 38, x2: ZX, y2: 240, 'stroke-dasharray': '5 4' });
    [-6, 0, 6].forEach(v => txt(g, X(v), 257, v > 0 ? '+' + v : I3n(v), 'lb-m'));
    const s = [1, 1, 1, 1], flipT = [-9, -9, -9, -9];
    let hlSpin = -1, hlT = -9, last = null, tb = reduceMotion ? 99 : 0, demo = !reduceMotion, dT = 0, dI = 0;
    const energy = () => rows.reduce((a, rw) => a + part(rw), 0);
    const part = rw => (rw.J !== undefined ? -rw.J * s[rw.i] * s[rw.j] : -rw.h * s[rw.i]) + 0;
    const doFlip = i => { const e0 = energy(); s[i] = -s[i]; flipT[i] = I3now(); hlSpin = i; hlT = I3now(); last = { i, e0, e1: energy() }; };
    const reset = rebuild => { for (let i = 0; i < 4; i++) if (s[i] < 0) { s[i] = 1; flipT[i] = I3now(); } last = null; hlSpin = -1; tb = rebuild ? 0 : 99; };
    fb.forEach((b, i) => b.addEventListener('click', () => { demo = false; tb = 99; doFlip(i); }));
    bUp.addEventListener('click', () => { demo = false; reset(false); });
    const SCRIPT = [[6.6, 1], [4.2, 1], [3.6, 3], [3.8, 3], [3.6, 2], [6.5, -1]];
    return {
      step(dt) {
        tb += dt;
        if (demo) {
          dT += dt;
          if (dT > SCRIPT[dI][0]) { dT = 0; const a = SCRIPT[dI][1]; if (a < 0) reset(true); else doFlip(a); dI = (dI + 1) % SCRIPT.length; }
        }
      },
      draw() {
        const now = I3now();
        sp.forEach((o, i) => { const p = sm((now - flipT[i]) / 0.35); o.set(s[i] * (2 * p - 1)); });
        PR.forEach((pr, k) => { if (bonds[k]) bonds[k].set(-part(rows[k])); });
        HF.forEach((h, i) => { if (h) setAttr(fl[i], 'class', -h * s[i] < 0 ? 'lb-xs tc-green' : 'lb-xs tc-heat'); });
        let run = 0;
        const fade = hlSpin >= 0 ? 1 - sm((now - hlT - 2.4) / 0.8) : 0;
        rows.forEach((rw, k) => {
          const p = part(rw), shown = clamp((tb - 0.4 * k) / 0.3, 0, 1);
          const sv = rw.J !== undefined ? '= −(' + I3n(rw.J) + ')(' + I3sp(s[rw.i]) + ')(' + I3sp(s[rw.j]) + ') = ' + I3sg(p) : '= −(' + I3n(rw.h) + ')(' + I3sp(s[rw.i]) + ') = ' + I3sg(p);
          setText(rw.v, sv);
          const a = run, b = run + p * shown;
          if (p === 0) { setAttr(rw.bar, 'class', 'f-dot'); setAttr(rw.bar, 'x', (X(a) - 1).toFixed(1)); setAttr(rw.bar, 'width', '2'); }
          else { setAttr(rw.bar, 'class', p < 0 ? 'f-green' : 'f-heat'); setAttr(rw.bar, 'x', X(Math.min(a, b)).toFixed(1)); setAttr(rw.bar, 'width', (Math.abs(b - a) * US).toFixed(1)); }
          op(rw.f, shown); op(rw.v, shown); op(rw.bar, shown);
          op(rw.hr, rw.has.includes(hlSpin) ? fade : 0);
          run += p;
        });
        const E = energy(), done = tb > 0.4 * rows.length;
        setText(eLab, done ? 'E = ' + I3n(E) : 'adding the lines…');
        show(eLine, done); line(eLine, X(E), 38, X(E), 240);
        const parts = rows.map(part);
        const sum = parts.map((p, k) => (k === 0 ? I3n(p) : (p < 0 ? ' − ' + I3n(-p) : ' + ' + I3n(p)))).join('') + ' = ' + I3n(E);
        const allUp = s.every(x => x > 0);
        setText(r1, (allUp ? 'All up. ' : 'State ' + I3ar(s) + '. ') + 'E = ' + sum);
        if (!last) setText(r2, 'The lowest energy this network can reach is −5.5. Flip the spins and try to find it.');
        else {
          const { i, e0, e1 } = last;
          const ch = e1 === e0 ? 'E stayed at ' + I3n(e0) + '.' : 'E went from ' + I3n(e0) + ' to ' + I3n(e1) + ', ' + (e1 > e0 ? 'up' : 'down') + ' by ' + I3n(Math.abs(e1 - e0)) + '.';
          setText(r2, 'Flipping spin ' + (i + 1) + ' could change only the 4 lines that hold s' + SUB[i] + ' (gold). ' + ch + (E === -5.5 ? ' That is the lowest energy of all 16 arrangements.' : ''));
        }
      }
    };
  });

  /* fig-I3-s5: Σ unrolls into a list of terms, and a minus sign in front reaches every term */
  addAnim('fig-I3-s5', () => {
    const g = $('I3s5-g'), r1 = $('I3s5-r1'), r2 = $('I3s5-r2');
    const S = stager('I3s5', 7, [4.2, 3.2, 3.2, 3.2, 4.6, 5.4, 5.6]);
    const YA = 66, YB = 160;
    // row A: the sum of i from 1 to 4
    txt(g, 60, YA - 30, '4', 'lb-m');
    const sigA = txt(g, 60, YA, 'Σ', 'lb-xl'); sigA.setAttribute('transform', `translate(60 ${YA}) scale(1.6) translate(-60 ${-YA})`);
    txt(g, 60, YA + 31, 'i = 1', 'lb-m');
    txt(g, 92, YA, 'i', 'lb-xl');
    txt(g, 124, YA, '=', 'lb-xl');
    const TA = ['1', '+ 2', '+ 3', '+ 4'].map((s, k) => txt(g, 168 + 58 * k, YA, s, 'lb-xl'));
    const totA = txt(g, 384, YA, '= 10', 'lb-xl tc-gold', 'start');
    const chip = mk('g', {}, g);
    rectEl(chip, 'f-violet-soft s-violet', 548, YA - 17, 112, 34, { rx: 17, 'stroke-width': 1.4 });
    const chipT = txt(chip, 604, YA, 'i = 1', 'lb-m tc-violet');
    txt(g, 604, YA - 30, 'the counter', 'lb-xs');
    // row B: minus sigma h s, written as in (7)
    const rowB = mk('g', {}, g);
    const minus0 = txt(rowB, 40, YB, '−', 'lb-xl tc-heat');
    txt(rowB, 68, YB - 30, '3', 'lb-m');
    const sigB = txt(rowB, 68, YB, 'Σ', 'lb-xl'); sigB.setAttribute('transform', `translate(68 ${YB}) scale(1.6) translate(-68 ${-YB})`);
    txt(rowB, 68, YB + 31, 'i = 1', 'lb-m');
    txt(rowB, 90, YB, 'hᵢsᵢ', 'lb-mth', 'start');
    txt(rowB, 140, YB, '=', 'lb-mth');
    const B1 = txt(rowB, 156, YB, '−(h₁s₁ + h₂s₂ + h₃s₃)', 'lb-mth', 'start');
    const eq2 = txt(rowB, 352, YB, '=', 'lb-mth');
    const MB = [0, 1, 2].map(i => txt(rowB, 372 + 76 * i, YB, '−', 'lb-mth tc-heat'));
    const TB = ['h₁s₁', 'h₂s₂', 'h₃s₃'].map((t, i) => txt(rowB, 382 + 76 * i, YB, t, 'lb-mth', 'start'));
    const nums = txt(g, 156, 204, '= −(0.5)(+1) − (0)(−1) − (0)(+1) = −0.5', 'lb-m', 'start');
    const numsNote = txt(g, 156, 224, 'with h = (0.5, 0, 0) and s = (+1, −1, +1)', 'lb-xs', 'start');
    const R1 = ['Σ says "add up i for every i from 1 to 4".', 'The counter is 1, so the first term is 1.', 'The counter moves to 2 and adds the term 2.', 'Then 3.', 'Then 4, where the counter stops. 1 + 2 + 3 + 4 = 10.', 'A minus sign in front of Σ goes to every term.', 'With numbers, −Σᵢ hᵢsᵢ = −0.5.'];
    const R2 = ['The counter i starts at 1, the number under the Σ, and stops at 4, the number on top.', 'Each value of the counter makes one term.', 'The new term joins the sum with a plus sign.', 'The sum keeps growing, one term for each value of i.', 'Σ was just a short way to write this whole line.', 'The sum inside the bracket is h₁s₁ + h₂s₂ + h₃s₃. A minus in front of a bracket flips every sign inside it, so the one minus becomes three, −h₁s₁ − h₂s₂ − h₃s₃.', 'Every term got its own minus sign, so the sum is −(0.5)(+1) − (0)(−1) − (0)(+1) = −0.5 − 0 − 0.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.6);
        TA.forEach((t, i) => { op(t, k > i + 1 ? 1 : k === i + 1 ? e : 0); setAttr(t, 'class', k === i + 1 ? 'lb-xl tc-gold' : 'lb-xl'); });
        op(totA, k >= 4 ? (k === 4 ? sm(S.t / 0.6 - 2.2) : 1) : 0);
        setText(chipT, k === 0 ? 'starts at 1' : k < 4 ? 'i = ' + k : k === 4 ? 'i = 4, stop' : 'stopped at 4');
        op(chip, k <= 4 ? 1 : 0.35);
        show(rowB, k >= 5); op(rowB, k >= 5 ? (k === 5 ? S.e(0.5) : 1) : 0);
        const tt = k === 5 ? S.t : 99;
        op(B1, k >= 5 ? (k === 5 ? sm(tt / 0.8) : 1) : 0);
        op(eq2, k >= 5 ? sm((tt - 1.4) / 0.5) : 0);
        MB.forEach((m, i) => { const v = sm((tt - 1.8 - 0.9 * i) / 0.4); op(m, v); op(TB[i], v); });
        setAttr(minus0, 'class', k === 5 && tt < 4.6 ? 'lb-xl tc-heat' : 'lb-xl');
        op(nums, k === 6 ? S.e(0.8) : 0); op(numsNote, k === 6 ? S.e(0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I3-s7: handshakes, and the grid of every (i, j) */
  addAnim('fig-I3-s7', () => {
    const g = $('I3s7-g'), r1 = $('I3s7-r1'), r2 = $('I3s7-r2');
    const S = stager('I3s7', 6, [3.6, 5.6, 4, 4.2, 4.2, 5.6]);
    const P = [[70, 64], [222, 64], [222, 200], [70, 200]];
    const PAIRS = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    const hs = PAIRS.map(([a, b]) => lineEl(g, 's-ice', 2.5, { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], 'stroke-linecap': 'round' }));
    P.forEach(([x, y], i) => { circ(g, 'f-ice-soft s-ice', x, y, 19, { 'stroke-width': 2 }); txt(g, x, y, String(i + 1), 'lb-s'); });
    const cnt = txt(g, 146, 246, '', 'lb-m');
    // the grid
    const GX = 384, GY = 54, C = 44;
    const grid = mk('g', {}, g);
    txt(grid, GX + 2 * C, 18, 'j, the second spin', 'lb-xs');
    txt(grid, GX - 14, GY - 12, 'i', 'lb-xs tc-ink3');
    txt(grid, GX - 44, GY + 2 * C, 'i, the', 'lb-xs', 'middle'); txt(grid, GX - 44, GY + 2 * C + 14, 'first', 'lb-xs', 'middle');
    const cells = [];
    for (let i = 0; i < 4; i++) {
      txt(grid, GX - 14, GY + C * i + C / 2, String(i + 1), 'lb-m');
      txt(grid, GX + C * i + C / 2, GY - 12, String(i + 1), 'lb-m');
      for (let j = 0; j < 4; j++) {
        const r = rectEl(grid, 'f-surface s-line', GX + C * j + 2, GY + C * i + 2, C - 4, C - 4, { rx: 5, 'stroke-width': 1 });
        const t = txt(grid, GX + C * j + C / 2, GY + C * i + C / 2, '(' + (i + 1) + ',' + (j + 1) + ')', 'lb-m');
        const x = i === j ? lineEl(grid, 's-heat', 2, { x1: GX + C * j + 8, y1: GY + C * i + C - 8, x2: GX + C * j + C - 8, y2: GY + C * i + 8 }) : null;
        cells.push({ i, j, r, t, x });
      }
    }
    const sideA = txt(g, 626, 96, '', 'lb-m'), sideB = txt(g, 626, 136, '', 'lb-m'), sideC = txt(g, 626, 176, '', 'lb-m tc-green');
    const R1 = ['Four spins, and every two of them shake hands once.', 'Count the handshakes one at a time.', 'Now list every (i, j) with i and j both from 1 to 4.', 'Cross out the diagonal, where i = j.', 'Grey out the boxes below the diagonal.', 'Keep the boxes above the diagonal, where i < j.'];
    const R2 = ['How many handshakes is that?', '', 'That makes 4 × 4 = 16 boxes, far more than 6.', 'A spin with itself is not a pair, so 16 − 4 = 12 boxes are left.', '(2,1) is the same pair as (1,2). Each pair below the diagonal repeats one above it.', 'Half of the 12 boxes are left, 12 ÷ 2 = 6, the same 6 handshakes. In general N(N − 1) ÷ 2.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const nShown = k === 0 ? 0 : k === 1 ? Math.min(6, Math.floor(S.t / 0.75) + 1) : 6;
        hs.forEach((l, n) => { op(l, n < nShown ? (k >= 2 && k < 5 ? 0.35 : 1) : 0); setAttr(l, 'class', k === 5 ? 's-green' : 's-ice'); });
        setText(cnt, k === 0 ? '' : 'handshakes ' + nShown);
        show(grid, k >= 2); op(grid, k === 2 ? S.e(0.6) : 1);
        cells.forEach(c => {
          const diag = c.i === c.j, low = c.i > c.j;
          let cls = 'f-surface s-line', tcls = 'lb-m', o = 1;
          if (diag && k >= 3) { cls = 'f-heat-soft s-heat'; tcls = 'lb-m tc-heat'; }
          if (low && k >= 4) { cls = 'f-panel s-line'; o = 0.3; }
          if (!diag && !low && k >= 5) { cls = 'f-green-soft s-green'; tcls = 'lb-m tc-green'; }
          setAttr(c.r, 'class', cls); setAttr(c.t, 'class', tcls); op(c.t, o); op(c.r, low && k >= 4 ? 0.55 : 1);
          if (c.x) op(c.x, k >= 3 ? (k === 3 ? S.e(0.6) : 1) : 0);
        });
        setText(sideA, k >= 2 ? '4 × 4 = 16' : ''); setText(sideB, k >= 3 ? '16 − 4 = 12' : ''); setText(sideC, k >= 5 ? '12 ÷ 2 = 6' : '');
        setText(r1, R1[k]); setText(r2, k === 1 ? (nShown < 6 ? 'Handshake ' + nShown + ' is ' + PAIRS[nShown - 1].map(x => x + 1).join(' with ') + '.' : 'Six handshakes. Each pair of spins shook hands exactly once.') : R2[k]);
        S.label();
      }
    };
  });

  /* fig-I3-s12: the pulls on spin 2 add up to its local field */
  addAnim('fig-I3-s12', () => {
    const g = $('I3s12-g'), r1 = $('I3s12-r1'), r2 = $('I3s12-r2');
    const S = stager('I3s12', 6, [4, 4.6, 4.6, 3.8, 4.6, 5.8]);
    const P = [[150, 54], [246, 198], [54, 198]], R = 20;
    const b12 = I3bond(g, P[0][0], P[0][1], P[1][0], P[1][1], R), b13 = I3bond(g, P[0][0], P[0][1], P[2][0], P[2][1], R), b23 = I3bond(g, P[1][0], P[1][1], P[2][0], P[2][1], R);
    b13.set(-1); // −(−1)(+1)(+1) = +1, unhappy
    txt(g, 212, 120, 'J₁₂ = 2', 'lb-xs', 'start'); txt(g, 88, 120, 'J₁₃ = −1', 'lb-xs', 'end'); txt(g, 150, 218, 'J₂₃ = 1', 'lb-xs');
    txt(g, 150, 18, 'h₁ = 0.5', 'lb-xs'); txt(g, 246, 238, 'h₂ = 0', 'lb-xs tc-ink3'); txt(g, 54, 238, 'h₃ = 0', 'lb-xs tc-ink3');
    const sp = P.map(([x, y]) => I3spin(g, x, y, R));
    sp[0].set(1); sp[1].set(-1); sp[2].set(1);
    txt(g, 184, 48, 's₁', 'lb-s', 'start'); txt(g, 280, 198, 's₂', 'lb-s', 'start'); txt(g, 22, 198, 's₃', 'lb-s', 'end');
    // the pull meter
    const AX = 430, Y = v => 190 - 40 * v;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(-1), x2: AX, y2: Y(4) });
    [-1, 0, 1, 2, 3, 4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(v), x2: AX, y2: Y(v) }); txt(g, AX - 9, Y(v), v > 0 ? '+' + v : I3n(v), 'lb-m', 'end'); });
    txt(g, AX, 12, 'pull on spin 2', 'lb-xs');
    const a1 = arrowEl(g, 'ice', 3, 9), a2 = arrowEl(g, 'ice', 3, 9), aL = arrowEl(g, 'gold', 4.5, 11), BX = 500;
    const l1 = txt(g, BX + 16, Y(1), 'J₁₂s₁ = +2', 'lb-mth', 'start'), l2 = txt(g, BX + 16, Y(2.5), 'J₂₃s₃ = +1', 'lb-mth', 'start');
    const lh = txt(g, BX + 16, Y(3.5), 'h₂ = 0 adds nothing', 'lb-xs', 'start');
    const lL = txt(g, 448, Y(3) - 18, 'L₂ = +3', 'lb-s tc-gold', 'start');
    const right = mk('g', {}, g);
    const sp2 = I3spin(right, 636, 112, 18); sp2.set(-1);
    txt(right, 636, 148, 's₂ = −1', 'lb-mth'); txt(right, 636, 172, '−s₂L₂ = +3', 'lb-mth tc-heat'); txt(right, 636, 194, 'unhappy', 'lb-xs tc-heat');
    const R1 = ['The triangle from step 4, in the state (+1, −1, +1).', 'Spin 1 pulls with J₁₂s₁ = 2 × (+1) = +2.', 'Spin 3 pulls with J₂₃s₃ = 1 × (+1) = +1.', 'Its own field is h₂ = 0.', 'Add the pulls. L₂ = 0 + 2 + 1 = 3.', 'Spin 2 points down, against its pull.'];
    const R2 = ['What pulls on spin 2? Its field, and its two neighbors.', 'A plus pull means "point up". Spin 1 is up and the bond likes to agree.', 'Spin 3 is up too, and this bond also likes to agree.', 'So the field adds nothing to the pull.', 'The gold arrow is the local field, L₂ = h₂ + J₁₂s₁ + J₂₃s₃.', 'So −s₂L₂ = −(−1)(3) = +3. The part of the energy that holds s₂ is above zero, so spin 2 is unhappy.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        op(sp[1].ring, k === 0 || k === 5 ? 1 : 0.5);
        b12.set(-1); b23.set(-1); // both unhappy in (+1, −1, +1): parts +2 and +1
        if (k === 1) { setAttr(b12.ln, 'class', 's-gold'); setAttr(b12.ln, 'stroke-dasharray', 'none'); }
        if (k === 2) { setAttr(b23.ln, 'class', 's-gold'); setAttr(b23.ln, 'stroke-dasharray', 'none'); }
        show(a1.g, k >= 1); if (k >= 1) a1.set(BX, Y(0), BX, Y(k === 1 ? 2 * e : 2));
        show(a2.g, k >= 2); if (k >= 2) a2.set(BX, Y(2), BX, Y(k === 2 ? 2 + e : 3));
        op(l1, k >= 1 ? 1 : 0); op(l2, k >= 2 ? 1 : 0); op(lh, k >= 3 ? 1 : 0);
        show(aL.g, k >= 4); if (k >= 4) aL.set(458, Y(0), 458, Y(k === 4 ? 3 * e : 3));
        op(lL, k >= 4 ? (k === 4 ? e : 1) : 0);
        show(right, k === 5); op(right, k === 5 ? S.e(0.6) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I3-s14: before and after flipping spin 2; the rest cancels */
  addAnim('fig-I3-s14', () => {
    const g = $('I3s14-g'), r1 = $('I3s14-r1'), r2 = $('I3s14-r2');
    const S = stager('I3s14', 5, [4.4, 5, 4.6, 4.6, 5.6]);
    const AX = 92, Y = v => 128 - 25 * v;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(-4), x2: AX, y2: Y(4) });
    [-4, -2, 0, 2, 4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(v), x2: AX, y2: Y(v) }); txt(g, AX - 9, Y(v), v > 0 ? '+' + v : I3n(v), 'lb-m', 'end'); });
    txt(g, AX, 12, 'energy', 'lb-xs');
    lineEl(g, 's-line', 1, { x1: AX, y1: Y(0), x2: 600, y2: Y(0), 'stroke-dasharray': '3 4' });
    // before column
    const bA = rectEl(g, 'f-heat-soft s-heat', 160, Y(3), 64, Y(0) - Y(3), { 'stroke-width': 1.4, rx: 3 });
    txt(g, 192, Y(1.9), '−s₂L₂', 'lb-mth'); txt(g, 192, Y(1.1), '= +3', 'lb-mth tc-heat');
    const bR = rectEl(g, 'f-line s-ink3', 228, Y(3.5), 20, Y(3) - Y(3.5), { 'stroke-width': 1 });
    txt(g, 256, Y(3.25), 'rest 0.5', 'lb-xs', 'start');
    const eB = lineEl(g, 's-gold', 3, { x1: 156, y1: Y(3.5), x2: 252, y2: Y(3.5) });
    txt(g, 192, Y(3.5) - 13, 'E = 3.5', 'lb-s tc-gold');
    txt(g, 204, 250, 'before the flip', 'lb-xs');
    // after column
    const aA = rectEl(g, 'f-green-soft s-green', 360, Y(0), 64, 0, { 'stroke-width': 1.4, rx: 3 });
    const aT1 = txt(g, 392, Y(-1.1), '+s₂L₂', 'lb-mth'), aT2 = txt(g, 392, Y(-1.9), '= −3', 'lb-mth tc-green');
    const aR = rectEl(g, 'f-line s-ink3', 428, Y(-2.5), 20, Y(-3) - Y(-2.5), { 'stroke-width': 1 });
    const aRl = txt(g, 456, Y(-2.75), 'rest 0.5', 'lb-xs', 'start');
    const eA = lineEl(g, 's-gold', 3, { x1: 424, y1: Y(-2.5), x2: 452, y2: Y(-2.5) });
    const eAl = txt(g, 392, Y(-3) + 15, 'E = −2.5', 'lb-s tc-gold');
    txt(g, 404, 250, 'after the flip', 'lb-xs');
    const gd1 = lineEl(g, 's-gold', 1, { x1: 252, y1: Y(3.5), x2: 548, y2: Y(3.5), 'stroke-dasharray': '3 4' });
    const gd2 = lineEl(g, 's-gold', 1, { x1: 452, y1: Y(-2.5), x2: 548, y2: Y(-2.5), 'stroke-dasharray': '3 4' });
    const dA = arrowEl(g, 'heat', 2.4, 10);
    const dL1 = txt(g, 560, Y(0.9), 'ΔE₂ = −6', 'lb-s tc-heat', 'start'), dL2 = txt(g, 560, Y(-0.1), '= 2 × (−1) × 3', 'lb-m', 'start');
    const R1 = ['Before the flip, E = 3.5.', 'Flip spin 2. Its part becomes +s₂L₂ = (−1)(3) = −3.', 'The rest does not hold s₂, so it stays at 0.5.', 'After the flip, E = −3 + 0.5 = −2.5.', 'ΔE₂ = 2s₂L₂ = 2 × (−1) × 3 = −6 ✔'];
    const R2 = ['It is the part that holds s₂, −s₂L₂ = +3, plus the rest, 0.5.', 'Here s₂ = −1 is the value before the flip. The size of the part stays 3, because L₂ did not change. Only its sign turned over.', 'The same small grey block sits in both columns, so it cancels when we subtract.', 'The energy fell from 3.5 to −2.5.', 'The change is the part that holds s₂ after (−3) minus before (+3). The rest never enters.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        const v = k === 0 ? 0 : k === 1 ? -3 * S.e(1.2) : -3;
        setAttr(aA, 'y', Y(0).toFixed(1)); setAttr(aA, 'height', (Y(v) - Y(0)).toFixed(1));
        op(aA, k >= 1 ? 1 : 0); op(aT1, k >= 1 ? (k === 1 ? S.e(1.2) : 1) : 0); op(aT2, k >= 1 ? (k === 1 ? S.e(1.2) : 1) : 0);
        op(aR, k >= 2 ? 1 : 0); op(aRl, k >= 2 ? 1 : 0);
        setAttr(bR, 'class', k === 2 ? 'f-gold s-gold' : 'f-line s-ink3'); setAttr(aR, 'class', k === 2 ? 'f-gold s-gold' : 'f-line s-ink3');
        op(eA, k >= 3 ? 1 : 0); op(eAl, k >= 3 ? 1 : 0); op(gd1, k >= 3 ? 1 : 0); op(gd2, k >= 3 ? 1 : 0);
        show(dA.g, k >= 3); if (k >= 3) dA.set(548, Y(3.5), 548, lerp(Y(3.5), Y(-2.5), k === 3 ? S.e(1) : 1));
        op(dL1, k >= 3 ? 1 : 0); op(dL2, k === 4 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I3-e1: a chain of three spins, three states */
  addAnim('fig-I3-e1', () => {
    const g = $('I3e1-g'), r1 = $('I3e1-r1'), r2 = $('I3e1-r2');
    const S = stager('I3e1', 6, [4, 5, 4.6, 4.6, 4.6, 5.8], 'I3-ex1-w');
    const P = [[90, 100], [230, 100], [370, 100]], R = 22;
    const b = [I3bond(g, P[0][0], P[0][1], P[1][0], P[1][1], R), I3bond(g, P[1][0], P[1][1], P[2][0], P[2][1], R)];
    txt(g, 160, 72, 'J₁₂ = 1', 'lb-xs'); txt(g, 300, 72, 'J₂₃ = 1', 'lb-xs');
    const sp = P.map(([x, y]) => I3spin(g, x, y, R));
    P.forEach(([x, y], i) => txt(g, x, 58, 's' + SUB[i], 'lb-s'));
    const pv = [txt(g, 160, 128, '', 'lb-s'), txt(g, 300, 128, '', 'lb-s')];
    const f1 = txt(g, 230, 178, 'E = −s₁s₂ − s₂s₃', 'lb-mth');
    const f2 = txt(g, 230, 208, '', 'lb-m');
    // energy ladder
    const AX = 560, Y = v => 130 - 30 * v;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(-3), x2: AX, y2: Y(3) });
    [-2, 0, 2].forEach(v => { lineEl(g, 's-ink3', 1, { x1: AX - 5, y1: Y(v), x2: AX + 5, y2: Y(v) }); txt(g, AX - 12, Y(v), v > 0 ? '+' + v : I3n(v), 'lb-m', 'end'); });
    txt(g, AX, 22, 'energy', 'lb-xs');
    const lad = [[-2, '↑↑↑', 2], [2, '↑↓↑', 3], [0, '↑↑↓', 4]].map(([v, s, k]) => ({ v, k, t: txt(g, AX + 16, Y(v), s, 'lb-m', 'start') }));
    const dot = circ(g, 'f-gold', AX, Y(0), 6);
    const ST = [[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, -1, 1], [1, 1, -1], [1, 1, -1]];
    const NUM = ['', '', '= −(+1)(+1) − (+1)(+1) = −1 − 1 = −2', '= −(+1)(−1) − (−1)(+1) = +1 + 1 = +2', '= −(+1)(+1) − (+1)(−1) = −1 + 1 = 0', 'happy 1, unhappy 1, so E = 1 − 1 = 0 ✔'];
    const R1 = ['Three spins in a row, J₁₂ = J₂₃ = 1.', 'Only two lines are left, E = −s₁s₂ − s₂s₃.', '↑↑↑ gives E = −1 − 1 = −2.', '↑↓↑ gives E = +1 + 1 = +2.', '↑↑↓ gives E = −1 + 1 = 0.', 'Check with bonds, E = (unhappy) − (happy) ✔'];
    const R2 = ['The ends are not linked and there are no fields. Follow the working below, one line at a time.', 'J₁₃ = 0 and every h = 0, so those lines of (10) are all 0.', 'Both bonds agree, and with J = 1 each happy bond gives −1.', 'The middle spin disagrees with both ends, so both bonds are unhappy, +1 each.', 'One bond is happy (−1) and one is unhappy (+1), so they cancel.', 'All up is the lowest of the three. The ladder shows all three energies.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, s = ST[k], pr = ST[Math.max(0, k - 1)], e = S.e(0.5);
        sp.forEach((o, i) => o.set(I3ease(pr[i], s[i], e)));
        const parts = [-s[0] * s[1], -s[1] * s[2]];
        b.forEach((o, i) => o.set(k >= 2 ? -parts[i] : 0));
        pv.forEach((t, i) => { setText(t, k >= 2 ? I3sg(parts[i]) : ''); setAttr(t, 'class', parts[i] < 0 ? 'lb-s tc-green' : 'lb-s tc-heat'); });
        op(f1, k >= 1 ? 1 : 0.35);
        setText(f2, NUM[k]);
        lad.forEach(l => { op(l.t, k >= l.k || k === 5 ? 1 : 0); setAttr(l.t, 'class', (k === l.k || (k === 5 && l.k === 4)) ? 'lb-m tc-gold' : 'lb-m'); });
        const E = parts[0] + parts[1];
        show(dot, k >= 2); dot.setAttribute('cy', Y(E).toFixed(1));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I3-e2: a triangle with a field, the flip rule against a recount */
  addAnim('fig-I3-e2', () => {
    const g = $('I3e2-g'), r1 = $('I3e2-r1'), r2 = $('I3e2-r2');
    const S = stager('I3e2', 6, [4, 4.8, 5.6, 5, 5, 6], 'I3-ex2-w');
    const P = [[150, 56], [244, 200], [56, 200]], R = 20;
    const b12 = I3bond(g, P[0][0], P[0][1], P[1][0], P[1][1], R), b13 = I3bond(g, P[0][0], P[0][1], P[2][0], P[2][1], R), b23 = I3bond(g, P[1][0], P[1][1], P[2][0], P[2][1], R);
    txt(g, 212, 122, 'J₁₂ = 2', 'lb-xs', 'start'); txt(g, 88, 122, 'J₁₃ = −1', 'lb-xs', 'end'); txt(g, 150, 222, 'J₂₃ = 1', 'lb-xs');
    txt(g, 150, 20, 'h₁ = 0.5', 'lb-xs');
    const sp = P.map(([x, y]) => I3spin(g, x, y, R));
    txt(g, 184, 50, 's₁', 'lb-s', 'start'); txt(g, 278, 200, 's₂', 'lb-s', 'start'); txt(g, 24, 200, 's₃', 'lb-s', 'end');
    const pv = [txt(g, 178, 142, '', 'lb-s'), txt(g, 122, 142, '', 'lb-s'), txt(g, 150, 182, '', 'lb-s')];
    // the bill
    const LX = 312, RY = k => 46 + 24 * k;
    const SYM = ['−J₁₂s₁s₂', '−J₁₃s₁s₃', '−J₂₃s₂s₃', '−h₁s₁'];
    const lines = SYM.map((s, k) => txt(g, LX, RY(k), s, 'lb-m', 'start'));
    const eL = txt(g, LX, 150, '', 'lb-s tc-gold', 'start');
    const lL = txt(g, LX, 182, '', 'lb-m', 'start'), dL = txt(g, LX, 206, '', 'lb-m', 'start');
    // energy scale
    const AX = 602, Y = v => 152 - 28 * v;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(-3), x2: AX, y2: Y(4) });
    [-2, 0, 2, 4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(v), x2: AX, y2: Y(v) }); txt(g, AX - 9, Y(v), v > 0 ? '+' + v : I3n(v), 'lb-m', 'end'); });
    txt(g, AX, 16, 'energy', 'lb-xs');
    const dB = circ(g, 'f-gold', AX, Y(3.5), 6), dB2 = txt(g, AX + 12, Y(3.5), '3.5', 'lb-m tc-gold', 'start');
    const dAf = circ(g, 'f-gold', AX, Y(-2.5), 6), dA2 = txt(g, AX + 12, Y(-2.5), '−2.5', 'lb-m tc-gold', 'start');
    const arr = arrowEl(g, 'heat', 2.4, 10), arrL = txt(g, AX + 48, Y(0.5), '−6', 'lb-s tc-heat', 'end');
    const ST0 = [1, -1, 1], ST1 = [1, 1, 1];
    const val = s => [-2 * s[0] * s[1], 1 * s[0] * s[2], -1 * s[1] * s[2], -0.5 * s[0]];
    const NUMS = s => ['−(2)(' + I3sp(s[0]) + ')(' + I3sp(s[1]) + ') = ', '−(−1)(' + I3sp(s[0]) + ')(' + I3sp(s[2]) + ') = ', '−(1)(' + I3sp(s[1]) + ')(' + I3sp(s[2]) + ') = ', '−(0.5)(' + I3sp(s[0]) + ') = '];
    const R1 = ['A triangle with J₁₂ = 2, J₁₃ = −1, J₂₃ = 1 and h₁ = 0.5.', 'Four lines of the bill are left.', 'E = 2 + 1 + 1 − 0.5 = 3.5.', 'L₂ = h₂ + J₁₂s₁ + J₂₃s₃ = 0 + 2 + 1 = 3.', 'ΔE₂ = 2 × (−1) × 3 = −6.', 'Recount (+1, +1, +1). E = −2 + 1 − 1 − 0.5 = −2.5 ✔'];
    const R2 = ['The state is (+1, −1, +1). Follow the working below, one line at a time.', 'h₂ = h₃ = 0, so the field lines of spins 2 and 3 are 0.', 'Three bonds are unhappy, and spin 1 is happy in its field. The gold dot marks 3.5.', 'Both of spin 2\'s bonds pull it up. It points down, against a pull of 3.', 'Spin 2 flips, and the flip rule says the energy falls by 6, to 3.5 − 6 = −2.5.', 'Adding up every line again gives the same −2.5 that the flip rule predicted.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, s = k >= 4 ? ST1 : ST0;
        const v2 = k === 4 ? I3ease(-1, 1, S.e(0.6)) : s[1];
        sp[0].set(1); sp[1].set(v2); sp[2].set(1);
        op(sp[1].ring, k === 3 || k === 4 ? 1 : 0);
        const vv = val(s);
        b12.set(k >= 2 ? -vv[0] : 0); b13.set(k >= 2 ? -vv[1] : 0); b23.set(k >= 2 ? -vv[2] : 0);
        if (k === 3) { setAttr(b12.ln, 'class', 's-gold'); setAttr(b23.ln, 'class', 's-gold'); setAttr(b12.ln, 'stroke-dasharray', 'none'); setAttr(b23.ln, 'stroke-dasharray', 'none'); }
        const showVals = k === 2 || k === 3 || k === 5;
        pv.forEach((t, i) => { setText(t, showVals ? I3sg(vv[i]) : ''); setAttr(t, 'class', vv[i] < 0 ? 'lb-s tc-green' : 'lb-s tc-heat'); });
        const nm = NUMS(s);
        lines.forEach((t, i) => { setText(t, k === 0 ? '' : k === 1 || k === 4 ? SYM[i] : SYM[i] + ' = ' + nm[i] + I3sg(vv[i])); });
        setText(eL, k === 0 || k === 1 ? '' : k === 5 ? 'E = −2 + 1 − 1 − 0.5 = −2.5 ✔' : 'E = 2 + 1 + 1 − 0.5 = 3.5');
        setText(lL, k >= 3 ? 'L₂ = 0 + 2 × (+1) + 1 × (+1) = 3' : '');
        setText(dL, k >= 4 ? 'ΔE₂ = 2s₂L₂ = 2 × (−1) × 3 = −6' : '');
        op(dB, k >= 2 ? 1 : 0); op(dB2, k >= 2 ? 1 : 0);
        op(dAf, k >= 4 ? 1 : 0); op(dA2, k >= 4 ? 1 : 0);
        show(arr.g, k >= 4); if (k >= 4) arr.set(AX + 60, Y(3.5), AX + 60, lerp(Y(3.5), Y(-2.5), k === 4 ? S.e(1.2) : 1));
        op(arrL, k >= 4 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I3-e3: a ring of four spins with every J = 1 */
  addAnim('fig-I3-e3', () => {
    const g = $('I3e3-g'), r1 = $('I3e3-r1'), r2 = $('I3e3-r2');
    const S = stager('I3e3', 7, [4, 5, 4.4, 4.8, 4.8, 4.6, 6], 'I3-ex3-w');
    const P = [[90, 66], [250, 66], [250, 198], [90, 198]], R = 21;
    const RB = [[0, 1], [1, 2], [2, 3], [3, 0]];
    const b = RB.map(([i, j]) => I3bond(g, P[i][0], P[i][1], P[j][0], P[j][1], R));
    txt(g, 170, 132, 'every J = 1', 'lb-xs');
    const sp = P.map(([x, y]) => I3spin(g, x, y, R));
    [[56, 66, 'end'], [284, 66, 'start'], [284, 198, 'start'], [56, 198, 'end']].forEach(([x, y, a], i) => txt(g, x, y, 's' + SUB[i], 'lb-s', a));
    const pv = [[170, 46, 'middle'], [266, 132, 'start'], [170, 218, 'middle'], [74, 132, 'end']].map(([x, y, a]) => txt(g, x, y, '', 'lb-s', a));
    const foot = txt(g, 170, 248, '', 'lb-m');
    // energy ladder
    const AX = 470, Y = v => 130 - 20 * v;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(-5), x2: AX, y2: Y(5) });
    [-4, 0, 4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: AX - 5, y1: Y(v), x2: AX + 5, y2: Y(v) }); txt(g, AX - 12, Y(v), v > 0 ? '+' + v : I3n(v), 'lb-m', 'end'); });
    txt(g, AX, 16, 'energy', 'lb-xs');
    const lad = [[-4, '↑↑↑↑', 2, 486], [0, '↓↑↑↑', 3, 486], [0, '↓↓↑↑', 4, 548], [4, '↑↓↑↓', 5, 486]].map(([v, s, k, x]) => ({ v, k, t: txt(g, x, Y(v), s, 'lb-m', 'start') }));
    const dot = circ(g, 'f-gold', AX, Y(-4), 6);
    const arr = arrowEl(g, 'heat', 2.4, 10), arrL = txt(g, 614, Y(-2), 'ΔE₁ = +4', 'lb-m tc-heat', 'end');
    const ST = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [-1, 1, 1, 1], [-1, -1, 1, 1], [1, -1, 1, -1], [-1, 1, 1, 1]];
    const R1 = ['Four spins in a ring, every J = 1, no fields.', 'E = −s₁s₂ − s₂s₃ − s₃s₄ − s₄s₁.', 'All up, ↑↑↑↑. E = −1 − 1 − 1 − 1 = −4.', 'One flipped, ↓↑↑↑. E = +1 + 1 − 1 − 1 = 0.', 'Two neighbors flipped, ↓↓↑↑. E = −1 + 1 − 1 + 1 = 0.', 'Alternating, ↑↓↑↓. E = +1 + 1 + 1 + 1 = +4.', 'Check with the flip rule. ΔE₁ = 2 × (+1) × 2 = +4 ✔'];
    const R2 = ['Follow the working below, one line at a time.', 'Each happy bond adds −1 and each unhappy bond adds +1.', 'All four bonds are happy, the lowest energy a ring like this can have.', 'Spin 1 disagrees with both of its neighbors, spins 2 and 4.', 'The two unhappy bonds are 2–3 and 4–1, where a down spin meets an up spin.', 'Every bond is unhappy, the highest energy of all.', 'From all up, spin 1 feels L₁ = J₁₂s₂ + J₁₄s₄ = 1 + 1 = 2. Flipping it costs 4, so E goes from −4 to 0, as line 3 found.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, s = ST[k], pr = k === 6 ? [1, 1, 1, 1] : ST[Math.max(0, k - 1)], e = S.e(k === 6 ? 1.2 : 0.5);
        sp.forEach((o, i) => o.set(I3ease(pr[i], s[i], k === 6 ? sm(S.t / 1.2 - 0.6) : e)));
        const parts = RB.map(([i, j]) => -s[i] * s[j]);
        b.forEach((o, i) => o.set(k >= 2 ? -parts[i] : 0));
        pv.forEach((t, i) => { setText(t, k >= 2 ? I3sg(parts[i]) : ''); setAttr(t, 'class', parts[i] < 0 ? 'lb-s tc-green' : 'lb-s tc-heat'); });
        const E = parts.reduce((a, x) => a + x, 0), nh = parts.filter(x => x < 0).length;
        setText(foot, k === 0 ? '' : k === 1 ? 'happy bond −1 · unhappy bond +1' : 'happy ' + nh + ' · unhappy ' + (4 - nh) + ' · E = ' + I3n(E));
        lad.forEach(l => { op(l.t, k >= l.k ? 1 : 0); setAttr(l.t, 'class', k === l.k || (k === 6 && l.k === 3) ? 'lb-m tc-gold' : 'lb-m'); });
        show(dot, k >= 2); dot.setAttribute('cy', Y(k === 6 ? lerp(-4, 0, S.e(1.6)) : E).toFixed(1));
        show(arr.g, k === 6); if (k === 6) arr.set(624, Y(-4), 624, lerp(Y(-4), Y(0), S.e(1.6)));
        op(arrL, k === 6 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-I3-m": {"steps": [[0, 0], [0, 81], [132, 197], [216, 281], [288, 353], [365, 430], [437, 502]]},
    "fig-I3-s5": {"steps": [[83, 83], [84, 97], [148, 161], [212, 225], [277, 316], [369, 462], [478, 494]]},
    "fig-I3-s7": {"steps": [[71, 71], [72, 148], [184, 197], [264, 277], [348, 350], [432, 434]]},
    "fig-I3-s12": {"steps": [[79, 79], [80, 101], [172, 193], [264, 265], [341, 362], [433, 446]]},
    "fig-I3-s14": {"steps": [[87, 87], [88, 113], [188, 189], [280, 301], [372, 374]]},
    "fig-I3-e1": {"steps": [[79, 79], [80, 81], [180, 181], [272, 283], [365, 376], [456, 458]]},
    "fig-I3-e2": {"steps": [[79, 79], [80, 81], [176, 177], [288, 289], [389, 414], [488, 490]]},
    "fig-I3-e3": {"steps": [[79, 79], [80, 81], [180, 181], [268, 279], [365, 376], [461, 472], [553, 593]]}
  });
})();
