// Two devices (B3, lesson 1). The first makes plus every time, the second makes 0 or 1 at random.
// Along Z both answer at random, and along X only the second one does.
// Poses: 0 the empty rows, 1 both along Z, 2 the first along X, 3 the second along X.

Scenes.devices = function (fig) {
  var rows = fig.querySelectorAll('.line .bits');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    rows[0].classList.toggle('hide', pose < 1);
    rows[1].classList.toggle('hide', pose < 1);
    rows[2].classList.toggle('hide', pose < 2);
    rows[3].classList.toggle('hide', pose < 3);
    note.classList.toggle('hide', pose < 3);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3],                  // the poses where the scene waits for the reader
    says: [
      'The first device makes plus every time. The second makes 0 or 1, chosen at random.',
      'You read ten qubits from each along Z. Both rows look random, so this reading cannot tell the devices apart.',
      'Now you read along X. The first device gives plus every time.',
      'The second gives plus and minus at random, and that tells the two apart.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
