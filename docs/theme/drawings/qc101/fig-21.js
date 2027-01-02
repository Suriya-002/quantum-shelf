/* Step 21: chains of gates, compared side by side */
QC.fig('fig-21', root => {
  const K = QC.kit(root);
  const v0 = QC.blochOf(QC.st1([0.6], [0.8]), 0);
  const A = new QC.Bloch(K.$('#f21-a'), { vec: v0, title: 'H, X, H', aspect: 1.05 });
  const B = new QC.Bloch(K.$('#f21-b'), { vec: v0, title: 'Z', aspect: 1.05 });
  const title = (a, b) => { A.opts.title = a; B.opts.title = b; A.view.dirty = B.view.dirty = true; };
  const both = v => Promise.all([A.moveTo(v, 500), B.moveTo(v, 500)]);
  async function cmp(ga, gb, ta, tb, start) {
    title(ta, tb); await both(start || v0); await QC.sleep(300);
    for (const g of ga) await A.gate(g);
    for (const g of gb) await B.gate(g);
  }
  const hxh = () => cmp(['H', 'X', 'H'], ['Z'], 'H, X, H', 'Z'), hzh = () => cmp(['H', 'Z', 'H'], ['X'], 'H, Z, H', 'X');
  const ord = () => cmp(['H', 'Z'], ['Z', 'H'], 'H then Z', 'Z then H', [0, 0, 1]);
  K.loop([
    ['Left: H, then X, then H. Right: a single Z. Both start from 0.6|0⟩ + 0.8|1⟩.', hxh, 300],
    ['Both arrows end in the same place: H X H = Z.', null, 1800],
    ['Left: H, Z, H. Right: X.', hzh, 300],
    ['Same place again: H Z H = X.', null, 1800],
    ['Now the same two gates in opposite orders, starting from |0⟩.', ord, 300],
    ['Different places: H then Z gives |−⟩, but Z then H gives |+⟩. Order matters.', null, 2200],
  ]);
  K.on('[data-act="hxh"]', async () => { K.say('H X H on the left, Z on the right.'); await hxh(); K.say('Same end point: H X H = Z.'); });
  K.on('[data-act="hzh"]', async () => { K.say('H Z H on the left, X on the right.'); await hzh(); K.say('Same end point: H Z H = X.'); });
  K.on('[data-act="ord"]', async () => { K.say('H then Z on the left, Z then H on the right, from |0⟩.'); await ord(); K.say('Different end points: |−⟩ and |+⟩.'); });
  K.example([
    ['Worked example: H Z H on |0⟩ (left) against X on |0⟩ (right).', async () => { title('H, Z, H', 'X'); await both([0, 0, 1]); }, 700],
    ['H|0⟩ = |+⟩.', () => A.gate('H'), 700],
    ['Z|+⟩ = |−⟩: the arrow swings from +X to −X.', () => A.gate('Z'), 700],
    ['H|−⟩ = |1⟩.', () => A.gate('H'), 700],
    ['And X|0⟩ = |1⟩ on the right: the same state.', () => B.gate('X'), 1200],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-21'] = { steps: [[[0,0]],[[1,3],[14,38]],[[39,66]],[[67,94]],[[95,122]],[[127,127]],[[128,165]],[[166,193]],[[194,221]],[[222,249]],[[254,254]],[[255,292]],[[293,320]],[[321,325]],[[349,376]],[[381,381]],[[382,391]],[[392,415]],[[416,418],[420,443]],[[444,446],[448,471]],[[472,474],[476,499]]],
  chapters: [[0,6,"[data-act=hxh]",1],[6,5,"[data-act=hzh]",6],[11,5,"[data-act=ord]",11],[16,5,"[data-ex]",16]], talks: {} };
