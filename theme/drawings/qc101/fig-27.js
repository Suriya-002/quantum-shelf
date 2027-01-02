/* Step 27: the Bell circuit, measured many times */
QC.fig('fig-27', root => {
  const K = QC.kit(root);
  const H = new QC.Hist(K.$('#f27-h'), { labels: ['00', '01', '10', '11'], title: 'measured results', tall: 200, aspect: 1.5, aspectNarrow: 1.3, height: 1.6, fmt: (v, i) => H.counts[i] + '' });
  const reg = new QC.Register({ spheres: [K.$('#f27-q0'), K.$('#f27-q1')], bars: K.$('#f27-bars') }, { n: 2, barsMode: 'amp', barsOpts: { aspect: 1.5, aspectNarrow: 1.3, height: 1.2, title: 'amplitudes' } });
  const res = [0, 0];
  const ops = [{ g: 'H', q: 0, say: 'H on q0: (|00⟩ + |01⟩) ÷ √2. q0 is an even mix.' }, { g: 'CX', c: 0, t: 1, say: 'CNOT: |01⟩ becomes |11⟩. Now (|00⟩ + |11⟩) ÷ √2, and both arrows shrink to nothing.' },
    { g: 'M', q: 0, say: 'Measure q0…', onResult: b => { res[0] = b; K.say('q0 read ' + b + ', and q1’s arrow snapped to ' + b + ' too.'); } },
    { g: 'M', q: 1, say: '', onResult: b => { res[1] = b; H.add(res[1] * 2 + res[0]); K.say('q1 read ' + b + '. Result: ' + res[1] + res[0] + '.'); } }];
  const circ = new QC.Circuit(K.$('#f27-c'), { n: 2, ops, colW: 72, scale: 1.25 });
  const once = async () => { circ.mark(-1); await reg.reset(); await QC.sleep(400); for (let i = 0; i < ops.length; i++) { if (ops[i].say) K.say(ops[i].say); await circ.run(i, reg); await QC.sleep(i < 2 ? 1200 : 900); } };
  const fast = async k => { for (let i = 0; i < k; i++) { H.add(QC.chance() < 0.5 ? 0 : 3); if (i % 3 === 0) await QC.sleep(30); } K.say('After ' + H.total + ' shots: 00 → ' + H.counts[0] + ', 11 → ' + H.counts[3] + ', and 01 and 10 never.'); };
  K.loop([['', once, 800], ['', once, 800], ['Now 50 more shots, without the animation.', () => fast(50), 2000], ['Clearing the counts.', async () => { H.clear(); await QC.sleep(500); }]]);
  K.on('[data-act="run"]', once);
  K.on('[data-act="shots"]', () => fast(50));
  K.on('[data-act="clear"]', async () => { H.clear(); K.say('Counts cleared.'); });
  K.example([
    ['Worked example: start from |00⟩.', async () => { circ.mark(-1); await reg.reset(); }, 600],
    ['H on q0: |00⟩ → 0.707|00⟩ + 0.707|01⟩.', () => circ.run(0, reg), 1500],
    ['CNOT flips q1 where q0 is 1: |01⟩ → |11⟩. Now 0.707|00⟩ + 0.707|11⟩.', () => circ.run(1, reg), 1600],
    ['Chances: 00 at 0.707² = 50%, 11 at 50%, 01 and 10 at 0%.', null, 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-27'] = { seed: '6', steps: [[[0,0]],[[1,3],[12,37]],[[41,62]],[[63,75]],[[76,82],[88,88]],[[89,91],[93,129]],[[133,154]],[[155,167]],[[168,174],[180,180]],[[181,183],[185,195]],[[196,196]],[[197,201]],[[208,232]],[[236,253]],[[254,254]]],
  chapters: [[0,5,"[data-act=run]",1],[5,4,"[data-act=run]",5],[9,2,"",9],[11,4,"[data-ex]",11]], talks: {} };
