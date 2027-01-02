/* Step 12: measurement collapses the state */
QC.fig('fig-12', root => {
  const K = QC.kit(root);
  const v0 = QC.blochOf(QC.st1([0.6], [0.8]), 0);
  const H = new QC.Hist(K.$('#f12-h'), { labels: ['0', '1'], title: 'first readings of fresh copies', aspect: 1.15, aspectNarrow: 1.25, height: 1.9, fmt: (v, i) => H.counts[i] + ' (' + Math.round(v * 100) + '%)' });
  const b = new QC.Bloch(K.$('#f12-b'), { vec: v0, title: 'the qubit', aspect: 1.15 });
  let fresh = true;
  const prep = async ms => { await b.moveTo(v0, ms || 500); fresh = true; };
  const meas = async ms => { const r = await b.measure({ ms: ms || 380 }); if (fresh) H.add(r); fresh = false; return r; };
  K.loop([
    ['Prepare 0.6|0⟩ + 0.8|1⟩: a 36% chance of 0 and 64% of 1.', () => prep(), 900],
    ['Measure.', async () => { const r = await meas(); K.say('Measured ' + r + '. The qubit is now |' + r + '⟩.'); }, 1200],
    ['Measure again…', async () => { const r = await meas(); K.say('Again ' + r + ': the answer repeats. The superposition is gone.'); }, 1400],
    ['Only a fresh preparation brings the tilted arrow back.', () => prep(), 900],
    ['Measure the fresh copy.', async () => { const r = await meas(); K.say('This copy gave ' + r + '.'); }, 1100],
    ['Now 40 fresh copies, measured once each.', async () => { for (let i = 0; i < 40; i++) { await prep(120); await meas(140); } K.say('After ' + H.total + ' fresh copies: ' + H.counts[0] + ' zeros and ' + H.counts[1] + ' ones, close to 36% and 64%.'); }, 2000],
  ]);
  K.on('[data-act="prep"]', async () => { await prep(); K.say('Prepared 0.6|0⟩ + 0.8|1⟩.'); });
  K.on('[data-act="meas"]', async () => { const r = await meas(); K.say('Measured ' + r + '. The qubit is now |' + r + '⟩.'); });
  K.on('[data-act="again"]', async () => { const r = await meas(); K.say('Measured ' + r + ' again. A measured qubit keeps its answer.'); });
  K.on('[data-act="many"]', async () => { for (let i = 0; i < 50; i++) { await prep(100); await meas(120); } K.say('After ' + H.total + ' fresh copies: ' + H.counts[0] + ' zeros (' + Math.round(H.counts[0] / H.total * 100) + '%) and ' + H.counts[1] + ' ones.'); });
  K.example([
    ['Worked example: prepare 0.6|0⟩ + 0.8|1⟩. Chance of 0 = 0.6² = 0.36, chance of 1 = 0.8² = 0.64.', () => prep(), 1500],
    ['Measure it.', async () => { const r = await meas(); K.say('The first reading is ' + r + ', so the qubit is now |' + r + '⟩.'); }, 1400],
    ['Measure again: the chance of the same answer is 100%.', async () => { const r = await meas(); K.say('The second reading is ' + r + ' again.'); }, 1400],
    ['Over 100 fresh copies, expect about 36 zeros.', async () => { H.clear(); for (let i = 0; i < 100; i++) { b.set(v0); fresh = true; H.add(QC.chance() < 0.36 ? 0 : 1); if (i % 4 === 0) await QC.sleep(16); } K.say('This time: ' + H.counts[0] + ' zeros and ' + H.counts[1] + ' ones out of 100.'); }, 1400],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-12'] = { seed: '14', steps: [[[10,10]],[[11,24]],[[25,28],[32,38]],[[39,48]],[[49,62]],[[68,524,6],[526,526]],[[527,536]],[[537,550]],[[551,554],[558,564]],[[565,572]]],
  chapters: [[0,6,"",0],[6,4,"[data-ex]",6]], talks: {} };
