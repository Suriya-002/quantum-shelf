/* Step 22: every qubit doubles the amplitudes */
QC.fig('fig-22', root => {
  const K = QC.kit(root), { col, FONT, MONO } = QC;
  const bytes = n => { const b = 16 * Math.pow(2, n), U = [['PB', 1e15], ['TB', 1e12], ['GB', 1e9], ['MB', 1e6], ['KB', 1e3]]; for (const [u, v] of U) if (b >= v) return (b / v >= 100 ? Math.round(b / v) : Math.round(b / v * 10) / 10).toLocaleString('en-US') + ' ' + u; return b + ' bytes'; };
  const dims = n => { const a = [1, 1, 1]; for (let i = 0; i < n; i++) a[i % 3] *= 2; return a; };
  const layout = n => { const [a, b, c] = dims(n), N = 1 << n, s = 2.5 / Math.max(a, b, c, 2); const pts = []; for (let i = 0; i < N; i++) { const x = i % a, y = Math.floor(i / a) % b, z = Math.floor(i / (a * b)); pts.push([(x - (a - 1) / 2) * s, (y - (b - 1) / 2) * s, z * s + s / 2]); } return { pts, s }; };
  let n = 1, L = layout(1), from = null, u = 1;
  const view = new QC.View3D(K.$('#f22-s'), {
    aspect: 1.7, aspectNarrow: 1.15, sizes: w => ({ aspect: 1.7, aspectNarrow: 0.98, center: w < 520 ? [0.5, 0.61] : [0.55, 0.53] }), fit: [2.6, 4.4], yaw: -0.85, pitch: 0.42, dist: 10, target: [0, 0, 0.9],
    draw: v => {
      v.quad([[-1.9, -1.9, 0], [1.9, -1.9, 0], [1.9, 1.9, 0], [-1.9, 1.9, 0]], { fill: col.panel, stroke: col.line });
      const N = L.pts.length;
      for (let i = 0; i < N; i++) {
        const p1 = L.pts[i], p0 = from ? from.pts[i % from.pts.length] : p1, e = QC.ease(u), p = QC.V.lerp(p0, p1, e), s = QC.lerp(from ? from.s : L.s, L.s, e) * 0.78;
        v.box(p, [s, s, s], { fill: i % 2 ? col.ice : col['ice-strong'] || col.ice, stroke: QC.alphaC(col.ink, 0.25) });
        if (n <= 3 && u > 0.95) { const q = [p[0], p[1], p[2] + s / 2 + 0.02]; v.later(q, vv => vv.text(q, i.toString(2).padStart(n, '0'), { font: '700 13px ' + MONO, color: col.on, halo: false }), -2); }
      }
      v.flush();
      v.label(12, 18, n + (n === 1 ? ' qubit' : ' qubits') + ' → ' + (1 << n).toLocaleString('en-US') + ' amplitudes', { font: '700 14px ' + FONT, color: col.ink });
      v.label(12, 38, 'memory to store them: ' + bytes(n), { font: '500 12.5px ' + FONT, color: col['ink-2'] });
    },
  });
  async function setN(m) { m = QC.clamp(m, 1, 9); if (m === n) return; const grow = m > n; from = grow ? L : null; n = m; L = layout(m); u = 0; view.animating = true; await QC.tween(900, t => { u = t; view.dirty = true; }); u = 1; view.animating = false; view.dirty = true; }
  const steps = [];
  for (let m = 1; m <= 9; m++) steps.push([m + (m === 1 ? ' qubit: ' : ' qubits: ') + (1 << m).toLocaleString('en-US') + ' amplitudes, ' + bytes(m) + ' of memory.', () => { if (m === 1) { n = 2; return setN(1); } return setN(m); }, 700]);
  [[20, 'about a million amplitudes'], [30, 'about a billion'], [40, 'about a trillion'], [50, 'about a million billion']].forEach(([m, t]) => steps.push([m + ' qubits: ' + t + ', needing ' + bytes(m) + '.', null, 1500]));
  steps.push(['At 50 qubits that is more memory than the biggest supercomputers have. Starting again.', () => QC.sleep(1200)]);
  K.loop(steps);
  K.on('[data-act="add"]', async () => { await setN(n + 1); K.say(n + ' qubits: ' + (1 << n).toLocaleString('en-US') + ' amplitudes.' + (n === 9 ? ' (The figure stops at 9.)' : '')); });
  K.on('[data-act="rem"]', async () => { await setN(n - 1); K.say(n + (n === 1 ? ' qubit: ' : ' qubits: ') + (1 << n).toLocaleString('en-US') + ' amplitudes.'); });
  K.example([
    ['Worked example: how many amplitudes do 3 qubits need?', () => setN(1), 400],
    ['', () => setN(2), 400], ['One for every bit string: 000, 001, 010, 011, 100, 101, 110, 111. That is 2 × 2 × 2 = 8.', () => setN(3), 2000],
    ['Fifty qubits need 2 to the power 50 ≈ 1.126 × 10^15 amplitudes.', null, 1800],
    ['At 16 bytes each: about 1.8 × 10^16 bytes, or 18 petabytes.', null, 1600],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-22'] = { steps: [[[0,0]],[[1,4],[18,18]],[[19,36]],[[37,54]],[[55,72]],[[73,90]],[[91,108]],[[109,126]],[[127,144]],[[145,162]],[[163,163]],[[164,164]],[[165,165]],[[166,166]],[[167,167]],[[168,174],[188,188]],[[189,224]],[[225,225]],[[226,226]]],
  chapters: [[0,15,"",1],[15,4,"[data-ex]",15]], talks: {} };
