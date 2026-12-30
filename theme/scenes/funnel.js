// What is left of one bit (B3, lesson 7, and maths part 7, step 3).
// Poses: 0 what the device knows, 1 what the qubit holds, 2 what one reading gets.

Scenes.funnel = function (fig) {
  var loads = fig.querySelectorAll('.load');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    loads[1].classList.toggle('hide', pose < 1);
    loads[2].classList.toggle('hide', pose < 2);
    note.classList.toggle('hide', pose < 2);
  }

  return {
    show: show,
    stops: [0, 1, 2],                     // the poses where the scene waits for the reader
    says: [
      'The device chooses between 0 and plus with even odds. Its choice is one full bit.',
      'The two states overlap, so the qubit holds only 0.601 bits of that choice.',
      'The best single reading brings out 0.399 bits.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
