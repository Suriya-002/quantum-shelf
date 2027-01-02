/* Step 6: the inner product as a shadow */
QC.fig('fig-6', root => {
  const K = QC.kit(root), { col, num } = QC, S2 = QC.S2;
  const pl = new QC.Plane(K.$('#f6-s'), { range: 1.3, step: 0.25, tickEvery: 2, names: ['|0⟩', '|1⟩'], circle: 1 });
  pl.set('psi', { v: [0.6, 0.8], label: 'ψ' });
  pl.set('phi', { v: [1, 0], color: col.ice, label: 'φ' });
  pl.projs = [{ of: 'psi', on: 'phi', label: d => 'overlap ' + num(d, 3) + ' → chance ' + Math.round(d * d * 100) + '%' }];
  const D = { 0: [1, 0], 1: [0, 1], p: [S2, S2], m: [S2, -S2] }, N = { 0: '|0⟩', 1: '|1⟩', p: '|+⟩', m: '|−⟩' };
  const ov = k => 0.6 * D[k][0] + 0.8 * D[k][1];
  const say = k => 'φ = ' + N[k] + ': ⟨φ|ψ⟩ = ' + num(D[k][0], 3) + ' × 0.6 + ' + num(D[k][1], 3) + ' × 0.8 = ' + num(ov(k), 3) + ', chance ' + Math.round(ov(k) * ov(k) * 100) + '%.';
  K.loop([
    [say(0), () => pl.to('phi', D[0], 900, true), 1700],
    [say('p'), () => pl.to('phi', D.p, 900, true), 1700],
    [say(1), () => pl.to('phi', D[1], 900, true), 1700],
    [say('m'), () => pl.to('phi', D.m, 1200, true), 1700],
    ['When φ is at right angles to ψ, the shadow vanishes: zero overlap.', () => pl.to('phi', [0.8, -0.6], 900, true), 1800],
  ]);
  ['0', '1', 'p', 'm'].forEach(k => K.on('[data-act="' + k + '"]', async () => { await pl.to('phi', D[k], 900, true); K.say(say(k)); }));
  K.example([
    ['Worked example: how much does ψ = 0.6|0⟩ + 0.8|1⟩ overlap with |+⟩?', () => pl.to('phi', D.p, 900, true), 700],
    ['Multiply matching amplitudes and add: 0.707 × 0.6 + 0.707 × 0.8 = 0.424 + 0.566 = 0.990.', null, 1800],
    ['Square it: 0.990 × 0.990 ≈ 0.98. A check for |+⟩ says yes 98% of the time.', null, 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-6'] = { steps: [[[18,18]],[[19,36]],[[37,54]],[[55,78]],[[79,96]],[[97,114]],[[115,115]],[[116,116]]],
  chapters: [[0,5,"",0],[5,3,"[data-ex]",5]], talks: {} };
