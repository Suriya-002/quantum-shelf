/* Step 34: reading a circuit, column by column */
QC.fig('fig-34', root => {
  const K = QC.kit(root), { G, apply1, applyC, ket } = QC;
  const reg = new QC.Register({ spheres: [K.$('#f34-q0'), K.$('#f34-q1'), K.$('#f34-q2')], bars: K.$('#f34-bars') }, { n: 3, barsMode: 'amp', barsOpts: { aspect: 2.6, aspectNarrow: 1.4, height: 1.1 } });
  const ops = [{ g: 'H', q: 0 }, { g: 'CX', c: 0, t: 1 }, { g: 'CX', c: 1, t: 2 }, { g: 'BARRIER' }, { g: 'M', q: 0 }, { g: 'M', q: 1 }, { g: 'M', q: 2 }];
  const circ = new QC.Circuit(K.$('#f34-c'), { n: 3, ops, colW: 66, scale: 1.25 });
  const S = [ket(3, 0)]; S.push(apply1(S[0], G.H, 0)); S.push(applyC(S[1], G.X, [0], 1)); S.push(applyC(S[2], G.X, [1], 2)); S.push(S[3]);
  const say = ['Start: every qubit at 0, the state |000⟩.', 'Column 1, H on q0: 0.707|000⟩ + 0.707|001⟩.', 'Column 2, CNOT from q0 to q1: 0.707|000⟩ + 0.707|011⟩.', 'Column 3, CNOT from q1 to q2: 0.707|000⟩ + 0.707|111⟩. All three are entangled.', 'The barrier changes nothing; it only keeps the compiler from moving gates across it.'];
  let pos = 0;
  const fwd = async () => { if (pos >= 4) { K.say('That is the last gate. Press "To the start" to go again.'); return; } await circ.run(pos, reg); pos++; K.say(say[pos]); };
  const back = async () => { if (pos <= 0) return; pos--; circ.mark(pos - 1); await reg.set(S[pos], 600); K.say(say[pos]); };
  const reset = async () => { pos = 0; circ.mark(-1); await reg.set(S[0], 500); K.say(say[0]); };
  const measure = async () => { circ.mark(5); const i = await reg.measureAll(); circ.mark(6); K.say('Measured all three: ' + i.toString(2).padStart(3, '0') + '. It is always 000 or 111.'); };
  K.loop([[say[0], reset, 900], ['', fwd, 1300], ['', fwd, 1300], ['', fwd, 1300], ['', fwd, 1100], ['Measure…', measure, 1800]]);
  K.on('[data-act="fwd"]', fwd); K.on('[data-act="back"]', back); K.on('[data-act="reset"]', reset);
  K.example([['Worked example: read the circuit column by column.', reset, 900], ['', fwd, 1600], ['', fwd, 1600], ['', fwd, 1600], ['Measuring gives 000 or 111, at 50% each.', null, 1200]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-34'] = { steps: [[[10,10]],[[11,35]],[[39,56]],[[57,74]],[[75,76]],[[79,87]],[[88,97]],[[98,122]],[[126,143]],[[144,161]],[[162,162]]],
  chapters: [[0,6,"",0],[6,5,"[data-ex]",6]], talks: {} };
