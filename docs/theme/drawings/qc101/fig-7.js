/* Step 7: a matrix moves the whole plane */
QC.fig('fig-7', root => {
  const K = QC.kit(root), { col, num } = QC;
  const pl = new QC.Plane(K.$('#f7-s'), { range: 1.3, step: 0.25, tickEvery: 2, names: ['|0⟩', '|1⟩'], circle: 1 });
  pl.set('e0', { v: [1, 0], warp: true, color: col.ice, width: 2.4, label: 'column 1' });
  pl.set('e1', { v: [0, 1], warp: true, color: col.violet, width: 2.4, label: 'column 2' });
  pl.set('psi', { v: [0.6, 0.8], warp: true, label: a => { const t = pl.T(a.v); return '(' + num(t[0], 2) + ', ' + num(t[1], 2) + ')'; } });
  const A = { X: Math.PI / 4, Z: 0, H: Math.PI / 8 }, hist = [];
  const cur = () => { const t = pl.T([0.6, 0.8]); return '(' + num(t[0], 3) + ', ' + num(t[1], 3) + ')'; };
  const apply = async g => { if (hist[hist.length - 1] === A[g]) hist.pop(); else hist.push(A[g]); await pl.flip(A[g]); };      /* the same flip twice undoes itself */
  const reset = async () => { while (hist.length) await pl.flip(hist.pop(), 700); };
  const msg = { X: 'X flips the plane over the diagonal. The amplitudes swap.', Z: 'Z flips the plane over the |0⟩ axis. The second amplitude changes sign.', H: 'H flips the plane over the line at 22.5°, halfway between |0⟩ and the diagonal.' };
  K.loop([
    [msg.X, () => apply('X'), 400], [() => 'The state is now ' + cur() + '. Apply X again to swap back.', () => apply('X'), 1200],
    [msg.Z, () => apply('Z'), 400], [() => 'The state is now ' + cur() + '. Z again restores it.', () => apply('Z'), 1200],
    [msg.H, () => apply('H'), 400], [() => 'The state is now ' + cur() + '. H again restores it.', () => apply('H'), 1200],
  ]);
  ['X', 'Z', 'H'].forEach(g => K.on('[data-act="' + g + '"]', async () => { K.say(msg[g]); await apply(g); K.say(msg[g] + ' The state is now ' + cur() + '.'); }));
  K.on('[data-act="reset"]', async () => { K.say('Undoing each flip in reverse order.'); await reset(); K.say('Back to normal: the state is (0.6, 0.8).'); });
  K.example([
    ['Worked example: X on the state (0.6, 0.8).', reset, 500],
    ['First row (0, 1) times the column: 0 × 0.6 + 1 × 0.8 = 0.8.', null, 1500],
    ['Second row (1, 0) times the column: 1 × 0.6 + 0 × 0.8 = 0.6.', null, 1400],
    ['So the state becomes (0.8, 0.6). Watch the plane flip over the diagonal.', () => apply('X'), 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-7'] = { steps: [[[0,0]],[[1,26]],[[27,52]],[[53,78]],[[79,104]],[[105,130]],[[131,156]],[[157,157]],[[158,158]],[[159,159]],[[160,185]]],
  chapters: [[0,7,"",1],[7,4,"[data-ex]",7]], talks: {} };
