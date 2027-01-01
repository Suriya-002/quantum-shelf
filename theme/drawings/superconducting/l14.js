// The drawings of lesson 14, "Catching errors, and growing the machine". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, H, arrowEl, axes, circ, clamp, clear, fmt, fx, lerp, line, lineEl, mk, op, pathEl, pathOf, pos, pressed, rectEl, setAttr, setText, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const L14h = (el, s) => { if (el && el._h !== s) { el.innerHTML = s; el._h = s; } };
  // the checks of a distance-d surface code; type 'b' sees bit flips (X), type 'p' sees phase flips (Z)
  const L14code = d => {
    const ch = [];
    for (let r = 0; r < d - 1; r++) for (let c = 0; c < d - 1; c++) ch.push({ type: (r + c) % 2 === 0 ? 'b' : 'p', q: [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]], kind: 'sq', r, c });
    for (let c = 0; c < d - 1; c += 2) ch.push({ type: 'p', q: [[0, c], [0, c + 1]], kind: 'top', c });
    for (let c = 1; c < d - 1; c += 2) ch.push({ type: 'p', q: [[d - 1, c], [d - 1, c + 1]], kind: 'bot', c });
    for (let r = 1; r < d - 1; r += 2) ch.push({ type: 'b', q: [[r, 0], [r + 1, 0]], kind: 'left', r });
    for (let r = 0; r < d - 1; r += 2) ch.push({ type: 'b', q: [[r, d - 1], [r + 1, d - 1]], kind: 'right', r });
    return ch;
  };
  const L14cls = t => (t === 'b' ? 'f-ice-soft s-ice' : 'f-violet-soft s-violet');
  // draw a patch with its top-left data qubit at (x0, y0) and spacing S
  const L14patch = (g, d, x0, y0, S, rq) => {
    const P = (r, c) => [x0 + S * c, y0 + S * r], h = S / 2;
    const cg = mk('g', {}, g), dg = mk('g', {}, g);
    const checks = L14code(d).map(c => {
      let el, ctr;
      if (c.kind === 'sq') { const [x, y] = P(c.r, c.c); el = rectEl(cg, L14cls(c.type), x, y, S, S, { 'stroke-width': 1 }); ctr = [x + h, y + h]; }
      else if (c.kind === 'top') { const [x, y] = P(0, c.c); el = mk('path', { class: L14cls(c.type), 'stroke-width': 1, d: `M${x} ${y} A${h} ${h} 0 0 1 ${x + S} ${y} Z` }, cg); ctr = [x + h, y - S * 0.22]; }
      else if (c.kind === 'bot') { const [x, y] = P(d - 1, c.c); el = mk('path', { class: L14cls(c.type), 'stroke-width': 1, d: `M${x} ${y} A${h} ${h} 0 0 0 ${x + S} ${y} Z` }, cg); ctr = [x + h, y + S * 0.22]; }
      else if (c.kind === 'left') { const [x, y] = P(c.r, 0); el = mk('path', { class: L14cls(c.type), 'stroke-width': 1, d: `M${x} ${y} A${h} ${h} 0 0 0 ${x} ${y + S} Z` }, cg); ctr = [x - S * 0.22, y + h]; }
      else { const [x, y] = P(c.r, d - 1); el = mk('path', { class: L14cls(c.type), 'stroke-width': 1, d: `M${x} ${y} A${h} ${h} 0 0 1 ${x} ${y + S} Z` }, cg); ctr = [x + S * 0.22, y + h]; }
      return Object.assign(c, { el, ctr, base: L14cls(c.type) });
    });
    const data = [];
    for (let r = 0; r < d; r++) for (let c = 0; c < d; c++) { const [x, y] = P(r, c); data.push({ r, c, x, y, el: circ(dg, 'f-surface s-ink2', x, y, rq, { 'stroke-width': 1.5 }) }); }
    return { P, checks, data, cg, dg };
  };
  const L14pop = m => { let n = 0; while (m) { n += m & 1; m >>= 1; } return n; };
  const L14list = a => (a.length === 1 ? String(a[0]) : a.length === 2 ? a[0] + ' and ' + a[1] : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);

  /* fig-L14-m: a distance-3 patch you can drop errors on */
  addAnim('fig-L14-m', () => {
    const g = $('L14m-g'), r1 = $('L14m-r1'), r2 = $('L14m-r2');
    const X0 = 112, Y0 = 72, S = 78;
    const pt = L14patch(g, 3, X0, Y0, S, 15);
    const chk = pt.checks;
    const dots = chk.map(c => circ(g, 'f-gold', c.ctr[0], c.ctr[1], 6, { opacity: 0 }));
    pt.data.forEach((q, i) => txt(pt.dg, q.x, q.y, String(i + 1), 'lb-s'));
    const badges = pt.data.map(q => ['X', 'Z'].map((s, j) => { const bg = mk('g', {}, g); rectEl(bg, 'f-heat-soft s-heat', q.x + 9, q.y + (j ? 4 : -22), 18, 18, { rx: 4, 'stroke-width': 1.4 }); txt(bg, q.x + 18, q.y + (j ? 13 : -13), s, 'lb-g tc-heat'); return bg; }));
    const rings = pt.data.map(q => circ(g, 's-green', q.x, q.y, 22, { fill: 'none', 'stroke-width': 2.6, 'stroke-dasharray': '5 3', opacity: 0 }));
    // legend and status
    const LX = 392;
    rectEl(g, 'f-ice-soft s-ice', LX, 46, 16, 16, { 'stroke-width': 1 }); txt(g, LX + 24, 54, 'bit-flip check', 'lb-xs', 'start');
    rectEl(g, 'f-violet-soft s-violet', LX, 72, 16, 16, { 'stroke-width': 1 }); txt(g, LX + 24, 80, 'phase-flip check', 'lb-xs', 'start');
    circ(g, 'f-gold', LX + 8, 106, 6); txt(g, LX + 24, 106, 'lit check', 'lb-xs', 'start');
    rectEl(g, 'f-heat-soft s-heat', LX, 123, 16, 16, { rx: 4, 'stroke-width': 1.4 }); txt(g, LX + 24, 131, 'error, X or Z', 'lb-xs', 'start');
    circ(g, 's-green', LX + 8, 158, 9, { fill: 'none', 'stroke-width': 2.2, 'stroke-dasharray': '4 2' }); txt(g, LX + 24, 158, 'most likely fix', 'lb-xs', 'start');
    const sE = txt(g, LX, 198, '', 'lb-m', 'start'), sL = txt(g, LX, 222, '', 'lb-m', 'start'), sF = txt(g, LX, 248, '', 'lb-s', 'start');
    // syndromes of every error pattern, for the decoder
    const qIdx = (r, c) => r * 3 + c;
    const synOf = (m, type) => { let s = 0; chk.forEach((c, i) => { if (c.type === type) { let par = 0; c.q.forEach(([r, cc]) => { par ^= (m >> qIdx(r, cc)) & 1; }); if (par) s |= 1 << i; } }); return s; };
    const masks = Array.from({ length: 512 }, (_, m) => m).sort((a, b) => L14pop(a) - L14pop(b) || a - b);
    const span = type => { const gens = chk.filter(c => c.type === type).map(c => c.q.reduce((a, [r, cc]) => a | (1 << qIdx(r, cc)), 0)); const out = new Set([0]); gens.forEach(gm => { Array.from(out).forEach(v => out.add(v ^ gm)); }); return out; };
    const spanP = span('p'), spanB = span('b');
    const best = (m, type) => { const s = synOf(m, type); for (const c of masks) if (synOf(c, type) === s) return c; return 0; };
    const bits = m => { const a = []; for (let i = 0; i < 9; i++) if ((m >> i) & 1) a.push(i + 1); return a; };
    let ex = 0, ez = 0, kind = 'x', demo = !reduceMotion, di = 0, T = 3;
    const DEMO = [[16, 0], [1, 0], [0, 16], [0, 4], [24, 0], [2, 128], [257, 0]];
    const tB = [$('L14m-x'), $('L14m-z')];
    const setKind = k => { kind = k; pressed(tB, k === 'x' ? 0 : 1); };
    tB[0].addEventListener('click', () => { demo = false; setKind('x'); });
    tB[1].addEventListener('click', () => { demo = false; setKind('z'); });
    for (let i = 0; i < 9; i++) $('L14m-q' + (i + 1)).addEventListener('click', () => { demo = false; T = 9; if (kind === 'x') ex ^= 1 << i; else ez ^= 1 << i; });
    $('L14m-clr').addEventListener('click', () => { demo = false; T = 9; ex = 0; ez = 0; });
    if (demo) { ex = DEMO[0][0]; ez = DEMO[0][1]; T = 0; }
    const CY = 5.6;
    return {
      step(dt) { if (!demo) return; T += dt; if (T >= CY) { T = 0; di = (di + 1) % DEMO.length; ex = DEMO[di][0]; ez = DEMO[di][1]; setKind(ez && !ex ? 'z' : 'x'); } },
      draw() {
        const showE = !demo || T > 0.5, showL = !demo || T > 1.3, showF = !demo || T > 2.3;
        const sb = synOf(ex, 'b'), sp = synOf(ez, 'p');
        const gx = best(ex, 'b'), gz = best(ez, 'p');
        chk.forEach((c, i) => {
          const lit = showL && (((c.type === 'b' ? sb : sp) >> i) & 1) === 1;
          setAttr(c.el, 'class', lit ? 'f-gold-soft s-gold' : c.base);
          setAttr(c.el, 'stroke-width', lit ? 3 : 1);
          op(dots[i], lit ? 1 : 0);
        });
        pt.data.forEach((q, i) => {
          op(badges[i][0], showE && ((ex >> i) & 1) ? 1 : 0); op(badges[i][1], showE && ((ez >> i) & 1) ? 1 : 0);
          op(rings[i], showF && (((gx | gz) >> i) & 1) ? 1 : 0);
        });
        const nb = L14pop(sb), np = L14pop(sp), xs = bits(ex), zs = bits(ez);
        const okX = spanP.has(ex ^ gx), okZ = spanB.has(ez ^ gz), ok = okX && okZ;
        setText(sE, 'errors · ' + (L14pop(ex) + L14pop(ez)));
        setText(sL, 'lit checks · ' + (showL ? nb + np : 0));
        const fx = bits(gx | gz);
        setText(sF, !(ex | ez) ? 'all quiet' : !showF ? 'decoding…' : (ok ? 'fix · qubit' + (fx.length > 1 ? 's ' : ' ') + L14list(fx) : 'fix goes wrong'));
        setAttr(sF, 'class', 'lb-s ' + (!(ex | ez) || !showF ? 'tc-ink' : ok ? 'tc-green' : 'tc-heat'));
        if (!(ex | ez)) { setText(r1, 'No errors, so every check is dark.'); setText(r2, 'Choose bit flip or phase flip, then press a qubit to drop that error on it.'); return; }
        const parts = [];
        if (xs.length) parts.push((xs.length === 1 ? 'A bit flip on qubit ' : 'Bit flips on qubits ') + L14list(xs));
        if (zs.length) parts.push((zs.length === 1 ? (parts.length ? 'a phase flip on qubit ' : 'A phase flip on qubit ') : (parts.length ? 'phase flips on qubits ' : 'Phase flips on qubits ')) + L14list(zs));
        const lit = [];
        if (xs.length) lit.push(nb + (nb === 1 ? ' bit-flip check' : ' bit-flip checks'));
        if (zs.length) lit.push(np + (np === 1 ? ' phase-flip check' : ' phase-flip checks'));
        setText(r1, parts.join(' and ') + ' light' + (xs.length + zs.length === 1 ? 's ' : ' ') + lit.join(' and ') + '.');
        if (!showL) { setText(r2, 'Each check compares the data qubits at its corners. It never reads their values.'); return; }
        if (!showF) { setText(r2, 'A check lights when an odd number of errors of its kind sit at its corners. Now the decoder looks for the most likely errors.'); return; }
        const same = gx === ex && gz === ez;
        if (ok && same) setText(r2, 'The lit checks point to qubit' + (fx.length > 1 ? 's ' : ' ') + L14list(fx) + ', so the fix is to flip ' + (fx.length > 1 ? 'them' : 'it') + ' back. No check ever reads a data qubit’s value.');
        else if (ok) setText(r2, 'The most likely fix is qubit' + (fx.length > 1 ? 's ' : ' ') + L14list(fx) + '. That isn’t exactly where the errors were, yet it works, because errors and fix together form a pattern that every check ignores.');
        else setText(r2, 'The most likely fix, qubit' + (fx.length > 1 ? 's ' : ' ') + L14list(fx) + ', joins the errors into a chain across the grid and flips the stored value. A distance-3 code can only promise to fix 1 error.');
      }
    };
  });

  /* fig-L14-s3: a helper qubit asks "same or different?" */
  addAnim('fig-L14-s3', () => {
    const g = $('L14s3-g'), r1 = $('L14s3-r1'), r2 = $('L14s3-r2');
    const S = stager('L14s3', 5, [3.8, 3.8, 4.4, 4.8, 5.6]);
    const A = [116, 70], B = [264, 70], H = [190, 178];
    lineEl(g, 's-line', 3, { x1: A[0], y1: A[1], x2: H[0], y2: H[1] }); lineEl(g, 's-line', 3, { x1: B[0], y1: B[1], x2: H[0], y2: H[1] });
    const cA = circ(g, 'f-ice-soft s-ice', A[0], A[1], 24, { 'stroke-width': 2 }), cB = circ(g, 'f-ice-soft s-ice', B[0], B[1], 24, { 'stroke-width': 2 });
    const vA = txt(g, A[0], A[1], '0', 'lb-xl'), vB = txt(g, B[0], B[1], '0', 'lb-xl');
    txt(g, A[0], 30, 'data qubit 1', 'lb-xs'); txt(g, B[0], 30, 'data qubit 2', 'lb-xs');
    const hb = rectEl(g, 'f-gold-soft s-gold', H[0] - 24, H[1] - 24, 48, 48, { rx: 10, 'stroke-width': 2 });
    const vH = txt(g, H[0], H[1], '0', 'lb-xl');
    txt(g, H[0], 222, 'helper, measured at the end', 'lb-xs');
    const fl = txt(g, H[0] + 36, H[1], '', 'lb-m', 'start');
    const pA = circ(g, 'f-heat', A[0], A[1], 6), pB = circ(g, 'f-heat', B[0], B[1], 6);
    // the table
    const TX = [392, 486, 590], TY = [44, 80, 112, 144];
    txt(g, TX[0], TY[0], 'data', 'lb-xs'); txt(g, TX[1], TY[0], 'flips', 'lb-xs'); txt(g, TX[2], TY[0], 'helper reads', 'lb-xs');
    lineEl(g, 's-line', 1, { x1: 352, y1: 58, x2: 660, y2: 58 });
    const ROWS = [['0 0', '0', '0 · same'], ['0 1', '1', '1 · different'], ['1 1', '2', '0 · same']];
    const rows = ROWS.map((rw, i) => { const rg = mk('g', {}, g); rw.forEach((s, j) => txt(rg, TX[j], TY[i + 1], s, j === 2 ? 'lb-m tc-ink' : 'lb-m')); return rg; });
    const mix = mk('g', {}, g);
    rectEl(mix, 'f-green-soft s-green', 352, 168, 308, 72, { rx: 10, 'stroke-width': 1.2 });
    txt(mix, 506, 186, 'a mix of 00 and 11', 'lb-xs');
    txt(mix, 506, 208, '00 part · same, 11 part · same', 'lb-m tc-green');
    txt(mix, 506, 228, 'helper reads 0 for certain', 'lb-xs tc-green');
    const VAL = [[0, 0], [0, 0], [0, 1], [1, 1], [-1, -1]];
    const R1 = ['A helper qubit starts at 0, linked to two data qubits.', 'Both data qubits hold 0, so the helper is flipped 0 times.', 'One holds 0 and one holds 1, so the helper is flipped once.', 'Both hold 1, so the helper is flipped twice.', 'Now the data hold a mix, both 0 in one part and both 1 in the other.'];
    const R2 = ['A gate flips the helper once for each data qubit that holds 1. Then only the helper is measured.', 'The helper reads 0, which means same.', 'The helper reads 1, which means different.', 'Two flips land it back at 0, which means same. The helper can’t tell 00 from 11.', 'Both parts say same, so the helper reads 0 for certain and the mix is left untouched.'];
    const trav = (c, P0, u) => { pos(c, lerp(P0[0], H[0], u), lerp(P0[1], H[1], u)); op(c, u > 0 && u < 1 ? 1 : 0); };
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, T = S.t, [a, b] = VAL[k];
        setText(vA, a < 0 ? 'mix' : String(a)); setText(vB, b < 0 ? 'mix' : String(b));
        setAttr(vA, 'class', a < 0 ? 'lb-s' : 'lb-xl'); setAttr(vB, 'class', b < 0 ? 'lb-s' : 'lb-xl');
        setAttr(cA, 'class', a === 1 ? 'f-heat-soft s-heat' : a < 0 ? 'f-green-soft s-green' : 'f-ice-soft s-ice');
        setAttr(cB, 'class', b === 1 ? 'f-heat-soft s-heat' : b < 0 ? 'f-green-soft s-green' : 'f-ice-soft s-ice');
        const uA = a === 1 ? clamp((T - 0.6) / 1, 0, 1) : 0;
        const uB = b === 1 ? clamp((T - (a === 1 ? 1.9 : 0.6)) / 1, 0, 1) : 0;
        trav(pA, A, uA); trav(pB, B, uB);
        const flips = (uA >= 1 ? 1 : 0) + (uB >= 1 ? 1 : 0);
        setText(vH, String(flips % 2)); setText(fl, k >= 1 && k <= 3 ? 'flips ' + flips : '');
        const RV = [0.4, 1.7, 3];
        rows.forEach((rg, i) => { show(rg, k > i); op(rg, k === i + 1 ? clamp((T - RV[i]) / 0.6, 0, 1) : 1); });
        show(mix, k === 4); op(mix, S.e(1.2));
        setAttr(hb, 'class', k === 2 && flips === 1 ? 'f-heat-soft s-heat' : 'f-gold-soft s-gold');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-s6: the eight cases of three copies */
  addAnim('fig-L14-s6', () => {
    const g = $('L14s6-g'), r1 = $('L14s6-r1'), r2 = $('L14s6-r2');
    const S = stager('L14s6', 6, [4.2, 4.8, 5, 4.4, 4.8, 5.8]);
    const PAT = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const GRP = [0, 1, 1, 1, 2, 2, 2, 3], FORM = ['(1 − p)³', 'p(1 − p)²', 'p²(1 − p)', 'p³'], VALS = ['0.729', '0.081', '0.009', '0.001'];
    const YR = PAT.map((_, i) => 48 + i * 26 + GRP[i] * 8);
    txt(g, 164, 20, 'pattern', 'lb-xs'); txt(g, 274, 20, 'chance', 'lb-xs'); txt(g, 380, 20, 'p = 0.1', 'lb-xs');
    const GN = ['no flip', '1 flip', '2 flips', '3 flips'];
    [0, 1, 2, 3].forEach(k => { const ys = YR.filter((_, i) => GRP[i] === k); txt(g, 34, (ys[0] + ys[ys.length - 1]) / 2, GN[k], 'lb-xs', 'start'); });
    const rows = PAT.map((p, i) => {
      const y = YR[i];
      const hl = rectEl(g, 'f-heat-soft', 120, y - 12, 300, 24, { rx: 6, opacity: 0 });
      const rg = mk('g', {}, g);
      p.forEach((f, j) => { circ(rg, f ? 'f-heat-soft s-heat' : 'f-green-soft s-green', 140 + j * 24, y, 9, { 'stroke-width': 1.5 }); txt(rg, 140 + j * 24, y, f ? '✗' : '✓', 'lb-g ' + (f ? 'tc-heat' : 'tc-green')); });
      txt(rg, 230, y, FORM[GRP[i]], 'lb-m', 'start'); txt(rg, 380, y, VALS[GRP[i]], 'lb-m');
      return { hl, rg, gr: GRP[i] };
    });
    const br2 = mk('g', {}, g);
    mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 1.6, d: `M426 ${YR[4] - 10} H434 V${YR[6] + 10} H426` }, br2);
    txt(br2, 442, YR[5], '3 × 0.009 = 0.027', 'lb-m tc-heat', 'start');
    const br3 = txt(g, 442, YR[7], 'p³ = 0.001', 'lb-m tc-heat', 'start');
    const sum = mk('g', {}, g);
    rectEl(sum, 'f-gold-soft s-gold', 446, 40, 214, 96, { rx: 10, 'stroke-width': 1.2 });
    const s1 = txt(sum, 553, 62, '', 'lb-m tc-ink'), s2 = txt(sum, 553, 88, '', 'lb-m tc-ink'), s3 = txt(sum, 553, 114, '', 'lb-m tc-gold');
    const R1 = ['Each of 3 copies is fine (✓) or flipped (✗). That makes 2 × 2 × 2 = 8 patterns.', 'Multiply the three chances in each pattern, by the “and” rule.', 'The vote fails with exactly two flips, in 3 patterns.', 'It also fails when all three flip, in 1 pattern.', 'The two cases can’t happen together, so their chances add.', 'Multiply out and tidy.'];
    const R2 = ['A copy is fine with chance 1 − p and flipped with chance p. The numbers on the right use p = 0.1.', 'For example ✗✗✓ has chance p × p × (1 − p) = p²(1 − p) = 0.1 × 0.1 × 0.9 = 0.009.', 'Each has chance p²(1 − p), so together 3p²(1 − p) = 3 × 0.009 = 0.027.', 'Its chance is p³ = 0.1 × 0.1 × 0.1 = 0.001.', 'P(fail) = 3p²(1 − p) + p³ = 0.027 + 0.001 = 0.028.', '3p² − 3p³ + p³ = 3p² − 2p³. With p = 0.1 that is 0.03 − 0.002 = 0.028 ✔'];
    const SUM = [['', '', ''], ['', '', ''], ['', '', ''], ['', '', ''], ['P(fail) = 3p²(1 − p) + p³', '= 0.027 + 0.001', '= 0.028'], ['3p² − 3p³ + p³', '= 3p² − 2p³', '= 0.03 − 0.002 = 0.028']];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        rows.forEach((rw, i) => {
          const fail = (k >= 2 && rw.gr === 2) || (k >= 3 && rw.gr === 3);
          const cur = (k === 2 && rw.gr === 2) || (k === 3 && rw.gr === 3);
          op(rw.hl, fail ? (cur ? e : 1) : 0);
          op(rw.rg, k === 0 ? (i === 0 ? 1 : 0.35) : (k >= 4 && !fail ? 0.4 : 1));
        });
        show(br2, k >= 2); op(br2, k === 2 ? e : 1); show(br3, k >= 3); op(br3, k === 3 ? e : 1);
        show(sum, k >= 4); op(sum, k === 4 ? e : 1);
        setText(s1, SUM[k][0]); setText(s2, SUM[k][1]); setText(s3, SUM[k][2]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-s10: voting helps below p = 0.5 and hurts above */
  addAnim('fig-L14-s10', () => {
    const g = $('L14s10-g'), r1 = $('L14s10-r1'), r2 = $('L14s10-r2');
    const S = stager('L14s10', 4, [4.2, 4.6, 5, 5.6]);
    const x0 = 90, x1 = 470, y0 = 226, y1 = 52;
    const X = p => x0 + (x1 - x0) * p, Y = v => y0 - (y0 - y1) * v;
    const V = p => 3 * p * p - 2 * p * p * p;
    const sh1 = mk('path', { class: 'f-green-soft', opacity: 0 }, g), sh2 = mk('path', { class: 'f-heat-soft', opacity: 0 }, g);
    const band = (a, b) => { const top = [], bot = []; for (let p = a; p <= b + 1e-9; p += 0.01) { top.push([X(p), Y(p)]); bot.push([X(p), Y(V(p))]); } return pathOf(top.concat(bot.reverse())) + ' Z'; };
    sh1.setAttribute('d', band(0, 0.5)); sh2.setAttribute('d', band(0.5, 1));
    axes(g, { x0, x1, y0, y1, X, Y, xt: [0, 0.25, 0.5, 0.75, 1].map(v => [v, String(v)]), yt: [[0, '0'], [0.5, '0.5'], [1, '1']], xl: 'chance one copy flips, p', yl: 'chance the answer is wrong' });
    const ln = lineEl(g, 's-ink2', 2, { x1: X(0), y1: Y(0), x2: X(1), y2: Y(1), 'stroke-dasharray': '6 4' });
    const cp = []; for (let p = 0; p <= 1.0001; p += 0.01) cp.push([X(p), Y(V(p))]);
    const cv = pathEl(g, 's-gold', 3, { d: pathOf(cp) });
    const th = mk('g', {}, g);
    lineEl(th, 's-ink3', 1.2, { x1: X(0.5), y1: y1, x2: X(0.5), y2: y0, 'stroke-dasharray': '3 3' });
    txt(th, X(0.5) + 6, y1 + 4, 'threshold, p = 0.5', 'lb-xs', 'start');
    const dL = circ(g, 'f-ink2', X(0.1), Y(0.1), 5), dV = circ(g, 'f-gold', X(0.1), Y(V(0.1)), 5.5);
    const tHelp = txt(g, X(0.3), Y(0.62), 'vote helps', 'lb-s tc-green'), tHurt = txt(g, X(0.83), Y(0.6), 'vote hurts', 'lb-s tc-heat');
    lineEl(g, 's-ink2', 2, { x1: 508, y1: 96, x2: 534, y2: 96, 'stroke-dasharray': '6 4' }); txt(g, 542, 96, 'one copy, p', 'lb-xs', 'start');
    lineEl(g, 's-gold', 3, { x1: 508, y1: 122, x2: 534, y2: 122 }); txt(g, 542, 122, 'vote, 3p² − 2p³', 'lb-xs', 'start');
    const PS = [0.1, 0.1, 0.3, 0.6];
    const R1 = ['A single copy is wrong with chance p, the straight line.', 'The vote is wrong with chance 3p² − 2p³, the gold curve.', 'Below p = 0.5 the curve sits under the line, so voting helps.', 'Above p = 0.5 it sits over the line, so voting hurts.'];
    const R2 = ['At p = 0.1 a single copy is wrong 10% of the time.', 'At p = 0.1 the vote is wrong only 2.8% of the time.', 'At p = 0.3 the vote gives 0.216, still better than 0.3.', 'At p = 0.6 the vote gives 0.648, worse than 0.6. The crossing at p = 0.5 is this code’s threshold.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1), p = PS[k];
        show(cv, k >= 1); op(cv, k === 1 ? e : 1);
        pos(dL, X(p), Y(p)); pos(dV, X(p), Y(V(p))); show(dV, k >= 1);
        op(sh1, k >= 2 ? (k === 2 ? e : 1) : 0); show(tHelp, k >= 2); op(tHelp, k === 2 ? e : 1);
        op(sh2, k >= 3 ? e : 0); show(tHurt, k >= 3); op(tHurt, e);
        show(th, k === 3); op(th, e);
        op(ln, 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-s13: counting a patch of distance 3, 5 or 7 */
  addAnim('fig-L14-s13', () => {
    const g = $('L14s13-g'), r1 = $('L14s13-r1'), r2 = $('L14s13-r2');
    const S = stager('L14s13', 5, [4.2, 5, 4.8, 4.4, 5.4]);
    const pg = mk('g', {}, g), WX = 404, WY = [62, 104, 146, 188, 230];
    const lg = WY.map(() => mk('g', {}, g));
    const tA = lg.map((l, i) => txt(l, WX, WY[i], '', i === 4 ? 'lb-m tc-gold' : 'lb-m tc-ink', 'start'));
    const FB = ['d²', '(d − 1)²', '2(d − 1)', 'd² − 1', '2d² − 1'];
    lg.forEach((l, i) => txt(l, WX, WY[i] + 17, FB[i], 'lb-xs', 'start'));
    const cnt = txt(g, 204, 278, '', 'lb-s');
    const bD = [$('L14s13-d3'), $('L14s13-d5'), $('L14s13-d7')];
    let d = 5, pt = null, ins = [], edg = [], R1 = [], R2 = [];
    const build = nd => {
      d = nd; clear(pg);
      const Sp = (d === 3 ? 140 : 176) / (d - 1);
      pt = L14patch(pg, d, 116, 56, Sp, d === 7 ? 5.5 : 7);
      ins = pt.checks.filter(c => c.kind === 'sq'); edg = pt.checks.filter(c => c.kind !== 'sq');
      const n = d * d, m = d - 1, ni = m * m, ne = 2 * m;
      const L = ['data · ' + d + ' × ' + d + ' = ' + n, 'inside · ' + m + ' × ' + m + ' = ' + ni, 'edges · 4 × ' + (m / 2) + ' = ' + ne, 'checks · ' + ni + ' + ' + ne + ' = ' + (n - 1), 'total · ' + n + ' + ' + (n - 1) + ' = ' + (2 * n - 1)];
      tA.forEach((t, i) => setText(t, L[i]));
      R1 = ['A distance-' + d + ' patch has ' + d + ' rows of ' + d + ' data qubits, ' + n + ' in all.', 'Inside the grid are ' + m + ' rows of ' + m + ' squares, ' + ni + ' checks.', 'Each side holds ' + (m / 2) + ' small edge check' + (m / 2 > 1 ? 's' : '') + ', ' + ne + ' in all.', 'So there are ' + ni + ' + ' + ne + ' = ' + (n - 1) + ' checks.', 'Data and checks together make ' + n + ' + ' + (n - 1) + ' = ' + (2 * n - 1) + ' qubits.'];
      R2 = ['That is d × d = d², with d = ' + d + '.', 'That is (d − 1)², with d − 1 = ' + m + '. The squares take turns between bit-flip and phase-flip checks.', 'Each side has d − 1 = ' + m + ' gaps, and an edge check sits in every other gap. 4 sides × ' + (m / 2) + ' = ' + ne + ' = 2(d − 1).', 'And (d − 1)² + 2(d − 1) = d² − 1, since ' + n + ' − 1 = ' + (n - 1) + ' ✔', 'That is 2d² − 1 = 2 × ' + n + ' − 1 = ' + (2 * n - 1) + ' ✔'];
      pressed(bD, [3, 5, 7].indexOf(d));
    };
    build(5);
    bD.forEach((b, i) => b.addEventListener('click', () => build([3, 5, 7][i])));
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, T = S.t, ni = ins.length, ne = edg.length;
        const nIn = k === 1 ? Math.min(ni, Math.floor(T / Math.min(0.2, 3.2 / ni)) + 1) : k > 1 ? ni : 0;
        const nEd = k === 2 ? Math.min(ne, Math.floor(T / Math.min(0.35, 3 / ne)) + 1) : k > 2 ? ne : 0;
        ins.forEach((c, i) => { const on = i < nIn && (k === 1 || k === 3); setAttr(c.el, 'class', on ? 'f-gold-soft s-gold' : c.base); setAttr(c.el, 'stroke-width', on ? 2.2 : 1); });
        edg.forEach((c, i) => { const on = i < nEd && (k === 2 || k === 3); setAttr(c.el, 'class', on ? 'f-gold-soft s-gold' : c.base); setAttr(c.el, 'stroke-width', on ? 2.2 : 1); });
        pt.data.forEach(q => setAttr(q.el, 'class', k === 0 || k === 4 ? 'f-gold s-ink2' : 'f-surface s-ink2'));
        lg.forEach((l, i) => { show(l, k >= i); op(l, k === i ? S.e(1) : 1); });
        setText(cnt, [d * d + ' data qubits', 'inside checks · ' + nIn, 'edge checks · ' + nEd, (d * d - 1) + ' checks', (2 * d * d - 1) + ' qubits in all'][k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-s15: a code of distance d fails when (d + 1)/2 errors line up */
  addAnim('fig-L14-s15', () => {
    const g = $('L14s15-g'), r1 = $('L14s15-r1'), r2 = $('L14s15-r2');
    const S = stager('L14s15', 4, [5.2, 5.2, 5.4, 5.8]);
    const DS = [3, 5, 7], RY = [44, 104, 164], QX = j => 120 + j * 44;
    const rows = DS.map((d, i) => {
      txt(g, 40, RY[i], 'd = ' + d, 'lb-m', 'start');
      lineEl(g, 's-line', 2, { x1: QX(0), y1: RY[i], x2: QX(d - 1), y2: RY[i] });
      const qs = []; for (let j = 0; j < d; j++) qs.push({ c: circ(g, 'f-surface s-ink2', QX(j), RY[i], 12, { 'stroke-width': 1.5 }), ring: circ(g, 's-green', QX(j), RY[i], 17, { fill: 'none', 'stroke-width': 2.2, 'stroke-dasharray': '4 3', opacity: 0 }) });
      const lab = txt(g, QX(6) + 34, RY[i], 'fails with ' + (d + 1) / 2 + ' errors', 'lb-xs tc-heat', 'start');
      const res = txt(g, QX(6) + 34, RY[i] + 17, 'stored value flipped', 'lb-xs', 'start');
      return { d, qs, lab, res };
    });
    const foot = mk('g', {}, g);
    txt(foot, 340, 214, 'each step in d needs one more error, × p ÷ pₜₕ', 'lb-m tc-ink');
    txt(foot, 340, 238, 'so failures shrink by Λ = pₜₕ ÷ p', 'lb-m tc-gold');
    const R1 = ['A d = 3 code fails when 2 errors line up across it.', 'A d = 5 code needs 3 errors in a line to fail.', 'A d = 7 code needs 4.', 'Each step of 2 in d needs one more error.'];
    const R2 = ['2 of 3 is more than half, so the nearest fix flips the third one too. That completes the chain and flips the stored value.', '(d + 1) ÷ 2 = 3 errors. With only 2, the true value would still be nearer, and the fix would be right.', '(d + 1) ÷ 2 = 4 errors. Each extra error is one more rare thing that must happen at once.', 'One more error multiplies the chance of failing by about p ÷ pₜₕ. Turned upside down that is Λ = pₜₕ ÷ p, the factor each step divides failures by.'];
    const paint = (rw, T, done) => {
      const ne = (rw.d + 1) / 2;
      rw.qs.forEach((q, j) => {
        const isE = j < ne, tE = 0.5 + j * 0.45, tF = 0.6 + ne * 0.45 + (j - ne) * 0.4;
        const eOn = done || (isE && T > tE), fOn = done || (!isE && T > tF);
        setAttr(q.c, 'class', isE ? (eOn ? 'f-heat-soft s-heat' : 'f-surface s-ink2') : (fOn ? 'f-heat-soft s-heat' : 'f-surface s-ink2'));
        op(q.ring, !isE && fOn ? 1 : 0);
      });
      const fin = done || T > 0.8 + rw.d * 0.45;
      op(rw.lab, done || T > 0.4 ? 1 : 0); op(rw.res, fin ? 1 : 0);
    };
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        rows.forEach((rw, i) => { const vis = k >= i || k === 3; [rw.lab, rw.res].forEach(el => show(el, vis)); rw.qs.forEach(q => { show(q.c, true); show(q.ring, vis); }); if (k === 3 || k > i) paint(rw, 99, true); else if (k === i) paint(rw, S.t, false); else { rw.qs.forEach(q => { setAttr(q.c, 'class', 'f-surface s-ink2'); op(q.ring, 0); }); } });
        show(foot, k === 3); op(foot, S.e(1.2));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-s17: wires and heat as the machine grows */
  addAnim('fig-L14-s17', () => {
    const g = $('L14s17-g'), sl = $('L14s17-n'), out = $('L14s17-no'), r1 = $('L14s17-r1'), r2 = $('L14s17-r2');
    const SIZES = [50, 100, 200, 300, 500, 1000, 2000];
    txt(g, 120, 34, 'the chip', 'lb-s');
    rectEl(g, 'f-sub', 30, 56, 180, 180, { rx: 6 });
    const qs = []; for (let i = 0; i < 2000; i++) qs.push(rectEl(g, 'f-t01', 0, 0, 3, 3, { opacity: 0 }));
    const nQ = txt(g, 120, 258, '', 'lb-s');
    txt(g, 340, 34, 'lines through one plate', 'lb-s');
    circ(g, 'f-panel s-ink3', 340, 142, 96, { 'stroke-width': 1.2 });
    const dots = []; for (let i = 0; i < 600; i++) dots.push(circ(g, 'f-ice', 0, 0, 2, { opacity: 0 }));
    const nL = txt(g, 340, 258, '', 'lb-s');
    txt(g, 340, 278, 'each dot is 10 lines', 'lb-xs');
    // heat bar
    const HB = 250, HS = 180 / 130, BX = 500;
    txt(g, 574, 34, 'idle heat, coldest plate', 'lb-s');
    lineEl(g, 's-ink3', 1, { x1: BX - 8, y1: HB, x2: BX + 48, y2: HB });
    const bar = rectEl(g, 'f-green-soft s-green', BX, HB, 40, 0, { 'stroke-width': 1.6 });
    const bv = txt(g, BX + 20, HB - 12, '', 'lb-m tc-ink');
    lineEl(g, 's-heat', 1.6, { x1: BX - 6, y1: HB - 19 * HS, x2: BX + 46, y2: HB - 19 * HS, 'stroke-dasharray': '5 3' });
    txt(g, BX + 52, HB - 19 * HS, 'common fridge, 19 µW', 'lb-xs tc-heat', 'start');
    lineEl(g, 's-green', 1.6, { x1: BX - 6, y1: HB - 90 * HS, x2: BX + 46, y2: HB - 90 * HS, 'stroke-dasharray': '5 3' });
    txt(g, BX + 52, HB - 90 * HS, 'KIDE platform, 90 µW', 'lb-xs tc-green', 'start');
    txt(g, BX + 20, HB + 14, '0', 'lb-m');
    const GA = Math.PI * (3 - Math.sqrt(5));
    let level = -1, demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    const heatOf = lines => Math.round(lines * 21 / 100) / 10; // µW, to one decimal
    const render = idx => {
      if (idx === level) return; level = idx;
      const N = SIZES[idx], L = 3 * N, M = Math.round(L / 10);
      const side = Math.ceil(Math.sqrt(N)), cell = 168 / side, sz = Math.max(1.2, cell * 0.62);
      qs.forEach((el, i) => { if (i < N) { const r = Math.floor(i / side), c = i % side; el.setAttribute('x', (36 + c * cell + (cell - sz) / 2).toFixed(1)); el.setAttribute('y', (62 + r * cell + (cell - sz) / 2).toFixed(1)); el.setAttribute('width', sz.toFixed(1)); el.setAttribute('height', sz.toFixed(1)); op(el, 1); } else op(el, 0); });
      const rd = Math.min(4.2, 0.8 * 88 / Math.sqrt(M));
      dots.forEach((el, i) => { if (i < M) { const rr = 88 * Math.sqrt((i + 0.5) / M), a = i * GA; el.setAttribute('cx', (340 + rr * Math.cos(a)).toFixed(1)); el.setAttribute('cy', (142 + rr * Math.sin(a)).toFixed(1)); el.setAttribute('r', rd.toFixed(2)); op(el, 1); } else op(el, 0); });
      const H = heatOf(L), hh = Math.min(130, H) * HS;
      bar.setAttribute('y', (HB - hh).toFixed(1)); bar.setAttribute('height', hh.toFixed(1));
      setAttr(bar, 'class', H <= 19 ? 'f-green-soft s-green' : H <= 90 ? 'f-gold-soft s-gold' : 'f-heat-soft s-heat');
      bv.setAttribute('y', (HB - hh - 12).toFixed(1)); setText(bv, H + ' µW');
      setText(nQ, fmt(N) + ' qubits'); setText(nL, fmt(L) + ' lines'); setText(out, fmt(N));
      setText(r1, fmt(N) + ' qubits need about ' + fmt(L) + ' lines.');
      const base = 'Idle, those lines leak ' + fmt(L) + ' × 21 nW = ' + H + ' µW into the coldest plate';
      if (H <= 19) setText(r2, base + ', within the 19 µW a common fridge can remove there.');
      else if (H <= 90 && L <= 4000) setText(r2, base + ', more than the 19 µW a common fridge can remove there. It needs a bigger fridge, like a KIDE platform with 90 µW and room for 4,000 lines.');
      else setText(r2, base + ', more than even a KIDE platform takes, 90 µW and 4,000 lines. The machine must spread over several fridges, or use lines that leak less.');
    };
    render(Number(sl.value));
    return {
      step(dt) { if (!demo) return; T += dt; if (T > 3.2) { T = 0; sl.value = String((Number(sl.value) + 1) % SIZES.length); } },
      draw() { render(Number(sl.value)); }
    };
  });

  /* fig-L14-e1: three copies at p = 0.01, counted out of a million tries */
  addAnim('fig-L14-e1', () => {
    const g = $('L14e1-g'), r1 = $('L14e1-r1'), r2 = $('L14e1-r2');
    const S = stager('L14e1', 6, [4.2, 4.6, 4.4, 4.4, 4.8, 5.4], 'L14-ex1-w');
    const BX = 170, DEC = 70, RY = [62, 94, 126, 158, 192];
    const W = n => Math.max(4, DEC * Math.log10(n));
    const ax = 214;
    lineEl(g, 's-ink3', 1, { x1: BX, y1: ax, x2: BX + 6 * DEC, y2: ax });
    ['1', '10', '100', '10³', '10⁴', '10⁵', '10⁶'].forEach((s, i) => { lineEl(g, 's-ink3', 1, { x1: BX + i * DEC, y1: ax, x2: BX + i * DEC, y2: ax + 4 }); txt(g, BX + i * DEC, ax + 15, s, 'lb-m'); });
    txt(g, BX + 3 * DEC, ax + 34, 'tries out of 1,000,000 · each tick is ten times the last', 'lb-xs');
    const ROWS = [['no flip', 970299, 'f-green-soft s-green', '970,299'], ['1 flip', 29403, 'f-green-soft s-green', '29,403'], ['2 flips', 297, 'f-heat-soft s-heat', '297'], ['3 flips', 1, 'f-heat-soft s-heat', '1'], ['one bare copy', 10000, 'f-ice-soft s-ice', '10,000']];
    const rows = ROWS.map(([lab, n, cls, s], i) => {
      const rg = mk('g', {}, g);
      txt(rg, BX - 10, RY[i], lab, 'lb-xs', 'end');
      const b = rectEl(rg, cls, BX, RY[i] - 10, W(n), 20, { rx: 3, 'stroke-width': 1.2 });
      const t = txt(rg, BX + W(n) + 8, RY[i], s, 'lb-m', 'start');
      return { rg, b, t, w: W(n) };
    });
    const pw = mk('g', {}, g);
    const pwT = txt(pw, 380, 26, '', 'lb-m tc-ink');
    const sumB = mk('g', {}, g);
    mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 1.6, d: `M396 ${RY[2] - 10} H404 V${RY[3] + 10} H396` }, sumB);
    txt(sumB, 412, (RY[2] + RY[3]) / 2, '298 in a million = 0.000298', 'lb-m tc-heat', 'start');
    const cmp = txt(g, BX + W(10000) + 64, RY[4], '10,000 ÷ 298 = 33.6', 'lb-m tc-gold', 'start');
    const R1 = ['Three copies, each flipping with chance p = 1%.', 'p = 0.01, so p² = 0.0001 and p³ = 0.000001.', 'Exactly two flips, 3 × 0.0001 × 0.99 = 0.000297.', 'All three flip, p³ = 0.000001.', 'Add the two cases, 0.000297 + 0.000001 = 0.000298.', 'One bare copy fails 0.01 of the time, so the vote is 33.6 times better.'];
    const R2 = ['Picture a million tries of the vote. Follow the working below, one line at a time.', 'Out of 1,000,000 tries, 970,299 have no flip and 29,403 have one, and the vote gets all of these right.', 'That is 297 tries in a million, the first orange bar.', 'Just 1 try in a million has all three flipped.', 'The vote rule gives the same, 3p² − 2p³ = 0.0003 − 0.000002 = 0.000298 ✔', 'A bare copy fails 10,000 times in a million, and the vote only 298 times. 10,000 ÷ 298 = 33.6.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1.2);
        const vis = [k >= 1, k >= 1, k >= 2, k >= 3, k >= 5], cur = [k === 1, k === 1, k === 2, k === 3, k === 5];
        rows.forEach((rw, i) => { show(rw.rg, vis[i]); rw.b.setAttribute('width', (rw.w * (cur[i] ? e : 1)).toFixed(1)); op(rw.t, cur[i] ? e : 1); op(rw.rg, k >= 4 && i < 2 ? 0.45 : 1); });
        setText(pwT, k === 0 ? 'three copies, each flips with chance p = 0.01' : k === 5 ? '10,000 ÷ 298 = 33.6 · the vote is 33.6 times better' : 'p = 0.01 · p² = 0.0001 · p³ = 0.000001'); setAttr(pwT, 'class', k === 5 ? 'lb-m tc-gold' : 'lb-m tc-ink'); op(pw, k === 1 ? e : 1);
        show(sumB, k >= 4); op(sumB, k === 4 ? e : 1);
        show(cmp, false);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-e2: patches of distance 3, 5 and 7 */
  addAnim('fig-L14-e2', () => {
    const g = $('L14e2-g'), r1 = $('L14e2-r1'), r2 = $('L14e2-r2');
    const S = stager('L14e2', 6, [3.8, 4.4, 4.4, 4.4, 4.6, 5.2], 'L14-ex2-w');
    const DS = [3, 5, 7], CX = [104, 300, 520], SP = 18, CY = 116;
    const pats = DS.map((d, i) => {
      const pg = mk('g', {}, g);
      const half = (d - 1) * SP / 2;
      const pt = L14patch(pg, d, CX[i] - half, CY - half, SP, 4);
      txt(g, CX[i], 200, 'd = ' + d, 'lb-s');
      const cnt = txt(g, CX[i], 222, d * d + ' + ' + (d * d - 1) + ' = ' + (2 * d * d - 1), 'lb-m tc-ink');
      const fix = txt(g, CX[i], 244, 'fixes ' + (d - 1) / 2, 'lb-xs tc-green');
      return { pg, pt, cnt, fix };
    });
    const wil = mk('g', {}, g);
    rectEl(wil, 's-gold', CX[2] - 80, 30, 160, 228, { fill: 'none', rx: 12, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
    txt(wil, CX[2], 20, 'ran on Willow, 105 qubits', 'lb-xs tc-gold');
    const R1 = ['Three surface codes, of distance 3, 5 and 7.', 'd = 3 · 9 data and 8 checks, 17 qubits.', 'd = 5 · 25 data and 24 checks, 49 qubits.', 'd = 7 · 49 data and 48 checks, 97 qubits.', 'They fix (d − 1) ÷ 2 = 1, 2 and 3 mistakes.', 'Google’s 105-qubit Willow chip ran the d = 7 code.'];
    const R2 = ['Count the qubits of each. Follow the working below, one line at a time.', 'd² = 3 × 3 = 9, and d² − 1 = 8. Together 2 × 9 − 1 = 17.', '5 × 5 = 25, and 25 − 1 = 24. Together 2 × 25 − 1 = 49.', '7 × 7 = 49, and 49 − 1 = 48. Together 2 × 49 − 1 = 97.', 'Each step of 2 in d survives one more mistake.', 'It used the code’s 97 qubits plus 4 more to clear out leaked qubits, 101 in all.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        pats.forEach((p, i) => {
          const on = k >= i + 1, cur = k === i + 1;
          op(p.pg, on ? (cur ? 0.3 + 0.7 * e : 1) : 0.25);
          show(p.cnt, on); op(p.cnt, cur ? e : 1);
          show(p.fix, k >= 4); op(p.fix, k === 4 ? e : 1);
        });
        show(wil, k === 5); op(wil, e);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L14-e3: Willow's Λ = 2.14, back to d = 3 and on to d = 9 */
  addAnim('fig-L14-e3', () => {
    const g = $('L14e3-g'), r1 = $('L14e3-r1'), r2 = $('L14e3-r2');
    const S = stager('L14e3', 6, [3.8, 4.4, 4.4, 4.4, 4.8, 5.2], 'L14-ex3-w');
    const y0 = 222, H = 166, lo = Math.log10(0.04), hi = Math.log10(1);
    const Y = v => y0 - (Math.log10(v) - lo) / (hi - lo) * H;
    const AX = 112;
    lineEl(g, 's-ink3', 1, { x1: AX, y1: y0, x2: AX, y2: Y(1) - 6 });
    lineEl(g, 's-ink3', 1, { x1: AX, y1: y0, x2: 620, y2: y0 });
    [[0.05, '0.05%'], [0.1, '0.1%'], [0.5, '0.5%'], [1, '1%']].forEach(([v, s]) => { lineEl(g, 's-ink3', 1, { x1: AX - 4, y1: Y(v), x2: AX, y2: Y(v) }); txt(g, AX - 8, Y(v), s, 'lb-m', 'end'); });
    txt(g, 52, 24, 'failures per round', 'lb-xs', 'start'); txt(g, 52, 40, 'log scale', 'lb-xs', 'start');
    const D = [3, 5, 7, 9], V = [0.655, 0.306, 0.143, 0.0668], LBL = ['0.655%', '0.306%', '0.143%', '0.067%'], BXs = [176, 296, 416, 536], BW = 54;
    const bars = D.map((d, i) => {
      const bg = mk('g', {}, g);
      const cls = i === 2 ? 'f-gold s-gold' : i === 3 ? 'f-surface s-gold' : 'f-gold-soft s-gold';
      rectEl(bg, cls, BXs[i] - BW / 2, Y(V[i]), BW, y0 - Y(V[i]), { 'stroke-width': 1.6, 'stroke-dasharray': i === 3 ? '5 3' : 'none' });
      txt(bg, BXs[i], Y(V[i]) - 12, LBL[i], 'lb-m tc-ink');
      return bg;
    });
    D.forEach((d, i) => txt(g, BXs[i], y0 + 14, 'd = ' + d, 'lb-m'));
    const qn = D.map((d, i) => txt(g, BXs[i], y0 + 34, (2 * d * d - 1) + ' qubits', 'lb-xs' + (i === 3 ? ' tc-heat' : '')));
    const ar = [[2, 1, '× 2.14'], [1, 0, '× 2.14'], [2, 3, '÷ 2.14']].map(([a, b, s]) => { const ag = mk('g', {}, g); const ya = Y(V[a]) - 30, yb = Y(V[b]) - 30; arrowEl(ag, 'ink2', 1.4, 8).set(BXs[a] + (b < a ? -16 : 16), ya, BXs[b] + (b < a ? 18 : -18), yb); txt(ag, (BXs[a] + BXs[b]) / 2, Math.min(ya, yb) - 12, s, 'lb-xs tc-ink'); return ag; });
    const lg = mk('g', {}, g);
    rectEl(lg, 'f-gold s-gold', 478, 40, 14, 14, { 'stroke-width': 1.2 }); txt(lg, 498, 47, 'measured on Willow', 'lb-xs', 'start');
    rectEl(lg, 'f-gold-soft s-gold', 478, 62, 14, 14, { 'stroke-width': 1.2 }); txt(lg, 498, 69, 'what Λ implies', 'lb-xs', 'start');
    rectEl(lg, 'f-surface s-gold', 478, 84, 14, 14, { 'stroke-width': 1.2, 'stroke-dasharray': '3 2' }); txt(lg, 498, 91, 'prediction', 'lb-xs', 'start');
    const R1 = ['Willow, 2024 · a d = 7 surface code.', 'd = 7 failed 0.143% per round, and Λ = 2.14.', 'One step back, d = 5 · 0.143% × 2.14 = 0.306%.', 'Two steps back, d = 3 · 0.306% × 2.14 = 0.655%.', 'One step up, d = 9 · 0.143% ÷ 2.14 = 0.067%.', 'A d = 9 code needs 2 × 81 − 1 = 161 qubits.'];
    const R2 = ['Use the Λ rule both ways. Follow the working below, one line at a time.', 'Each step of 2 in distance divided the failures by 2.14.', 'A smaller code fails more, so going down means multiplying by Λ.', 'On this scale each step is the same height, because each one multiplies by the same 2.14.', 'This is a prediction. It holds only if a bigger chip keeps the same quality.', 'That is more than Willow’s 105 qubits, so testing it needs a bigger chip.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(1);
        const on = [k >= 3, k >= 2, k >= 1, k >= 4], cur = [k === 3, k === 2, k === 1, k === 4];
        bars.forEach((b, i) => { show(b, on[i]); op(b, cur[i] ? e : 1); });
        ar.forEach((a, i) => { const v = [k >= 2, k >= 3, k >= 4][i]; show(a, v); op(a, [k === 2, k === 3, k === 4][i] ? e : 1); });
        qn.forEach((t, i) => { show(t, k === 5); op(t, e); });
        show(lg, k >= 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L14-m": {"steps": [[0, 0], [47, 49], [80, 89], [120, 135], [160, 189]], "acts": [{"press": "L14m-clr", "at": 0}, {"press": "L14m-x", "at": 41}, {"press": "L14m-q5", "at": 49}, {"press": "L14m-q5", "at": 81}, {"press": "L14m-q1", "at": 89}, {"press": "L14m-q1", "at": 121}, {"press": "L14m-z", "at": 127}, {"press": "L14m-q5", "at": 135}, {"press": "L14m-q5", "at": 161}, {"press": "L14m-x", "at": 167}, {"press": "L14m-q1", "at": 175}, {"press": "L14m-q9", "at": 189}]},
    "fig-L14-s3": {"steps": [[75, 75], [76, 101], [152, 199], [240, 313], [337, 362]]},
    "fig-L14-s6": {"steps": [[83, 83], [84, 85], [180, 201], [280, 301], [369, 390], [464, 466]]},
    "fig-L14-s10": {"steps": [[83, 83], [84, 105], [176, 197], [276, 297]]},
    "fig-L14-s13": {"steps": [[83, 83], [84, 145], [184, 234], [280, 301], [369, 390]]},
    "fig-L14-s15": {"steps": [[103, 103], [104, 166], [208, 288], [316, 341]]},
    "fig-L14-s17": {"steps": [[2, 2], [10, 19], [90, 107], [167, 169]], "acts": [{"turn": "L14s17-n", "at": 0, "to": 2, "goal": 0.0}, {"turn": "L14s17-n", "at": 3, "to": 26, "goal": 2.0}, {"turn": "L14s17-n", "at": 81, "to": 116, "goal": 5.0}, {"turn": "L14s17-n", "at": 161, "to": 176, "goal": 6.0}], "careful": 1},
    "fig-L14-e1": {"steps": [[83, 83], [84, 109], [176, 201], [264, 289], [353, 378], [449, 474]]},
    "fig-L14-e2": {"steps": [[75, 75], [76, 97], [164, 185], [252, 273], [341, 362], [433, 454]]},
    "fig-L14-e3": {"steps": [[75, 75], [76, 97], [164, 185], [252, 273], [341, 362], [437, 458]]}
  });
})();
