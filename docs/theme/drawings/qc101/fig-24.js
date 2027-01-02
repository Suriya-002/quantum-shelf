/* Step 24: product versus entangled */
QC.fig('fig-24', root => {
  const K = QC.kit(root), { Cx, num } = QC, ro = K.$('#f24-ro');
  const S = { pp: QC.fromBits(2, { '00': 1, '01': 1, '10': 1, '11': 1 }), '01': QC.fromBits(2, { '01': 1 }), bell: QC.fromBits(2, { '00': 1, '11': 1 }), part: QC.fromBits(2, { '00': 0.8, '11': 0.6 }) };
  const NM = { pp: '|+⟩ ⊗ |+⟩', '01': '|0⟩ ⊗ |1⟩', bell: '(|00⟩ + |11⟩) ÷ √2', part: '0.8|00⟩ + 0.6|11⟩' };
  const test = s => { const l = Cx.mul(s[0], s[3]), r = Cx.mul(s[1], s[2]), prod = Math.hypot(l[0] - r[0], l[1] - r[1]) < 1e-6;
    ro.innerHTML = '<div class="ro-row"><span class="ro-k">A₀₀ × A₁₁</span><span class="ro-v">' + QC.fmtC(l, 3) + '</span></div><div class="ro-row"><span class="ro-k">A₀₁ × A₁₀</span><span class="ro-v">' + QC.fmtC(r, 3) + '</span></div>' +
      '<div class="ro-row"><span class="ro-k">verdict</span><span class="ro-v">' + (prod ? 'product' : 'entangled') + '</span></div><div class="ro-row"><span class="ro-k">arrow lengths</span><span class="ro-v">' + num(QC.V.len(QC.blochOf(s, 1)), 2) + ' and ' + num(QC.V.len(QC.blochOf(s, 0)), 2) + '</span></div>'; return prod; };
  const reg = new QC.Register({ spheres: [K.$('#f24-q0'), K.$('#f24-q1')], bars: K.$('#f24-bars') }, { n: 2, state: S.pp, barsMode: 'amp', barsOpts: { aspect: 2.1, aspectNarrow: 1.3, height: 1.2 }, onChange: test });
  test(reg.s);
  const go = async k => { await reg.set(S[k], 1000); return test(S[k]); };
  const tell = (k, prod) => NM[k] + (prod ? ' is a product state: both arrows have full length.' : ' is entangled: the arrows shrink' + (k === 'bell' ? ' to nothing.' : ' to 0.28.'));
  K.loop(['pp', '01', 'bell', 'part', 'bell'].map(k => [NM[k] + '…', async () => { const pr = await go(k); K.say(tell(k, pr)); }, 1900]));
  root.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', K.lock(async () => { const k = b.dataset.s; const pr = await go(k); K.say(tell(k, pr)); })));
  K.example([
    ['Worked example: test |+⟩ ⊗ |+⟩. Every amplitude is 0.5.', () => go('pp'), 900],
    ['A₀₀ × A₁₁ = 0.25 and A₀₁ × A₁₀ = 0.25. Equal: a product state.', null, 1600],
    ['Now (|00⟩ + |11⟩) ÷ √2: amplitudes 0.707, 0, 0, 0.707.', () => go('bell'), 900],
    ['A₀₀ × A₁₁ = 0.5 but A₀₁ × A₁₀ = 0. Not equal: entangled, and both arrows have shrunk to nothing.', null, 1800],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-24'] = { steps: [[[20,20]],[[21,40]],[[41,60]],[[61,80]],[[81,100]],[[101,120]],[[121,121]],[[122,141]],[[142,142]]],
  chapters: [[0,5,"",0],[5,4,"[data-ex]",5]], talks: {} };
