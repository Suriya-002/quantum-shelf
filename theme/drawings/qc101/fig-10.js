/* Step 10: shots and the histogram */
QC.fig('fig-10', root => {
  const K = QC.kit(root);
  const v0 = QC.blochOf(QC.st1([0.6], [0.8]), 0);
  const H = new QC.Hist(K.$('#f10-h'), { labels: ['0', '1'], title: 'results so far', aspect: 1.15, aspectNarrow: 1.25, height: 1.9, fmt: (v, i) => H.counts[i] + ' (' + Math.round(v * 100) + '%)' });
  const b = new QC.Bloch(K.$('#f10-b'), { vec: v0, title: 'the qubit: 0.6|0⟩ + 0.8|1⟩', aspect: 1.15, hist: H });
  const report = () => { const n = H.total, z = H.counts[0]; K.say('After ' + n + ' shot' + (n === 1 ? '' : 's') + ': 0 came up ' + z + ' times (' + Math.round(z / Math.max(1, n) * 100) + '%) and 1 came up ' + (n - z) + ' times. The true chances are 36% and 64%.'); };
  const slow = async k => { for (let i = 0; i < k; i++) { await b.measure({ ms: 300 }); report(); await QC.sleep(250); await b.moveTo(v0, 300); } };
  const fast = async k => { for (let i = 0; i < k; i++) { H.add(QC.chance() < 0.36 ? 0 : 1); if (i % Math.max(1, Math.round(k / 60)) === 0) { report(); await QC.sleep(16); } } report(); };
  K.loop([
    ['Each shot measures the qubit: the arrow snaps to |0⟩ or |1⟩.', () => { H.clear(); return slow(5); }, 900],
    ['Five shots are too few: the bars are lumpy. Run 95 more.', () => fast(95), 1600],
    ['Now 900 more, for 1,000 in all.', () => fast(900), 2200],
  ]);
  K.on('[data-act="1"]', () => slow(1));
  K.on('[data-act="10"]', () => slow(10));
  K.on('[data-act="100"]', () => fast(100));
  K.on('[data-act="clear"]', async () => { H.clear(); await b.moveTo(v0, 300); K.say('Cleared.'); });
  K.example([
    ['Worked example: 1,000 shots of 0.6|0⟩ + 0.8|1⟩. Expect 1,000 × 0.36 = 360 zeros.', () => { H.clear(); return b.moveTo(v0, 300); }, 1400],
    ['Running the shots…', () => fast(1000), 600],
    [() => 'This run gave ' + H.counts[0] + ' zeros. The typical wobble is √(1,000 × 0.36 × 0.64) ≈ 15, so anything from about 345 to 375 is ordinary luck.', null, 2000],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-10'] = { seed: '1', steps: [[[0,0]],[[1,13]],[[14,35]],[[36,58]],[[59,80]],[[81,102]],[[103,128]],[[129,148]],[[149,150]],[[155,173]],[[174,174]]],
  chapters: [[0,8,"",1],[8,3,"[data-ex]",8]], talks: {"6":"Five shots are too few: the bars are lumpy. Run 95 more.","7":"Now 900 more, for 1,000 in all.","9":"Running the shots…"} };
