// Free states and the T state from above (B3, lesson 6, and maths part 6, step 5).
// Poses: 0 the four points on the rim, 1 what coin tosses mix from them, 2 the T state, 3 the point of it.

Scenes.pyramid = function (fig) {
  function one(name) { return fig.querySelector(name); }
  function hide(el, yes) { el.classList.toggle('hide', yes); }

  function show(pose) {
    hide(one('.diamond'), pose < 1);
    hide(one('.s1'), pose < 1);
    hide(one('.arr.mix'), pose < 2);
    hide(one('.tstate'), pose < 2);
    hide(one('.s2'), pose < 3);
    hide(one('.scene-note'), pose < 3);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3],                  // the poses where the scene waits for the reader
    says: [
      'The ball of states from above. The free tools reach the four points on the rim and only move them among each other.',
      'Coin tosses mix those points, and that fills the square between them. All of it is free.',
      'The T state lies on the rim, halfway between two of the free points.',
      'It is outside the square, so no free tool can make it. That is what makes it worth something.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
