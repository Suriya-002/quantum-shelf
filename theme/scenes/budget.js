// The budget bar (A4, maths part 3, step 2).
// The bar has length 1. Every word of the smart code owns a piece of it:
// A owns a half, B a quarter, and C and D an eighth each, and together they fill it.
// Poses: 0 the empty bar, 1 to 4 one more word each, 5 the sum.

Scenes.budget = function (fig) {
  var parts = fig.querySelectorAll('.bar .part');
  var shares = fig.querySelectorAll('.bar .piece');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    parts.forEach(function (part, i) { part.classList.toggle('hide', i >= pose); });
    shares.forEach(function (share, i) { share.classList.toggle('hide', i >= pose); });
    note.classList.toggle('hide', pose < 5);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4, 5],                // the poses where the scene waits for the reader
    says: [
      'The bar has length 1, and every word of a code owns a piece of it.',
      'A has the word 0. One stored bit picks the left half of the bar.',
      'B has the word 10. Two stored bits pick a quarter, the left half of the right half.',
      'C has the word 110. Three stored bits pick an eighth.',
      'D has the word 111, and it owns the last eighth.',
      'The four pieces fill the bar, because 1/2 + 1/4 + 1/8 + 1/8 = 1.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
