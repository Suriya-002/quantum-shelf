/* Step 4: complex numbers as arrows */
QC.fig('fig-4', root => {
  const K = QC.kit(root), { col, num, MONO } = QC;
  const zl = z => num(z[0], 2) + (z[1] < 0 ? ' − ' : ' + ') + num(Math.abs(z[1]), 2) + 'i';
  const pl = new QC.Plane(K.$('#f4-s'), {
    range: 5.6, step: 1, tickEvery: 2, names: ['real', 'imaginary'], imag: true, circle: 5,
    extra: (v, P) => {
      const a = P.get('z'); if (!a) return; const t = a.v;
      v.line(P.W([t[0], 0]), P.W(t), { color: col['ink-3'], width: 1.4, dash: [4, 4] });
      v.line(P.W([0, t[1]]), P.W(t), { color: col['ink-3'], width: 1.4, dash: [4, 4] });
      if (Math.abs(t[0]) > 0.2) v.text(P.W([t[0], 0]), num(t[0], 2), { font: '700 12px ' + MONO, color: col.heat, dy: t[1] >= 0 ? 14 : -14 });
      if (Math.abs(t[1]) > 0.2) v.text(P.W([0, t[1]]), num(t[1], 2) + 'i', { font: '700 12px ' + MONO, color: col.violet, dx: t[0] >= 0 ? -22 : 22 });
    },
  });
  pl.set('z', { v: [3, 4], label: a => zl(a.v) + '   (length ' + num(Math.hypot(a.v[0], a.v[1]), 2) + ')' });
  const z = () => pl.get('z').v.map(x => Math.round(x * 1000) / 1000);
  const mulI = async () => { const [x, y] = z(); await pl.to('z', [-y, x], 900, 'ccw'); };
  const neg = async () => { const [x, y] = z(); await pl.to('z', [-x, -y], 1100, 'ccw'); };
  const conj = async () => { const [x, y] = z(); await pl.to('z', [x, -y], 900); };
  K.loop([
    ['Here is 3 + 4i: 3 across and 4 up. Its length is 5.', () => pl.to('z', [3, 4], 600), 900],
    ['Multiply by i: a quarter-turn. 3 + 4i becomes −4 + 3i, still length 5.', mulI, 700],
    ['Multiply by i again: another quarter-turn, to −3 − 4i.', mulI, 600],
    ['Again: 4 − 3i.', mulI, 600],
    ['A fourth time brings it back to 3 + 4i. Four quarter-turns make a full turn.', mulI, 900],
    ['The conjugate flips the sign of the imaginary part: 3 − 4i, a mirror image.', conj, 900],
    ['Conjugate again to get 3 + 4i back.', conj, 700],
    ['Multiplying by −1 is a half-turn: −3 − 4i.', neg, 700],
    ['And once more back to 3 + 4i.', neg, 900],
  ]);
  K.on('[data-act="i"]', async () => { await mulI(); K.say('× i: a quarter-turn. Now ' + zl(z()) + '.'); });
  K.on('[data-act="neg"]', async () => { await neg(); K.say('× −1: a half-turn. Now ' + zl(z()) + '.'); });
  K.on('[data-act="conj"]', async () => { await conj(); K.say('Conjugate: the imaginary part changes sign. Now ' + zl(z()) + '.'); });
  K.on('[data-act="new"]', async () => {
    let a, b; do { a = Math.round(QC.chance() * 8 - 4); b = Math.round(QC.chance() * 8 - 4); } while ((!a && !b) || Math.hypot(a, b) > 5.4);
    await pl.to('z', [a, b], 800); K.say('A new number: ' + zl([a, b]) + ', with length √(' + (a * a) + ' + ' + (b * b) + ') = ' + num(Math.hypot(a, b), 2) + '.');
  });
  K.example([
    ['Worked example: z = 3 + 4i.', () => pl.to('z', [3, 4], 700), 600],
    ['Its length is √(3 × 3 + 4 × 4) = √25 = 5, so its length squared is 25.', null, 1500],
    ['Multiply by i: i × (3 + 4i) = 3i + 4i² = 3i − 4.', mulI, 900],
    ['The result is −4 + 3i, still length 5. The arrow turned a quarter-turn.', null, 1200],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-4'] = { steps: [[[12,12]],[[13,30]],[[31,48]],[[49,66]],[[67,84]],[[85,102]],[[103,120]],[[121,142]],[[143,164]],[[178,178]],[[179,179]],[[180,197]],[[198,198]]],
  chapters: [[0,9,"",0],[9,4,"[data-ex]",9]], talks: {} };
