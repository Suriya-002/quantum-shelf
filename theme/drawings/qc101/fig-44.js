/* Step 44: Bernstein-Vazirani with an output qubit in |−> */
QC.fig('fig-44', root => {
  const K = QC.kit(root), host = K.$('#f44-c');
  const reg = new QC.Register({ spheres: [K.$('#f44-q0'), K.$('#f44-q1'), K.$('#f44-q2'), K.$('#f44-q3')] }, { n: 4 });
  reg.spheres[3].opts.title = 'q3, output';
  const run = async (s, slow) => {
    const ones = [0, 1, 2].filter(k => s[2 - k] === '1');
    const ops = [{ g: 'X', q: 3 }, { g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'H', q: 2 }, { g: 'H', q: 3 }, { g: 'BARRIER' }].concat(ones.map(k => ({ g: 'CX', c: k, t: 3 })), [{ g: 'BARRIER' }, { g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'H', q: 2 }, { g: 'M', q: 0 }, { g: 'M', q: 1 }, { g: 'M', q: 2 }]);
    host.innerHTML = ''; const c = new QC.Circuit(host, { n: 4, ops, colW: 48, cols: 16, scale: 1.25, rowH: 46 }); c.mark(-1); await reg.reset(); await QC.sleep(400); const w = slow ? 1400 : 850;
    K.say('Inputs to |+⟩, and the output qubit to |−⟩.'); for (let i = 0; i < 5; i++) await c.run(i, reg); await QC.sleep(w); c.mark(5);
    let i = 6; for (const k of ones) { K.say('Inside the oracle: a CNOT from q' + k + ' to the output. Kickback swings q' + k + ' to |−⟩.'); await c.run(i++, reg); await QC.sleep(slow ? 900 : 500); }
    c.mark(i++); K.say('Hadamards on the inputs: |−⟩ becomes 1 and |+⟩ becomes 0.'); for (let k = 0; k < 3; k++) await c.run(i++, reg); await QC.sleep(w);
    const r = []; for (let k = 0; k < 3; k++) { c.mark(i++); r[k] = await reg.measure(k); }
    K.say('Reading q2 q1 q0 gives ' + r[2] + r[1] + r[0] + ': the secret string, found with one query.');
  };
  host.innerHTML = ''; new QC.Circuit(host, { n: 4, ops: [{ g: 'X', q: 3 }, { g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'H', q: 2 }, { g: 'H', q: 3 }, { g: 'BARRIER' }, { g: 'CX', c: 0, t: 3 }, { g: 'CX', c: 2, t: 3 }, { g: 'BARRIER' }, { g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'H', q: 2 }, { g: 'M', q: 0 }, { g: 'M', q: 1 }, { g: 'M', q: 2 }], colW: 48, cols: 16, scale: 1.25, rowH: 46 });
  K.loop(['101', '110', '011', '111'].map(s => ['', () => run(s), 1800]));
  root.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', K.lock(() => run(b.dataset.s))));
  K.example([['Worked example: the secret is s = 101. Classically that takes three queries: 001, 010 and 100.', null, 1300], ['', () => run('101', true), 400]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-44'] = { steps: [[[0,0]],[[2,2],[12,148,2],[149,149]],[[153,174]],[[175,196]],[[198,280,2],[281,281]],[[285,291],[297,300],[306,307]],[[317,463,2],[464,464]],[[468,489]],[[490,511]],[[513,595,2],[596,596]],[[600,606],[612,615],[621,622]],[[632,778,2],[779,779]],[[783,804]],[[805,826]],[[828,910,2],[911,911]],[[915,921],[927,930],[936,937]],[[947,1093,2],[1094,1094]],[[1098,1119]],[[1120,1141]],[[1142,1163]],[[1165,1247,2],[1248,1248]],[[1252,1258],[1264,1267],[1273,1274]],[[1283,1283]],[[1285,1431,2],[1432,1432]],[[1436,1457]],[[1458,1479]],[[1481,1563,2],[1564,1564]],[[1568,1574],[1580,1583],[1589,1590]]],
  chapters: [[0,6,"[data-s=\"101\"]",1],[6,5,"[data-s=\"110\"]",6],[11,5,"[data-s=\"011\"]",11],[16,6,"[data-s=\"111\"]",16],[22,6,"[data-ex]",22]], talks: {} };
