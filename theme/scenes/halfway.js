// The mixture of 0 and plus (B3, lesson 2).
// Poses: 0 the arrow of 0, 1 the arrow of plus, 2 the point halfway between the tips, 3 its arrow, 4 its entropy.

Scenes.halfway = function (fig) {
  function one(name) { return fig.querySelector(name); }
  function hide(el, yes) { el.classList.toggle('hide', yes); }

  function show(pose) {
    hide(one('.arr.plus'), pose < 1);
    hide(one('.chord'), pose < 2);
    hide(one('.spot'), pose < 2);
    hide(one('.arr.mix'), pose < 3);
    hide(one('.s1'), pose < 3);
    hide(one('.s2'), pose < 4);
    hide(one('.scene-note'), pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],               // the poses where the scene waits for the reader
    says: [
      'Half of her qubits are in 0. That is the arrow pointing up.',
      'The other half are in plus. That is the arrow pointing to the right.',
      'Mixed with even odds, they give the point halfway between the two tips.',
      'The arrow to that point is 0.71 long, so the state lies inside the ball.',
      'The centre would mean 1 bit of entropy and the surface 0. This point holds 0.601 bits.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
