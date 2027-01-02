/* Step 47: a three-qubit repetition code */
QC.fig('fig-47', root => {
  const K = QC.kit(root), { col, FONT, MONO } = QC, ro = K.$('#f47-ro'), P = 0.1, XS = [-1.6, 0, 1.6], CX = [-0.8, 0.8];
  let d = [0, 0, 0], flash = [0, 0, 0], syn = [0, 0], fixAt = -1, rounds = 0, flips = 0, fails = 0;
  const view = new QC.View3D(K.$('#f47-s'), {
    aspect: 2.2, aspectNarrow: 1.3, fit: [2.5, 1.9], center: [0.5, 0.56], yaw: -1.3, pitch: 0.5, dist: 9,
    draw: v => {
      v.box([0, 0, -0.08], [4.4, 1.6, 0.12], { fill: col.panel, stroke: QC.alphaC(col['ink-3'], 0.4) }); v.flush();
      CX.forEach((x, k) => { v.box([x, 0, 0.16], [0.34, 0.34, 0.3], { fill: syn[k] ? col.heat : col.surface, stroke: QC.alphaC(col.ink, 0.3) }); v.later([x, 0, 0.32], vv => vv.text([x, 0, 0.5], syn[k] ? 'differ' : 'agree', { font: '700 11.5px ' + FONT, color: syn[k] ? col.heat : col['ink-3'] }), -2); });
      XS.forEach((x, k) => {
        const p = [x, 0, 0.35];
        v.later(p, vv => { vv.ball(p, 0.26, d[k] ? col['gold-bright'] : col.ice); vv.text(p, String(d[k]), { font: '800 16px ' + MONO, color: col.on, halo: false }); vv.text([x, -0.6, 0], 'q' + k, { font: '700 12px ' + MONO, color: col['ink-2'] }); if (flash[k] > 0) { const Q = vv.P(p); vv.ctx.globalAlpha = flash[k]; vv.ctx.beginPath(); vv.ctx.arc(Q.x, Q.y, 26 + 14 * (1 - flash[k]), 0, QC.TAU); vv.ctx.strokeStyle = col.heat; vv.ctx.lineWidth = 4; vv.ctx.stroke(); vv.ctx.globalAlpha = 1; } if (fixAt === k) vv.text(p, 'fix', { font: '800 15px ' + FONT, color: col.green, dy: -44 }); }, -1);
      });
      v.flush();
      v.label(12, 18, 'logical bit 0, stored as three copies', { font: '700 13px ' + FONT, color: col.ink });
    },
  });
  const table = () => { ro.innerHTML = '<div class="ro-row"><span class="ro-k">rounds</span><span class="ro-v">' + rounds + '</span></div><div class="ro-row"><span class="ro-k">physical error rate per bit</span><span class="ro-v">' + (rounds ? (flips / (3 * rounds) * 100).toFixed(1) : '0') + '% (set to 10%)</span></div><div class="ro-row"><span class="ro-k">logical error rate</span><span class="ro-v">' + (rounds ? (fails / rounds * 100).toFixed(1) : '0') + '% (expected 2.8%)</span></div>'; };
  table();
  async function round(forced, slow) {
    d = [0, 0, 0]; syn = [0, 0]; fixAt = -1; view.dirty = true; await QC.sleep(slow ? 500 : 120);
    const f = forced || d.map(() => QC.chance() < P ? 1 : 0); f.forEach((x, k) => { if (x) { d[k] = 1; flips++; } });
    if (f.some(x => x)) await QC.tween(slow ? 700 : 300, u => { f.forEach((x, k) => { flash[k] = x ? 1 - u : 0; }); view.dirty = true; });
    syn = [d[0] ^ d[1], d[1] ^ d[2]]; view.dirty = true; await QC.sleep(slow ? 900 : 200);
    const k = syn[0] && !syn[1] ? 0 : syn[0] && syn[1] ? 1 : !syn[0] && syn[1] ? 2 : -1;
    if (k >= 0) { fixAt = k; d[k] ^= 1; view.dirty = true; await QC.sleep(slow ? 900 : 200); }
    rounds++; const fail = d[0] === 1; if (fail) fails++; table();
    return { n: f.reduce((a, b) => a + b, 0), fail, k };
  }
  const tell = r => r.n === 0 ? 'No flips this round: both checks agree.' : r.n === 1 ? 'One flip: the checks point to q' + r.k + ', which is flipped back. The logical bit is safe.' : 'Two or more flips: the vote goes the wrong way and the logical bit is lost. This is the rare case.';
  const many = async n => { for (let i = 0; i < n; i++) await round(null, false); K.say('After ' + rounds + ' rounds: each bit flipped about ' + (flips / (3 * rounds) * 100).toFixed(0) + '% of the time, but the logical bit failed only ' + (fails / rounds * 100).toFixed(1) + '% of the time.'); };
  const steps = [];
  for (let i = 0; i < 4; i++) steps.push(['', async () => { const r = await round(null, true); K.say(tell(r)); }, 1200]);
  steps.push(['Now 100 rounds quickly.', () => many(100), 2400]);
  K.loop(steps);
  K.on('[data-act="round"]', async () => { const r = await round(null, true); K.say(tell(r)); });
  K.on('[data-act="many"]', () => many(200));
  K.on('[data-act="clear"]', async () => { rounds = flips = fails = 0; table(); K.say('Cleared.'); });
  K.example([
    ['Worked example: one flip, on q1.', async () => { const r = await round([0, 1, 0], true); K.say(tell(r)); }, 1500],
    ['Now two flips at once, on q0 and q1.', async () => { const r = await round([1, 1, 0], true); K.say(tell(r)); }, 1500],
    ['With p = 1%: failures = 3 × 0.01² × 0.99 + 0.01³ ≈ 0.0003, about 0.03%, against 1% for one unprotected bit.', null, 2000],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-47'] = { steps: [[[0,0]],[[1,3],[8,8]],[[9,11],[16,16]],[[17,34]],[[35,42]],[[43,46],[50,50]],[[65,65],[82,82],[97,97],[110,110],[120,120],[135,135],[145,175,15],[185,185],[198,198],[215,265,10],[280,310,10],[324,324],[337,337],[347,347],[362,362],[372,372],[385,385],[395,395],[408,408],[418,418],[433,433],[443,443],[456,456],[470,470],[485,485],[495,495],[507,507],[524,524],[539,539],[551,551],[561,561],[578,578],[593,593],[605,605],[615,615],[627,627],[637,637],[652,652],[662,662],[674,674],[691,691],[706,706],[723,743,10],[755,775,10],[787,787],[797,797],[809,809],[824,824],[836,836],[846,846],[863,863],[873,873],[886,886],[900,900],[910,910],[922,922],[937,937],[947,950,3]],[[951,951]],[[952,968]],[[969,976]],[[977,977]],[[978,994]],[[995,1002]],[[1003,1003]]],
  chapters: [[0,7,"",1],[7,7,"[data-ex]",7]], talks: {} };
