/* Step 2: ordinary search versus Grover, on a log scale */
QC.fig('fig-2', root => {
  const K = QC.kit(root), { col, FONT, MONO } = QC;
  const Ns = [10, 100, 1e3, 1e4, 1e5, 1e6], cls = N => N / 2, gro = N => Math.max(1, Math.round(Math.PI / 4 * Math.sqrt(N)));
  const fmt = x => x >= 1e6 ? (x / 1e6) + 'M' : x >= 1e3 ? (x / 1e3).toLocaleString('en-US') + 'k' : String(x);
  const hOf = x => Math.log10(Math.max(1, x)) / 6 * 2.1;
  let show = Ns.map(() => 0), hl = -1;
  const view = new QC.View3D(K.$('#f2-s'), {
    aspect: 1.9, aspectNarrow: 1.2, fit: [3.9, 3.7], center: [0.5, 0.6], yaw: -1.3, pitch: 0.3, dist: 11, target: [0, 0, 0.95],
    draw: v => {
      const xL = -3.1, xR = 3.1, yW = 0.8;
      v.quad([[xL, yW, 0], [xR, yW, 0], [xR, yW, 2.2], [xL, yW, 2.2]], { fill: col.panel, stroke: col.line });
      for (let e = 0; e <= 6; e++) { const z = e / 6 * 2.1; v.line([xL, yW, z], [xR, yW, z], { color: col.line, width: 1 }); v.text([xL - 0.1, yW, z], ['1', '10', '100', '1,000', '10k', '100k', '1M'][e], { font: '500 11px ' + MONO, color: col['ink-3'], align: 'right', halo: false }); }
      v.quad([[xL, -1.1, 0], [xR, -1.1, 0], [xR, yW, 0], [xL, yW, 0]], { fill: col.surface, stroke: col.line });
      Ns.forEach((N, i) => {
        const x = (i - 2.5) * 0.98, s = show[i];
        if (hl === i) v.poly(v.circlePts([x, 0, 0.01], [0, 0, 1], 0.55, 40), { color: col['gold-bright'], width: 2.5 });
        const hc = hOf(cls(N)) * s, hq = hOf(gro(N)) * s;
        if (hc > 0.01) v.box([x, 0.3, hc / 2], [0.36, 0.36, hc], { fill: col.heat, stroke: QC.alphaC(col.ink, 0.2) });
        if (hq > 0.01) v.box([x, -0.25, hq / 2], [0.36, 0.36, hq], { fill: col.ice, stroke: QC.alphaC(col.ink, 0.2) });
        if (s > 0.98) {
          const pc = [x, 0.3, hc + 0.16], pq = [x, -0.25, hq + 0.16];
          v.later(pc, vv => vv.text(pc, cls(N).toLocaleString('en-US'), { font: '600 11px ' + MONO, color: col.heat }), -5);
          v.later(pq, vv => vv.text(pq, gro(N).toLocaleString('en-US'), { font: '600 11px ' + MONO, color: col.ice }), -5);
        }
        v.later([x, -0.7, 0], vv => vv.text([x, -0.75, 0], (vv.w < 520 ? '' : 'N = ') + fmt(N), { font: (hl === i ? '700 ' : '500 ') + '11.5px ' + FONT, color: hl === i ? col.ink : col['ink-2'], dy: 8 }), -6);
      });
      v.flush();
      const g = v.ctx; g.fillStyle = col.heat; g.fillRect(12, 12, 11, 11); g.fillStyle = col.ice; g.fillRect(12, 32, 11, 11);
      v.label(30, 18, 'ordinary guessing: about N ÷ 2 tries', { font: '600 12.5px ' + FONT, color: col.ink });
      v.label(30, 38, 'Grover: about 0.785 × √N rounds', { font: '600 12.5px ' + FONT, color: col.ink });
    },
  });
  const grow = i => QC.tween(700, u => { show[i] = QC.ease(u); view.dirty = true; });
  const line = i => 'N = ' + Ns[i].toLocaleString('en-US') + ': guessing needs about ' + cls(Ns[i]).toLocaleString('en-US') + ' tries, Grover about ' + gro(Ns[i]).toLocaleString('en-US') + ' rounds.';
  const steps = [['Start with small lists.', async () => { show = Ns.map(() => 0); hl = -1; view.dirty = true; await QC.sleep(400); }]];
  Ns.forEach((N, i) => steps.push([line(i), () => grow(i), 900]));
  steps.push(['Each wall line is ten times the one below. The gap between red and blue keeps widening.', null, 2200]);
  K.loop(steps);
  let shown = 0;
  K.on('[data-act="grow"]', async () => { shown = show.findIndex(s => s < 0.99); if (shown < 0) { K.say('All six list sizes are showing.'); return; } hl = shown; await grow(shown); K.say(line(shown)); });
  K.on('[data-act="reset"]', async () => { show = Ns.map(() => 0); hl = -1; view.dirty = true; K.say('Cleared. Press "Next list size" to grow one pair at a time.'); });
  K.example([
    ['Worked example: a list of one million items.', async () => { show = Ns.map((_, i) => i < 5 ? 1 : 0); hl = 5; view.dirty = true; }, 600],
    ['Guessing finds the marked item halfway through on average: 1,000,000 ÷ 2 = 500,000 tries.', () => QC.tween(900, u => { show[5] = QC.ease(u); view.dirty = true; }), 1500],
    ['Grover needs about 0.785 × √1,000,000 = 0.785 × 1,000 ≈ 785 rounds.', null, 1700],
    ['That is about 640 times fewer steps, but each quantum round costs far more time than one guess.', null, 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-2'] = { steps: [[[4,4]],[[5,18]],[[19,32]],[[33,46]],[[47,60]],[[61,74]],[[75,88]],[[89,89]],[[90,90]],[[91,108]],[[109,109]],[[110,110]]],
  chapters: [[0,8,"",0],[8,4,"[data-ex]",8]], talks: {} };
