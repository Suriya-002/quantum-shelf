// A thousand weak pairs (B3, lesson 5).
// Poses: 0 the weak pairs, 1 the perfect pairs, 2 their number for each weak pair, 3 the way back.

Scenes.ebits = function (fig) {
  var loads = fig.querySelectorAll('.load');
  var sticker = fig.querySelector('.line .piece');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    loads[1].classList.toggle('hide', pose < 1);
    sticker.classList.toggle('hide', pose < 2);
    loads[2].classList.toggle('hide', pose < 3);
    note.classList.toggle('hide', pose < 3);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3],                  // the poses where the scene waits for the reader
    says: [
      'You and your friend share 1,000 weak pairs, whose Z readings are 00 nine times in ten and 11 one time in ten.',
      'With work on your own qubits and phone calls you can turn them into about 469 perfect pairs.',
      'So each weak pair holds 0.469 ebits, the entropy of one of its halves.',
      'The way back works at the same rate, so the entanglement of pure pairs is one kind of stuff.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
