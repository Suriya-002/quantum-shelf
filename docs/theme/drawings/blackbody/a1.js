// The drawings of toolkit lesson A1, "How do we write huge and tiny numbers?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, arrowEl, bracket, circ, clear, fmt, lerp, line, lineEl, minus, mk, op, pressed, rectEl, setAttr, setText, show, sm, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a labelled tile that can be moved as one piece
  const A1tile = (g, cls, w, h, label, tcls) => {
    const gr = mk('g', {}, g);
    const r = rectEl(gr, cls, -w / 2, -h / 2, w, h, { rx: 6, 'stroke-width': 1.4 });
    const t = txt(gr, 0, 0, label, tcls || 'lb-s');
    return { g: gr, r, t, x: 0, y: 0, at(x, y) { this.x = x; this.y = y; gr.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); return this; } };
  };
  // ten to the power n, written out in full
  const A1dec = n => {
    if (n >= 0) return fmt(Math.pow(10, n));
    const digits = '0'.repeat(-n - 1) + '1';
    return '0.' + digits.replace(/(\d{3})(?=\d)/g, '$1 ');
  };
  // replace the text of an SVG text element with coloured pieces: parts = [[string, class or null], ...]
  // write a maths line into an SVG text element: parts = [[string, colour class or null], ...];
  // inside a string, ^{...} is set as a real superscript (smaller and raised), so it never depends on font glyphs
  const A1spans = (el, parts, base) => {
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

  /* fig-A1-m: the decimal point hops as the power changes */
  addAnim('fig-A1-m', () => {
    const g = $('A1m-g'), sl = $('A1m-n'), out = $('A1m-no'), r1 = $('A1m-r1'), r2 = $('A1m-r2');
    const big = txt(g, 340, 34, '', 'lb-xl');
    const CX0 = 40, CW = 25, CY = 96, CH = 32, ONE = 10;
    const cells = [], digs = [];
    for (let i = 0; i < 24; i++) {
      cells.push(rectEl(g, 'f-panel s-line', CX0 + i * CW + 1, CY, CW - 2, CH, { rx: 3, 'stroke-width': 1 }));
      digs.push(txt(g, CX0 + i * CW + CW / 2, CY + CH / 2, '', 'lb-xl'));
    }
    const pt = circ(g, 'f-heat', CX0 + (ONE + 4) * CW, CY + CH - 5, 4.5);
    const hop = bracket(g, 's-ink2', 'lb-xs');
    const NL0 = 60, NL1 = 620, NY = 192, X = n => NL0 + (n + 9) * (NL1 - NL0) / 21;
    lineEl(g, 's-ink3', 1.2, { x1: NL0, y1: NY, x2: NL1, y2: NY });
    const names = { '-9': 'nano', '-6': 'micro', '-3': 'milli', '3': 'kilo', '6': 'mega', '9': 'giga', '12': 'tera' };
    for (let n = -9; n <= 12; n++) {
      const b3 = n % 3 === 0;
      lineEl(g, 's-ink3', 1, { x1: X(n), y1: NY - (b3 ? 6 : 3), x2: X(n), y2: NY + (b3 ? 6 : 3) });
      if (b3) { txt(g, X(n), NY + 17, minus(String(n)), 'lb-m'); if (names[String(n)]) txt(g, X(n), NY - 17, names[String(n)], 'lb-xs'); }
    }
    txt(g, 340, NY + 40, 'the power n, with the names of every third power', 'lb-xs');
    const mark = circ(g, 'f-gold', X(3), NY, 6.5);
    const THINGS = {
      '-9': '10⁻⁹ is nano (n). 1 nm is about the width of a few atoms, and green light’s wave is about 500 nm long.',
      '-8': 'As a length, 10⁻⁸ m is 10 nm, a few dozen atoms side by side.',
      '-7': 'As a length, 10⁻⁷ m is 100 nm, about the size of a flu virus.',
      '-6': '10⁻⁶ is micro (µ). 1 µm is about the size of a small bacterium.',
      '-5': 'As a length, 10⁻⁵ m is 10 µm, a little more than a red blood cell, which is about 8 µm across.',
      '-4': 'As a length, 10⁻⁴ m is 0.1 mm, about the thickness of a sheet of paper.',
      '-3': '10⁻³ is milli (m). 1 mm is about the size of a grain of sand.',
      '-2': 'As a length, 10⁻² m is 1 cm, about the width of a fingernail.',
      '-1': 'As a length, 10⁻¹ m is 10 cm, about the width of a hand.',
      '0': 'As a length, 10⁰ m is 1 m, about one long step.',
      '1': 'As a length, 10¹ m is 10 m, about the length of a bus.',
      '2': 'As a length, 10² m is 100 m, about the length of a football field.',
      '3': '10³ is kilo (k). 1 km is about a 12-minute walk.',
      '4': 'As a length, 10⁴ m is 10 km, about the width of a big city.',
      '5': 'As a length, 10⁵ m is 100 km, the height where space is usually said to begin.',
      '6': '10⁶ is mega (M). FM radio is broadcast at about 100 MHz, which is 10⁸ Hz.',
      '7': 'As a length, 10⁷ m is close to Earth’s width, which is 1.28 × 10⁷ m.',
      '8': 'As a length, 10⁸ m is about a quarter of the way to the Moon, which is 3.84 × 10⁸ m away.',
      '9': '10⁹ is giga (G). A microwave oven’s waves wiggle 2.45 × 10⁹ times a second, which is 2.45 GHz.',
      '10': 'As a length, 10¹⁰ m is how far light travels in about 33 seconds.',
      '11': 'As a length, 10¹¹ m is two thirds of the way to the Sun, which is 1.50 × 10¹¹ m away.',
      '12': '10¹² is tera (T). Light you can see wiggles at about 430 to 750 THz, which is 4.3 × 10¹⁴ to 7.5 × 10¹⁴ times a second.'
    };
    const seq = [];
    for (let n = 3; n <= 12; n++) seq.push(n);
    for (let n = 11; n >= -9; n--) seq.push(n);
    for (let n = -8; n <= 2; n++) seq.push(n);
    let demo = !reduceMotion, di = 0, dd = 0, ptx = CX0 + (ONE + 4) * CW, mx = X(3), last = null;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { if (demo) { dd += dt; if (dd > 0.95) { dd = 0; di = (di + 1) % seq.length; sl.value = String(seq[di]); } } },
      draw() {
        const n = Number(sl.value);
        const tx = CX0 + (ONE + 1 + n) * CW;
        ptx += (tx - ptx) * 0.25; if (Math.abs(tx - ptx) < 0.3) ptx = tx;
        mx += (X(n) - mx) * 0.25; if (Math.abs(X(n) - mx) < 0.3) mx = X(n);
        pt.setAttribute('cx', ptx.toFixed(1)); mark.setAttribute('cx', mx.toFixed(1));
        if (n !== last) {
          last = n;
          setText(out, 'n = ' + minus(String(n)));
          for (let i = 0; i < 24; i++) {
            let s = '';
            if (i === ONE) s = '1';
            else if (n > 0 && i > ONE && i <= ONE + n) s = '0';
            else if (n < 0 && i >= ONE + n && i < ONE) s = '0';
            setText(digs[i], s);
            setAttr(digs[i], 'class', i === ONE ? 'lb-xl tc-ice' : 'lb-xl');
            setAttr(cells[i], 'class', s ? 'f-surface s-ink3' : 'f-panel s-line');
          }
          A1spans(big, [['10^{' + minus(String(n)) + '} = ' + A1dec(n), null]]);
          if (n > 0) setText(r1, '10' + supS(n) + ' = ' + A1dec(n) + ', a 1 followed by ' + n + (n === 1 ? ' zero.' : ' zeros.'));
          else if (n === 0) setText(r1, '10⁰ = 1, with no tens multiplied in at all.');
          else setText(r1, '10' + supS(n) + ' = ' + A1dec(n) + ', which is 1 ÷ ' + fmt(Math.pow(10, -n)) + '.');
          setText(r2, THINGS[String(n)]);
        }
        const xOne = CX0 + (ONE + 1) * CW;
        if (n === 0 && Math.abs(ptx - xOne) < 1) show(hop.g, false);
        else { show(hop.g, true); const a = Math.min(xOne, ptx), b = Math.max(xOne, ptx); hop.set(a, Math.max(b, a + 1), 84, Math.abs(n) + (Math.abs(n) === 1 ? ' place ' : ' places ') + (n >= 0 ? 'right' : 'left')); }
      }
    };
  });

  /* fig-A1-s1: each × 10 adds one zero */
  addAnim('fig-A1-s1', () => {
    const g = $('A1s1-g'), r1 = $('A1s1-r1'), r2 = $('A1s1-r2');
    const S = stager('A1s1', 5, [3, 3.2, 3.2, 3.2, 5]);
    const XD = j => 200 + 64 * j, YD = 140, YT = 64;
    txt(g, XD(0), YD, '1', 'lb-xl tc-ice');
    txt(g, XD(0), YT, 'start', 'lb-xs');
    const tiles = [], zeros = [], arrows = [];
    for (let k = 1; k <= 4; k++) {
      tiles.push(A1tile(g, 'f-gold-soft s-gold', 56, 30, '× 10', 'lb').at(XD(k), YT));
      arrows.push(arrowEl(g, 'gold', 1.6, 8));
      zeros.push(txt(g, XD(k), YD, '0', 'lb-xl'));
    }
    const eq = txt(g, 340, 184, '', 'lb-s');
    const EQ = ['start with 1', '1 × 10 = 10 = 10¹', '1 × 10 × 10 = 100 = 10²', '1 × 10 × 10 × 10 = 1,000 = 10³', '1 × 10 × 10 × 10 × 10 = 10,000 = 10⁴'];
    const R1 = ['Start with 1.', '1 × 10 = 10.', '× 10 again gives 100.', '× 10 again gives 1,000.', '× 10 again gives 10,000.'];
    const R2 = ['Now multiply by 10, again and again.', 'One ten multiplied in, one zero after the 1. That is 10¹.', 'Two tens, two zeros. That is 10².', 'Three tens, three zeros. That is 10³.', 'Four tens, four zeros. The power counts the tens, and it also counts the zeros.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        tiles.forEach((t, i) => op(t.g, i < k ? (i === k - 1 ? S.e(0.6) : 1) : 0));
        arrows.forEach((a, i) => { const on = i < k; show(a.g, on); if (on) { const f = i === k - 1 ? sm((S.t - 0.3) / 0.7) : 1; a.set(XD(i + 1), YT + 19, XD(i + 1), YT + 19 + Math.max(2, 38 * f)); } });
        zeros.forEach((z, i) => op(z, i < k ? (i === k - 1 ? sm((S.t - 0.8) / 0.5) : 1) : 0));
        setText(eq, EQ[k]); setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A1-s2: two tens and three tens make five tens */
  addAnim('fig-A1-s2', () => {
    const g = $('A1s2-g'), r1 = $('A1s2-r1'), r2 = $('A1s2-r2');
    const S = stager('A1s2', 4, [3.6, 3.6, 3.8, 5]);
    const startX = [110, 184, 410, 484, 558], endX = [192, 266, 340, 414, 488], TY = 100;
    const tiles = startX.map((x, i) => A1tile(g, i < 2 ? 'f-ice-soft s-ice' : 'f-gold-soft s-gold', 64, 38, '10', 'lb-s').at(x, TY));
    const labA = txt(g, 147, 58, '10²', 'lb-s tc-ice'), labB = txt(g, 484, 58, '10³', 'lb-s tc-gold'), times = txt(g, 297, TY, '×', 'lb-xl');
    const labAll = txt(g, 340, 40, '10 × 10 × 10 × 10 × 10', 'lb-s');
    const counts = endX.map((x, i) => txt(g, x, 144, String(i + 1), 'lb-m'));
    const res = txt(g, 340, 184, '10² × 10³ = 10⁵ = 100,000', 'lb-s');
    const R1 = ['10² is two tens multiplied, and 10³ is three tens multiplied.', 'Multiplying puts all the tens in one row.', 'Count them. 2 + 3 = 5 tens.', '10² × 10³ = 10⁵ = 100,000.'];
    const R2 = ['What is 10² × 10³?', 'Nothing is lost and nothing is added, they just line up.', 'So the powers add.', 'Check, 100 × 1,000 = 100,000 ✔'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, f = k === 0 ? 0 : k === 1 ? S.e(1.2) : 1;
        tiles.forEach((t, i) => t.at(lerp(startX[i], endX[i], f), TY));
        op(labA, 1 - f); op(labB, 1 - f); op(times, 1 - f); op(labAll, f);
        counts.forEach((c, i) => op(c, k >= 2 ? (k === 2 ? sm(S.t * 2 - i * 0.5) : 1) : 0));
        op(res, k === 3 ? S.e(0.6) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A1-s3: tens cancel in a fraction */
  addAnim('fig-A1-s3', () => {
    const g = $('A1s3-g'), r1 = $('A1s3-r1'), r2 = $('A1s3-r2');
    const btns = [$('A1s3-b0'), $('A1s3-b1')];
    const TOPY = 74, BOTY = 150, BARY = 112, X0 = 180, DX = 66;
    lineEl(g, 's-ink', 2, { x1: 150, y1: BARY, x2: 500, y2: BARY });
    const top = [], bot = [], slashes = [];
    for (let i = 0; i < 5; i++) {
      top.push(A1tile(g, 'f-ice-soft s-ice', 56, 34, '10', 'lb-s'));
      bot.push(A1tile(g, 'f-ice-soft s-ice', 56, 34, '10', 'lb-s'));
    }
    for (let i = 0; i < 2; i++) slashes.push(lineEl(g, 's-heat', 3, { 'stroke-linecap': 'round' }));
    const oneTop = txt(g, 340, TOPY, '1', 'lb-xl'), oneBot = txt(g, 340, BOTY, '1', 'lb-xl');
    const res = txt(g, 520, BARY, '', 'lb-s', 'start');
    const note = txt(g, 340, 202, '', 'lb-xs tc-heat');
    const CASES = [{ a: 5, b: 2, res: '= 10³ = 1,000' }, { a: 2, b: 5, res: '= 10⁻³ = 0.001' }];
    const R1 = ['In 10⁵ ÷ 10², two pairs of tens cancel and three tens are left on top.', 'In 10² ÷ 10⁵, two pairs of tens cancel and three tens are left on the bottom.'];
    const R2 = ['Each 10 ÷ 10 is 1. So 10⁵ ÷ 10² = 10³ = 1,000, and the powers give 5 − 2 = 3.', 'So 10² ÷ 10⁵ = 1 ÷ 10³ = 0.001. The powers give 2 − 5 = −3, so 10⁻³ = 1 ÷ 10³.'];
    let mode = 0, t = 0, demo = !reduceMotion;
    const setMode = k => { mode = k; t = 0; pressed(btns, k); };
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; setMode(i); }));
    const CYC = 8.5;
    return {
      step(dt) { t += dt; if (t > CYC) { t = 0; if (demo) setMode(1 - mode); } },
      draw() {
        const C = CASES[mode], m = Math.min(C.a, C.b);
        const cut = sm((t - 1.4) / 0.8), gone = sm((t - 2.8) / 0.8), slide = sm((t - 4.0) / 1.0), done = sm((t - 5.0) / 0.6);
        const place = (arr, n, y) => {
          const left = n - m, cx0 = 340 - (left - 1) * DX / 2;
          arr.forEach((tl, i) => {
            if (i >= n) { show(tl.g, false); return; }
            show(tl.g, true);
            const x0 = X0 + i * DX;
            if (i < m) { tl.at(x0, y); op(tl.g, 1 - gone); }
            else { tl.at(lerp(x0, cx0 + (i - m) * DX, slide), y); op(tl.g, 1); }
          });
        };
        place(top, C.a, TOPY); place(bot, C.b, BOTY);
        slashes.forEach((s, i) => { const x = X0 + i * DX; line(s, x - 22, BOTY + 20, lerp(x - 22, x + 22, cut), lerp(BOTY + 20, TOPY - 20, cut)); op(s, cut * (1 - gone)); });
        op(oneTop, C.a < C.b ? done : 0); op(oneBot, C.a > C.b ? done : 0);
        setText(res, C.res); op(res, done);
        setText(note, t > 1.4 && t < 4.2 ? 'a ten on top and a ten below make 10 ÷ 10 = 1' : '');
        setText(r1, R1[mode]); setText(r2, R2[mode]);
      }
    };
  });

  /* fig-A1-s5: the staircase of powers, each step down divides by 10 */
  addAnim('fig-A1-s5', () => {
    const g = $('A1s5-g'), r1 = $('A1s5-r1'), r2 = $('A1s5-r2');
    const S = stager('A1s5', 7, [2.8, 2.8, 2.8, 3.6, 3.2, 2.8, 4.6]);
    const VAL = ['1,000', '100', '10', '1', '0.1', '0.01', '0.001'], BOT = 214;
    lineEl(g, 's-ink3', 1, { x1: 40, y1: BOT, x2: 640, y2: BOT });
    const blocks = [];
    for (let k = 0; k < 7; k++) {
      const x = 52 + 84 * k, y = 40 + 22 * k, p = 3 - k;
      const gr = mk('g', {}, g);
      const r = rectEl(gr, 'f-panel s-line', x, y, 76, BOT - y, { rx: 4, 'stroke-width': 1.2 });
      txt(gr, x + 38, y + 16, '10' + supS(p), 'lb-s');
      txt(gr, x + 38, y + 33, VAL[k], 'lb-m');
      let ar = null, at = null;
      if (k < 6) { ar = arrowEl(g, 'heat', 1.6, 7); at = txt(g, x + 96, y - 9, '÷ 10', 'lb-xs tc-heat'); }
      blocks.push({ gr, r, x, y, ar, at });
    }
    const R1 = ['10³ = 1,000.', '10² = 100.', '10¹ = 10.', '10⁰ = 1.', '10⁻¹ = 0.1.', '10⁻² = 0.01.', '10⁻³ = 0.001.'];
    const R2 = ['Each step down the stairs divides by 10.', '1,000 ÷ 10 = 100, and the power went down by 1.', '100 ÷ 10 = 10.', '10 ÷ 10 = 1. So ten to the power zero must be 1.', '1 ÷ 10 = 0.1. Past zero, each step gives a smaller fraction.', '0.1 ÷ 10 = 0.01, which is 1 ÷ 100.', '0.01 ÷ 10 = 0.001, which is 1 ÷ 1,000. So 10⁻³ = 1 ÷ 10³.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        blocks.forEach((b, i) => {
          op(b.gr, i <= k ? (i === k ? S.e(0.5) : 1) : 0.07);
          setAttr(b.r, 'class', i === k ? 'f-gold-soft s-gold' : 'f-panel s-line');
          if (b.ar) {
            const on = i < k;
            show(b.ar.g, on); op(b.at, on ? 1 : 0);
            if (on) { const f = i === k - 1 ? S.e(0.5) : 1; b.ar.set(b.x + 58, b.y - 5, lerp(b.x + 58, b.x + 102, f), lerp(b.y - 5, b.y + 16, f)); }
          }
        });
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A1-e1: hop the decimal point */
  addAnim('fig-A1-e1', () => {
    const g = $('A1e1-g'), r1 = $('A1e1-r1'), r2 = $('A1e1-r2');
    const S = stager('A1e1', 5, [3.6, 5.6, 4, 5.2, 4.4], 'A1-ex1-w');
    const CW = 30, X0 = 160;
    const row = (digits, y) => {
      const cells = digits.map((d, i) => { rectEl(g, 'f-surface s-ink3', X0 + i * CW + 1, y, CW - 2, 36, { rx: 3, 'stroke-width': 1 }); return txt(g, X0 + i * CW + CW / 2, y + 18, d, 'lb-xl'); });
      const pt = circ(g, 'f-heat', 0, y + 31, 4.5);
      return { cells, pt, y };
    };
    txt(g, 295, 34, '300,000,000 m/s', 'lb-s');
    const top = row(['3', '0', '0', '0', '0', '0', '0', '0', '0'], 50);
    const topHop = txt(g, 295, 102, '', 'lb-xs tc-heat'), topRes = txt(g, 450, 68, '= 3 × 10⁸ m/s', 'lb-s tc-ice', 'start');
    txt(g, 280, 132, '0.000 000 5 m', 'lb-s');
    const bot = row(['0', '0', '0', '0', '0', '0', '0', '5'], 148);
    const botHop = txt(g, 280, 200, '', 'lb-xs tc-heat'), botRes = txt(g, 450, 166, '= 5 × 10⁻⁷ m', 'lb-s tc-ice', 'start');
    txt(g, 340, 232, 'each hop left divides by 10 · each hop right multiplies by 10', 'lb-xs');
    const hops = (t, n, per) => Math.min(n, t / per);
    const R1 = ['Two numbers with too many zeros.', 'Move the point left until only the 3 is in front.', 'So 300,000,000 = 3 × 10⁸.', 'Move the point right until the 5 is in front.', 'So 0.000 000 5 = 5 × 10⁻⁷.'];
    const R2 = ['The speed of light, 300,000,000 m/s, and green light’s wave, 0.000 000 5 m.', 'It takes 8 hops. Each hop left divides by 10.', 'We divided by 10 eight times, so we multiply by 10⁸ to get the same number back.', 'It takes 7 hops. Each hop right multiplies by 10.', 'We multiplied by 10 seven times, so we divide by 10⁷ to get it back, and that is × 10⁻⁷.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        // top: boundary 9 to boundary 1
        const ht = k === 0 ? 0 : k === 1 ? hops(S.t - 0.4, 8, 0.55) : 8;
        const hf = Math.floor(ht), fr = sm(ht - hf);
        const bt = 9 - (hf + fr);
        top.pt.setAttribute('cx', (X0 + bt * CW).toFixed(1));
        setText(topHop, k >= 1 ? (Math.floor(ht + 0.001) + (Math.floor(ht + 0.001) === 1 ? ' hop left' : ' hops left')) : '');
        top.cells.forEach((c, i) => setAttr(c, 'class', k >= 2 && i === 0 ? 'lb-xl tc-ice' : 'lb-xl'));
        op(topRes, k >= 2 ? (k === 2 ? S.e(0.6) : 1) : 0);
        // bottom: boundary 1 to boundary 8
        const hb = k < 3 ? 0 : k === 3 ? hops(S.t - 0.4, 7, 0.6) : 7;
        const gf = Math.floor(hb), gr = sm(hb - gf);
        bot.pt.setAttribute('cx', (X0 + (1 + gf + gr) * CW).toFixed(1));
        setText(botHop, k >= 3 ? (Math.floor(hb + 0.001) + (Math.floor(hb + 0.001) === 1 ? ' hop right' : ' hops right')) : '');
        bot.cells.forEach((c, i) => setAttr(c, 'class', k >= 4 && i === 7 ? 'lb-xl tc-ice' : 'lb-xl'));
        op(botRes, k >= 4 ? S.e(0.6) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A1-e2: how far light goes in 2 microseconds */
  addAnim('fig-A1-e2', () => {
    const g = $('A1e2-g'), r1 = $('A1e2-r1'), r2 = $('A1e2-r2');
    const S = stager('A1e2', 6, [3.6, 3.8, 4, 3.6, 5.4, 5], 'A1-ex2-w');
    const expr = txt(g, 340, 40, '', 'lb-xl');
    const NY = 148, X = p => 60 + (p + 8) * 30;
    const nl = mk('g', {}, g);
    lineEl(nl, 's-ink3', 1.2, { x1: X(-8), y1: NY, x2: X(10), y2: NY });
    for (let p = -8; p <= 10; p++) { lineEl(nl, 's-ink3', 1, { x1: X(p), y1: NY - (p % 2 ? 3 : 5), x2: X(p), y2: NY + (p % 2 ? 3 : 5) }); if (p % 2 === 0) txt(nl, X(p), NY + 16, minus(String(p)), 'lb-m'); }
    txt(nl, X(-8), NY - 18, 'powers of ten', 'lb-xs', 'start');
    const a1 = arrowEl(g, 'ice', 2.4, 9), a2 = arrowEl(g, 'heat', 2.4, 9);
    const l1 = txt(g, X(4), 112, '+8', 'lb-s tc-ice'), l2 = txt(g, X(5), 196, '−6', 'lb-s tc-heat');
    const guide = lineEl(g, 's-ink3', 1, { x1: X(8), y1: 124, x2: X(8), y2: 182, 'stroke-dasharray': '3 3' });
    const endDot = circ(g, 'f-gold', X(2), NY, 6.5), endLab = txt(g, X(2) - 10, 196, 'ends at 2', 'lb-xs', 'end');
    const fields = [];
    for (let i = 0; i < 6; i++) { const gr = mk('g', {}, g); rectEl(gr, 'f-green-soft s-green', 70 + i * 82, 222, 78, 22, { rx: 3, 'stroke-width': 1 }); txt(gr, 70 + i * 82 + 39, 233, '100 m', 'lb-xs'); fields.push(gr); }
    const total = txt(g, 70 + 6 * 82 + 6, 233, '= 600 m', 'lb-s', 'start');
    const EX = [
      [['3 × 10^{8} m/s', 'f-ice'], ['   and   ', null], ['2 × 10^{−6} s', 'f-gold']],
      [['(3 × 10^{8}) × (2 × 10^{−6})', null]],
      [['(3 × 2)', 'f-ice'], [' × ', null], ['(10^{8} × 10^{−6})', 'f-gold']],
      [['6', 'f-ice'], [' × ', null], ['(10^{8} × 10^{−6})', 'f-gold']],
      [['6', 'f-ice'], [' × ', null], ['10^{2}', 'f-gold']],
      [['6 × 10^{2} = 600 m', null]]
    ];
    const R1 = ['Light moves 3 × 10⁸ m each second.', 'Distance = speed × time.', 'Fronts together, powers together.', 'The fronts give 3 × 2 = 6.', 'The powers add, 8 + (−6) = 2.', '6 × 10² = 600 m.'];
    const R2 = ['How far does it go in 2 microseconds, which is 2 × 10⁻⁶ s?', 'So the distance is (3 × 10⁸) × (2 × 10⁻⁶).', 'You can multiply in any order, so (3 × 2) × (10⁸ × 10⁻⁶).', 'Multiply the plain numbers as usual.', 'Walk 8 steps up, then 6 steps back down. You end at 2, so 10⁸ × 10⁻⁶ = 10².', 'In two millionths of a second, light crosses about six football fields.'];
    let lastK = -1;
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        if (k !== lastK) { lastK = k; A1spans(expr, EX[k]); }
        op(nl, k >= 4 ? 1 : 0.35);
        const f1 = k >= 4 ? (k === 4 ? sm(S.t / 1.2) : 1) : 0, f2 = k >= 4 ? (k === 4 ? sm((S.t - 1.5) / 1.2) : 1) : 0;
        show(a1.g, f1 > 0.02); if (f1 > 0.02) a1.set(X(0), 126, X(0) + (X(8) - X(0)) * f1, 126);
        show(a2.g, f2 > 0.02); if (f2 > 0.02) a2.set(X(8), 182, X(8) - (X(8) - X(2)) * f2, 182);
        op(l1, f1); op(l2, f2); op(guide, f2 > 0.02 ? 1 : 0);
        op(endDot, f2 > 0.98 ? 1 : 0); op(endLab, f2 > 0.98 ? 1 : 0);
        fields.forEach((fl, i) => op(fl, k === 5 ? sm(S.t * 2.5 - i * 0.6) : 0));
        op(total, k === 5 ? sm(S.t * 2.5 - 4) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-A1-e3: green light's frequency */
  addAnim('fig-A1-e3', () => {
    const g = $('A1e3-g'), r1 = $('A1e3-r1'), r2 = $('A1e3-r2');
    const S = stager('A1e3', 6, [3.6, 3.6, 3.8, 3.6, 5.6, 6], 'A1-ex3-w');
    const expr = txt(g, 340, 40, '', 'lb-xl');
    const NY = 148, X = p => 50 + (p + 8) * 24;
    const nl = mk('g', {}, g);
    lineEl(nl, 's-ink3', 1.2, { x1: X(-8), y1: NY, x2: X(16), y2: NY });
    for (let p = -8; p <= 16; p++) { lineEl(nl, 's-ink3', 1, { x1: X(p), y1: NY - (p % 4 ? 3 : 5), x2: X(p), y2: NY + (p % 4 ? 3 : 5) }); if (p % 4 === 0) txt(nl, X(p), NY + 16, minus(String(p)), 'lb-m'); }
    txt(nl, X(-8), NY - 18, 'powers of ten', 'lb-xs', 'start');
    const a1 = arrowEl(g, 'ice', 2.4, 9), a2 = arrowEl(g, 'heat', 2.4, 9), a3 = arrowEl(g, 'gold', 2.4, 9);
    const l1 = txt(g, X(4), 112, '+8', 'lb-s tc-ice'), l2 = txt(g, X(11.5), 196, '− (−7) = + 7', 'lb-s tc-heat'), l3 = txt(g, X(14.5), 112, '−1', 'lb-s tc-gold');
    const guide = lineEl(g, 's-ink3', 1, { x1: X(8), y1: 124, x2: X(8), y2: 182, 'stroke-dasharray': '3 3' });
    const d15 = circ(g, 'f-heat', X(15), NY, 5.5), d14 = circ(g, 'f-gold', X(14), NY, 6.5);
    const borrow = txt(g, 340, 236, '', 'lb-s'); A1spans(borrow, [['0.6 × 10^{15} = 6 × 10^{−1} × 10^{15} = 6 × 10^{14} Hz', null]], 14);
    const EX = [
      [['c = 3 × 10^{8} m/s', 'f-ice'], ['   and   ', null], ['λ = 5 × 10^{−7} m', 'f-gold']],
      [['f = (3 × 10^{8}) ÷ (5 × 10^{−7})', null]],
      [['(3 ÷ 5)', 'f-ice'], [' × ', null], ['(10^{8} ÷ 10^{−7})', 'f-gold']],
      [['0.6', 'f-ice'], [' × ', null], ['(10^{8} ÷ 10^{−7})', 'f-gold']],
      [['0.6', 'f-ice'], [' × ', null], ['10^{15}', 'f-gold']],
      [['f = 6 × 10^{14} Hz = 600 THz', null]]
    ];
    const R1 = ['Green light has λ = 5 × 10⁻⁷ m, and c = 3 × 10⁸ m/s.', 'f = (3 × 10⁸) ÷ (5 × 10⁻⁷)', 'Split it into fronts and powers.', 'The fronts give 3 ÷ 5 = 0.6.', 'The powers subtract, 8 − (−7) = 15.', '0.6 × 10¹⁵ = 6 × 10¹⁴ Hz.'];
    const R2 = ['Find its frequency, f = c ÷ λ.', 'Divide the speed by the length of one wave.', 'That gives (3 ÷ 5) × (10⁸ ÷ 10⁻⁷).', 'Divide the plain numbers as usual.', 'Taking away −7 is the same as adding 7, so start at 8 and step up 7 to reach 15.', 'The front is below 1, so make it 6 (× 10) and take one off the power (÷ 10). That is 600 THz.'];
    let lastK = -1;
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k;
        if (k !== lastK) { lastK = k; A1spans(expr, EX[k]); }
        op(nl, k >= 4 ? 1 : 0.35);
        const f1 = k >= 4 ? (k === 4 ? sm(S.t / 1.2) : 1) : 0, f2 = k >= 4 ? (k === 4 ? sm((S.t - 1.5) / 1.2) : 1) : 0, f3 = k === 5 ? sm((S.t - 0.6) / 1) : 0;
        show(a1.g, f1 > 0.02); if (f1 > 0.02) a1.set(X(0), 126, X(0) + (X(8) - X(0)) * f1, 126);
        show(a2.g, f2 > 0.02); if (f2 > 0.02) a2.set(X(8), 182, X(8) + (X(15) - X(8)) * f2, 182);
        show(a3.g, f3 > 0.02); if (f3 > 0.02) a3.set(X(15), 126, X(15) - (X(15) - X(14)) * f3, 126);
        op(l1, f1); op(l2, f2); op(l3, f3); op(guide, f2 > 0.02 ? 1 : 0);
        op(d15, f2 > 0.98 ? 1 : 0); op(d14, f3 > 0.98 ? 1 : 0);
        op(borrow, k === 5 ? sm((S.t - 1.4) / 0.8) : 0);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-A1-m": {"steps": [[2, 2], [15, 53], [93, 131], [170, 231], [253, 291], [332, 388]], "acts": [{"turn": "A1m-n", "at": 0, "to": 2, "goal": 3.0}, {"turn": "A1m-n", "at": 3, "to": 50, "goal": 6.0}, {"turn": "A1m-n", "at": 81, "to": 128, "goal": 9.0}, {"turn": "A1m-n", "at": 161, "to": 224, "goal": 0.0}, {"turn": "A1m-n", "at": 241, "to": 288, "goal": -3.0}, {"turn": "A1m-n", "at": 321, "to": 384, "goal": -9.0}], "careful": 1},
    "fig-A1-s1": {"steps": [[59, 59], [60, 87], [124, 151], [188, 215], [253, 280]]},
    "fig-A1-s2": {"steps": [[71, 71], [72, 97], [144, 175], [221, 233]]},
    "fig-A1-s3": {"steps": [[0, 0], [28, 112], [169, 282]]},
    "fig-A1-s5": {"steps": [[55, 55], [56, 67], [112, 123], [168, 179], [241, 252], [305, 316], [361, 372]]},
    "fig-A1-e1": {"steps": [[71, 71], [72, 169], [184, 197], [264, 357], [369, 382]]},
    "fig-A1-e2": {"steps": [[71, 71], [72, 73], [148, 149], [228, 229], [301, 356], [409, 450]]},
    "fig-A1-e3": {"steps": [[71, 71], [72, 73], [144, 145], [220, 221], [293, 348], [405, 450]]}
  });
})();
