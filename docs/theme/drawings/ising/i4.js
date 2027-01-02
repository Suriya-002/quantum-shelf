// The drawings of lesson I4, "Frustration, and why the lowest energy is hard to find". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, circ, clamp, lerp, line, lineEl, minus, mk, op, pathEl, pathOf, pos, rectEl, setAttr, setText, show, sm, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  const I4now = () => Drawings.clock / 1000;
  const I4n = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)); };
  const I4sg = v => (v > 0 ? '+' : '') + I4n(v);
  const I4ar = s => s.map(x => (x > 0 ? '↑' : '↓')).join('');
  const SUB = ['₁', '₂', '₃', '₄'];
  // a spin: circle with an arrow; set(v), v = +1 up, −1 down, 0 unknown (shows a question mark)
  const I4spin = (g, x, y, r) => {
    const gr = mk('g', { transform: `translate(${x} ${y})` }, g);
    const ring = circ(gr, 'f-gold-soft', 0, 0, r + 7, { opacity: 0 });
    const c = circ(gr, 'f-ice-soft s-ice', 0, 0, r, { 'stroke-width': 2 });
    const ar = mk('g', {}, gr);
    const ln = lineEl(ar, 's-ice', 3, { x1: 0, y1: (r * 0.6).toFixed(1), x2: 0, y2: (-r * 0.2).toFixed(1), 'stroke-linecap': 'round' });
    const hd = mk('path', { class: 'f-ice', d: `M0 ${(-r * 0.7).toFixed(1)} L${(-r * 0.4).toFixed(1)} ${(-r * 0.14).toFixed(1)} L${(r * 0.4).toFixed(1)} ${(-r * 0.14).toFixed(1)} Z` }, ar);
    const q = txt(gr, 0, 0, '?', 'lb-s tc-ink3');
    let key = '';
    const o = {
      g: gr, ring, c,
      set(v) {
        const k = v === 0 ? 'q' : v > 0 ? 'u' : 'd';
        if (k !== key) {
          key = k;
          setAttr(c, 'class', k === 'u' ? 'f-ice-soft s-ice' : k === 'd' ? 'f-surface s-ink2' : 'f-panel s-dot');
          setAttr(ln, 'class', k === 'u' ? 's-ice' : 's-ink2'); setAttr(hd, 'class', k === 'u' ? 'f-ice' : 'f-ink2');
          setAttr(ar, 'display', k !== 'q' ? 'inline' : 'none'); setAttr(q, 'display', k === 'q' ? 'inline' : 'none');
        }
        if (v !== 0) setAttr(ar, 'transform', `rotate(${(90 * (1 - clamp(v, -1, 1))).toFixed(1)})`);
        return o;
      }
    };
    return o;
  };
  const I4bond = (g, x1, y1, x2, y2, r) => {
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const ln = lineEl(g, 's-dot', 3, { x1: (x1 + ux * r).toFixed(1), y1: (y1 + uy * r).toFixed(1), x2: (x2 - ux * r).toFixed(1), y2: (y2 - uy * r).toFixed(1), 'stroke-linecap': 'round' });
    return { ln, set(h) { setAttr(ln, 'class', h > 0 ? 's-green' : h < 0 ? 's-heat' : 's-dot'); setAttr(ln, 'stroke-dasharray', h < 0 ? '7 6' : 'none'); } };
  };
  const I4ease = (a, b, e) => a + (b - a) * e;
  // a small chip showing one arrangement, like ↑↓↑
  const I4chip = (g, x, y, s, w) => {
    const gr = mk('g', {}, g), W = w || 56;
    const r = rectEl(gr, 'f-surface s-line', x - W / 2, y - 14, W, 28, { rx: 8, 'stroke-width': 1.2 });
    const t = txt(gr, x, y, s, 'lb-s');
    return { g: gr, r, t, set(state) { // 0 not seen, 1 seen, 2 current
      setAttr(r, 'class', state === 2 ? 'f-gold-soft s-gold' : state === 1 ? 'f-gold-soft s-line' : 'f-surface s-line');
      setAttr(r, 'stroke-width', state === 2 ? 2.6 : 1.2);
      setAttr(t, 'class', state === 0 ? 'lb-s tc-ink3' : 'lb-s');
    } };
  };
  // the triangle with every J = −1, shared by the main figure and Worked example 1
  const I4tri = (g, P, R, labels) => {
    const PR = [[0, 1], [0, 2], [1, 2]];
    const b = PR.map(([i, j]) => I4bond(g, P[i][0], P[i][1], P[j][0], P[j][1], R));
    labels.forEach(([x, y, s, a]) => txt(g, x, y, s, 'lb-xs', a));
    const sp = P.map(([x, y]) => I4spin(g, x, y, R));
    return { b, sp, PR };
  };
  const I4afE = s => s[0] * s[1] + s[0] * s[2] + s[1] * s[2];

  /* fig-I4-m: the frustrated triangle, and all 8 of its arrangements */
  addAnim('fig-I4-m', () => {
    const g = $('I4m-g'), r1 = $('I4m-r1'), r2 = $('I4m-r2');
    const fb = [1, 2, 3].map(k => $('I4m-f' + k)), bUp = $('I4m-up');
    const P = [[150, 52], [252, 204], [48, 204]], R = 24;
    const T = I4tri(g, P, R, [[222, 120, 'J₁₂ = −1', 'start'], [78, 120, 'J₁₃ = −1', 'end'], [150, 228, 'J₂₃ = −1', 'middle']]);
    txt(g, 186, 44, 's₁', 'lb-s', 'start'); txt(g, 252, 250, 's₂', 'lb-s'); txt(g, 48, 250, 's₃', 'lb-s');
    const eT = txt(g, 150, 150, '', 'lb-s tc-gold'), hT = txt(g, 150, 172, '', 'lb-xs');
    // chips
    txt(g, 520, 18, 'all 8 arrangements', 'lb-xs');
    txt(g, 350, 64, 'E = +3', 'lb-s', 'start'); txt(g, 350, 84, 'no bond happy', 'lb-xs', 'start');
    lineEl(g, 's-line', 1, { x1: 350, y1: 112, x2: 662, y2: 112 });
    txt(g, 350, 162, 'E = −1', 'lb-s', 'start'); txt(g, 350, 182, 'one bond unhappy', 'lb-xs', 'start');
    const LIST = [['↑↑↑', 500, 70], ['↓↓↓', 565, 70], ['↑↑↓', 500, 150], ['↑↓↑', 565, 150], ['↓↑↑', 630, 150], ['↓↓↑', 500, 192], ['↓↑↓', 565, 192], ['↑↓↓', 630, 192]];
    const chips = LIST.map(([s, x, y]) => ({ s, c: I4chip(g, x, y, s) }));
    txt(g, 565, 236, 'filled in = visited, outlined = now', 'lb-xs');
    const s = [1, 1, 1], flipT = [-9, -9, -9], seen = new Set(['↑↑↑']);
    let demo = !reduceMotion, dT = 0, dI = 0;
    const doFlip = i => { s[i] = -s[i]; flipT[i] = I4now(); seen.add(I4ar(s)); };
    fb.forEach((b, i) => b.addEventListener('click', () => { demo = false; doFlip(i); }));
    bUp.addEventListener('click', () => { demo = false; for (let i = 0; i < 3; i++) if (s[i] < 0) { s[i] = 1; flipT[i] = I4now(); } seen.add('↑↑↑'); });
    const SCRIPT = [2, 1, 2, 0, 2, 1, 2, 0];
    return {
      step(dt) { if (demo) { dT += dt; if (dT > (dI === 0 ? 4.2 : 3)) { dT = 0; doFlip(SCRIPT[dI]); dI = (dI + 1) % SCRIPT.length; } } },
      draw() {
        const now = I4now();
        T.sp.forEach((o, i) => o.set(s[i] * (2 * sm((now - flipT[i]) / 0.35) - 1)));
        const parts = T.PR.map(([i, j]) => s[i] * s[j]);
        T.b.forEach((o, k) => o.set(-parts[k]));
        const E = I4afE(s), nh = parts.filter(x => x < 0).length, cur = I4ar(s);
        setText(eT, 'E = ' + I4sg(E)); setText(hT, 'happy bonds ' + nh + ' of 3');
        chips.forEach(o => o.c.set(o.s === cur ? 2 : seen.has(o.s) ? 1 : 0));
        setText(r1, 'State ' + cur + '. E = s₁s₂ + s₁s₃ + s₂s₃ = ' + parts.map(p => '(' + I4sg(p) + ')').join(' + ') + ' = ' + I4sg(E));
        if (E === 3) setText(r2, 'All three bonds are unhappy, the highest energy there is.' + (seen.size < 8 ? ' Flip spins and try to make every bond green.' : ' You have now seen all 8 arrangements.'));
        else setText(r2, 'Two bonds are happy and one is unhappy. ' + (seen.size < 8 ? 'You have visited ' + seen.size + ' of the 8 arrangements, and none makes all three bonds green.' : 'You have visited all 8 arrangements. None makes all three bonds green, so −1 is the lowest this triangle can reach.'));
      }
    };
  });

  /* fig-I4-s3: flipping every spin keeps every pair product, until a field is switched on */
  addAnim('fig-I4-s3', () => {
    const g = $('I4s3-g'), r1 = $('I4s3-r1'), r2 = $('I4s3-r2');
    const S = stager('I4s3', 4, [4.6, 4.6, 4.8, 5.8]);
    const XS = [110, 250, 390], YR = [70, 176], R = 21;
    const rows = YR.map((y, r) => {
      const gr = mk('g', {}, g);
      const b = [I4bond(gr, XS[0], y, XS[1], y, R), I4bond(gr, XS[1], y, XS[2], y, R)];
      const sp = XS.map(x => I4spin(gr, x, y, R));
      const py = r === 0 ? y - 34 : y + 34;
      const pl = [txt(gr, 180, py, '', 'lb-mth'), txt(gr, 320, py, '', 'lb-mth')];
      const eL = txt(gr, 470, y, '', 'lb-s tc-gold', 'start');
      const hL = txt(gr, XS[0], r === 0 ? y + 34 : y - 34, 'h₁ = 1', 'lb-xs tc-violet');
      return { gr, b, sp, pl, eL, hL };
    });
    txt(g, 30, YR[0], 's', 'lb-mth'); txt(g, 30, YR[1], '−s', 'lb-mth');
    txt(g, 250, 14, 'J₁₂ = J₂₃ = 1', 'lb-xs tc-ink3');
    const mid = txt(g, 250, 123, '', 'lb-m tc-ink3');
    const A = [1, -1, -1], B = [-1, 1, 1];
    const R1 = ['The chain from Lesson I3, in the state ↑↓↓.', 'Flip every spin. ↑↓↓ becomes ↓↑↑.', 'Each product is the same in both rows.', 'Now switch on a field h₁ = 1 on spin 1.'];
    const R2 = ['The products are s₁s₂ = −1 and s₂s₃ = +1, so E = −(−1) − (+1) = 0.', 'Every s becomes −s. Watch what happens to the two pair products.', '(−sᵢ)(−sⱼ) = sᵢsⱼ, so every pair part −Jᵢⱼsᵢsⱼ is unchanged and both energies are 0.', 'The field part −h₁s₁ is −1 for ↑↓↓ and +1 for ↓↑↑, so the two energies split to −1 and +1.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.7);
        rows[0].sp.forEach((o, i) => o.set(A[i]));
        rows[1].sp.forEach((o, i) => o.set(k === 1 ? I4ease(A[i], B[i], e) : B[i]));
        op(rows[1].gr, k === 0 ? 0 : k === 1 ? Math.min(1, S.e(0.3) + 0.2) : 1);
        rows.forEach((rw, r) => {
          const s = r === 0 ? A : B, p = [s[0] * s[1], s[1] * s[2]];
          rw.b.forEach((o, i) => o.set(p[i])); // J = +1: an agreeing pair (p = +1) is happy
          rw.pl.forEach((t, i) => { setText(t, (i === 0 ? 's₁s₂ = ' : 's₂s₃ = ') + I4sg(p[i])); setAttr(t, 'class', k === 2 ? 'lb-mth tc-gold' : 'lb-mth'); });
          const fieldOn = k === 3, Ef = -(p[0] + p[1]) - (fieldOn ? s[0] : 0);
          setText(rw.eL, fieldOn ? 'E = 0 − (1)(' + I4sg(s[0]) + ') = ' + I4sg(Ef) : 'E = 0');
          op(rw.hL, fieldOn ? S.e(0.6) : 0);
        });
        setText(mid, k === 2 ? 'same products, same energy' : k === 3 ? 'the field breaks the tie' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I4-s6: walking round an odd loop and an even loop */
  addAnim('fig-I4-s6', () => {
    const g = $('I4s6-g'), r1 = $('I4s6-r1'), r2 = $('I4s6-r2');
    const S = stager('I4s6', 6, [4.4, 4, 4, 5.4, 7.2, 6]);
    const PT = [[140, 52], [236, 198], [44, 198]], PS = [[420, 62], [580, 62], [580, 198], [420, 198]], R = 22;
    const bt = [[0, 1], [1, 2], [2, 0]].map(([i, j]) => I4bond(g, PT[i][0], PT[i][1], PT[j][0], PT[j][1], R));
    const bs = [[0, 1], [1, 2], [2, 3], [3, 0]].map(([i, j]) => I4bond(g, PS[i][0], PS[i][1], PS[j][0], PS[j][1], R));
    const st = PT.map(([x, y]) => I4spin(g, x, y, R)), ss = PS.map(([x, y]) => I4spin(g, x, y, R));
    txt(g, 174, 46, 's₁', 'lb-s', 'start'); txt(g, 236, 232, 's₂', 'lb-s'); txt(g, 44, 232, 's₃', 'lb-s');
    txt(g, 386, 62, 's₁', 'lb-s', 'end'); txt(g, 614, 62, 's₂', 'lb-s', 'start'); txt(g, 614, 198, 's₃', 'lb-s', 'start'); txt(g, 386, 198, 's₄', 'lb-s', 'end');
    txt(g, 140, 238, 'triangle, 3 bonds', 'lb-xs'); txt(g, 500, 238, 'square, 4 bonds', 'lb-xs');
    txt(g, 140, 16, 'every J = −1', 'lb-xs tc-ink3'); txt(g, 500, 22, 'every J = −1', 'lb-xs tc-ink3');
    const cT = txt(g, 140, 150, '', 'lb-xs'), cS = txt(g, 500, 130, '', 'lb-xs');
    const clash = txt(g, 140, 172, '', 'lb-s tc-heat'), okS = txt(g, 500, 152, '', 'lb-s tc-green');
    const walker = circ(g, 'f-gold', 0, 0, 7), wS = circ(g, 'f-gold', 0, 0, 7);
    const along = (A, B, f) => [lerp(A[0], B[0], f), lerp(A[1], B[1], f)];
    const R1 = ['Every bond wants its two spins to disagree.', 'Bond 1–2 is happy only if spin 2 points down. 1 flip.', 'Bond 2–3 is happy only if spin 3 points up. 2 flips.', 'Back at spin 1, bond 3–1 needs it down. But it is up ✗', 'Now the square. 4 flips bring you back to up ✔', 'Odd loop, a clash. Even loop, no clash.'];
    const R2 = ['Start at spin 1 pointing up, and try to make every bond happy as you walk round.', 'Each happy bond flips the direction.', 'Spin 3 must disagree with spin 2, which is down.', '3 flips, and (−1)³ = −1. Spin 1 can\'t point both ways, so one of the three bonds must stay unhappy.', 'Up, down, up, down, and the bond 4–1 needs spin 1 up, which it is. (−1)⁴ = +1, so every bond is happy.', 'A loop of bonds that all want to disagree can make them all happy only when it has an even number of bonds.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, t = S.t, e = S.e(1.2);
        // triangle
        st[0].set(1); st[1].set(k >= 1 ? -1 : 0); st[2].set(k >= 2 ? 1 : 0);
        bt[0].set(k >= 1 ? 1 : 0); bt[1].set(k >= 2 ? 1 : 0); bt[2].set(k >= 3 ? -1 : 0);
        op(st[0].ring, k === 3 ? 1 : 0); setAttr(st[0].ring, 'class', 'f-heat-soft');
        let wp = PT[0];
        if (k === 1) wp = along(PT[0], PT[1], e); else if (k === 2) wp = along(PT[1], PT[2], e); else if (k === 3) wp = along(PT[2], PT[0], e); else if (k >= 4) wp = PT[0];
        pos(walker, wp[0], wp[1] - (k >= 1 && k <= 3 ? 0 : 0)); op(walker, k >= 1 && k <= 3 ? 1 : 0);
        setText(cT, k === 0 ? 'spin 1 starts up' : 'flips ' + Math.min(k, 3) + (k >= 3 ? ', odd' : ''));
        setText(clash, k >= 3 ? 'clash at spin 1' : '');
        // square
        const sq = [1, -1, 1, -1];
        const kk = k === 4 ? Math.min(4, Math.floor(t / 1.3)) : k >= 5 ? 4 : -1;
        ss.forEach((o, i) => o.set(k < 4 ? (i === 0 ? 1 : 0) : (i <= kk ? sq[i] : 0)));
        bs.forEach((o, i) => o.set(k < 4 ? 0 : (i < kk || (i === 3 && kk >= 4) ? 1 : 0)));
        if (k === 4 && kk < 4) { const f = sm((t - 1.3 * kk) / 1.1); const a = PS[kk], b = PS[(kk + 1) % 4]; const p = along(a, b, f); pos(wS, p[0], p[1]); op(wS, 1); } else op(wS, 0);
        op(ss[0].ring, k >= 4 && kk >= 4 ? 1 : 0); setAttr(ss[0].ring, 'class', 'f-green-soft');
        setText(cS, k < 4 ? 'spin 1 starts up' : 'flips ' + Math.max(0, kk) + (kk >= 4 ? ', even' : ''));
        setText(okS, kk >= 4 ? 'no clash ✔' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I4-s8: each new spin doubles the list of arrangements */
  addAnim('fig-I4-s8', () => {
    const g = $('I4s8-g'), r1 = $('I4s8-r1'), r2 = $('I4s8-r2');
    const S = stager('I4s8', 5, [3.6, 4, 4.4, 4.8, 5.6]);
    const LX = [48, 170, 300, 430, 560], Yk = (k, j) => 34 + (j + 0.5) * 214 / Math.pow(2, k);
    const edges = [], nodes = [];
    for (let k = 1; k <= 4; k++) {
      const eg = mk('g', {}, g), ng = mk('g', {}, g);
      for (let j = 0; j < Math.pow(2, k); j++) {
        const pj = j >> 1, up = (j & 1) === 0;
        lineEl(eg, up ? 's-ice' : 's-dot', 1.4, { x1: LX[k - 1] + 8, y1: Yk(k - 1, pj), x2: LX[k] - 9, y2: Yk(k, j) });
        txt(ng, LX[k], Yk(k, j), up ? '↑' : '↓', k === 4 ? 'lb-xs tc-ink' : 'lb-s');
      }
      edges.push(eg); nodes.push(ng);
    }
    circ(g, 'f-ink3', LX[0], Yk(0, 0), 5);
    txt(g, LX[0], Yk(0, 0) + 18, 'start', 'lb-xs');
    const cnt = [1, 2, 3, 4].map(k => txt(g, LX[k], 14, k + (k === 1 ? ' spin · ' : ' spins · ') + Math.pow(2, k), 'lb-xs'));
    const big = txt(g, 640, 140, '', 'lb-xl tc-gold');
    const BIG = ['1', '2', '4', '8', '16'];
    const R1 = ['Start with no spins, one empty list.', 'Spin 1 can point up or down, so there are 2 arrangements.', 'Each of those 2 can be followed by ↑ or ↓ for spin 2, so 2 × 2 = 4.', 'Spin 3 doubles the list again, 2 × 2 × 2 = 8.', 'Spin 4 doubles it to 16, which is 2⁴.'];
    const R2 = ['Each spin we add can point up or down.', 'Up is the upper branch, down the lower one.', 'Every old arrangement splits into two new ones.', 'These 8 are the 8 states of the triangle, ↑↑↑ at the top and ↓↓↓ at the bottom.', 'N spins give 2 × 2 × … × 2 with N twos, which is 2ᴺ arrangements.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        edges.forEach((eg, i) => op(eg, i + 1 < k ? 1 : i + 1 === k ? S.e(1) : 0));
        nodes.forEach((ng, i) => op(ng, i + 1 < k ? 1 : i + 1 === k ? sm(S.t / 1 - 0.4) : 0));
        cnt.forEach((t, i) => op(t, i + 1 <= k ? 1 : 0));
        setText(big, BIG[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I4-e1: the frustrated triangle, all 8 energies */
  addAnim('fig-I4-e1', () => {
    const g = $('I4e1-g'), r1 = $('I4e1-r1'), r2 = $('I4e1-r2');
    const S = stager('I4e1', 7, [4, 4.6, 4.2, 4.2, 4.6, 7.5, 5], 'I4-ex1-w');
    const P = [[150, 50], [250, 198], [50, 198]], R = 22;
    const T = I4tri(g, P, R, [[214, 118, 'J = −1', 'start'], [86, 118, 'J = −1', 'end'], [150, 220, 'J = −1', 'middle']]);
    txt(g, 184, 42, 's₁', 'lb-s', 'start'); txt(g, 250, 236, 's₂', 'lb-s'); txt(g, 50, 236, 's₃', 'lb-s');
    const eT = txt(g, 150, 146, '', 'lb-s tc-gold'), form = txt(g, 150, 248, '', 'lb-mth');
    // ladder of chips
    const AX = 352;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: 40, x2: AX, y2: 222 });
    txt(g, AX, 24, 'energy', 'lb-xs');
    [[3, 70], [-1, 171]].forEach(([v, y]) => { lineEl(g, 's-ink3', 1, { x1: AX - 5, y1: y, x2: AX + 5, y2: y }); txt(g, AX - 12, y, I4sg(v), 'lb-m', 'end'); });
    const LIST = [['↑↑↑', 420, 70], ['↓↓↓', 485, 70], ['↑↑↓', 420, 150], ['↑↓↑', 485, 150], ['↓↑↑', 550, 150], ['↓↓↑', 420, 192], ['↓↑↓', 485, 192], ['↑↓↓', 550, 192]];
    const chips = LIST.map(([s, x, y]) => ({ s, c: I4chip(g, x, y, s) }));
    const cnt2 = txt(g, 620, 70, '', 'lb-m', 'start'), cnt6 = txt(g, 620, 171, '', 'lb-m', 'start');
    const tot = txt(g, 510, 238, '', 'lb-s tc-green');
    const ST = [[1, 1, 1], [1, 1, 1], [1, 1, 1], [-1, -1, -1], [1, 1, -1], null, [1, 1, -1]];
    const FIVE = [[1, -1, 1], [-1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    const R1 = ['A triangle with every J = −1 and no fields.', 'E = s₁s₂ + s₁s₃ + s₂s₃.', '↑↑↑ gives E = 1 + 1 + 1 = +3.', '↓↓↓ gives E = +3 too.', '↑↑↓ gives E = 1 − 1 − 1 = −1.', 'The other five also give E = −1.', '2 + 6 = 8 = 2³ ✔'];
    const R2 = ['Every bond wants its two spins to disagree. Follow the working below, one line at a time.', 'The minus sign in front and the minus sign of J = −1 cancel, so a pair that agrees adds +1 and a pair that disagrees adds −1.', 'All three pairs agree, so all three bonds are unhappy.', 'It is ↑↑↑ with every spin flipped, and with no fields that leaves E the same.', 'Spins 1 and 2 agree (+1), and spin 3 disagrees with both (−1 − 1).', 'Each has one odd spin out, so exactly one pair agrees.', 'The ground state energy is −1, shared by 6 arrangements. None makes all three bonds happy.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        let s = ST[k], pr = ST[Math.max(0, k - 1)] || [1, 1, -1], e = S.e(0.6);
        if (k === 5) { const n = Math.min(4, Math.floor(S.t / 1.4)); s = FIVE[n]; pr = n === 0 ? [1, 1, -1] : FIVE[n - 1]; e = sm((S.t - 1.4 * n) / 0.4); }
        T.sp.forEach((o, i) => o.set(I4ease(pr[i], s[i], e)));
        const parts = T.PR.map(([i, j]) => s[i] * s[j]);
        T.b.forEach((o, i) => o.set(k >= 2 ? -parts[i] : 0));
        setText(eT, k >= 2 ? 'E = ' + I4sg(I4afE(s)) : '');
        setText(form, k >= 1 ? 'E = s₁s₂ + s₁s₃ + s₂s₃' : '');
        const cur = I4ar(s);
        const shownN = k === 5 ? Math.min(5, Math.floor(S.t / 1.4) + 1) : k > 5 ? 5 : 0;
        chips.forEach((o, idx) => {
          let seen = false;
          if (o.s === '↑↑↑') seen = k >= 2; else if (o.s === '↓↓↓') seen = k >= 3; else if (o.s === '↑↑↓') seen = k >= 4;
          else { const fi = FIVE.findIndex(f => I4ar(f) === o.s); seen = fi >= 0 && fi < shownN; }
          o.c.set(k >= 2 && o.s === cur && k < 6 ? 2 : seen ? 1 : 0); op(o.c.g, seen || (k >= 2 && o.s === cur) ? 1 : 0.25);
        });
        const n6 = (k >= 4 ? 1 : 0) + shownN;
        setText(cnt2, k >= 3 ? '× 2' : k >= 2 ? '× 1' : ''); setText(cnt6, n6 ? '× ' + n6 : '');
        setText(tot, k === 6 ? '2 + 6 = 8 ✔' : '');
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I4-e2: an even loop, the square, is not frustrated */
  addAnim('fig-I4-e2', () => {
    const g = $('I4e2-g'), r1 = $('I4e2-r1'), r2 = $('I4e2-r2');
    const S = stager('I4e2', 6, [4, 4.6, 4.6, 4.6, 4.8, 7], 'I4-ex2-w');
    const P = [[90, 62], [250, 62], [250, 196], [90, 196]], R = 21, RB = [[0, 1], [1, 2], [2, 3], [3, 0]];
    const b = RB.map(([i, j]) => I4bond(g, P[i][0], P[i][1], P[j][0], P[j][1], R));
    const sp = P.map(([x, y]) => I4spin(g, x, y, R));
    [[56, 62, 'end'], [284, 62, 'start'], [284, 196, 'start'], [56, 196, 'end']].forEach(([x, y, a], i) => txt(g, x, y, 's' + SUB[i], 'lb-s', a));
    const pv = [[170, 42, 'middle'], [266, 129, 'start'], [170, 216, 'middle'], [74, 129, 'end']].map(([x, y, a]) => txt(g, x, y, '', 'lb-s', a));
    txt(g, 170, 120, 'every J = −1', 'lb-xs');
    const mid = txt(g, 170, 140, '', 'lb-m');
    const form = txt(g, 170, 246, '', 'lb-mth');
    const walker = circ(g, 'f-gold', 0, 0, 7);
    // energy scale
    const AX = 440, Y = v => 128 - 22 * v;
    lineEl(g, 's-ink3', 1.2, { x1: AX, y1: Y(-4.6), x2: AX, y2: Y(4.6) });
    [-4, 0, 4].forEach(v => { lineEl(g, 's-ink3', 1, { x1: AX - 5, y1: Y(v), x2: AX + 5, y2: Y(v) }); txt(g, AX - 12, Y(v), I4sg(v), 'lb-m', 'end'); });
    txt(g, AX, 12, 'energy', 'lb-xs');
    const m1 = txt(g, AX + 18, Y(-4), '↑↓↑↓', 'lb-s', 'start'), m2 = txt(g, AX + 84, Y(-4), '↓↑↓↑', 'lb-s', 'start');
    const floorL = txt(g, AX + 18, Y(-4) + 22, '4 bonds × (−1) = −4, the floor', 'lb-xs', 'start');
    const dot = circ(g, 'f-gold', AX, Y(0), 6);
    const A = [1, -1, 1, -1], B = [-1, 1, -1, 1];
    const ST = [A, A, A, B, B, A];
    const R1 = ['Four spins on a square, every J = −1, no fields.', 'E = s₁s₂ + s₂s₃ + s₃s₄ + s₄s₁.', '↑↓↑↓ gives E = −1 − 1 − 1 − 1 = −4.', '↓↑↓↑ gives E = −4 too.', 'Each bond adds at least −1, so −4 is the floor.', 'Walk round. 4 flips bring you back to up ✔'];
    const R2 = ['Follow the working below, one line at a time.', 'Each pair that agrees adds +1 and each pair that disagrees adds −1.', 'Every neighbor pair disagrees, so all four bonds are happy.', 'It is ↑↓↑↓ with every spin flipped, and there are no fields.', 'Nothing can go lower than −4, so these two are the ground states.', 'Up, down, up, down, and back to up. The loop is even, so nothing clashes and the square is not frustrated.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, s = ST[k], pr = ST[Math.max(0, k - 1)], e = S.e(0.6);
        sp.forEach((o, i) => o.set(I4ease(pr[i], s[i], e)));
        const parts = RB.map(([i, j]) => s[i] * s[j]);
        b.forEach((o, i) => o.set(k >= 2 ? -parts[i] : 0));
        pv.forEach((t, i) => { setText(t, k >= 2 ? I4sg(parts[i]) : ''); setAttr(t, 'class', parts[i] < 0 ? 'lb-s tc-green' : 'lb-s tc-heat'); });
        setText(form, k >= 1 ? 'E = s₁s₂ + s₂s₃ + s₃s₄ + s₄s₁' : '');
        const E = parts.reduce((a, x) => a + x, 0);
        setText(mid, k >= 2 && k < 5 ? 'E = ' + I4sg(E) : '');
        show(dot, k >= 2); dot.setAttribute('cy', Y(E).toFixed(1));
        op(m1, k >= 2 ? 1 : 0); op(m2, k >= 3 ? 1 : 0); op(floorL, k >= 4 ? 1 : 0);
        setAttr(m1, 'class', k === 2 ? 'lb-s tc-gold' : 'lb-s'); setAttr(m2, 'class', k === 3 ? 'lb-s tc-gold' : 'lb-s');
        if (k === 5) {
          const n = Math.min(3, Math.floor(S.t / 1.3)), f = Math.min(1, (S.t - 1.3 * n) / 1.1), a = P[n], c = P[(n + 1) % 4];
          pos(walker, lerp(a[0], c[0], sm(f)), lerp(a[1], c[1], sm(f))); op(walker, S.t < 5.2 ? 1 : 0);
          const flips = Math.min(4, Math.floor(S.t / 1.3 + 0.15));
          setText(mid, flips >= 4 ? 'flips 4, even ✔' : 'flips ' + flips);
        } else op(walker, 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-I4-e3: the time to check every arrangement, on a scale where each step is 10 times longer */
  addAnim('fig-I4-e3', () => {
    const g = $('I4e3-g'), r1 = $('I4e3-r1'), r2 = $('I4e3-r2');
    const S = stager('I4e3', 6, [4.6, 4.6, 5, 4.6, 5.4, 6], 'I4-ex3-w');
    const X = n => 80 + 5.4 * n, Y = l => 232 - (l + 6) * 6.8, LG = Math.log10(2);
    lineEl(g, 's-ink3', 1.2, { x1: X(0), y1: Y(-6), x2: X(100), y2: Y(-6) });
    lineEl(g, 's-ink3', 1.2, { x1: X(0), y1: Y(-6), x2: X(0), y2: Y(24) });
    [0, 25, 50, 75, 100].forEach(n => { lineEl(g, 's-ink3', 1, { x1: X(n), y1: Y(-6), x2: X(n), y2: Y(-6) + 4 }); txt(g, X(n), Y(-6) + 14, String(n), 'lb-m'); });
    txt(g, X(50), Y(-6) + 29, 'number of spins N', 'lb-xs');
    [[0, '10⁰'], [10, '10¹⁰'], [20, '10²⁰']].forEach(([l, s]) => { lineEl(g, 's-ink3', 1, { x1: X(0) - 4, y1: Y(l), x2: X(0), y2: Y(l) }); txt(g, X(0) - 8, Y(l), s, 'lb-m', 'end'); });
    for (let l = -6; l <= 24; l++) lineEl(g, 's-ink3', 0.8, { x1: X(0) - 3, y1: Y(l), x2: X(0), y2: Y(l) });
    txt(g, X(0) - 8, 14, 'seconds', 'lb-xs', 'start');
    const YR = 365.25 * 86400, AGE = 1.38e10 * YR;
    [[0, '1 second'], [Math.log10(86400), '1 day'], [Math.log10(YR), '1 year'], [Math.log10(AGE), 'age of the universe']].forEach(([l, s]) => {
      lineEl(g, 's-line', 1.2, { x1: X(0), y1: Y(l), x2: X(100), y2: Y(l), 'stroke-dasharray': '4 4' });
      txt(g, X(0) + 6, Y(l) - 9, s, 'lb-xs tc-ink3', 'start');
    });
    const pts = []; for (let n = 10; n <= 100; n += 1) pts.push([X(n), Y(n * LG - 9)]);
    const curve = pathEl(g, 's-ice', 2.6); curve.setAttribute('d', pathOf(pts));
    const g50 = lineEl(g, 's-violet', 1.2, { x1: X(50), y1: Y(-6), x2: X(50), y2: Y(50 * LG - 9), 'stroke-dasharray': '3 3' });
    const g100 = lineEl(g, 's-violet', 1.2, { x1: X(100), y1: Y(-6), x2: X(100), y2: Y(100 * LG - 9), 'stroke-dasharray': '3 3' });
    const c50 = txt(g, X(50) + 8, Y(-6) - 12, '2⁵⁰ = 1.13 × 10¹⁵', 'lb-m tc-violet', 'start');
    const c100 = txt(g, X(100) - 8, Y(-6) - 12, '2¹⁰⁰ = 1.27 × 10³⁰', 'lb-m tc-violet', 'end');
    const p50 = circ(g, 'f-gold', X(50), Y(50 * LG - 9), 6), p100 = circ(g, 'f-gold', X(100), Y(100 * LG - 9), 6);
    const l50 = txt(g, X(50) + 12, Y(50 * LG - 9) + 22, '13 days', 'lb-s tc-gold', 'start');
    const l100 = txt(g, X(100) - 12, Y(100 * LG - 9) - 2, '4.0 × 10¹³ years', 'lb-s tc-gold', 'end');
    const br = mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 1.6 }, g);
    br.setAttribute('d', `M${X(100) + 8} ${Y(Math.log10(AGE)).toFixed(1)} h6 V${Y(100 * LG - 9).toFixed(1)} h-6`);
    const brL = txt(g, X(100) - 12, Y(Math.log10(AGE)) + 14, '× 2,900', 'lb-s tc-heat', 'end');
    const R1 = ['Time to check every arrangement, at 10⁹ a second.', '50 spins have 2⁵⁰ = 1.126 × 10¹⁵ ≈ 1.13 × 10¹⁵ arrangements.', '1.13 × 10¹⁵ ÷ 10⁹ = 1.13 × 10⁶ s, which is 13 days.', '100 spins have 2¹⁰⁰ = 1.268 × 10³⁰ ≈ 1.27 × 10³⁰ arrangements.', '1.27 × 10²¹ s, which is 4.0 × 10¹³ years.', '4.0 × 10¹³ ÷ (1.38 × 10¹⁰) = 2,900 ages of the universe.'];
    const R2 = ['Each small tick up the side is 10 times longer than the one below it. Follow the working below, one line at a time.', 'Fifty twos make five groups of ten, and each group is 1,024 = 1.024 × 10³. So 2⁵⁰ = 1.024⁵ × 10¹⁵.', 'Dividing by 10⁹ takes 9 off the power, 10¹⁵⁻⁹ = 10⁶. A day is 86,400 s, and the gold dot sits between one day and one year.', '2¹⁰⁰ = 2⁵⁰ × 2⁵⁰ = (1.126 × 1.126) × 10¹⁵⁺¹⁵. Doubling the spins squared the count.', 'A year is 3.16 × 10⁷ s, and 1.27 × 10²¹ ÷ (3.16 × 10⁷) = 0.402 × 10¹⁴ = 4.0 × 10¹³. The dot is far above the age of the universe.', 'The universe is about 13.8 billion years old. Checking 100 spins one by one would take about 2,900 times that long.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        op(curve, 1);
        op(g50, k >= 1 ? 1 : 0); op(c50, k >= 1 && k <= 2 ? 1 : 0);
        op(p50, k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0); op(l50, k >= 2 ? (k === 2 ? S.e(0.8) : 1) : 0);
        op(g100, k >= 3 ? 1 : 0); op(c100, k >= 3 && k <= 4 ? 1 : 0);
        op(p100, k >= 4 ? (k === 4 ? S.e(0.8) : 1) : 0); op(l100, k >= 4 ? (k === 4 ? S.e(0.8) : 1) : 0);
        op(br, k === 5 ? S.e(0.8) : 0); op(brL, k === 5 ? S.e(0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-I4-m": {"steps": [[0, 0], [84, 92], [144, 152], [204, 212], [265, 273], [325, 333], [385, 393], [446, 454]]},
    "fig-I4-s3": {"steps": [[91, 91], [92, 107], [184, 185], [280, 293]]},
    "fig-I4-s6": {"steps": [[87, 87], [88, 113], [168, 193], [248, 273], [357, 462]], "careful": 1},
    "fig-I4-s8": {"steps": [[71, 71], [72, 101], [152, 181], [240, 269], [337, 366]]},
    "fig-I4-e1": {"steps": [[79, 79], [80, 81], [172, 173], [256, 269], [341, 354], [433, 554], [582, 584]]},
    "fig-I4-e2": {"steps": [[79, 79], [80, 81], [172, 173], [264, 277], [356, 358], [453, 558]]},
    "fig-I4-e3": {"steps": [[91, 91], [92, 93], [184, 201], [284, 285], [377, 394], [485, 502]]}
  });
})();
