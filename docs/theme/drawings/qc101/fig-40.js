/* Step 40: BB84 */
QC.fig('fig-40', root => {
  const K = QC.kit(root), { col, FONT, MONO, V } = QC, ro = K.$('#f40-ro'), D = Math.PI / 180;
  let eve = false, ph = null, rows = [], bobBasis = 'Z', eveBasis = 'Z';
  const pol = (basis, bit) => (basis === 'Z' ? (bit ? 90 : 0) : (bit ? 135 : 45));
  const dirOf = a => [0, Math.sin(a * D), Math.cos(a * D)];
  const view = new QC.View3D(K.$('#f40-s'), {
    aspect: 2.3, aspectNarrow: 1.3, tall: 262, fit: [4.5, 2.4], center: [0.49, 0.58], yaw: -1.25, pitch: 0.38, dist: 11, target: [0, 0, 0.6],
    draw: v => {
      v.quad([[-4, -1, 0], [4, -1, 0], [4, 1, 0], [-4, 1, 0]], { fill: col.panel, stroke: col.line });
      v.line([-2.8, 0, 0.7], [2.8, 0, 0.7], { color: col['ink-3'], width: 1.4, dash: [4, 5], alpha: 0.7 });
      v.box([-3.3, 0, 0.45], [0.8, 0.8, 0.9], { fill: col['gold-bright'] });
      v.box([3.3, 0, 0.45], [0.8, 0.8, 0.9], { fill: col.ice });
      if (eve) v.box([0, 0, 0.35], [0.6, 0.6, 0.7], { fill: col.heat });
      v.flush();
      const slot = (x, basis, c0) => { const d = dirOf(basis === 'Z' ? 0 : 45), p = [x, -0.42, 0.7]; v.line(V.add(p, V.mul(d, -0.3)), V.add(p, V.mul(d, 0.3)), { color: c0, width: 4 }); const d2 = dirOf(basis === 'Z' ? 90 : 135); v.line(V.add(p, V.mul(d2, -0.3)), V.add(p, V.mul(d2, 0.3)), { color: c0, width: 2, alpha: 0.5 }); };
      slot(3.3, bobBasis, col.ink); if (eve) slot(0, eveBasis, col.ink);
      v.text([-3.3, 0, 1.1], 'Alice', { font: '800 13px ' + FONT, color: col.ink, align: 'left', dx: -22 }); v.text([3.3, 0, 1.1], 'Bob: ' + bobBasis + ' basis', { font: '800 13px ' + FONT, color: col.ink, align: 'right', dx: 22 });
      if (eve) v.text([0, 0, 0.92], 'Eve: ' + eveBasis, { font: '800 12px ' + FONT, color: col.heat });
      if (ph) { const p = [ph.x, 0, 0.7], d = dirOf(ph.a); v.ball(p, 0.12, col['gold-bright']); v.line(V.add(p, V.mul(d, -0.36)), V.add(p, V.mul(d, 0.36)), { color: col.violet, width: 3.5 }); v.text(p, ph.lab, { font: '700 11.5px ' + MONO, color: col.violet, dy: -26 }); }
    },
  });
  const table = () => {
    const kept = rows.filter(r => r.keep), err = kept.filter(r => r.err).length;
    ro.innerHTML = '<div class="tbl"><table class="mini"><thead><tr><th>#</th><th>Alice bit</th><th>Alice basis</th><th>Bob basis</th><th>Bob bit</th><th>keep?</th></tr></thead><tbody>' +
      rows.slice(-6).map(r => '<tr style="' + (r.keep ? (r.err ? 'color:var(--heat)' : 'color:var(--green)') : 'opacity:0.55') + '"><td>' + r.n + '</td><td>' + r.a + '</td><td>' + r.ab + '</td><td>' + r.bb + '</td><td>' + r.bbit + '</td><td>' + (r.keep ? (r.err ? 'yes, but wrong' : 'yes') : 'no') + '</td></tr>').join('') + '<tr><td colspan=6>&nbsp;</td></tr>'.repeat(Math.max(0, 6 - rows.length)) + '</tbody></table></div>' +
      '<div class="ro-row"><span class="ro-k">sent / kept</span><span class="ro-v">' + rows.length + ' / ' + kept.length + '</span></div><div class="ro-row"><span class="ro-k">errors among kept bits</span><span class="ro-v">' + err + (kept.length ? ' (' + Math.round(err / kept.length * 100) + '%)' : '') + '</span></div>';
  };
  table();
  const rb = () => (QC.chance() < 0.5 ? 'Z' : 'X'), rbit = () => (QC.chance() < 0.5 ? 0 : 1);
  async function send(spec, ms) {
    const a = spec && spec.a !== undefined ? spec.a : rbit(), ab = spec && spec.ab || rb(), bb = spec && spec.bb || rb();
    bobBasis = bb; let srcB = ab, srcBit = a; const eb = rb(); if (eve) { eveBasis = eb; srcB = eb; srcBit = eb === ab ? a : rbit(); }
    ph = { x: -2.8, a: pol(ab, a), lab: ab + ' basis, bit ' + a }; ms = ms || 1300;
    await QC.tween(ms, u => { ph.x = QC.lerp(-2.8, 2.8, u); if (eve && ph.x > 0 && ph.lab[0] !== 'E') { ph.a = pol(eb, srcBit); ph.lab = 'Eve resends: ' + eb + ', ' + srcBit; } view.dirty = true; });
    ph = null; const bbit = bb === srcB ? srcBit : rbit();
    rows.push({ n: rows.length + 1, a, ab, bb, bbit, keep: ab === bb, err: ab === bb && bbit !== a }); table(); view.dirty = true;
    return rows[rows.length - 1];
  }
  const tell = r => 'Photon ' + r.n + ': Alice sent ' + r.a + ' in ' + r.ab + ', Bob measured in ' + r.bb + ' and got ' + r.bbit + '. ' + (r.keep ? (r.err ? 'Bases match, but the bit is wrong: Eve disturbed it.' : 'Bases match: keep it.') : 'Bases differ: throw it away.');
  const eveBtn = K.$('[data-act="eve"]');
  const setEve = on => { eve = on; eveBtn.textContent = 'Eve listening: ' + (on ? 'on' : 'off'); eveBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); rows = []; table(); view.dirty = true; };
  const many = async k => { for (let i = 0; i < k; i++) { await send(null, 240); } const kept = rows.filter(r => r.keep); K.say('Kept ' + kept.length + ' of ' + rows.length + ' bits. ' + (eve ? 'With Eve listening, ' + kept.filter(r => r.err).length + ' of the kept bits are wrong, close to a quarter.' : 'With no eavesdropper, every kept bit matches.')); };
  const steps = [['No eavesdropper. Alice sends photons one at a time.', async () => { setEve(false); }, 600]];
  for (let i = 0; i < 4; i++) steps.push(['', async () => { const r = await send(); K.say(tell(r)); }, 900]);
  steps.push(['Now 20 more, quickly.', () => many(20), 1800], ['Now Eve listens in, measuring and re-sending every photon.', async () => { setEve(true); }, 900]);
  for (let i = 0; i < 3; i++) steps.push(['', async () => { const r = await send(); K.say(tell(r)); }, 900]);
  steps.push(['And 30 more.', () => many(30), 2400]);
  K.loop(steps);
  K.on('[data-act="eve"]', async () => { setEve(!eve); K.say('Eve is now ' + (eve ? 'measuring and re-sending every photon.' : 'gone.') + ' Counts cleared.'); });
  K.on('[data-act="send"]', () => many(20));
  K.on('[data-act="clear"]', async () => { rows = []; table(); K.say('Cleared.'); });
  const EX = [[1, 'Z', 'Z'], [0, 'X', 'Z'], [1, 'X', 'X'], [1, 'Z', 'X'], [0, 'Z', 'Z'], [0, 'X', 'X'], [1, 'Z', 'X'], [0, 'X', 'X']];
  K.example([
    ['Worked example: eight photons, no eavesdropper.', async () => { setEve(false); }, 600],
    ['', async () => { for (const [a, ab, bb] of EX) { const r = await send({ a, ab, bb }, 800); K.say(tell(r)); await QC.sleep(500); } }, 400],
    ['The bases matched in rounds 1, 3, 5, 6 and 8. The key is Alice’s bits there: 11000.', null, 1600],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-40'] = { seed: '2', steps: [[[1,1]],[[2,27]],[[28,53]],[[54,79]],[[80,105]],[[107,201,2]],[[202,202]],[[203,228]],[[229,254]],[[255,280]],[[282,424,2]],[[425,425]],[[426,441]],[[442,461]],[[462,481]],[[482,501]],[[502,521]],[[522,541]],[[542,561]],[[562,581]],[[586,586]]],
  chapters: [[0,11,"",0],[11,10,"[data-ex]",11]], talks: {} };
