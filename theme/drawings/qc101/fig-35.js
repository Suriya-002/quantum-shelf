/* Step 35: H and T reach anywhere; H and S only reach six points */
QC.fig('fig-35', root => {
  const K = QC.kit(root), { Cx, c, col, V } = QC, D = Math.PI / 180, ro = K.$('#f35-ro');
  const tv = [Math.sin(70 * D) * Math.cos(130 * D), Math.sin(70 * D) * Math.sin(130 * D), Math.cos(70 * D)], target = QC.stateFromBloch(tv);
  const ov = s => Cx.abs2(Cx.add(Cx.mul(Cx.conj(target[0]), s[0]), Cx.mul(Cx.conj(target[1]), s[1])));
  /* a small beam search for a chain of H and T gates that brings |0> close to the target */
  let beam = [{ s: [c(1), c(0)], seq: [] }], best = beam[0], bestF = ov(beam[0].s);
  for (let d = 0; d < 26 && bestF < 0.9995; d++) {
    const next = [];
    for (const it of beam) for (const g of ['H', 'T']) {
      const L = it.seq.length; if (g === 'H' && it.seq[L - 1] === 'H') continue;
      if (g === 'T' && L >= 7 && it.seq.slice(L - 7).every(x => x === 'T')) continue;
      next.push({ s: QC.mv2(QC.G[g], it.s), seq: it.seq.concat(g) });
    }
    next.sort((a, b) => ov(b.s) - ov(a.s)); beam = []; const seen = new Set();
    for (const it of next) { const key = QC.blochOf(it.s, 0).map(x => Math.round(x * 2000)).join(','); if (seen.has(key)) continue; seen.add(key); beam.push(it); if (beam.length >= 400) break; }
    for (const it of beam) { const f = ov(it.s); if (f > bestF + 1e-9) { bestF = f; best = it; } }
  }
  let visited = [];
  const b = new QC.Bloch(K.$('#f35-s'), { vec: [0, 0, 1], title: 'one qubit', extra: v => { visited.forEach(p => v.dot(p, 3.2, col.violet, 0.75)); } });
  b.ghost = tv;
  const show = (k, gs) => { ro.innerHTML = '<div class="ro-row"><span class="ro-k">gates so far</span><span class="ro-v">' + k + '</span></div><div class="ro-row"><span class="ro-k">gates used</span><span class="ro-v" style="white-space:normal;text-align:right">' + (gs || '–') + '</span></div><div class="ro-row"><span class="ro-k">overlap with target</span><span class="ro-v">' + (b.ghost ? (ov(b.state) * 100).toFixed(1) + '%' : '–') + '</span></div>'; };
  show(0, '');
  const start = async () => { visited = [[0, 0, 1]]; await b.moveTo([0, 0, 1], 500); show(0, ''); };
  const ht = async () => { b.ghost = tv; await start(); K.say('Searching chains of H and T… found one with ' + best.seq.length + ' gates.'); await QC.sleep(700);
    for (let i = 0; i < best.seq.length; i++) { await b.gate(best.seq[i], { ms: 380, hold: 60 }); visited.push(b.vec.slice()); show(i + 1, best.seq.slice(0, i + 1).join(' ')); }
    K.say('After ' + best.seq.length + ' gates of only H and T, the arrow is ' + (ov(b.state) * 100).toFixed(1) + '% of the way onto the target. Longer chains get closer still.'); };
  const cl = async () => { b.ghost = tv; await start(); K.say('Now only H and S, chosen at random…'); const gs = [];
    for (let i = 0; i < 14; i++) { const g = QC.chance() < 0.5 ? 'H' : 'S'; gs.push(g); await b.gate(g, { ms: 380, hold: 60 }); visited.push(b.vec.slice()); show(i + 1, gs.join(' ')); }
    K.say('With only H and S the arrow keeps landing on the same six landmark points. It can never reach the target.'); };
  K.loop([['', ht, 2200], ['', cl, 2200]]);
  K.on('[data-act="ht"]', ht); K.on('[data-act="cl"]', cl);
  K.example([
    ['Worked example: X built from H and T only.', async () => { b.ghost = [0, 0, -1]; visited = [[0, 0, 1]]; await b.moveTo([0, 0, 1], 500); show(0, ''); }, 600],
    ['H: |0⟩ → |+⟩.', () => b.gate('H'), 500],
    ['Four T gates: 4 × 45° = 180° around the equator, so |+⟩ → |−⟩. (T T T T = Z.)', async () => { for (let i = 0; i < 4; i++) await b.gate('T', { ms: 450, hold: 80 }); }, 700],
    ['H: |−⟩ → |1⟩. So H T T T T H = X.', () => b.gate('H'), 1300],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-35'] = { steps: [[[10,10]],[[12,182,2]],[[184,194,2],[201,221,2],[228,230,2],[236,238,2],[245,265,2],[272,292,2],[299,315,2],[316,316]],[[317,320],[326,326]],[[327,351]],[[355,396]],[[398,422]]],
  chapters: [[0,2,"[data-act=ht]",0],[2,1,"[data-act=cl]",2],[3,4,"[data-ex]",3]], talks: {} };
