// A column times a row (B3, maths part 1, step 2).
// Poses: 0 the column of plus, 1 its row, 2 to 5 the four products, 6 the diagonal, 7 the other two places.

Scenes.table = function (fig) {
  var row = fig.querySelectorAll('.row1, .row2');
  var cells = fig.querySelectorAll('.cell');
  var stickers = fig.querySelectorAll('.piece');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    row.forEach(function (n) { n.classList.toggle('hide', pose < 1); });
    cells.forEach(function (n, i) {
      n.classList.toggle('hide', i >= pose - 1);
      if (n.matches('.c11, .c22')) n.classList.toggle('dg', pose >= 6);
    });
    stickers[0].classList.toggle('hide', pose < 6);
    stickers[1].classList.toggle('hide', pose < 7);
    note.classList.toggle('hide', pose < 7);
  }

  return {
    show: show,
    stops: [0, 1, 5, 6, 7],               // the poses where the scene waits for the reader
    says: [
      'The state plus is a column of two numbers, 0.7071 and 0.7071.',
      'Its row holds the same two numbers, laid on their side.',
      'Every number of the column meets every number of the row, and 0.7071 × 0.7071 is 0.5 each time.',
      'The diagonal holds the chances of the answers 0 and 1, one half each.',
      'The other two places hold the relation between the 0 part and the 1 part. In a mixture of 0 and 1 they would be 0.'
    ],
    pace: 800
  };
};
