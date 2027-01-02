/* Step 33: uncomputing an ancilla */
QC.fig('fig-33', root => {
  const K = QC.kit(root), host = K.$('#f33-c');
  const H = new QC.Hist(K.$('#f33-h'), { labels: ['q0 reads 0', 'q0 reads 1'], title: 'final reading of q0', tall: 176, aspect: 2.6, aspectNarrow: 1.5, height: 1.3, fmt: (v, i) => H.counts[i] + '' });
  const reg = new QC.Register({ spheres: [K.$('#f33-q0'), K.$('#f33-q1'), K.$('#f33-q2')] }, { n: 3 });
  ['q0, input', 'q1, input', 'q2, ancilla'].forEach((t, k) => { reg.spheres[k].opts.title = t; });
  const base = [{ g: 'X', q: 1, say: 'X on q1: it is 1.' }, { g: 'H', q: 0, say: 'H on q0: it is |+⟩.' }, { g: 'CCX', c: [0, 1], t: 2, say: 'Compute: the Toffoli writes q0 AND q1 onto the ancilla. q0 and the ancilla are now entangled.' }];
  const M = {
    with: base.concat([{ g: 'CCX', c: [0, 1], t: 2, say: 'Uncompute: the same Toffoli again. The ancilla is back to 0 and q0’s arrow is restored.' }, { g: 'H', q: 0, say: 'H on q0: |+⟩ becomes |0⟩.' }, { g: 'M', q: 0, say: 'Measure q0…', onResult: r => { H.add(r); K.say('q0 read ' + r + '. With uncomputing it reads 0 every time.'); } }]),
    without: base.concat([{ g: 'H', q: 0, say: 'H on q0, with the ancilla still entangled.' }, { g: 'M', q: 0, say: 'Measure q0…', onResult: r => { H.add(r); K.say('q0 read ' + r + '. Without uncomputing it is a coin flip.'); } }]),
  };
  let cur = null;
  const runC = async (k, slow) => { if (cur !== k) { H.clear(); cur = k; } host.innerHTML = ''; const c = new QC.Circuit(host, { n: 3, ops: M[k], colW: 64, scale: 1.2, labels: ['q0', 'q1', 'q2 anc'] }); c.mark(-1); await reg.reset(); await QC.sleep(400);
    for (let i = 0; i < c.ops.length; i++) { K.say(c.ops[i].say); await c.run(i, reg); await QC.sleep(slow ? 1500 : 950); } };
  const fast = async (k, n) => { for (let i = 0; i < n; i++) { H.add(k === 'with' ? 0 : (QC.chance() < 0.5 ? 0 : 1)); await QC.sleep(25); } K.say('After ' + H.total + ' runs ' + (k === 'with' ? 'with uncomputing, q0 read 0 every time.' : 'without uncomputing, q0 read 0 and 1 about equally often.')); };
  host.innerHTML = ''; new QC.Circuit(host, { n: 3, ops: M.with, colW: 64, scale: 1.2, labels: ['q0', 'q1', 'q2 anc'] });
  K.loop([['', () => runC('with'), 900], ['Twenty more runs with uncomputing.', () => fast('with', 20), 1600], ['', () => runC('without'), 900], ['Twenty more runs without it.', () => fast('without', 20), 1800]]);
  root.querySelectorAll('[data-m]').forEach(btn => btn.addEventListener('click', K.lock(() => runC(btn.dataset.m))));
  K.on('[data-act="clear"]', async () => { H.clear(); K.say('Counts cleared.'); });
  K.example([['Worked example: compute, uncompute, then interfere.', null, 600], ['', () => runC('with', true), 600],
    ['Skip the uncompute step and q0 is left entangled with the ancilla:', null, 1200], ['', () => runC('without', true), 600]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-33'] = { steps: [[[0,0]],[[1,3],[12,37]],[[41,69]],[[73,94]],[[95,116]],[[117,145]],[[149,155],[161,161]],[[162,164],[166,175]],[[176,212]],[[216,244]],[[248,269]],[[270,274]],[[288,300]],[[301,303],[305,314]],[[315,315]],[[316,352]],[[356,384]],[[388,409]],[[410,431]],[[432,460]],[[464,470],[476,476]],[[481,481]],[[482,518]],[[522,550]],[[554,575]],[[576,580]],[[594,606]]],
  chapters: [[0,8,"[data-m=with]",1],[8,6,"[data-m=without]",8],[14,13,"[data-ex]",14]], talks: {} };
