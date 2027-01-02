/* Step 15: measuring in the X basis = Hadamard, then read */
QC.fig('fig-15', root => {
  const K = QC.kit(root);
  const o = { aspect: 2.0, aspectNarrow: 1.7, height: 1.5 };
  const HZ = new QC.Hist(K.$('#f15-hz'), Object.assign({ labels: ['0', '1'], title: 'Z-basis results', fmt: (v, i) => HZ.counts[i] + '' }, o));
  const HX = new QC.Hist(K.$('#f15-hx'), Object.assign({ labels: ['+', '−'], title: 'X-basis results', fmt: (v, i) => HX.counts[i] + '' }, o));
  const b = new QC.Bloch(K.$('#f15-b'), { vec: [1, 0, 0], title: 'the qubit', aspect: 1.05 });
  let start = [1, 0, 0], sName = '|+⟩';
  const prep = ms => b.moveTo(start, ms || 450);
  const mz = async () => { await prep(); const r = await b.measure(); HZ.add(r); K.say(sName + ' measured in Z gave ' + r + '.'); };
  const mx = async () => { await prep(); await b.gate('H', { ms: 650 }); const r = await b.measure(); HX.add(r); K.say(sName + ' measured in X: H, then read ' + r + ', which means ' + (r ? '−' : '+') + '.'); };
  const setStart = (v, n) => { start = v; sName = n; HZ.clear(); HX.clear(); return prep(); };
  const steps = [['Start from |+⟩.', () => setStart([1, 0, 0], '|+⟩'), 700]];
  for (let i = 0; i < 3; i++) steps.push(['', mz, 700]);
  for (let i = 0; i < 3; i++) steps.push(['', mx, 700]);
  steps.push(['|+⟩ is random in Z but always + in X. Now start from |0⟩.', () => setStart([0, 0, 1], '|0⟩'), 900]);
  for (let i = 0; i < 3; i++) steps.push(['', mz, 700]);
  for (let i = 0; i < 3; i++) steps.push(['', mx, 700]);
  steps.push(['|0⟩ is the reverse: always 0 in Z, random in X.', null, 1800]);
  K.loop(steps);
  K.on('[data-act="s0"]', async () => { await setStart([0, 0, 1], '|0⟩'); K.say('Starting from |0⟩. Counts cleared.'); });
  K.on('[data-act="sp"]', async () => { await setStart([1, 0, 0], '|+⟩'); K.say('Starting from |+⟩. Counts cleared.'); });
  K.on('[data-act="mz"]', mz);
  K.on('[data-act="mx"]', mx);
  K.on('[data-act="clear"]', async () => { HZ.clear(); HX.clear(); K.say('Counts cleared.'); });
  K.example([
    ['Worked example: measure |0⟩ in the X basis.', () => setStart([0, 0, 1], '|0⟩'), 600],
    ['Apply H: H|0⟩ = 0.707|0⟩ + 0.707|1⟩ = |+⟩.', () => b.gate('H'), 900],
    ['Read in Z: 0 or 1 at 50% each.', async () => { const r = await b.measure(); HX.add(r); K.say('This time it read ' + r + ', which means ' + (r ? '−' : '+') + '.'); }, 1500],
    ['Translate back: 0 means + and 1 means −, each 50% of the time.', async () => { for (let i = 0; i < 10; i++) { await prep(200); await b.gate('H', { ms: 250, hold: 60 }); HX.add(await b.measure({ ms: 200 })); } }, 1200],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-15'] = { steps: [[[9,9]],[[10,12],[19,32]],[[33,55]],[[56,78]],[[79,107],[112,118]],[[119,147],[152,158]],[[159,187],[192,198]],[[199,200]],[[208,210],[224,230]],[[231,233],[247,253]],[[254,256],[270,276]],[[277,279],[285,316]],[[317,356]],[[357,360],[365,396]],[[397,397]],[[398,399]],[[407,431]],[[435,448]],[[451,652,3],[654,654]]],
  chapters: [[0,15,"",0],[15,4,"[data-ex]",15]], talks: {} };
