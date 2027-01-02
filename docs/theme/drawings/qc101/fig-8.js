/* Step 8: unitary keeps the circle; a stretch breaks it */
QC.fig('fig-8', root => {
  const K = QC.kit(root), { col } = QC, S2 = QC.S2;
  const pl = new QC.Plane(K.$('#f8-s'), { range: 1.6, step: 0.4, names: ['|0⟩', '|1⟩'], circle: 1 });
  pl.dots = Array.from({ length: 16 }, (_, i) => ({ p: [Math.cos(i * QC.TAU / 16), Math.sin(i * QC.TAU / 16)], warp: true, r: 0.05, color: i === 2 ? col.heat : col['gold-bright'] }));
  pl.set('plus', { v: [S2, S2], warp: true, color: col.green, label: '|+⟩' });
  pl.set('minus', { v: [S2, -S2], warp: true, color: col.violet, label: '|−⟩' });
  let mode = 'id';
  const reset = async () => { if (mode === 'x') await pl.flip(Math.PI / 4, 800); else if (mode === 'st') await pl.warp([[1, 0], [0, 1]], 900); mode = 'id'; };
  const doX = async () => { await reset(); await pl.flip(Math.PI / 4); mode = 'x'; };
  const doS = async () => { await reset(); await pl.warp([[1.5, 0], [0, 0.5]], 1300); mode = 'st'; };
  const sx = 'X flipped the plane: the dots stay on the circle. |+⟩ did not move (eigenvalue +1); |−⟩ now points the other way (eigenvalue −1).';
  const ss = 'The stretch pulls the dots off the circle into an oval. Lengths changed, so probabilities would no longer add up to 1: not a gate.';
  K.loop([
    ['A ring of states, all on the circle of radius 1.', reset, 900],
    ['Apply X, a unitary gate.', doX, 300], [sx, null, 2400],
    ['Now a stretch: rows (1.5, 0) and (0, 0.5).', doS, 300], [ss, null, 2400],
  ]);
  K.on('[data-act="X"]', async () => { await doX(); K.say(sx); });
  K.on('[data-act="S"]', async () => { await doS(); K.say(ss); });
  K.on('[data-act="reset"]', async () => { await reset(); K.say('Back to normal.'); });
  K.example([
    ['Worked example: are |+⟩ and |−⟩ eigenvectors of X?', reset, 600],
    ['X swaps the amplitudes. |+⟩ = (0.707, 0.707) swaps to (0.707, 0.707): the same. Eigenvalue +1.', doX, 1500],
    ['|−⟩ = (0.707, −0.707) swaps to (−0.707, 0.707), which is −1 times |−⟩. Eigenvalue −1.', null, 1800],
    ['Both arrows kept length 1, and so did every dot, as a unitary must.', null, 1200],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-8'] = { steps: [[[1,1]],[[2,27]],[[28,28]],[[29,70]],[[71,71]],[[72,89]],[[90,115]],[[116,116]],[[117,117]]],
  chapters: [[0,5,"",0],[5,4,"[data-ex]",5]], talks: {} };
