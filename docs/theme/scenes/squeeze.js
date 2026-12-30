// Four channels and the ball of states (B3, lesson 4, and maths part 3).
// Poses: 0 the four balls, 1 bit flip, 2 phase flip, 3 depolarizing, 4 energy loss.

Scenes.squeeze = function (fig) {
  var shapes = fig.querySelectorAll('.squash em');

  function show(pose) {
    shapes.forEach(function (shape, i) { shape.classList.toggle('hide', i >= pose); });
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],               // the poses where the scene waits for the reader
    says: [
      'Four balls of states, each with 0 at the top and plus at the right. Every state is a point in its ball.',
      'The bit flip channel leaves the direction of plus and minus alone and squeezes everything else.',
      'The phase flip channel leaves 0 and 1 alone and squeezes the sideways part.',
      'The depolarizing channel shrinks all directions alike, so the ball stays round.',
      'When energy leaks out, the ball shrinks and moves up toward 0.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
