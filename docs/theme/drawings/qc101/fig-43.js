/* Step 43: Deutsch-Jozsa with a phase oracle on three qubits */
QC.fig('fig-43', root => {
  const K = QC.kit(root), host = K.$('#f43-c');
  const reg = new QC.Register({ spheres: [K.$('#f43-q0'), K.$('#f43-q1'), K.$('#f43-q2')], bars: K.$('#f43-bars') }, { n: 3, barsMode: 'amp', barsOpts: { aspect: 2.6, aspectNarrow: 1.4, height: 1.0 } });
  const OR = { c: [{ g: 'I', q: 0, label: 'I' }], b1: [{ g: 'Z', q: 0 }], b2: [{ g: 'CZ', c: 0, t: 1 }, { g: 'Z', q: 2 }] };
  const NM = { c: 'the constant function f = 0', b1: 'the balanced function f = x0', b2: 'the balanced function f = x0·x1 XOR x2' };
  const run = async (f, slow) => {
    const H3 = [0, 1, 2].map(q => ({ g: 'H', q })), ops = H3.concat([{ g: 'BARRIER' }], OR[f], [{ g: 'BARRIER' }], H3, [{ g: 'M', q: 0 }, { g: 'M', q: 1 }, { g: 'M', q: 2 }]);
    host.innerHTML = ''; const c = new QC.Circuit(host, { n: 3, ops, colW: 50, cols: 13, scale: 1.25 }); c.mark(-1); await reg.reset(); await QC.sleep(400); const w = slow ? 1500 : 900;
    K.say('Testing ' + NM[f] + '. Hadamards: all eight amplitudes equal.'); for (let i = 0; i < 3; i++) await c.run(i, reg); await QC.sleep(w); c.mark(3);
    K.say(f === 'c' ? 'The oracle: f is 0 everywhere, so no signs change.' : 'The oracle flips the sign of exactly half of the strings, those where f = 1.');
    let i = 4; for (const _ of OR[f]) { await c.run(i++, reg); } await QC.sleep(w); c.mark(i++);
    K.say('Hadamards again: interference.'); for (let k = 0; k < 3; k++) await c.run(i++, reg); await QC.sleep(w);
    K.say(f === 'c' ? 'Everything piled onto 000: constant.' : 'The 000 bar is exactly zero: the signs cancelled. Balanced.'); await QC.sleep(w);
    c.mark(i + 1); const r = await reg.measureAll(); c.mark(i + 2);
    K.say('Measured ' + r.toString(2).padStart(3, '0') + ' → ' + (r === 0 ? 'constant' : 'balanced') + ', with one query.');
  };
  host.innerHTML = ''; new QC.Circuit(host, { n: 3, ops: [0, 1, 2].map(q => ({ g: 'H', q })).concat([{ g: 'BARRIER' }, { g: 'Z', q: 0 }, { g: 'BARRIER' }], [0, 1, 2].map(q => ({ g: 'H', q })), [{ g: 'M', q: 0 }, { g: 'M', q: 1 }, { g: 'M', q: 2 }]), colW: 50, cols: 13, scale: 1.25 });
  K.loop(['c', 'b1', 'b2'].map(f => ['', () => run(f), 1800]));
  root.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', K.lock(() => run(b.dataset.f))));
  K.example([['Worked example: the balanced function f = x0.', null, 600], ['', () => run('b1', true), 400],
    ['The 000 amplitude was (4 × (+1) + 4 × (−1)) ÷ 8 = 0, so 000 can never appear.', null, 1500]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-43'] = { steps: [[[0,0]],[[2,4,2],[13,93,2]],[[97,101]],[[118,200,2],[201,201]],[[208,208]],[[209,215],[221,221]],[[223,225,2],[234,314,2]],[[318,346]],[[351,433,2],[434,434]],[[441,441]],[[442,448],[454,454]],[[456,546,2],[547,547]],[[551,597]],[[601,661]],[[668,668]],[[669,681]],[[682,682]],[[684,774,2],[775,775]],[[779,807]],[[812,894,2],[895,895]],[[902,902]],[[903,909],[915,915]],[[916,916]]],
  chapters: [[0,6,"[data-f=c]",1],[6,5,"[data-f=b1]",6],[11,5,"[data-f=b2]",11],[16,7,"[data-ex]",16]], talks: {} };
