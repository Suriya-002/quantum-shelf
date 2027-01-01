// The drawings of the guide "How a photonic quantum computer works". Each one says how it moves on by a little time and how it is drawn.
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
  const gauss = () => { let a = 0, b = 0; while (a === 0) a = Drawings.random(); while (b === 0) b = Drawings.random(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
  const pressed = (btns, k) => btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k ? 'true' : 'false'));
  const spring = (ax, ay, bx, by, zig, amp) => {
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const lead = Math.min(8, L / 4), seg = (L - 2 * lead) / zig;
    let d = 'M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' L' + (ax + ux * lead).toFixed(1) + ' ' + (ay + uy * lead).toFixed(1);
    for (let i = 1; i < zig; i++) {
      const t = lead + seg * i, sg = i % 2 ? 1 : -1;
      d += ' L' + (ax + ux * t + nx * amp * sg).toFixed(1) + ' ' + (ay + uy * t + ny * amp * sg).toFixed(1);
    }
    return d + ' L' + (bx - ux * lead).toFixed(1) + ' ' + (by - uy * lead).toFixed(1) + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1);
  };
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const pct = (x, d) => (100 * x).toFixed(d || 0) + '%';
  const along = el => {
    const L = el.getTotalLength();
    return f => { const p = el.getPointAtLength(clamp(f, 0, 1) * L); return [p.x, p.y]; };
  };
  const pos = (el, x, y) => { el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1)); };
  const op = (el, v) => el.setAttribute('opacity', clamp(v, 0, 1).toFixed(3));
  /* fig-0: the whole machine */
  addAnim('fig-0', () => {
    const chip = $('p0-chip'), gph = $('p0-ph'), gsig = $('p0-sig'), ctl = $('p0-ctl'), pump = $('p0-pump'), ans = $('p0-ans'), st = $('p0-status');
    const LY = [110, 150, 190, 230], X0 = 296, X1 = 604;
    LY.forEach(y => mk('line', { class: 'wg-thin', x1: X0, y1: y, x2: X1, y2: y }, chip));
    [[380, 0, 1], [380, 2, 3], [480, 1, 2]].forEach(([x, a, b]) => mk('rect', { class: 'f-violet', x: x - 13, y: LY[a] - 9, width: 26, height: LY[b] - LY[a] + 18, rx: 8, opacity: 0.16 }, chip));
    const heat = [0, 2].map(i => {
      const r = mk('rect', { class: 'f-heat', x: 420, y: LY[i] - 6, width: 30, height: 12, rx: 3, opacity: 0.2 }, chip);
      mk('rect', { class: 's-heat', x: 420, y: LY[i] - 6, width: 30, height: 12, rx: 3, fill: 'none', 'stroke-width': 1 }, chip);
      return r;
    });
    const src = LY.map(y => {
      mk('rect', { class: 'f-gold-soft s-gold', x: 284, y: y - 7, width: 12, height: 14, rx: 3, 'stroke-width': 1 }, chip);
      return mk('rect', { class: 'f-gold', x: 284, y: y - 7, width: 12, height: 14, rx: 3, opacity: 0 }, chip);
    });
    const det = LY.map(y => {
      mk('rect', { class: 'f-sub', x: 604, y: y - 10, width: 16, height: 20, rx: 3 }, chip);
      return mk('rect', { class: 'f-gold', x: 604, y: y - 10, width: 16, height: 20, rx: 3, opacity: 0 }, chip);
    });
    mk('text', { class: 'lb-xs', x: 284, y: 252, 'dominant-baseline': 'central' }, chip).textContent = 'sources';
    mk('text', { class: 'lb-xs', x: 440, y: 252, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, chip).textContent = 'beam splitters and delays';
    mk('text', { class: 'lb-xs', x: 620, y: 252, 'text-anchor': 'end', 'dominant-baseline': 'central' }, chip).textContent = 'detectors';
    const fbAt = along($('p0-fb')), setAt = along($('p0-set'));
    const RD = 2.6, NR = 4;
    let T = 0, round = -1, ph = [], sigs = [], fl = [0, 0, 0, 0], sf = [0, 0, 0, 0], hf = 0, ctlOn = 0, fbSent = false;
    const laneY = (p, x) => {
      let y = LY[p.l0];
      if (x > 366) y = lerp(LY[p.l0], LY[p.l1], sm(clamp((x - 366) / 28, 0, 1)));
      if (x > 466) y = lerp(LY[p.l1], LY[p.l2], sm(clamp((x - 466) / 28, 0, 1)));
      return y;
    };
    return {
      step(dt) {
        T += dt;
        const r = Math.floor(T / RD);
        if (r !== round) {
          round = r; fbSent = false;
          let lanes = [0, 1, 2, 3].filter(() => Drawings.random() < 0.7);
          if (!lanes.length) lanes = [Math.floor(Drawings.random() * 4)];
          lanes.forEach(l => {
            const l1 = Drawings.random() < 0.5 ? (l ^ 1) : l;
            const l2 = (l1 === 1 || l1 === 2) && Drawings.random() < 0.5 ? 3 - l1 : l1;
            ph.push({ l0: l, l1, l2, f: 0, el: mk('circle', { r: 4.5, class: 'f-gold' }, gph) });
            sf[l] = 1;
          });
        }
        ph = ph.filter(p => {
          p.f += dt / 1.2;
          if (p.f >= 1) {
            fl[p.l2] = 1; p.el.remove();
            if (!fbSent) { fbSent = true; sigs.push({ k: 'fb', f: 0, el: mk('circle', { r: 3.5, class: 'f-ink2' }, gsig) }); }
            return false;
          }
          return true;
        });
        const born = [];
        sigs = sigs.filter(s => {
          s.f += dt / (s.k === 'fb' ? 0.6 : 0.5);
          if (s.f >= 1) {
            s.el.remove();
            if (s.k === 'fb') { ctlOn = 0.5; born.push({ k: 'set', f: 0, el: mk('circle', { r: 3.5, class: 'f-violet' }, gsig) }); }
            else hf = 1;
            return false;
          }
          return true;
        }).concat(born);
        for (let i = 0; i < 4; i++) { fl[i] = Math.max(0, fl[i] - dt * 2.2); sf[i] = Math.max(0, sf[i] - dt * 3); }
        hf = Math.max(0, hf - dt * 1.4); ctlOn -= dt;
      },
      draw() {
        const t = T - Math.max(round, 0) * RD, last = round % NR === NR - 1;
        pump.setAttribute('stroke-dashoffset', (-T * 40).toFixed(1));
        for (const p of ph) { const x = lerp(X0, X1, p.f); pos(p.el, x, laneY(p, x)); }
        for (const s of sigs) { const [x, y] = (s.k === 'fb' ? fbAt : setAt)(s.f); pos(s.el, x, y); }
        det.forEach((d, i) => op(d, fl[i]));
        src.forEach((d, i) => op(d, sf[i]));
        heat.forEach(h => op(h, 0.2 + 0.7 * hf));
        ctl.classList.toggle('on', ctlOn > 0);
        if (last && t > 1.9 && t < 2.55) { op(ans, 1); pos(ans, 105, lerp(206, 312, (t - 1.9) / 0.65)); } else op(ans, 0);
        st.textContent = t < 0.35 ? 'Laser pulses (purple) reach the sources, and some of them release a single photon (gold).'
          : t < 1.2 ? 'The photons race through beam splitters and delays. On a real chip the trip takes well under a nanosecond.'
          : t < 1.8 ? 'Each detector clicks when a photon arrives, and the clicks go to the control computer.'
          : last ? 'After many rounds like this, the record of clicks becomes the answer.'
          : 'The control computer changes the delays (orange) ahead of the next photons.';
      }
    };
  }, 0.5);

  /* fig-1: what a photon is */
  addAnim('fig-1', () => {
    const wave = $('p1-wave'), flash = $('p1-flash'), clicks = $('p1-clicks'), mkr = $('p1-mk'), sl = $('p1-wl'), out = $('p1-out');
    const r1 = $('p1-r1'), r2 = $('p1-r2'), r3 = $('p1-r3');
    const X0 = 40, X1 = 606, Y = 86, HALF = 54, CY = 2.7, TRAVEL = 2.2;
    const xOf = l => 60 + (l - 380) / 1220 * 560;
    const rgb = l => {
      let r = 0, g = 0, b = 0;
      if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
      else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
      const k = 0.82;
      return 'rgb(' + Math.round(255 * k * r) + ',' + Math.round(255 * k * g) + ',' + Math.round(255 * k * b) + ')';
    };
    const name = l => l < 450 ? 'violet' : l < 495 ? 'blue' : l < 570 ? 'green' : l < 590 ? 'yellow' : l < 620 ? 'orange' : 'red';
    let T = 0.9, n = 0, fl = 0;
    return {
      step(dt) {
        const u0 = (T % CY) / TRAVEL;
        T += dt;
        const u1 = (T % CY) / TRAVEL;
        if (u0 < 1 && (u1 >= 1 || u1 < u0)) { n++; fl = 1; }
        fl = Math.max(0, fl - dt * 2);
      },
      draw() {
        const l = Number(sl.value), u = (T % CY) / TRAVEL, k = 2 * Math.PI / (l / 60);
        if (u < 1) {
          const xc = lerp(X0 + HALF, X1 - 8, u);
          let d = '';
          for (let s = -HALF; s <= HALF + 0.01; s += 1) {
            const x = xc + s;
            if (x > X1) break;
            const e = Math.exp(-(s * s) / (HALF * HALF / 3));
            d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + (Y + 18 * e * Math.sin(k * s - T * 12)).toFixed(1);
          }
          wave.setAttribute('d', d);
        } else wave.setAttribute('d', '');
        wave.style.stroke = l <= 700 ? rgb(l) : '';
        op(flash, fl);
        clicks.textContent = n + (n === 1 ? ' click' : ' clicks');
        const x = xOf(l).toFixed(1);
        mkr.setAttribute('x1', x); mkr.setAttribute('x2', x);
        out.textContent = fmt(l) + ' nm';
        const E = 1239.84 / l;
        r1.textContent = fmt(l) + ' nm is ' + (l <= 700 ? 'visible ' + name(l) + ' light.' : 'infrared, invisible to the eye.');
        r2.textContent = 'Each photon carries ' + E.toFixed(2) + ' electronvolts of energy.';
        r3.textContent = l <= 700 ? 'Your eye needs several photons like this arriving together to notice a flash.'
          : l < 1000 ? 'Near-infrared, where many quantum dot sources give off their photons.'
          : l < 1500 ? 'Glass absorbs less of this infrared than of visible light.'
          : 'Telecom infrared. Optical fiber absorbs this color least of all.';
      }
    };
  });

  /* fig-2: making one photon at a time */
  addAnim('fig-2', () => {
    const gt = $('p2-top'), gb = $('p2-bot'), hf = $('p2-hf'), tc1 = $('p2-tc1'), tc2 = $('p2-tc2'), tmsg = $('p2-tmsg'), bc1 = $('p2-bc1'), bc2 = $('p2-bc2'), st = $('p2-status');
    const sigAt = along($('p2-sigP')), idlAt = along($('p2-idlP'));
    const LS = $('p2-sigP').getTotalLength(), LI = $('p2-idlP').getTotalLength();
    const dotGlow = mk('rect', { class: 'f-gold', x: 206, y: 244, width: 20, height: 20, rx: 4, opacity: 0 }, gb);
    const PER = 0.75;
    let T = 0, kTop = -1, kBot = -1, pulses = [], phs = [], nT = 0, nH = 0, nD = 0, nB = 0, nIn = 0, hFl = 0, msgT = 0, msg = '', glow = 0;
    return {
      step(dt) {
        T += dt;
        const k1 = Math.floor(T / PER);
        if (k1 !== kTop) {
          kTop = k1; nT++;
          const r = Drawings.random(), kind = r < 0.03 ? 2 : r < 0.26 ? 1 : 0;
          pulses.push({ y: 78, x0: 108, x1: 324, f: 0, kind, spawned: false, el: mk('circle', { r: 4, class: 'f-violet' }, gt) });
        }
        const k2 = Math.floor((T + PER / 2) / PER);
        if (k2 !== kBot) {
          kBot = k2; nB++;
          pulses.push({ y: 254, x0: 108, x1: 204, f: 0, kind: -1, spawned: false, el: mk('circle', { r: 4, class: 'f-violet' }, gb) });
        }
        pulses = pulses.filter(p => {
          p.f += dt / (p.kind === -1 ? 0.3 : 0.55);
          const x = lerp(p.x0, p.x1, p.f);
          if (p.kind > 0 && !p.spawned && x >= 244) {
            p.spawned = true;
            for (let j = 0; j < p.kind; j++) {
              phs.push({ at: sigAt, L: LS, f: -0.035 * j, kind: 's', el: mk('circle', { r: 4, class: 'f-gold' }, gt) });
              phs.push({ at: idlAt, L: LI, f: -0.07 * j, kind: 'i', dbl: p.kind === 2, last: j === p.kind - 1, el: mk('circle', { r: 4, class: 'f-gold' }, gt) });
            }
            if (p.kind === 2) nD++;
          }
          if (p.kind === -1 && p.f >= 1 && !p.spawned) {
            p.spawned = true; glow = 1;
            const ok = Drawings.random() < 0.75;
            if (ok) nIn++;
            const ang = (Drawings.random() < 0.5 ? -1 : 1) * (0.7 + Drawings.random() * 1.6);
            phs.push({ dot: true, ok, f: 0, ang, el: mk('circle', { r: 4, class: 'f-gold' }, gb) });
          }
          if (p.f >= 1) { p.el.remove(); return false; }
          return true;
        });
        phs = phs.filter(p => {
          if (p.dot) {
            p.f += dt / (p.ok ? 1.1 : 0.55);
            if (p.f >= 1) { p.el.remove(); return false; }
            return true;
          }
          p.f += dt * 380 / p.L;
          if (p.f >= 1) {
            p.el.remove();
            if (p.kind === 'i' && p.last) {
              hFl = 1; nH++;
              msg = p.dbl ? 'Two pairs at once' : 'Partner on its way';
              msgT = 1.3;
              st.textContent = p.dbl ? 'Two pairs appeared in one pulse, which would sneak an extra photon into the computer.'
                : 'A pair was born. The herald click announces that its partner is heading for the chip.';
            }
            return false;
          }
          return true;
        });
        hFl = Math.max(0, hFl - dt * 2); msgT -= dt; glow = Math.max(0, glow - dt * 3);
      },
      draw() {
        for (const p of pulses) pos(p.el, lerp(p.x0, p.x1, clamp(p.f, 0, 1)), p.y);
        for (const p of phs) {
          if (p.dot) {
            if (p.ok) { pos(p.el, lerp(226, 640, p.f), 254); op(p.el, 1); p.el.setAttribute('class', 'f-gold'); }
            else { const d = 70 * p.f; pos(p.el, 216 + d * Math.cos(p.ang), 254 + d * Math.sin(p.ang)); op(p.el, 1 - p.f); p.el.setAttribute('class', 'f-heat'); }
          } else { const [x, y] = p.at(Math.max(0, p.f)); pos(p.el, x, y); op(p.el, p.f < 0 ? 0 : 1); }
        }
        op(hf, hFl); op(dotGlow, glow * 0.9);
        tc1.textContent = 'Pulses so far: ' + fmt(nT);
        tc2.textContent = 'Heralded photons: ' + fmt(nH) + (nT ? ' (' + pct(nH / nT) + ')' : '');
        tmsg.textContent = msgT > 0 ? msg : '';
        tmsg.setAttribute('class', 'lb-s' + (msg.startsWith('Two') ? ' tc-heat' : ''));
        bc1.textContent = 'Pulses so far: ' + fmt(nB);
        bc2.textContent = 'Photons into the waveguide: ' + fmt(nIn) + (nB ? ' (' + pct(nIn / nB) + ')' : '');
        if (!st.textContent) st.textContent = 'Most pulses make no pair at all. Watch for a herald click.';
      }
    };
  }, 1.2);

  /* fig-3: wires for light */
  addAnim('fig-3', () => {
    const gRay = $('p3-ray'), gLeak = $('p3-leaks'), dot = $('p3-ph'), m1 = $('p3-msg'), m2 = $('p3-msg2'), sl = $('p3-a'), out = $('p3-out');
    const Y0 = 104, Y1 = 144, X0 = 40, X1 = 640, n1 = 2.0, n2 = 1.45;
    const refl = a => {
      const ti = (90 - a) * Math.PI / 180, s = n1 / n2 * Math.sin(ti);
      if (s >= 1) return 1;
      const tt = Math.asin(s), ci = Math.cos(ti), ct = Math.cos(tt);
      const rs = ((n1 * ci - n2 * ct) / (n1 * ci + n2 * ct)) ** 2, rp = ((n1 * ct - n2 * ci) / (n1 * ct + n2 * ci)) ** 2;
      return (rs + rp) / 2;
    };
    let A = -1, pts = [], cum = [], R = 1, leaks = [], ph = null, pause = 0, nb = 0;
    function build(a) {
      A = a; R = refl(a);
      gRay.textContent = ''; gLeak.textContent = '';
      const tn = Math.tan(a * Math.PI / 180), dx = (Y1 - Y0) / tn;
      pts = [[X0, (Y0 + Y1) / 2]];
      let x = X0 + (Y1 - Y0) / 2 / tn, y = Y0;
      while (x < X1) { pts.push([x, y]); x += dx; y = y === Y0 ? Y1 : Y0; }
      const [px, py] = pts[pts.length - 1], f = (X1 - px) / dx;
      pts.push([X1, lerp(py, py === Y0 ? Y1 : Y0, f)]);
      cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      nb = pts.length - 2;
      leaks = [];
      const ti = (90 - a) * Math.PI / 180, s = n1 / n2 * Math.sin(ti), tt = s < 1 ? Math.asin(s) : 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const I = Math.pow(R, i);
        mk('line', { class: 's-gold', x1: pts[i][0], y1: pts[i][1], x2: pts[i + 1][0], y2: pts[i + 1][1], 'stroke-width': 2, opacity: Math.max(0.06, 0.85 * I).toFixed(3) }, gRay);
        if (i >= 1 && R < 1) {
          const [bx, by] = pts[i], up = by === Y0, ey = up ? 40 : 208, ex = bx + Math.abs(ey - by) * Math.tan(tt);
          const ln = mk('line', { class: 's-heat', x1: bx, y1: by, x2: Math.min(ex, 640), y2: ey, 'stroke-width': 2, opacity: Math.max(0.05, 0.85 * Math.pow(R, i - 1) * (1 - R)).toFixed(3) }, gLeak);
          leaks.push({ bx, by, ex: Math.min(ex, 640), ey, ln });
        }
      }
      ph = null; pause = 0.3;
    }
    const at = d => {
      let i = 1;
      while (i < cum.length - 1 && cum[i] < d) i++;
      const f = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1);
      return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f), i - 1];
    };
    build(Number(sl.value));
    return {
      step(dt) {
        if (pause > 0) { pause -= dt; if (pause <= 0) ph = { d: 0, seg: 0, esc: null, e: 0 }; return; }
        if (!ph) { ph = { d: 0, seg: 0, esc: null, e: 0 }; }
        if (ph.esc) { ph.e += dt / 0.45; if (ph.e >= 1) { ph = null; pause = 0.5; } return; }
        ph.d += dt * 260;
        const [, , seg] = at(ph.d);
        if (seg > ph.seg) {
          ph.seg = seg;
          if (R < 1 && Drawings.random() > R) { const lk = leaks[seg - 1]; if (lk) { ph.esc = lk; ph.e = 0; return; } }
        }
        if (ph.d >= cum[cum.length - 1]) { ph = null; pause = 0.5; }
      },
      draw() {
        const a = Number(sl.value);
        if (a !== A) build(a);
        out.textContent = a + '°';
        if (!ph) op(dot, 0);
        else if (ph.esc) { const lk = ph.esc; pos(dot, lerp(lk.bx, lk.ex, ph.e), lerp(lk.by, lk.ey, ph.e)); op(dot, 1 - ph.e * 0.8); dot.setAttribute('class', 'f-heat'); }
        else { const [x, y] = at(ph.d); pos(dot, x, y); op(dot, 1); dot.setAttribute('class', 'f-gold'); }
        if (R >= 1) {
          m1.textContent = a + '° is shallow enough, so the edge reflects all of the light.';
          m2.textContent = 'Below about 43.5°, light stays trapped however far it travels.';
        } else {
          m1.textContent = a + '° is too steep, so ' + pct(1 - R) + ' of the light leaks out at each bounce.';
          const left = Math.pow(R, Math.max(1, nb));
          m2.textContent = 'After ' + nb + (nb === 1 ? ' bounce' : ' bounces') + ', ' + (left < 0.001 ? 'almost none' : pct(left, left < 0.1 ? 1 : 0)) + ' of the light is left.';
        }
      }
    };
  });

  /* fig-4: three ways to store a qubit in light */
  addAnim('fig-4', () => {
    const d0 = $('p4-d0'), h0 = $('p4-h0'), d1 = $('p4-d1'), h1 = $('p4-h1'), pol = $('p4-pol'), pd = $('p4-pd'), t0 = $('p4-t0'), t1 = $('p4-t1'), st = $('p4-status');
    const btns = [$('p4-b0'), $('p4-b1'), $('p4-bs')];
    let sel = -1, T = 0;
    btns.forEach((b, i) => b.addEventListener('click', () => { sel = i; pressed(btns, i); }));
    const bump = (x0, w, h) => {
      let d = 'M' + x0 + ' 150';
      for (let i = 0; i <= 30; i++) { const x = x0 + w * i / 30, u = (i / 30 - 0.5) * 4.4; d += ' L' + x.toFixed(1) + ' ' + (150 - h * Math.exp(-u * u)).toFixed(1); }
      return d + ' Z';
    };
    return {
      step(dt) { T += dt; },
      draw() {
        const k = sel < 0 ? Math.floor(T / 2.8) % 3 : sel;
        const x = 52 + ((T * 55) % 136);
        pos(d0, x, 80); pos(h0, x, 80); pos(d1, x, 150); pos(h1, x, 150);
        op(d0, k === 0 ? 1 : k === 2 ? 0.6 : 0); op(h0, k === 0 ? 0.3 : k === 2 ? 0.22 : 0);
        op(d1, k === 1 ? 1 : k === 2 ? 0.6 : 0); op(h1, k === 1 ? 0.3 : k === 2 ? 0.22 : 0);
        const ang = (k === 0 ? 0 : k === 1 ? 90 : 45) * Math.PI / 180, ux = Math.cos(ang), uy = -Math.sin(ang), w = 30 * Math.sin(T * 7);
        pol.setAttribute('x1', (340 - 30 * ux).toFixed(1)); pol.setAttribute('y1', (108 - 30 * uy).toFixed(1));
        pol.setAttribute('x2', (340 + 30 * ux).toFixed(1)); pol.setAttribute('y2', (108 + 30 * uy).toFixed(1));
        pos(pd, 340 + w * ux, 108 + w * uy);
        const pulse = 0.94 + 0.06 * Math.sin(T * 4);
        const H0 = k === 0 ? 62 : k === 2 ? 44 : 0, H1 = k === 1 ? 62 : k === 2 ? 44 : 0;
        t0.setAttribute('d', H0 ? bump(492, 56, H0 * pulse) : '');
        t1.setAttribute('d', H1 ? bump(572, 56, H1 * pulse) : '');
        st.textContent = k === 0 ? 'State 0. Each panel shows the same 0 in its own way.'
          : k === 1 ? 'State 1. In every panel the photon has moved to the other option.'
          : 'A 50/50 superposition. In each panel the photon is spread evenly across both options.';
      }
    };
  });

  /* fig-5: a beam splitter */
  addAnim('fig-5', () => {
    const topAt = along($('p5-top')), botAt = along($('p5-bot'));
    const g = $('p5-ph'), f0 = $('p5-f0'), f1 = $('p5-f1'), b0 = $('p5-b0'), b1 = $('p5-b1'), t0 = $('p5-t0'), t1 = $('p5-t1'), both = $('p5-both'), st = $('p5-status');
    const hA = mk('circle', { r: 11, class: 'f-gold', opacity: 0 }, g), dA = mk('circle', { r: 5, class: 'f-gold', opacity: 0 }, g);
    const hB = mk('circle', { r: 11, class: 'f-gold', opacity: 0 }, g), dB = mk('circle', { r: 5, class: 'f-gold', opacity: 0 }, g);
    const DUR = 1.7, CY = 2.1;
    let T = 0, cyc = -1, out = 0, done = false, n = [0, 0], fl = [0, 0];
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) { cyc = k; out = Drawings.random() < 0.5 ? 0 : 1; done = false; }
        if (!done && (T - k * CY) >= DUR) { done = true; n[out]++; fl[out] = 1; st.textContent = 'Photon ' + fmt(n[0] + n[1]) + ' went to the ' + (out ? 'bottom' : 'top') + ' detector. Only one ever clicks.'; }
        fl[0] = Math.max(0, fl[0] - dt * 1.8); fl[1] = Math.max(0, fl[1] - dt * 1.8);
      },
      draw() {
        const u = (T - Math.max(cyc, 0) * CY) / DUR;
        if (u < 1) {
          const [xa, ya] = topAt(u), [xb, yb] = botAt(u);
          const w = 0.5 * sm(clamp((xa - 250) / 60, 0, 1));
          pos(dA, xa, ya); pos(hA, xa, ya); pos(dB, xb, yb); pos(hB, xb, yb);
          op(dA, 1 - w); op(hA, 0.25 * (1 - w) + 0.05); op(dB, w * 1.6); op(hB, w * 0.45);
        } else { [dA, hA, dB, hB].forEach(e => op(e, 0)); }
        op(f0, fl[0]); op(f1, fl[1]);
        const tot = n[0] + n[1];
        b0.setAttribute('width', tot ? (380 * n[0] / tot).toFixed(1) : 0);
        b1.setAttribute('width', tot ? (380 * n[1] / tot).toFixed(1) : 0);
        t0.textContent = fmt(n[0]) + (tot ? ' (' + pct(n[0] / tot) + ')' : '');
        t1.textContent = fmt(n[1]) + (tot ? ' (' + pct(n[1] / tot) + ')' : '');
        both.textContent = 'Both detectors clicked for the same photon 0 times out of ' + fmt(tot) + '.';
        if (!tot) st.textContent = 'Watch the first photon arrive.';
      }
    };
  });

  /* fig-6: the Mach-Zehnder interferometer */
  addAnim('fig-6', () => {
    const topAt = along($('p6-top')), botAt = along($('p6-bot'));
    const g = $('p6-ph'), heat = $('p6-heat'), f0 = $('p6-f0'), f1 = $('p6-f1'), curve = $('p6-curve'), mkr = $('p6-mk');
    const b0 = $('p6-b0'), b1 = $('p6-b1'), t0 = $('p6-t0'), t1 = $('p6-t1'), arr = $('p6-arr'), tip = $('p6-tip'), sl = $('p6-d'), out = $('p6-out'), st = $('p6-status');
    let d = '';
    for (let i = 0; i <= 100; i++) { const x = i / 100, P = Math.cos(Math.PI * x) ** 2; d += (i ? 'L' : 'M') + (555 + 100 * x).toFixed(1) + ' ' + (170 - 110 * P).toFixed(1); }
    curve.setAttribute('d', d);
    const hA = mk('circle', { r: 11, class: 'f-gold', opacity: 0 }, g), dA = mk('circle', { r: 5, class: 'f-gold', opacity: 0 }, g);
    const hB = mk('circle', { r: 11, class: 'f-gold', opacity: 0 }, g), dB = mk('circle', { r: 5, class: 'f-gold', opacity: 0 }, g);
    const DUR = 1.9, CY = 2.3;
    let T = 0, cyc = -1, out0 = 0, done = false, n = [0, 0], fl = [0, 0];
    sl.addEventListener('input', () => { n = [0, 0]; });
    const P = () => Math.cos(Math.PI * Number(sl.value)) ** 2;
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) { cyc = k; out0 = Drawings.random() < P() ? 0 : 1; done = false; }
        if (!done && (T - k * CY) >= DUR) { done = true; n[out0]++; fl[out0] = 1; }
        fl[0] = Math.max(0, fl[0] - dt * 1.8); fl[1] = Math.max(0, fl[1] - dt * 1.8);
      },
      draw() {
        const dv = Number(sl.value), p = P(), u = (T - Math.max(cyc, 0) * CY) / DUR;
        if (u < 1) {
          const [xa, ya] = topAt(u), [xb, yb] = botAt(u);
          const s1 = 0.5 * sm(clamp((xa - 112) / 36, 0, 1));
          const s2 = sm(clamp((xa - 372) / 36, 0, 1));
          const wTop = lerp(1 - s1, p, s2), wBot = lerp(s1, 1 - p, s2);
          pos(dA, xa, ya); pos(hA, xa, ya); pos(dB, xb, yb); pos(hB, xb, yb);
          op(dA, wTop * 1.3); op(hA, wTop * 0.35); op(dB, wBot * 1.3); op(hB, wBot * 0.35);
        } else [dA, hA, dB, hB].forEach(e => op(e, 0));
        op(f0, fl[0]); op(f1, fl[1]);
        op(heat, 0.12 + 0.6 * dv);
        pos(mkr, 555 + 100 * dv, 170 - 110 * p);
        const tot = n[0] + n[1];
        b0.setAttribute('width', tot ? (250 * n[0] / tot).toFixed(1) : 0);
        b1.setAttribute('width', tot ? (250 * n[1] / tot).toFixed(1) : 0);
        t0.textContent = fmt(n[0]) + (tot ? ' (' + pct(n[0] / tot) + ')' : '');
        t1.textContent = fmt(n[1]) + (tot ? ' (' + pct(n[1] / tot) + ')' : '');
        const th = 2 * Math.PI * dv, tx = 605 + 30 * Math.sin(th), ty = 262 - 30 * Math.cos(th);
        arr.setAttribute('x2', tx.toFixed(1)); arr.setAttribute('y2', ty.toFixed(1)); pos(tip, tx, ty);
        out.textContent = dv.toFixed(2) + ' wave';
        st.textContent = 'With a delay of ' + dv.toFixed(2) + ' wave, the top detector should click ' + pct(p) + ' of the time.';
      }
    };
  });

  /* fig-7: detectors */
  addAnim('fig-7', () => {
    const hot = $('p7-hot'), spot = $('p7-spot'), ph = $('p7-ph'), trace = $('p7-trace'), click = $('p7-click'), d0 = $('p7-d0'), d1 = $('p7-d1'), rows = $('p7-rows'), shot = $('p7-shot'), st = $('p7-status');
    const SEG = [54, 74, 94, 114, 134, 154], CY = 2.6, HIT = 0.5;
    mk('text', { class: 'lb-xs', x: 430, y: 134, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, rows).textContent = 'top';
    mk('text', { class: 'lb-xs', x: 478, y: 134, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, rows).textContent = 'bottom';
    mk('text', { class: 'lb-xs', x: 520, y: 134, 'dominant-baseline': 'central' }, rows).textContent = 'what the machine records';
    const RW = [[1, 0, '0'], [0, 1, '1'], [0, 0, 'lost photon, flagged'], [1, 1, 'extra photon, flagged']];
    const hl = RW.map((r, i) => {
      const y = 160 + 26 * i;
      const h = mk('rect', { class: 'f-violet-soft', x: 410, y: y - 12, width: 254, height: 24, rx: 6, opacity: 0 }, rows);
      mk('circle', r[0] ? { class: 'f-gold', cx: 430, cy: y, r: 6 } : { class: 's-ink3', cx: 430, cy: y, r: 6, fill: 'none', 'stroke-width': 1.5 }, rows);
      mk('circle', r[1] ? { class: 'f-gold', cx: 478, cy: y, r: 6 } : { class: 's-ink3', cx: 478, cy: y, r: 6, fill: 'none', 'stroke-width': 1.5 }, rows);
      mk('text', { class: i < 2 ? 'lb-m' : 'lb-xs', x: 520, y, 'dominant-baseline': 'central' }, rows).textContent = r[2];
      return h;
    });
    const MSG = ['Top clicked, so the bit is 0.', 'Bottom clicked, so the bit is 1.', 'No click, so the photon was lost.', 'Both clicked, so something went wrong.'];
    let T = 0, cyc = -1, hx = 175, hy = 94, res = 0, nRun = 0;
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) {
          cyc = k; hy = SEG[Math.floor(Drawings.random() * SEG.length)]; hx = 96 + Drawings.random() * 158;
          const r = Drawings.random(); res = r < 0.47 ? 0 : r < 0.94 ? 1 : r < 0.99 ? 2 : 3; nRun++;
        }
      },
      draw() {
        const t = T - Math.max(cyc, 0) * CY;
        if (t < HIT) { op(ph, 1); pos(ph, hx, lerp(20, hy, sm(t / HIT))); } else op(ph, 0);
        const age = t - HIT;
        if (age >= 0) {
          spot.setAttribute('r', (10 * sm(clamp(age / 0.15, 0, 1))).toFixed(1)); pos(spot, hx, hy); op(spot, age < 0.35 ? 0.85 : 0.85 * (1 - (age - 0.35) / 0.6));
          hot.setAttribute('d', 'M' + (hx - 16).toFixed(1) + ' ' + hy + ' H' + (hx + 16).toFixed(1)); op(hot, age < 0.5 ? 0.9 : 0.9 * (1 - (age - 0.5) / 0.5));
        } else { op(spot, 0); op(hot, 0); }
        let d = '';
        const tEnd = Math.min(t, CY);
        for (let s = 0; s <= tEnd + 1e-6; s += CY / 107) {
          const a = s - HIT, v = a < 0 ? 0 : (1 - Math.exp(-a / 0.02)) * Math.exp(-a / 0.25);
          d += (d ? 'L' : 'M') + (68 + 214 * s / CY).toFixed(1) + ' ' + (258 - 44 * v).toFixed(1);
        }
        trace.setAttribute('d', d);
        op(click, age > 0.03 && age < 0.9 ? 1 : 0);
        const show = age >= 0;
        op(d0, show && (res === 0 || res === 3) ? (age < 0.9 ? 1 : 0.35) : 0);
        op(d1, show && (res === 1 || res === 3) ? (age < 0.9 ? 1 : 0.35) : 0);
        hl.forEach((h, i) => op(h, show && i === res ? 1 : 0));
        shot.textContent = show ? 'Run ' + fmt(nRun) + '. ' + MSG[res] : 'Run ' + fmt(nRun) + '. Waiting for the photon.';
        st.textContent = t < HIT ? 'A photon heads for the cold nanowire.'
          : age < 1.0 ? 'Its energy breaks the superconductivity in a tiny patch (orange), which pushes the current out and makes a voltage pulse.'
          : 'The wire cools back to superconducting within tens of nanoseconds, ready for the next photon.';
      }
    };
  });

  /* fig-8: Hong-Ou-Mandel */
  addAnim('fig-8', () => {
    const g = $('p8-ph'), f0 = $('p8-f0'), f1 = $('p8-f1'), n0 = $('p8-n0'), n1 = $('p8-n1'), c1 = $('p8-c1'), c2 = $('p8-c2'), curve = $('p8-curve'), mkr = $('p8-mk'), rd = $('p8-read'), sl = $('p8-g'), out = $('p8-out');
    const V = 0.995, Ps = x => 0.5 * (1 - V * Math.exp(-x * x));
    const X = x => 525 + x * 125 / 3, Y = p => 230 - 320 * p;
    let d = '';
    for (let i = 0; i <= 120; i++) { const x = -3 + 6 * i / 120; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(Ps(x)).toFixed(1); }
    curve.setAttribute('d', d);
    const mkP = () => ({ h: mk('circle', { r: 11, class: 'f-gold', opacity: 0.25 }, g), d: mk('circle', { r: 5, class: 'f-gold' }, g) });
    const A = mkP(), B = mkP();
    const BASE = 0.4, PRE = 0.7, POST = 0.45, LAG = 0.22, CY = 3.0;
    let T = 0, cyc = -1, gap = 0, outA = 0, outB = 1, cnt = [0, 0], got = { a: false, b: false }, fl = [0, 0], R = 0, Tg = 0, Sp = 0;
    sl.addEventListener('input', () => { R = 0; Tg = 0; Sp = 0; });
    const start = which => which === 'a' ? BASE : BASE + LAG * gap;
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) {
          cyc = k; gap = Number(sl.value);
          const split = Drawings.random() < Ps(gap), side = Drawings.random() < 0.5 ? 0 : 1;
          outA = side; outB = split ? 1 - side : side;
          cnt = [0, 0]; got = { a: false, b: false };
          R++; if (split) Sp++; else Tg++;
        }
        const t = T - k * CY;
        if (!got.a && t >= start('a') + PRE + POST) { got.a = true; cnt[outA]++; fl[outA] = 1; }
        if (!got.b && t >= start('b') + PRE + POST) { got.b = true; cnt[outB]++; fl[outB] = 1; }
        fl[0] = Math.max(0, fl[0] - dt * 1.2); fl[1] = Math.max(0, fl[1] - dt * 1.2);
      },
      draw() {
        const t = T - Math.max(cyc, 0) * CY, gv = Number(sl.value);
        const place = (P, which, y0, o) => {
          const u = t - start(which);
          let x, y, vis = 1;
          if (u < 0) { x = 40; y = y0; vis = 0; }
          else if (u < PRE) { const f = u / PRE; x = lerp(40, 190, f); y = lerp(y0, 150, f); }
          else if (u < PRE + POST) { const f = (u - PRE) / POST; x = lerp(190, 320, f); y = lerp(150, o ? 214 : 86, f); }
          else { x = 336; y = o ? 214 : 86; vis = 0; }
          pos(P.d, x, y); pos(P.h, x, y); op(P.d, vis); op(P.h, vis * 0.25);
        };
        place(A, 'a', 76, outA); place(B, 'b', 224, outB);
        op(f0, fl[0]); op(f1, fl[1]);
        n0.textContent = cnt[0] ? String(cnt[0]) : ''; n1.textContent = cnt[1] ? String(cnt[1]) : '';
        n0.setAttribute('class', 'lb-s ' + (fl[0] > 0.45 ? 'on-metal' : 'on-sub'));
        n1.setAttribute('class', 'lb-s ' + (fl[1] > 0.45 ? 'on-metal' : 'on-sub'));
        c1.textContent = 'Runs: ' + fmt(R) + '. Left together: ' + fmt(Tg) + '. Split up: ' + fmt(Sp) + '.';
        c2.textContent = 'Split share so far: ' + (R ? pct(Sp / R, 1) : '0%');
        pos(mkr, X(gv), Y(Ps(gv)));
        const gs = (gv < -0.04 ? '−' : gv > 0.04 ? '+' : '') + Math.abs(gv).toFixed(1);
        out.textContent = gs;
        rd.textContent = 'At a gap of ' + gs + ' they split ' + pct(Ps(gv), Ps(gv) < 0.01 ? 2 : 1) + ' of the time.';
      }
    };
  });

  /* fig-9: fusion */
  addAnim('fig-9', () => {
    const gl = $('p9-links'), gn = $('p9-nodes'), gp = $('p9-ph'), nw = $('p9-new'), box = $('p9-box'), xm = $('p9-x'), msg = $('p9-msg'), cnt = $('p9-cnt'), bt = $('p9-boost');
    const G1 = [[70, 110], [100, 80], [140, 120], [100, 150]], G2 = G1.map(([x, y]) => [680 - x, y]);
    const RING = [[0, 1], [1, 2], [2, 3], [3, 0]];
    const F1 = [196, 168], F2 = [484, 168], T1 = [322, 222], T2 = [358, 222];
    const links = [], nodes = [];
    [G1, G2].forEach(G => {
      RING.forEach(([a, b]) => links.push(mk('line', { class: 's-violet', x1: G[a][0], y1: G[a][1], x2: G[b][0], y2: G[b][1], 'stroke-width': 2 }, gl)));
      G.forEach(([x, y]) => nodes.push(mk('circle', { class: 'f-gold', cx: x, cy: y, r: 7 }, gn)));
    });
    const fl1 = mk('line', { class: 's-violet', 'stroke-width': 2 }, gl), fl2 = mk('line', { class: 's-violet', 'stroke-width': 2 }, gl);
    const p1 = mk('circle', { class: 'f-gold', r: 7 }, gp), p2 = mk('circle', { class: 'f-gold', r: 7 }, gp);
    const hp1 = mk('circle', { class: 'f-gold', r: 3.5, opacity: 0 }, gp), hp2 = mk('circle', { class: 'f-gold', r: 3.5, opacity: 0 }, gp);
    const CY = 3.6;
    let T = 0, cyc = -1, ok = false, boost = false, n = 0, s = 0, counted = false;
    bt.addEventListener('click', () => { boost = !boost; bt.setAttribute('aria-pressed', boost ? 'true' : 'false'); bt.textContent = 'Boosted fusion: ' + (boost ? 'on' : 'off'); n = 0; s = 0; });
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) { cyc = k; ok = Drawings.random() < (boost ? 0.75 : 0.5); counted = false; }
        if (!counted && T - k * CY >= 1.45) { counted = true; n++; if (ok) s++; }
      },
      draw() {
        const t = T - Math.max(cyc, 0) * CY;
        const fade = t < 0.4 ? t / 0.4 : t > 3.1 ? 1 - (t - 3.1) / 0.5 : 1;
        links.forEach(l => op(l, fade)); nodes.forEach(c => op(c, fade));
        const m = sm(clamp((t - 0.45) / 0.95, 0, 1));
        const a = [lerp(F1[0], T1[0], m), lerp(F1[1], T1[1], m)], b = [lerp(F2[0], T2[0], m), lerp(F2[1], T2[1], m)];
        const live = t < 1.45;
        pos(p1, a[0], a[1]); pos(p2, b[0], b[1]); op(p1, live ? fade : 0); op(p2, live ? fade : 0);
        fl1.setAttribute('x1', G1[2][0]); fl1.setAttribute('y1', G1[2][1]); fl1.setAttribute('x2', a[0].toFixed(1)); fl1.setAttribute('y2', a[1].toFixed(1));
        fl2.setAttribute('x1', G2[2][0]); fl2.setAttribute('y1', G2[2][1]); fl2.setAttribute('x2', b[0].toFixed(1)); fl2.setAttribute('y2', b[1].toFixed(1));
        op(fl1, live ? fade : 0); op(fl2, live ? fade : 0);
        const hm = sm(clamp((t - 0.9) / 0.5, 0, 1));
        pos(hp1, lerp(262, 300, hm), 238); pos(hp2, lerp(418, 380, hm), 238);
        op(hp1, boost && t > 0.85 && live ? 1 : 0); op(hp2, boost && t > 0.85 && live ? 1 : 0);
        box.classList.toggle('on', t >= 1.4 && t < 1.9);
        const after = t >= 1.55;
        op(nw, after && ok ? fade * sm(clamp((t - 1.55) / 0.5, 0, 1)) : 0);
        op(xm, after && !ok ? fade : 0);
        msg.textContent = t < 0.45 ? 'Two separate entangled groups, each sending one photon.'
          : t < 1.45 ? 'The two photons meet in the fusion and are detected.'
          : ok ? 'It worked. The two groups are now one entangled group.'
          : 'It failed, and the clicks say so. The groups stay apart.';
        msg.setAttribute('class', 'lb-s' + (after ? (ok ? ' tc-violet' : ' tc-heat') : ''));
        cnt.textContent = 'Attempts: ' + fmt(n) + '. Successes: ' + fmt(s) + (n ? ' (' + pct(s / n) + ')' : '') + '.';
      }
    };
  }, reduceMotion ? 2.0 : 0.2);

  /* fig-10: loss */
  addAnim('fig-10', () => {
    const gParts = $('p10-parts'), g = $('p10-ph'), f = $('p10-f'), r1 = $('p10-r1'), r2 = $('p10-r2'), r3 = $('p10-r3'), sl = $('p10-l'), out = $('p10-out');
    const PX = Array.from({ length: 10 }, (_, i) => 94 + i * 54);
    const pf = PX.map(x => {
      mk('rect', { class: 'f-violet-soft s-violet', x: x - 9, y: 89, width: 18, height: 22, rx: 4, 'stroke-width': 1 }, gParts);
      return mk('rect', { class: 'f-heat', x: x - 9, y: 89, width: 18, height: 22, rx: 4, opacity: 0 }, gParts);
    });
    let T = 0, acc = 0, ph = [], hist = [], fl = 0, pfl = PX.map(() => 0);
    sl.addEventListener('input', () => { hist = []; });
    return {
      step(dt) {
        T += dt; acc += dt;
        const l = Number(sl.value) / 100;
        while (acc >= 0.2) {
          acc -= 0.2;
          let lost = -1;
          for (let i = 0; i < 10; i++) if (Drawings.random() < l) { lost = i; break; }
          ph.push({ x: 60, lost, gone: 0, el: mk('circle', { r: 4.5, class: 'f-gold' }, g) });
        }
        ph = ph.filter(p => {
          if (p.gone > 0) { p.gone += dt / 0.45; if (p.gone >= 1) { p.el.remove(); return false; } return true; }
          p.x += dt * 240;
          if (p.lost >= 0 && p.x >= PX[p.lost]) { p.x = PX[p.lost]; p.gone = 0.001; pfl[p.lost] = 1; hist.push(0); return true; }
          if (p.x >= 604) { p.el.remove(); fl = 1; hist.push(1); return false; }
          return true;
        });
        if (hist.length > 200) hist.splice(0, hist.length - 200);
        fl = Math.max(0, fl - dt * 4); pfl = pfl.map(v => Math.max(0, v - dt * 2.5));
      },
      draw() {
        const lp = Number(sl.value), S = Math.pow(1 - lp / 100, 10);
        for (const p of ph) {
          if (p.gone > 0) { pos(p.el, p.x, 100 - 26 * p.gone); op(p.el, 1 - p.gone); p.el.setAttribute('class', 'f-heat'); }
          else pos(p.el, p.x, 100);
        }
        op(f, fl); pf.forEach((r, i) => op(r, pfl[i] * 0.9));
        out.textContent = lp.toFixed(1) + '%';
        r1.textContent = 'Each part loses ' + lp.toFixed(1) + '%, so ' + pct(S, 1) + ' of photons make it through all ten.';
        const H = hist.length, A = hist.reduce((a, b) => a + b, 0);
        r2.textContent = H ? 'Of the last ' + fmt(H) + ' photons here, ' + fmt(A) + ' arrived (' + pct(A / H) + ').' : 'Counting photons as they arrive.';
        r3.textContent = S >= 0.896 ? 'That fits inside the roughly 10% loss a fusion can afford.' : 'That loses more than the roughly 10% a fusion can afford.';
        r3.setAttribute('class', 'lb ' + (S >= 0.896 ? 'tc-green' : 'tc-heat'));
      }
    };
  }, 2.5);

  /* fig-11: one full run */
  addAnim('fig-11', () => {
    const g = $('p11-web'), sig = $('p11-sig'), ctl = $('p11-ctl'), cnt = $('p11-cnt'), st = $('p11-status');
    const dnAt = along($('p11-dn')), upAt = along($('p11-up'));
    const NY = [82, 124, 166, 208], SP = 50, V = 25, MX = 528;
    const gL = mk('g', {}, g), gN = mk('g', {}, g);
    let cols = [], sigs = [], T = 0, acc = 0, ticks = 0, made = 0, failed = 0, ctlOn = 0, lastFail = -9;
    function addCol(x, prefill) {
      const prev = cols[cols.length - 1];
      const c = { x, measured: 0, nodes: NY.map(y => mk('circle', { class: 'f-gold', cx: x, cy: y, r: 6 }, gN)), v: [], h: [], age: prefill ? 9 : 0 };
      for (let i = 0; i < NY.length - 1; i++) c.v.push(mk('line', { class: 's-violet', 'stroke-width': 2 }, gL));
      if (prev) NY.forEach((y, i) => {
        const ok = Drawings.random() < 0.8;
        if (prefill && !ok) return;
        c.h.push({ i, ok, born: T, el: mk('line', ok ? { class: 's-violet', 'stroke-width': 2 } : { class: 's-heat', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, gL) });
        if (!prefill) { if (ok) made++; else { failed++; lastFail = T; } }
      });
      c.prev = prev || null;
      cols.push(c);
    }
    for (let x = 510; x >= 60; x -= SP) addCol(x, true);
    return {
      step(dt) {
        T += dt; acc += dt;
        cols.forEach(c => { c.x += V * dt; c.age += dt; });
        if (acc >= SP / V) {
          acc -= SP / V; ticks++;
          addCol(cols.length ? cols[cols.length - 1].x - SP : 60, false);
        }
        cols.forEach(c => {
          if (!c.measured && c.x >= MX) { c.measured = 0.001; sigs.push({ k: 'dn', f: 0, el: mk('circle', { r: 3.5, class: 'f-ink2' }, sig) }); }
          if (c.measured > 0) c.measured += dt;
        });
        cols = cols.filter(c => {
          if (c.x > 668) { c.nodes.forEach(n => n.remove()); c.v.forEach(l => l.remove()); c.h.forEach(h => h.el.remove()); return false; }
          return true;
        });
        cols.forEach(c => { c.h = c.h.filter(h => { if (!h.ok && T - h.born > 1.2) { h.el.remove(); return false; } return true; }); });
        const born = [];
        sigs = sigs.filter(s => {
          s.f += dt / (s.k === 'dn' ? 0.6 : 0.45);
          if (s.f >= 1) { s.el.remove(); if (s.k === 'dn') { ctlOn = 0.35; born.push({ k: 'up', f: 0, el: mk('circle', { r: 3.5, class: 'f-violet' }, sig) }); } return false; }
          return true;
        }).concat(born);
        ctlOn -= dt;
      },
      draw() {
        cols.forEach(c => {
          const fadeIn = clamp(c.age / 0.6, 0, 1);
          const gone = c.measured > 0 ? clamp(c.measured / 0.5, 0, 1) : 0;
          c.nodes.forEach((n, i) => {
            n.setAttribute('cx', c.x.toFixed(1));
            n.setAttribute('r', (6 + (c.measured > 0 && c.measured < 0.25 ? 3 : 0)).toFixed(1));
            op(n, fadeIn * (1 - gone * 0.85));
          });
          c.v.forEach((l, i) => { l.setAttribute('x1', c.x.toFixed(1)); l.setAttribute('x2', c.x.toFixed(1)); l.setAttribute('y1', NY[i]); l.setAttribute('y2', NY[i + 1]); op(l, fadeIn * (1 - gone)); });
          c.h.forEach(h => {
            const px = c.prev ? c.prev.x : c.x - SP;
            h.el.setAttribute('x1', px.toFixed(1)); h.el.setAttribute('x2', c.x.toFixed(1)); h.el.setAttribute('y1', NY[h.i]); h.el.setAttribute('y2', NY[h.i]);
            const pg = c.prev && c.prev.measured > 0 ? clamp(c.prev.measured / 0.5, 0, 1) : 0;
            const fa = h.ok ? 1 : clamp(1 - (T - h.born) / 1.2, 0, 1);
            op(h.el, fadeIn * fa * (1 - pg));
          });
        });
        for (const s of sigs) { const [x, y] = (s.k === 'dn' ? dnAt : upAt)(s.f); pos(s.el, x, y); }
        ctl.classList.toggle('on', ctlOn > 0);
        const ph = (T % 6) / 6;
        st.textContent = T - lastFail < 1.4 ? 'A fusion failed (orange). The web has spare links, and the machine routes around the gap.'
          : ph < 0.34 ? 'On every tick a new column of entangled photons arrives on the left.'
          : ph < 0.67 ? 'Fusions stitch each new column onto the web built on the tick before.'
          : 'Detectors measure the oldest column, and the clicks set the next measurements.';
        cnt.textContent = 'Ticks: ' + fmt(ticks) + '. Fusion links made: ' + fmt(made) + '. Failed: ' + fmt(failed) + '.';
      }
    };
  });

  /* fig-12: measurement-based computing */
  addAnim('fig-12', () => {
    const gl = $('p12-links'), gs = $('p12-set'), gi = $('p12-info'), gn = $('p12-nodes'), glab = $('p12-lab');
    const ent = $('p12-ent'), entl = $('p12-entl'), aA = $('p12-aA'), tA = $('p12-tA'), aB = $('p12-aB'), tB = $('p12-tB'), msg = $('p12-msg'), cnt = $('p12-cnt');
    const CX = [90, 154, 218, 282, 346, 410, 474], RY = [110, 210], LINK = 3, NC = 6;
    const PROG = [[45, -30, 60, 30, -45, 30], [-60, 45, 30, -30, 60, -45]];
    const hl = RY.map(y => CX.slice(0, 6).map((x, c) => mk('line', { class: 's-violet', x1: x, y1: y, x2: CX[c + 1], y2: y, 'stroke-width': 2 }, gl)));
    const vl = mk('line', { class: 's-violet', x1: CX[LINK], y1: RY[0], x2: CX[LINK], y2: RY[1], 'stroke-width': 2 }, gl);
    const nodes = RY.map(y => CX.map(x => mk('circle', { class: 'f-gold', cx: x, cy: y, r: 10, 'stroke-width': 1.5 }, gn)));
    const setL = RY.map(() => CX.map(() => mk('line', { class: 's-violet', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0 }, gs)));
    const setT = RY.map((y, r) => CX.map(x => mk('text', { class: 'lb-xs', x, y: r ? 236 : 84, 'text-anchor': 'middle', 'dominant-baseline': 'central', opacity: 0 }, glab)));
    const outT = RY.map(y => CX.map(x => mk('text', { class: 'lb-xs', x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', opacity: 0 }, glab)));
    const ring = RY.map(y => mk('circle', { class: 's-violet', cx: CX[0], cy: y, r: 15, fill: 'none', 'stroke-width': 2.5, opacity: 0 }, gi));
    const BUILD = 1.4, STEP = 1.7, READ = 1.9, HOLD = 0.9, CY = BUILD + NC * STEP + READ + HOLD;
    let T = 0, cyc = -1, out = [[], []];
    const sign = (r, c) => (c > 0 && out[r][c - 1]) ? -1 : 1;
    const label = (r, c) => { const v = sign(r, c) * PROG[r][c]; return (v > 0 ? '+' : '−') + Math.abs(v) + '°'; };
    const arrow = (a, tp, cy, deg) => { const th = deg * Math.PI / 180, x = 610 + 22 * Math.sin(th), y = cy - 22 * Math.cos(th); a.setAttribute('x2', x.toFixed(1)); a.setAttribute('y2', y.toFixed(1)); pos(tp, x, y); };
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) { cyc = k; out = [0, 1].map(() => CX.map(() => Drawings.random() < 0.5 ? 1 : 0)); }
      },
      draw() {
        const t = T - Math.max(cyc, 0) * CY;
        const tc = t - BUILD, k = Math.floor(tc / STEP), u = tc / STEP - k;
        const inRead = tc >= NC * STEP, readU = (tc - NC * STEP) / READ;
        const fade = t > CY - HOLD ? 1 - (t - (CY - HOLD)) / HOLD : 1;
        let zeros = 0, ones = 0;
        const measured = (c) => tc >= 0 && (c < k || (c === k && u >= 0.45) || (c < NC && inRead) || (c === NC && inRead && readU >= 0.3));
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < CX.length; c++) {
            const born = clamp((t - 0.16 * c) / 0.4, 0, 1);
            const m = measured(c), n = nodes[r][c];
            const flash = tc >= 0 && ((c === k && !inRead && u >= 0.32 && u < 0.45) || (c === NC && inRead && readU >= 0.2 && readU < 0.3));
            n.setAttribute('class', m ? 'f-surface s-ink3' : 'f-gold');
            n.setAttribute('r', flash ? 12.5 : 10);
            n.setAttribute('stroke-dasharray', m ? '3 2' : 'none');
            op(n, born * fade);
            if (c < NC) {
              const showSet = tc >= 0 && !inRead && c === k && u < 0.45;
              const L = setL[r][c], th = sign(r, c) * PROG[r][c] * Math.PI / 180;
              L.setAttribute('x1', (CX[c] + 13 * Math.sin(th)).toFixed(1)); L.setAttribute('y1', (RY[r] - 13 * Math.cos(th)).toFixed(1));
              L.setAttribute('x2', (CX[c] - 13 * Math.sin(th)).toFixed(1)); L.setAttribute('y2', (RY[r] + 13 * Math.cos(th)).toFixed(1));
              op(L, showSet ? clamp(u / 0.15, 0, 1) * fade : 0);
              const st = setT[r][c];
              st.textContent = label(r, c);
              st.setAttribute('class', 'lb-xs' + (sign(r, c) < 0 ? ' tc-heat' : ''));
              op(st, (tc >= 0 && (c < k || inRead || (c === k && u >= 0.05))) ? fade : 0);
              hl[r][c] && op(hl[r][c], born * fade * (measured(c) ? 0.12 : 1));
            }
            const ot = outT[r][c];
            ot.textContent = String(out[r][c]);
            ot.setAttribute('class', 'lb-xs' + (out[r][c] && c < NC ? ' tc-heat' : ''));
            op(ot, m ? fade : 0);
            if (m && c < NC) { if (out[r][c]) ones++; else zeros++; }
          }
          let pos0 = 0;
          if (tc >= 0) pos0 = inRead ? NC : k + sm(clamp((u - 0.5) / 0.35, 0, 1));
          const x = lerp(CX[Math.min(NC, Math.floor(pos0))], CX[Math.min(NC, Math.ceil(pos0))], pos0 - Math.floor(pos0));
          pos(ring[r], x, RY[r]);
          op(ring[r], t > BUILD * 0.7 && !(inRead && readU >= 0.3) ? fade : 0);
          let deg = 0;
          for (let c = 0; c < NC; c++) {
            if (tc < 0) break;
            if (c < k || inRead) deg += PROG[r][c];
            else if (c === k) deg += PROG[r][c] * sm(clamp((u - 0.5) / 0.35, 0, 1));
          }
          arrow(r ? aB : aA, r ? tB : tA, RY[r], deg);
        }
        op(vl, clamp((t - 0.8) / 0.4, 0, 1) * fade * (measured(LINK) ? 0.12 : 1));
        const entOn = tc >= 0 && (k > LINK || inRead || (k === LINK && u >= 0.55));
        op(ent, entOn ? fade : 0); op(entl, entOn ? fade : 0);
        if (t < BUILD) msg.textContent = 'First, photons are tied into a web. Each line is entanglement.';
        else if (inRead) msg.textContent = readU < 0.3 ? 'Reading the last photons gives the answer.' : 'Reading the last photons gives the answer, here A = ' + out[0][NC] + ' and B = ' + out[1][NC] + '.';
        else if (u < 0.45) msg.textContent = (k > 0 && (out[0][k - 1] || out[1][k - 1])) ? 'Column ' + (k + 1) + '. A result of 1 just before means this setting is reversed (orange).' : 'Column ' + (k + 1) + '. The control computer sets how each photon will be measured.';
        else msg.textContent = k === LINK ? 'Measuring across the link makes a two-qubit gate, so A and B are now entangled.' : 'Measuring passes each qubit to the next photon, turned by the setting.';
        cnt.textContent = 'Random results so far this run: ' + zeros + (zeros === 1 ? ' zero' : ' zeros') + ' and ' + ones + (ones === 1 ? ' one' : ' ones') + '.';
      }
    };
  }, reduceMotion ? 7.2 : 0.2);

  /* fig-13: multiplexing */
  addAnim('fig-13', () => {
    const gt = $('p13-tree'), gs = $('p13-src'), gp = $('p13-ph'), f = $('p13-f'), tal = $('p13-tal'), ax = $('p13-ax');
    const cA = $('p13-cA'), cB = $('p13-cB'), mA = $('p13-mA'), mB = $('p13-mB'), rd = $('p13-rd');
    const btns = [$('p13-n1'), $('p13-n4'), $('p13-n16')], NS_ = [1, 4, 16];
    const P = 0.05, SW = 0.02, TICK = 0.6;
    const X = n => 430 + Math.log2(n) / 8 * 220, Y = p => 220 - 170 * p;
    const fA = n => 1 - Math.pow(1 - P, n), fB = n => fA(n) * Math.pow(1 - SW, Math.log2(n));
    let dA = '', dB = '';
    for (let i = 0; i <= 160; i++) { const n = Math.pow(2, 8 * i / 160); dA += (i ? 'L' : 'M') + X(n).toFixed(1) + ' ' + Y(fA(n)).toFixed(1); dB += (i ? 'L' : 'M') + X(n).toFixed(1) + ' ' + Y(fB(n)).toFixed(1); }
    cA.setAttribute('d', dA); cB.setAttribute('d', dB);
    [1, 4, 16, 64, 256].forEach(n => {
      mk('line', { class: 's-ink3', x1: X(n), y1: 220, x2: X(n), y2: 226, 'stroke-width': 1 }, ax);
      mk('text', { class: 'lb-m', x: X(n), y: 236, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, ax).textContent = n;
    });
    let N = 16, src = [], edges = [], sw = [], T = 0, k = -1, ticks = 0, got = 0, ph = null, path = null, fl = 0;
    function build(n) {
      N = n; gt.textContent = ''; gs.textContent = ''; gp.textContent = ''; ph = null; path = null; ticks = 0; got = 0;
      const L = Math.log2(n), sp = n === 16 ? 14 : n === 4 ? 56 : 0;
      const ys = Array.from({ length: n }, (_, i) => 160 + (i - (n - 1) / 2) * sp);
      src = ys.map(y => ({ y, fl: 0, ring: mk('circle', { class: 's-ice', cx: 60, cy: y, r: n === 16 ? 5 : 7, fill: 'none', 'stroke-width': 2 }, gs), glow: mk('circle', { class: 'f-gold', cx: 60, cy: y, r: n === 16 ? 5 : 7, opacity: 0 }, gs) }));
      const lv = [ys.map((y, i) => ({ x: 60 + (n === 16 ? 5 : 7), y, i }))];
      edges = []; sw = [];
      for (let l = 1; l <= L; l++) {
        const xs = 60 + l * 250 / L, prev = lv[l - 1], cur = [];
        for (let j = 0; j < prev.length; j += 2) {
          const y = (prev[j].y + prev[j + 1].y) / 2, node = { x: xs, y, kids: [prev[j], prev[j + 1]] };
          [prev[j], prev[j + 1]].forEach(c => { c.edge = mk('line', { class: 'wg-thin', x1: c.x, y1: c.y, x2: xs, y2: y }, gt); c.parent = node; });
          cur.push(node);
        }
        lv.push(cur);
      }
      const top = lv[lv.length - 1][0];
      top.edge = mk('line', { class: 'wg-thin', x1: top.x, y1: top.y, x2: 330, y2: 160 }, gt);
      lv.slice(1).forEach(row => row.forEach(nd => { nd.box = mk('rect', { class: 'f-panel s-ink3', x: nd.x - 5, y: nd.y - 5, width: 10, height: 10, rx: 2, 'stroke-width': 1.2 }, gt); sw.push(nd); }));
      src.forEach((s, i) => { s.leaf = lv[0][i]; });
      pressed(btns, NS_.indexOf(n));
    }
    btns.forEach((b, i) => b.addEventListener('click', () => build(NS_[i])));
    build(16);
    const pathOf = leaf => { const pts = [[leaf.x, leaf.y]], eds = [leaf.edge], nds = []; let c = leaf; while (c.parent) { c = c.parent; pts.push([c.x, c.y]); eds.push(c.edge); nds.push(c); } pts.push([330, 160], [367, 160]); return { pts, eds, nds }; };
    return {
      step(dt) {
        T += dt;
        const kk = Math.floor(T / TICK);
        if (kk !== k) {
          k = kk; ticks++;
          const fired = src.filter(() => Drawings.random() < P);
          fired.forEach(s => { s.fl = 1; });
          if (path) { path.eds.forEach(e => e && e.setAttribute('class', 'wg-thin')); path.nds.forEach(n => n.box.setAttribute('class', 'f-panel s-ink3')); }
          path = null;
          if (fired.length) {
            const s = fired[Math.floor(Drawings.random() * fired.length)];
            path = pathOf(s.leaf);
            path.eds.forEach(e => e && e.setAttribute('class', 's-violet'));
            path.eds.forEach(e => e && e.setAttribute('stroke-width', 2.5));
            path.nds.forEach(n => n.box.setAttribute('class', 'f-violet-soft s-violet'));
            let lost = -1;
            for (let i = 0; i < path.nds.length; i++) if (Drawings.random() < SW) { lost = i; break; }
            if (ph) ph.el.remove();
            ph = { f: 0, lost, el: mk('circle', { r: 4.5, class: 'f-gold' }, gp), gone: 0 };
          }
        }
        if (ph) {
          if (ph.gone > 0) { ph.gone += dt / 0.35; if (ph.gone >= 1) { ph.el.remove(); ph = null; } }
          else {
            ph.f += dt / 0.4;
            const seg = ph.f * (path.pts.length - 1);
            if (ph.lost >= 0 && seg >= ph.lost + 1) { ph.f = (ph.lost + 1) / (path.pts.length - 1); ph.gone = 0.001; }
            else if (ph.f >= 1) { ph.el.remove(); ph = null; got++; fl = 1; }
          }
        }
        src.forEach(s => { s.fl = Math.max(0, s.fl - dt * 3); });
        fl = Math.max(0, fl - dt * 3);
      },
      draw() {
        src.forEach(s => op(s.glow, s.fl));
        if (ph && path) {
          const seg = Math.min(ph.f * (path.pts.length - 1), path.pts.length - 1 - 1e-6), i = Math.floor(seg), fr = seg - i;
          const [x0, y0] = path.pts[i], [x1, y1] = path.pts[i + 1];
          pos(ph.el, lerp(x0, x1, fr), lerp(y0, y1, fr));
          if (ph.gone > 0) { ph.el.setAttribute('class', 'f-heat'); op(ph.el, 1 - ph.gone); ph.el.setAttribute('r', (4.5 + 6 * ph.gone).toFixed(1)); }
        }
        op(f, fl);
        pos(mA, X(N), Y(fA(N))); pos(mB, X(N), Y(fB(N)));
        tal.textContent = 'Ticks: ' + fmt(ticks) + '. Photon delivered on ' + fmt(got) + (ticks ? ' (' + pct(got / ticks) + ')' : '') + '.';
        rd.textContent = 'In theory, ' + N + (N === 1 ? ' source delivers' : ' sources deliver') + ' a photon on ' + pct(fA(N)) + ' of ticks, or ' + pct(fB(N)) + ' after switch losses.';
      }
    };
  });

  /* fig-14: error-correction threshold */
  addAnim('fig-14', () => {
    const grid = $('p14-grid'), th = $('p14-th'), thl = $('p14-thl'), hl = $('p14-hl'), hr = $('p14-hr'), mkr = $('p14-mk'), dots = $('p14-dots'), r1 = $('p14-r1'), r2 = $('p14-r2'), sl = $('p14-p'), out = $('p14-out');
    const bV = $('p14-vis'), bH = $('p14-hid');
    const C = [3, 5, 7, 9].map(d => $('p14-c' + d)), CLS = ['f-ink3', 'f-ice', 'f-violet', 'f-green'];
    const X = lp => 110 + (lp + 3) / 2.30103 * 490, Y = P => 40 + (-Math.log10(P)) * 26.25;
    [-2, -4, -6].forEach(e => mk('line', { class: 's-line', x1: 110, x2: 600, y1: Y(Math.pow(10, e)), y2: Y(Math.pow(10, e)), 'stroke-width': 1, 'stroke-dasharray': '3 3' }, grid));
    [[0, 'every time'], [-2, '1 in 100'], [-4, '1 in 10,000'], [-6, '1 in a million'], [-8, '1 in 100 million']].forEach(([e, s]) => mk('text', { class: 'lb-xs', x: 104, y: Y(Math.pow(10, e)), 'text-anchor': 'end', 'dominant-baseline': 'central' }, grid).textContent = s);
    [[-3, '0.1%'], [-2, '1%'], [-1, '10%'], [Math.log10(0.2), '20%']].forEach(([lp, s]) => {
      mk('line', { class: 's-ink3', x1: X(lp), x2: X(lp), y1: 250, y2: 256, 'stroke-width': 1 }, grid);
      mk('text', { class: 'lb-m', x: X(lp), y: 266, 'text-anchor': lp === -3 ? 'start' : lp > -0.8 ? 'end' : 'middle', 'dominant-baseline': 'central' }, grid).textContent = s;
    });
    const dd = C.map((c, i) => mk('circle', { class: CLS[i], r: 4.5 }, dots));
    let hidden = false, demo = !reduceMotion, T = 0, built = null;
    const PL = (d, p, pth) => Math.min(0.5, 0.1 * Math.pow(p / pth, (d + 1) / 2));
    const setMode = h => { hidden = h; pressed([bV, bH], h ? 1 : 0); };
    bV.addEventListener('click', () => setMode(false)); bH.addEventListener('click', () => setMode(true));
    sl.addEventListener('input', () => { demo = false; });
    const oneIn = P => P >= 0.45 ? 'about half the time' : P >= 0.05 ? 'about ' + pct(P) + ' of the time' : 'about 1 time in ' + Number((1 / P).toPrecision(2)).toLocaleString('en-US');
    return {
      step(dt) { if (!demo) return; T += dt; sl.value = (-1.75 + 1.05 * Math.sin(2 * Math.PI * T / 16)).toFixed(2); },
      draw() {
        const pth = hidden ? 0.0107 : 0.104;
        if (built !== hidden) {
          built = hidden;
          [3, 5, 7, 9].forEach((d, i) => {
            let s = '';
            for (let j = 0; j <= 120; j++) { const lp = -3 + 2.30103 * j / 120, P = PL(d, Math.pow(10, lp), pth); s += (j ? 'L' : 'M') + X(lp).toFixed(1) + ' ' + Math.min(262, Y(P)).toFixed(1); }
            C[i].setAttribute('d', s);
          });
          const xt = X(Math.log10(pth));
          th.setAttribute('x1', xt.toFixed(1)); th.setAttribute('x2', xt.toFixed(1));
          thl.setAttribute('x', (xt - 6).toFixed(1)); thl.textContent = 'threshold ' + (hidden ? '1.07%' : '10.4%');
          hl.setAttribute('x', (xt - 8).toFixed(1)); hr.setAttribute('x', (xt + 8).toFixed(1));
        }
        const lp = Number(sl.value), p = Math.pow(10, lp), xm = X(lp);
        mkr.setAttribute('x1', xm.toFixed(1)); mkr.setAttribute('x2', xm.toFixed(1));
        const Ps = [3, 5, 7, 9].map(d => PL(d, p, pth));
        dd.forEach((c, i) => pos(c, xm, Math.min(256, Y(Ps[i]))));
        const ptxt = (100 * p).toFixed(p < 0.01 ? 2 : 1) + '%';
        out.textContent = ptxt;
        const below = p < pth;
        r1.textContent = ptxt + ' per fusion is ' + (below ? 'below' : 'above') + ' the ' + (hidden ? '1.07%' : '10.4%') + ' threshold, so bigger codes ' + (below ? 'help.' : 'hurt.');
        r1.setAttribute('class', 'lb-s ' + (below ? 'tc-green' : 'tc-heat'));
        r2.textContent = 'Code size 3 fails ' + oneIn(Ps[0]) + ', and code size 9 fails ' + oneIn(Ps[3]) + '.';
      }
    };
  });

  /* fig-15: boson sampling */
  addAnim('fig-15', () => {
    const gm = $('p15-maze'), gw = $('p15-wash'), gp = $('p15-ph'), gd = $('p15-det'), glog = $('p15-log'), b1 = $('p15-b1'), b2 = $('p15-b2'), gh = $('p15-hist'), nTxt = $('p15-n');
    const bI = $('p15-id'), bD = $('p15-di');
    const MY = [60, 90, 120, 150, 180, 210], XL = 62, XR = 338, REACH = [62, 62, 62, 89, 129, 169];
    MY.forEach(y => mk('line', { class: 'wg-thin', x1: XL, y1: y, x2: XR, y2: y }, gm));
    [100, 140, 180, 220, 260, 300].forEach((x, c) => (c % 2 ? [[1, 2], [3, 4]] : [[0, 1], [2, 3], [4, 5]]).forEach(([a, b]) => mk('rect', { class: 'f-violet', x: x - 11, y: MY[a] - 8, width: 22, height: MY[b] - MY[a] + 16, rx: 6, opacity: 0.2 }, gm)));
    const det = MY.map(y => {
      mk('rect', { class: 'f-sub', x: 340, y: y - 11, width: 26, height: 22, rx: 4 }, gd);
      const f = mk('rect', { class: 'f-gold', x: 340, y: y - 11, width: 26, height: 22, rx: 4, opacity: 0 }, gd);
      const t = mk('text', { class: 'lb-s on-metal', x: 353, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', opacity: 0 }, gd);
      return { f, t };
    });
    const wash = MY.map((y, m) => mk('line', { class: 's-gold', x1: REACH[m], y1: y, x2: XR, y2: y, 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0 }, gw));
    const inp = [0, 1, 2].map(m => mk('circle', { class: 'f-gold', r: 5, cx: 44, cy: MY[m] }, gp));
    // a fixed random maze (seeded), and the odds of every output pattern
    const mul = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const R = mul(72), g2 = () => { let a = 0, b = 0; while (a === 0) a = R(); while (b === 0) b = R(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
    const n = 6, U = [];
    for (let j = 0; j < n; j++) {
      let v = Array.from({ length: n }, () => [g2(), g2()]);
      for (const u of U) {
        let re = 0, im = 0;
        for (let i = 0; i < n; i++) { re += u[i][0] * v[i][0] + u[i][1] * v[i][1]; im += u[i][0] * v[i][1] - u[i][1] * v[i][0]; }
        for (let i = 0; i < n; i++) { v[i][0] -= re * u[i][0] - im * u[i][1]; v[i][1] -= re * u[i][1] + im * u[i][0]; }
      }
      let nr = 0; for (let i = 0; i < n; i++) nr += v[i][0] ** 2 + v[i][1] ** 2; nr = Math.sqrt(nr);
      U.push(v.map(c => [c[0] / nr, c[1] / nr]));
    }
    const PERM = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], FACT = [1, 1, 2, 6];
    const pats = [];
    for (let a = 0; a < n; a++) for (let b = a; b < n; b++) for (let c = b; c < n; c++) {
      const o = [a, b, c], M = o.map(r => [0, 1, 2].map(col => U[col][r]));
      let re = 0, im = 0, pd = 0;
      for (const p of PERM) {
        let pr = 1, pi = 0, ab = 1;
        for (let i = 0; i < 3; i++) { const z = M[i][p[i]], nr2 = pr * z[0] - pi * z[1], ni = pr * z[1] + pi * z[0]; pr = nr2; pi = ni; ab *= z[0] ** 2 + z[1] ** 2; }
        re += pr; im += pi; pd += ab;
      }
      const cnt = [0, 0, 0, 0, 0, 0]; o.forEach(x => cnt[x]++);
      const den = cnt.reduce((s, k) => s * FACT[k], 1);
      pats.push({ cnt, q: (re * re + im * im) / den, d: pd / den, bunch: cnt.some(k => k >= 2) });
    }
    const order = pats.map((p, i) => i).sort((i, j) => pats[j].q - pats[i].q);
    const bunchQ = pats.reduce((s, p) => s + (p.bunch ? p.q : 0), 0), bunchD = pats.reduce((s, p) => s + (p.bunch ? p.d : 0), 0);
    const W = 600 / pats.length, BASE = 346, HM = 62, maxP = Math.max(...pats.map(p => Math.max(p.q, p.d)));
    const slot = []; order.forEach((k, i) => { slot[k] = i; });
    const bars = order.map((k, i) => mk('rect', { class: 'f-gold', x: (40 + i * W + 1.4).toFixed(1), y: BASE, width: (W - 2.8).toFixed(1), height: 0, rx: 1 }, gh));
    order.forEach((k, i) => {
      const x1 = (40 + i * W + 0.4).toFixed(1), x2 = (40 + (i + 1) * W - 0.4).toFixed(1);
      mk('line', { class: 's-ink2', x1, x2, y1: (BASE - HM * pats[k].d / maxP).toFixed(1), y2: (BASE - HM * pats[k].d / maxP).toFixed(1), 'stroke-width': 2, 'stroke-dasharray': '3 2' }, gh);
      mk('line', { class: 's-violet', x1, x2, y1: (BASE - HM * pats[k].q / maxP).toFixed(1), y2: (BASE - HM * pats[k].q / maxP).toFixed(1), 'stroke-width': 2.5 }, gh);
    });
    const logRows = Array.from({ length: 6 }, (_, i) => ({
      t: mk('text', { class: 'lb-m', x: 410, y: 90 + 19 * i, 'dominant-baseline': 'central' }, glog),
      tag: mk('text', { class: 'lb-xs tc-heat', x: 530, y: 90 + 19 * i, 'dominant-baseline': 'central' }, glog)
    }));
    let ident = true, counts = new Array(pats.length).fill(0), total = 0, nb = 0, log = [], T = 0, cyc = -1, cur = 0, shown = false;
    const draw1 = () => { const r = Drawings.random(); let s = 0; for (let i = 0; i < pats.length; i++) { s += ident ? pats[i].q : pats[i].d; if (r < s) return i; } return pats.length - 1; };
    const add = k => { counts[k]++; total++; if (pats[k].bunch) nb++; };
    const reset = () => { counts.fill(0); total = 0; nb = 0; log = []; for (let i = 0; i < 300; i++) add(draw1()); };
    const setMode = v => { ident = v; pressed([bI, bD], v ? 0 : 1); reset(); };
    bI.addEventListener('click', () => setMode(true)); bD.addEventListener('click', () => setMode(false));
    reset();
    const CY = 2.1;
    return {
      step(dt) {
        T += dt;
        const k = Math.floor(T / CY);
        if (k !== cyc) { cyc = k; cur = draw1(); shown = false; }
        if (!shown && T - k * CY >= 0.95) { shown = true; add(cur); log.unshift(cur); if (log.length > 6) log.pop(); }
      },
      draw() {
        const t = T - Math.max(cyc, 0) * CY;
        const fin = clamp(t / 0.3, 0, 1);
        inp.forEach((c, m) => { pos(c, lerp(40, XL, fin), MY[m]); op(c, t < 0.34 ? 1 : 0); });
        const front = lerp(XL, XR, clamp((t - 0.3) / 0.65, 0, 1));
        const wf = t < 0.3 ? 0 : t > 1.75 ? clamp(1 - (t - 1.75) / 0.3, 0, 1) : 1;
        wash.forEach((l, m) => { const x2 = Math.max(REACH[m], front); l.setAttribute('x2', x2.toFixed(1)); op(l, front > REACH[m] ? 0.4 * wf : 0); });
        const lit = shown && t < 1.9;
        det.forEach((d, m) => { const c = pats[cur].cnt[m]; op(d.f, lit && c ? 1 : 0); d.t.textContent = c ? String(c) : ''; op(d.t, lit && c ? 1 : 0); });
        bars.forEach((b, i) => { const k = order[i], h = total ? Math.min(72, HM * (counts[k] / total) / maxP) : 0; b.setAttribute('height', h.toFixed(1)); b.setAttribute('y', (BASE - h).toFixed(1)); });
        logRows.forEach((r, i) => {
          const k = log[i];
          r.t.textContent = k === undefined ? '' : pats[k].cnt.join(' ');
          r.tag.textContent = k !== undefined && pats[k].bunch ? 'shared' : '';
        });
        nTxt.textContent = fmt(total) + ' runs';
        b1.textContent = 'Shared an output: ' + pct(total ? nb / total : 0) + ' of runs';
        b2.textContent = ident ? pct(bunchQ) + ' expected, or ' + pct(bunchD) + ' if told apart' : pct(bunchD) + ' expected, or ' + pct(bunchQ) + ' if identical';
      }
    };
  }, 0.4);

  /* fig-16: waiting costs photons */
  addAnim('fig-16', () => {
    const sp = $('p16-sp'), g = $('p16-ph'), f = $('p16-f'), r1 = $('p16-r1'), r2 = $('p16-r2'), r3 = $('p16-r3'), r4 = $('p16-r4'), bar = $('p16-bar'), tal = $('p16-tal'), sl = $('p16-d'), out = $('p16-out');
    const CX = 172, CYY = 150, R0 = 112, RI = 14;
    let turns = -1, pts = [], cum = [], T = 0, acc = 0, ph = [], hist = [], fl = 0, demo = !reduceMotion, S = 1;
    sl.addEventListener('input', () => { demo = false; hist = []; });
    function build(tn) {
      turns = tn;
      const N = Math.ceil(tn * 140);
      pts = [];
      for (let i = 0; i <= N; i++) { const th = i / N * 2 * Math.PI * tn, r = R0 - (R0 - RI) * i / N, a = Math.PI + th; pts.push([CX + r * Math.cos(a), CYY + r * Math.sin(a)]); }
      let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
      for (let i = 1; i < pts.length; i++) d += 'L' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1);
      sp.setAttribute('d', d + 'L' + CX + ' ' + CYY);
      pts.push([CX, CYY], [329, CYY]);
      cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    const at = fr => {
      const d = fr * cum[cum.length - 1];
      let lo = 0, hi = cum.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] < d) lo = m; else hi = m; }
      const u = (d - cum[lo]) / ((cum[hi] - cum[lo]) || 1);
      return [lerp(pts[lo][0], pts[hi][0], u), lerp(pts[lo][1], pts[hi][1], u)];
    };
    const fmtT = s => { const v = (x, u) => Number(x.toPrecision(2)).toLocaleString('en-US') + ' ' + u; return s >= 1e-3 ? v(s * 1e3, 'ms') : s >= 1e-6 ? v(s * 1e6, 'µs') : v(s * 1e9, 'ns'); };
    const fmtL = m => { const v = x => Number(x.toPrecision(2)).toLocaleString('en-US'); return m >= 1000 ? v(m / 1000) + ' km' : m >= 1 ? v(m) + ' m' : v(m * 100) + ' cm'; };
    return {
      step(dt) {
        T += dt; acc += dt;
        if (demo) sl.value = (-6 + 3 * Math.sin(2 * Math.PI * T / 20)).toFixed(2);
        while (acc >= 0.32) {
          acc -= 0.32;
          ph.push({ f: 0, gone: 0, el: mk('circle', { r: 4, class: 'f-gold' }, g) });
        }
        ph = ph.filter(p => {
          if (p.gone > 0) { p.gone += dt / 0.4; if (p.gone >= 1) { p.el.remove(); return false; } return true; }
          const df = dt / 2.6;
          p.f += df;
          if (p.f < 0.9 && Drawings.random() > Math.pow(S, df / 0.9)) { p.gone = 0.001; hist.push(0); return true; }
          if (p.f >= 1) { p.el.remove(); fl = 1; hist.push(1); return false; }
          return true;
        });
        if (hist.length > 30) hist.splice(0, hist.length - 30);
        fl = Math.max(0, fl - dt * 3);
      },
      draw() {
        const lg = Number(sl.value), s = Math.pow(10, lg), Lm = s * 2e8;
        S = Math.pow(10, -0.02 * Lm / 1000);
        const tn = Number((1 + 9 * (lg + 9) / 6).toFixed(2));
        if (Math.abs(tn - turns) > 0.04) build(tn);
        for (const p of ph) {
          const [x, y] = at(Math.min(p.f, 1));
          if (p.gone > 0) { pos(p.el, x, y); op(p.el, 1 - p.gone); p.el.setAttribute('class', 'f-heat'); p.el.setAttribute('r', (4 + 5 * p.gone).toFixed(1)); }
          else pos(p.el, x, y);
        }
        op(f, fl);
        out.textContent = fmtT(s);
        r1.textContent = fmtT(s);
        r2.textContent = 'takes ' + fmtL(Lm) + ' of fiber';
        bar.setAttribute('width', Math.max(0, 260 * S).toFixed(1));
        bar.setAttribute('class', S >= 0.9 ? 'f-green' : S >= 0.5 ? 'f-gold' : 'f-heat');
        r3.textContent = S >= 0.1 ? pct(S, S > 0.995 ? 2 : 1) + ' of photons survive' : 'only about 1 photon in ' + Number((1 / S).toPrecision(2)).toLocaleString('en-US') + ' survives';
        r4.textContent = S > 0.99 ? 'Barely any loss.' : S > 0.9 ? 'A small but real cost.' : S > 0.5 ? 'A serious cost for a computer.' : 'Most photons never come out.';
        const H = hist.length, A = hist.reduce((a, b) => a + b, 0);
        tal.textContent = H ? 'Last ' + H + ' photons here: ' + A + ' out, ' + (H - A) + ' lost.' : 'Counting photons as they come out.';
      }
    };
  }, 3);

  /* fig-17: four kinds compared */
  addAnim('fig-17', () => {
    const gS = $('p17-sc'), gI = $('p17-ion'), gN = $('p17-na'), gP = $('p17-ph');
    // superconducting
    mk('rect', { class: 'f-metal s-ink3', x: 84, y: 78, width: 36, height: 36, rx: 4, 'stroke-width': 1 }, gS);
    mk('rect', { class: 'f-metal s-ink3', x: 230, y: 78, width: 36, height: 36, rx: 4, 'stroke-width': 1 }, gS);
    const coil = mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, gS);
    const eA = mk('circle', { class: 'f-gold', cx: 102, cy: 96, r: 9 }, gS), eB = mk('circle', { class: 'f-gold', cx: 248, cy: 96, r: 9 }, gS);
    mk('text', { class: 'lb-xs', x: 102, y: 126, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gS).textContent = 'qubit A';
    mk('text', { class: 'lb-xs', x: 248, y: 126, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gS).textContent = 'qubit B';
    mk('text', { class: 'lb-xs', x: 175, y: 80, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gS).textContent = 'coupler';
    // ions
    mk('rect', { class: 'f-metal s-ink3', x: 386, y: 77, width: 9, height: 40, rx: 3, 'stroke-width': 1 }, gI);
    mk('rect', { class: 'f-metal s-ink3', x: 617, y: 77, width: 9, height: 40, rx: 3, 'stroke-width': 1 }, gI);
    const springs = [0, 1, 2].map(() => mk('path', { class: 's-ink3', fill: 'none', 'stroke-width': 1.3 }, gI));
    const lasers = [1, 2].map(() => mk('line', { class: 's-heat', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, gI));
    const ions = [0, 1, 2, 3].map(() => mk('circle', { class: 'f-ice', r: 7 }, gI));
    // neutral atoms
    const NX = [70, 120, 170, 220, 270], NYA = 262;
    NX.forEach(x => mk('circle', { class: 'f-heat', cx: x, cy: NYA, r: 12, opacity: 0.14 }, gN));
    const blk = mk('circle', { class: 's-violet', cy: NYA, r: 40, fill: 'none', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, gN);
    const halo = mk('circle', { class: 'f-violet', cy: NYA, r: 0, opacity: 0.3 }, gN);
    const atoms = NX.map(x => mk('circle', { class: 'f-gold', cx: x, cy: NYA, r: 5 }, gN));
    const blkTxt = mk('text', { class: 'lb-xs tc-violet', y: 290, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gN);
    // photons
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
    let T = 0;
    return {
      step(dt) { T += dt; },
      draw() {
        const w = Math.cos(Math.PI * T / 3) ** 2;
        op(eA, 0.15 + 0.85 * w); op(eB, 0.15 + 0.85 * (1 - w));
        coil.setAttribute('d', spring(120, 96, 230, 96, 12, 5));
        const dx = 6 * Math.sin(2 * Math.PI * T / 1.1), IX = [420, 470, 520, 570].map(x => x + dx);
        ions.forEach((c, i) => pos(c, IX[i], 97));
        springs.forEach((s, i) => s.setAttribute('d', spring(IX[i] + 7, 97, IX[i + 1] - 7, 97, 8, 4)));
        const lz = 0.35 + 0.65 * Math.abs(Math.sin(T * 2.2));
        lasers.forEach((l, j) => { const x = IX[j + 1]; l.setAttribute('x1', x.toFixed(1)); l.setAttribute('x2', x.toFixed(1)); l.setAttribute('y1', 60); l.setAttribute('y2', 88); op(l, lz); });
        const ph = (T % 4) / 4, who = ph < 0.5 ? 1 : 2, sw = Math.sin(Math.PI * ((ph % 0.5) / 0.5));
        const cx = NX[who];
        blk.setAttribute('cx', cx); halo.setAttribute('cx', cx); halo.setAttribute('r', (5 + 17 * sw).toFixed(1));
        op(blk, sw * 0.9); op(halo, 0.3 * sw);
        atoms.forEach((a, i) => a.setAttribute('r', i === who ? (5 + 3 * sw).toFixed(1) : 5));
        blkTxt.setAttribute('x', NX[who === 1 ? 2 : 1]); blkTxt.textContent = sw > 0.5 ? 'blocked' : ''; op(blkTxt, sw);
        const u = (T % 2.4) / 2.4;
        const fx = lerp(370, 556, clamp(u / 0.8, 0, 1));
        const fy = (y0, y1) => fx < 500 ? y0 : lerp(y0, y1, sm(clamp((fx - 500) / 56, 0, 1)));
        pos(flyers[0], fx, fy(248, 258)); pos(flyers[1], fx, fy(280, 270));
        op(flyers[0], u < 0.8 ? 1 : 0); op(flyers[1], u < 0.8 ? 1 : 0);
        const ux = lerp(370, 650, (T % 3.1) / 3.1), lx = lerp(370, 650, ((T + 1.3) % 3.1) / 3.1);
        pos(flyers[2], ux, RAIL[0]); pos(flyers[3], lx, RAIL[3]);
        const click = u >= 0.8 && u < 0.95;
        op(dets[0], click ? 1 : 0); op(dets[1], click ? 1 : 0);
      }
    };
  });

  Object.assign(Drawings.films, {
    "fig-0": {"steps": [[42, 42], [42, 49], [49, 66], [66, 78], [78, 94]]},
    "fig-1": {"steps": [[37, 37], [37, 82], [82, 136], [136, 190]], "acts": [{"turn": "p1-wl", "at": 83, "to": 98, "goal": 532.0}, {"turn": "p1-wl", "at": 137, "to": 152, "goal": 430.0}]},
    "fig-2": {"steps": [[0, 0], [0, 36], [36, 62], [62, 152]], "seed": "3"},
    "fig-3": {"steps": [[0, 0], [6, 46], [46, 143]], "acts": [{"turn": "p3-a", "at": 47, "to": 60, "goal": 60.0}], "careful": 1},
    "fig-4": {"steps": [[0, 0], [0, 56], [57, 112], [113, 168]]},
    "fig-5": {"steps": [[0, 0], [0, 36], [36, 78], [78, 800, 5]], "careful": 1},
    "fig-6": {"steps": [[0, 0], [0, 45], [45, 138], [138, 230], [230, 322]], "acts": [{"turn": "p6-d", "at": 46, "to": 53, "goal": 0.0}, {"turn": "p6-d", "at": 139, "to": 150, "goal": 0.5}, {"turn": "p6-d", "at": 231, "to": 246, "goal": 1.0}], "careful": 1},
    "fig-7": {"steps": [[4, 4], [4, 19], [19, 50]], "careful": 1},
    "fig-8": {"steps": [[0, 0], [0, 48], [59, 239, 2], [239, 408, 2]], "acts": [{"turn": "p8-g", "at": 60, "to": 60, "goal": 2.5}, {"turn": "p8-g", "at": 240, "to": 240, "goal": 0.0}], "seed": "2"},
    "fig-9": {"steps": [[6, 6], [6, 24], [24, 34], [139, 168], [168, 181], [196, 613, 4]], "acts": [{"press": "p9-boost", "at": 197}]},
    "fig-10": {"steps": [[0, 0], [0, 100], [100, 280, 2], [280, 460, 2]], "acts": [{"turn": "p10-l", "at": 101, "to": 110, "goal": 5.0}, {"turn": "p10-l", "at": 281, "to": 290, "goal": 0.2}]},
    "fig-11": {"steps": [[0, 0], [0, 40], [41, 68], [69, 80]]},
    "fig-12": {"steps": [[22, 22], [22, 35], [38, 53], [57, 69], [72, 87], [91, 103], [106, 121], [125, 137], [140, 155], [159, 171], [174, 189], [193, 205], [208, 223], [227, 268]]},
    "fig-13": {"steps": [[2, 2], [11, 157, 2], [160, 360, 2], [360, 600, 2]], "acts": [{"press": "p13-n1", "at": 0}, {"press": "p13-n4", "at": 161}, {"press": "p13-n16", "at": 361}]},
    "fig-14": {"steps": [[2, 2], [4, 51], [63, 94], [100, 124], [132, 169]], "acts": [{"turn": "p14-p", "at": 0, "to": 2, "goal": -2.5}, {"turn": "p14-p", "at": 3, "to": 52, "goal": -1.3}, {"turn": "p14-p", "at": 61, "to": 96, "goal": -0.8}, {"press": "p14-hid", "at": 101}, {"turn": "p14-p", "at": 101, "to": 124, "goal": -2.5}, {"turn": "p14-p", "at": 131, "to": 170, "goal": -1.6}]},
    "fig-15": {"steps": [[0, 0], [0, 28], [28, 474, 5], [480, 1188, 7]], "acts": [{"press": "p15-di", "at": 481}]},
    "fig-16": {"steps": [[2, 2], [2, 80], [80, 160, 2], [160, 280, 2], [280, 400, 2]], "acts": [{"turn": "p16-d", "at": 0, "to": 2, "goal": -7.0}, {"turn": "p16-d", "at": 81, "to": 100, "goal": -5.0}, {"turn": "p16-d", "at": 161, "to": 180, "goal": -3.6}, {"turn": "p16-d", "at": 281, "to": 300, "goal": -3.0}], "careful": 1},
    "fig-17": {"steps": [[0, 0], [0, 38], [38, 76], [76, 102], [102, 142]]}
  });
})();
