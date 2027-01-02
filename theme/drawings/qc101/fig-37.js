/* Step 37: measure mid-way, act on the result, reset */
QC.fig('fig-37', root => {
  const K = QC.kit(root);
  const reg = new QC.Register({ spheres: [K.$('#f37-q0'), K.$('#f37-q1')] }, { n: 2 });
  const ops = [{ g: 'H', q: 0 }, { g: 'M', q: 0 }, { g: 'X', q: 1 }, { g: 'R', q: 0, label: '|0⟩' }];
  const circ = new QC.Circuit(K.$('#f37-c'), { n: 2, ops, colW: 86, x0: 70, scale: 1.25 });
  const colX = i => 70 + 86 * i + 43;
  QC.mk('text', { x: colX(1), y: circ.y(0) + 32, class: 'c-lab', 'text-anchor': 'middle' }, circ.svg, '→ bit c');
  QC.mk('text', { x: colX(2), y: circ.y(1) + 32, class: 'c-lab', 'text-anchor': 'middle' }, circ.svg, 'only if c = 1');
  QC.mk('text', { x: colX(3), y: circ.y(0) + 32, class: 'c-lab', 'text-anchor': 'middle' }, circ.svg, 'reset');
  circ.svg.setAttribute('viewBox', '0 0 ' + (70 + 86 * 4 + 40) + ' ' + (54 * 2 + 44));
  const once = async (forced, slow) => {
    const w = slow ? 1300 : 800; circ.mark(-1); await reg.reset(); await QC.sleep(400);
    circ.mark(0); K.say('H on q0: an even mix.'); await reg.gate('H', 0); await QC.sleep(w);
    circ.mark(1); K.say('Measure q0 in the middle of the circuit…'); let r;
    if (forced === undefined) r = await reg.measure(0); else { reg.s = QC.collapse(reg.s, 0, forced); await reg._sync(450); r = forced; }
    K.say('q0 read ' + r + ', so bit c = ' + r + '.'); await QC.sleep(w);
    circ.mark(2); if (r) { K.say('c = 1, so the X on q1 runs: q1 flips to 1.'); await reg.gate('X', 1); } else { K.say('c = 0, so the X on q1 is skipped.'); await QC.sleep(600); } await QC.sleep(w);
    circ.mark(3); if (r) { K.say('Reset q0: it reads 1, so an X flips it back to 0.'); await reg.gate('X', 0); } else { K.say('Reset q0: it already reads 0, so nothing to do.'); await QC.sleep(600); }
    await QC.sleep(w); K.say('Done: q0 is back at 0 and ready for reuse, and q1 holds the result (' + r + ').');
  };
  K.loop([['', () => once(), 1500], ['', () => once(), 1500]]);
  K.on('[data-act="run"]', () => once());
  K.example([['Worked example: suppose the mid-circuit measurement reads 1.', null, 700], ['', () => once(1, true), 400]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-37'] = { seed: '1', steps: [[[0,0]],[[1,3],[12,37]],[[41,53]],[[54,82]],[[86,114]],[[121,121]],[[122,158]],[[162,174]],[[175,178]],[[179,181],[186,186]],[[194,194]],[[195,195]],[[196,199],[207,232]],[[236,248]],[[249,277]],[[281,309]],[[316,316]]],
  chapters: [[0,6,"[data-act=run]",1],[6,5,"[data-act=run]",6],[11,6,"[data-ex]",11]], talks: {} };
