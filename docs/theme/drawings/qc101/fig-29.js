/* Step 29: interference as paths that add or cancel */
QC.fig('fig-29', root => {
  const K = QC.kit(root), { col, FONT, MONO, S2, num } = QC;
  const XS = [-2.5, 0, 2.5], YS = [0.8, -0.8], node = (c, r) => [XS[c], YS[r], 0.03];
  let mode = 'hh', u1 = 0, u2 = 0, mg = 0, tok = false;
  const vA = () => mode === 'hmh' ? 0.5 : S2;
  const vMid = a => mode === 'hmh' ? 0.5 : (mode === 'hzh' && a === 1 ? -S2 : S2);
  const h2 = (a, b) => mode === 'hmh' ? 0.5 : (a === 1 && b === 1 ? -S2 : S2);
  const vEnd = (a, b) => vMid(a) * h2(a, b);
  const total = b => vEnd(0, b) + vEnd(1, b);
  const fmt = x => mode === 'hmh' ? Math.round(x * 100) + '%' : (x > 0 ? '+' : x < 0 ? '−' : '') + num(Math.abs(x), 3);
  const view = new QC.View3D(K.$('#f29-p'), {
    aspect: 2.1, aspectNarrow: 1.2, tall: 330, fit: [4.05, 3.3], center: [0.475, 0.58], yaw: -1.42, pitch: 0.62, dist: 11,
    draw: v => {
      v.quad([[-3.4, -1.55, 0], [3.4, -1.55, 0], [3.4, 2.8, 0], [-3.4, 2.8, 0]], { fill: col.panel, stroke: col.line });
      const heads = ['start', mode === 'hzh' ? 'after H, then Z' : mode === 'hmh' ? 'after H, then measured' : 'after the first H', 'after the second H'];
      const narrow = v.w < 520; heads.forEach((h, c) => v.text([XS[c], narrow ? 3.3 : 2.45, 0], narrow ? ['start', 'middle', 'end'][c] : h, { font: '700 12.5px ' + FONT, color: col.ink }));
      const edge = (a, b, lab, cc) => { v.line(a, b, { color: col['ink-3'], width: 2, alpha: 0.75 }); if (narrow) return; const m = QC.V.lerp(a, b, 0.5); v.text(m, lab, { font: '600 11.5px ' + MONO, color: cc, dy: -9 }); };
      edge(node(0, 0), node(1, 0), mode === 'hmh' ? '50%' : '+0.707', col.ice); edge(node(0, 0), node(1, 1), mode === 'hmh' ? '50%' : '+0.707', col.ice);
      for (const a of [0, 1]) for (const b of [0, 1]) edge(node(1, a), node(2, b), mode === 'hmh' ? '50%' : (a && b ? '−0.707' : '+0.707'), mode !== 'hmh' && a && b ? col.heat : col.ice);
      for (let c = 0; c < 3; c++) for (const r of [0, 1]) { if (c === 0 && r === 1) continue; v.poly(v.circlePts(node(c, r), [0, 0, 1], 0.3, 40), { color: col['ink-2'], width: 1.8, fill: col.surface, fillAlpha: 1, closed: true }); v.text(node(c, r), r ? '|1⟩' : '|0⟩', { font: '700 13px ' + MONO, color: col['ink-2'], halo: false }); }
      if (mode === 'hzh') v.text(node(1, 1), 'Z: × (−1)', { font: '700 12px ' + FONT, color: col.heat, dy: 26 });
      if (mode === 'hmh') v.text(node(1, 1), 'measured', { font: '700 12px ' + FONT, color: col.violet, dy: 26 });
      if (tok && mg < 1) for (const a of [0, 1]) for (const b of [0, 1]) {
        const p = u2 <= 0 ? QC.V.lerp(node(0, 0), node(1, a), QC.ease(u1)) : QC.V.lerp(node(1, a), node(2, b), QC.ease(u2));
        const val = u2 <= 0 ? (u1 < 1 ? vA() : vMid(a)) : (u2 < 1 ? vMid(a) : vEnd(a, b)), q = [p[0] + (a ? 0.17 : -0.17) * QC.ease(u2), p[1] + (u2 > 0 ? 0 : (b ? -0.12 : 0.12)), 0.2];
        const cc = mode === 'hmh' ? col.green : val < 0 ? col.heat : col.ice;
        v.later(q, vv => { vv.ball(q, (0.09 + 0.1 * Math.abs(val)) * (1 - mg), cc); if (u2 >= 1 || (u2 <= 0 && !b)) vv.text(q, fmt(val), { font: '700 12px ' + MONO, color: cc, dx: u2 >= 1 ? (a ? 15 : -15) : 0, dy: -17 }); }, -1);
      }
      if (mg > 0) for (const b of [0, 1]) {
        const T = total(b), h = Math.abs(T) * 0.7 * mg, p = node(2, b);
        if (h > 0.01) v.box([p[0], p[1], h / 2], [0.36, 0.36, h], { fill: mode === 'hmh' ? col.green : T < 0 ? col.heat : col.ice, stroke: QC.alphaC(col.ink, 0.25) });
        else v.later(p, vv => { const P = vv.P(p); vv.ctx.globalAlpha = 0.7 * (1 - mg); vv.ctx.beginPath(); vv.ctx.arc(P.x, P.y, 10 + 30 * mg, 0, QC.TAU); vv.ctx.strokeStyle = col.heat; vv.ctx.lineWidth = 3; vv.ctx.stroke(); vv.ctx.globalAlpha = 1; }, -2);
        const tp = [p[0] + 0.5, p[1], 0.1]; v.later(tp, vv => vv.text(tp, (mode === 'hmh' ? 'chance ' : 'total ') + fmt(T), { font: '800 13px ' + MONO, color: col.ink, align: 'left' }), -3);
      }
      v.flush();
    },
  });
  const b = new QC.Bloch(K.$('#f29-b'), { vec: [0, 0, 1], title: 'the qubit', tall: 250, aspect: 1.15 });
  const bars = new QC.Bars(K.$('#f29-bars'), { labels: ['|0⟩', '|1⟩'], mode: 'amp', title: 'amplitudes', tall: 250, aspect: 1.15, aspectNarrow: 1.25, height: 1.2, values: [1, 0] });
  const anim = (set, ms) => QC.tween(ms, t => { set(t); view.dirty = true; });
  async function run(m, slow) {
    mode = m; tok = false; u1 = u2 = mg = 0; view.dirty = true; await b.moveTo([0, 0, 1], 400); await bars.set([QC.c(1), QC.c(0)], 300);
    const w = slow ? 1500 : 900;
    K.say('Start at |0⟩. The first H splits it into two paths, each with amplitude 0.707.'); tok = true;
    await Promise.all([anim(t => { u1 = t; }, 1300), b.gate('H')]); await bars.set(b.state, 300); await QC.sleep(w);
    if (m === 'hzh') { K.say('Z flips the sign of the |1⟩ path: its token turns red, −0.707.'); await b.gate('Z'); await bars.set(b.state, 300); await QC.sleep(w); }
    if (m === 'hmh') { K.say('A measurement in the middle picks a path. Now there are only chances, which can’t cancel.'); const r = await b.measure(); await bars.set(r ? [QC.c(0), QC.c(1)] : [QC.c(1), QC.c(0)], 300); await QC.sleep(w); }
    K.say('The second H splits each path again. Multiply the amplitudes along each path.');
    await Promise.all([anim(t => { u2 = t; }, 1300), b.gate('H')]); await bars.set(b.state, 300); await QC.sleep(w);
    K.say(m === 'hh' ? 'At |0⟩: 0.5 + 0.5 = 1. At |1⟩: 0.5 − 0.5 = 0. The paths to |1⟩ cancel.' : m === 'hzh' ? 'Now the paths to |0⟩ cancel (0.5 − 0.5 = 0) and the paths to |1⟩ add (0.5 + 0.5 = 1).' : 'Nothing cancels: 25% + 25% = 50% for each outcome.');
    await anim(t => { mg = t; }, 1100);
  }
  K.loop([['', () => run('hh'), 1800], ['', () => run('hzh'), 1800], ['', () => run('hmh'), 1800]]);
  root.querySelectorAll('[data-m]').forEach(btn => btn.addEventListener('click', K.lock(() => run(btn.dataset.m))));
  K.example([['Worked example: H then H on |0⟩, path by path.', null, 600], ['', () => run('hh', true), 400], ['So the result is |0⟩ with certainty: the two paths to |1⟩ cancelled.', null, 1400]]);
});

/* where its steps begin and end, in twentieths of a second */
QC.films['fig-29'] = { steps: [[[0,0]],[[1,3],[14,48]],[[49,86]],[[87,89],[91,112]],[[113,116],[126,160]],[[161,191],[193,198]],[[199,236]],[[237,239],[241,262]],[[263,310]],[[311,334]],[[335,372]],[[373,375],[377,398]],[[399,399]],[[400,447]],[[448,485]],[[486,488],[490,511]],[[512,512]]],
  chapters: [[0,4,"[data-m=hh]",1],[4,4,"[data-m=hzh]",4],[8,4,"[data-m=hmh]",8],[12,5,"[data-ex]",12]], talks: {} };
