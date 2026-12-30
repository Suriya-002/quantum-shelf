// The lowest number after the mirror flip of one half (B3, maths part 5, step 5).
// Poses: 0 the five shares, 1 the perfect pair, 2 the next two, 3 one third, 4 below one third.

Scenes.below = function (fig) {
  var cols = fig.querySelectorAll('.dcol');
  var note = fig.querySelector('.scene-note');
  var from = [1, 2, 2, 3, 4];                 // the pose from which each column shows its number

  function show(pose) {
    cols.forEach(function (col, i) {
      col.querySelectorAll('em, i').forEach(function (part) { part.classList.toggle('hide', pose < from[i]); });
    });
    note.classList.toggle('hide', pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],               // the poses where the scene waits for the reader
    says: [
      'Five noisy pairs, each with its share w that is perfect. You flip one half of each on paper.',
      'For the perfect pair the lowest number is −0.5, a chance that no reading can have.',
      'With the shares 0.8 and 0.6 it is still below zero, so these pairs are entangled.',
      'At one third the number reaches zero.',
      'With a smaller share it lies above zero, and the pair is not entangled any more.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
