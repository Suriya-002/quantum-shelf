/* Step 31: the CNOT "copier" */
QC.fig('fig-31', root => {
  const K = QC.kit(root), host = K.$('#f31-c');
  const reg = new QC.Register({ spheres: [K.$('#f31-q0'), K.$('#f31-q1')], bars: K.$('#f31-bars') }, { n: 2, barsMode: 'amp', barsOpts: { aspect: 2.6, aspectNarrow: 1.4, height: 1.2 } });
  reg.spheres[0].opts.title = 'q0, the original'; reg.spheres[1].opts.title = 'q1, the copy';
  const IN = { 0: [[], [0, 0, 1], '|0⟩'], 1: [[{ g: 'X', q: 0, say: 'Prepare q0 = |1⟩.' }], [0, 0, -1], '|1⟩'], p: [[{ g: 'H', q: 0, say: 'Prepare q0 = |+⟩.' }], [1, 0, 0], '|+⟩'] };
  const runC = async (k, slow) => {
    const [prep, ghost, nm] = IN[k], ops = prep.concat([{ g: 'CX', c: 0, t: 1, say: 'CNOT from q0 onto the blank q1: the attempted copy.' }]);
    host.innerHTML = ''; const c = new QC.Circuit(host, { n: 2, ops, colW: 74, scale: 1.25 }); c.mark(-1);
    reg.spheres.forEach(s => { s.ghost = ghost; s.view.dirty = true; }); await reg.reset(); K.say('Faint blue arrows: what two perfect copies of ' + nm + ' would look like.'); await QC.sleep(slow ? 1400 : 900);
    for (let i = 0; i < ops.length; i++) { K.say(ops[i].say); await c.run(i, reg); await QC.sleep(slow ? 1400 : 900); }
    K.say(k === 'p' ? 'Failed: both arrows shrank to nothing. The result is a Bell pair, not two copies of |+⟩.' : 'Copied: both arrows match ' + nm + '. Plain 0s and 1s can be copied.');
  };
  new QC.Circuit(host, { n: 2, ops: IN[1][0].concat([{ g: 'CX', c: 0, t: 1 }]), colW: 74, scale: 1.25 });
  K.loop([['', () => runC('0'), 1500], ['', () => runC('1'), 1500], ['', () => runC('p'), 2200]]);
  root.querySelectorAll('[data-in]').forEach(btn => btn.addEventListener('click', K.lock(() => runC(btn.dataset.in))));
  K.example([['Worked example: try to copy |+⟩.', null, 500], ['', () => runC('p', true), 600],
    ['The CNOT gave 0.707|00⟩ + 0.707|11⟩. Two copies would be 0.5 on all four bars. They do not match.', null, 1600]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-31'] = { steps: [[[0,0]],[[1,2]],[[9,13]],[[34,34]],[[35,36]],[[43,71]],[[75,96]],[[100,100]],[[101,108]],[[109,137]],[[141,162]],[[166,166]],[[167,167]],[[168,175]],[[176,204]],[[208,229]],[[233,233]],[[234,234]]],
  chapters: [[0,4,"[data-in=\"0\"]",1],[4,4,"[data-in=\"1\"]",4],[8,4,"[data-in=p]",8],[12,6,"[data-ex]",12]], talks: {} };
