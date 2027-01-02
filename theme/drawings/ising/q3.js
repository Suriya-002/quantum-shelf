// The drawings of lesson Q3, "Writing real problems as QUBO and Ising". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, circ, clamp, clear, lerp, line, lineEl, mk, op, pressed, rectEl, setAttr, setText, share, show, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const Q3f = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const Q3p = v => (Math.round(v * 100) < 0 ? '(' + Q3f(v) + ')' : Q3f(v));
  const Q3sg = v => (v > 0 ? '+1' : '−1');
  const SUB = '₁₂₃₄₅';
  // a spin is a circle with an arrow inside; up is blue, down is grey (the shared look of I1 to Q4)
  const Q3spin = (g, x, y, r) => {
    const gr = mk('g', {}, g);
    const c = circ(gr, 'f-ice-soft s-ice', x, y, r, { 'stroke-width': 2 });
    const a = mk('path', { class: 'f-ice' }, gr);
    const o = { g: gr, set(s) {
      const k = s > 0 ? -1 : 1, sw = r * 0.12, hw = r * 0.4, tip = y + k * r * 0.68, base = y + k * r * 0.02, tail = y - k * r * 0.6;
      const P = [[x - sw, tail], [x + sw, tail], [x + sw, base], [x + hw, base], [x, tip], [x - hw, base], [x - sw, base]];
      a.setAttribute('d', 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z');
      setAttr(c, 'class', s > 0 ? 'f-ice-soft s-ice' : 'f-panel s-ink2'); setAttr(a, 'class', s > 0 ? 'f-ice' : 'f-ink2');
      return o; } };
    return o.set(1);
  };
  // a link: ok = cut or happy (green), bad = not cut (orange dashes), off = not judged yet
  const Q3bond = (g, x1, y1, x2, y2) => {
    const ln = lineEl(g, 's-dot', 2.5, { x1, y1, x2, y2, 'stroke-linecap': 'round' });
    return { ln, set(st) { setAttr(ln, 'class', st === 'ok' ? 's-green' : st === 'bad' ? 's-heat' : st === 'hl' ? 's-gold' : 's-dot'); setAttr(ln, 'stroke-dasharray', st === 'bad' ? '7 5' : 'none'); setAttr(ln, 'stroke-width', st === 'off' ? 2 : 4); } };
  };

  /* fig-Q3-m: Max-Cut on a five-dot network */
  addAnim('fig-Q3-m', () => {
    const g = $('Q3m-g'), r1 = $('Q3m-r1'), r2 = $('Q3m-r2');
    const db = [1, 2, 3, 4, 5].map(i => $('Q3m-d' + i)), bBest = $('Q3m-best'), bSame = $('Q3m-same');
    const CX = 170, CY = 152, R = 104;
    const ang = k => (-90 + 72 * k) * Math.PI / 180;
    const P = [0, 1, 2, 3, 4].map(k => [CX + R * Math.cos(ang(k)), CY + R * Math.sin(ang(k))]);
    const L = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3]];
    const bonds = L.map(([a, b]) => Q3bond(g, P[a][0], P[a][1], P[b][0], P[b][1]));
    const spins = P.map(([x, y]) => Q3spin(g, x, y, 17));
    P.forEach((p, k) => txt(g, CX + (R + 29) * Math.cos(ang(k)), CY + (R + 29) * Math.sin(ang(k)), String(k + 1), 'lb-s'));
    txt(g, 14, 16, '↑ team and ↓ team', 'lb-xs', 'start'); txt(g, 14, 34, 'green links are cut', 'lb-xs tc-green', 'start');
    const TX = 362;
    txt(g, TX, 22, 'link', 'lb-xs', 'start'); txt(g, TX + 48, 22, 'sᵢsⱼ', 'lb-xs', 'start'); txt(g, TX + 232, 22, 'cut?', 'lb-xs', 'start');
    const rows = L.map(([a, b], k) => { const y = 46 + 24 * k; txt(g, TX, y, (a + 1) + '–' + (b + 1), 'lb-m tc-ink', 'start'); return { v: txt(g, TX + 48, y, '', 'lb', 'start'), c: txt(g, TX + 232, y, '', 'lb', 'start') }; });
    lineEl(g, 's-line', 1, { x1: TX, y1: 204, x2: 672, y2: 204 });
    const sumT = txt(g, TX, 222, '', 'lb tc-ink', 'start'), cutT = txt(g, TX, 248, '', 'lb tc-gold', 'start'), eT = txt(g, TX, 274, '', 'lb tc-gold', 'start');
    const s = [1, 1, 1, 1, 1];
    const DEMO = [[1, 1, 1, 1, 1], [-1, 1, 1, 1, 1], [1, -1, 1, -1, 1], [1, 1, -1, -1, 1], [1, -1, -1, 1, -1]];
    let demo = !reduceMotion, di = 0, dd = 0;
    const setS = a => { for (let i = 0; i < 5; i++) s[i] = a[i]; };
    db.forEach((b, i) => b.addEventListener('click', () => { demo = false; s[i] = -s[i]; }));
    bBest.addEventListener('click', () => { demo = false; setS([1, -1, -1, 1, -1]); });
    bSame.addEventListener('click', () => { demo = false; setS([1, 1, 1, 1, 1]); });
    return {
      step(dt) { if (demo) { dd += dt; if (dd > 2.8) { dd = 0; di = (di + 1) % DEMO.length; setS(DEMO[di]); } } },
      draw() {
        let cut = 0, sum = 0;
        L.forEach(([a, b], k) => {
          const p = s[a] * s[b]; sum += p; if (p < 0) cut++;
          bonds[k].set(p < 0 ? 'ok' : 'bad');
          setText(rows[k].v, 's' + SUB[a] + 's' + SUB[b] + ' = (' + Q3sg(s[a]) + ')(' + Q3sg(s[b]) + ') = ' + Q3sg(p));
          setText(rows[k].c, p < 0 ? 'cut' : 'not cut'); setAttr(rows[k].c, 'class', p < 0 ? 'lb tc-green' : 'lb tc-heat');
        });
        spins.forEach((sp, i) => sp.set(s[i]));
        db.forEach((b, i) => setAttr(b, 'aria-pressed', s[i] < 0 ? 'true' : 'false'));
        setText(sumT, 'Σ sᵢsⱼ = ' + Q3f(sum));
        setText(cutT, 'cut = (7 − ' + Q3p(sum) + ') ÷ 2 = ' + cut);
        setText(eT, 'Ising energy E = Σ sᵢsⱼ = ' + Q3f(sum));
        setText(r1, 'Cut size ' + cut + ' of 7 links, and Σ sᵢsⱼ = ' + Q3f(sum) + '.');
        setText(r2, '(m − Σ sᵢsⱼ) ÷ 2 = (7 − ' + Q3p(sum) + ') ÷ 2 = ' + cut + ' ✔' + (cut === 6 ? ' This is the best cut for this network.' : cut === 0 ? ' All the dots are on one team, so no link is cut.' : ' The best cut here is 6.'));
      }
    };
  });

  /* a 4 × 4 multiplication grid that fills by kinds of boxes (steps 3 and 13) */
  const Q3grid = (fid, p, cfg) => addAnim(fid, () => {
    const g = $(p + '-g'), r1 = $(p + '-r1'), r2 = $(p + '-r2');
    const S = stager(p, cfg.stages.length, cfg.dur);
    const GX = 96, GY = 60, CW = cfg.cw, CH = 42;
    txt(g, GX - 32, GY - 17, '×', 'lb-s');
    cfg.lab.forEach((s, j) => { txt(g, GX + CW * j + CW / 2, GY - 17, s, 'lb tc-ice'); txt(g, GX - 32, GY + CH * j + CH / 2, s, 'lb tc-ice'); });
    const cells = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) cells.push({ i, j, r: rectEl(g, 'f-panel s-line', GX + CW * j, GY + CH * i, CW, CH, { 'stroke-width': 1 }), t: txt(g, GX + CW * j + CW / 2, GY + CH * i + CH / 2, cfg.cell(i, j), cfg.cellCls) });
    const PX = GX + 4 * CW + 26, LL = [80, 108, 136, 164, 204].map((y, i) => txt(g, PX, y, '', i === 4 ? 'lb tc-gold' : 'lb tc-ink', 'start'));
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, st = cfg.stages[k];
        cells.forEach(c => {
          const shown = k >= cfg.kind(c.i, c.j), lit = st.lit ? st.lit(c.i, c.j, S.t) : false;
          op(c.t, shown ? 1 : 0);
          setAttr(c.r, 'class', lit ? (st.cls || 'f-gold-soft s-gold') : shown ? 'f-surface s-line' : 'f-panel s-line');
        });
        LL.forEach((t, i) => setText(t, st.lines[i] || ''));
        setText(r1, cfg.R1[k]); setText(r2, cfg.R2[k]); S.label();
      }
    };
  });
  {
    const PAIRS3 = [[0, 1], [0, 2], [1, 2]];
    const cyc = (t, n, d) => (t >= n * d ? -1 : Math.floor(t / d));   // -1 means all of them
    Q3grid('fig-Q3-s3', 'Q3s3', {
      cw: 58, cellCls: 'lb tc-ink', lab: ['x₁', 'x₂', 'x₃', '−1'], dur: [4.6, 4.8, 6.2, 6.2, 6],
      cell: (i, j) => (i === j ? (i === 3 ? '+1' : 'x' + SUB[i] + '²') : i < 3 && j < 3 ? 'x' + SUB[Math.min(i, j)] + 'x' + SUB[Math.max(i, j)] : '−x' + SUB[Math.min(i, j)]),
      kind: (i, j) => (i === j ? 1 : i < 3 && j < 3 ? 2 : 3),
      stages: [
        { lines: ['16 boxes, side × top'] },
        { lit: (i, j) => i === j, lines: ['diagonal boxes', 'x₁² + x₂² + x₃² + 1'] },
        { lit: (i, j, t) => { if (i === j || i === 3 || j === 3) return false; const q = cyc(t, 3, 1.5); return q < 0 || (Math.min(i, j) === PAIRS3[q][0] && Math.max(i, j) === PAIRS3[q][1]); }, cls: 'f-violet-soft s-violet', lines: ['diagonal x₁² + x₂² + x₃² + 1', 'pairs of bits, each twice', '2x₁x₂ + 2x₁x₃ + 2x₂x₃'] },
        { lit: (i, j, t) => { if ((i === 3) === (j === 3)) return false; const q = cyc(t, 3, 1.5); return q < 0 || Math.min(i, j) === q; }, cls: 'f-heat-soft s-heat', lines: ['diagonal x₁² + x₂² + x₃² + 1', 'pairs 2x₁x₂ + 2x₁x₃ + 2x₂x₃', 'with −1, each bit twice', '−2x₁ − 2x₂ − 2x₃'] },
        { lit: () => true, lines: ['diagonal x₁² + x₂² + x₃² + 1', 'pairs 2x₁x₂ + 2x₁x₃ + 2x₂x₃', 'with −1, each bit twice', '−2x₁ − 2x₂ − 2x₃', 'all 16 added up is (3)'] }
      ],
      R1: ['Square (x₁ + x₂ + x₃ − 1) in a grid.', 'The diagonal boxes are each piece times itself.', 'Each pair of different bits fills two boxes.', 'Each bit meets the −1 in two boxes.', 'Add all 16 boxes.'],
      R2: ['Each box holds the piece at its side times the piece on top, 16 boxes in all.', 'x₁ × x₁ = x₁², and (−1) × (−1) = +1.', 'x₁x₂ sits above the diagonal and x₂x₁ below it, the same thing, so the pairs give 2x₁x₂ + 2x₁x₃ + 2x₂x₃.', 'x₁ × (−1) = −x₁, twice, so these boxes give −2x₁ − 2x₂ − 2x₃.', 'P = x₁² + x₂² + x₃² + 1 + 2x₁x₂ + 2x₁x₃ + 2x₂x₃ − 2x₁ − 2x₂ − 2x₃, which is (3).']
    });
    const PAIRS4 = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    Q3grid('fig-Q3-s13', 'Q3s13', {
      cw: 66, cellCls: 'lb-xs tc-ink', lab: ['a₁s₁', 'a₂s₂', 'a₃s₃', 'a₄s₄'], dur: [4.4, 5.4, 7, 5.8],
      cell: (i, j) => (i === j ? 'a' + SUB[i] + '²' : 'a' + SUB[Math.min(i, j)] + 'a' + SUB[Math.max(i, j)] + 's' + SUB[Math.min(i, j)] + 's' + SUB[Math.max(i, j)]),
      kind: (i, j) => (i === j ? 1 : 2),
      stages: [
        { lines: ['16 boxes, side × top'] },
        { lit: (i, j) => i === j, lines: ['diagonal, using s² = 1', 'a₁² + a₂² + a₃² + a₄²'] },
        { lit: (i, j, t) => { if (i === j) return false; const q = cyc(t, 6, 0.95); return q < 0 || (Math.min(i, j) === PAIRS4[q][0] && Math.max(i, j) === PAIRS4[q][1]); }, cls: 'f-violet-soft s-violet', lines: ['diagonal a₁² + a₂² + a₃² + a₄²', 'pairs, each one twice', '2(a₁a₂s₁s₂ + a₁a₃s₁s₃ + …)'] },
        { lit: () => true, lines: ['diagonal Σaᵢ²', 'pairs 2Σ aᵢaⱼsᵢsⱼ over i < j', '', '', 'E = Σaᵢ² + 2Σ aᵢaⱼsᵢsⱼ'] }
      ],
      R1: ['Square (a₁s₁ + a₂s₂ + a₃s₃ + a₄s₄) in a grid.', 'The diagonal boxes hold aᵢ²sᵢ², which is just aᵢ².', 'Each pair of different bags fills two boxes.', 'Add all 16 boxes.'],
      R2: ['Each box holds the piece at its side times the piece on top.', 'Since sᵢ = +1 or −1, sᵢ² = 1. So the diagonal adds up to a₁² + a₂² + a₃² + a₄², with no spins left.', 'a₁a₂s₁s₂ sits above the diagonal and again below it. There are 6 pairs, each counted twice.', 'E = Σaᵢ² + 2Σ aᵢaⱼsᵢsⱼ over the pairs i < j, which is (12).']
    });
  }

  /* fig-Q3-s5: the penalty for all 8 patterns */
  addAnim('fig-Q3-s5', () => {
    const g = $('Q3s5-g'), r1 = $('Q3s5-r1'), r2 = $('Q3s5-r2');
    const S = stager('Q3s5', 4, [4.6, 5.4, 5, 6]);
    const PATS = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const BX = k => 70 + 77 * k, BASE = 166, SC = 28;
    lineEl(g, 's-ink3', 1, { x1: 36, y1: BASE, x2: 650, y2: BASE });
    const B = PATS.map((x, k) => {
      const cx = BX(k), cnt = x[0] + x[1] + x[2], P = (cnt - 1) * (cnt - 1);
      const bar = rectEl(g, P === 0 ? 'f-green' : 'f-heat', cx - 20, BASE, 40, 0, { rx: 3 });
      x.forEach((b, i) => circ(g, b ? 'f-ink2 s-ink2' : 'f-surface s-ink2', cx - 14 + 14 * i, BASE + 18, 5, { 'stroke-width': 1.5 }));
      const pt = txt(g, cx, BASE + 36, x.join(''), 'lb-m');
      txt(g, cx, BASE + 54, cnt + (cnt === 1 ? ' bit on' : ' bits on'), 'lb-xs');
      return { cx, P, bar, pt, val: txt(g, cx, BASE - 12, '', 'lb-m tc-ink') };
    });
    const chk1 = txt(g, 196, 34, '(4) for 111 gives 1 − 3 + 6 = 4 ✔', 'lb tc-ink', 'start'), chk2 = txt(g, 196, 58, '(4) for 110 gives 1 − 2 + 2 = 1 ✔', 'lb tc-ink', 'start');
    const R1 = ['The 8 patterns of three bits, and how many are on.', 'Each bar is P = (count − 1)².', 'Only the three patterns with exactly one bit on have P = 0.', 'The expanded QUBO (4) gives the same bars.'];
    const R2 = ['A filled dot is a bit that is 1, a hollow dot a bit that is 0.', 'No bits on gives 1, one gives 0, two give 1, and all three give 4.', 'They keep the rule, so they pay no fine. Every other pattern pays at least 1.', '111 gives 1 − 3 + 6 = 4 ✔ and 110 gives 1 − 2 + 2 = 1 ✔, the same as (count − 1)².'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k === 1 ? S.e(1.6) : k > 1 ? 1 : 0;
        B.forEach(b => {
          const h = b.P * SC * f;
          setAttr(b.bar, 'y', (BASE - h).toFixed(1)); setAttr(b.bar, 'height', h.toFixed(1));
          setAttr(b.val, 'y', (BASE - h - 12).toFixed(1)); setText(b.val, k >= 1 ? (b.P === 0 && k >= 2 ? '0 ✔' : String(b.P)) : '');
          setAttr(b.val, 'class', b.P === 0 && k >= 2 ? 'lb-m tc-green' : 'lb-m tc-ink');
          setAttr(b.pt, 'class', b.P === 0 && k >= 2 ? 'lb-m tc-green' : 'lb-m');
        });
        op(chk1, k === 3 ? 1 : 0); op(chk2, k === 3 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q3-s8: the counter (1 − sᵢsⱼ) ÷ 2 for one link */
  addAnim('fig-Q3-s8', () => {
    const g = $('Q3s8-g'), r1 = $('Q3s8-r1'), r2 = $('Q3s8-r2');
    const S = stager('Q3s8', 5, [4.6, 4.6, 4.6, 4.6, 5.6]);
    const CASES = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    const bond = Q3bond(g, 100, 84, 260, 84);
    const sp = [Q3spin(g, 100, 84, 20), Q3spin(g, 260, 84, 20)];
    txt(g, 100, 46, 'dot i', 'lb-xs'); txt(g, 260, 46, 'dot j', 'lb-xs');
    const lS = txt(g, 180, 138, '', 'lb tc-ink'), lC = txt(g, 180, 166, '', 'lb tc-gold');
    const TX = 380;
    txt(g, TX, 26, 'teams', 'lb-xs', 'start'); txt(g, TX + 70, 26, 'sᵢsⱼ', 'lb-xs', 'start'); txt(g, TX + 150, 26, '(1 − sᵢsⱼ) ÷ 2', 'lb-xs', 'start');
    const hl = rectEl(g, 'f-gold-soft', TX - 8, 0, 292, 24, { rx: 5 });
    const rows = CASES.map((c, k) => { const y = 56 + 30 * k, p = c[0] * c[1]; return { y, t: [txt(g, TX, y, (c[0] > 0 ? '↑' : '↓') + ' ' + (c[1] > 0 ? '↑' : '↓'), 'lb-m tc-ink', 'start'), txt(g, TX + 70, y, Q3sg(p), 'lb-m', 'start'), txt(g, TX + 150, y, String((1 - p) / 2) + (p < 0 ? '  cut' : '  not cut'), p < 0 ? 'lb-m tc-green' : 'lb-m tc-heat', 'start')] }; });
    const fin = txt(g, TX, 188, 'the counter is 1 only for a cut link', 'lb tc-ink', 'start');
    const R1 = ['Both dots on the up team.', 'Dot i up, dot j down.', 'Dot i down, dot j up.', 'Both dots on the down team.', 'The counter is 1 only for a cut link.'];
    const R2 = ['sᵢsⱼ = (+1)(+1) = +1, so the counter is (1 − 1) ÷ 2 = 0. The link is not cut.', 'sᵢsⱼ = (+1)(−1) = −1, so the counter is (1 − (−1)) ÷ 2 = 1. The link is cut.', 'sᵢsⱼ = (−1)(+1) = −1, so the counter is 1 again. The link is cut.', 'sᵢsⱼ = (−1)(−1) = +1, so the counter is 0. The link is not cut.', 'Same team gives 0 and different teams give 1, which is (6). Adding it over every link counts the cut links.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, c = CASES[Math.min(k, 3)], p = c[0] * c[1];
        sp.forEach((s, i) => s.set(c[i])); op(sp[0].g, k === 4 ? 0.4 : 1); op(sp[1].g, k === 4 ? 0.4 : 1);
        bond.set(k === 4 ? 'off' : p < 0 ? 'ok' : 'bad');
        setText(lS, k === 4 ? '' : 'sᵢsⱼ = (' + Q3sg(c[0]) + ')(' + Q3sg(c[1]) + ') = ' + Q3sg(p));
        setText(lC, k === 4 ? '' : 'counter = (1 − ' + Q3p(p) + ') ÷ 2 = ' + (1 - p) / 2);
        rows.forEach((r, i) => r.t.forEach(t => op(t, k === 4 || i <= k ? 1 : 0)));
        show(hl, k < 4); if (k < 4) setAttr(hl, 'y', (rows[k].y - 12).toFixed(1));
        op(fin, k === 4 ? 1 : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* a balance for the number partition (step 11 and worked example 3) */
  const Q3bal = (g, A, PX, BY) => {
    const CX = 190, HL = 140, HANG = 58;
    lineEl(g, 's-ink3', 3, { x1: CX, y1: BY, x2: CX, y2: BY + 132 });
    lineEl(g, 's-ink3', 3, { x1: CX - 50, y1: BY + 132, x2: CX + 50, y2: BY + 132 });
    const beam = lineEl(g, 's-ink2', 5, { 'stroke-linecap': 'round' });
    circ(g, 'f-ink2', CX, BY, 6);
    const sides = [0, 1].map(() => { const gr = mk('g', {}, g); return { gr, hook: lineEl(gr, 's-ink3', 1.6), bar: lineEl(gr, 's-ink3', 1.6), s1: lineEl(gr, 's-ink3', 1.2), s2: lineEl(gr, 's-ink3', 1.2), tray: lineEl(gr, 's-ink2', 3, { 'stroke-linecap': 'round' }), w: mk('g', {}, gr) }; });
    const top = mk('g', {}, g);
    A.forEach((a, i) => { const x = CX - 72 + 48 * i, h = 12 + 7 * a; rectEl(top, 'f-gold-soft s-gold', x - 17, BY - 22 - h, 34, h, { rx: 3, 'stroke-width': 1.4 }); txt(top, x, BY - 22 - h / 2, String(a), 'lb-s'); });
    return { top, set(s, show01) {
      const D = s ? A.reduce((p, a, i) => p + a * s[i], 0) : 0, th = clamp(D * 2.6, -15, 15) * Math.PI / 180;
      const ends = [[CX - HL * Math.cos(th), BY + HL * Math.sin(th)], [CX + HL * Math.cos(th), BY - HL * Math.sin(th)]];
      line(beam, ends[0][0], ends[0][1], ends[1][0], ends[1][1]);
      sides.forEach((sd, k) => {
        const [ex, ey] = ends[k], ty = ey + HANG;
        line(sd.hook, ex, ey, ex, ey + 7); line(sd.bar, ex - 46, ey + 7, ex + 46, ey + 7);
        line(sd.s1, ex - 46, ey + 7, ex - 46, ty); line(sd.s2, ex + 46, ey + 7, ex + 46, ty); line(sd.tray, ex - 50, ty, ex + 50, ty);
        clear(sd.w);
        if (s) {
          const mine = A.map((a, i) => [a, i]).filter(([a, i]) => (k === 0 ? s[i] > 0 : s[i] < 0));
          const W = mine.length * 36 - 4; let x = ex - W / 2;
          mine.forEach(([a]) => { const h = 12 + 7 * a; rectEl(sd.w, 'f-gold-soft s-gold', x, ty - 2 - h, 32, h, { rx: 3, 'stroke-width': 1.4 }); txt(sd.w, x + 16, ty - 2 - h / 2, String(a), 'lb-s'); x += 36; });
        }
      });
      op(top, show01); return D;
    } };
  };
  const Q3panel = (g, x, ys) => ys.map((y, i) => txt(g, x, y, '', i === ys.length - 1 ? 'lb tc-gold' : 'lb tc-ink', 'start'));

  /* fig-Q3-s11: the difference D on a balance */
  addAnim('fig-Q3-s11', () => {
    const g = $('Q3s11-g'), r1 = $('Q3s11-r1'), r2 = $('Q3s11-r2');
    const S = stager('Q3s11', 4, [4.6, 5.2, 5.2, 5.6]);
    const bal = Q3bal(g, [4, 3, 2, 1], 0, 92);
    const PL = Q3panel(g, 420, [70, 100, 130, 166]);
    const ST = [null, [1, 1, -1, -1], [1, 1, -1, -1], [1, -1, -1, 1]];
    const LT = [['bags 4, 3, 2, 1', 'spin +1 = left pan', 'spin −1 = right pan', ''], ['s = (+1, +1, −1, −1)', 'left 4 + 3 = 7', 'right 2 + 1 = 3', 'D = 4 + 3 − 2 − 1 = 4'], ['D = 4', 'tipping the other way, D = −4', '(−4)² = 16 as well', 'E = D² = 16'], ['s = (+1, −1, −1, +1)', 'left 4 + 1 = 5', 'right 3 + 2 = 5', 'D = 0, so E = D² = 0 ✔']];
    const R1 = ['Four bags weighing 4, 3, 2 and 1.', 'Put 4 and 3 on the left, 2 and 1 on the right.', 'Square the difference.', 'Now put 4 and 1 on the left, 3 and 2 on the right.'];
    const R2 = ['Each bag gets a spin. +1 puts it in the left pan and −1 in the right pan.', 's = (+1, +1, −1, −1), so D = Σaᵢsᵢ = 4 + 3 − 2 − 1 = 4. The left pan is 4 heavier.', 'D² = 16. Tipping the other way by 4 gives (−4)² = 16 too, so the square fines both directions.', 's = (+1, −1, −1, +1), so D = 4 − 3 − 2 + 1 = 0 and D² = 0. The balance is level, a fair split.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        bal.set(ST[k], k === 0 ? 1 : 0);
        PL.forEach((t, i) => setText(t, LT[k][i]));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q3-e1: pick exactly one dish, costs 2, 1, 3 and λ = 5 */
  addAnim('fig-Q3-e1', () => {
    const g = $('Q3e1-g'), r1 = $('Q3e1-r1'), r2 = $('Q3e1-r2');
    const S = stager('Q3e1', 7, [4.6, 4.8, 5, 4.8, 5, 4.8, 6.4], 'Q3-ex1-w');
    const PATS = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]], COST = [2, 1, 3];
    const BX = k => 74 + 78 * k, BASE = 204, SC = 5.4;
    lineEl(g, 's-ink3', 1, { x1: 40, y1: BASE, x2: 660, y2: BASE });
    rectEl(g, 'f-ice', 24, 14, 14, 12, { rx: 2 }); txt(g, 44, 20, 'cost of the dishes picked', 'lb-xs', 'start');
    rectEl(g, 'f-heat', 224, 14, 14, 12, { rx: 2 }); const lamT = txt(g, 244, 20, 'fine λP with λ = 5', 'lb-xs', 'start');
    const B = PATS.map((x, k) => {
      const cx = BX(k), cnt = x[0] + x[1] + x[2], P = (cnt - 1) * (cnt - 1), cost = x.reduce((p, b, i) => p + b * COST[i], 0);
      x.forEach((b, i) => circ(g, b ? 'f-ink2 s-ink2' : 'f-surface s-ink2', cx - 14 + 14 * i, BASE + 18, 5, { 'stroke-width': 1.5 }));
      return { cx, P, cost, keep: P === 0, c: rectEl(g, 'f-ice', cx - 20, BASE, 40, 0), p: rectEl(g, 'f-heat', cx - 20, BASE, 40, 0), box: rectEl(g, 's-gold', cx - 24, BASE, 48, 0, { fill: 'none', 'stroke-width': 2.4, rx: 4 }), pt: txt(g, cx, BASE + 36, x.join(''), 'lb-m'), val: txt(g, cx, BASE - 12, '', 'lb-m tc-ink') };
    });
    const note = txt(g, 470, 48, '', 'lb tc-ink');
    const R1 = ['Three dishes costing 2, 1 and 3, and λ = 5.', 'First the fine, 5P, for every pattern.', 'Add the costs of the dishes picked.', 'The three patterns that keep the rule.', 'The five patterns that break it.', 'The lowest bar is 010, with E = 1.', 'Why λ = 5 is big enough.'];
    const R2 = ["Each bar will be one pattern's energy. Follow the working below, one line at a time.", '5P = 5 × (count − 1)², so 000 and every pair pay 5, and 111 pays 20.', 'E = 5 − 3x₁ − 4x₂ − 2x₃ + 10(x₁x₂ + x₁x₃ + x₂x₃). The blue part is the cost.', '100 gives 2, 010 gives 1 and 001 gives 3. They pay no fine.', '000 gives 5, 110 gives 8, 101 gives 10, 011 gives 9 and 111 gives 26.', 'It picks the cheapest dish on its own. Every rule breaker costs at least 5.', 'With λ = 0.5 the fines shrink and 000 drops to 0.5, below 1. The solver would pick nothing, so here λ must be above 1.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, fc = k === 2 ? S.e(1.4) : k > 2 ? 1 : 0, lam = k === 6 ? lerp(5, 0.5, S.e(1.8)) : 5, fp = k === 1 ? S.e(1.4) : k >= 1 ? 1 : 0;
        const lamR = Math.round(lam * 10) / 10;
        let best = 0, tots = B.map(b => b.cost * fc + lam * b.P * fp);
        tots.forEach((t, i) => { if (t < tots[best] - 1e-9) best = i; });
        B.forEach((b, i) => {
          const hc = b.cost * fc * SC, hp = lam * b.P * fp * SC, tot = tots[i];
          setAttr(b.c, 'y', (BASE - hc).toFixed(1)); setAttr(b.c, 'height', hc.toFixed(1));
          setAttr(b.p, 'y', (BASE - hc - hp).toFixed(1)); setAttr(b.p, 'height', hp.toFixed(1));
          setAttr(b.val, 'y', (BASE - hc - hp - 12).toFixed(1));
          setText(b.val, k >= 1 ? Q3f(b.cost * (k >= 2 ? 1 : 0) + lamR * b.P) : '');
          const lowNow = (k === 5 && i === 2) || (k === 6 && i === best);
          show(b.box, lowNow); if (lowNow) { setAttr(b.box, 'y', (BASE - hc - hp - 4).toFixed(1)); setAttr(b.box, 'height', (hc + hp + 4).toFixed(1)); setAttr(b.box, 'class', k === 6 ? 's-heat' : 's-gold'); }
          const mark = (k === 3 && b.keep) || (k === 4 && !b.keep) || k === 5 && i === 2;
          setAttr(b.pt, 'class', mark ? (b.keep ? 'lb-m tc-green' : 'lb-m tc-heat') : 'lb-m');
        });
        setText(lamT, 'fine λP with λ = ' + Q3f(lamR));
        setText(note, k === 6 && S.e(1.8) > 0.99 ? 'with λ = 0.5, 000 wins at 0.5' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q3-e2: Max-Cut on a square with one diagonal */
  addAnim('fig-Q3-e2', () => {
    const g = $('Q3e2-g'), r1 = $('Q3e2-r1'), r2 = $('Q3e2-r2');
    const S = stager('Q3e2', 7, [4.4, 4.6, 4.8, 4.6, 5, 6, 5.4], 'Q3-ex2-w');
    const P = [[90, 64], [250, 64], [250, 204], [90, 204]], L = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], T = [1, -1, 1, -1];
    const tri = mk('path', { class: 'f-gold-soft', d: `M${P[0][0]} ${P[0][1]} L${P[1][0]} ${P[1][1]} L${P[2][0]} ${P[2][1]} Z` }, g);
    const bonds = L.map(([a, b]) => Q3bond(g, P[a][0], P[a][1], P[b][0], P[b][1]));
    const sp = P.map(([x, y]) => Q3spin(g, x, y, 18));
    [[62, 64], [278, 64], [278, 204], [62, 204]].forEach(([x, y], i) => txt(g, x, y, String(i + 1), 'lb-s'));
    const TX = 330;
    txt(g, TX, 30, 'link', 'lb-xs', 'start'); txt(g, TX + 46, 30, 'sᵢsⱼ', 'lb-xs', 'start'); txt(g, TX + 232, 30, 'cut?', 'lb-xs', 'start');
    const rows = L.map(([a, b], k) => { const y = 56 + 26 * k, p = T[a] * T[b]; return { k, t: [txt(g, TX, y, (a + 1) + '–' + (b + 1), 'lb-m tc-ink', 'start'), txt(g, TX + 46, y, 's' + SUB[a] + 's' + SUB[b] + ' = (' + Q3sg(T[a]) + ')(' + Q3sg(T[b]) + ') = ' + Q3sg(p), 'lb', 'start'), txt(g, TX + 232, y, p < 0 ? 'cut' : 'not cut', p < 0 ? 'lb tc-green' : 'lb tc-heat', 'start')] }; });
    const PL = Q3panel(g, TX, [196, 222, 248]);
    const LT = [[], [], [], [], ['Σ sᵢsⱼ = −1 − 1 − 1 − 1 + 1 = −3', 'cut = (5 − (−3)) ÷ 2 = 4 ✔'], ['triangle 1–2–3 is an odd loop', 'at most 2 of its 3 links cut', '2 + 2 = 4 at most, with 3–4 and 4–1'], ['E = Σ sᵢsⱼ = −3', 'm − 2 × cut = 5 − 8 = −3 ✔']];
    const R1 = ['A square of 4 dots with the diagonal 1–3.', 'Dots 1 and 3 go up, dots 2 and 4 go down.', 'The four outside links are cut.', 'The diagonal is not cut.', 'Add up, and use (7).', 'Can all 5 links be cut?', 'The Ising energy with J = −1.'];
    const R2 = ['There are m = 5 links. How many can we cut?', 's₁ = s₃ = +1 and s₂ = s₄ = −1.', 'Each joins an up dot and a down dot, so each has sᵢsⱼ = −1.', 'It joins two up dots, so s₁s₃ = (+1)(+1) = +1.', 'Σsᵢsⱼ = −3, so cut = (5 − (−3)) ÷ 2 = 4, the 4 green links ✔', 'No. Going round the triangle 1–2–3 you change team at each cut link, and 3 changes can’t bring you back to your team. So at most 2 + 2 = 4.', 'E = Σsᵢsⱼ = −3, and m − 2 × cut = 5 − 8 = −3 ✔ The biggest cut is the lowest energy.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        sp.forEach((s, i) => { s.set(k >= 1 ? T[i] : 1); op(s.g, k >= 1 ? 1 : 0.5); });
        bonds.forEach((b, i) => { const [a, c] = L[i], p = T[a] * T[c]; b.set(k >= (i < 4 ? 2 : 3) ? (p < 0 ? 'ok' : 'bad') : 'off'); });
        rows.forEach((r, i) => r.t.forEach(t => op(t, k >= (i < 4 ? 2 : 3) ? 1 : 0)));
        op(tri, k === 5 ? 0.9 * S.e(1) : 0);
        PL.forEach((t, i) => setText(t, LT[k][i] || ''));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-Q3-e3: share 4, 3, 2 and 1 fairly */
  addAnim('fig-Q3-e3', () => {
    const g = $('Q3e3-g'), r1 = $('Q3e3-r1'), r2 = $('Q3e3-r2');
    const S = stager('Q3e3', 6, [4.6, 4.8, 5.2, 5, 5.4, 5.4], 'Q3-ex3-w');
    const bal = Q3bal(g, [4, 3, 2, 1], 0, 100);
    const PL = Q3panel(g, 420, [74, 104, 134, 170]);
    const ST = [null, null, null, [1, -1, -1, 1], [1, -1, -1, 1], [1, 1, -1, -1]];
    const LT = [['total 4 + 3 + 2 + 1 = 10', 'a fair split puts 5 each side', '', ''], ['plain number', 'Σaᵢ² = 16 + 9 + 4 + 1', '', 'Σaᵢ² = 30'], ['Jᵢⱼ = −2aᵢaⱼ', 'J₁₂ = −24, J₁₃ = −16', 'J₁₄ = −8, J₂₃ = −12', 'J₂₄ = −6, J₃₄ = −4'], ['s = (+1, −1, −1, +1)', 'left 4 + 1 = 5', 'right 3 + 2 = 5', 'D = 4 − 3 − 2 + 1 = 0'], ['E = D² = 0', 'pairs −12 − 8 + 4 + 6 − 3 − 2', '= −15', '30 + 2 × (−15) = 0 ✔'], ['s = (+1, +1, −1, −1)', 'left 4 + 3 = 7', 'right 2 + 1 = 3', 'D = 4, so E = 16']];
    const R1 = ['Four numbers, 4, 3, 2 and 1, to split into two equal groups.', 'The plain number is Σaᵢ² = 30.', 'Every coupling is Jᵢⱼ = −2aᵢaⱼ.', 'Try {4, 1} against {3, 2}.', 'E = D² = 0, and (12) agrees.', 'A worse split, {4, 3} against {2, 1}.'];
    const R2 = ['Their total is 10, so a fair split puts 5 on each side.', '16 + 9 + 4 + 1 = 30. It has no spins, so it is the same for every split.', 'J₁₂ = −2 × 4 × 3 = −24, and so on. All six are negative, so every pair likes to disagree.', 's = (+1, −1, −1, +1), so D = 4 − 3 − 2 + 1 = 0. The balance is level.', 'The six pair terms aᵢaⱼsᵢsⱼ add to −15, and 30 + 2 × (−15) = 0 ✔', 'D = 7 − 3 = 4, so E = 16. The perfect split has the lowest energy, 0.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        bal.set(ST[k], k <= 2 ? 1 : 0);
        PL.forEach((t, i) => setText(t, LT[k][i]));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-Q3-m": {"steps": [[0, 0], [55, 57], [112, 169], [224, 226]]},
    "fig-Q3-s3": {"steps": [[91, 91], [92, 93], [188, 279], [312, 404], [436, 438]]},
    "fig-Q3-s5": {"steps": [[91, 91], [92, 124], [200, 201], [300, 301]]},
    "fig-Q3-s8": {"steps": [[91, 91], [92, 93], [184, 185], [276, 277], [368, 370]]},
    "fig-Q3-s11": {"steps": [[91, 91], [92, 93], [196, 197], [300, 301]]},
    "fig-Q3-s13": {"steps": [[87, 87], [88, 89], [196, 311], [336, 337]]},
    "fig-Q3-e1": {"steps": [[91, 91], [92, 120], [188, 217], [288, 289], [384, 386], [484, 486], [581, 618]], "careful": 1},
    "fig-Q3-e2": {"steps": [[87, 87], [88, 89], [180, 181], [276, 277], [368, 370], [469, 490], [588, 590]]},
    "fig-Q3-e3": {"steps": [[91, 91], [92, 93], [188, 189], [292, 293], [392, 394], [500, 502]]}
  });
})();
