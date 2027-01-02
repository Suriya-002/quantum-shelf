// The drawings of lesson 3, "How fast does a wave move?". Each one says how it moves on by a little time and how it is drawn.
// The list at the end says where the steps of each drawing begin and end, counted in pictures.

(() => {
  'use strict';
  const { $, TAU, bracket, circ, clear, line, lineEl, mk, op, pathEl, pathOf, pressed, rainbowGrad, rectEl, sciN, setText, show, supS, txt } = Kit;
  const addAnim = Drawings.add, stager = Drawings.stager, reduceMotion = false;

  // a wave train whose front is at x = front, drawn back to x = left, one color per full wave (two path strings)
  const L3train = (left, front, lam, yc, A) => {
    let d0 = '', d1 = '';
    for (let j = 0; j < 60; j++) {
      const b = front - j * lam; if (b <= left) break;
      const a = Math.max(left, b - lam);
      const N = Math.max(2, Math.ceil((b - a) / 3));
      let d = '';
      for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N, y = yc - A * Math.sin(TAU * (front - x) / lam); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
      if (j % 2 === 0) d0 += d; else d1 += d;
    }
    return [d0, d1];
  };
  const L3m1 = v => String(Math.round(v * 10) / 10);           // 2.4, 6, 7.5
  const L3s3 = v => v >= 1000 ? Math.round(v).toLocaleString('en-US') : v.toPrecision(3);
  const L3len = m => m >= 1 ? L3s3(m) + ' m' : m >= 0.01 ? L3s3(m * 100) + ' cm' : m >= 1e-3 ? L3s3(m * 1e3) + ' mm' : m >= 1e-6 ? L3s3(m * 1e6) + ' µm' : m >= 1e-9 ? L3s3(m * 1e9) + ' nm' : sciN(m, 2) + ' m';
  const L3flag = (g, x, y0, y1) => { lineEl(g, 's-ink2', 2, { x1: x, y1: y0, x2: x, y2: y1 }); mk('path', { class: 'f-heat', d: `M${x} ${y0} L${x + 22} ${y0 + 6} L${x} ${y0 + 12} Z` }, g); };

  /* fig-L3-m: a wave passing a flag, set its length and how many pass each second */
  addAnim('fig-L3-m', () => {
    const g = $('L3m-g'), sl = $('L3m-l'), sf = $('L3m-f'), ol = $('L3m-lo'), of = $('L3m-fo'), r1 = $('L3m-r1'), r2 = $('L3m-r2');
    const FLAG = 120, PXM = 40, LEFT = 30, RIGHT = 650, YC = 98, A = 28, SLOW = 3, HOLD = 2.8, RY = 196;
    lineEl(g, 's-line', 1, { x1: LEFT, y1: YC, x2: RIGHT, y2: YC, 'stroke-dasharray': '3 4' });
    const p0 = pathEl(g, 's-ice', 3), p1 = pathEl(g, 's-violet', 3);
    L3flag(g, FLAG, 46, 184);
    txt(g, FLAG, 32, 'you stand here', 'lb-xs');
    txt(g, 640, 32, 'each colored piece = one full wave', 'lb-xs', 'end');
    lineEl(g, 's-ink3', 1, { x1: FLAG, y1: RY, x2: FLAG + 12 * PXM, y2: RY });
    for (let m = 0; m <= 12; m++) { const x = FLAG + m * PXM; lineEl(g, 's-ink3', 1, { x1: x, y1: RY, x2: x, y2: RY + (m % 2 ? 4 : 8) }); if (m % 2 === 0) txt(g, x, RY + 19, m + ' m', 'lb-m'); }
    txt(g, FLAG + 6 * PXM, RY + 40, 'ruler from the flag', 'lb-xs');
    const reach = bracket(g, 's-heat', 'lb-xs tc-heat');
    let t = reduceMotion ? 1 : 0, hold = 0;
    const reset = () => { t = reduceMotion ? 1 : 0; hold = 0; };
    sl.addEventListener('input', reset); sf.addEventListener('input', reset);
    return {
      step(dt) { if (t < 1) t = Math.min(1, t + dt / SLOW); else { hold += dt; if (hold > HOLD) reset(); } },
      draw() {
        const lam = Number(sl.value), f = Number(sf.value), dist = f * lam * t;
        setText(ol, L3m1(lam) + ' m'); setText(of, f + ' per second');
        const front = FLAG + dist * PXM;
        const [d0, d1] = L3train(LEFT, front, lam * PXM, YC, A);
        p0.setAttribute('d', d0); p1.setAttribute('d', d1);
        show(reach.g, dist > 0.2);
        reach.set(FLAG, front, 150, 'moved ' + L3m1(dist) + ' m', true);
        const n = Math.floor(f * t + 1e-9), ls = L3m1(lam), tot = L3m1(f * lam);
        if (t < 1) {
          setText(r1, 'Clock ' + t.toFixed(1) + ' s · ' + n + (n === 1 ? ' wave has' : ' waves have') + ' passed you');
          setText(r2, 'Each wave is ' + ls + ' m long, and ' + f + (f === 1 ? ' passes' : ' pass') + ' each second. Watch the ruler.');
        } else {
          setText(r1, 'In 1 second, ' + f + (f === 1 ? ' wave passed you. It is ' : ' waves passed you. Each is ') + ls + ' m long.');
          setText(r2, 'So the wave moved ' + f + ' × ' + ls + ' = ' + tot + ' m in 1 second. Its speed is f × λ = ' + tot + ' m/s.');
        }
      }
    };
  });

  /* fig-L3-s2: the length of one wave, measured from any point to the next matching point */
  addAnim('fig-L3-s2', () => {
    const g = $('L3s2-g'), r1 = $('L3s2-r1'), r2 = $('L3s2-r2');
    const S = stager('L3s2', 4, [3.6, 4.2, 4.2, 5.2]);
    const X0 = 60, X1 = 620, LAM = 200, YC = 100, A = 44;
    lineEl(g, 's-line', 1, { x1: X0, y1: YC, x2: X1, y2: YC, 'stroke-dasharray': '3 4' });
    const yAt = x => YC - A * Math.sin(TAU * (x - X0) / LAM);
    const pts = []; for (let x = X0; x <= X1 + 0.01; x += 2) pts.push([x, yAt(x)]);
    pathEl(g, 's-ice', 3).setAttribute('d', pathOf(pts));
    const bC = bracket(g, 's-gold', 'lb-xs tc-gold'); bC.set(X0 + LAM / 4, X0 + 5 * LAM / 4, 40, 'crest to crest = λ');
    const bT = bracket(g, 's-gold', 'lb-xs tc-gold'); bT.set(X0 + 3 * LAM / 4, X0 + 7 * LAM / 4, 160, 'trough to trough = λ', true);
    const cr = mk('g', {}, g);
    lineEl(cr, 's-green', 1.2, { x1: X0 + LAM, y1: YC + 8, x2: X0 + LAM, y2: 194, 'stroke-dasharray': '3 3' });
    lineEl(cr, 's-green', 1.2, { x1: X0 + 2 * LAM, y1: YC + 8, x2: X0 + 2 * LAM, y2: 194, 'stroke-dasharray': '3 3' });
    bracket(cr, 's-green', 'lb-xs tc-green').set(X0 + LAM, X0 + 2 * LAM, 196, 'middle going up, to the next one = λ', true);
    const dC = [X0 + LAM / 4, X0 + 5 * LAM / 4].map(x => circ(g, 'f-gold', x, YC - A, 5.5));
    const dT = [X0 + 3 * LAM / 4, X0 + 7 * LAM / 4].map(x => circ(g, 'f-gold', x, YC + A, 5.5));
    const dU = [X0 + LAM, X0 + 2 * LAM].map(x => circ(g, 'f-green', x, YC, 5.5));
    const R1 = ['A wave is a shape that repeats.', 'From one crest to the next is one full wave, λ.', 'From one trough to the next is the same length, λ.', 'From any point to the next matching point is λ.'];
    const R2 = ['Pick any point on it and walk along until the shape starts over.', 'A crest is the top of a hump up.', 'A trough is the bottom of a hump down.', 'Here it is measured from one upward crossing of the middle line to the next. One hump up plus one hump down makes λ.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, e = S.e(0.8);
        show(bC.g, k >= 1); op(bC.g, k === 1 ? e : 1); dC.forEach(d => op(d, k >= 1 ? (k === 1 ? e : 0.9) : 0));
        show(bT.g, k === 2); op(bT.g, k === 2 ? e : 0); dT.forEach(d => op(d, k >= 2 ? (k === 2 ? e : 0.9) : 0));
        show(cr, k === 3); op(cr, k === 3 ? e : 0); dU.forEach(d => op(d, k === 3 ? e : 0));
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-s4: a train of coaches, one full wave per coach */
  addAnim('fig-L3-s4', () => {
    const g = $('L3s4-g'), r1 = $('L3s4-r1'), r2 = $('L3s4-r2'), svg = g.ownerSVGElement;
    const S = stager('L3s4', 4, [4, 4.8, 4.8, 4.4]);
    const POST = 160, LAM = 100, LEFT = 24, RIGHT = 656, YC = 82, A = 28, TY = 146, TH = 34;
    const defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const cp = mk('clipPath', { id: 'L3s4-clip' }, defs); mk('rect', { x: LEFT, y: 0, width: RIGHT - LEFT, height: 256 }, cp);
    const scene = mk('g', { 'clip-path': 'url(#L3s4-clip)' }, g);
    lineEl(scene, 's-ink3', 2, { x1: LEFT, y1: TY + TH + 10, x2: RIGHT, y2: TY + TH + 10 });
    lineEl(scene, 's-line', 1, { x1: LEFT, y1: YC, x2: RIGHT, y2: YC, 'stroke-dasharray': '3 4' });
    const coaches = [];
    for (let j = 0; j < 8; j++) {
      const cg = mk('g', {}, scene), even = j % 2 === 0;
      rectEl(cg, even ? 'f-ice-soft s-ice' : 'f-violet-soft s-violet', -LAM + 3, TY, LAM - 6, TH, { rx: 5, 'stroke-width': 1.5 });
      for (let w = 0; w < 3; w++) rectEl(cg, 'f-surface', -LAM + 14 + w * 26, TY + 8, 16, 11, { rx: 2 });
      circ(cg, 'f-ink2', -LAM + 22, TY + TH + 4, 5); circ(cg, 'f-ink2', -22, TY + TH + 4, 5);
      coaches.push(cg);
    }
    const p0 = pathEl(scene, 's-ice', 3), p1 = pathEl(scene, 's-violet', 3);
    lineEl(g, 's-ink2', 2, { x1: POST, y1: 42, x2: POST, y2: TY + TH + 10 });
    txt(g, POST, 30, 'post', 'lb-xs');
    const clock = txt(g, 40, 30, '', 'lb-m', 'start'), cnt = txt(g, 640, 30, '', 'lb-m', 'end');
    const bl = bracket(g, 's-ink2', 'lb');
    const rul = mk('g', {}, g), RY = 212;
    lineEl(rul, 's-ink3', 1.2, { x1: POST, y1: RY, x2: POST + 3 * LAM, y2: RY });
    ['0', 'λ', '2λ', '3λ'].forEach((s, i) => { const x = POST + i * LAM; lineEl(rul, 's-ink3', 1.2, { x1: x, y1: RY - 5, x2: x, y2: RY + 5 }); txt(rul, x, RY + 16, s, 'lb'); });
    txt(rul, POST + 1.5 * LAM, RY + 34, 'moved 3 coach lengths = 3λ = f × λ', 'lb-xs tc-heat');
    const R1 = ['Picture a train. Each coach is one full wave long, λ.', '', 'So in 1 second the train moved 3 coach lengths, 3 × λ.', 'Distance in 1 second is the speed, so speed = f × λ.'];
    const R2 = ['The wave above the train is drawn coach for coach.', 'Here f = 3, so 3 coaches go by each second.', 'In general it moves f × λ in 1 second. That is equation (2).', 'That is equation (3). Time is slowed down 3 times here.'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, p = k === 1 ? Math.min(1, S.t / 3) : k >= 2 ? 1 : 0, front = POST + 3 * LAM * p;
        coaches.forEach((c, j) => c.setAttribute('transform', `translate(${(front - j * LAM).toFixed(1)} 0)`));
        const [d0, d1] = L3train(LEFT, front, LAM, YC, A);
        p0.setAttribute('d', d0); p1.setAttribute('d', d1);
        show(bl.g, k === 0); if (k === 0) bl.set(front - LAM + 3, front - 3, 132, 'λ');
        show(rul, k >= 2); op(rul, k === 2 ? S.e(0.8) : 1);
        const n = Math.floor(3 * p + 1e-9);
        setText(clock, 'clock ' + p.toFixed(1) + ' s'); setText(cnt, 'coaches passed ' + n);
        setText(r1, k === 1 ? (p < 1 ? 'Clock ' + p.toFixed(1) + ' s · ' + n + (n === 1 ? ' coach has' : ' coaches have') + ' passed the post' : 'In 1 second, 3 coaches passed the post.') : R1[k]);
        setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-s9: a cork bobs once for every wave, so one bob takes 1 ÷ f */
  addAnim('fig-L3-s9', () => {
    const g = $('L3s9-g'), r1 = $('L3s9-r1'), r2 = $('L3s9-r2'), btns = [0, 1, 2].map(i => $('L3s9-b' + i));
    const FS = [1, 2, 4], V = 240, X0 = 40, X1 = 640, CX = 340, YC = 88, A = 28;
    const TL0 = 60, TL1 = 620, TY = 178, WIN = 4;
    lineEl(g, 's-line', 1, { x1: X0, y1: YC, x2: X1, y2: YC, 'stroke-dasharray': '3 4' });
    const wave = pathEl(g, 's-ice', 3);
    const cork = circ(g, 'f-gold s-ink2', CX, YC, 9, { 'stroke-width': 1.5 });
    txt(g, CX, YC - A - 24, 'cork', 'lb-xs');
    lineEl(g, 's-ink3', 1, { x1: TL0, y1: TY, x2: TL1, y2: TY });
    const TX = s => TL0 + (TL1 - TL0) * s / WIN;
    for (let s = 0; s <= WIN; s++) { lineEl(g, 's-ink3', 1, { x1: TX(s), y1: TY, x2: TX(s), y2: TY + 5 }); txt(g, TX(s), TY + 17, s + ' s', 'lb-m'); }
    txt(g, (TL0 + TL1) / 2, TY + 40, 'a green tick each time the cork reaches the top', 'lb-xs');
    const ticks = mk('g', {}, g);
    const now = lineEl(g, 's-heat', 2);
    const per = bracket(g, 's-green', 'lb-xs tc-green');
    let k = 1, t = 0, demo = !reduceMotion;
    btns.forEach((b, i) => b.addEventListener('click', () => { demo = false; k = i; pressed(btns, i); t = 0; }));
    return {
      step(dt) { t += dt; if (t >= WIN) { t -= WIN; if (demo) { k = (k + 1) % 3; pressed(btns, k); } } },
      draw() {
        const f = FS[k], lam = V / f, tt = reduceMotion && t === 0 ? WIN - 0.001 : t;
        const pts = []; for (let x = X0; x <= X1 + 0.01; x += 3) pts.push([x, YC - A * Math.cos(TAU * (f * tt - (x - CX) / lam))]);
        wave.setAttribute('d', pathOf(pts));
        cork.setAttribute('cy', (YC - A * Math.cos(TAU * f * tt)).toFixed(1));
        clear(ticks);
        for (let j = 0; j / f <= tt + 1e-9; j++) lineEl(ticks, 's-green', 3, { x1: TX(j / f), y1: TY - 10, x2: TX(j / f), y2: TY + 2, 'stroke-linecap': 'round' });
        line(now, TX(tt), TY - 14, TX(tt), TY + 4);
        const T1 = 1 / f;
        show(per.g, tt >= T1); per.set(TX(0), TX(T1), TY - 26, T1 + ' s');
        setText(r1, f + (f === 1 ? ' wave passes' : ' waves pass') + ' each second, so each bob takes 1 ÷ ' + f + ' = ' + T1 + ' s.');
        setText(r2, 'The green ticks mark each time the cork is at the top. They are ' + T1 + ' s apart.');
      }
    };
  });

  /* fig-L3-s10: the whole family of light on one strip */
  addAnim('fig-L3-s10', () => {
    const g = $('L3s10-g'), svg = g.ownerSVGElement, sl = $('L3s10-e'), out = $('L3s10-eo'), r1 = $('L3s10-r1'), r2 = $('L3s10-r2');
    const SX0 = 40, SX1 = 640, E0 = 5, E1 = 19, SY = 58, SH = 20, C = 3.00e8;
    const SX = e => SX0 + (e - E0) / (E1 - E0) * (SX1 - SX0);
    const lg = Math.log10;
    const bands = [[5, 9, 'radio'], [9, lg(3e11), 'microwave'], [lg(3e11), lg(4.3e14), 'infrared'], [lg(4.3e14), lg(7.5e14), ''], [lg(7.5e14), lg(3e16), 'UV'], [lg(3e16), 19, 'X-ray']];
    bands.forEach(([a, b, nm], i) => {
      if (nm) { rectEl(g, i % 2 ? 'f-ice-soft' : 'f-panel', SX(a), SY, SX(b) - SX(a), SH); txt(g, (SX(a) + SX(b)) / 2, SY - 12, nm, 'lb-xs'); }
      else rectEl(g, '', SX(a), SY - 3, SX(b) - SX(a), SH + 6, { fill: rainbowGrad(svg, SX(a), SX(b), 700, 400) });
    });
    rectEl(g, 's-line', SX0, SY, SX1 - SX0, SH, { fill: 'none', 'stroke-width': 1 });
    for (let e = 5; e <= 19; e++) lineEl(g, 's-ink3', 1, { x1: SX(e), y1: SY + SH, x2: SX(e), y2: SY + SH + 4 });
    [5, 9, 13, 17].forEach(e => txt(g, SX(e), SY + SH + 16, '10' + supS(e) + ' Hz', 'lb-m'));
    const vx0 = SX(lg(4.3e14)), vx1 = SX(lg(7.5e14)), IX0 = 400, IX1 = 640, IY = 132;
    lineEl(g, 's-ink3', 1, { x1: vx0, y1: SY + SH, x2: IX0, y2: IY, 'stroke-dasharray': '3 3' });
    lineEl(g, 's-ink3', 1, { x1: vx1, y1: SY + SH, x2: IX1, y2: IY, 'stroke-dasharray': '3 3' });
    rectEl(g, '', IX0, IY, IX1 - IX0, 18, { fill: rainbowGrad(svg, IX0, IX1, 700, 400) });
    txt(g, (IX0 + IX1) / 2, IY - 13, 'visible light, enlarged', 'lb-xs');
    txt(g, IX0, IY + 32, 'red, 700 nm', 'lb-xs', 'start'); txt(g, IX0, IY + 48, '430 THz', 'lb-m', 'start');
    txt(g, IX1, IY + 32, 'violet, 400 nm', 'lb-xs', 'end'); txt(g, IX1, IY + 48, '750 THz', 'lb-m', 'end');
    const nameT = txt(g, 200, 118, '', 'lb-s'), fT = txt(g, 200, 146, '', 'lb-mth'), lT = txt(g, 200, 172, '', 'lb-mth');
    const ptr = lineEl(g, 's-heat', 3, { 'stroke-linecap': 'round' }), ptrDot = circ(g, 'f-heat s-surface', 0, SY + SH / 2, 5.5, { 'stroke-width': 1.5 });
    const STOPS = [8, lg(2.45e9), lg(3e13), lg(6e14), lg(3e18)], NAMES = ['FM radio', 'microwave oven', 'infrared', 'green light', 'X-ray'];
    const bandName = e => e < 9 ? 'radio' : e < lg(3e11) ? 'microwave' : e < lg(4.3e14) ? 'infrared' : e < lg(7.5e14) ? 'visible light' : e < lg(3e16) ? 'ultraviolet' : 'X-ray';
    let demo = !reduceMotion, di = 0, dd = 0, eShow = 8;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) {
        if (!demo) return;
        dd += dt; if (dd > 3.6) { dd = 0; di = (di + 1) % STOPS.length; }
        const target = STOPS[di]; eShow += (target - eShow) * Math.min(1, dt * 4); if (Math.abs(target - eShow) < 0.002) eShow = target;
        sl.value = String(eShow);
      },
      draw() {
        const e = demo ? eShow : Number(sl.value), f = Math.pow(10, e), lam = C / f;
        let nm = bandName(e);
        STOPS.forEach((s, i) => { if (Math.abs(e - s) < 0.004) nm = NAMES[i]; });
        const x = SX(e);
        line(ptr, x, SY - 6, x, SY + SH + 6); ptrDot.setAttribute('cx', x.toFixed(1));
        const fs = sciN(f, 2) + ' Hz', ls = L3len(lam);
        setText(out, fs);
        setText(nameT, nm.charAt(0).toUpperCase() + nm.slice(1)); setText(fT, 'f = ' + fs); setText(lT, 'λ = c ÷ f = ' + ls);
        setText(r1, nm.charAt(0).toUpperCase() + nm.slice(1) + ', f = ' + fs + ', so λ = c ÷ f = ' + ls + '.');
        setText(r2, 'Every kind of light moves at c in empty space, so f × λ = 3.00 × 10⁸ m/s for each one.');
      }
    };
  });

  /* fig-L3-e1: waves 2 m long, 3 each second */
  addAnim('fig-L3-e1', () => {
    const g = $('L3e1-g'), r1 = $('L3e1-r1'), r2 = $('L3e1-r2');
    const S = stager('L3e1', 4, [3.6, 5.4, 4.8, 4.8], 'L3-ex1-w');
    const FLAG = 150, LAM = 120, LEFT = 40, RIGHT = 650, YC = 104, A = 40, RY = 204;
    lineEl(g, 's-line', 1, { x1: LEFT, y1: YC, x2: RIGHT, y2: YC, 'stroke-dasharray': '3 4' });
    const p0 = pathEl(g, 's-ice', 3), p1 = pathEl(g, 's-violet', 3);
    L3flag(g, FLAG, 50, 192);
    txt(g, FLAG, 36, 'you stand here', 'lb-xs');
    txt(g, 640, 36, 'each colored piece = one full wave, 2 m', 'lb-xs', 'end');
    lineEl(g, 's-ink3', 1, { x1: FLAG, y1: RY, x2: FLAG + 6 * 60, y2: RY });
    for (let m = 0; m <= 6; m++) { const x = FLAG + m * 60; lineEl(g, 's-ink3', 1, { x1: x, y1: RY, x2: x, y2: RY + (m % 2 ? 4 : 8) }); if (m % 2 === 0) txt(g, x, RY + 19, m + ' m', 'lb-m'); }
    const reach = bracket(g, 's-heat', 'lb-xs tc-heat');
    const R1 = ['Waves 2 m long, and 3 pass you each second.', '', 'Each wave is 2 m, so the front moved 3 × 2 = 6 m.', 'Speed = 6 m ÷ 1 s = 6 m/s.'];
    const R2 = ['Find their speed. Follow the working below, one line at a time.', 'So f = 3 per second. Time is slowed down 4 times here.', 'Read it on the ruler, from 0 m to 6 m.', 'That is speed = f × λ = 3 × 2, equation (3).'];
    return {
      step(dt) { S.step(dt); },
      draw() {
        const k = S.k, p = k === 1 ? Math.min(1, S.t / 4) : k >= 2 ? 1 : 0, front = FLAG + 360 * p;
        const [d0, d1] = L3train(LEFT, front, LAM, YC, A);
        p0.setAttribute('d', d0); p1.setAttribute('d', d1);
        show(reach.g, k >= 2); reach.set(FLAG, FLAG + 360, 168, 'moved 6 m in 1 second');
        const n = Math.floor(3 * p + 1e-9);
        setText(r1, k === 1 ? (p < 1 ? 'Clock ' + p.toFixed(1) + ' s · ' + n + (n === 1 ? ' wave has' : ' waves have') + ' passed the flag' : 'In 1 second, 3 waves passed the flag.') : R1[k]);
        setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-e2: an FM station at 100 MHz */
  addAnim('fig-L3-e2', () => {
    const g = $('L3e2-g'), r1 = $('L3e2-r1'), r2 = $('L3e2-r2');
    const S = stager('L3e2', 5, [3.8, 4.6, 4.6, 5, 4.6], 'L3-ex2-w');
    const GY = 214, TX0 = 80, X0 = 124, X1 = 640, YC = 80, A = 24, LAM = 180;
    lineEl(g, 's-ink3', 1.5, { x1: 40, y1: GY, x2: 640, y2: GY });
    // the tower
    lineEl(g, 's-ink2', 2.5, { x1: TX0 - 22, y1: GY, x2: TX0, y2: 74 }); lineEl(g, 's-ink2', 2.5, { x1: TX0 + 22, y1: GY, x2: TX0, y2: 74 });
    [180, 146, 112].forEach(y => { const w = 22 * (y - 74) / (GY - 74); lineEl(g, 's-ink2', 1.5, { x1: TX0 - w, y1: y, x2: TX0 + w, y2: y }); });
    lineEl(g, 's-ink2', 2, { x1: TX0, y1: 74, x2: TX0, y2: 58 }); circ(g, 'f-heat', TX0, 55, 4);
    [10, 18].forEach(r => mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 1.6, d: `M${TX0 + r * 0.7} ${55 - r * 0.7} A${r} ${r} 0 0 1 ${TX0 + r * 0.7} ${55 + r * 0.7}` }, g));
    txt(g, TX0, GY + 13, 'radio station', 'lb-xs');
    lineEl(g, 's-line', 1, { x1: X0, y1: YC, x2: X1, y2: YC, 'stroke-dasharray': '3 4' });
    const wave = pathEl(g, 's-ice', 3);
    const br = bracket(g, 's-ink', 'lb-s');
    // a person for scale, 1.7 m at 60 px per meter
    const pp = mk('g', {}, g), PX = 604;
    circ(pp, 's-ink2', PX, 121, 9, { fill: 'none', 'stroke-width': 2.5 });
    [[PX, 130, PX, 172], [PX, 142, PX - 14, 160], [PX, 142, PX + 14, 160], [PX, 172, PX - 12, GY], [PX, 172, PX + 12, GY]].forEach(([a, b, c, d]) => lineEl(pp, 's-ink2', 2.5, { x1: a, y1: b, x2: c, y2: d, 'stroke-linecap': 'round' }));
    mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.2, d: `M${PX - 22} 112 H${PX - 28} V${GY} H${PX - 22}` }, pp);
    txt(pp, PX - 34, 163, 'person, 1.7 m', 'lb-xs', 'end');
    const eqT = txt(g, 340, 176, '', 'lb-mth');
    const EQ = ['f = 100 MHz', '100 MHz = 1.00 × 10⁸ Hz', 'λ = c ÷ f = 3.00 × 10⁸ ÷ (1.00 × 10⁸)', 'λ = 3.00 m', 'f × λ = 3.00 × 10⁸ m/s ✔'];
    const R1 = ['An FM radio station sends out waves at 100 MHz.', '100 MHz = 100 × 10⁶ Hz = 1.00 × 10⁸ Hz.', 'λ = c ÷ f = 3.00 × 10⁸ ÷ (1.00 × 10⁸).', 'λ = 3.00 m.', 'Check f × λ = 1.00 × 10⁸ × 3.00 = 3.00 × 10⁸ m/s ✔'];
    const R2 = ['Find the length of one wave.', 'That is 100 million wiggles every second.', 'Equation (6) from the board.', '10⁸ ÷ 10⁸ = 1. One wave is a bit less than twice as long as a person is tall.', 'The same speed as every other kind of light.'];
    let t = 0;
    return {
      step(dt) { S.step(dt); if (S.k < 2) t += dt; },
      draw() {
        const k = S.k, ph = k < 2 ? 40 * t : 0;
        const pts = []; for (let x = X0; x <= X1 + 0.01; x += 3) pts.push([x, YC - A * Math.cos(TAU * (x - 210 - ph) / LAM)]);
        wave.setAttribute('d', pathOf(pts));
        show(br.g, k >= 2); br.set(210, 210 + LAM, 46, k === 2 ? 'λ = ?' : 'λ = 3.00 m');
        show(pp, k >= 3); op(pp, k === 3 ? S.e(0.8) : 1);
        setText(eqT, EQ[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  /* fig-L3-e3: green light, 500 nm */
  addAnim('fig-L3-e3', () => {
    const g = $('L3e3-g'), r1 = $('L3e3-r1'), r2 = $('L3e3-r2');
    const S = stager('L3e3', 5, [4, 4.6, 4.6, 5, 5.2], 'L3-ex3-w');
    const RX0 = 60, RX1 = 620, RY = 56, BX0 = 60, BX1 = 620, BY0 = 96, BY1 = 200, YC = 160, A = 24, LAM = 140;
    lineEl(g, 's-ink3', 1.4, { x1: RX0, y1: RY, x2: RX1, y2: RY });
    for (let i = 0; i <= 10; i++) { const x = RX0 + (RX1 - RX0) * i / 10; lineEl(g, 's-ink3', 1, { x1: x, y1: RY - (i % 5 ? 4 : 8), x2: x, y2: RY }); }
    txt(g, RX0 - 8, RY, '0', 'lb-m', 'end'); txt(g, RX1 + 8, RY, '1 mm', 'lb-m', 'start');
    rectEl(g, 'f-green', RX0, RY - 8, 5, 12);
    lineEl(g, 's-green', 1, { x1: RX0, y1: RY + 4, x2: BX0, y2: BY0, 'stroke-dasharray': '3 3' });
    lineEl(g, 's-green', 1, { x1: RX0 + 5, y1: RY + 4, x2: BX1, y2: BY0, 'stroke-dasharray': '3 3' });
    rectEl(g, 'f-panel s-line', BX0, BY0, BX1 - BX0, BY1 - BY0, { 'stroke-width': 1, rx: 6 });
    const wave = pathEl(g, 's-green', 3);
    const br = bracket(g, 's-ink2', 'lb-xs');
    txt(g, 340, 214, 'zoomed in 500 times · this strip is 2 µm long', 'lb-xs');
    const eqT = txt(g, 340, 24, '', 'lb-mth');
    const EQ = ['λ = 500 nm', '500 nm = 5.00 × 10⁻⁷ m', 'f = c ÷ λ = 3.00 × 10⁸ ÷ (5.00 × 10⁻⁷)', 'f = 0.600 × 10¹⁵ Hz', 'f = 6.00 × 10¹⁴ Hz = 600 THz'];
    const R1 = ['Green light has waves 500 nm long.', '500 nm = 500 × 10⁻⁹ m = 5.00 × 10⁻⁷ m.', 'f = c ÷ λ = 3.00 × 10⁸ ÷ (5.00 × 10⁻⁷)', '(3.00 ÷ 5.00) × 10¹⁵ = 0.600 × 10¹⁵', 'f = 6.00 × 10¹⁴ Hz = 600 THz.'];
    const R2 = ['Two thousand of them fit in 1 mm. Find the frequency.', 'A nanometer is a billionth of a meter (Toolkit A1).', 'Equation (5) from the board.', 'Dividing by 10⁻⁷ adds 7 to the power, since 8 − (−7) = 15.', '600 trillion wiggles every second. The animation shows them slowed down enormously.'];
    let ph = 0;
    return {
      step(dt) { S.step(dt); if (S.k >= 2) ph += dt * 70; },
      draw() {
        const k = S.k, sh = k >= 2 ? ph : 0;
        const pts = []; for (let x = BX0; x <= BX1 + 0.01; x += 2) pts.push([x, YC - A * Math.sin(TAU * (x - BX0 - sh) / LAM)]);
        wave.setAttribute('d', pathOf(pts));
        show(br.g, k < 2); br.set(BX0 + LAM / 4, BX0 + 5 * LAM / 4, 122, 'λ = 500 nm');
        setText(eqT, EQ[k]);
        setText(r1, R1[k]); setText(r2, R2[k]); S.label();
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-L3-m": {"steps": [[0, 0], [0, 30], [30, 60], [63, 132]], "acts": [{"turn": "L3m-f", "at": 64, "to": 73, "goal": 2.0}]},
    "fig-L3-s2": {"steps": [[71, 71], [72, 89], [156, 173], [240, 257]]},
    "fig-L3-s4": {"steps": [[79, 79], [80, 141], [176, 193]]},
    "fig-L3-s9": {"steps": [[0, 0], [0, 80], [80, 160], [160, 240]]},
    "fig-L3-s10": {"steps": [[0, 0], [72, 104], [144, 182], [216, 248], [289, 326]]},
    "fig-L3-e1": {"steps": [[71, 71], [72, 153], [180, 181]]},
    "fig-L3-e2": {"steps": [[75, 75], [76, 167], [168, 169], [260, 277], [360, 362]]},
    "fig-L3-e3": {"steps": [[79, 79], [80, 81], [172, 263], [264, 363], [364, 467]]}
  });
})();
