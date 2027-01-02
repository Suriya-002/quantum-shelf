/* Step 1: bits and the doubling of patterns */
QC.fig('fig-1', root => {
  const K = QC.kit(root), { col, FONT, MONO } = QC;
  let n = 3, val = 0;
  const target = () => Array.from({ length: 10 }, (_, k) => k < n ? Math.pow(2, k + 1 - n) * 1.9 : 0);
  let H = target();
  const view = new QC.View3D(K.$('#f1-s'), {
    aspect: 1.9, aspectNarrow: 1.2, fit: [4.05, 3.9], center: [0.5, 0.535], yaw: -1.2, pitch: 0.47, dist: 11, target: [0, -0.1, 0.72],
    draw: v => {
      v.quad([[-3.7, -1.7, 0], [3.7, -1.7, 0], [3.7, 1.2, 0], [-3.7, 1.2, 0]], { fill: col.panel, stroke: col.line });
      for (let k = 0; k < 10; k++) {
        const x = (k - 4.5) * 0.66, h = H[k]; if (h < 0.004) continue;
        v.box([x, 0.65, h / 2], [0.42, 0.42, h], { fill: k === n - 1 ? col['gold-bright'] : col.ice, stroke: QC.alphaC(col.ink, 0.2) });
        const p = [x, 0.65, h + 0.16], lab = Math.pow(2, k + 1).toLocaleString('en-US');
        v.later(p, vv => vv.text(p, lab, { font: '600 11.5px ' + MONO, color: col.ink }), -5);
        v.later([x, 0.4, 0], vv => vv.text([x, 0.4, 0], (k + 1) + '', { font: '500 11px ' + MONO, color: col['ink-3'], dy: 9 }), -5);
      }
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * 0.68, bit = (val >> (n - 1 - i)) & 1, p = [x, -1.2, 0.54];
        v.box([x, -1.2, 0.27], [0.5, 0.5, 0.5], { fill: bit ? col['gold-bright'] : col.surface, stroke: col['ink-3'] });
        v.later(p, vv => vv.text(p, String(bit), { font: '800 17px ' + MONO, color: bit ? col.on : col['ink-2'], halo: !bit }), -3);
      }
      v.flush();
      v.label(12, 18, n + (n === 1 ? ' bit' : ' bits') + ' → ' + Math.pow(2, n).toLocaleString('en-US') + ' patterns', { font: '700 14px ' + FONT, color: col.ink });
      v.label(12, 38, 'bars: patterns for 1, 2, 3 … bits (scaled so the newest fits)', { font: '500 12px ' + FONT, color: col['ink-3'] });
    },
  });
  async function setN(m) { n = QC.clamp(m, 1, 10); val = 0; const T = target(), H0 = H.slice(); await QC.tween(650, u => { const e = QC.ease(u); H = H0.map((h, k) => QC.lerp(h, T[k], e)); view.dirty = true; }); }
  async function countAll(ms) { const N = 1 << n; for (let i = 0; i < N; i++) { val = i; view.dirty = true; K.say('Pattern ' + (i + 1) + ' of ' + N + ':  ' + i.toString(2).padStart(n, '0')); await QC.sleep(ms); } }
  async function flicker() { for (let i = 0; i < 12; i++) { val = Math.floor(QC.chance() * (1 << n)); view.dirty = true; await QC.sleep(110); } }
  const steps = [];
  for (let m = 1; m <= 10; m++) steps.push([() => '', async () => { await setN(m); K.say(m + (m === 1 ? ' bit can' : ' bits can') + ' make 2 to the power ' + m + ' = ' + Math.pow(2, m).toLocaleString('en-US') + ' patterns.'); await QC.sleep(500); if (m <= 4) await countAll(m <= 2 ? 450 : 200); else await flicker(); }, 500]);
  steps.push(['Each extra bit doubles the count. Ten bits already make 1,024 patterns, but a computer holds only one at a time.', async () => { await QC.sleep(1800); await setN(3); }]);
  K.loop(steps);
  K.on('[data-act="add"]', async () => { await setN(n + 1); K.say(n + ' bits: ' + Math.pow(2, n).toLocaleString('en-US') + ' patterns, twice as many as before.'); });
  K.on('[data-act="rem"]', async () => { await setN(n - 1); K.say(n + (n === 1 ? ' bit: ' : ' bits: ') + Math.pow(2, n).toLocaleString('en-US') + ' patterns.'); });
  K.example([
    ['Worked example: every pattern of 3 bits.', () => setN(3), 500],
    ['Counting in binary…', () => countAll(650), 300],
    ['That was 8 patterns: 2 × 2 × 2 = 8.', null, 1300],
    ['Now add a fourth bit.', () => setN(4), 300],
    ['Every old pattern now appears twice, with the new bit at 0 and at 1: 8 × 2 = 16.', () => countAll(240), 600],
  ]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-1'] = { steps: [[[0,0]],[[1,16],[21,22]],[[26,41],[46,55]],[[59,74],[79,104]],[[108,123],[128,185]],[[189,208],[210,231]],[[233,275]],[[277,319]],[[321,363]],[[365,407]],[[409,451]],[[453,453]],[[454,470]],[[483,511]],[[515,515]],[[516,528]],[[529,589]]],
  chapters: [[0,12,"",1],[12,5,"[data-ex]",12]], talks: {"1":"1 bit can make 2 to the power 1 = 2 patterns.","2":"2 bits can make 2 to the power 2 = 4 patterns.","3":"3 bits can make 2 to the power 3 = 8 patterns.","4":"4 bits can make 2 to the power 4 = 16 patterns.","13":"Counting in binary…","16":"Every old pattern now appears twice, with the new bit at 0 and at 1: 8 × 2 = 16."} };
