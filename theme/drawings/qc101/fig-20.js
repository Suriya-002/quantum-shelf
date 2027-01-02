/* Step 20: rotations by any angle */
QC.fig('fig-20', root => {
  const K = QC.kit(root), D = Math.PI / 180;
  const b = new QC.Bloch(K.$('#f20-s'), { vec: [0, 0, 1], readout: K.$('#f20-ro'), title: 'one qubit' });
  let r = 'RY'; const ang = K.$('#f20-ang'), out = K.$('#f20-out'), rBtns = [...root.querySelectorAll('[data-r]')];
  ang.addEventListener('input', () => { out.textContent = ang.value + '°'; });
  rBtns.forEach((btn, i) => btn.addEventListener('click', () => { r = btn.dataset.r; QC.pressed(rBtns, i); }));
  const rot = async (g, deg) => {
    const lab = g + '(' + deg + '°)';
    if (deg > 180) { await b.gate(QC.G[g](Math.PI), { label: lab, hold: 0 }); await b.gate(QC.G[g]((deg - 180) * D), { label: lab }); }
    else await b.gate(QC.G[g](deg * D), { label: lab });
  };
  const p1 = () => Math.round(QC.Cx.abs2(b.state[1]) * 100);
  K.loop([
    ['Start at |0⟩.', () => b.moveTo([0, 0, 1], 500), 600],
    ['RY(60°): a 60° turn about Y. The chance of 1 becomes 25%.', () => rot('RY', 60), 1000],
    ['RY(60°) again: the angles add to 120°, so the chance of 1 is 75%.', () => rot('RY', 60), 1000],
    ['RY(60°) once more: 180°, the south pole.', () => rot('RY', 60), 1000],
    ['Back to |0⟩. RX(90°): a quarter-turn about X, down to |−i⟩.', async () => { await b.moveTo([0, 0, 1], 600); await rot('RX', 90); }, 1000],
    ['RZ(90°): a quarter-turn about Z, around the equator to |+⟩.', () => rot('RZ', 90), 1000],
    ['RZ(270°): three quarters of the way round the equator, from |+⟩ to |−i⟩.', () => rot('RZ', 270), 1200],
  ]);
  K.on('[data-act="go"]', async () => { const d = +ang.value; await rot(r, d); K.say(r + '(' + d + '°) applied. Chance of 1 is now ' + p1() + '%.' + (d === 360 ? ' A full turn: the arrow is back, and the state picked up a −1, a global phase.' : '')); });
  K.on('[data-act="r0"]', async () => { await b.moveTo([0, 0, 1], 500); K.say('Back to |0⟩.'); });
  K.example([
    ['Worked example: RY(60°) on |0⟩.', () => b.moveTo([0, 0, 1], 500), 500],
    ['Half of 60° is 30°: the amplitudes become cos 30° ≈ 0.866 and sin 30° = 0.5.', () => rot('RY', 60), 1300],
    ['Chances: 0.75 and 0.25.', null, 1100],
    ['RY(60°) again: the angles add to 120°, giving 0.5|0⟩ + 0.866|1⟩, so 25% and 75%.', () => rot('RY', 60), 1400],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-20'] = { steps: [[[10,10]],[[11,26]],[[30,45]],[[49,64]],[[68,97]],[[101,118]],[[122,163]],[[167,176]],[[177,192]],[[196,196]],[[197,212]]],
  chapters: [[0,7,"",0],[7,4,"[data-ex]",7]], talks: {} };
