/* Step 39: teleportation */
QC.fig('fig-39', root => {
  const K = QC.kit(root), host = K.$('#f39-c'), { G } = QC;
  const reg = new QC.Register({ spheres: [K.$('#f39-q0'), K.$('#f39-q1'), K.$('#f39-q2')] }, { n: 3 });
  ['q0, the state to send', 'q1, Alice’s half', 'q2, Bob’s qubit'].forEach((t, k) => { reg.spheres[k].opts.title = t; });
  let m = [0, 0];
  const build = U => {
    const ops = [{ g: 'U', q: 0, U, label: 'ψ' }, { g: 'H', q: 1 }, { g: 'CX', c: 1, t: 2 }, { g: 'BARRIER' }, { g: 'CX', c: 0, t: 1 }, { g: 'H', q: 0 }, { g: 'M', q: 0 }, { g: 'M', q: 1 }, { g: 'X', q: 2 }, { g: 'Z', q: 2 }];
    host.innerHTML = ''; const c = new QC.Circuit(host, { n: 3, ops, colW: 56, scale: 1.25, labels: ['q0', 'q1', 'q2'] });
    const cx = i => 64 + 56 * i + 28;
    QC.mk('text', { x: cx(8), y: c.y(2) + 30, class: 'c-lab', 'text-anchor': 'middle' }, c.svg, 'if m1'); QC.mk('text', { x: cx(9), y: c.y(2) + 30, class: 'c-lab', 'text-anchor': 'middle' }, c.svg, 'if m0');
    c.svg.setAttribute('viewBox', '0 0 ' + (64 + 56 * ops.length + 40) + ' ' + (54 * 3 + 44)); return c;
  };
  const run = async (th, ph, forced, slow) => {
    const U = G.U(th, ph, 0), target = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)], c = build(U), w = slow ? 1300 : 800;
    reg.spheres[2].ghost = target; c.mark(-1); await reg.reset(); await QC.sleep(400);
    K.say('q0 holds the state to send. The faint arrow on Bob’s sphere marks the same state.'); await c.run(0, reg); await QC.sleep(w);
    K.say('Make a Bell pair from q1 and q2.'); await c.run(1, reg); await c.run(2, reg); await QC.sleep(w); c.mark(3);
    K.say('Alice: CNOT from q0 to q1, then H on q0.'); await c.run(4, reg); await c.run(5, reg); await QC.sleep(w);
    K.say('Alice measures both of her qubits.');
    for (const k of [0, 1]) { c.mark(6 + k); if (forced) { reg.s = QC.collapse(reg.s, k, forced[k]); await reg._sync(450); m[k] = forced[k]; } else m[k] = await reg.measure(k); }
    K.say('She gets m0 = ' + m[0] + ' and m1 = ' + m[1] + ', and phones them to Bob. Bob’s arrow is not on the target yet.'); await QC.sleep(w + 400);
    c.mark(8); if (m[1]) { K.say('m1 = 1, so Bob applies X.'); await reg.gate('X', 2); } else { K.say('m1 = 0, so no X.'); await QC.sleep(500); } await QC.sleep(w);
    c.mark(9); if (m[0]) { K.say('m0 = 1, so Bob applies Z.'); await reg.gate('Z', 2); } else { K.say('m0 = 0, so no Z.'); await QC.sleep(500); } await QC.sleep(400);
    K.say('Bob’s arrow now sits on the faint target: the state has been teleported, and Alice’s original is gone.');
  };
  build(G.U(1, 0.8, 0));
  const rnd = () => run(0.4 + QC.chance() * 2.3, QC.chance() * QC.TAU);
  K.loop([['', rnd, 2200], ['', rnd, 2200]]);
  K.on('[data-act="run"]', rnd);
  K.example([['Worked example: teleport 0.6|0⟩ + 0.8|1⟩, with Alice measuring m0 = 1 and m1 = 1.', null, 900], ['', () => run(2 * Math.acos(0.6), 0, [1, 1], true), 400],
    ['Before the fixes Bob had −0.8|0⟩ + 0.6|1⟩; X made it 0.6|0⟩ − 0.8|1⟩ and Z made it 0.6|0⟩ + 0.8|1⟩, the state Alice started with.', null, 1800]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-39'] = { steps: [[[0,0]],[[1,4],[12,32]],[[37,86]],[[87,122]],[[123,144]],[[145,173]],[[177,204]],[[213,244]],[[249,278],[280,298]],[[299,334]],[[335,356]],[[357,360]],[[361,363],[368,392]],[[401,401]],[[402,433]],[[437,486]],[[487,522]],[[523,544]],[[545,572]],[[577,605]],[[613,613]]],
  chapters: [[0,7,"[data-act=run]",1],[7,6,"[data-act=run]",7],[13,8,"[data-ex]",13]], talks: {} };
