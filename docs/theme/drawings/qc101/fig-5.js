/* Step 5: a state as a column, built tip to tail */
QC.fig('fig-5', root => {
  const K = QC.kit(root), { col, num } = QC, S2 = QC.S2;
  const pl = new QC.Plane(K.$('#f5-s'), { range: 1.3, step: 0.25, tickEvery: 2, names: ['|0⟩', '|1⟩'], circle: 1 });
  pl.set('a', { v: [0.6, 0], color: col.ice, width: 2.6, label: 'a|0⟩', mid: true, dy: -11 });
  pl.set('b', { from: [0.6, 0], v: [0.6, 0.8], color: col.ice, width: 2.6, label: 'b|1⟩', mid: true, dx: 20 });
  pl.set('psi', { v: [0.6, 0.8], label: a => '(' + num(a.v[0], 3) + ', ' + num(a.v[1], 3) + ')' });
  async function build(a, b) {
    pl.set('psi', { hidden: true }); pl.set('b', { hidden: true }); pl.set('a', { v: [0, 0] });
    await pl.to('a', [a, 0], 650);
    pl.set('b', { from: [a, 0], v: [a, 0], hidden: false }); await pl.to('b', [a, b], 650);
    pl.set('psi', { v: [0, 0], hidden: false }); await pl.to('psi', [a, b], 650);
  }
  async function normalize() {
    await build(1, 1); await QC.sleep(900);
    const A = pl.get('a'), B = pl.get('b'), P = pl.get('psi');
    await QC.tween(1300, u => { const s = QC.lerp(1, S2, QC.ease(u)); A.v = [s, 0]; B.from = [s, 0]; B.v = [s, s]; P.v = [s, s]; pl.view.dirty = true; });
  }
  K.loop([
    ['Build 0.6|0⟩ + 0.8|1⟩: go 0.6 along |0⟩, then 0.8 along |1⟩.', () => build(0.6, 0.8), 1200],
    ['The gold arrow ends on the circle: 0.36 + 0.64 = 1, a valid state.', null, 1500],
    ['Now 0.8|0⟩ − 0.6|1⟩: a negative amplitude points the other way.', () => build(0.8, -0.6), 1300],
    ['|0⟩ + |1⟩ lands outside the circle: 1 + 1 = 2, too long.', () => build(1, 1), 1300],
    ['Divide both by √2 and it shrinks onto the circle: 0.707|0⟩ + 0.707|1⟩.', async () => { const A = pl.get('a'), B = pl.get('b'), P = pl.get('psi'); await QC.tween(1300, u => { const s = QC.lerp(1, S2, QC.ease(u)); A.v = [s, 0]; B.from = [s, 0]; B.v = [s, s]; P.v = [s, s]; pl.view.dirty = true; }); }, 1500],
  ]);
  K.on('[data-act="a"]', async () => { await build(0.6, 0.8); K.say('0.6|0⟩ + 0.8|1⟩ is the column (0.6, 0.8). 0.36 + 0.64 = 1.'); });
  K.on('[data-act="b"]', async () => { await build(0.8, -0.6); K.say('0.8|0⟩ − 0.6|1⟩ is the column (0.8, −0.6). 0.64 + 0.36 = 1.'); });
  K.on('[data-act="norm"]', async () => { K.say('|0⟩ + |1⟩ has length √2, so divide both amplitudes by √2.'); await normalize(); K.say('Normalized: (0.707, 0.707). Each amplitude squares to 0.5.'); });
  K.example([
    ['Worked example: 0.6|0⟩ + 0.8|1⟩.', null, 500],
    ['The amplitudes are 0.6 and 0.8, so the column is (0.6, 0.8).', () => build(0.6, 0.8), 1000],
    ['Check: 0.6 × 0.6 + 0.8 × 0.8 = 0.36 + 0.64 = 1. It ends on the circle, so it is valid.', null, 1600],
    ['Reading it gives 0 with a chance of 36% and 1 with a chance of 64%.', null, 1200],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-5'] = { steps: [[[0,0]],[[1,39]],[[40,40]],[[41,79]],[[80,118]],[[119,144]],[[145,145]],[[146,184]],[[185,185]],[[186,186]]],
  chapters: [[0,6,"",1],[6,4,"[data-ex]",6]], talks: {} };
