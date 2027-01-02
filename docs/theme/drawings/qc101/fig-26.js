/* Step 26: the Toffoli truth table */
QC.fig('fig-26', root => {
  const K = QC.kit(root), host = K.$('#f26-c'), ro = K.$('#f26-ro');
  const reg = new QC.Register({ spheres: [K.$('#f26-q0'), K.$('#f26-q1'), K.$('#f26-q2')], bars: K.$('#f26-bars') }, { n: 3, barsMode: 'prob', barsOpts: { aspect: 2.0, aspectNarrow: 1.3, height: 1.5 } });
  ['a (q0)', 'b (q1)', 'target (q2)'].forEach((t, k) => { reg.spheres[k].opts.title = t; });
  const rows = { 0: null, 1: null, 2: null, 3: null };
  const table = () => { ro.innerHTML = '<div class="tbl"><table class="mini"><thead><tr><th>a</th><th>b</th><th>target after</th></tr></thead><tbody>' + [0, 1, 2, 3].map(i => '<tr><td>' + (i & 1) + '</td><td>' + (i >> 1 & 1) + '</td><td>' + (rows[i] === null ? '?' : rows[i]) + '</td></tr>').join('') + '</tbody></table></div>'; };
  table();
  const opsFor = (i, twice) => { const o = []; if (i & 1) o.push({ g: 'X', q: 0, say: 'Set a = 1.' }); if (i & 2) o.push({ g: 'X', q: 1, say: 'Set b = 1.' }); o.push({ g: 'CCX', c: [0, 1], t: 2, say: (i === 3 ? 'Both controls are 1, so the Toffoli flips the target.' : 'Not both controls are 1, so the target stays 0.') }); if (twice) o.push({ g: 'CCX', c: [0, 1], t: 2, say: 'Apply the Toffoli again: the target flips back to 0.' }); return o; };
  const run = async (i, twice) => { host.innerHTML = ''; const c = new QC.Circuit(host, { n: 3, ops: opsFor(i, twice), colW: 70, scale: 1.2, labels: ['q0 a', 'q1 b', 'q2 t'] }); c.mark(-1); await reg.reset(); await QC.sleep(400);
    for (let k = 0; k < c.ops.length; k++) { K.say(c.ops[k].say); await c.run(k, reg); if (k === c.ops.length - 1) { rows[i] = QC.probs(reg.s).findIndex(p => p > 0.5) >> 2 & 1; table(); } await QC.sleep(700); } };
  host.innerHTML = ''; new QC.Circuit(host, { n: 3, ops: opsFor(3), colW: 70, scale: 1.2, labels: ['q0 a', 'q1 b', 'q2 t'] });
  K.loop([0, 1, 2, 3].map(i => ['Input a = ' + (i & 1) + ', b = ' + (i >> 1 & 1) + '.', () => run(i), 900]).concat([['The target became 1 only for a = 1 and b = 1: it holds a AND b, and a and b are untouched.', async () => { await QC.sleep(1800); Object.keys(rows).forEach(k => rows[k] = null); table(); }]]));
  root.querySelectorAll('[data-in]').forEach(b => b.addEventListener('click', K.lock(() => run(+b.dataset.in))));
  K.example([
    ['Worked example: 1 AND 1, then undo it.', null, 500],
    ['', () => run(3, true), 400],
    ['The target went 0 → 1 → 0, and a and b were never touched.', null, 1400],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-26'] = { steps: [[[0,0]],[[1,4],[12,15],[30,30]],[[31,33],[35,38],[46,71]],[[75,81],[96,96]],[[97,99],[101,137]],[[141,147],[162,162]],[[163,165],[167,203]],[[207,235]],[[239,260]],[[265,265]],[[266,269]],[[270,306]],[[310,338]],[[342,363]],[[364,385]],[[390,390]]],
  chapters: [[0,2,"[data-in=\"0\"]",1],[2,2,"[data-in=\"1\"]",2],[4,2,"[data-in=\"2\"]",4],[6,4,"[data-in=\"3\"]",6],[10,6,"[data-ex]",10]], talks: {} };
