/* Step 41: a phase oracle marks one string */
QC.fig('fig-41', root => {
  const K = QC.kit(root), host = K.$('#f41-c');
  const reg = new QC.Register({ spheres: [K.$('#f41-q0'), K.$('#f41-q1'), K.$('#f41-q2')], bars: K.$('#f41-bars') }, { n: 3, barsMode: 'amp', barsOpts: { aspect: 2.6, aspectNarrow: 1.4, height: 1.0 } });
  const opsFor = mk => {
    const zeros = [0, 1, 2].filter(k => mk[2 - k] === '0'), o = [{ g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'H', q: 2 }, { g: 'BARRIER' }];
    zeros.forEach(k => o.push({ g: 'X', q: k })); o.push({ g: 'H', q: 2 }, { g: 'CCX', c: [0, 1], t: 2 }, { g: 'H', q: 2 }); zeros.forEach(k => o.push({ g: 'X', q: k }));
    return o;
  };
  const run = async (mk, slow) => {
    host.innerHTML = ''; const ops = opsFor(mk), c = new QC.Circuit(host, { n: 3, ops, colW: 54, scale: 1.25 }); c.mark(-1); await reg.reset(); await QC.sleep(400);
    K.say('Hadamards on all three qubits: every string gets amplitude 0.354.'); for (let i = 0; i < 3; i++) await c.run(i, reg); await QC.sleep(slow ? 1500 : 900); c.mark(3);
    K.say('The oracle for ' + mk + ': X on the qubits that should be 0, a Z controlled by the other two (H, Toffoli, H), then undo the Xs.');
    for (let i = 4; i < ops.length; i++) { await c.run(i, reg); await QC.sleep(slow ? 500 : 250); }
    K.say('Only |' + mk + '⟩ changed: its amplitude is now −0.354. Every chance is still 12.5%.');
  };
  host.innerHTML = ''; new QC.Circuit(host, { n: 3, ops: opsFor('101'), colW: 54, scale: 1.25 });
  K.loop([['', () => run('101'), 2200], ['', () => run('011'), 2200], ['', () => run('110'), 2200]]);
  root.querySelectorAll('[data-mk]').forEach(b => b.addEventListener('click', K.lock(() => run(b.dataset.mk))));
  K.example([['Worked example: mark x = 101.', null, 600], ['', () => run('101', true), 600], ['The mark is hidden in a sign, ready for interference to use.', null, 1200]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-41'] = { steps: [[[0,0]],[[1,3],[12,36]],[[37,64]],[[65,92]],[[93,95],[100,101]],[[125,127],[132,156]],[[157,159],[164,182]],[[183,202]],[[203,222]],[[226,226]],[[227,262]],[[263,290]],[[291,318]],[[319,321],[326,327]],[[351,353],[358,382]],[[383,385],[390,408]],[[409,428]],[[429,448]],[[452,452]],[[453,488]],[[489,516]],[[517,544]],[[545,547],[552,553]],[[577,579],[584,608]],[[609,611],[616,634]],[[635,654]],[[655,674]],[[678,678]],[[679,679]],[[680,715]],[[716,743]],[[744,771]],[[772,774],[779,780]],[[804,806],[811,835]],[[836,838],[843,861]],[[862,881]],[[882,901]],[[905,905]],[[906,906]]],
  chapters: [[0,10,"[data-mk=\"101\"]",1],[10,9,"[data-mk=\"011\"]",10],[19,9,"[data-mk=\"110\"]",19],[28,11,"[data-ex]",28]], talks: {} };
