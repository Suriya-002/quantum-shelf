/* Step 18: the Hadamard, a half-turn about the diagonal axis */
QC.fig('fig-18', root => {
  const K = QC.kit(root), { V, col, FONT } = QC, n = V.norm([1, 0, 1]);
  const b = new QC.Bloch(K.$('#f18-s'), {
    vec: [0, 0, 1], readout: K.$('#f18-ro'), title: 'one qubit',
    extra: v => { v.line(V.mul(n, -1.45), V.mul(n, 1.45), { color: col.violet, width: 1.6, dash: [3, 5], alpha: 0.45 }); v.text(V.mul(n, -1.6), 'H axis', { font: '700 12px ' + FONT, color: col.violet, alpha: 0.7 }); },
  });
  const ST = { 0: [[0, 0, 1], '|0⟩'], 1: [[0, 0, -1], '|1⟩'], i: [[0, 1, 0], '|+i⟩'] };
  K.loop([
    ['Start at |0⟩.', () => b.moveTo(ST[0][0], 500), 600],
    ['H turns it 180° about the tilted axis: |0⟩ becomes |+⟩, an even mix.', () => b.gate('H'), 900],
    ['A second H turns it back to |0⟩. H then H does nothing.', () => b.gate('H'), 900],
    ['Start at |1⟩.', () => b.moveTo(ST[1][0], 700), 600],
    ['H turns |1⟩ into |−⟩: an even mix with a minus sign.', () => b.gate('H'), 900],
    ['And back to |1⟩.', () => b.gate('H'), 900],
    ['Start at |+i⟩, on the Y axis.', () => b.moveTo(ST.i[0], 700), 600],
    ['H flips it across to |−i⟩, because Y is at right angles to H’s axis.', () => b.gate('H'), 1200],
  ]);
  K.on('[data-g="H"]', async () => { await b.gate('H'); K.say('H: a half-turn about the axis halfway between X and Z.'); });
  root.querySelectorAll('[data-st]').forEach(btn => btn.addEventListener('click', K.lock(async () => { const [v, nm] = ST[btn.dataset.st]; await b.moveTo(v, 600); K.say('Now at ' + nm + '. Press H.'); })));
  K.example([
    ['Worked example: start at 0.6|0⟩ + 0.8|1⟩.', () => b.moveTo(QC.blochOf(QC.st1([0.6], [0.8]), 0), 700), 800],
    ['New first amplitude: (0.6 + 0.8) ÷ √2 ≈ 0.990. New second: (0.6 − 0.8) ÷ √2 ≈ −0.141.', () => b.gate('H'), 1500],
    ['0.990|0⟩ − 0.141|1⟩: 0 now comes up 98% of the time.', null, 1300],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-18'] = { steps: [[[10,10]],[[11,35]],[[39,63]],[[67,80]],[[81,105]],[[109,133]],[[137,150]],[[151,175]],[[179,192]],[[193,217]],[[221,221]]],
  chapters: [[0,8,"",0],[8,3,"[data-ex]",8]], talks: {} };
