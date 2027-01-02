/* Step 45: five kinds of hardware */
QC.fig('fig-45', root => {
  const K = QC.kit(root), { col, FONT, MONO, V } = QC;
  let mode = 0, ex = null;
  const NAMES = ['Superconducting chip', 'Trapped ions', 'Neutral atoms in tweezers', 'Photonic chip', 'Spin qubits in silicon'];
  const SAY = [
    'Superconducting: tiny circuits on a chip, cooled to about 0.01 degrees above absolute zero. Microwave pulses run along the lines to each qubit.',
    'Trapped ions: single charged atoms held in a line by electric fields in a vacuum. Laser beams drive the gates, and any two ions in the chain can interact.',
    'Neutral atoms: atoms held by focused laser beams called tweezers. An atom can be carried to a new spot mid-computation, so who talks to whom can change.',
    'Photonic: single photons run through channels on a chip. Where two channels come close, a beam splitter mixes them.',
    'Spins in silicon: single electrons held under tiny metal gates, like the transistors in ordinary chips. Voltage pulses move them and turn their spins.',
  ];
  const view = new QC.View3D(K.$('#f45-s'), {
    aspect: 2.0, aspectNarrow: 1.25, fit: [2.9, 2.5], center: [0.5, 0.58], yaw: -1.1, pitch: 0.5, dist: 9, target: [0, 0, 0.3],
    draw: v => {
      const t = v.t;
      if (mode === 0) {
        v.box([0, 0, -0.06], [4.2, 3.0, 0.1], { fill: col.panel, stroke: QC.alphaC(col['ink-3'], 0.4) }); v.flush();
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
          const x = (i - 1) * 1.1, y = (j - 1) * 0.8, on = ((Math.floor(t * 1.2) % 9) === i * 3 + j);
          v.box([x, y, 0.04], [0.5, 0.12, 0.06], { fill: on ? col['gold-bright'] : col['ink-3'] }); v.box([x, y, 0.04], [0.12, 0.5, 0.06], { fill: on ? col['gold-bright'] : col['ink-3'] });
          if (i < 2) v.box([x + 0.55, y, 0.02], [0.5, 0.05, 0.03], { fill: col.violet }); if (j < 2) v.box([x, y + 0.4, 0.02], [0.05, 0.3, 0.03], { fill: col.violet });
        }
        v.flush(); const k = Math.floor(t * 1.2) % 9, qx = (Math.floor(k / 3) - 1) * 1.1, qy = (k % 3 - 1) * 0.8, pts = [];
        for (let s = 0; s <= 40; s++) { const u = s / 40, x = QC.lerp(-2.1, qx - 0.3, u); pts.push([x, qy - 0.3, 0.08 + 0.06 * Math.sin(u * 30 - t * 12)]); }
        v.poly(pts, { color: col.heat, width: 2.4 });
      } else if (mode === 1) {
        v.box([0, -0.55, 0.5], [4.0, 0.18, 0.18], { fill: col.metal || col['ink-3'] }); v.box([0, 0.55, 0.5], [4.0, 0.18, 0.18], { fill: col.metal || col['ink-3'] });
        v.box([0, -0.55, -0.1], [4.0, 0.18, 0.18], { fill: col.metal || col['ink-3'] }); v.box([0, 0.55, -0.1], [4.0, 0.18, 0.18], { fill: col.metal || col['ink-3'] }); v.flush();
        const hit = [1, 4];
        for (let i = 0; i < 6; i++) { const p = [(i - 2.5) * 0.6 + 0.04 * Math.sin(t * 3 + i), 0, 0.2]; v.later(p, vv => vv.ball(p, 0.11, hit.includes(i) && Math.sin(t * 4) > 0 ? col['gold-bright'] : col.ice), -0.5); }
        if (Math.sin(t * 4) > 0) hit.forEach(i => { const p = [(i - 2.5) * 0.6, 0, 0.2]; v.line([p[0] - 0.9, -1.4, 1.6], p, { color: col.green, width: 3, alpha: 0.8 }); v.line([p[0] + 0.9, -1.4, 1.6], p, { color: col.heat, width: 3, alpha: 0.8 }); });
      } else if (mode === 2) {
        v.quad([[-2, -1.5, 0], [2, -1.5, 0], [2, 1.5, 0], [-2, 1.5, 0]], { fill: col.panel, stroke: col.line });
        const u = (Math.sin(t * 0.8) + 1) / 2, mover = [QC.lerp(-1.2, 0.4, u), QC.lerp(-0.8, 0.0, u), 0.6];
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
          if (i === 0 && j === 0) continue; const p = [(i - 1.5) * 0.8, (j - 1.5) * 0.8 + 0.4, 0.6];
          v.line([p[0], p[1], 0], p, { color: col.heat, width: 5, alpha: 0.12 }); v.later(p, vv => vv.ball(p, 0.1, col.ice), -0.2);
        }
        v.line([mover[0], mover[1], 0], mover, { color: col.heat, width: 6, alpha: 0.3 }); v.later(mover, vv => vv.ball(mover, 0.12, col['gold-bright']), -0.3);
      } else if (mode === 3) {
        v.box([0, 0, -0.06], [4.4, 2.4, 0.1], { fill: col.panel, stroke: QC.alphaC(col['ink-3'], 0.4) }); v.flush();
        const path = (y0, dir) => { const pts = []; for (let s = 0; s <= 60; s++) { const x = -2 + 4 * s / 60, bump = Math.exp(-Math.pow((x + 0.6) / 0.25, 2)) + Math.exp(-Math.pow((x - 0.9) / 0.25, 2)); pts.push([x, y0 - dir * 0.28 * bump, 0.03]); } return pts; };
        const A = path(0.35, 1), B = path(-0.35, -1); v.poly(A, { color: col.ice, width: 3 }); v.poly(B, { color: col.ice, width: 3 });
        [-0.6, 0.9].forEach(x => v.text([x, 0, 0.05], 'beam splitter', { font: '600 12px ' + FONT, color: col['ink-2'], dy: 30 }));
        const f = (t * 0.35) % 1, idx = Math.floor(f * 60); [A, B].forEach((P, k) => { const p = [P[idx][0], P[idx][1], 0.1]; v.later(p, vv => vv.ball(p, 0.08, k ? col.heat : col['gold-bright']), -0.3); });
      } else {
        v.box([0, 0, -0.1], [4.2, 2.2, 0.18], { fill: col.panel, stroke: QC.alphaC(col['ink-3'], 0.4) }); v.flush();
        for (let i = 0; i < 7; i++) v.box([(i - 3) * 0.55, 0, 0.2], [0.18, 1.6, 0.22], { fill: i % 2 ? col['gold-bright'] : (col.metal || col['ink-3']) });
        v.flush(); const hop = (Math.sin(t * 1.5) + 1) / 2;
        [-1.1, 0.55].forEach((x0, k) => { const p = [x0 + (k ? 0 : 0.55 * hop), -0.95, 0.06]; v.later(p, vv => { vv.ball(p, 0.09, col.ice); vv.arrow(p, [p[0], p[1], p[2] + 0.35 * (k ? Math.cos(t * 2) : 1)], { color: col.ink, width: 2, head: 7 }); }, -0.5); });
      }
      v.flush();
      v.label(12, 18, NAMES[mode], { font: '700 14px ' + FONT, color: col.ink });
      if (ex) { v.label(12, 40, ex.label + ': ' + Math.round(ex.g).toLocaleString('en-US') + ' gates', { font: '700 13px ' + MONO, color: col.violet }); const g = v.ctx, W = Math.min(260, v.w - 24); g.fillStyle = col.line; g.fillRect(12, 50, W, 8); g.fillStyle = col.violet; g.fillRect(12, 50, W * Math.min(1, ex.g / 10000), 8); }
    },
  });
  const setMode = async (m, quiet) => { mode = m; view.dirty = true; if (!quiet) K.say(SAY[m]); QC.pressed([...root.querySelectorAll('[data-hw]')], m); };
  K.loop([0, 1, 2, 3, 4].map(m => ['', async () => { await setMode(m); await QC.run(4500); }]));
  root.querySelectorAll('[data-hw]').forEach(b => b.addEventListener('click', K.lock(() => setMode(+b.dataset.hw))));
  const count = (label, to, ms) => { ex = { label, g: 0 }; return QC.tween(ms, u => { ex.g = to * u; view.dirty = true; }); };
  K.example([
    ['Worked example: machine A, with 100 µs qubits and 50 ns gates.', () => setMode(0, true), 500],
    ['100 µs ÷ 50 ns = 100,000 ns ÷ 50 ns = 2,000 gates fit in a lifetime.', () => count('Machine A', 2000, 1600), 1300],
    ['Machine B: 1 s qubits and 100 µs gates.', () => { ex = null; return setMode(1, true); }, 400],
    ['1 s ÷ 100 µs = 1,000,000 µs ÷ 100 µs = 10,000 gates. Slower gates, yet more of them fit.', () => count('Machine B', 10000, 2200), 1800],
    ['', async () => { ex = null; view.dirty = true; }],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-45'] = { steps: [[[0,0]],[[2,90,2]],[[92,180,2]],[[182,270,2]],[[272,360,2]],[[362,450,2]],[[451,451]],[[452,483]],[[484,484]],[[485,528]]],
  chapters: [[0,2,"[data-hw=\"0\"]",1],[2,1,"[data-hw=\"1\"]",2],[3,1,"[data-hw=\"2\"]",3],[4,1,"[data-hw=\"3\"]",4],[5,1,"[data-hw=\"4\"]",5],[6,4,"[data-ex]",6]], talks: {} };
