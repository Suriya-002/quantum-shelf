// The reading turns toward the arrow (B3, maths part 2, step 2).
// The shadow of the arrow on the reading gets longer and the doubt about the answer falls.
// Poses: 0 the arrow, 1 a reading across it, 2 a reading along Z, 3 a reading along the arrow.

Scenes.turning = function (fig) {
  var turns = fig.querySelectorAll('.turn');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    turns.forEach(function (turn, i) { turn.classList.toggle('hide', i !== pose - 1); });
    note.classList.toggle('hide', pose < 3);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3],                  // the poses where the scene waits for the reader
    says: [
      'The state from the device that makes 0 or plus. Its arrow is 0.7071 long.',
      'Read across the arrow, and it throws no shadow. Both answers have the chance 0.5, and the doubt is 1 bit.',
      'Read along Z, and the shadow is 0.5. The first answer has the chance 0.75, and the doubt is 0.811 bits.',
      'Read along the arrow, and the shadow is as long as it can be. The doubt falls to 0.601 bits, the entropy.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
