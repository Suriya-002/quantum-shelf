/* Step 19: S and T turn about Z */
QC.fig('fig-19', root => {
  const K = QC.kit(root);
  const b = new QC.Bloch(K.$('#f19-s'), { vec: [1, 0, 0], readout: K.$('#f19-ro'), angles: true, guides: true, title: 'one qubit' });
  const LB = { T: 'T', S: 'S', Tdg: 'T†', Sdg: 'S†' }, DEG = { T: 45, S: 90, Tdg: -45, Sdg: -90 };
  const steps = [['Start at |+⟩, on the equator.', () => b.moveTo([1, 0, 0], 500), 600]];
  for (let k = 1; k <= 8; k++) steps.push(['T number ' + k + ': the phase is now ' + (45 * k) % 360 + '°' + (k === 2 ? ' (that’s an S)' : k === 4 ? ' (that’s a Z: |−⟩)' : k === 8 ? ' (a full turn: back to |+⟩)' : '') + '.', () => b.gate('T', { label: 'T' }), 350]);
  for (let k = 1; k <= 4; k++) steps.push(['S number ' + k + ': a quarter-turn, to ' + ['|+i⟩', '|−⟩', '|−i⟩', '|+⟩'][k - 1] + '.', () => b.gate('S', { label: 'S' }), 450]);
  K.loop(steps);
  ['T', 'S', 'Tdg', 'Sdg'].forEach(g => K.on('[data-g="' + g + '"]', async () => { await b.gate(g, { label: LB[g] }); K.say(LB[g] + ': a turn of ' + DEG[g] + '° about Z. The chances did not change; only the phase did.'); }));
  K.on('[data-act="rp"]', async () => { await b.moveTo([1, 0, 0], 600); K.say('Back to |+⟩.'); });
  K.example([
    ['Worked example: start at |+⟩.', () => b.moveTo([1, 0, 0], 600), 600],
    ['S multiplies the |1⟩ part by i: 0.707|0⟩ + 0.707i|1⟩ = |+i⟩, φ = 90°.', () => b.gate('S', { label: 'S' }), 1400],
    ['T turns it another 45°, to φ = 135°: the |1⟩ amplitude is 0.707 × (−0.707 + 0.707i) = −0.5 + 0.5i.', () => b.gate('T', { label: 'T' }), 1600],
    ['The chances are still 50% each.', null, 1000],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-19'] = { steps: [[[10,10]],[[11,25]],[[29,43]],[[47,61]],[[65,79]],[[83,97]],[[101,115]],[[119,133]],[[137,151]],[[155,172]],[[176,193]],[[197,214]],[[218,235]],[[239,242],[250,250]],[[251,268]],[[272,286]],[[290,290]]],
  chapters: [[0,13,"",0],[13,4,"[data-ex]",13]], talks: {} };
