// Twenty evenings in the two towns (A4, maths part 2, step 1).
// Each evening you and your friend both write rainy or dry, and the pair lands on the board.
// Poses: 0 an empty board, 1 to 20 one more evening each, and at 21 the two evenings that differ are framed.
// The scene waits for the reader after evenings 1, 5, 10, 15 and 20.

Scenes.evenings = function (fig) {
  var pairs = fig.querySelectorAll('.eves .eve');
  var cards = fig.querySelectorAll('.tally li');
  var you = fig.querySelector('[data-say=you]');
  var him = fig.querySelector('[data-say=him]');
  var note = fig.querySelector('.scene-note');

  // your report then his, for each evening: r is rainy, d is dry
  var days = 'rr dd dd rr rd dd rr rr dd rr dd rr dd dd rr dr rr dd rr dd'.split(' ');
  var card = { rr: 0, rd: 1, dr: 2, dd: 3 };
  var word = { r: 'Rainy', d: 'Dry' };

  function show(step) {
    var done = Math.min(step, 20);
    var counts = [0, 0, 0, 0];

    pairs.forEach(function (pair, i) {
      pair.classList.toggle('wait', i >= done);
      pair.classList.toggle('odd', step > 20 && days[i][0] !== days[i][1]);
      if (i < done) counts[card[days[i]]] += 1;
    });
    cards.forEach(function (li, i) {
      li.querySelector('strong').textContent = counts[i];
      li.classList.toggle('counting', step <= 20);
    });

    var today = step >= 1 && step <= 20 ? days[step - 1] : null;
    you.textContent = today ? word[today[0]] : '';
    him.textContent = today ? word[today[1]] : '';
    note.classList.toggle('hide', step < 21);
  }

  return {
    show: show,
    stops: [0, 1, 5, 10, 15, 20, 21],         // the poses where the scene waits for the reader
    says: [
      'Twenty evenings lie ahead, and the board is still empty.',
      'Evening 1. You write rainy and so does he.',
      'Evenings 2 to 5. On evening 5 you write rainy and he writes dry.',
      'Evenings 6 to 10. All five pairs match.',
      'Evenings 11 to 15. All five pairs match again.',
      'Evenings 16 to 20. On evening 16 you write dry and he writes rainy.',
      '18 of the 20 pairs match, which is nine in ten. Each count divided by 20 is a chance.'
    ],
    pace: 1200                                // milliseconds from one evening to the next
  };
};
