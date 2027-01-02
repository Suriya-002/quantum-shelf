/* Step 9: the tensor product, bar by bar */
QC.fig('fig-9', root => {
  const K = QC.kit(root), S2 = QC.S2, { num } = QC;
  const o = { tall: 235, mode: 'val', aspect: 1.35, aspectNarrow: 1.25, height: 1.6, max: 1 };
  const A = new QC.Bars(K.$('#f9-a'), Object.assign({ labels: ['|0⟩', '|1⟩'], title: 'qubit A', values: [0.6, 0.8] }, o));
  const B = new QC.Bars(K.$('#f9-b'), Object.assign({ labels: ['|0⟩', '|1⟩'], title: 'qubit B', values: [S2, S2] }, o));
  const AB = new QC.Bars(K.$('#f9-ab'), { labels: ['|00⟩', '|01⟩', '|10⟩', '|11⟩'], title: 'A ⊗ B (A’s digit on the left)', tall: 290, mode: 'val', aspect: 2.2, aspectNarrow: 1.35, height: 1.6, max: 1, values: [0, 0, 0, 0] });
  const SA = { 0: [1, 0], 1: [0, 1], m: [0.6, 0.8] }, SB = { 0: [1, 0], 1: [0, 1], p: [S2, S2] };
  let a = SA.m, b = SB.p;
  const hl = (i) => { A.highlight = i < 0 ? undefined : i >> 1; B.highlight = i < 0 ? undefined : i & 1; AB.highlight = i < 0 ? undefined : i; [A, B, AB].forEach(x => x.view.dirty = true); };
  async function combine(slow) {
    await Promise.all([A.set(a, 500), B.set(b, 500), AB.set([0, 0, 0, 0], 400)]);
    const vals = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) {
      const x = a[i >> 1], y = b[i & 1]; vals[i] = x * y; hl(i);
      K.say(['00', '01', '10', '11'][i] + ': A’s |' + (i >> 1) + '⟩ amplitude × B’s |' + (i & 1) + '⟩ amplitude = ' + num(x, 3) + ' × ' + num(y, 3) + ' = ' + num(x * y, 3));
      await AB.set(vals.slice(), 600); await QC.sleep(slow ? 1100 : 500);
    }
    hl(-1);
  }
  K.loop([
    ['A = 0.6|0⟩ + 0.8|1⟩ and B = |+⟩. Multiply every pair.', async () => { a = SA.m; b = SB.p; await combine(false); }, 1000],
    ['The four chances add up to 1: 0.18 + 0.18 + 0.32 + 0.32.', null, 1600],
    ['A = |1⟩ and B = |0⟩ give all of the amplitude on 10.', async () => { a = SA[1]; b = SB[0]; await combine(false); }, 1400],
    ['A = |0⟩ and B = |+⟩: half on 00, half on 01.', async () => { a = SA[0]; b = SB.p; await combine(false); }, 1400],
  ]);
  root.querySelectorAll('[data-a]').forEach(btn => btn.addEventListener('click', K.lock(async () => { a = SA[btn.dataset.a]; await combine(false); K.say('Every bar of A times every bar of B gives the four bars below.'); })));
  root.querySelectorAll('[data-b]').forEach(btn => btn.addEventListener('click', K.lock(async () => { b = SB[btn.dataset.b]; await combine(false); K.say('Every bar of A times every bar of B gives the four bars below.'); })));
  K.example([
    ['Worked example: A = 0.6|0⟩ + 0.8|1⟩ combined with B = |+⟩.', async () => { a = SA.m; b = SB.p; }, 400],
    ['', () => combine(true), 300],
    ['Check: 0.18 + 0.18 + 0.32 + 0.32 = 1.', null, 1200],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-9'] = { steps: [[[0,0]],[[1,3],[10,22]],[[23,38]],[[39,54]],[[55,70]],[[71,75]],[[76,86]],[[98,102]],[[114,129]],[[130,134]],[[146,171]],[[172,187]],[[188,192]],[[204,208]],[[220,224]],[[225,246]],[[247,262]],[[263,278]],[[279,294]],[[295,299]]],
  chapters: [[0,14,"",1],[14,6,"[data-ex]",14]], talks: {} };
