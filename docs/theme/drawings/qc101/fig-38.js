/* Step 38: superdense coding */
QC.fig('fig-38', root => {
  const K = QC.kit(root), host = K.$('#f38-c');
  const reg = new QC.Register({ spheres: [K.$('#f38-q0'), K.$('#f38-q1')], bars: K.$('#f38-bars') }, { n: 2, barsMode: 'amp', barsOpts: { aspect: 2.6, aspectNarrow: 1.4, height: 1.2 } });
  reg.spheres[0].opts.title = 'q0, Alice'; reg.spheres[1].opts.title = 'q1, Bob';
  const res = [0, 0];
  const opsFor = m => {
    const o = [{ g: 'H', q: 0, say: 'Make the shared pair: H on q0…' }, { g: 'CX', c: 0, t: 1, say: '…then CNOT. Alice keeps q0, Bob keeps q1.' }, { g: 'BARRIER', say: 'Message ' + m + '. Alice works on her qubit only.' }];
    if (m === '00') o.push({ g: 'I', q: 0, label: 'I', say: 'b1 = 0 and b0 = 0: Alice does nothing.' });
    if (m[0] === '1') o.push({ g: 'X', q: 0, say: 'b1 = 1: Alice applies X. The pair changes Bell state; the arrows stay at zero length.' });
    if (m[1] === '1') o.push({ g: 'Z', q: 0, say: 'b0 = 1: Alice applies Z.' });
    o.push({ g: 'BARRIER', say: 'Alice sends her qubit to Bob.' }, { g: 'CX', c: 0, t: 1, say: 'Bob: CNOT from q0 to q1…' }, { g: 'H', q: 0, say: '…then H on q0. The arrows return to the poles.' },
      { g: 'M', q: 0, say: 'Bob measures…', onResult: b => { res[0] = b; } }, { g: 'M', q: 1, say: '', onResult: b => { res[1] = b; K.say('Bob reads q1 q0 = ' + res[1] + res[0] + ', the message Alice sent.'); } });
    return o;
  };
  const run = async (m, slow) => { host.innerHTML = ''; const c = new QC.Circuit(host, { n: 2, ops: opsFor(m), colW: 60, scale: 1.25, labels: ['q0 A', 'q1 B'] }); c.mark(-1); await reg.reset(); await QC.sleep(400);
    for (let i = 0; i < c.ops.length; i++) { if (c.ops[i].say) K.say(c.ops[i].say); await c.run(i, reg); await QC.sleep(slow ? 1300 : 750); } };
  host.innerHTML = ''; new QC.Circuit(host, { n: 2, ops: opsFor('10'), colW: 60, scale: 1.25, labels: ['q0 A', 'q1 B'] });
  K.loop(['00', '10', '01', '11'].map(m => ['', () => run(m), 1500]));
  root.querySelectorAll('[data-msg]').forEach(b => b.addEventListener('click', K.lock(() => run(b.dataset.msg))));
  K.example([['Worked example: Alice sends 10.', null, 600], ['', () => run('10', true), 400]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-38'] = { steps: [[[0,0]],[[1,4],[12,37]],[[41,62]],[[63,67]],[[71,75]],[[91,95]],[[99,120]],[[121,149]],[[153,157]],[[166,170]],[[179,181],[183,186],[194,219]],[[223,244]],[[245,249]],[[253,272]],[[273,277]],[[281,302]],[[303,331]],[[335,339]],[[348,352]],[[361,363],[365,401]],[[405,426]],[[427,431]],[[435,454]],[[455,459]],[[463,484]],[[485,513]],[[517,521]],[[530,534]],[[543,545],[547,583]],[[587,608]],[[609,613]],[[617,636]],[[637,656]],[[657,661]],[[665,686]],[[687,715]],[[719,723]],[[732,736]],[[749,749]],[[750,786]],[[790,811]],[[812,816]],[[820,839]],[[840,844]],[[848,869]],[[870,898]],[[902,906]],[[915,919]]],
  chapters: [[0,10,"[data-msg=\"00\"]",1],[10,9,"[data-msg=\"10\"]",10],[19,9,"[data-msg=\"01\"]",19],[28,10,"[data-msg=\"11\"]",28],[38,10,"[data-ex]",38]], talks: {} };
