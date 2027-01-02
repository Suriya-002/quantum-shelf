/* Step 36: native gates, and routing on a chip */
QC.fig('fig-36', root => {
  const K = QC.kit(root), { col, FONT, MONO, V } = QC;
  const A = new QC.Bloch(K.$('#f36-a'), { vec: [0, 0, 1], title: 'H', tall: 280, aspect: 1.1 });
  const B = new QC.Bloch(K.$('#f36-b'), { vec: [0, 0, 1], title: 'RZ(90°), SX, RZ(90°)', tall: 280, aspect: 1.1 });
  const native = async slow => { await B.gate(QC.G.RZ(Math.PI / 2), { label: 'RZ(90°)' }); if (slow) await QC.sleep(600); await B.gate('SX', { label: 'SX' }); if (slow) await QC.sleep(600); await B.gate(QC.G.RZ(Math.PI / 2), { label: 'RZ(90°)' }); };
  const cmp = async () => { await Promise.all([A.moveTo([0, 0, 1], 400), B.moveTo([0, 0, 1], 400)]); K.say('Left: one Hadamard. Right: the native gates RZ(90°), SX, RZ(90°).'); await A.gate('H'); await native(false); K.say('Both arrows end at |+⟩: the same gate, written in the chip’s own gates.'); };
  /* the chip: five qubits in a line, tokens show where each logical state sits */
  const XS = [-2, -1, 0, 1, 2]; let place = [0, 1, 2, 3, 4], anim = null, cnot = null, count = 0, label = '';
  const TC = () => [col['gold-bright'], col['ink-3'], col.ice, col['ink-3'], col['ink-3']];
  const chip = new QC.View3D(K.$('#f36-chip'), {
    aspect: 2.4, aspectNarrow: 1.4, tall: 282, fit: [3.0, 2.35], center: [0.52, 0.64], yaw: -1.35, pitch: 0.55, dist: 9,
    draw: v => {
      v.box([0, 0, -0.08], [5.4, 1.4, 0.12], { fill: col.panel, stroke: QC.alphaC(col['ink-3'], 0.4) }); v.flush();
      for (let i = 0; i < 4; i++) v.box([XS[i] + 0.5, 0, 0.03], [0.55, 0.12, 0.05], { fill: col['ink-3'] });
      XS.forEach((x, i) => { v.ball([x, 0, 0.18], 0.17, col.metal || col['ink-3']); v.text([x, -0.55, 0], 'q' + i, { font: '700 12px ' + MONO, color: col['ink-2'] }); });
      if (cnot) { const [a, bq] = cnot, pa = [XS[a], 0, 0.5], pb = [XS[bq], 0, 0.5]; v.line(pa, pb, { color: col.violet, width: 4 }); v.text(V.lerp(pa, pb, 0.5), 'CNOT', { font: '800 12px ' + FONT, color: col.violet, dy: -14 }); }
      for (let L = 0; L < 5; L++) {
        let p = [XS[place[L]], 0, 0.55];
        if (anim && (anim.a === L || anim.b === L)) { const from = XS[anim.from[L]], to = XS[anim.to[L]], e = QC.ease(anim.u); p = [QC.lerp(from, to, e), (anim.a === L ? -0.35 : 0.35) * Math.sin(Math.PI * e), 0.55 + 0.45 * Math.sin(Math.PI * e)]; }
        const q = p; v.later(q, vv => { vv.ball(q, 0.13, TC()[L]); vv.text(q, 'L' + L, { font: '700 10.5px ' + MONO, color: col.ink, dy: -16 }); }, -1);
      }
      v.flush();
      v.label(12, 18, 'two-qubit gates used: ' + count, { font: '700 13px ' + FONT, color: col.ink });
      if (label) v.label(12, 38, label, { font: '500 12px ' + FONT, color: col['ink-2'] });
    },
  });
  const swap = async (i, j) => { const La = place.indexOf(i), Lb = place.indexOf(j); anim = { a: La, b: Lb, from: { [La]: i, [Lb]: j }, to: { [La]: j, [Lb]: i }, u: 0 }; label = 'SWAP q' + i + ' and q' + j + ' (3 CNOTs)';
    await QC.tween(1100, u => { anim.u = u; chip.dirty = true; }); place[La] = j; place[Lb] = i; anim = null; count += 3; chip.dirty = true; };
  const doCnot = async (i, j) => { cnot = [i, j]; label = 'CNOT between neighbours q' + i + ' and q' + j; count += 1; chip.dirty = true; await QC.sleep(1200); cnot = null; chip.dirty = true; };
  const route = async () => { place = [0, 1, 2, 3, 4]; count = 0; label = 'Goal: a CNOT from L0 (on q0) to L2 (on q2). They are not neighbours.'; chip.dirty = true; K.say(label); await QC.sleep(1400);
    K.say('Swap L0 one step along, onto q1.'); await swap(0, 1); await QC.sleep(400);
    K.say('Now L0 and L2 are neighbours: do the CNOT.'); await doCnot(1, 2); await QC.sleep(300);
    K.say('Swap L0 back home.'); await swap(1, 0);
    label = 'One logical CNOT cost ' + count + ' two-qubit gates.'; chip.dirty = true; K.say(label); };
  K.loop([['', cmp, 1800], ['', route, 2400]]);
  K.on('[data-act="h"]', cmp); K.on('[data-act="route"]', route);
  K.example([
    ['Worked example: RZ(90°), SX, RZ(90°) on |0⟩.', async () => { await Promise.all([A.moveTo([0, 0, 1], 400), B.moveTo([0, 0, 1], 400)]); }, 500],
    ['RZ(90°) on |0⟩: the arrow sits on the Z axis, so nothing visible happens.', () => B.gate(QC.G.RZ(Math.PI / 2), { label: 'RZ(90°)' }), 900],
    ['SX, a quarter-turn about X: |0⟩ → |−i⟩.', () => B.gate('SX', { label: 'SX' }), 900],
    ['RZ(90°): a quarter-turn about Z, from −Y round to +X. That is |+⟩, exactly H|0⟩.', () => B.gate(QC.G.RZ(Math.PI / 2), { label: 'RZ(90°)' }), 900],
    ['The H on the left lands in the same place.', () => A.gate('H'), 1000],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-36'] = { steps: [[[0,0]],[[1,3],[8,32]],[[33,37]],[[54,74]],[[75,95]],[[99,99]],[[100,100]],[[101,125]],[[126,129]],[[130,159]],[[160,167]],[[168,169]],[[185,187],[189,205]],[[206,208],[210,226]],[[227,229],[231,254]]],
  chapters: [[0,6,"[data-act=h]",1],[6,4,"[data-act=route]",6],[10,5,"[data-ex]",10]], talks: {} };
