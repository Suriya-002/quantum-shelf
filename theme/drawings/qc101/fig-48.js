/* Step 48: the workflow, with Sampler and Estimator */
QC.fig('fig-48', root => {
  const K = QC.kit(root), { col, FONT, MONO, V } = QC;
  const SX = [-3.2, -1.1, 1.0, 3.1]; let pk = null, lit = -1, mode = 'S', counts = [0, 0], gauge = 0, gaugeOn = false;
  const view = new QC.View3D(K.$('#f48-s'), {
    aspect: 2.1, aspectNarrow: 1.2, fit: [4.75, 3.0], center: [0.46, 0.62], yaw: -1.25, pitch: 0.42, dist: 11,
    draw: v => {
      v.quad([[-4.2, -1.3, 0], [4.2, -1.3, 0], [4.2, 1.2, 0], [-4.2, 1.2, 0]], { fill: col.panel, stroke: col.line });
      if (lit >= 0) v.poly(v.circlePts([SX[lit], 0, 0.01], [0, 0, 1], 0.85, 40), { color: col['gold-bright'], width: 2.5 });
      v.face([[-3.8, 0.3, 0.05], [-2.6, 0.3, 0.05], [-2.6, 0.3, 1.0], [-3.8, 0.3, 1.0]], { fill: col.metal, stroke: col['ink-3'] });
      v.later([-3.2, 0.28, 0.6], vv => { vv.line([-3.7, 0.28, 0.55], [-2.7, 0.28, 0.55], { color: col.on, width: 1.5 }); vv.quad([[-3.5, 0.27, 0.37], [-2.9, 0.27, 0.37], [-2.9, 0.27, 0.73], [-3.5, 0.27, 0.73]], { fill: col.ink, stroke: col.on }); vv.text([-3.2, 0.26, 0.55], 'RY', { font: '700 11px ' + FONT, color: col.on, halo: false }); }, -0.3);
      v.box([-1.1, 0, 0.35], [0.8, 0.8, 0.7], { fill: col.violet });
      v.box([1.0, 0, 0.06], [0.8, 0.8, 0.12], { fill: col.metal || col['ink-3'] });
      [0.95, 0.65, 0.4].forEach((z, i) => v.face(v.circlePts([1.0, 0, z], [0, 0, 1], 0.42 - i * 0.07, 24), { fill: QC.shade(col['gold-bright'], 0.95 - i * 0.12), stroke: QC.alphaC(col.ink, 0.25) }));
      if (mode === 'S') {
        const tot = counts[0] + counts[1] || 1;
        [0, 1].forEach(i => { const x = 2.8 + i * 0.6, h = Math.max(0.02, counts[i] / tot * 1.4); v.box([x, 0, h / 2], [0.4, 0.4, h], { fill: i ? col.heat : col.ice }); v.later([x, 0, h], vv => { vv.text([x, 0, h + 0.14], String(counts[i]), { font: '700 11.5px ' + MONO, color: col.ink }); vv.text([x, -0.35, 0], String(i), { font: '700 12px ' + MONO, color: col['ink-2'], dy: 8 }); }, -2); });
      } else {
        v.box([3.1, 0, 0.75], [0.16, 0.16, 1.5], { fill: col.surface, stroke: col['ink-3'] });
        const z = 0.75 + 0.75 * gauge; if (gaugeOn) v.later([3.1, -0.1, z], vv => { vv.line([2.8, -0.1, z], [3.4, -0.1, z], { color: col.heat, width: 4 }); vv.text([3.45, -0.1, z], '⟨Z⟩ = ' + QC.num(gauge, 2), { font: '700 12px ' + MONO, color: col.ink, align: 'left' }); }, -3);
        [[1, '+1'], [0, '0'], [-1, '−1']].forEach(([g, s]) => v.later([3.1, 0, 0], vv => vv.text([2.85, 0, 0.75 + 0.75 * g], s, { font: '500 10.5px ' + MONO, color: col['ink-3'], align: 'right', halo: false }), -1));
      }
      if (pk !== null) { const p = V.lerp([SX[0], 0, 0.9], [SX[3] - 0.6, 0, 0.9], pk); p[2] += 0.25 * Math.sin(pk * Math.PI * 3); v.later(p, vv => vv.ball(p, 0.13, col['gold-bright']), -1); }
      v.flush();
      ['circuit', 'transpile', 'run on a backend', mode === 'S' ? 'Sampler: counts' : 'Estimator: a value'].forEach((s, i) => { if (v.w < 520 && i !== lit) return; v.text([SX[i], -1.05, 0], s, { font: (i === lit ? '700 ' : '500 ') + '12.5px ' + FONT, color: i === lit ? col.ink : col['ink-2'], keep: true, dy: v.w < 520 ? 14 : 0 }); });
    },
  });
  const go = (a, b, ms) => QC.tween(ms, u => { pk = QC.lerp(a, b, QC.ease(u)); lit = Math.min(3, Math.floor(pk * 3.05)); view.dirty = true; });
  const pipe = async m => {
    mode = m; counts = [0, 0]; gaugeOn = false; lit = 0; pk = 0; view.dirty = true;
    K.say('Map: the circuit prepares 0.6|0⟩ + 0.8|1⟩ with an RY gate.'); await QC.sleep(1100);
    K.say('Optimize: the transpiler rewrites it into the backend’s native gates.'); await go(0, 0.36, 900); await QC.sleep(700);
    K.say('Execute: the backend runs it with the ' + (m === 'S' ? 'Sampler' : 'Estimator') + '.'); await go(0.36, 0.7, 900); await QC.sleep(700);
    await go(0.7, 1, 700); pk = null; lit = 3;
    if (m === 'S') { K.say('Post-process: the Sampler returns counts of each bit string.'); for (let i = 0; i < 1000; i++) { counts[QC.chance() < 0.36 ? 0 : 1]++; if (i % 20 === 0) { view.dirty = true; await QC.sleep(16); } } view.dirty = true; K.say('1,000 shots: ' + counts[0] + ' zeros and ' + counts[1] + ' ones, close to 36% and 64%.'); }
    else { K.say('Post-process: the Estimator returns the average of Z.'); gaugeOn = true; await QC.tween(1500, u => { gauge = QC.lerp(1, -0.28, QC.ease(u)) + 0.02 * Math.sin(u * 20) * (1 - u); view.dirty = true; }); gauge = -0.28; view.dirty = true; K.say('⟨Z⟩ = 0.36 − 0.64 = −0.28.'); }
  };
  K.loop([['', () => pipe('S'), 1800], ['', () => pipe('E'), 1800]]);
  K.on('[data-act="s"]', () => pipe('S')); K.on('[data-act="e"]', () => pipe('E'));
  K.example([
    ['Worked example: 0.6|0⟩ + 0.8|1⟩ through both primitives.', null, 500],
    ['', () => pipe('E'), 1200],
    ['', () => pipe('S'), 1200],
    [() => 'From the counts: (' + counts[0] + ' − ' + counts[1] + ') ÷ 1,000 = ' + QC.num((counts[0] - counts[1]) / 1000, 3) + ', close to the Estimator’s −0.28.', null, 1800],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-48'] = { steps: [[[0,0]],[[1,1]],[[2,22]],[[23,25],[27,44]],[[45,47],[49,78]],[[79,79]],[[80,100]],[[101,103],[105,122]],[[123,125],[127,170]],[[171,171]],[[172,172]],[[173,193]],[[194,196],[198,215]],[[216,218],[220,263]],[[264,264]],[[265,285]],[[286,288],[290,307]],[[308,310],[312,341]],[[342,342]]],
  chapters: [[0,5,"[data-act=s]",1],[5,4,"[data-act=e]",5],[9,10,"[data-ex]",9]], talks: {} };
