/* Step 11: the qubit as an arrow, tilted from 0 to 1 */
QC.fig('fig-11', root => {
  const K = QC.kit(root), D = Math.PI / 180;
  const b = new QC.Bloch(K.$('#f11-s'), { vec: [0, 0, 1], readout: K.$('#f11-ro'), title: 'one qubit' });
  const th = K.$('#f11-th'), out = K.$('#f11-out');
  const vecAt = d => [Math.sin(d * D), 0, Math.cos(d * D)];
  const tell = d => 'Tilt ' + Math.round(d) + '°: chance of 0 is ' + Math.round(Math.cos(d * D / 2) ** 2 * 100) + '%, chance of 1 is ' + Math.round(Math.sin(d * D / 2) ** 2 * 100) + '%.';
  const tilt = async (d, ms) => { await b.moveTo(vecAt(d), ms || 900); th.value = d; out.textContent = d + '°'; };
  th.addEventListener('input', () => { const d = +th.value; b.set(vecAt(d)); out.textContent = d + '°'; K.say(tell(d)); });
  K.loop([
    ['Straight up is |0⟩: it always reads 0.', () => tilt(0, 500), 1200],
    [tell(60) + ' A superposition.', () => tilt(60), 1400],
    [tell(90) + ' On the equator it is a fair coin.', () => tilt(90), 1400],
    [tell(140), () => tilt(140), 1300],
    ['Straight down is |1⟩: it always reads 1.', () => tilt(180), 1300],
  ]);
  K.on('[data-act="0"]', async () => { await tilt(0); K.say('|0⟩, the north pole: always reads 0.'); });
  K.on('[data-act="p"]', async () => { await tilt(90); K.say('|+⟩, on the equator: 0 and 1 at 50% each.'); });
  K.on('[data-act="1"]', async () => { await tilt(180); K.say('|1⟩, the south pole: always reads 1.'); });
  K.example([
    ['Worked example: tilt the arrow 60° from the north pole.', () => tilt(0, 400), 500],
    ['Half of 60° is 30°. The amplitudes are cos 30° ≈ 0.866 and sin 30° = 0.5.', () => tilt(60, 1200), 1500],
    ['Square them: 0.866² ≈ 0.75 and 0.5² = 0.25. So 0 comes up 75% of the time.', null, 1500],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-11'] = { steps: [[[10,10]],[[11,28]],[[29,46]],[[47,64]],[[65,82]],[[83,90]],[[91,114]],[[115,115]]],
  chapters: [[0,5,"",0],[5,3,"[data-ex]",5]], talks: {} };
