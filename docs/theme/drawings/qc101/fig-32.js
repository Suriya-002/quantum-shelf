/* Step 32: an even mix of every input, and one random answer */
QC.fig('fig-32', root => {
  const K = QC.kit(root);
  const H = new QC.Hist(K.$('#f32-h'), { labels: ['000', '001', '010', '011', '100', '101', '110', '111'], title: 'measured results', tall: 186, aspect: 1.6, aspectNarrow: 1.3, height: 1.5, fmt: (v, i) => H.counts[i] + '' });
  const reg = new QC.Register({ spheres: [K.$('#f32-q0'), K.$('#f32-q1'), K.$('#f32-q2')], bars: K.$('#f32-bars') }, { n: 3, barsMode: 'prob', barsOpts: { aspect: 1.6, aspectNarrow: 1.3, height: 1.5, title: 'chances' } });
  const ops = [{ g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'H', q: 2 }, { g: 'M', q: 0 }, { g: 'M', q: 1 }, { g: 'M', q: 2 }];
  const circ = new QC.Circuit(K.$('#f32-c'), { n: 3, ops, colW: 64, scale: 1.2 });
  const once = async slow => { circ.mark(-1); await reg.reset(); await QC.sleep(300);
    K.say('A Hadamard on each qubit…'); for (let i = 0; i < 3; i++) { await circ.run(i, reg); await QC.sleep(slow ? 600 : 250); }
    K.say('All eight strings now have the same chance, 12.5%.'); await QC.sleep(slow ? 1600 : 1000);
    circ.mark(4); const idx = await reg.measureAll(); H.add(idx); circ.mark(5); K.say('Measured: ' + idx.toString(2).padStart(3, '0') + ', one string picked at random.'); };
  const many = async k => { for (let i = 0; i < k; i++) { H.add(Math.floor(QC.chance() * 8)); if (i % 4 === 0) await QC.sleep(16); } K.say('After ' + H.total + ' shots the counts are roughly even: no better than random guessing.'); };
  K.loop([['', () => once(), 1400], ['', () => once(), 1400], ['Now 200 more shots.', () => many(200), 2000], ['Clearing the counts.', async () => { H.clear(); await QC.sleep(400); }]]);
  K.on('[data-act="one"]', () => once());
  K.on('[data-act="many"]', () => many(200));
  K.on('[data-act="clear"]', async () => { H.clear(); K.say('Counts cleared.'); });
  K.example([['Worked example: H on three qubits, then measure.', null, 500], ['', () => once(true), 600],
    ['Each string had amplitude 0.707 × 0.707 × 0.707 ≈ 0.354, a chance of 1 ÷ 8 = 12.5%. One shot gives one of them.', null, 1600]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-32'] = { steps: [[[0,0]],[[2,2],[12,38,2],[44,70,2],[76,100,2],[101,101]],[[109,121]],[[123,159,2],[165,191,2],[197,221,2],[222,222]],[[230,242]],[[243,258]],[[259,260]],[[263,263]],[[264,300]],[[304,334],[339,364]],[[372,384]],[[385,385]]],
  chapters: [[0,3,"[data-act=one]",1],[3,2,"[data-act=one]",3],[5,2,"",5],[7,5,"[data-ex]",7]], talks: {} };
