/* Step 14: theta and phi on the Bloch sphere */
QC.fig('fig-14', root => {
  const K = QC.kit(root), D = Math.PI / 180;
  const at = (t, p) => [Math.sin(t * D) * Math.cos(p * D), Math.sin(t * D) * Math.sin(p * D), Math.cos(t * D)];
  const b = new QC.Bloch(K.$('#f14-s'), { vec: at(60, 45), readout: K.$('#f14-ro'), angles: true, guides: true, title: 'θ from the top, φ around' });
  const ts = K.$('#f14-th'), ps = K.$('#f14-ph');
  const slide = () => { b.set(at(+ts.value, +ps.value)); K.say('θ = ' + ts.value + '°, φ = ' + ps.value + '°. Chance of 0 = (1 + height) ÷ 2 = ' + Math.round((1 + Math.cos(ts.value * D)) / 2 * 100) + '%.'); };
  ts.addEventListener('input', slide); ps.addEventListener('input', slide);
  const go = (t, p, ms) => b.moveTo(at(t, p), ms || 900).then(() => { ts.value = t; ps.value = p; });
  const steps = [['|0⟩ at the top: θ = 0°.', () => go(0, 0)], ['|1⟩ at the bottom: θ = 180°.', () => go(180, 0)], ['|+⟩: θ = 90°, φ = 0°.', () => go(90, 0)],
    ['|+i⟩: θ = 90°, φ = 90°.', () => go(90, 90)], ['|−⟩: θ = 90°, φ = 180°.', () => go(90, 180)], ['|−i⟩: θ = 90°, φ = 270°.', () => go(90, 270)],
    ['Now fix θ = 60° (a 75% chance of 0) and sweep φ all the way round.', async () => { await go(60, 0); await QC.tween(3200, u => { const p = 360 * u; b.set(at(60, p), true); ps.value = Math.round(p) % 360; }); }]].map(s => [s[0], s[1], 1100]);
  K.loop(steps);
  K.example([
    ['Worked example: θ = 90°, φ = 90°.', () => go(0, 0, 500), 400],
    ['Half of θ is 45°, and cos 45° = sin 45° ≈ 0.707.', () => go(90, 0, 1000), 1300],
    ['e to the i·90° is i, so the state is 0.707|0⟩ + 0.707i|1⟩ = |+i⟩.', () => go(90, 90, 1200), 1500],
    ['It sits on the +Y axis. Each outcome has a 0.707² = 50% chance.', null, 1300],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-14'] = { steps: [[[0,0]],[[1,18]],[[19,36]],[[37,54]],[[55,72]],[[73,90]],[[91,108]],[[110,190,2]],[[191,200]],[[201,220]],[[221,244]],[[245,245]]],
  chapters: [[0,8,"",1],[8,4,"[data-ex]",8]], talks: {} };
