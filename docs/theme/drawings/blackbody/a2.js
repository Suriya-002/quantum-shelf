// The drawings of toolkit lesson A2, "How do powers work?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, bracket, clear, fmt, fx, lerp, line, lineEl, mk, op, pressed, rectEl, sciN, setAttr, setText, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a labelled tile that moves as one piece
  const A2tile = (g, cls, w, h, label, tcls) => {
    const gr = mk('g', {}, g);
    const r = rectEl(gr, cls, -w / 2, -h / 2, w, h, { rx: 6, 'stroke-width': 1.4 });
    const t = txt(gr, 0, 0, label, tcls || 'lb-s');
    return { g: gr, r, t, at(x, y) { gr.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); return this; } };
  };
  // maths into an SVG text element; ^{...} becomes a real superscript (smaller and raised)
  const A2spans = (el, parts, base) => {
    clear(el);
    const B = base || 20, up = (0.42 * B).toFixed(1);
    let back = false;
    parts.forEach(([s, cls]) => {
      s.split(/(\^\{[^}]*\})/).forEach(piece => {
        if (!piece) return;
        const sup = piece.startsWith('^{');
        const at = cls ? { class: cls } : {};
        if (sup) { at.dy = '-' + up; at['font-size'] = Math.max(10.5, 0.66 * B).toFixed(1); }
        else if (back) { at.dy = up; }
        const t = mk('tspan', at, el);
        t.textContent = sup ? piece.slice(2, -1) : piece;
        back = sup;
      });
    });
  };
  const A2math = (g, x, y, s, cls, base, anchor) => { const e = txt(g, x, y, '', cls, anchor); A2spans(e, [[s, null]], base); return e; };
  const p2 = n => Math.pow(2, n);

  /* fig-A2-m: doubling blocks and a halving bar */
  addAnim('fig-A2-m', () => {
    const g = $('A2m-g'), sl = $('A2m-n'), out = $('A2m-no'), r1 = $('A2m-r1'), r2 = $('A2m-r2');
    const C = 5, SZ = 32 * C, LX = 80, RX = 440, Y0 = 48;
    const grid = x0 => { const gg = mk('g', {}, g); for (let i = 0; i <= 32; i++) { lineEl(gg, 's-line', 0.5, { x1: x0 + i * C, y1: Y0, x2: x0 + i * C, y2: Y0 + SZ }); lineEl(gg, 's-line', 0.5, { x1: x0, y1: Y0 + i * C, x2: x0 + SZ, y2: Y0 + i * C }); } return gg; };
    rectEl(g, 'f-panel', LX, Y0, SZ, SZ);
    const fillL = rectEl(g, 'f-ice', LX, Y0, 0, 0), newL = rectEl(g, 'f-gold', LX, Y0, 0, 0);
    rectEl(g, 'f-panel', RX, Y0, SZ, SZ);
    const fillR = rectEl(g, 'f-heat', RX, Y0, 0, 0), goneR = rectEl(g, 'f-heat-soft', RX, Y0, 0, 0);
    grid(LX); grid(RX);
    rectEl(g, 's-ink3', LX, Y0, SZ, SZ, { fill: 'none', 'stroke-width': 1 }); rectEl(g, 's-ink3', RX, Y0, SZ, SZ, { fill: 'none', 'stroke-width': 1 });
    txt(g, LX + SZ / 2, 30, 'doubling, × 2 each step', 'lb-xs'); txt(g, RX + SZ / 2, 30, 'halving the bar, × ½ each step', 'lb-xs');
    const labL = txt(g, LX + SZ / 2, 230, '', 'lb-s'), labR = txt(g, RX + SZ / 2, 230, '', 'lb-s');
    const mid = txt(g, 340, 122, '', 'lb-xl');
    txt(g, 340, 148, 'steps', 'lb-xs');
    const dims = n => [p2(Math.ceil(n / 2)), p2(Math.floor(n / 2))];
    let demo = !reduceMotion, dd = 0, dir = 1, last = null, flash = 0, prevN = 6;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        flash = Math.max(0, flash - dt * 1.3);
        if (demo) { dd += dt; if (dd > 1.25) { dd = 0; let n = Number(sl.value) + dir; if (n > 10) { dir = -1; n = 9; } if (n < 0) { dir = 1; n = 1; } sl.value = String(n); } }
      },
      draw() {
        const n = Number(sl.value);
        if (n !== last) {
          if (last !== null) flash = 1;
          prevN = last === null ? n : last; last = n;
          const [w, h] = dims(n);
          setAttr(fillL, 'x', LX); setAttr(fillL, 'y', Y0 + SZ - h * C); setAttr(fillL, 'width', w * C); setAttr(fillL, 'height', h * C);
          const kw = 32 / w, kh = 32 / h;
          setAttr(fillR, 'x', RX); setAttr(fillR, 'y', Y0 + SZ - kh * C); setAttr(fillR, 'width', kw * C); setAttr(fillR, 'height', kh * C);
          // the half that just appeared (left) or was just cut away (right), when n went up by one
          if (n === prevN + 1 && n >= 1) {
            const [pw, ph] = dims(n - 1);
            if (w > pw) { setAttr(newL, 'x', LX + pw * C); setAttr(newL, 'y', Y0 + SZ - h * C); setAttr(newL, 'width', pw * C); setAttr(newL, 'height', h * C); }
            else { setAttr(newL, 'x', LX); setAttr(newL, 'y', Y0 + SZ - h * C); setAttr(newL, 'width', w * C); setAttr(newL, 'height', ph * C); }
            const pkw = 32 / pw, pkh = 32 / ph;
            if (kw < pkw) { setAttr(goneR, 'x', RX + kw * C); setAttr(goneR, 'y', Y0 + SZ - kh * C); setAttr(goneR, 'width', kw * C); setAttr(goneR, 'height', kh * C); }
            else { setAttr(goneR, 'x', RX); setAttr(goneR, 'y', Y0 + SZ - pkh * C); setAttr(goneR, 'width', kw * C); setAttr(goneR, 'height', kh * C); }
          } else { setAttr(newL, 'width', 0); setAttr(goneR, 'width', 0); }
          A2spans(labL, [['2^{' + n + '} = ' + fmt(p2(n)) + (n === 0 ? ' block' : ' blocks'), null]], 14);
          A2spans(labR, [[n === 0 ? '(½)^{0} = 1, the whole bar' : '(½)^{' + n + '} = 1/' + fmt(p2(n)), null]], 14);
          setText(mid, 'n = ' + n);
          setText(out, 'n = ' + n);
          if (n === 0) { setText(r1, '2⁰ = 1 block, and (½)⁰ = 1, the whole bar.'); setText(r2, 'No steps yet. Any number to the power 0 is 1.'); }
          else {
            setText(r1, '2' + supS(n) + ' = ' + fmt(p2(n)) + (n === 1 ? ' blocks' : ' blocks') + ', and (½)' + supS(n) + ' = 1/' + fmt(p2(n)) + ' of the bar.');
            setText(r2, n === 10 ? 'Each step doubles the blocks and halves the bar. After 10 steps there are 1,024 blocks, and less than a thousandth of the bar is left.' : 'Each step doubles the blocks and halves the bar. ' + fmt(p2(n)) + ' × 1/' + fmt(p2(n)) + ' = 1, so the two always balance.');
          }
        }
        op(newL, flash); op(goneR, flash * 0.9);
      }
    };
  });

  /* fig-A2-s2: m twos and n twos make m + n twos */
  addAnim('fig-A2-s2', () => {
    const g = $('A2s2-g'), sm1 = $('A2s2-m'), sn1 = $('A2s2-n'), om = $('A2s2-mo'), on = $('A2s2-no'), r1 = $('A2s2-r1'), r2 = $('A2s2-r2');
    const TY = 100, BW = 44, DX = 52;
    const blocks = [];
    for (let i = 0; i < 10; i++) blocks.push(A2tile(g, 'f-ice-soft s-ice', BW, 34, '2', 'lb-s'));
    const labA = txt(g, 0, 56, '', 'lb-s tc-ice'), labB = txt(g, 0, 56, '', 'lb-s tc-gold'), labAll = txt(g, 340, 56, '', 'lb-s');
    const times = txt(g, 340, TY, '×', 'lb-xl');
    const counts = []; for (let i = 0; i < 10; i++) counts.push(txt(g, 0, 140, String(i + 1), 'lb-m'));
    const res = txt(g, 340, 176, '', 'lb-s'), chk = txt(g, 340, 198, '', 'lb-xs');
    const pairs = [[3, 2], [1, 4], [4, 4], [2, 5], [5, 1]];
    let t = 0, demo = !reduceMotion, pi = 0, last = '';
    const touch = () => { demo = false; };
    sm1.addEventListener('input', touch); sn1.addEventListener('input', touch);
    const CYC = 6.6;
    return {
      step(dt) { t += dt; if (t > CYC) { t = 0; if (demo) { pi = (pi + 1) % pairs.length; sm1.value = String(pairs[pi][0]); sn1.value = String(pairs[pi][1]); } } },
      draw() {
        const m = Number(sm1.value), n = Number(sn1.value), T = m + n;
        const f = sm((t - 1.4) / 1.0);
        const key = m + ',' + n;
        if (key !== last) {
          last = key;
          setText(om, 'm = ' + m); setText(on, 'n = ' + n);
          A2spans(labA, [['2^{' + m + '}', null]], 14); A2spans(labB, [['2^{' + n + '}', null]], 14); A2spans(labAll, [['2^{' + T + '}', null]], 14);
          A2spans(res, [['2^{' + m + '} × 2^{' + n + '} = 2^{' + T + '} = ' + fmt(p2(T)), null]], 14);
          setText(chk, 'check, ' + fmt(p2(m)) + ' × ' + fmt(p2(n)) + ' = ' + fmt(p2(T)) + ' ✔');
          setText(r1, '2' + supS(m) + ' × 2' + supS(n) + ' = 2' + supS(T) + ' = ' + fmt(p2(T)) + '.');
          setText(r2, m + (m === 1 ? ' two' : ' twos') + ' and ' + n + (n === 1 ? ' two' : ' twos') + ' make ' + T + ' twos. Check, ' + fmt(p2(m)) + ' × ' + fmt(p2(n)) + ' = ' + fmt(p2(T)) + ' ✔');
        }
        blocks.forEach((b, i) => {
          if (i >= T) { show(b.g, false); return; }
          show(b.g, true);
          setAttr(b.r, 'class', i < m ? 'f-ice-soft s-ice' : 'f-gold-soft s-gold');
          const xa = i < m ? 60 + BW / 2 + i * DX : 620 - BW / 2 - (T - 1 - i) * DX;
          const xb = 340 + (i - (T - 1) / 2) * DX;
          b.at(lerp(xa, xb, f), TY);
          const c = counts[i]; setAttr(c, 'x', xb.toFixed(1)); op(c, sm((t - 2.4) * 2.2 - i * 0.45));
        });
        counts.forEach((c, i) => { if (i >= T) op(c, 0); });
        setAttr(labA, 'x', (60 + (m * DX - 8) / 2).toFixed(1)); setAttr(labB, 'x', (620 - (n * DX - 8) / 2).toFixed(1));
        const pre = 1 - sm((t - 1.0) / 0.4);
        op(labA, pre); op(labB, pre); op(times, pre); op(labAll, f);
        const rr = sm((t - 4.6) / 0.6); op(res, rr); op(chk, rr);
      }
    };
  });

  /* fig-A2-s3: twos cancel in a fraction */
  addAnim('fig-A2-s3', () => {
    const g = $('A2s3-g'), r1 = $('A2s3-r1'), r2 = $('A2s3-r2');
    const btns = [$('A2s3-b0'), $('A2s3-b1'), $('A2s3-b2')];
    const TOPY = 74, BOTY = 150, BARY = 112, X0 = 180, DX = 62;
    lineEl(g, 's-ink', 2, { x1: 150, y1: BARY, x2: 486, y2: BARY });
    const top = [], bot = [], slashes = [];
    for (let i = 0; i < 5; i++) { top.push(A2tile(g, 'f-ice-soft s-ice', 50, 34, '2', 'lb-s')); bot.push(A2tile(g, 'f-ice-soft s-ice', 50, 34, '2', 'lb-s')); }
    for (let i = 0; i < 3; i++) slashes.push(lineEl(g, 's-heat', 3, { 'stroke-linecap': 'round' }));
    const oneTop = txt(g, 318, TOPY, '1', 'lb-xl'), oneBot = txt(g, 318, BOTY, '1', 'lb-xl');
    const res = txt(g, 506, BARY, '', 'lb-s', 'start');
    const note = txt(g, 318, 202, '', 'lb-xs tc-heat');
    const CASES = [
      { a: 5, b: 2, res: '= 2^{3} = 8', r1: 'In 2⁵ ÷ 2², two pairs cancel and three twos are left on top.', r2: 'So 2⁵ ÷ 2² = 2³ = 8. Check, 32 ÷ 4 = 8 ✔' },
      { a: 3, b: 3, res: '= 1 = 2^{0}', r1: 'In 2³ ÷ 2³, every two cancels.', r2: 'Nothing is left but 1 ÷ 1 = 1, and rule (3) gives 2³⁻³ = 2⁰. So 2⁰ = 1.' },
      { a: 2, b: 5, res: '= 1/2^{3} = 2^{−3}', r1: 'In 2² ÷ 2⁵, two pairs cancel and three twos are left on the bottom.', r2: 'So 2² ÷ 2⁵ = 1 ÷ 2³ = 1/8, and rule (3) gives 2²⁻⁵ = 2⁻³. So 2⁻³ = 1/8.' }
    ];
    let mode = 0, t = 0, demo = !reduceMotion;
    const setMode = k => { mode = k; t = 0; pressed(btns, k); A2spans(res, [[CASES[k].res, null]], 14); setText(r1, CASES[k].r1); setText(r2, CASES[k].r2); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    setMode(0);
    const CYC = 8.5;
    return {
      step(dt) { t += dt; if (t > CYC) { t = 0; if (demo) setMode((mode + 1) % 3); } },
      draw() {
        const C = CASES[mode], m = Math.min(C.a, C.b);
        const cut = sm((t - 1.4) / 0.8), gone = sm((t - 2.8) / 0.8), slide = sm((t - 4.0) / 1.0), done = sm((t - 5.0) / 0.6);
        const place = (arr, n, y) => {
          const left = n - m, cx0 = 318 - (left - 1) * DX / 2;
          arr.forEach((tl, i) => {
            if (i >= n) { show(tl.g, false); return; }
            show(tl.g, true);
            const x0 = X0 + i * DX;
            if (i < m) { tl.at(x0, y); op(tl.g, 1 - gone); }
            else { tl.at(lerp(x0, cx0 + (i - m) * DX, slide), y); op(tl.g, 1); }
          });
        };
        place(top, C.a, TOPY); place(bot, C.b, BOTY);
        slashes.forEach((s, i) => { if (i >= m) { op(s, 0); return; } const x = X0 + i * DX; line(s, x - 20, BOTY + 20, lerp(x - 20, x + 20, cut), lerp(BOTY + 20, TOPY - 20, cut)); op(s, cut * (1 - gone)); });
        op(oneTop, C.a <= C.b ? done : 0); op(oneBot, C.a >= C.b ? done : 0);
        op(res, done);
        setText(note, t > 1.4 && t < 4.2 ? 'a two on top and a two below make 2 ÷ 2 = 1' : '');
      }
    };
  });

  /* fig-A2-s5: n groups of m twos make m × n twos */
  addAnim('fig-A2-s5', () => {
    const g = $('A2s5-g'), sm1 = $('A2s5-m'), sn1 = $('A2s5-n'), om = $('A2s5-mo'), on = $('A2s5-no'), r1 = $('A2s5-r1'), r2 = $('A2s5-r2');
    const BW = 32, DX = 36, X0 = 74, ROWY = r => 44 + r * 40, LINEY = 110;
    const boxes = []; for (let r = 0; r < 4; r++) boxes.push(rectEl(g, 'f-panel s-line', 0, 0, 0, 0, { rx: 8, 'stroke-width': 1 }));
    const rowLab = []; for (let r = 0; r < 4; r++) rowLab.push(txt(g, 0, ROWY(r), '', 'lb-s tc-ice', 'start'));
    const blocks = []; for (let i = 0; i < 16; i++) blocks.push(A2tile(g, 'f-ice-soft s-ice', BW, 30, '2', 'lb-s'));
    const counts = []; for (let i = 0; i < 16; i++) counts.push(txt(g, 0, LINEY + 30, String(i + 1), 'lb-m'));
    const res = txt(g, 340, 206, '', 'lb-s'), chk = txt(g, 340, 230, '', 'lb-xs');
    const pairs = [[3, 2], [2, 3], [4, 2], [1, 4], [4, 4], [3, 3]];
    let t = 0, demo = !reduceMotion, pi = 0, last = '';
    const touch = () => { demo = false; };
    sm1.addEventListener('input', touch); sn1.addEventListener('input', touch);
    const CYC = 7.2;
    return {
      step(dt) { t += dt; if (t > CYC) { t = 0; if (demo) { pi = (pi + 1) % pairs.length; sm1.value = String(pairs[pi][0]); sn1.value = String(pairs[pi][1]); } } },
      draw() {
        const m = Number(sm1.value), n = Number(sn1.value), T = m * n;
        const f = sm((t - 1.6) / 1.2);
        const key = m + ',' + n;
        if (key !== last) {
          last = key;
          setText(om, 'm = ' + m); setText(on, 'n = ' + n);
          for (let r = 0; r < 4; r++) { A2spans(rowLab[r], [['2^{' + m + '}', null]], 14); setAttr(rowLab[r], 'x', X0 + m * DX); }
          A2spans(res, [['(2^{' + m + '})^{' + n + '} = 2^{' + T + '} = ' + fmt(p2(T)), null]], 14);
          const longWay = Array(n).fill(fmt(p2(m))).join(' × ') + ' = ' + fmt(p2(T));
          setText(chk, 'check, ' + longWay + ' ✔');
          setText(r1, '(2' + supS(m) + ')' + supS(n) + ' = 2' + supS(T) + ' = ' + fmt(p2(T)) + '.');
          setText(r2, n + (n === 1 ? ' group' : ' groups') + ' of ' + m + (m === 1 ? ' two' : ' twos') + ' make ' + m + ' × ' + n + ' = ' + T + (T === 1 ? ' two' : ' twos') + '. Check, ' + longWay + ' ✔');
        }
        boxes.forEach((b, r) => {
          if (r >= n) { op(b, 0); op(rowLab[r], 0); return; }
          setAttr(b, 'x', X0 - BW / 2 - 8); setAttr(b, 'y', ROWY(r) - 21); setAttr(b, 'width', m * DX + 10); setAttr(b, 'height', 42 - 4);
          op(b, 1 - f); op(rowLab[r], 1 - sm((t - 1.1) / 0.4));
        });
        blocks.forEach((b, i) => {
          if (i >= T) { show(b.g, false); op(counts[i], 0); return; }
          show(b.g, true);
          const r = Math.floor(i / m), j = i % m;
          const xa = X0 + j * DX, ya = ROWY(r), xb = 340 + (i - (T - 1) / 2) * DX;
          b.at(lerp(xa, xb, f), lerp(ya, LINEY, f));
          setAttr(counts[i], 'x', xb.toFixed(1)); op(counts[i], sm((t - 3.0) * 2.4 - i * 0.32));
        });
        const rr = sm((t - 5.4) / 0.6); op(res, rr); op(chk, rr);
      }
    };
  });

  /* fig-A2-s7: powers of r shrink toward 0 */
  addAnim('fig-A2-s7', () => {
    const g = $('A2s7-g'), sl = $('A2s7-r'), out = $('A2s7-ro'), r1 = $('A2s7-r1'), r2 = $('A2s7-r2');
    const BASE = 196, HMAX = 150, BX = n => 80 + n * 44;
    lineEl(g, 's-ink3', 1, { x1: 52, y1: BASE, x2: 636, y2: BASE });
    const bars = [], vlab = [];
    for (let n = 0; n <= 12; n++) {
      bars.push(rectEl(g, 'f-ice', BX(n) - 15, BASE, 30, 0, { rx: 2 }));
      txt(g, BX(n), BASE + 14, String(n), 'lb-m');
      vlab.push(n % 2 === 0 ? txt(g, BX(n), BASE - 10, '', 'lb-xs') : null);
    }
    txt(g, 340, BASE + 34, 'bars show rⁿ for n = 0 to 12, each one r times the bar before', 'lb-xs');
    const hs = new Array(13).fill(0).map((_, n) => HMAX * Math.pow(0.5, n));
    const seq = [0.5, 0.3, 0.8, 0.9, 0.6];
    let t = 0, demo = !reduceMotion, si = 0, dd = 0, last = null;
    sl.addEventListener('input', () => { demo = false; });
    const fmtV = v => v >= 0.01 ? String(Number(v.toPrecision(2))) : v >= 0.001 ? v.toFixed(4) : sciN(v, 1);
    return {
      step(dt) { t += dt; if (demo) { dd += dt; if (dd > 3.6) { dd = 0; si = (si + 1) % seq.length; sl.value = String(seq[si]); } } },
      draw() {
        const r = Number(sl.value), hl = Math.floor((t % 7.8) / 0.6);
        for (let n = 0; n <= 12; n++) {
          const target = HMAX * Math.pow(r, n);
          hs[n] += (target - hs[n]) * 0.2;
          const h = Math.max(0.6, hs[n]);
          setAttr(bars[n], 'y', (BASE - h).toFixed(1)); setAttr(bars[n], 'height', h.toFixed(1));
          setAttr(bars[n], 'class', n === hl ? 'f-gold' : 'f-ice');
          if (vlab[n]) { setAttr(vlab[n], 'y', (BASE - h - 10).toFixed(1)); setText(vlab[n], fmtV(Math.pow(r, n))); }
        }
        if (r !== last) {
          last = r;
          setText(out, 'r = ' + r.toFixed(2));
          let nb = 0; while (Math.pow(r, nb) >= 0.01) nb++;
          setText(r1, 'With r = ' + String(Number(r.toFixed(2))) + ', each bar is ' + String(Number(r.toFixed(2))) + ' times the one before.');
          setText(r2, 'rⁿ first drops below 0.01 at n = ' + nb + ', where it is ' + fmtV(Math.pow(r, nb)) + '. It never reaches exactly 0.');
        }
      }
    };
  });

  /* fig-A2-e1: 2³ × 2⁴ by counting */
  addAnim('fig-A2-e1', () => {
    const g = $('A2e1-g'), r1 = $('A2e1-r1'), r2 = $('A2e1-r2');
    const S = stager('A2e1', 5, [3.4, 4, 4.6, 3.8, 6], 'A2-ex1-w');
    const TY = 108, BW = 46, DX = 54;
    const head = A2math(g, 340, 34, '2^{3} × 2^{4} = ?', 'lb-xl', 20);
    const blocks = [];
    for (let i = 0; i < 7; i++) blocks.push(A2tile(g, i < 3 ? 'f-ice-soft s-ice' : 'f-gold-soft s-gold', BW, 36, '2', 'lb-s'));
    const xa = i => i < 3 ? 93 + i * DX : 383 + (i - 3) * DX, xb = i => 340 + (i - 3) * DX;
    const labA = A2math(g, xa(1), 70, '2^{3}', 'lb-s tc-ice', 14), labB = A2math(g, (xa(4) + xa(5)) / 2, 70, '2^{4}', 'lb-s tc-gold', 14);
    const subA = txt(g, xa(1), 146, 'three twos', 'lb-xs'), subB = txt(g, (xa(4) + xa(5)) / 2, 146, 'four twos', 'lb-xs');
    const times = txt(g, 292, TY, '×', 'lb-xl');
    const labAll = A2math(g, 340, 70, '2^{7}', 'lb-s', 14);
    const under = []; for (let i = 0; i < 7; i++) under.push(txt(g, xb(i), 150, '', 'lb-m'));
    const foot = txt(g, 340, 198, '', 'lb-s');
    const FOOT = ['', '2 × 2 × 2   and   2 × 2 × 2 × 2', 'seven twos in one row', '', '2⁷ = 128, and 8 × 16 = 128 ✔'];
    const R1 = ['What is 2³ × 2⁴?', '2³ is three twos, and 2⁴ is four twos.', 'Side by side there are 7 twos.', 'So 2³ × 2⁴ = 2⁷.', 'Doubling seven times gives 128.'];
    const R2 = ['Follow the working below, one line at a time.', 'Write each power as twos multiplied.', 'Multiplying just lines them up, so count them.', 'Rule (2) says the same, 3 + 4 = 7.', '2, 4, 8, 16, 32, 64, 128. The long way, 8 × 16 = 128 ✔'];
    let lastK = -1;
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k < 2 ? 0 : k === 2 ? S.e(1.2) : 1;
        blocks.forEach((b, i) => { b.at(lerp(xa(i), xb(i), f), TY); op(b.g, k === 0 ? 0.25 : 1); });
        op(labA, k === 1 ? 1 : k === 2 ? 1 - f : 0); op(labB, k === 1 ? 1 : k === 2 ? 1 - f : 0);
        op(subA, k === 1 ? 1 : 0); op(subB, k === 1 ? 1 : 0); op(times, k === 0 ? 0.25 : k === 1 ? 1 : k === 2 ? 1 - sm(S.t / 0.3) : 0);
        op(labAll, k >= 3 ? 1 : 0);
        under.forEach((u, i) => {
          if (k === 2) { setText(u, String(i + 1)); op(u, sm((S.t - 1.3) * 2.4 - i * 0.4)); }
          else if (k === 3) { setText(u, String(i + 1)); op(u, 1); }
          else if (k === 4) { setText(u, fmt(p2(i + 1))); op(u, sm(S.t * 2 - i * 0.5)); }
          else op(u, 0);
        });
        if (k !== lastK) { lastK = k; if (k === 3) A2spans(foot, [['2^{3} × 2^{4} = 2^{7}   because   3 + 4 = 7', null]], 14); else if (k === 4) A2spans(foot, [['2^{7} = 128, and 8 × 16 = 128 ✔', null]], 14); else setText(foot, FOOT[k]); }
        op(foot, k === 4 ? sm((S.t - 3.6) / 0.6) : 1);
        op(head, 1);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A2-e2: (2³)² by groups of groups */
  addAnim('fig-A2-e2', () => {
    const g = $('A2e2-g'), r1 = $('A2e2-r1'), r2 = $('A2e2-r2');
    const S = stager('A2e2', 5, [3.4, 3.8, 4.4, 4.6, 5.8], 'A2-ex2-w');
    const BW = 44, DX = 54;
    A2math(g, 340, 32, '(2^{3})^{2}', 'lb-xl', 20);
    const grp = [250, 430].map(x => { const gr = mk('g', {}, g); rectEl(gr, 'f-gold-soft s-gold', x - 62, 88, 124, 48, { rx: 8, 'stroke-width': 1.4 }); A2math(gr, x, 112, '2^{3}', 'lb-xl', 20); return gr; });
    const times = txt(g, 340, 112, '×', 'lb-xl');
    const rowBox = [0, 1].map(r => rectEl(g, 'f-panel s-line', 340 - DX - 30, (r ? 142 : 82) - 22, 2 * DX + 60, 44, { rx: 8, 'stroke-width': 1 }));
    const rowLab = [0, 1].map(r => txt(g, 340 + DX + 44, r ? 142 : 82, '2 × 2 × 2', 'lb-xs', 'start'));
    const blocks = []; for (let i = 0; i < 6; i++) blocks.push(A2tile(g, 'f-ice-soft s-ice', BW, 34, '2', 'lb-s'));
    const under = []; for (let i = 0; i < 6; i++) under.push(txt(g, 340 + (i - 2.5) * DX, 150, '', 'lb-m'));
    const labAll = A2math(g, 340, 74, '2^{6}', 'lb-s', 14);
    const foot = txt(g, 340, 204, '', 'lb-s');
    const R1 = ['What is (2³)²?', '(2³)² means 2³ × 2³.', 'Each copy of 2³ is three twos.', 'Two groups of three twos make 6 twos.', '2⁶ = 64.'];
    const R2 = ['The small 2 outside the bracket counts copies of 2³.', 'Two copies of 2³, multiplied.', 'So we have two rows of 2 × 2 × 2.', 'So (2³)² = 2⁶. The powers multiply, 3 × 2 = 6.', 'Doubling six times gives 2, 4, 8, 16, 32, 64. The long way, 8 × 8 = 64 ✔'];
    let lastK = -1;
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k < 3 ? 0 : k === 3 ? S.e(1.2) : 1;
        grp.forEach(gr => op(gr, k === 1 ? S.e(0.6) : 0)); op(times, k === 1 ? S.e(0.6) : 0);
        rowBox.forEach(b => op(b, k === 2 ? S.e(0.6) : k === 3 ? 1 - f : 0)); rowLab.forEach(l => op(l, k === 2 ? S.e(0.6) : k === 3 ? 1 - f : 0));
        blocks.forEach((b, i) => {
          const r = Math.floor(i / 3), j = i % 3, xa = 340 + (j - 1) * DX, ya = r ? 142 : 82, xb = 340 + (i - 2.5) * DX;
          const fx = sm(f * 2), fy = sm(f * 2 - 1);
          b.at(lerp(xa, xb, fx), lerp(ya, 112, fy));
          op(b.g, k >= 2 ? (k === 2 ? S.e(0.6) : 1) : 0);
        });
        op(labAll, k >= 3 ? f : 0);
        under.forEach((u, i) => {
          if (k === 3) { setText(u, String(i + 1)); op(u, sm((S.t - 1.4) * 2.4 - i * 0.4)); }
          else if (k === 4) { setText(u, fmt(p2(i + 1))); op(u, sm(S.t * 2 - i * 0.5)); }
          else op(u, 0);
        });
        if (k !== lastK) { lastK = k; if (k === 3) A2spans(foot, [['(2^{3})^{2} = 2^{3 × 2} = 2^{6}', null]], 14); else if (k === 4) A2spans(foot, [['2^{6} = 64, and 8 × 8 = 64 ✔', null]], 14); else setText(foot, ''); }
        op(foot, k === 3 ? sm((S.t - 2.6) / 0.6) : k === 4 ? sm((S.t - 3.2) / 0.6) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A2-e3: light left after bounces, and halving ten times */
  addAnim('fig-A2-e3', () => {
    const g = $('A2e3-g'), r1 = $('A2e3-r1'), r2 = $('A2e3-r2');
    const S = stager('A2e3', 5, [3.4, 3.8, 6.2, 4.4, 6.6], 'A2-ex3-w');
    const BASE = 210, HM = 150;
    lineEl(g, 's-ink3', 1, { x1: 40, y1: BASE, x2: 640, y2: BASE });
    const head = txt(g, 340, 30, '', 'lb-s');
    // chart A: 0.3 to the n, n = 0..5
    const A = mk('g', {}, g), aBars = [], aLab = [], aX = n => 90 + n * 92;
    const VA = ['1', '0.3', '0.09', '0.027', '0.0081', '0.00243'];
    for (let n = 0; n <= 5; n++) { aBars.push(rectEl(A, 'f-ice', aX(n) - 20, BASE, 40, 0, { rx: 2 })); aLab.push(txt(A, aX(n), BASE - 10, VA[n], 'lb-m')); txt(A, aX(n), BASE + 14, n === 0 ? 'start' : n + (n === 1 ? ' bounce' : ' bounces'), 'lb-xs'); }
    const pct = txt(A, aX(5), BASE - 32, '0.243%', 'lb-s tc-heat');
    // chart B: one half to the n, n = 0..10
    const B = mk('g', {}, g), bBars = [], bX = n => 70 + n * 54;
    for (let n = 0; n <= 10; n++) { bBars.push(rectEl(B, 'f-gold', bX(n) - 15, BASE, 30, 0, { rx: 2 })); txt(B, bX(n), BASE + 14, String(n), 'lb-m'); }
    const bLabs = [[0, '1'], [1, '0.5'], [2, '0.25'], [3, '0.125']].map(([n, s]) => txt(B, bX(n), BASE - HM * Math.pow(0.5, n) - 10, s, 'lb-m'));
    const bEnd = txt(B, bX(10), BASE - 22, '1/1,024', 'lb-s tc-gold');
    txt(B, bX(5), BASE + 32, 'number of halvings', 'lb-xs');
    const HEAD = ['start with all the light', '0.3 × 0.3 × 0.3 × 0.3 × 0.3', 'each bar is 0.3 times the one before', '(0.3)^{5} = 0.00243', '(½)^{10} = 1 ÷ 1,024 = 0.000 977'];
    let lastK = -1;
    const R1 = ['Start with all the light, 1.', 'Five bounces means five factors of 0.3.', 'Multiply one step at a time.', '(0.3)⁵ = 0.00243.', '(½)¹⁰ = 1 ÷ 1,024 = 0.000 977.'];
    const R2 = ['Each bounce keeps 0.3 of what arrives.', '(0.3)⁵ = 0.3 × 0.3 × 0.3 × 0.3 × 0.3', '0.3, then 0.09, then 0.027, then 0.0081, then 0.00243.', 'About a quarter of one percent of the light is left.', 'Ten halvings leave just under one thousandth.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        show(A, k <= 3); show(B, k === 4);
        if (k !== lastK) { lastK = k; A2spans(head, [[HEAD[k], null]], 14); }
        if (k <= 3) {
          aBars.forEach((b, n) => {
            let vis = n === 0 ? 1 : k < 2 ? 0 : k === 2 ? sm(S.t * 1.5 - n * 1.0) : 1;
            const h = Math.max(0.6, HM * Math.pow(0.3, n) * (n === 0 ? 1 : vis));
            setAttr(b, 'y', (BASE - h).toFixed(1)); setAttr(b, 'height', h.toFixed(1)); op(b, n === 0 ? 1 : vis);
            setAttr(b, 'class', k === 3 && n === 5 ? 'f-heat' : 'f-ice');
            setAttr(aLab[n], 'y', (BASE - HM * Math.pow(0.3, n) - 10).toFixed(1)); op(aLab[n], n === 0 ? 1 : vis);
          });
          op(pct, k === 3 ? S.e(0.6) : 0);
        } else {
          bBars.forEach((b, n) => { const vis = sm(S.t * 3 - n * 0.5); const h = Math.max(0.6, HM * Math.pow(0.5, n)); setAttr(b, 'y', (BASE - h).toFixed(1)); setAttr(b, 'height', h.toFixed(1)); op(b, vis); });
          bLabs.forEach((l, i) => op(l, sm(S.t * 3 - i * 0.5)));
          op(bEnd, sm(S.t * 3 - 5.5));
        }
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A2-m": {"steps": [[0, 0], [24, 41], [49, 66], [74, 91], [99, 116]], "careful": 1},
    "fig-A2-s2": {"steps": [[0, 0], [20, 104], [132, 237], [264, 369], [396, 501], [529, 634]]},
    "fig-A2-s3": {"steps": [[0, 0], [28, 112], [169, 282], [339, 452]]},
    "fig-A2-s5": {"steps": [[0, 0], [22, 120], [144, 265], [288, 409], [432, 553], [577, 698], [721, 842]]},
    "fig-A2-s7": {"steps": [[0, 0], [11, 133], [144, 216], [216, 288], [289, 360]], "careful": 1},
    "fig-A2-e1": {"steps": [[67, 67], [68, 69], [148, 203], [240, 241], [317, 402]]},
    "fig-A2-e2": {"steps": [[67, 67], [68, 81], [144, 157], [232, 297], [325, 402]]},
    "fig-A2-e3": {"steps": [[67, 67], [68, 69], [144, 225], [268, 281], [357, 401]]}
  });
})();
