/* Step 49: reading noisy counts */
QC.fig('fig-49', root => {
  const K = QC.kit(root), ro = K.$('#f49-ro');
  const H = new QC.Hist(K.$('#f49-h'), { labels: ['00', '01', '10', '11'], title: 'counts (gold outlines: a perfect machine)', aspect: 1.5, aspectNarrow: 1.25, height: 1.6, ideal: [0.5, 0, 0, 0.5], fmt: (v, i) => H.counts[i] + '' });
  const stats = () => {
    const n = H.total || 1, p = H.counts.map(c => c / n), zz = (H.counts[0] + H.counts[3] - H.counts[1] - H.counts[2]) / n, ideal = [0.5, 0, 0, 0.5], tvd = 0.5 * p.reduce((a, x, i) => a + Math.abs(x - ideal[i]), 0);
    ro.innerHTML = '<div class="ro-row"><span class="ro-k">shots</span><span class="ro-v">' + H.total + '</span></div><div class="ro-row"><span class="ro-k">00, 01, 10, 11</span><span class="ro-v">' + p.map(x => QC.num(x, 3)).join(', ') + '</span></div>' +
      '<div class="ro-row"><span class="ro-k">⟨ZZ⟩</span><span class="ro-v">' + QC.num(zz, 3) + '</span></div><div class="ro-row"><span class="ro-k">distance from ideal</span><span class="ro-v">' + QC.num(tvd, 3) + '</span></div><div class="ro-row"><span class="ro-k">impossible outcomes</span><span class="ro-v">' + QC.pct(p[1] + p[2], 1) + '</span></div>';
  };
  H.onUpdate = stats; stats();
  const run = async e => { H.clear(); for (let i = 0; i < 1000; i++) { const r = QC.chance(); H.add(r < 0.5 - e ? 0 : r < 1 - 2 * e ? 3 : r < 1 - e ? 1 : 2); if (i % 20 === 0) await QC.sleep(16); }
    K.say('1,000 shots with ' + (e < 0.04 ? 'low' : 'high') + ' noise: ⟨ZZ⟩ = ' + QC.num((H.counts[0] + H.counts[3] - H.counts[1] - H.counts[2]) / 1000, 2) + ' instead of 1, and ' + (H.counts[1] + H.counts[2]) + ' shots landed on impossible outcomes.'); };
  K.loop([['Low noise: about 2% of shots land on each of 01 and 10.', () => run(0.02), 2200], ['High noise: about 7% each.', () => run(0.07), 2200]]);
  K.on('[data-act="lo"]', () => run(0.02)); K.on('[data-act="hi"]', () => run(0.07));
  K.example([
    ['Worked example: the counts 480, 28, 22 and 470.', async () => { H.clear(); }, 500],
    ['Filling the histogram…', () => QC.tween(1800, u => { H.counts = [480, 28, 22, 470].map(c => Math.round(c * u)); H.total = H.counts.reduce((a, b) => a + b, 0); H.cur = H.counts.map(c => c / Math.max(1, H.total)); H.view.dirty = true; stats(); }), 500],
    ['Probabilities 0.48, 0.028, 0.022 and 0.47. ⟨ZZ⟩ = (480 + 470 − 28 − 22) ÷ 1,000 = 0.90.', null, 1800],
    ['Distance from the ideal (0.5, 0, 0, 0.5): ½ × (0.02 + 0.028 + 0.022 + 0.03) = 0.05.', null, 1600],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-49'] = { steps: [[[0,0]],[[1,16]],[[17,32]],[[33,33]],[[34,69]],[[70,70]],[[71,71]]],
  chapters: [[0,2,"[data-act=lo]",1],[2,1,"[data-act=hi]",2],[3,4,"[data-ex]",3]], talks: {} };
