/* Step 46: T1 and T2, seen as many runs and their average */
QC.fig('fig-46', root => {
  const K = QC.kit(root), { col, V } = QC, ro = K.$('#f46-ro'), N = 24, T1 = 100, T2 = 80;
  let mode = 't1', t = 0;
  const jump = Array.from({ length: N }, () => -T1 * Math.log(1 - QC.chance() * 0.999)), g = Array.from({ length: N }, () => { const u = QC.chance() || 1e-9, w = QC.chance(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(QC.TAU * w); });
  const copies = () => mode === 't1' ? jump.map(j => [0, 0, t > j ? 1 : -1]) : g.map(x => { const ph = Math.sqrt(2 * t / T2) * x; return [Math.cos(ph), Math.sin(ph), 0]; });
  const avg = () => mode === 't1' ? [0, 0, 1 - 2 * Math.exp(-t / T1)] : [Math.exp(-t / T2), 0, 0];
  const b = new QC.Bloch(K.$('#f46-s'), { vec: [0, 0, -1], title: 'one qubit, many runs', extra: v => copies().forEach((c, i) => v.arrow([0, 0, 0], V.mul(c, 0.97 - 0.004 * i), { color: col.violet, width: 1.2, head: 6, alpha: 0.45 })) });
  const show = () => {
    b.set(avg(), true);
    ro.innerHTML = '<div class="ro-row"><span class="ro-k">time</span><span class="ro-v">' + Math.round(t) + ' µs</span></div>' + (mode === 't1'
      ? '<div class="ro-row"><span class="ro-k">T1</span><span class="ro-v">100 µs</span></div><div class="ro-row"><span class="ro-k">chance still |1⟩</span><span class="ro-v">e<sup>−' + QC.num(t / T1, 2) + '</sup> = ' + Math.round(Math.exp(-t / T1) * 100) + '%</span></div>'
      : '<div class="ro-row"><span class="ro-k">T2</span><span class="ro-v">80 µs</span></div><div class="ro-row"><span class="ro-k">average arrow length</span><span class="ro-v">e<sup>−' + QC.num(t / T2, 2) + '</sup> = ' + QC.num(Math.exp(-t / T2), 2) + '</span></div>');
  };
  const run = async (m, upto, ms) => { mode = m; t = 0; show(); await QC.sleep(500); await QC.tween(ms || 5000, u => { t = upto * u; show(); }); };
  show();
  K.loop([['T1: every run starts in |1⟩ and drops to |0⟩ at a random moment. The gold average slides up.', () => run('t1', 300), 1500], ['T2: runs start at |+⟩ and drift apart around the equator. The average shrinks.', () => run('t2', 240), 1500]]);
  root.querySelectorAll('[data-m]').forEach(btn => btn.addEventListener('click', K.lock(() => run(btn.dataset.m, btn.dataset.m === 't1' ? 300 : 240))));
  const to = (x, ms) => QC.tween(ms, u => { t = QC.lerp(t, x, u); show(); });
  K.example([
    ['Worked example: T1 = 100 µs, starting in |1⟩.', async () => { mode = 't1'; t = 0; show(); }, 600],
    ['After 50 µs: e^(−0.5) ≈ 0.61, a 61% chance it is still |1⟩.', () => to(50, 1500), 1500],
    ['After 100 µs: e^(−1) ≈ 0.37.', () => to(100, 1300), 1500],
    ['After 200 µs: e^(−2) ≈ 0.14. Each extra T1 multiplies by about 0.37.', () => to(200, 1600), 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-46'] = { steps: [[[0,0]],[[2,5,3],[7,103,2],[104,104]],[[106,208,2]],[[209,209]],[[210,229]],[[240,258]],[[266,283]]],
  chapters: [[0,2,"[data-m=t1]",1],[2,1,"[data-m=t2]",2],[3,4,"[data-ex]",3]], talks: {} };
