/* Step 17: the Pauli gates */
QC.fig('fig-17', root => {
  const K = QC.kit(root);
  const b = new QC.Bloch(K.$('#f17-bloch'), { vec: [0, 0, 1], readout: K.$('#f17-ro'), title: 'one qubit' });
  const PLUS = [1, 0, 0], ZERO = [0, 0, 1];
  K.loop([
    ['Start at |0⟩, the north pole.', () => b.moveTo(ZERO, 500)],
    ['X is a half-turn about the X axis. It carries |0⟩ to |1⟩.', () => b.gate('X')],
    ['A second X turns it back to |0⟩.', () => b.gate('X')],
    ['Y is a half-turn about the Y axis. It also reaches |1⟩, by a different route.', () => b.gate('Y')],
    ['Y again brings it home.', () => b.gate('Y')],
    ['Now start at |+⟩, on the X axis.', () => b.moveTo(PLUS, 700)],
    ['Z is a half-turn about the Z axis. The poles stay put, but |+⟩ swings round to |−⟩.', () => b.gate('Z')],
    ['Z again returns it to |+⟩.', () => b.gate('Z')],
  ]);
  const msg = { X: 'X: a half-turn about the X axis. The two amplitudes swap places.', Y: 'Y: a half-turn about the Y axis. It swaps the amplitudes and flips the sign of one of them.', Z: 'Z: a half-turn about the Z axis. The 1 part changes sign.' };
  ['X', 'Y', 'Z'].forEach(g => K.on('[data-g="' + g + '"]', async () => { K.say(msg[g]); await b.gate(g); }));
  K.on('[data-act="r0"]', async () => { K.say('Back to |0⟩.'); await b.moveTo(ZERO, 500); });
  K.on('[data-act="rp"]', async () => { K.say('Now at |+⟩, on the X axis.'); await b.moveTo(PLUS, 600); });
  K.example([
    ['Worked example: start at 0.6|0⟩ + 0.8|1⟩.', () => b.moveTo(QC.blochOf(QC.st1([0.6], [0.8]), 0), 700), 700],
    ['Apply X: the amplitudes swap to 0.8 and 0.6.', () => b.gate('X'), 600],
    ['Apply Z: the 1 part turns negative. The chances stay the same, but the arrow moves to the other side.', () => b.gate('Z'), 1200],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-17'] = { steps: [[[10,10]],[[11,35]],[[39,63]],[[67,91]],[[95,119]],[[123,136]],[[137,161]],[[165,189]],[[193,206]],[[207,231]],[[235,259]]],
  chapters: [[0,8,"",0],[8,3,"[data-ex]",8]], talks: {} };
