/* Step 0: the whole machine, from laptop to histogram */
QC.fig('fig-0', root => {
  const K = QC.kit(root), { col, FONT, MONO, V } = QC;
  const counts = [0, 0, 0, 0]; let pk = null, back = null, lit = -1, spin = 0, phase = 0;
  const path = [[-3.35, 0, 0.62], [-2.25, 0, 0.62], [-1.45, 0, 0.62], [-0.4, 0, 0.62], [0.4, 0, 1.15], [1.9, 0, 2.05], [1.9, 0, 0.42]];
  const pathBack = [[1.9, 0, 0.42], [2.4, -0.2, 0.5], [3.2, -0.1, 1.15], [3.7, 0, 1.75]];
  const seg = pts => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + V.len(V.sub(pts[i], pts[i - 1]))); return L; };
  const LA = seg(path), LB = seg(pathBack);
  const at = (pts, L, s) => { const d = QC.clamp(s, 0, 1) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return V.lerp(pts[i - 1], pts[i], QC.clamp(f, 0, 1)); };
  const stopAt = k => [0, LA[2] / LA[6], LA[3] / LA[6], LA[5] / LA[6], 1][k];
  const names = ['your program', 'compiler', 'control electronics', 'cold qubit chip', 'results'];
  const SX = [-3.7, -1.85, 0, 1.9, 3.75];
  const view = new QC.View3D(K.$('#f0-s'), {
    aspect: 2, aspectNarrow: 1.15, fit: [5.35, 3.4], center: [0.465, 0.64], yaw: -1.22, pitch: 0.42, dist: 12,
    onTick: (t, dt) => { if (spin > 0) { phase += dt * 5; view.dirty = true; } },
    draw: v => {
      v.quad([[-4.7, -1.35, 0], [4.7, -1.35, 0], [4.7, 1.25, 0], [-4.7, 1.25, 0]], { fill: col.panel, stroke: col.line });
      if (lit >= 0) v.poly(v.circlePts([SX[lit], 0, 0.01], [0, 0, 1], 0.95, 48), { color: col['gold-bright'], width: 2.5, alpha: 0.8 });
      /* laptop */
      v.box([-3.7, 0, 0.05], [1.15, 0.85, 0.1], { fill: col['ink-3'] });
      v.face([[-4.22, 0.36, 0.1], [-3.18, 0.36, 0.1], [-3.18, 0.5, 0.86], [-4.22, 0.5, 0.86]], { fill: col.ink, stroke: col['ink-3'] });
      [0.28, 0.42, 0.56, 0.7].forEach((z, i) => v.later([-3.7, 0.38, z], vv => vv.line([-4.05, 0.39 + z * 0.12, z], [-4.05 + [0.62, 0.42, 0.7, 0.3][i], 0.39 + z * 0.12, z], { color: [col['gold-bright'], col.green, col.ice, col['gold-bright']][i], width: 2.5 }), -0.3));
      /* compiler */
      v.box([-1.85, 0, 0.36], [0.8, 0.8, 0.72], { fill: col.violet });
      /* control rack with blinking lights */
      v.box([0, 0, 0.62], [0.7, 0.7, 1.24], { fill: col['ink-3'] });
      for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { const p = [-0.2 + q * 0.2, -0.36, 0.35 + r * 0.24], on = lit === 2 ? Math.sin(view.t * 9 + r * 1.7 + q * 2.3) > 0 : (r + q) % 3 === 0; v.later(p, vv => vv.dot(p, 3, on ? col.green : col['ink-2'], on ? 1 : 0.5), -0.2); }
      /* fridge: three plates and rods, chip at the bottom */
      [[2.05, 0.62], [1.45, 0.5], [0.9, 0.4]].forEach(([z, r], i) => v.face(v.circlePts([1.9, 0, z], [0, 0, 1], r, 28), { fill: QC.shade(col['gold-bright'], 0.95 - i * 0.12), stroke: QC.alphaC(col.ink, 0.25) }));
      [[0.25, 0.2], [-0.25, 0.2], [0, -0.28]].forEach(([dx, dy]) => { const a = [1.9 + dx, dy, 2.05], b = [1.9 + dx * 0.8, dy * 0.8, 0.45]; v.later(V.lerp(a, b, 0.5), vv => vv.line(a, b, { color: col['ink-3'], width: 2 }), 0.4); });
      v.box([1.9, 0, 0.36], [0.62, 0.62, 0.08], { fill: col.metal || col['ink-3'] });
      [-0.18, 0, 0.18].forEach((dx, i) => { const p = [1.9 + dx, -0.05, 0.47]; v.later(p, vv => { vv.ball(p, 0.07, col['gold-bright']); const a = spin > 0 ? phase + i : 0; vv.line(p, [p[0] + 0.16 * Math.sin(a), p[1] - 0.05 * Math.sin(a), p[2] + 0.16 * Math.cos(a)], { color: col.ink, width: 2 }); }, -0.1); });
      /* results: a small 3D histogram */
      const tot = counts.reduce((a, b) => a + b, 0) || 1;
      ['00', '01', '10', '11'].forEach((s, i) => {
        const x = 3.2 + i * 0.38, h = Math.max(0.02, counts[i] / tot * 1.5);
        v.box([x, 0, h / 2], [0.28, 0.28, h], { fill: i === 0 || i === 3 ? col.green : col.heat });
        v.later([x, -0.3, 0], vv => vv.text([x, -0.3, 0], s, { font: '600 11px ' + MONO, color: col['ink-2'], dy: v.w < 520 && i % 2 ? 20 : 8 }), -2);
        v.later([x, 0, h], vv => vv.text([x, 0, h + 0.12], String(counts[i]), { font: '600 11px ' + MONO, color: col.ink }), -2);
      });
      /* packets */
      if (pk !== null) { const p = at(path, LA, pk); v.later(p, vv => vv.ball(p, 0.13, col['gold-bright']), -1); }
      if (back !== null) { const p = at(pathBack, LB, back); v.later(p, vv => vv.ball(p, 0.11, col.ice), -1); }
      v.flush();
      v.poly(path, { color: col['ink-3'], width: 1.4, alpha: 0.5, dash: [3, 4] });
      names.forEach((nm, i) => { if (v.w < 520 && i !== lit) return; v.text([SX[i], -1.12, 0], nm, { font: (i === lit ? '700 ' : '500 ') + '12.5px ' + FONT, color: i === lit ? col.ink : col['ink-2'], keep: true, dy: v.w < 520 ? 28 : 0 }); });
    },
  });
  const go = (a, b, ms) => QC.tween(ms, u => { pk = QC.lerp(a, b, QC.ease(u)); view.dirty = true; });
  const outcome = () => { const r = QC.chance(); return r < 0.485 ? 0 : r < 0.97 ? 3 : r < 0.985 ? 1 : 2; };
  async function readout(ms) { back = 0; await QC.tween(ms, u => { back = QC.ease(u); view.dirty = true; }); back = null; counts[outcome()]++; view.dirty = true; }
  async function fastShot() { lit = -1; await go(0, 1, 380); pk = null; spin = 1; await QC.run(160); spin = 0; await readout(300); }
  const total = () => counts.reduce((a, b) => a + b, 0);
  const steps = [
    ['You write a circuit on an ordinary computer.', async () => { lit = 0; pk = 0; view.dirty = true; await QC.sleep(900); }],
    ['The compiler rewrites it into the few gates this chip can do.', async () => { await go(0, stopAt(1), 900); lit = 1; await QC.sleep(700); }],
    ['Control electronics turn each gate into a timed pulse of microwaves or light.', async () => { await go(stopAt(1), stopAt(2), 800); lit = 2; await QC.run(1200); }],
    ['The pulses travel down into the fridge and turn the qubits on the chip.', async () => { await go(stopAt(2), 1, 1300); lit = 3; pk = null; spin = 1; await QC.run(1500); spin = 0; }],
    ['Each qubit is read as a 0 or a 1, and the result is counted. That was one shot.', async () => { lit = 4; await readout(1000); await QC.sleep(600); }],
    ['Now repeat many times. The pattern of counts is the answer.', async () => { for (let i = 0; i < 24; i++) await fastShot(); lit = 4; }],
    [() => 'After ' + total() + ' shots, 00 and 11 each show up about half the time. The few 01s and 10s are noise.', null, 2200],
    ['Clearing the counts to start again.', async () => { counts.fill(0); lit = -1; view.dirty = true; await QC.sleep(600); }],
  ];
  K.loop(steps);
  K.on('[data-act="one"]', async () => { K.say('One shot: program, compiler, pulses, qubits, readout.'); lit = 0; await go(0, 1, 1400); pk = null; lit = 3; spin = 1; await QC.run(500); spin = 0; lit = 4; await readout(700); K.say('One shot done. Total shots so far: ' + total() + '.'); });
  K.on('[data-act="many"]', async () => { K.say('Running 40 shots…'); for (let i = 0; i < 40; i++) await fastShot(); K.say('Total shots so far: ' + total() + '. 00 and 11 dominate, with a few noisy 01s and 10s.'); });
  K.on('[data-act="clear"]', async () => { counts.fill(0); lit = -1; view.dirty = true; K.say('Counts cleared.'); });
  K.example([
    ['Worked example: a two-qubit circuit run 1,000 times.', async () => { counts.fill(0); lit = 4; view.dirty = true; }, 700],
    ['The counts build up shot by shot…', () => QC.tween(2200, u => { counts[0] = Math.round(503 * u); counts[3] = Math.round(497 * u); counts[1] = counts[2] = 0; view.dirty = true; }), 400],
    ['00 came up 503 times: 503 ÷ 1,000 = 50.3%.', null, 1600],
    ['11 came up 497 times: 497 ÷ 1,000 = 49.7%. 01 and 10 never appeared.', null, 1400],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-0'] = { steps: [[[0,0]],[[1,1]],[[2,22]],[[23,25],[27,66]],[[67,122]],[[123,142]],[[149,545,6],[550,550]],[[551,551]],[[552,552]],[[553,556]],[[557,600]],[[601,601]],[[602,602]]],
  chapters: [[0,9,"",1],[9,4,"[data-ex]",9]], talks: {} };
