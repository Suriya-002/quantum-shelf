/* Step 28: a CHSH test */
QC.fig('fig-28', root => {
  const K = QC.kit(root), { col, FONT, V, num } = QC, D = Math.PI / 180;
  const dir = a => [Math.sin(a * D), 0, Math.cos(a * D)];
  const A_ANG = [0, 90], B_ANG = [45, -45], A_N = ['a', 'a′'], B_N = ['b', 'b′'];
  let ca = -1, cb = -1;
  const deco = (angs, names, pick) => v => angs.forEach((a, i) => { const d = dir(a), on = pick() === i; v.line(V.mul(d, -1.3), V.mul(d, 1.3), { color: on ? col.violet : col['ink-3'], width: on ? 3 : 1.6, alpha: on ? 1 : 0.6, dash: on ? [] : [5, 4] }); v.text(V.mul(d, 1.48), names[i], { font: '800 14px ' + FONT, color: on ? col.violet : col['ink-2'], dx: 17, dy: 5 }); });
  const so = { tall: 290, aspect: 1.15, labels: 'axes', vec: [0, 0, 0] };
  const BA = new QC.Bloch(K.$('#f28-a'), Object.assign({ title: 'Alice’s qubit', extra: deco(A_ANG, A_N, () => ca) }, so));
  const BB = new QC.Bloch(K.$('#f28-b'), Object.assign({ title: 'Bob’s qubit', extra: deco(B_ANG, B_N, () => cb) }, so));
  const EB = new QC.Bars(K.$('#f28-e'), { labels: ['a,b', 'a,b′', 'a′,b', 'a′,b′'], mode: 'amp', title: 'correlations E', tall: 220, aspect: 1.5, aspectNarrow: 1.3, height: 1.1, values: [0, 0, 0, 0], fmt: v => num(v, 2) });
  const SB = new QC.Bars(K.$('#f28-s'), { labels: ['any plan', 'measured S', 'quantum max'], mode: 'val', max: 3, title: 'CHSH score', tall: 220, aspect: 1.5, aspectNarrow: 1.3, height: 1.6, values: [2, 0, 2.83], fmt: v => num(v, 2) });
  SB.opts.colors = [col['ink-3'], col['gold-bright'], col.ice];
  const sum = [0, 0, 0, 0], cnt = [0, 0, 0, 0]; let aPlus = 0, rounds = 0;
  const E = k => cnt[k] ? sum[k] / cnt[k] : 0, Sv = () => E(0) + E(1) + E(2) - E(3);
  const show = ms => Promise.all([EB.set([0, 1, 2, 3].map(E), ms || 120), SB.set([2, Sv(), 2.83], ms || 120)]);
  const round = async slow => {
    ca = QC.chance() < 0.5 ? 0 : 1; cb = QC.chance() < 0.5 ? 0 : 1;
    const k = ca * 2 + cb, Ea = Math.cos((A_ANG[ca] - B_ANG[cb]) * D), a = QC.chance() < 0.5 ? 1 : -1, b = QC.chance() < (1 + Ea) / 2 ? a : -a;
    sum[k] += a * b; cnt[k]++; rounds++; if (a > 0) aPlus++;
    if (slow) { BA.view.dirty = BB.view.dirty = true; await Promise.all([BA.moveTo(V.mul(dir(A_ANG[ca]), a), 450), BB.moveTo(V.mul(dir(B_ANG[cb]), b), 450)]);
      K.say('Round ' + rounds + ': Alice measured along ' + A_N[ca] + ' and got ' + (a > 0 ? '+1' : '−1') + '; Bob measured along ' + B_N[cb] + ' and got ' + (b > 0 ? '+1' : '−1') + '.'); await show(400); await QC.sleep(700);
      await Promise.all([BA.moveTo([0, 0, 0], 300), BB.moveTo([0, 0, 0], 300)]); }
  };
  const report = () => K.say('After ' + rounds + ' rounds: S ≈ ' + num(Sv(), 2) + ', above the limit of 2. Alice got +1 in ' + Math.round(aPlus / rounds * 100) + '% of her rounds, whatever Bob chose.');
  const many = async m => { for (let i = 0; i < m; i++) { await round(false); if (i % 8 === 0) { show(60); BA.view.dirty = BB.view.dirty = true; await QC.sleep(20); } } ca = cb = -1; await show(300); report(); };
  const clear = () => { sum.fill(0); cnt.fill(0); aPlus = 0; rounds = 0; ca = cb = -1; return show(300); };
  K.loop([['Each round, Alice and Bob each pick a direction at random and measure.', clear, 600], ['', () => round(true), 300], ['', () => round(true), 300], ['', () => round(true), 300], ['Now 400 rounds quickly.', () => many(400), 2600]]);
  K.on('[data-act="run"]', () => many(400));
  K.on('[data-act="clear"]', async () => { await clear(); K.say('Cleared.'); });
  K.example([
    ['Worked example: the CHSH score with the best directions.', clear, 500],
    ['Quantum mechanics gives E(a,b) = E(a,b′) = E(a′,b) = 0.707 and E(a′,b′) = −0.707.', () => EB.set([0.707, 0.707, 0.707, -0.707], 900), 1600],
    ['S = 0.707 + 0.707 + 0.707 − (−0.707) = 2.83.', () => SB.set([2, 2.83, 2.83], 900), 1500],
    ['2.83 is bigger than 2, which no pre-arranged plan can reach.', null, 1300],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-28'] = { steps: [[[6,6]],[[7,23]],[[24,50]],[[51,77]],[[78,113]],[[114,119]],[[120,137]],[[138,155]],[[156,156]]],
  chapters: [[0,5,"",0],[5,4,"[data-ex]",5]], talks: {} };
