/* Step 42: Deutsch's algorithm */
QC.fig('fig-42', root => {
  const K = QC.kit(root), host = K.$('#f42-c');
  const reg = new QC.Register({ spheres: [K.$('#f42-q0'), K.$('#f42-q1')] }, { n: 2 });
  reg.spheres[0].opts.title = 'q0, the input'; reg.spheres[1].opts.title = 'q1, the output';
  const OR = { c0: [{ g: 'I', q: 1, label: 'I' }], c1: [{ g: 'X', q: 1 }], id: [{ g: 'CX', c: 0, t: 1 }], not: [{ g: 'CX', c: 0, t: 1 }, { g: 'X', q: 1 }] };
  const NM = { c0: 'f = always 0 (constant)', c1: 'f = always 1 (constant)', id: 'f(x) = x (balanced)', not: 'f(x) = NOT x (balanced)' };
  const run = async (f, slow) => {
    const ops = [{ g: 'X', q: 1 }, { g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'BARRIER' }].concat(OR[f], [{ g: 'BARRIER' }, { g: 'H', q: 0 }, { g: 'M', q: 0 }]);
    host.innerHTML = ''; const c = new QC.Circuit(host, { n: 2, ops, colW: 62, scale: 1.25 }); c.mark(-1); await reg.reset(); await QC.sleep(400); const w = slow ? 1400 : 850;
    K.say('Testing ' + NM[f] + '. First q1 is set to 1, then a Hadamard on each: q0 = |+⟩, q1 = |−⟩.'); for (let i = 0; i < 3; i++) await c.run(i, reg); await QC.sleep(w); c.mark(3);
    K.say('One call to the oracle. Watch q0.'); for (let i = 4; i < 4 + OR[f].length; i++) await c.run(i, reg); await QC.sleep(w);
    K.say(f === 'id' || f === 'not' ? 'Kickback turned q0 into |−⟩. q1 did not move.' : 'q0 is still |+⟩: a constant function puts the same sign on both parts.'); await QC.sleep(w);
    const hi = 4 + OR[f].length + 1; await c.run(hi, reg); await QC.sleep(400); c.mark(hi + 1);
    const r = await reg.measure(0); K.say('q0 reads ' + r + ': ' + (r ? 'balanced' : 'constant') + ', found with a single query.');
  };
  host.innerHTML = ''; new QC.Circuit(host, { n: 2, ops: [{ g: 'X', q: 1 }, { g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'BARRIER' }, { g: 'CX', c: 0, t: 1 }, { g: 'BARRIER' }, { g: 'H', q: 0 }, { g: 'M', q: 0 }], colW: 62, scale: 1.25 });
  K.loop(['c0', 'id', 'c1', 'not'].map(f => ['', () => run(f), 1800]));
  root.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', K.lock(() => run(b.dataset.f))));
  K.example([['Worked example: f(x) = x, which is balanced.', null, 600], ['', () => run('id', true), 600]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-42'] = { steps: [[[0,0]],[[2,4,2],[13,93,2]],[[97,101]],[[118,118]],[[119,149],[154,155]],[[165,255,2],[256,256]],[[260,281]],[[285,285]],[[286,316],[321,322]],[[332,422,2],[423,423]],[[427,431]],[[462,462]],[[463,493],[498,499]],[[509,599,2],[600,600]],[[604,626]],[[657,657]],[[658,688],[693,694]],[[703,703]],[[705,795,2],[796,796]],[[800,821]],[[825,825]],[[826,856],[861,862]]],
  chapters: [[0,5,"[data-f=c0]",1],[5,4,"[data-f=id]",5],[9,4,"[data-f=c1]",9],[13,4,"[data-f=not]",13],[17,5,"[data-ex]",17]], talks: {} };
