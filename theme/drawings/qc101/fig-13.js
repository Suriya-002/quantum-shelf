/* Step 13: global versus relative phase, with the two amplitudes drawn as arrows */
QC.fig('fig-13', root => {
  const K = QC.kit(root), { col, Cx, S2 } = QC;
  const b = new QC.Bloch(K.$('#f13-b'), { vec: [1, 0, 0], title: 'the qubit', aspect: 1.1 });
  const mk = (id, nm) => new QC.Plane(K.$(id), { range: 1.05, step: 0.5, ticks: false, names: ['re', 'im'], circle: S2, aspect: 2.1, aspectNarrow: 1.9, sizes: w => w < 170 ? { aspect: 0.95, aspectNarrow: 0.95, fit: [2.55, 5], center: [0.48, 0.56] } : { aspect: 2.1, aspectNarrow: 1.9, fit: [2.4, 4.2], center: [0.5, 0.455] }, pitch: 0.95, title: nm });
  const P0 = mk('#f13-p0', '|0⟩ amplitude'), P1 = mk('#f13-p1', '|1⟩ amplitude');
  P0.set('a', { v: [S2, 0], label: a => QC.fmtC(a.v, 2) }); P1.set('a', { v: [S2, 0], color: col.heat, label: a => QC.fmtC(a.v, 2) });
  let g = 0, r = 0;
  const show = () => { const a0 = Cx.polar(S2, g), a1 = Cx.polar(S2, g + r); P0.get('a').v = a0; P1.get('a').v = a1; P0.view.dirty = P1.view.dirty = true; b.set([a0, a1], true); };
  const sync = () => { const s = b.state; P0.get('a').v = s[0]; P1.get('a').v = s[1]; P0.view.dirty = P1.view.dirty = true; };
  const turn = (dg, dr, ms) => { const g0 = g, r0 = r; return QC.tween(ms || 2200, u => { const e = QC.ease(u); g = g0 + dg * e; r = r0 + dr * e; show(); }); };
  const reset = async () => { await b.moveTo([1, 0, 0], 400); g = 0; r = 0; show(); };
  K.loop([
    ['Start at |+⟩: both amplitudes are 0.707.', reset, 900],
    ['Turn both amplitudes together: a global phase. The Bloch arrow does not move at all.', () => turn(Math.PI * 2, 0, 3000), 900],
    ['Now turn only the |1⟩ amplitude, by 90°: the arrow swings to |+i⟩.', () => turn(0, Math.PI / 2, 1400), 900],
    ['Another 90°: |−⟩. Still 50–50 chances, but a different state.', () => turn(0, Math.PI / 2, 1400), 900],
    ['Apply H: |−⟩ becomes |1⟩. Without the relative phase it would have become |0⟩.', async () => { await b.gate('H'); sync(); }, 1500],
    ['Back to |+⟩ and apply H: this time the answer is |0⟩.', async () => { await reset(); await QC.sleep(500); await b.gate('H'); sync(); }, 1500],
  ]);
  K.on('[data-act="glob"]', async () => { if (b.vec[2] > 0.99 || b.vec[2] < -0.99) await reset(); K.say('Turning both amplitudes by a full turn. The arrow stays put.'); await turn(Math.PI * 2, 0, 2600); K.say('A global phase changed both amplitudes but nothing on the sphere.'); });
  K.on('[data-act="rel"]', async () => { if (Math.abs(b.vec[2]) > 0.99) await reset(); await turn(0, Math.PI / 2, 1300); K.say('The |1⟩ amplitude turned by 90°. The arrow moved a quarter-turn around the Z axis.'); });
  K.on('[data-act="H"]', async () => { await b.gate('H'); sync(); K.say('H mixes the two amplitudes, so the relative phase now decides the result.'); });
  K.on('[data-act="reset"]', async () => { await reset(); K.say('Back to |+⟩.'); });
  K.example([
    ['Worked example: first multiply |+⟩ by i.', reset, 600],
    ['Both amplitudes turn by 90°: 0.707i|0⟩ + 0.707i|1⟩. Same point on the sphere.', () => turn(Math.PI / 2, 0, 1500), 1600],
    ['Now instead put the i on the |1⟩ part only.', async () => { await turn(-Math.PI / 2, 0, 900); }, 400],
    ['0.707|0⟩ + 0.707i|1⟩ = |+i⟩: the arrow moves a quarter-turn to the +Y axis.', () => turn(0, Math.PI / 2, 1500), 1600],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-13'] = { steps: [[[8,8]],[[9,68]],[[69,96]],[[97,124]],[[125,152]],[[153,192]],[[193,200]],[[201,230]],[[231,248]],[[249,278]]],
  chapters: [[0,6,"",0],[6,4,"[data-ex]",6]], talks: {} };
