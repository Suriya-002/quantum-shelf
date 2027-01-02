/* Step 3: a 3D timeline */
QC.fig('fig-3', root => {
  const K = QC.kit(root), { col, FONT, MONO } = QC;
  const E = [
    [1900, 'Max Planck: energy comes in small packets, called quanta.', 0],
    [1926, 'Max Born: the chance of a result is the amplitude squared.', 0],
    [1935, 'Einstein, Podolsky and Rosen question entanglement, and Schrödinger names it.', 0],
    [1964, 'John Bell shows that entanglement can be tested by experiment.', 0],
    [1981, 'Richard Feynman: to simulate nature, build a computer that follows quantum rules.', 1],
    [1984, 'Bennett and Brassard invent BB84, quantum key distribution.', 1],
    [1985, 'David Deutsch describes a universal quantum computer.', 1],
    [1992, 'The Deutsch–Jozsa algorithm: the first big gap between quantum and ordinary.', 1],
    [1994, 'Peter Shor: a quantum algorithm for factoring large numbers.', 1],
    [1995, 'The first quantum logic gate runs on trapped ions, and the word qubit appears in print.', 2],
    [1996, 'Lov Grover: a quantum algorithm for searching.', 1],
    [1998, 'The first quantum algorithms run on 2-qubit NMR machines.', 2],
    [1999, 'The first superconducting qubit is controlled, in Japan.', 2],
    [2001, 'Shor’s algorithm factors 15 on a 7-qubit NMR machine.', 2],
    [2016, 'IBM puts a 5-qubit quantum computer on the cloud for anyone to use.', 2],
    [2019, 'Google’s 53-qubit Sycamore chip claims a quantum speedup on a sampling task.', 2],
    [2022, 'Nobel prize for experiments on entanglement: Aspect, Clauser and Zeilinger.', 3],
    [2023, '48 error-protected logical qubits run on neutral atoms. IBM’s Condor chip has 1,121 qubits.', 2],
    [2024, 'Google’s Willow chip: errors shrink as the error-correcting code grows.', 2],
    [2025, 'Nobel prize to Clarke, Devoret and Martinis for quantum effects in electric circuits, the basis of superconducting qubits.', 3],
  ];
  const KC = () => [col.violet, col['gold-bright'], col.ice, col.green];
  const pos = i => [i * 1.2, 0.45 * Math.sin(i * 0.8), 0];
  let cur = 0, yearShow = null;
  const view = new QC.View3D(K.$('#f3-s'), {
    aspect: 2, aspectNarrow: 1.25, fit: [3.0, 2.3], center: [0.5, 0.64], yaw: -1.35, pitch: 0.42, dist: 9, target: [0, 0, 0.5],
    draw: v => {
      const cx = v.target[0];
      const ribbon = []; for (let s = -0.5; s <= E.length - 0.5; s += 0.1) ribbon.push(pos(s));
      v.poly(ribbon.filter(p => Math.abs(p[0] - cx) < 7), { color: col.line, width: 6, alpha: 0.9 });
      E.forEach(([yr, , kind], i) => {
        const p = pos(i); if (Math.abs(p[0] - cx) > 6.5) return;
        const h = 0.75 + (i % 2) * 0.35, top = [p[0], p[1], h], on = i === cur, c0 = KC()[kind];
        v.later(top, vv => { vv.line(p, top, { color: on ? c0 : col['ink-3'], width: on ? 3 : 1.6, alpha: on ? 1 : 0.7 }); vv.ball(top, on ? 0.16 : 0.1, c0, on ? 1 : 0.75); }, 0);
        v.later(p, vv => vv.text(p, String(yr), { font: (on ? '800 14px ' : '600 11.5px ') + MONO, color: on ? col.ink : col['ink-3'], dy: 14 }), -3);
      });
      v.flush();
      const [yr, txt, kind] = E[cur]; const P = v.P([pos(cur)[0], pos(cur)[1], 0.75 + (cur % 2) * 0.35]);
      v.label(QC.clamp(P.x, 40, v.w - 40), P.y - 0.16 * P.s * v.unit - 13 * v.k, yearShow !== null ? String(yearShow) : String(yr), { font: '800 16px ' + FONT, color: KC()[kind], align: 'center' });
    },
  });
  async function goTo(i, ms) { i = QC.clamp(i, 0, E.length - 1); const t0 = view.target[0], t1 = pos(i)[0]; cur = i; await QC.tween(ms || 800, u => { view.target = [QC.lerp(t0, t1, QC.ease(u)), 0, 0.5]; view.dirty = true; }); }
  const tell = i => E[i][0] + ': ' + E[i][1];
  const steps = E.map((_, i) => [tell(i), () => goTo(i, i ? 800 : 300), 1500]);
  K.loop(steps);
  K.on('[data-act="prev"]', async () => { await goTo(cur - 1); K.say(tell(cur)); });
  K.on('[data-act="next"]', async () => { await goTo(cur + 1); K.say(tell(cur)); });
  K.example([
    ['Worked example: from Feynman’s talk to the first cloud machine.', () => goTo(4, 900), 900],
    ['Counting the years from 1981…', async () => { const t0 = view.target[0], t1 = pos(14)[0]; await QC.tween(3200, u => { const e = QC.ease(u); view.target = [QC.lerp(t0, t1, e), 0, 0.5]; yearShow = Math.round(1981 + 35 * e); cur = Math.round(4 + 10 * e); view.dirty = true; }); yearShow = null; cur = 14; }, 300],
    ['2016 − 1981 = 35 years from the idea to a machine anyone could use.', null, 1800],
    ['And from Shor’s algorithm (1994) to factoring 15 (2001): 2001 − 1994 = 7 years.', async () => { await goTo(8, 900); await QC.sleep(600); await goTo(13, 1200); }, 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-3'] = { steps: [[[6,6]],[[7,22]],[[23,38]],[[39,54]],[[55,70]],[[71,86]],[[87,102]],[[103,118]],[[119,134]],[[135,150]],[[151,166]],[[167,182]],[[183,198]],[[199,214]],[[215,230]],[[231,246]],[[247,262]],[[263,278]],[[279,294]],[[295,310]],[[311,328]],[[329,392]],[[393,393]],[[394,439]]],
  chapters: [[0,20,"",0],[20,4,"[data-ex]",20]], talks: {} };
