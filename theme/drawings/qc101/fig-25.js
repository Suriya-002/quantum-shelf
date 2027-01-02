/* Step 25: two-qubit gates, one small circuit at a time */
QC.fig('fig-25', root => {
  const K = QC.kit(root), host = K.$('#f25-c');
  const reg = new QC.Register({ spheres: [K.$('#f25-q0'), K.$('#f25-q1')], bars: K.$('#f25-bars') }, { n: 2, barsMode: 'amp', barsOpts: { aspect: 2.6, aspectNarrow: 1.4, height: 1.2 } });
  const C = {
    a: [{ g: 'X', q: 0, say: 'X on q0: the control is now 1. In Qiskit’s order the state is |01⟩.' }, { g: 'CX', c: 0, t: 1, say: 'CNOT: the control is 1, so the target q1 flips. Now |11⟩.' }],
    b: [{ g: 'H', q: 0, say: 'H on q0: the control is now an even mix.' }, { g: 'CX', c: 0, t: 1, say: 'CNOT flips the target only in the part where the control is 1. Both arrows shrink to nothing: entangled.' }],
    c: [{ g: 'H', q: 0, say: 'H on q0: its arrow points to |+⟩, while q1 stays at |0⟩.' }, { g: 'SWAP', a: 0, b: 1, say: 'SWAP: the two qubits trade states. Now q1 is |+⟩ and q0 is |0⟩.' }],
    d: [{ g: 'H', q: 0, say: 'H on q0.' }, { g: 'H', q: 1, say: 'H on q1: both qubits are |+⟩.' }, { g: 'CZ', c: 0, t: 1, say: 'CZ puts a minus sign on |11⟩. The arrows shrink to nothing: CZ entangled them too.' }],
  };
  const build = ops => { host.innerHTML = ''; return new QC.Circuit(host, { n: 2, ops, colW: 74, scale: 1.25 }); };
  const runC = async (ops, slow) => { const c = build(ops); c.mark(-1); await reg.reset(); await QC.sleep(450); for (let i = 0; i < ops.length; i++) { K.say(ops[i].say || ''); await c.run(i, reg); await QC.sleep(slow ? 1400 : 900); } };
  build(C.a);
  K.loop(['a', 'b', 'c', 'd'].map(k => ['', () => runC(C[k]), 1300]));
  root.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', K.lock(() => runC(C[b.dataset.c]))));
  K.example([
    ['Worked example: CNOT with control q0 = 1 and target q1 = 0.', null, 600],
    ['', () => runC([{ g: 'X', q: 0, say: 'Set q0 to 1: the input is |01⟩ in Qiskit’s order.' }, { g: 'CX', c: 0, t: 1, say: 'The control is 1, so q1 flips: |01⟩ → |11⟩.' }, { g: 'CX', c: 0, t: 1, say: 'Apply CNOT again: q1 flips back, |11⟩ → |01⟩. CNOT undoes itself.' }], true), 600],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-25'] = { steps: [[[0,0]],[[1,3],[12,37]],[[41,62]],[[63,65],[67,103]],[[107,128]],[[129,131],[133,169]],[[173,194]],[[195,197],[199,235]],[[239,267]],[[271,292]],[[297,297]],[[298,334]],[[338,359]],[[360,381]]],
  chapters: [[0,3,"[data-c=a]",1],[3,2,"[data-c=b]",3],[5,2,"[data-c=c]",5],[7,3,"[data-c=d]",7],[10,4,"[data-ex]",10]], talks: {} };
