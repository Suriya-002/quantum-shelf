/* Step 16: a gate is a rotation about an axis */
QC.fig('fig-16', root => {
  const K = QC.kit(root), D = Math.PI / 180;
  const b = new QC.Bloch(K.$('#f16-s'), { vec: [0, 0, 1], readout: K.$('#f16-ro'), title: 'one qubit' });
  const AX = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], t: QC.V.norm([1, 1, 1]) }, AN = { x: 'X', y: 'Y', z: 'Z', t: 'a tilted axis' };
  let ax = 'x', last = null;
  const ang = K.$('#f16-ang'), out = K.$('#f16-out'), axBtns = [...root.querySelectorAll('[data-ax]')];
  ang.addEventListener('input', () => { out.textContent = ang.value + '°'; });
  const turn = async (a, deg) => { last = [a, deg]; await b.gate(QC.su2(AX[a], deg * D), { label: AN[a] + ', ' + deg + '°' }); };
  const undo = async () => { if (!last) return; const [a, deg] = last; await b.gate(QC.su2(AX[a], -deg * D), { label: AN[a] + ', back ' + deg + '°' }); last = null; };
  axBtns.forEach((btn, i) => btn.addEventListener('click', () => { ax = btn.dataset.ax; QC.pressed(axBtns, i); }));
  K.loop([
    ['Start at |0⟩, the north pole.', () => b.moveTo([0, 0, 1], 500), 700],
    ['Turn 90° about the X axis: the arrow follows a circle around X, down to |−i⟩.', () => turn('x', 90), 900],
    ['Undo: turn back 90° about the same axis.', undo, 900],
    ['Turn 180° about the Y axis: the north pole goes to the south pole.', () => turn('y', 180), 900],
    ['Undo it.', undo, 900],
    ['Turn 120° about a tilted axis, pointing between X, Y and Z: |0⟩ lands on |+⟩.', () => turn('t', 120), 1100],
    ['Now turn 90° about Z: the arrow swings around the equator to |+i⟩.', () => turn('z', 90), 1100],
    ['A state on the axis does not move: back to |0⟩, then a Z turn.', async () => { await b.moveTo([0, 0, 1], 700); await turn('z', 90); }, 1300],
  ]);
  K.on('[data-act="go"]', async () => { const d = +ang.value; await turn(ax, d); K.say('Turned ' + d + '° about ' + AN[ax] + '.'); });
  K.on('[data-act="undo"]', async () => { if (!last) { K.say('Nothing to undo yet.'); return; } await undo(); K.say('Undone: turned back by the same angle about the same axis.'); });
  K.example([
    ['Worked example: start at |0⟩.', () => b.moveTo([0, 0, 1], 500), 600],
    ['A quarter-turn about X carries the arrow down the front to the −Y axis: 0.707|0⟩ − 0.707i|1⟩ = |−i⟩.', () => turn('x', 90), 1500],
    ['It is on the equator now, so the chances are 50% each.', null, 1200],
    ['Turn back 90° about X and it returns to |0⟩.', undo, 1000],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-16'] = { steps: [[[10,10]],[[11,28]],[[32,49]],[[53,77]],[[81,105]],[[109,129]],[[133,150]],[[154,185]],[[189,190]],[[199,216]],[[220,220]],[[221,238]]],
  chapters: [[0,8,"",0],[8,4,"[data-ex]",8]], talks: {} };
