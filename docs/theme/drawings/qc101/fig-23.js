/* Step 23: bit strings and Qiskit's qubit order */
QC.fig('fig-23', root => {
  const K = QC.kit(root), ro = K.$('#f23-ro');
  const show = s => {
    const p = QC.probs(s); let idx = 0; p.forEach((v, i) => { if (v > p[idx]) idx = i; });
    const b = idx.toString(2).padStart(3, '0');
    ro.innerHTML = '<div class="ro-row"><span class="ro-k">state</span><span class="ro-v">|' + b + '⟩</span></div>' +
      '<div class="ro-row"><span class="ro-k">q2, q1, q0</span><span class="ro-v">' + b[0] + ', ' + b[1] + ', ' + b[2] + '</span></div>' +
      '<div class="ro-row"><span class="ro-k">its number</span><span class="ro-v">' + b[0] + '×4 + ' + b[1] + '×2 + ' + b[2] + '×1 = ' + idx + '</span></div>';
    if (reg && reg.bars) { reg.bars.highlight = idx; reg.bars.view.dirty = true; }
  };
  let reg = null;
  reg = new QC.Register({ spheres: [K.$('#f23-q0'), K.$('#f23-q1'), K.$('#f23-q2')], bars: K.$('#f23-bars') }, { n: 3, barsMode: 'prob', barsOpts: { aspect: 2.0, aspectNarrow: 1.3, height: 1.5 }, onChange: show });
  show(reg.s);
  const X = k => reg.gate('X', k);
  K.loop([
    ['All three qubits start at 0: |000⟩, number 0.', () => reg.reset(), 900],
    ['X on q0 flips the rightmost bit: |001⟩, number 1.', () => X(0), 1100],
    ['X on q2 flips the leftmost bit: |101⟩, number 5.', () => X(2), 1100],
    ['X on q1 flips the middle bit: |111⟩, number 7.', () => X(1), 1100],
    ['X on q0 again: |110⟩, number 6.', () => X(0), 1300],
  ]);
  root.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', K.lock(async () => { const k = +b.dataset.x; await X(k); K.say('X on q' + k + ' flipped bit q' + k + '.'); })));
  K.on('[data-act="reset"]', async () => { await reg.reset(); K.say('Back to |000⟩.'); });
  K.example([
    ['Worked example: make |110⟩ from |000⟩.', () => reg.reset(), 500],
    ['|110⟩ means q2 = 1, q1 = 1 and q0 = 0. First X on q1…', () => X(1), 800],
    ['…then X on q2.', () => X(2), 900],
    ['Its number is 1 × 4 + 1 × 2 + 0 × 1 = 6. All the amplitude sits on entry 6.', null, 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-23'] = { steps: [[[8,8]],[[9,33]],[[37,61]],[[65,89]],[[93,117]],[[121,128]],[[129,153]],[[157,181]],[[185,185]]],
  chapters: [[0,5,"",0],[5,4,"[data-ex]",5]], talks: {} };
