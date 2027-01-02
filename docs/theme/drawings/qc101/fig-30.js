/* Step 30: phase kickback */
QC.fig('fig-30', root => {
  const K = QC.kit(root), host = K.$('#f30-c');
  const reg = new QC.Register({ spheres: [K.$('#f30-q0'), K.$('#f30-q1')] }, { n: 2 });
  reg.spheres[0].opts.title = 'q0, the control'; reg.spheres[1].opts.title = 'q1, the target';
  const M = {
    minus: [{ g: 'H', q: 0, say: 'H on q0: the control is |+⟩.' }, { g: 'X', q: 1, say: 'X on q1…' }, { g: 'H', q: 1, say: '…then H: the target is |−⟩.' },
      { g: 'CX', c: 0, t: 1, say: 'CNOT. Watch the control: it swings from |+⟩ to |−⟩, while the target does not move.' }, { g: 'H', q: 0, say: 'H on the control turns |−⟩ into |1⟩.' },
      { g: 'M', q: 0, say: 'Measure the control…', onResult: r => K.say('The control reads ' + r + '. With a |−⟩ target it reads 1 every time.') }],
    plus: [{ g: 'H', q: 0, say: 'H on q0: the control is |+⟩.' }, { g: 'H', q: 1, say: 'H on q1: the target is |+⟩ this time.' },
      { g: 'CX', c: 0, t: 1, say: 'CNOT: |+⟩ is an eigenstate of X with eigenvalue +1, so nothing changes.' }, { g: 'H', q: 0, say: 'H on the control turns |+⟩ back into |0⟩.' },
      { g: 'M', q: 0, say: 'Measure the control…', onResult: r => K.say('The control reads ' + r + '. No kickback, so it reads 0.') }],
  };
  const runC = async (k, slow) => { host.innerHTML = ''; const c = new QC.Circuit(host, { n: 2, ops: M[k], colW: 70, scale: 1.25 }); c.mark(-1); await reg.reset(); await QC.sleep(400);
    for (let i = 0; i < c.ops.length; i++) { K.say(c.ops[i].say); await c.run(i, reg); await QC.sleep(slow ? 1500 : 1000); } };
  host.innerHTML = ''; new QC.Circuit(host, { n: 2, ops: M.minus, colW: 70, scale: 1.25 });
  K.loop([['', () => runC('minus'), 1500], ['', () => runC('plus'), 1500]]);
  root.querySelectorAll('[data-m]').forEach(btn => btn.addEventListener('click', K.lock(() => runC(btn.dataset.m))));
  K.example([['Worked example: control |+⟩, target |−⟩, then a CNOT.', null, 600], ['', () => runC('minus', true), 400]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-30'] = { steps: [[[0,0]],[[1,3],[12,37]],[[41,69]],[[73,101]],[[105,126]],[[127,155]],[[159,163]],[[172,174],[176,212]],[[216,244]],[[248,252]],[[270,298]],[[302,306]],[[319,319]],[[320,356]],[[360,388]],[[392,420]],[[424,445]],[[446,474]],[[478,482]]],
  chapters: [[0,7,"[data-m=minus]",1],[7,5,"[data-m=plus]",7],[12,7,"[data-ex]",12]], talks: {} };
