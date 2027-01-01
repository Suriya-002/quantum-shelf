// The drawings of the guide "How a topological quantum computer would work". Each one says how it moves on by a little time and how it is drawn.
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
  // a Bloch sphere drawn with the equator as an ellipse; +X points down-left toward the viewer
  const blochProj = (cx, cy, R) => (x, y, z) => {
    const ce = 0.95, se = 0.31, cp = 0.866, sp = 0.5;
    const u = -x * sp + y * cp, v = z * ce - (x * cp + y * sp) * se;
    return [cx + R * u, cy - R * v, x * cp + y * sp];
  };
  // a standard model of a semiconductor wire with a superconducting coating, energies in microelectronvolts
  const H2M = 1.657e6, ALPHA = 6000, GFAC = 3.5, D0 = 200, BSC = 3.0;
  const zeeman = B => 0.5 * GFAC * 57.88 * B;
  const pairGap = B => D0 * Math.sqrt(Math.max(0, 1 - (B / BSC) * (B / BSC)));
  const wireGap = B => {
    const Vz = zeeman(B), D = pairGap(B);
    let mn = Infinity;
    for (let i = 0; i <= 600; i++) {
      const k = 0.12 * i / 600, eps = H2M * k * k, ak = ALPHA * k;
      const a = eps * eps + Vz * Vz + D * D + ak * ak, b = 2 * Math.sqrt(Vz * Vz * D * D + eps * eps * (Vz * Vz + ak * ak));
      const e = Math.sqrt(Math.max(0, a - b));
      if (e < mn) mn = e;
    }
    return mn;
  };
  const isTopo = B => zeeman(B) > pairGap(B);
  let BCRIT = 0;
  for (let B = 0; B < 3; B += 0.0005) { if (isTopo(B)) { BCRIT = B; break; } }
  /* fig-0: the whole machine */
  addAnim('fig-0', () => {
    const plates = $('t0-plates'), chip = $('t0-chip'), pd = $('t0-pd'), rd = $('t0-rd'), st = $('t0-status');
    [[94, '50 K'], [126, '4 K'], [158, '0.8 K'], [190, '0.1 K'], [218, '0.02 K']].forEach(([y, l]) => {
      mk('line', { class: 's-ice', x1: 84, y1: y, x2: 216, y2: y, 'stroke-width': 3, opacity: 0.4 }, plates);
      mk('text', { class: 'lb-xs', x: 72, y, 'text-anchor': 'end', 'dominant-baseline': 'central' }, plates).textContent = l;
    });
    const C = [[430, 112], [566, 112], [430, 226], [566, 226]], HX = 24, HY = 32;
    const tips = [], loops = {};
    const loopAt = (d, dx, dy) => ({ path: mk('path', { class: 's-ice', d, fill: 'none', 'stroke-width': 2, 'stroke-dasharray': '4 3', opacity: 0.22 }, chip), dot: mk('circle', { class: 'f-ice-soft s-ice', cx: dx, cy: dy, r: 5.5, 'stroke-width': 1.2 }, chip) });
    C.forEach(([cx, cy], q) => {
      mk('line', { class: 's-violet', x1: cx - HX, y1: cy - HY, x2: cx - HX, y2: cy + HY, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.4 }, chip);
      mk('line', { class: 's-violet', x1: cx + HX, y1: cy - HY, x2: cx + HX, y2: cy + HY, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.4 }, chip);
      mk('line', { class: 's-ink3', x1: cx - HX, y1: cy, x2: cx + HX, y2: cy, 'stroke-width': 4 }, chip);
      const zl = loopAt(`M${cx - HX} ${cy - HY} H${cx - 42} V${cy + HY} H${cx - HX}`, cx - 42, cy);
      const xl = loopAt(`M${cx - HX} ${cy - HY} V${cy - 46} H${cx + HX} V${cy - HY}`, cx, cy - 46);
      tips[q] = [[cx - HX, cy - HY], [cx - HX, cy + HY], [cx + HX, cy - HY], [cx + HX, cy + HY]].map(([x, y]) => mk('circle', { class: 'f-violet', cx: x, cy: y, r: 4 }, chip));
      mk('text', { class: 'lb-xs', x: cx + 30, y: cy - 40, 'dominant-baseline': 'central' }, chip).textContent = 'qubit ' + (q + 1);
      loops['Z' + q] = Object.assign(zl, { tips: [tips[q][0], tips[q][1]] });
      loops['X' + q] = Object.assign(xl, { tips: [tips[q][0], tips[q][2]] });
    });
    [[0, 1], [2, 3]].forEach(([a, b]) => {
      const [ax, ay] = C[a], bx = C[b][0], y = ay + 42;
      const jl = loopAt(`M${ax + HX} ${ay + HY} V${y} H${bx - HX} V${ay + HY}`, (ax + bx) / 2, y);
      loops['J' + a] = Object.assign(jl, { tips: [tips[a][3], tips[b][1]] });
    });
    // bring tips to the front so loops pass under them
    tips.flat().forEach(t => chip.appendChild(t));
    const SEQ = [
      ['Z', 0, "qubit 1's left wire, a Z measurement"],
      ['X', 1, "a pair across qubit 2's top, an X measurement"],
      ['J', 0, 'one tip each of qubits 1 and 2, a joint measurement'],
      ['Z', 3, "qubit 4's left wire, a Z measurement"],
      ['X', 2, "a pair across qubit 3's top, an X measurement"],
      ['J', 2, 'one tip each of qubits 3 and 4, a joint measurement']
    ];
    const R = mul(11), CYC = 3.2;
    let T = reduceMotion ? 1.4 : 0, k = 0, res = R() < 0.5;
    return {
      step(dt) { T += dt; if (T >= CYC) { T -= CYC; k = (k + 1) % SEQ.length; res = R() < 0.5; } },
      draw() {
        const [type, q, desc] = SEQ[k], L = loops[type + q];
        const lit = T < 0.7 ? 0 : T < 1.0 ? (T - 0.7) / 0.3 : T < 2.7 ? 1 : 1 - (T - 2.7) / 0.5;
        for (const key in loops) {
          const l = loops[key], on = l === L;
          op(l.path, on ? 0.22 + 0.78 * lit : 0.22);
          l.dot.setAttribute('class', on && lit > 0.5 ? 'f-ice s-ice' : 'f-ice-soft s-ice');
          l.tips.forEach(t => t.setAttribute('r', on && lit > 0.5 ? 5.5 : 4));
        }
        if (T < 0.7) { const f = T / 0.7; pos(pd, 132, lerp(52, 236, f)); op(pd, 1); } else op(pd, 0);
        if (T >= 1.9 && T < 2.6) { const f = (T - 1.9) / 0.7; pos(rd, 168, lerp(236, 52, f)); op(rd, 1); } else op(rd, 0);
        let s;
        if (T < 0.7) s = 'A voltage pulse connects a dot to ' + desc + '.';
        else if (T < 1.9) s = 'Measuring ' + desc + '.';
        else s = 'The answer is ' + (res ? 'odd' : 'even') + ', sent up to the classical computer.';
        setText(st, s);
      }
    };
  });

  /* fig-1: one spot versus two ends */
  addAnim('fig-1', () => {
    const arr = $('t1-arr'), tip = $('t1-tip'), kg = $('t1-k'), r1 = $('t1-r1'), r2 = $('t1-r2'), sl = $('t1-v'), out = $('t1-out'), h1 = $('t1-h1'), h2 = $('t1-h2');
    const R = mul(7);
    let th = 0.7, thT = 0.7, kicks = 0, hits = 0, w1 = 0, w2 = 0;
    const fl = [];
    const spawn = () => {
      const fx = 40 + R() * 270, fy = 74 + R() * 138;
      const a = mk('circle', { class: 'f-heat', cx: fx, cy: fy, r: 4, opacity: 0 }, kg);
      const b = mk('circle', { class: 'f-heat', cx: fx + 330, cy: fy, r: 4, opacity: 0 }, kg);
      kicks++;
      if (Math.hypot(fx - 175, fy - 146) < 66) { hits++; thT += (R() < 0.5 ? -1 : 1) * (0.6 + R() * 1.0); }
      if (Math.hypot(fx + 330 - 400, fy - 150) < 52) w1 = 0.5;
      if (Math.hypot(fx + 330 - 610, fy - 150) < 52) w2 = 0.5;
      fl.push({ a, b, t: 0 });
    };
    if (reduceMotion) { for (let i = 0; i < 9; i++) spawn(); fl.forEach(f => { f.t = 0.3; }); }
    sl.addEventListener('input', () => { kicks = 0; hits = 0; });
    return {
      step(dt) {
        if (R() < Number(sl.value) * dt) spawn();
        for (let i = fl.length - 1; i >= 0; i--) { const f = fl[i]; f.t += dt; if (f.t > 0.7) { f.a.remove(); f.b.remove(); fl.splice(i, 1); } }
        th += (thT - th) * Math.min(1, dt * 7);
        w1 = Math.max(0, w1 - dt); w2 = Math.max(0, w2 - dt);
      },
      draw() {
        fl.forEach(f => { const g = f.t / 0.7, r = (4 + 16 * g).toFixed(1); f.a.setAttribute('r', r); f.b.setAttribute('r', r); op(f.a, 0.85 * (1 - g)); op(f.b, 0.85 * (1 - g)); });
        const x = 175 + 24 * Math.sin(th), y = 146 - 24 * Math.cos(th);
        line(arr, 175, 146, x, y); pos(tip, x, y);
        h1.setAttribute('r', (9 + 6 * w1).toFixed(1)); h2.setAttribute('r', (9 + 6 * w2).toFixed(1));
        out.textContent = Number(sl.value).toFixed(1) + ' kicks/s';
        setText(r1, 'Changed by ' + hits + ' of ' + kicks + ' kicks');
        setText(r2, 'Changed by 0 of ' + kicks + ' kicks');
      }
    };
  });

  /* fig-2: a rubber band around a peg */
  addAnim('fig-2', () => {
    const b1 = $('t2-b1'), b2 = $('t2-b2'), r1 = $('t2-r1'), r2 = $('t2-r2'), sl = $('t2-v'), out = $('t2-out'), cut = $('t2-cut');
    const R = mul(3);
    const modes = [0, 1, 2, 3].map(i => ({ m: 2 + i, ph: R() * 6.283, sp: (0.5 + R() * 0.9) * (R() < 0.5 ? -1 : 1), a: 1 / (1 + 0.6 * i) }));
    const asum = modes.reduce((s, m) => s + m.a, 0);
    let T = 0, cutT = -1, cutStart = 0;
    cut.addEventListener('click', () => { if (cutT < 0) { cutT = 0; cutStart = now(); } });
    const shape = (cx, cy, R0, amp, gap, t, off) => {
      const pts = [], N = 120;
      for (let i = 0; i <= N; i++) {
        const th = gap + (2 * Math.PI - 2 * gap) * i / N;
        let n = 0; modes.forEach(m => { n += m.a * Math.sin(m.m * th + m.ph + m.sp * t + off); });
        const r = R0 * (1 + amp * n / asum);
        pts.push([cx + r * Math.cos(th), cy - r * Math.sin(th)]);
      }
      return pts;
    };
    const toPath = (pts, closed) => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + (closed ? ' Z' : '');
    const wind = (pts, px, py) => {
      let tot = 0;
      for (let i = 1; i < pts.length; i++) {
        let d = Math.atan2(pts[i][1] - py, pts[i][0] - px) - Math.atan2(pts[i - 1][1] - py, pts[i - 1][0] - px);
        while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        tot += d;
      }
      return Math.round(Math.abs(tot) / (2 * Math.PI));
    };
    const plural = n => n === 1 ? 'once' : n === 0 ? '0 times' : n + ' times';
    return {
      step(dt) { T += dt; },
      draw() {
        const amp = 0.42 * Number(sl.value);
        let cx = 175, R0 = 58, gap = 0;
        if (cutT >= 0) {
          const c = (now() - cutStart) / 1000;
          cutT = c;
          if (c < 0.8) gap = 0.35 * sm(c / 0.8);
          else if (c < 2.3) { gap = 0.35; const f = sm((c - 0.8) / 1.5); cx = lerp(175, 92, f); R0 = lerp(58, 36, f); }
          else if (c < 2.9) { gap = 0.35 * (1 - sm((c - 2.3) / 0.6)); cx = 92; R0 = 36; }
          else if (c < 3.6) { cx = 92; R0 = 36; }
          else if (c < 4.2) { gap = 0.35 * sm((c - 3.6) / 0.6); cx = 92; R0 = 36; }
          else if (c < 5.6) { gap = 0.35; const f = sm((c - 4.2) / 1.4); cx = lerp(92, 175, f); R0 = lerp(36, 58, f); }
          else if (c < 6.2) gap = 0.35 * (1 - sm((c - 5.6) / 0.6));
          else { cutT = -1; }
        }
        const p1 = shape(cx, 140, R0, amp, gap, T, 0);
        b1.setAttribute('d', toPath(p1, gap === 0));
        const p2 = shape(470, 140, 58, amp, 0, T, 1.7);
        b2.setAttribute('d', toPath(p2, true));
        setText(r1, gap > 0.04 ? 'Cut open, so there is no count' : 'Wraps around the peg ' + plural(wind(p1, 175, 140)));
        setText(r2, 'Wraps around the peg ' + plural(wind(p2, 628, 140)));
        const v = Number(sl.value);
        out.textContent = v === 0 ? 'none' : v < 0.34 ? 'gentle' : v < 0.67 ? 'medium' : 'strong';
      }
    };
  });

  /* fig-3: swapping particles */
  addAnim('fig-3', () => {
    const A = $('t3-a'), B = $('t3-b'), trail = $('t3-trail'), ptr = $('t3-ptr'), arc = $('t3-arc'), ticks = $('t3-ticks'), br = $('t3-br'), r1 = $('t3-r1'), r2 = $('t3-r2');
    const btns = [0, 1, 2].map(i => $('t3-k' + i));
    const DEL = [0, 180, 60], NAME = ['Bosons', 'Fermions', 'One-third anyons'];
    const NOTE = ['Bosons, such as photons, never change when swapped.', 'Two fermion swaps make a full turn, which looks like no change.', 'Six swaps of these anyons make one full turn.'];
    const CX = 126, CY = 132, RR = 42, DX = 340, DY = 132, DR = 62;
    for (let d = 0; d < 360; d += 60) {
      const a = d * Math.PI / 180;
      mk('line', { class: 's-ink3', x1: DX + (DR - 6) * Math.sin(a), y1: DY - (DR - 6) * Math.cos(a), x2: DX + DR * Math.sin(a), y2: DY - DR * Math.cos(a), 'stroke-width': 1.2 }, ticks);
      mk('text', { class: 'lb-m', x: DX + (DR + 14) * Math.sin(a), y: DY - (DR + 12) * Math.cos(a), 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ticks).textContent = d + '°';
    }
    const LX = [520, 600], SH = 30, Y0 = 214;
    const slots = [0, 1, 2, 3, 4].map(() => ({ u: mk('path', { fill: 'none', 'stroke-width': 3, 'stroke-linecap': 'round' }, br), h: mk('path', { class: 's-surface', fill: 'none', 'stroke-width': 9 }, br), o: mk('path', { fill: 'none', 'stroke-width': 3, 'stroke-linecap': 'round' }, br) }));
    let kind = 2, n = 0, T = reduceMotion ? 1.5 : 0;
    const SW = 1.3, PA = 0.5;
    btns.forEach((b, i) => b.addEventListener('click', () => { kind = i; n = 0; T = reduceMotion ? 1.5 : 0; pressed(btns, i); }));
    const seg = (x0, x1, y0, f) => { const y1 = y0 - SH * f, xm = lerp(x0, x1, sm(f)); return `M${x0} ${y0} C${x0} ${y0 - SH * 0.5 * f} ${xm} ${y0 - SH * 0.5 * f} ${xm} ${y1.toFixed(1)}`; };
    const segFull = (x0, x1, y0) => `M${x0} ${y0} C${x0} ${y0 - SH / 2} ${x1} ${y0 - SH / 2} ${x1} ${y0 - SH}`;
    return {
      step(dt) { T += dt; if (T >= SW + PA) { T -= SW + PA; n++; } },
      draw() {
        const f = sm(Math.min(1, T / SW)), moving = T < SW;
        const base = n * Math.PI;
        const aA = Math.PI - base - Math.PI * f, aB = -base - Math.PI * f;
        pos(A, CX + RR * Math.cos(aA), CY - RR * Math.sin(aA));
        pos(B, CX + RR * Math.cos(aB), CY - RR * Math.sin(aB));
        if (moving) {
          const s0 = Math.PI - base, pts = [];
          for (let i = 0; i <= 24; i++) { const a = s0 - Math.PI * f * i / 24; pts.push((CX + RR * Math.cos(a)).toFixed(1) + ' ' + (CY - RR * Math.sin(a)).toFixed(1)); }
          const qts = [];
          for (let i = 0; i <= 24; i++) { const a = -base - Math.PI * f * i / 24; qts.push((CX + RR * Math.cos(a)).toFixed(1) + ' ' + (CY - RR * Math.sin(a)).toFixed(1)); }
          trail.setAttribute('d', 'M' + pts.join(' L') + ' M' + qts.join(' L'));
          op(trail, 1);
        } else op(trail, 0);
        const ph = DEL[kind] * (n + f);
        const pa = (ph % 360) * Math.PI / 180;
        line(ptr, DX, DY, DX + 50 * Math.sin(pa), DY - 50 * Math.cos(pa));
        const am = ph % 360;
        if (am > 0.5) {
          const large = am > 180 ? 1 : 0, ex = DX + 44 * Math.sin(pa), ey = DY - 44 * Math.cos(pa);
          arc.setAttribute('d', `M${DX} ${DY - 44} A44 44 0 ${large} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`); op(arc, 0.35);
        } else op(arc, 0);
        // braid: the last swaps from the bottom up, with the one in progress on top
        const first = Math.max(0, n - 4);
        slots.forEach((s, i) => {
          const j = first + i, cur = j === n;
          if (j > n) { s.u.setAttribute('d', ''); s.h.setAttribute('d', ''); s.o.setAttribute('d', ''); return; }
          const y0 = Y0 - i * SH, aLeft = j % 2 === 0;
          const xa0 = aLeft ? LX[0] : LX[1], xa1 = aLeft ? LX[1] : LX[0];
          const g = cur ? f : 1;
          const pa1 = cur && g < 1 ? seg(xa0, xa1, y0, g) : segFull(xa0, xa1, y0), pb1 = cur && g < 1 ? seg(xa1, xa0, y0, g) : segFull(xa1, xa0, y0);
          // the strand moving left to right passes over
          const aOver = aLeft;
          s.u.setAttribute('d', aOver ? pb1 : pa1); s.u.setAttribute('class', aOver ? 's-ice' : 's-gold');
          s.h.setAttribute('d', aOver ? pa1 : pb1);
          s.o.setAttribute('d', aOver ? pa1 : pb1); s.o.setAttribute('class', aOver ? 's-gold' : 's-ice');
        });
        const nn = n + (moving ? 0 : 1), tot = (DEL[kind] * nn) % 360, per = NAME[kind] + (DEL[kind] === 0 ? ' add nothing per swap.' : ' add ' + DEL[kind] + '° per swap.');
        setText(r1, moving ? per + ' Swap ' + (n + 1) + ' is under way.' : per + ' After ' + nn + (nn === 1 ? ' swap' : ' swaps') + ', the dial shows ' + tot + '°.');
        setText(r2, NOTE[kind]);
      }
    };
  });

  /* fig-4: half an electron at each end */
  addAnim('fig-4', () => {
    const wire = $('t4-wire'), e = $('t4-e'), h1 = $('t4-h1'), h2 = $('t4-h2'), l1 = $('t4-l1'), l2 = $('t4-l2'), probe = $('t4-probe'), loop = $('t4-loop'), ld = $('t4-ld');
    const r1 = $('t4-r1'), r2 = $('t4-r2'), r3 = $('t4-r3'), ax = $('t4-ax'), mkr = $('t4-mk'), sl = $('t4-v'), out = $('t4-out');
    const XI = 0.3, AX0 = 60, PER = 80;
    [[0, '1'], [2, '1/100'], [4, '1/10,000'], [6, '1/1,000,000']].forEach(([d, l]) => {
      const x = AX0 + d * PER;
      mk('line', { class: 's-ink3', x1: x, y1: 256, x2: x, y2: 268, 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x, y: 282, 'text-anchor': d === 0 ? 'start' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = l;
    });
    for (let d = 1; d < 7; d += 2) mk('line', { class: 's-line', x1: AX0 + d * PER, y1: 259, x2: AX0 + d * PER, y2: 265, 'stroke-width': 1 }, ax);
    const mval = mk('text', { class: 'lb-xs tc-violet', y: 246, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ax);
    const R = mul(5);
    let T = reduceMotion ? 6.5 : 0, par = R() < 0.5;
    const CYC = 10;
    const bigNum = x => x < 10 ? x.toFixed(1) : x < 1e6 ? fmt(Number(x.toPrecision(2))) : (x / 1e6 < 1000 ? (x / 1e6).toPrecision(2) + ' million' : (x / 1e9).toPrecision(2) + ' billion');
    return {
      step(dt) { T += dt; if (T >= CYC) { T -= CYC; par = R() < 0.5; } },
      draw() {
        const L = Number(sl.value), px = 60 + L * 110, xL = 340 - px / 2, xR = 340 + px / 2;
        wire.setAttribute('x', xL.toFixed(1)); wire.setAttribute('width', px.toFixed(1));
        let split = 0, eOp = 1, pr = 0, lp = 0;
        if (T < 1.2) { split = 0; eOp = 1; }
        else if (T < 2.8) { split = sm((T - 1.2) / 1.6); eOp = 1 - split; }
        else if (T < 8.4) { split = 1; eOp = 0; }
        else { split = 1 - sm((T - 8.4) / 1.6); eOp = 1 - split; }
        if (T >= 2.8 && T < 5.2) pr = Math.min(1, (T - 2.8) / 0.8);
        if (T >= 5.2 && T < 8.4) lp = Math.min(1, (T - 5.2) / 0.6);
        if (T >= 8.0 && T < 8.4) lp = 1 - (T - 8.0) / 0.4;
        pos(e, 340, 112); op(e, eOp);
        const x1 = lerp(340, xL + 4, split), x2 = lerp(340, xR - 4, split);
        pos(h1, x1, 112); pos(h2, x2, 112); op(h1, split > 0.02 ? 1 : 0); op(h2, split > 0.02 ? 1 : 0);
        l1.setAttribute('x', x1.toFixed(1)); l2.setAttribute('x', x2.toFixed(1)); op(l1, split > 0.6 ? 1 : 0); op(l2, split > 0.6 ? 1 : 0);
        const tx = xL + 4, ty = lerp(40, 96, sm(pr));
        probe.setAttribute('d', `M${tx.toFixed(1)} ${ty.toFixed(1)} L${(tx - 7).toFixed(1)} ${(ty - 22).toFixed(1)} L${(tx + 7).toFixed(1)} ${(ty - 22).toFixed(1)} Z`);
        op(probe, pr > 0 ? 0.85 : 0);
        loop.setAttribute('d', `M${(xL + 4).toFixed(1)} 100 C${(xL + 4).toFixed(1)} 34 ${(xR - 4).toFixed(1)} 34 ${(xR - 4).toFixed(1)} 100`);
        op(loop, lp); pos(ld, 340, 51); op(ld, lp);
        let s1, s2;
        if (T < 1.2) { s1 = 'One electron state, empty or filled.'; s2 = 'Right now it sits in one place.'; }
        else if (T < 2.8) { s1 = 'In a topological wire, the state splits in two.'; s2 = 'The halves settle at the two ends.'; }
        else if (T < 5.2) { s1 = "A probe touching one end can't tell even from odd."; s2 = 'Both look the same there, so it learns nothing.'; }
        else if (T < 8.4) { s1 = 'A loop touching both ends reads the parity.'; s2 = 'This time it reads ' + (par ? 'odd' : 'even') + '.'; }
        else { s1 = 'The halves only meet again if the wire changes.'; s2 = 'This replay just runs the split again.'; }
        setText(r1, s1); setText(r2, s2);
        const decades = (L / XI) / Math.LN10, mx = AX0 + Math.min(7, decades) * PER;
        mkr.setAttribute('cx', mx.toFixed(1)); mval.setAttribute('x', mx.toFixed(1));
        setText(mval, L.toFixed(1) + ' µm');
        const fac = Math.exp(L / XI);
        setText(r3, 'A ' + L.toFixed(1) + ' µm wire is ' + (L / XI).toFixed(L / XI < 10 ? 1 : 0) + ' coherence lengths long, which cuts the coupling about ' + bigNum(fac) + ' times.');
        out.textContent = L.toFixed(1) + ' µm';
      }
    };
  });

  /* fig-5: the gap closes and reopens */
  addAnim('fig-5', () => {
    const ax = $('t5-ax'), gp = $('t5-gap'), zr = $('t5-zero'), vl = $('t5-vl'), mkr = $('t5-mk'), sh = $('t5-shT'), lo = $('t5-lo'), lt = $('t5-lt');
    const m1 = $('t5-m1'), m2 = $('t5-m2'), stt = $('t5-st'), r1 = $('t5-r1'), r2 = $('t5-r2'), sl = $('t5-v'), out = $('t5-out');
    const X = B => 330 + B * (320 / 3), Y = E => 268 - E * 0.88;
    [0, 1, 2, 3].forEach(b => {
      mk('line', { class: 's-ink3', x1: X(b), y1: 268, x2: X(b), y2: 274, 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: X(b), y: 286, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ax).textContent = b;
    });
    [0, 100, 200].forEach(E => {
      mk('line', { class: 's-ink3', x1: 324, y1: Y(E), x2: 330, y2: Y(E), 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: 320, y: Y(E), 'text-anchor': 'end', 'dominant-baseline': 'central' }, ax).textContent = E;
    });
    const BS = [], GS = [];
    for (let B = 0; B <= 2.951; B += 0.01) { BS.push(B); GS.push(wireGap(B)); }
    gp.setAttribute('d', 'M' + BS.map((B, i) => X(B).toFixed(1) + ' ' + Y(GS[i]).toFixed(1)).join(' L'));
    sh.setAttribute('x', X(BCRIT).toFixed(1)); sh.setAttribute('width', (X(2.95) - X(BCRIT)).toFixed(1)); op(sh, 0.6);
    zr.setAttribute('d', `M${X(BCRIT).toFixed(1)} 265 H${X(2.95).toFixed(1)}`);
    lo.setAttribute('x', ((330 + X(BCRIT)) / 2).toFixed(1)); lt.setAttribute('x', ((X(BCRIT) + X(2.95)) / 2).toFixed(1));
    const gapAt = B => { const i = clamp(Math.round(B / 0.01), 0, GS.length - 1); return GS[i]; };
    let demo = !reduceMotion, T = 0;
    sl.addEventListener('input', () => { demo = false; });
    return {
      step(dt) { T += dt; if (demo) sl.value = (1.6 - 1.2 * Math.cos(2 * Math.PI * T / 16)).toFixed(2); },
      draw() {
        const B = Number(sl.value), G = gapAt(B), top = isTopo(B);
        line(vl, X(B), 76, X(B), 268); pos(mkr, X(B), Y(G));
        op(m1, top ? 1 : 0.12); op(m2, top ? 1 : 0.12);
        setText(stt, top ? 'topological wire' : 'ordinary wire');
        stt.setAttribute('class', 'lb-s' + (top ? ' tc-violet' : ''));
        let s1, s2;
        if (!top && G < 4) { s1 = 'At ' + B.toFixed(2) + ' T the gap has closed,'; s2 = 'the one moment the count can change.'; }
        else if (!top) { s1 = 'At ' + B.toFixed(2) + ' T the gap is ' + Math.round(G) + ' µeV,'; s2 = 'and the wire has no end states.'; }
        else if (B < 2.5) { s1 = 'At ' + B.toFixed(2) + ' T the gap is ' + Math.round(G) + ' µeV,'; s2 = 'with a zero-energy state at each end.'; }
        else { s1 = 'At ' + B.toFixed(2) + ' T the gap is ' + Math.round(G) + ' µeV,'; s2 = 'and the superconductor is giving way.'; }
        setText(r1, s1); setText(r2, s2);
        out.textContent = B.toFixed(2) + ' T';
      }
    };
  });

  /* fig-6: a chain of paired halves */
  addAnim('fig-6', () => {
    const chain = $('t6-chain'), loop = $('t6-loop'), ld = $('t6-ld'), wtxt = $('t6-w'), r1 = $('t6-r1'), r2 = $('t6-r2'), r3 = $('t6-r3'), sl = $('t6-v'), out = $('t6-out');
    const N = 6, Y = 116, XS = Array.from({ length: N }, (_, j) => 64 + 86 * j);
    const glowL = mk('circle', { class: 'f-violet', cx: XS[0] - 13, cy: Y, r: 15, opacity: 0 }, chain);
    const glowR = mk('circle', { class: 'f-violet', cx: XS[N - 1] + 13, cy: Y, r: 15, opacity: 0 }, chain);
    XS.forEach(x => mk('ellipse', { class: 'f-panel s-line', cx: x, cy: Y, rx: 31, ry: 18, 'stroke-width': 1.2 }, chain));
    const intra = XS.map(x => mk('line', { class: 's-ink2', x1: x - 7, y1: Y, x2: x + 7, y2: Y, 'stroke-linecap': 'round' }, chain));
    const inter = XS.slice(0, -1).map((x, j) => mk('line', { class: 's-violet', x1: x + 19, y1: Y, x2: XS[j + 1] - 19, y2: Y, 'stroke-linecap': 'round' }, chain));
    const halves = [];
    XS.forEach(x => { halves.push(mk('circle', { class: 'f-dot', cx: x - 13, cy: Y, r: 6 }, chain)); halves.push(mk('circle', { class: 'f-dot', cx: x + 13, cy: Y, r: 6 }, chain)); });
    // eigenvalues of the 2N-site chain with alternating couplings v (within) and w (between), by bisection
    const countBelow = (x, e) => { let q = -x, c = q < 0 ? 1 : 0; for (let i = 1; i < e.length + 1; i++) { const qq = (Math.abs(q) < 1e-300 ? 1e-300 : q); q = -x - e[i - 1] * e[i - 1] / qq; if (q < 0) c++; } return c; };
    const kth = (k, e) => { let lo = 0, hi = 3; for (let it = 0; it < 80; it++) { const m = (lo + hi) / 2; if (countBelow(m, e) >= k) hi = m; else lo = m; } return (lo + hi) / 2; };
    let demo = !reduceMotion, T = 0, kk = 0;
    sl.addEventListener('input', () => { demo = false; });
    const OX = 611, OY = 118, S = 22;
    const fmtShare = r => r >= 0.5 ? 'about the whole gap' : r >= 0.01 ? (100 * r).toFixed(0) + '% of the gap' : r >= 1e-4 ? (100 * r).toFixed(2) + '% of the gap' : 'less than 0.01% of the gap';
    return {
      step(dt) { T += dt; kk += dt * 1.6; if (demo) sl.value = (0.5 + 0.4 * Math.sin(2 * Math.PI * T / 14)).toFixed(2); },
      draw() {
        const m = Number(sl.value), v = 1 - m, w = m;
        intra.forEach(l => { l.setAttribute('stroke-width', (1 + 5 * v).toFixed(2)); op(l, 0.15 + 0.85 * v); });
        inter.forEach(l => { l.setAttribute('stroke-width', (1 + 5 * w).toFixed(2)); op(l, 0.15 + 0.85 * w); });
        const free = clamp((w - v) * 2, 0, 1);
        op(glowL, 0.35 * free); op(glowR, 0.35 * free);
        halves.forEach((h, i) => { const end = i === 0 || i === 2 * N - 1; h.setAttribute('class', end && free > 0.3 ? 'f-violet' : 'f-dot'); });
        const e = []; for (let i = 0; i < 2 * N - 1; i++) e.push(i % 2 === 0 ? v : w);
        const e1 = kth(N + 1, e), bulk = Math.abs(w - v);
        const share = bulk < 0.02 ? 1 : e1 / bulk;
        let s1, s2;
        if (Math.abs(w - v) < 0.04) { s1 = 'The two kinds of bond are equally strong, so the gap closes.'; s2 = 'This is the transition between ordinary and topological.'; }
        else if (w > v) { s1 = 'Between-site bonds win, so each end has an unpaired half.'; s2 = share >= 0.5 ? 'The chain is too short here for the two ends to separate cleanly.' : 'Switching between even and odd costs ' + fmtShare(share) + '.'; }
        else { s1 = 'Within-site bonds win, so every half has a partner.'; s2 = "Switching parity costs the whole gap, so there's no free state to store a bit."; }
        setText(r1, s1); setText(r2, s2);
        const pts = [];
        for (let i = 0; i <= 64; i++) { const k = 2 * Math.PI * i / 64, x = -2 * w * Math.cos(k) - 2 * v, y = 2 * w * Math.sin(k); pts.push((OX + S * x).toFixed(1) + ' ' + (OY - S * y).toFixed(1)); }
        loop.setAttribute('d', 'M' + pts.join(' L') + ' Z');
        pos(ld, OX + S * (-2 * w * Math.cos(kk) - 2 * v), OY - S * 2 * w * Math.sin(kk));
        const wraps = w > v + 0.005;
        setText(wtxt, Math.abs(w - v) < 0.02 ? 'touches the origin' : wraps ? 'wraps once' : "doesn't wrap");
        setText(r3, Math.abs(w - v) < 0.02 ? 'The loop on the right passes through the origin, its only way to change.' : wraps ? 'The loop on the right goes around the origin once.' : 'The loop on the right misses the origin.');
        out.textContent = m < 0.35 ? 'mostly within' : m > 0.65 ? 'mostly between' : 'about equal';
      }
    };
  });

  /* fig-7: stray electrons flip the parity */
  addAnim('fig-7', () => {
    const qg = $('t7-qp'), flash = $('t7-fl'), par = $('t7-par'), tr = $('t7-tr'), r1 = $('t7-r1'), r2 = $('t7-r2');
    const btns = [$('t7-m0'), $('t7-m1')];
    const CFG = [{ n: 9, p: 0.35, name: 'Aluminum', real: 'Measured parity lifetimes with aluminum were about 1 to 12 ms.' }, { n: 2, p: 0.04, name: 'Lead', real: 'Measured with lead in 2026, about 22 s on one wire.' }];
    const R = mul(21);
    let mat = 0, qps = [], odd = false, flips = 0, T = 0, hist = [[0, false]], fl = 0, flx = 0, fly = 0;
    const spawnQ = edge => {
      let x = 50 + R() * 580, y = 30 + R() * 112;
      if (edge) { const s = R(); if (s < 0.5) { x = R() < 0.5 ? 50 : 630; } else { y = R() < 0.5 ? 30 : 142; } }
      if (!edge && x > 160 && x < 520 && y > 70 && y < 104) y = y < 87 ? 50 : 125;
      const a = R() * 6.283;
      return { x, y, vx: 46 * Math.cos(a), vy: 46 * Math.sin(a), c: mk('circle', { class: 'f-heat', r: 4.2 }, qg), inside: false };
    };
    const reset = () => { qps.forEach(q => q.c.remove()); qps = []; for (let i = 0; i < CFG[mat].n; i++) qps.push(spawnQ(false)); odd = false; flips = 0; T = 0; hist = [[0, false]]; };
    btns.forEach((b, i) => b.addEventListener('click', () => { mat = i; pressed(btns, i); reset(); }));
    reset();
    return {
      step(dt) {
        T += dt;
        qps.forEach(q => {
          const a = Math.atan2(q.vy, q.vx) + gaussR(R) * 2.2 * Math.sqrt(dt);
          q.vx = 46 * Math.cos(a); q.vy = 46 * Math.sin(a);
          q.x += q.vx * dt; q.y += q.vy * dt;
          if (q.x < 48 || q.x > 632) { q.vx = -q.vx; q.x = clamp(q.x, 48, 632); }
          if (q.y < 28 || q.y > 144) { q.vy = -q.vy; q.y = clamp(q.y, 28, 144); }
          const inWire = q.x > 172 && q.x < 508 && q.y > 76 && q.y < 98;
          if (inWire && !q.inside) {
            q.inside = true;
            if (R() < CFG[mat].p) {
              odd = !odd; flips++; hist.push([T, odd]); fl = 0.6; flx = q.x; fly = 87;
              const n = spawnQ(true); q.x = n.x; q.y = n.y; n.c.remove(); q.inside = false;
            }
          } else if (!inWire) q.inside = false;
        });
        fl = Math.max(0, fl - dt);
        while (hist.length > 2 && hist[1][0] < T - 22) hist.shift();
      },
      draw() {
        qps.forEach(q => pos(q.c, q.x, q.y));
        pos(flash, flx, fly); flash.setAttribute('r', (8 + 20 * (0.6 - fl)).toFixed(1)); op(flash, fl > 0 ? fl * 1.2 : 0);
        setText(par, odd ? 'the wire is odd' : 'the wire is even');
        const X = t => 640 - (T - t) * 28, Yp = o => o ? 232 : 196;
        let d = '', cur = hist[0][1];
        const t0 = Math.max(hist[0][0], T - 20);
        d = 'M' + Math.max(80, X(t0)).toFixed(1) + ' ' + Yp(cur);
        for (let i = 1; i < hist.length; i++) { const x = Math.max(80, X(hist[i][0])); d += ' H' + x.toFixed(1) + ' V' + Yp(hist[i][1]); cur = hist[i][1]; }
        d += ' H640';
        tr.setAttribute('d', d);
        const every = flips > 0 ? (T / flips) : 0;
        setText(r1, CFG[mat].name + '. ' + flips + (flips === 1 ? ' flip' : ' flips') + ' so far' + (flips > 1 ? ', about one every ' + every.toFixed(1) + ' s here.' : '.'));
        setText(r2, CFG[mat].real);
      }
    };
  }, 6);

  /* fig-8: four halves make one qubit */
  addAnim('fig-8', () => {
    const zl = $('t8-zl'), xl = $('t8-xl'), zd = $('t8-zd'), xd = $('t8-xd'), g = [1, 2, 3, 4].map(i => $('t8-g' + i));
    const p1 = $('t8-p1'), p2 = $('t8-p2'), arr = $('t8-arr'), tip = $('t8-tip'), r1 = $('t8-r1'), r2 = $('t8-r2'), bz = $('t8-z'), bx = $('t8-x');
    const R = mul(4), CX = 530, CY = 130, RAD = 66;
    let th = 0.9, thT = 0.9, last = '', prev = '', lit = 0, litT = 0, wire = null, T = 0, idx = 0, txt1 = 'No measurement yet.', txt2 = 'The qubit starts in a superposition.';
    const PAT = ['Z', 'Z', 'X', 'X', 'Z', 'X', 'Z', 'Z', 'X'];
    const measure = type => {
      prev = last; last = type; lit = 1; litT = now();
      if (type === 'Z') {
        const one = R() >= Math.cos(th / 2) ** 2;
        thT = one ? Math.PI : 0; wire = one ? 'odd' : 'even';
        txt1 = 'Z gives ' + (one ? '1, both wires odd.' : '0, both wires even.');
      } else {
        const plus = R() < (1 + Math.sin(th)) / 2;
        thT = plus ? Math.PI / 2 : -Math.PI / 2; wire = null;
        txt1 = 'X gives ' + (plus ? '+' : '−') + ', across the top.';
      }
      txt2 = prev === '' ? 'The first answer was random.' : prev === type ? 'The same question again, the same answer.' : 'A new question, so the answer was random.';
    };
    bz.addEventListener('click', () => measure('Z'));
    bx.addEventListener('click', () => measure('X'));
    return {
      step(dt) { T += dt; if (T >= 2.2) { T -= 2.2; measure(PAT[idx]); idx = (idx + 1) % PAT.length; } },
      draw() {
        let d = thT - th; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        th += d * 0.14;
        const x = CX + RAD * Math.sin(th), y = CY - RAD * Math.cos(th);
        line(arr, CX, CY, x, y); pos(tip, x, y);
        const age = (now() - litT) / 1000, glow = last ? clamp(1 - age / 1.6, 0.35, 1) : 0.35;
        op(zl, last === 'Z' ? glow : 0.25); op(xl, last === 'X' ? glow : 0.25);
        zd.setAttribute('class', last === 'Z' && age < 1.2 ? 'f-ice s-ice' : 'f-ice-soft s-ice');
        xd.setAttribute('class', last === 'X' && age < 1.2 ? 'f-ice s-ice' : 'f-ice-soft s-ice');
        g.forEach((c, i) => c.setAttribute('r', (last === 'Z' && age < 1.2 && (i === 0 || i === 1)) || (last === 'X' && age < 1.2 && (i === 0 || i === 2)) ? 11 : 9));
        setText(p1, wire ? 'wire 1 ' + wire : 'wire 1 not definite');
        setText(p2, wire ? 'wire 2 ' + wire : 'wire 2 not definite');
        setText(r1, txt1); setText(r2, txt2);
      }
    };
  });

  /* fig-9: reading parity with a dot and microwaves */
  addAnim('fig-9', () => {
    const w1 = $('t9-w1'), w2 = $('t9-w2'), parT = $('t9-par'), ce = $('t9-ce'), co = $('t9-co'), hg = $('t9-hist'), r1 = $('t9-r1'), r2 = $('t9-r2'), sl = $('t9-v'), out = $('t9-out');
    const XF = f => 496 + f * 156, YC = c => 90 - 40 * c;
    const pe = [], po = [];
    for (let i = 0; i <= 120; i++) { const f = -1 + 2 * i / 120, c = Math.cos(2 * Math.PI * f); pe.push(XF(f).toFixed(1) + ' ' + YC(0.85 * c).toFixed(1)); po.push(XF(f).toFixed(1) + ' ' + YC(-0.85 * c).toFixed(1)); }
    ce.setAttribute('d', 'M' + pe.join(' L')); co.setAttribute('d', 'M' + po.join(' L'));
    const NB = 40, X0 = 340, BW = 312 / NB;
    const be = [], bo = [];
    for (let i = 0; i < NB; i++) {
      be.push(mk('rect', { class: 'f-ice', x: (X0 + i * BW + 0.5).toFixed(1), width: (BW - 1).toFixed(1), y: 282, height: 0, opacity: 0.6 }, hg));
      bo.push(mk('rect', { class: 'f-heat', x: (X0 + i * BW + 0.5).toFixed(1), width: (BW - 1).toFixed(1), y: 282, height: 0, opacity: 0.6 }, hg));
    }
    const erfc = x => { const z = Math.abs(x), t = 1 / (1 + 0.5 * z); const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; };
    const R = mul(9);
    let reads = [], odd = false, T = 0, acc = 0, lastS = sl.value;
    const tInt = () => Math.pow(100, Number(sl.value));
    const addRead = () => {
      const snr = Math.sqrt(tInt() / 3.6), sig = 120 / snr, v = (odd ? 60 : -60) + sig * gaussR(R);
      reads.push([v, odd]); if (reads.length > 500) reads.shift();
    };
    const fill = n => { for (let i = 0; i < n; i++) { if (R() < 0.03) odd = !odd; addRead(); } };
    fill(260);
    return {
      step(dt) {
        T += dt; acc += dt * 60;
        while (acc >= 1) { acc -= 1; if (R() < 0.03) odd = !odd; addRead(); }
      },
      draw() {
        if (sl.value !== lastS) { lastS = sl.value; reads = []; fill(260); }
        const ph = (T % 1.2) / 1.2;
        if (ph < 0.5) { pos(w1, 160, lerp(20, 92, ph / 0.5)); op(w1, 1); op(w2, 0); }
        else { pos(w2, 160, lerp(92, 20, (ph - 0.5) / 0.5)); op(w2, 1); op(w1, 0); }
        setText(parT, odd ? 'wire parity odd' : 'wire parity even');
        const ce2 = new Array(NB).fill(0), co2 = new Array(NB).fill(0);
        reads.forEach(([v, o]) => { const i = Math.floor((v + 156) / BW); if (i >= 0 && i < NB) (o ? co2 : ce2)[i]++; });
        const mx = Math.max(4, ...ce2, ...co2);
        for (let i = 0; i < NB; i++) {
          const he = 76 * ce2[i] / mx, ho = 76 * co2[i] / mx;
          be[i].setAttribute('y', (282 - he).toFixed(1)); be[i].setAttribute('height', he.toFixed(1));
          bo[i].setAttribute('y', (282 - ho).toFixed(1)); bo[i].setAttribute('height', ho.toFixed(1));
        }
        const t = tInt(), snr = Math.sqrt(t / 3.6), err = 0.5 * erfc(snr / (2 * Math.SQRT2));
        const ts = t < 10 ? t.toFixed(1) : String(Math.round(t));
        setText(r1, 'Averaging ' + ts + ' µs gives a signal-to-noise ratio of ' + snr.toFixed(1) + '.');
        setText(r2, 'In this model, ' + (err < 0.001 ? 'under 0.1%' : (100 * err).toFixed(err < 0.1 ? 1 : 0) + '%') + ' of readings land on the wrong side of the dashed line.');
        out.textContent = ts + ' µs';
      }
    };
  });

  /* fig-10: two lifetimes */
  addAnim('fig-10', () => {
    const zt = $('t10-z'), xt = $('t10-x'), nx = $('t10-nx'), nxr = $('t10-nxr'), ax = $('t10-ax'), mg = $('t10-mk'), r1 = $('t10-r1'), r2 = $('t10-r2');
    const btns = [$('t10-m0'), $('t10-m1')];
    const LX = s => 60 + (Math.log10(s) + 6) * 72.5;
    ['1 µs', '10 µs', '100 µs', '1 ms', '10 ms', '100 ms', '1 s', '10 s', '100 s'].forEach((l, i) => {
      const x = 60 + i * 72.5;
      mk('line', { class: 's-ink3', x1: x, y1: 234, x2: x, y2: 246, 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x, y: 262, 'text-anchor': i === 0 ? 'start' : i === 8 ? 'end' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = l;
    });
    const MK = [
      { s: 14.5e-6, cls: 'f-heat', tc: 'tc-heat', lab: 'X, 2025', val: '14.5 µs', chip: 0 },
      { s: 12.4e-3, cls: 'f-ice', tc: 'tc-ice', lab: 'Z, 2025', val: '12.4 ms', chip: 0 },
      { s: 22, cls: 'f-ice', tc: 'tc-ice', lab: 'Z, 2026', val: '22 s', chip: 1 }
    ].map(m => {
      const x = LX(m.s);
      return Object.assign(m, {
        c: mk('circle', { class: m.cls, cx: x, cy: 240, r: 7 }, mg),
        t1: mk('text', { class: 'lb-xs ' + m.tc, x, y: 208, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, mg),
        t2: mk('text', { class: 'lb-m', x, y: 222, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, mg)
      });
    });
    MK.forEach(m => { m.t1.textContent = m.lab; m.t2.textContent = m.val; });
    const R = mul(13);
    const CH = [{ zD: 4.0, xD: 0.3, zE: 0.005, xE: 0.16 }, { zD: 80, xD: 0, zE: 0.005, xE: 0 }];
    let chip = 0, T = 0, zs = false, xs = false, samp = [];
    const DT = 0.06, SPAN = 12;
    btns.forEach((b, i) => b.addEventListener('click', () => { chip = i; pressed(btns, i); }));
    let acc = 0;
    const tick1 = () => {
      const c = CH[chip];
      if (R() < DT / c.zD) zs = !zs;
      if (c.xD > 0 && R() < DT / c.xD) xs = !xs;
      samp.push([zs !== (R() < c.zE), xs !== (R() < c.xE)]);
      if (samp.length > SPAN / DT) samp.shift();
    };
    for (let i = 0; i < SPAN / DT; i++) tick1();
    const pathOf = (k, hi, lo) => {
      let d = '';
      samp.forEach((s, i) => { const x = 640 - (samp.length - 1 - i) * (600 / (SPAN / DT)), y = s[k] ? lo : hi; d += (i === 0 ? 'M' : ' L') + x.toFixed(1) + ' ' + y + (i < samp.length - 1 ? ' H' + (x + 600 / (SPAN / DT)).toFixed(1) : ''); });
      return d;
    };
    return {
      step(dt) { T += dt; acc += dt; while (acc >= DT) { acc -= DT; tick1(); } },
      draw() {
        zt.setAttribute('d', pathOf(0, 46, 74));
        const showX = chip === 0;
        xt.setAttribute('d', showX ? pathOf(1, 128, 156) : '');
        op(nx, showX ? 0 : 1); op(nxr, showX ? 0 : 1);
        MK.forEach(m => { const on = m.chip === chip; op(m.c, on ? 1 : 0.3); op(m.t1, on ? 1 : 0.45); op(m.t2, on ? 1 : 0.45); });
        if (chip === 0) { setText(r1, 'The 2025 tetron, with aluminum. Z lasted 12.4 ms and X 14.5 µs.'); setText(r2, 'X readings were also wrong 16% of the time, against 0.5% for Z.'); }
        else { setText(r1, 'The 2026 lead chip. Z lasted 22 s on one wire of one tetron.'); setText(r2, 'No X lifetime was reported, so the qubit question is still open.'); }
      }
    };
  });

  /* fig-11: what a swap does */
  addAnim('fig-11', () => {
    const spots = $('t11-spots'), tr = $('t11-tr'), H = [0, 1, 2, 3].map(i => $('t11-h' + i)), pg = $('t11-pts'), arr = $('t11-arr'), tip = $('t11-tip'), r1 = $('t11-r1'), r2 = $('t11-r2');
    const b12 = $('t11-s12'), b23 = $('t11-s23');
    const SX = [70, 140, 210, 280], SY = 150;
    SX.forEach((x, i) => {
      mk('circle', { class: 's-line', cx: x, cy: SY, r: 16, fill: 'none', 'stroke-width': 1.5 }, spots);
      mk('text', { class: 'lb-m', x, y: SY + 46, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, spots).textContent = 'spot ' + (i + 1);
    });
    const P = blochProj(512, 146, 96);
    const PTS = [[0, 0, 1, '0'], [0, 0, -1, '1'], [1, 0, 0, '+'], [-1, 0, 0, '−'], [0, 1, 0, '+i'], [0, -1, 0, '−i']].map(([x, y, z, l]) => {
      const [sx, sy, dp] = P(x, y, z);
      const c = mk('circle', { class: 'f-violet-soft s-violet', cx: sx, cy: sy, r: 6, 'stroke-width': 1.5, opacity: dp < -0.05 ? 0.6 : 1 }, pg);
      const ddx = sx - 512, ddy = sy - 146, dd = Math.hypot(ddx, ddy) || 1, off = z === 0 ? 22 : 18, lx = sx + off * ddx / dd, ly = sy + off * ddy / dd;
      mk('text', { class: 'lb-m', x: lx, y: ly, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, pg).textContent = l;
      return { v: [x, y, z], c, seen: false };
    });
    let occ = [0, 1, 2, 3], s = [0, 0, 1], sw = null, T = 0, msg1 = 'Press a swap, or let it play.', msg2 = 'The state starts at 0, the top of the sphere.';
    const rot = (v, axis, a) => { const [x, y, z] = v, c = Math.cos(a), si = Math.sin(a); return axis === 'z' ? [x * c - y * si, x * si + y * c, z] : [x, y * c - z * si, y * si + z * c]; };
    const start = k => {
      if (sw) return;
      sw = { k, t0: now(), from: s.slice() };
      msg1 = k === 0 ? 'Swapping spots 1 and 2 turns the state a quarter turn around the vertical axis.' : 'Swapping spots 2 and 3 turns it a quarter turn around a sideways axis.';
    };
    b12.addEventListener('click', () => start(0));
    b23.addEventListener('click', () => start(1));
    const R = mul(17);
    const mark = () => { PTS.forEach(p => { if (Math.abs(p.v[0] - s[0]) + Math.abs(p.v[1] - s[1]) + Math.abs(p.v[2] - s[2]) < 0.05) p.seen = true; }); };
    mark();
    return {
      step(dt) { T += dt; if (T >= 1.8) { T -= 1.8; start(R() < 0.5 ? 0 : 1); } },
      draw() {
        let f = 0;
        if (sw) {
          f = clamp((now() - sw.t0) / 900, 0, 1);
          const g = sm(f), a = sw.k, b = a + 1, ha = occ.indexOf(a), hb = occ.indexOf(b);
          const cx = (SX[a] + SX[b]) / 2, rr = (SX[b] - SX[a]) / 2;
          const ang = Math.PI * g;
          pos(H[ha], cx - rr * Math.cos(ang), SY - rr * Math.sin(ang));
          pos(H[hb], cx + rr * Math.cos(ang), SY + rr * Math.sin(ang));
          tr.setAttribute('d', `M${SX[a]} ${SY} A${rr} ${rr} 0 0 1 ${SX[b]} ${SY} A${rr} ${rr} 0 0 1 ${SX[a]} ${SY}`); op(tr, 0.6);
          s = rot(sw.from, a === 0 ? 'z' : 'x', Math.PI / 2 * g);
          if (f >= 1) { occ[ha] = b; occ[hb] = a; s = s.map(c => Math.round(c)); sw = null; mark(); op(tr, 0); }
        }
        if (!sw) H.forEach((h, i) => pos(h, SX[occ[i]], SY));
        const [sx, sy] = P(s[0], s[1], s[2]);
        line(arr, 512, 146, sx, sy); pos(tip, sx, sy);
        let seen = 0; PTS.forEach(p => { if (p.seen) seen++; p.c.setAttribute('class', p.seen ? 'f-violet s-violet' : 'f-violet-soft s-violet'); });
        if (seen > 1) msg2 = 'Points visited so far, ' + seen + ' of 6. No swap ever lands in between.';
        setText(r1, msg1); setText(r2, msg2);
      }
    };
  });

  /* fig-12: swapping by measuring */
  addAnim('fig-12', () => {
    const ln = $('t12-ln'), md = $('t12-md'), sg = $('t12-spots'), jp = $('t12-jp'), jh = $('t12-jh'), tg = $('t12-tok'), hl = $('t12-hl'), lg = $('t12-list'), r1 = $('t12-r1');
    const S = { 1: [150, 92], 2: [150, 222], 3: [310, 92], 4: [310, 222] };
    Object.keys(S).forEach(k => {
      const [x, y] = S[k];
      mk('circle', { class: 'f-panel s-line', cx: x, cy: y, r: 25, 'stroke-width': 1.5 }, sg);
      mk('circle', { class: 'f-violet', cx: x, cy: y, r: 4, opacity: 0.6 }, sg);
      mk('text', { class: 'lb-m', x: k < 3 ? x - 36 : x + 36, y, 'text-anchor': k < 3 ? 'end' : 'start', 'dominant-baseline': 'central' }, sg).textContent = 'spot ' + k;
    });
    const tok = (label, cls) => { const g = mk('g', {}, tg); const c = mk('circle', { class: cls, r: 17, 'stroke-width': 1.5 }, g); const t = mk('text', { class: 'lb-s', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g); t.textContent = label; return { g, c, t }; };
    const A = tok('A', 'f-gold-soft s-gold'), B = tok('B', 'f-ice-soft s-ice');
    const spare = [0, 1].map(() => mk('text', { class: 'lb-xs tc-violet', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, tg));
    spare.forEach(t => { t.textContent = 'spare'; });
    const LINES = ['1. Measure 3 and 4, the spare', '2. Measure 1 and 3, A moves to 4', '3. Measure 2 and 3, B moves to 1', '4. Measure 3 and 4, A moves to 2'];
    const LY = [92, 126, 160, 194];
    const lt = LINES.map((s, i) => { const t = mk('text', { class: 'lb', x: 410, y: LY[i], 'dominant-baseline': 'central' }, lg); t.textContent = s; return t; });
    const STEPS = [{ m: [3, 4], mv: null }, { m: [1, 3], mv: ['A', 1, 4] }, { m: [2, 3], mv: ['B', 2, 1] }, { m: [3, 4], mv: ['A', 4, 2] }];
    const STATES = [{ A: 1, B: 2, sp: [3, 4] }, { A: 4, B: 2, sp: [1, 3] }, { A: 4, B: 1, sp: [2, 3] }, { A: 2, B: 1, sp: [3, 4] }];
    const R = mul(23);
    const SD = 2.4, CYC = SD * 5;
    let T = reduceMotion ? SD * 1 + 1.4 : 0, outs = [0, 0, 0, 0].map(() => R() < 0.5);
    const place = (o, x, y, a) => { o.c.setAttribute('cx', x.toFixed(1)); o.c.setAttribute('cy', y.toFixed(1)); o.t.setAttribute('x', x.toFixed(1)); o.t.setAttribute('y', y.toFixed(1)); o.g.setAttribute('opacity', a.toFixed(2)); };
    return {
      step(dt) { T += dt; if (T >= CYC) { T -= CYC; outs = outs.map(() => R() < 0.5); } },
      draw() {
        const k = Math.floor(T / SD), u = T - k * SD;
        if (k < 4) {
          const st = STEPS[k];
          const pre = k === 0 ? STATES[0] : STATES[k - 1], post = STATES[k];
          const [a, b] = st.m, [ax, ay] = S[a], [bx, by] = S[b];
          const lit = u < 0.3 ? u / 0.3 : u < 1.8 ? 1 : Math.max(0, 1 - (u - 1.8) / 0.4);
          line(ln, ax, ay, bx, by); op(ln, 0.75 * lit);
          pos(md, (ax + bx) / 2, (ay + by) / 2); op(md, lit);
          md.setAttribute('class', u > 0.5 && u < 1.8 ? 'f-ice s-ice' : 'f-ice-soft s-ice');
          const mv = st.mv, g = mv ? sm(clamp((u - 0.9) / 0.8, 0, 1)) : 0;
          const cur = mv ? (g >= 1 ? post : pre) : post;
          ['A', 'B'].forEach(name => {
            const o = name === 'A' ? A : B;
            if (mv && mv[0] === name) {
              const [x0, y0] = S[mv[1]], [x1, y1] = S[mv[2]];
              const mx = (x0 + x1) / 2 + (y1 - y0) * 0.18, my = (y0 + y1) / 2 - (x1 - x0) * 0.18;
              const q = 1 - g, x = q * q * x0 + 2 * q * g * mx + g * g * x1, y = q * q * y0 + 2 * q * g * my + g * g * y1;
              place(o, x, y, 1);
              jp.setAttribute('d', `M${x0} ${y0} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1} ${y1}`);
              const ex = x1 - mx, ey = y1 - my, L = Math.hypot(ex, ey) || 1, ux = ex / L, uy = ey / L, hx = x1 - ux * 27, hy = y1 - uy * 27;
              jh.setAttribute('d', `M${(hx + ux * 9).toFixed(1)} ${(hy + uy * 9).toFixed(1)} L${(hx - uy * 5).toFixed(1)} ${(hy + ux * 5).toFixed(1)} L${(hx + uy * 5).toFixed(1)} ${(hy - ux * 5).toFixed(1)} Z`);
              const ja = u > 0.6 && u < 2.0 ? 0.9 : 0; op(jp, ja); op(jh, ja);
            } else { const [x, y] = S[cur[name]]; place(o, x, y, 1); }
          });
          if (!mv) { op(jp, 0); op(jh, 0); }
          const spn = (mv && g < 1) ? pre.sp : post.sp;
          spare.forEach((t, i) => { const [x, y] = S[spn[i]]; t.setAttribute('x', x); t.setAttribute('y', y < 150 ? y - 36 : y + 36); op(t, 1); });
          hl.setAttribute('y', LY[k] - 14); op(hl, 1);
          lt.forEach((t, i) => t.setAttribute('class', i === k ? 'lb-s' : 'lb'));
          const res = outs[k] ? 'odd' : 'even';
          let msg;
          if (k === 0) msg = 'Step 1 of 4. Measuring 3 and 4 gave ' + res + ', so the spare pair is in a known state.';
          else msg = 'Step ' + (k + 1) + ' of 4. Measuring ' + a + ' and ' + b + ' gave ' + res + ', so ' + mv[0] + "'s role moves to spot " + mv[2] + '.';
          setText(r1, msg);
        } else {
          op(ln, 0); op(md, 0); op(jp, 0); op(jh, 0);
          const fin = STATES[3], fade = u > SD - 0.5 ? (SD - u) / 0.5 : 1;
          place(A, S[fin.A][0], S[fin.A][1], fade); place(B, S[fin.B][0], S[fin.B][1], fade);
          spare.forEach((t, i) => { const [x, y] = S[fin.sp[i]]; t.setAttribute('x', x); t.setAttribute('y', y < 150 ? y - 36 : y + 36); op(t, fade); });
          op(hl, 0); lt.forEach(t => t.setAttribute('class', 'lb'));
          setText(r1, 'Done. A and B have traded places, which is a swap, and the spare pair is back on spots 3 and 4.');
        }
      }
    };
  });

  /* fig-13: magic states and distillation */
  addAnim('fig-13', () => {
    const pg = $('t13-pts'), hop = $('t13-hop'), ing = $('t13-in'), outD = $('t13-out'), r1 = $('t13-r1'), r2 = $('t13-r2'), sl = $('t13-v'), outV = $('t13-out-v');
    const P = blochProj(170, 150, 104);
    [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]].forEach(([x, y, z]) => {
      const [sx, sy, dp] = P(x, y, z);
      mk('circle', { class: 'f-violet', cx: sx, cy: sy, r: 6, opacity: dp < -0.05 ? 0.55 : 1 }, pg);
    });
    const tv = [Math.SQRT1_2, Math.SQRT1_2, 0], [tx, ty] = P(...tv);
    const tdot = mk('circle', { class: 'f-gold', cx: tx, cy: ty, r: 7.5 }, pg);
    mk('text', { class: 'lb-xs tc-gold', x: tx + 12, y: ty + 14, 'dominant-baseline': 'central' }, pg).textContent = 'T point';
    const [zx, zy] = P(0, 0, 1);
    mk('text', { class: 'lb-m', x: zx + 14, y: zy - 4, 'dominant-baseline': 'central' }, pg).textContent = '0';
    const CYC = [[0, 0, 1], [1, 0, 0], [0, 1, 0], [0, 0, 1], [0, -1, 0], [1, 0, 0]];
    const slerp = (a, b, f) => { const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], om = Math.acos(clamp(d, -1, 1)); if (om < 1e-6) return a; const s1 = Math.sin((1 - f) * om) / Math.sin(om), s2 = Math.sin(f * om) / Math.sin(om); return [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2]; };
    const dots = [];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) dots.push({ x: 450 + 30 * i, y: 56 + 22 * j, c: mk('circle', { class: 'f-heat', r: 5 }, ing) });
    let T = reduceMotion ? 2.0 : 0, H = 0;
    const rate = x => { if (x >= 0.001) return (100 * x).toFixed(x >= 0.1 ? 0 : x >= 0.01 ? 1 : 2) + '%'; const n = Math.pow(10, Math.ceil(-Math.log10(x))); return (x * n).toFixed(1) + ' in ' + fmt(n); };
    return {
      step(dt) { T += dt; H += dt; },
      draw() {
        const hp = (H % 1.4) / 1.4, hk = Math.floor(H / 1.4) % (CYC.length - 1), a = CYC[hk], b = CYC[hk + 1];
        const pts = []; for (let i = 0; i <= 20; i++) { const v = slerp(a, b, sm(hp) * i / 20), [x, y] = P(...v); pts.push(x.toFixed(1) + ' ' + y.toFixed(1)); }
        hop.setAttribute('d', 'M' + pts.join(' L'));
        tdot.setAttribute('r', (7.5 + 1.5 * Math.sin(T * 3)).toFixed(2));
        const c = T % 3.2;
        dots.forEach(d => {
          if (c < 1.4) { const f = sm(c / 1.4); pos(d.c, lerp(d.x, 510, f), lerp(d.y, 182, f)); op(d.c, 1 - 0.9 * f); }
          else if (c < 2.8) { pos(d.c, 510, 182); op(d.c, 0); }
          else { const f = (c - 2.8) / 0.4; pos(d.c, d.x, d.y); op(d.c, f); }
        });
        if (c > 1.3 && c < 2.9) { const f = sm(clamp((c - 1.3) / 0.9, 0, 1)); pos(outD, 510, lerp(190, 232, f)); op(outD, 1); } else op(outD, 0);
        const e = 0.001 * Math.pow(100, Number(sl.value)), o = 35 * e * e * e;
        setText(r1, 'Input error ' + rate(e) + ', output error ' + rate(o) + '.');
        setText(r2, 'The output error is 35 times the input error cubed.');
        outV.textContent = rate(e);
      }
    };
  });

  /* fig-14: the look-alike problem */
  addAnim('fig-14', () => {
    const ax = $('t14-ax'), cl = $('t14-cl'), cr = $('t14-cr'), r1 = $('t14-r1'), r2 = $('t14-r2'), sl = $('t14-v'), out = $('t14-out');
    const btns = [$('t14-m0'), $('t14-m1')];
    const PL = [[50, 320], [370, 640]], VR = 160, YB = 240, YS = 150;
    const XV = (p, V) => PL[p][0] + (V + VR) / (2 * VR) * (PL[p][1] - PL[p][0]), YG = G => YB - G * YS;
    PL.forEach(([x0, x1], p) => {
      mk('line', { class: 's-ink3', x1: x0, y1: YB, x2: x1, y2: YB, 'stroke-width': 1 }, ax);
      mk('line', { class: 's-ink3', x1: x0, y1: YB, x2: x0, y2: 56, 'stroke-width': 1 }, ax);
      mk('line', { class: 's-line', x1: x0, y1: YG(1), x2: x1, y2: YG(1), 'stroke-width': 1, 'stroke-dasharray': '4 4' }, ax);
      mk('text', { class: 'lb-xs', x: x0 + 8, y: YG(1) - 12, 'dominant-baseline': 'central' }, ax).textContent = '2e²/h, the predicted height';
      [[-150, '−150'], [0, '0'], [150, '+150 µeV']].forEach(([V, l]) => {
        mk('line', { class: 's-ink3', x1: XV(p, V), y1: YB, x2: XV(p, V), y2: YB + 5, 'stroke-width': 1 }, ax);
        mk('text', { class: 'lb-m', x: XV(p, V), y: YB + 18, 'text-anchor': V > 0 ? 'end' : V < 0 ? 'start' : 'middle', 'dominant-baseline': 'central' }, ax).textContent = l;
      });
    });
    const Lz = (x, w) => w * w / (x * x + w * w);
    const bg = (V, Eg) => 0.04 + 0.13 / (1 + Math.exp(-(Math.abs(V) - Eg) / 4)) + 0.32 * (Lz(V - Eg, 9) + Lz(V + Eg, 9));
    const GS = []; for (let B = 0; B <= 2.91; B += 0.01) GS.push(wireGap(B));
    const gapAt = B => GS[clamp(Math.round(B / 0.01), 0, GS.length - 1)];
    const triv = B => Math.max(60, 150 - 25 * B), EA = B => Math.max(0, 70 * Math.abs(B - 1.95) - 6);
    let mode = 0, demo = !reduceMotion, T = 0;
    btns.forEach((b, i) => b.addEventListener('click', () => { mode = i; pressed(btns, i); }));
    sl.addEventListener('input', () => { demo = false; });
    const curve = (p, G) => { let d = ''; for (let i = 0; i <= 160; i++) { const V = -VR + 2 * VR * i / 160; d += (i ? ' L' : 'M') + XV(p, V).toFixed(1) + ' ' + YG(Math.min(1.12, G(V))).toFixed(1); } return d; };
    return {
      step(dt) { T += dt; if (demo) sl.value = (2.1 - 0.65 * Math.cos(2 * Math.PI * T / 14)).toFixed(2); },
      draw() {
        const B = Number(sl.value);
        let s1, s2;
        if (mode === 0) {
          const Eg = gapAt(B), z = isTopo(B) ? 0.95 * clamp((B - BCRIT) / 0.08, 0, 1) : 0;
          const G = V => bg(V, Eg) + z * Lz(V, 6);
          cl.setAttribute('d', curve(0, G)); cr.setAttribute('d', curve(1, G));
          if (B < BCRIT - 0.03 && Eg > 25) { s1 = "Below the critical field, there's no peak at zero at either end."; s2 = 'The ordinary gap is still open, and it shrinks as the field rises.'; }
          else if (B < BCRIT - 0.03) { s1 = "The gap's two edges are closing in on zero."; s2 = 'The gap has to close and reopen before Majorana halves can appear.'; }
          else if (B <= BCRIT + 0.03) { s1 = 'At the critical field, the gap closes.'; s2 = 'Just past it, peaks should appear at zero at both ends.'; }
          else { s1 = 'Peaks pinned at zero at both ends.'; s2 = 'The gap closed and reopened first, which is what the protocol checks for.'; }
        } else {
          const Eg = triv(B), ea = EA(B);
          const GLft = V => bg(V, Eg) + (ea < 4 ? 0.8 * Lz(V, 7) : 0.55 * (Lz(V - ea, 6) + Lz(V + ea, 6)));
          cl.setAttribute('d', curve(0, GLft)); cr.setAttribute('d', curve(1, V => bg(V, Eg)));
          if (ea < 4) { s1 = 'A peak near zero, but at the left end only.'; s2 = "The right end stays flat, and the wire's gap never closed."; }
          else { s1 = "The left end's ordinary state sits at ±" + Math.round(ea) + ' µeV.'; s2 = 'Sweep the field and it passes through zero, mimicking a Majorana.'; }
        }
        setText(r1, s1); setText(r2, s2);
        out.textContent = B.toFixed(2) + ' T';
      }
    };
  });

  /* fig-15: other routes */
  addAnim('fig-15', () => {
    const ga = $('t15-a'), gb = $('t15-b'), gc = $('t15-c'), gd = $('t15-d');
    const R = mul(31);
    // A: a two-site chain
    mk('rect', { class: 'f-metal s-ink3', x: 130, y: 96, width: 90, height: 16, rx: 3, 'stroke-width': 1 }, ga);
    mk('text', { class: 'lb-xs', x: 175, y: 84, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ga).textContent = 'superconductor';
    [110, 240].forEach(x => { mk('circle', { class: 'f-ice-soft s-ice', cx: x, cy: 104, r: 17, 'stroke-width': 1.5 }, ga); mk('circle', { class: 'f-violet', cx: x, cy: 104, r: 6 }, ga); });
    mk('text', { class: 'lb-xs', x: 110, y: 134, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ga).textContent = 'dot';
    mk('text', { class: 'lb-xs', x: 240, y: 134, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ga).textContent = 'dot';
    mk('text', { class: 'lb-xs', x: 32, y: 152, 'dominant-baseline': 'central' }, ga).textContent = 'even';
    mk('text', { class: 'lb-xs', x: 32, y: 176, 'dominant-baseline': 'central' }, ga).textContent = 'odd';
    const atr = mk('path', { class: 's-violet', fill: 'none', 'stroke-width': 2 }, ga);
    let aodd = false, ah = [[0, false]];
    // B: an interferometer with an island of anyons
    const loopP = mk('path', { class: 's-ice', d: 'M432 64 H578 A34 34 0 0 1 612 98 V128 A34 34 0 0 1 578 162 H432 A34 34 0 0 1 398 128 V98 A34 34 0 0 1 432 64 Z', fill: 'none', 'stroke-width': 2.5, opacity: 0.6 }, gb);
    mk('circle', { class: 'f-panel s-ink3', cx: 505, cy: 110, r: 20, 'stroke-width': 1.2 }, gb);
    mk('text', { class: 'lb-xs', x: 505, y: 142, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gb).textContent = 'island';
    const PL = loopP.getTotalLength ? loopP.getTotalLength() : 600;
    const edge = [0, 1, 2, 3, 4, 5, 6, 7].map(() => mk('circle', { class: 'f-ice', r: 3.5 }, gb));
    const anyQ = [[497, 106], [513, 114]].map(([x, y]) => mk('circle', { class: 'f-gold', cx: x, cy: y, r: 5, opacity: 0 }, gb));
    const fr = mk('path', { class: 's-ice', fill: 'none', 'stroke-width': 2 }, gb);
    let nq = 0, nqT = 0, phs = 0;
    // C: anyons made from qubits
    const CXS = Array.from({ length: 8 }, (_, i) => 52 + 33 * i), CYS = [292, 318, 344, 370];
    CXS.forEach(x => CYS.forEach(y => mk('circle', { class: 'f-dot', cx: x, cy: y, r: 3 }, gc)));
    const ctr = mk('path', { class: 's-violet', fill: 'none', 'stroke-width': 2, 'stroke-dasharray': '4 3', opacity: 0.7 }, gc);
    mk('circle', { class: 'f-violet', cx: CXS[3], cy: CYS[1], r: 7.5 }, gc);
    const cB = mk('circle', { class: 'f-gold', r: 7.5 }, gc);
    const LOOP = [[2, 0], [4, 0], [4, 2], [2, 2], [2, 0]].map(([i, j]) => [CXS[i], CYS[j]]);
    // D: a surface-code patch
    const DXS = Array.from({ length: 7 }, (_, i) => 384 + 34 * i), DYS = [292, 318, 344, 370];
    DXS.forEach(x => DYS.forEach(y => mk('circle', { class: 'f-dot', cx: x, cy: y, r: 3 }, gd)));
    const dch = mk('path', { class: 's-heat', fill: 'none', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gd);
    const dm = mk('path', { class: 's-violet', fill: 'none', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, gd);
    const ends = [0, 1].map(() => mk('rect', { class: 'f-violet', width: 12, height: 12, rx: 2 }, gd));
    const newChain = () => {
      let i = 1 + Math.floor(R() * 2), j = Math.floor(R() * 4); const pts = [[i, j]];
      for (let s = 0; s < 4; s++) { const dir = R(); if (dir < 0.6 && i < 6) i++; else if (j < 3 && R() < 0.5) j++; else if (j > 0) j--; else if (i < 6) i++; pts.push([i, j]); }
      return pts.map(([a, b]) => [DXS[a], DYS[b]]);
    };
    let chain = newChain(), T = reduceMotion ? 2.5 : 0;
    return {
      step(dt) {
        T += dt;
        if (R() < dt / 2.5) { aodd = !aodd; ah.push([T, aodd]); }
        while (ah.length > 2 && ah[1][0] < T - 12) ah.shift();
        nqT += dt; if (nqT > 3) { nqT = 0; nq = (nq + 1) % 3; }
        phs += ((nq * Math.PI / 2) - phs) * Math.min(1, dt * 3);
        if (T % 6 < dt) chain = newChain();
      },
      draw() {
        const X = t => 310 - (T - t) * 20, Yp = o => o ? 176 : 152;
        let d = 'M' + Math.max(68, X(Math.max(ah[0][0], T - 12))).toFixed(1) + ' ' + Yp(ah[0][1]);
        for (let i = 1; i < ah.length; i++) d += ' H' + Math.max(68, X(ah[i][0])).toFixed(1) + ' V' + Yp(ah[i][1]);
        atr.setAttribute('d', d + ' H310');
        edge.forEach((c, i) => { const s = ((T * 70 + i * PL / edge.length) % PL); if (loopP.getPointAtLength) { const p = loopP.getPointAtLength(s); pos(c, p.x, p.y); } });
        anyQ.forEach((c, i) => op(c, i < nq ? 1 : 0));
        let f = ''; for (let i = 0; i <= 60; i++) { const x = 400 + 210 * i / 60, y = 180 + 5 * Math.sin(2 * Math.PI * (x - 400) / 42 + phs); f += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
        fr.setAttribute('d', f);
        const u = (T % 6) / 6, seg = Math.min(3, Math.floor(u * 4)), g = u * 4 - seg;
        const [x0, y0] = LOOP[seg], [x1, y1] = LOOP[seg + 1];
        pos(cB, lerp(x0, x1, g), lerp(y0, y1, g));
        let tp = 'M' + LOOP[0][0] + ' ' + LOOP[0][1]; for (let k = 1; k <= seg; k++) tp += ' L' + LOOP[k][0] + ' ' + LOOP[k][1]; tp += ' L' + lerp(x0, x1, g).toFixed(1) + ' ' + lerp(y0, y1, g).toFixed(1);
        ctr.setAttribute('d', tp);
        const c = T % 6, grow = clamp(c / 2.6, 0, 1), nshow = Math.max(1, Math.round(grow * (chain.length - 1)));
        let cp = 'M' + chain[0][0] + ' ' + chain[0][1]; for (let k = 1; k <= nshow; k++) cp += ' L' + chain[k][0] + ' ' + chain[k][1];
        dch.setAttribute('d', cp);
        const alive = c < 4.6, fade = c < 4.2 ? 1 : Math.max(0, 1 - (c - 4.2) / 0.4);
        op(dch, alive ? 0.85 * fade : 0);
        const e1 = chain[0], e2 = chain[nshow];
        ends[0].setAttribute('x', e1[0] - 6); ends[0].setAttribute('y', e1[1] - 6);
        ends[1].setAttribute('x', e2[0] - 6); ends[1].setAttribute('y', e2[1] - 6);
        ends.forEach(e => op(e, alive ? fade : 0));
        if (c > 3.0 && alive) { dm.setAttribute('d', `M${e1[0]} ${e1[1]} Q${(e1[0] + e2[0]) / 2} ${Math.min(e1[1], e2[1]) - 22} ${e2[0]} ${e2[1]}`); op(dm, fade); } else op(dm, 0);
      }
    };
  });

  /* fig-16: Microsoft's plan to scale */
  addAnim('fig-16', () => {
    const stg = $('t16-steps'), hl = $('t16-hl'), grid = $('t16-grid'), r1 = $('t16-r1'), r2 = $('t16-r2'), sl = $('t16-v'), out = $('t16-out');
    const ST = [['1 qubit, read in X and Z', 'partly reported, data from one tetron', true], ['2 qubits, swaps by measuring', 'not reported yet', false], ['8 qubits, error detection', 'not reported yet', false], ['Arrays of logical qubits', 'not reported yet', false]];
    const YS = [252, 186, 120, 54];
    ST.forEach(([t, s, on], i) => {
      const y = YS[i];
      mk('rect', { class: 'f-panel s-line', x: 30, y, width: 270, height: 50, rx: 8, 'stroke-width': 1 }, stg);
      mk('text', { class: 'lb-s', x: 44, y: y + 18, 'dominant-baseline': 'central' }, stg).textContent = t;
      mk('text', { class: 'lb-xs' + (on ? ' tc-gold' : ''), x: 44, y: y + 36, 'dominant-baseline': 'central' }, stg).textContent = s;
      if (i < 3) { mk('line', { class: 's-ink3', x1: 165, y1: y - 2, x2: 165, y2: y - 14, 'stroke-width': 1.5 }, stg); mk('path', { class: 's-ink3', d: `M160 ${y - 10} L165 ${y - 16} L170 ${y - 10}`, fill: 'none', 'stroke-width': 1.5 }, stg); }
    });
    hl.setAttribute('y', YS[0] - 3);
    let demo = !reduceMotion, T = 0, drawn = -1, lastC = -1;
    sl.addEventListener('input', () => { demo = false; });
    const build = (cells) => {
      while (grid.firstChild) grid.removeChild(grid.firstChild);
      const show = Math.min(cells, 256), c = Math.max(1, Math.ceil(Math.sqrt(show))), pitch = 240 / c, sz = pitch * 0.84;
      for (let k = 0; k < show; k++) {
        const i = k % c, j = Math.floor(k / c), x = 364 + i * pitch + (pitch - sz) / 2, y = 44 + j * pitch + (pitch - sz) / 2;
        mk('rect', { class: 'f-violet-soft s-violet', x: x.toFixed(1), y: y.toFixed(1), width: sz.toFixed(1), height: sz.toFixed(1), rx: Math.min(4, sz / 6).toFixed(1), 'stroke-width': 1 }, grid);
        if (pitch >= 20) for (let q = 0; q < 4; q++) mk('circle', { class: 'f-violet', cx: (x + sz * (q % 2 ? 0.7 : 0.3)).toFixed(1), cy: (y + sz * (q < 2 ? 0.3 : 0.7)).toFixed(1), r: Math.min(6, sz * 0.09).toFixed(1) }, grid);
      }
      return show;
    };
    const side = N => { const um = Math.sqrt(N) * 10; return um < 1000 ? Math.round(um) + ' µm' : um < 10000 ? (um / 1000).toFixed(1) + ' mm' : (um / 10000).toFixed(1) + ' cm'; };
    return {
      step(dt) { T += dt; if (demo) { const u = (T % 15) / 12; sl.value = Math.min(1, u).toFixed(3); } },
      draw() {
        const s = Number(sl.value), N = Math.max(4, Math.round(4 * Math.pow(250000, s) / 4) * 4), cells = N / 4;
        const show = Math.min(cells, 256);
        if (show !== drawn) drawn = build(cells);
        op(hl, 0.55 + 0.45 * Math.abs(Math.sin(T * 1.6)));
        setText(r1, fmt(N) + ' qubits at 10 µm each fill a square ' + side(N) + ' on a side.');
        setText(r2, cells > 256 ? 'The drawing shows 256 of ' + fmt(cells) + ' unit cells.' : 'Each square is a unit cell of four qubits.');
        out.textContent = fmt(N);
      }
    };
  });

  /* fig-17: six kinds compared */
  addAnim('fig-17', () => {
    const gS = $('t17-sc'), gI = $('t17-ion'), gN = $('t17-na'), gP = $('t17-ph'), gSi = $('t17-si'), gT = $('t17-tp');
    const spring = (ax, ay, bx, by, zig, amp) => {
      const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
      const lead = Math.min(8, L / 4), seg = (L - 2 * lead) / zig;
      let d = 'M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' L' + (ax + ux * lead).toFixed(1) + ' ' + (ay + uy * lead).toFixed(1);
      for (let i = 1; i < zig; i++) { const t = lead + seg * i, sg = i % 2 ? 1 : -1; d += ' L' + (ax + ux * t + nx * amp * sg).toFixed(1) + ' ' + (ay + uy * t + ny * amp * sg).toFixed(1); }
      return d + ' L' + (bx - ux * lead).toFixed(1) + ' ' + (by - uy * lead).toFixed(1) + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1);
    };
    const spinArrow = (ln, tp, cx, cy, L, th) => { const x = cx + L * Math.sin(th), y = cy + L * Math.cos(th); line(ln, cx, cy, x, y); if (tp) pos(tp, x, y); };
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
    [[117, 40, 'P'], [161, 28, 'B'], [193, 40, 'P']].forEach(([x, w, l]) => {
      mk('rect', { class: 'f-metal s-ink3', x, y: 396, width: w, height: 16, rx: 2, 'stroke-width': 1 }, gSi);
      mk('text', { class: 'lb-xs on-metal', x: x + w / 2, y: 404, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gSi).textContent = l;
    });
    mk('text', { class: 'lb-xs', x: 246, y: 404, 'dominant-baseline': 'central' }, gSi).textContent = 'gates';
    mk('text', { class: 'lb-xs', x: 246, y: 436, 'dominant-baseline': 'central' }, gSi).textContent = 'electrons';
    const sbar = mk('rect', { class: 'f-violet', x: 161, y: 414, width: 28, height: 38, opacity: 0 }, gSi);
    const cl = [137, 213].map(x => mk('ellipse', { class: 'f-ice', cx: x, cy: 436, rx: 20, ry: 11, opacity: 0.3 }, gSi));
    mk('circle', { class: 'f-ice', cx: 137, cy: 436, r: 7 }, gSi); mk('circle', { class: 'f-ice', cx: 213, cy: 436, r: 7 }, gSi);
    const sa = [0, 1].map(() => mk('line', { class: 's-violet', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, gSi));
    const stp = [0, 1].map(() => mk('circle', { class: 'f-violet', r: 3.2 }, gSi));
    // topological: two H-shaped qubits that share a quantum dot
    const HC = [[452, 426], [558, 426]], hx = 16, hy = 22, ttips = [];
    HC.forEach(([cx, cy]) => {
      mk('line', { class: 's-violet', x1: cx - hx, y1: cy - hy, x2: cx - hx, y2: cy + hy, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.4 }, gT);
      mk('line', { class: 's-violet', x1: cx + hx, y1: cy - hy, x2: cx + hx, y2: cy + hy, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.4 }, gT);
      mk('line', { class: 's-ink3', x1: cx - hx, y1: cy, x2: cx + hx, y2: cy, 'stroke-width': 3.5 }, gT);
    });
    const jl = mk('path', { class: 's-ice', d: `M${HC[0][0] + hx} ${HC[0][1] - hy} V${HC[0][1] - hy - 12} H${HC[1][0] - hx} V${HC[1][1] - hy}`, fill: 'none', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, gT);
    const jd = mk('circle', { class: 'f-ice-soft s-ice', cx: 505, cy: HC[0][1] - hy - 12, r: 6, 'stroke-width': 1.2 }, gT);
    HC.forEach(([cx, cy]) => [[cx - hx, cy - hy], [cx - hx, cy + hy], [cx + hx, cy - hy], [cx + hx, cy + hy]].forEach(([x, y]) => ttips.push(mk('circle', { class: 'f-violet', cx: x, cy: y, r: 4 }, gT))));
    const ans = mk('text', { class: 'lb-xs tc-ice', x: 596, y: HC[0][1] - hy - 12, 'dominant-baseline': 'central' }, gT);
    const R = mul(41);
    let T = 0, psi = 0, res = 'even', lastCyc = -1;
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
        const ph = (T % 4) / 4, who = ph < 0.5 ? 1 : 2, swl = Math.sin(Math.PI * ((ph % 0.5) / 0.5));
        const cx = NX[who];
        blk.setAttribute('cx', cx); halo.setAttribute('cx', cx); halo.setAttribute('r', (5 + 17 * swl).toFixed(1));
        op(blk, swl * 0.9); op(halo, 0.3 * swl);
        atoms.forEach((a, i) => a.setAttribute('r', i === who ? (5 + 3 * swl).toFixed(1) : 5));
        blkTxt.setAttribute('x', NX[who === 1 ? 2 : 1]); blkTxt.textContent = swl > 0.5 ? 'blocked' : ''; op(blkTxt, swl);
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
        cl.forEach((c, i) => { c.setAttribute('rx', on ? 30 : 20); c.setAttribute('cx', i ? (on ? 205 : 213) : (on ? 145 : 137)); });
        const PA = Math.pow(Math.cos(psi / 2), 2);
        spinArrow(sa[0], stp[0], 137, 436, 20, 2 * Math.asin(Math.sqrt(PA)));
        spinArrow(sa[1], stp[1], 213, 436, 20, 2 * Math.asin(Math.sqrt(1 - PA)));
        const cyc = Math.floor(T / 2.5), tc = T % 2.5;
        if (cyc !== lastCyc) { lastCyc = cyc; res = R() < 0.5 ? 'odd' : 'even'; }
        const litT = tc > 0.3 && tc < 1.9;
        op(jl, litT ? 1 : 0.3);
        jd.setAttribute('class', litT ? 'f-ice s-ice' : 'f-ice-soft s-ice');
        [2, 4].forEach(i => ttips[i].setAttribute('r', litT ? 5.5 : 4));
        setText(ans, tc > 1.1 && tc < 2.3 ? res : '');
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-0": {"steps": [[0, 0], [0, 13], [14, 20], [39, 64], [65, 78], [79, 84], [103, 128], [129, 142], [143, 148], [167, 192]], "careful": 1},
    "fig-1": {"steps": [[0, 0], [0, 92], [120, 175], [200, 360, 2]], "acts": [{"turn": "t1-v", "at": 201, "to": 206, "goal": 3.0}]},
    "fig-2": {"steps": [[0, 0], [0, 60], [60, 120], [120, 200], [200, 256], [256, 328]], "acts": [{"turn": "t2-v", "at": 121, "to": 132, "goal": 1.0}, {"press": "t2-cut", "at": 201}]},
    "fig-3": {"steps": [[0, 0], [0, 99], [107, 206], [214, 421, 2]], "acts": [{"press": "t3-k0", "at": 0}, {"press": "t3-k1", "at": 108}, {"press": "t3-k2", "at": 215}], "careful": 1},
    "fig-4": {"steps": [[0, 0], [23, 55], [55, 72], [104, 166], [223, 254]], "acts": [{"turn": "t4-v", "at": 223, "to": 238, "goal": 1.0}]},
    "fig-5": {"steps": [[2, 2], [5, 68], [84, 137], [163, 218]], "acts": [{"turn": "t5-v", "at": 0, "to": 2, "goal": 0.0}, {"turn": "t5-v", "at": 3, "to": 70, "goal": 1.6}, {"turn": "t5-v", "at": 81, "to": 140, "goal": 2.1}, {"turn": "t5-v", "at": 161, "to": 220, "goal": 2.9}]},
    "fig-6": {"steps": [[2, 2], [2, 80], [80, 160], [160, 220]], "acts": [{"turn": "t6-v", "at": 0, "to": 2, "goal": 0.1}, {"turn": "t6-v", "at": 3, "to": 62, "goal": 0.5}, {"turn": "t6-v", "at": 81, "to": 140, "goal": 0.9}]},
    "fig-7": {"steps": [[0, 0], [0, 160, 2], [160, 480, 3]], "acts": [{"press": "t7-m1", "at": 161}]},
    "fig-8": {"steps": [[0, 0], [44, 62], [62, 106], [106, 152], [152, 198]], "careful": 1},
    "fig-9": {"steps": [[0, 0], [0, 80], [80, 160], [160, 280]], "acts": [{"turn": "t9-v", "at": 161, "to": 180, "goal": 0.25}], "careful": 1},
    "fig-10": {"steps": [[0, 0], [1, 200, 2], [200, 440, 2]], "acts": [{"press": "t10-m0", "at": 0}, {"press": "t10-m1", "at": 201}]},
    "fig-11": {"steps": [[35, 35], [36, 55], [72, 91], [108, 127], [144, 235]], "careful": 1},
    "fig-12": {"steps": [[0, 0], [0, 44], [48, 92], [96, 140], [144, 188], [190, 192]]},
    "fig-13": {"steps": [[0, 0], [0, 100], [100, 168], [168, 236]], "acts": [{"turn": "t13-v", "at": 169, "to": 198, "goal": 0.1}]},
    "fig-14": {"steps": [[2, 2], [5, 68], [80, 88], [124, 177]], "acts": [{"press": "t14-m0", "at": 0}, {"turn": "t14-v", "at": 0, "to": 2, "goal": 0.6}, {"turn": "t14-v", "at": 3, "to": 70, "goal": 2.4}, {"press": "t14-m1", "at": 81}, {"turn": "t14-v", "at": 81, "to": 88, "goal": 1.3}, {"turn": "t14-v", "at": 121, "to": 180, "goal": 1.95}]},
    "fig-15": {"steps": [[0, 0], [0, 70], [70, 160], [160, 210], [210, 324]]},
    "fig-16": {"steps": [[2, 2], [2, 80], [80, 160]], "acts": [{"turn": "t16-v", "at": 0, "to": 2, "goal": 0.0}, {"turn": "t16-v", "at": 3, "to": 62, "goal": 0.35}, {"turn": "t16-v", "at": 81, "to": 148, "goal": 1.0}]},
    "fig-17": {"steps": [[0, 0], [0, 38], [38, 76], [76, 102], [102, 142], [142, 200], [200, 228]]}
  });
})();
