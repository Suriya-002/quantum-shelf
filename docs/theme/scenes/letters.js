// Eight letters in two codes (A4, lesson 3).
// The letters are A B A C A B A D. The plain code gives each of them two stored bits, 16 in all.
// The smart code gives A one, B two, and C and D three, 14 in all.
// Poses: 0 the letters, 1 to 8 the plain code letter by letter, 9 to 16 the smart code letter by letter, 17 the average.

Scenes.letters = function (fig) {
  var plain = fig.querySelectorAll('.cells.plain i');
  var smart = fig.querySelectorAll('.cells.smart i');
  var totals = fig.querySelectorAll('.line .piece');
  var note = fig.querySelector('.scene-note');
  var lengths = [1, 2, 1, 3, 1, 2, 1, 3];     // stored bits the smart code spends on each letter

  function upTo(k) {                          // stored bits of the smart code for the first k letters
    return lengths.slice(0, k).reduce(function (sum, n) { return sum + n; }, 0);
  }
  function show(pose) {
    var first = Math.min(pose, 8) * 2, second = upTo(Math.min(Math.max(pose - 8, 0), 8));
    plain.forEach(function (bit, i) { bit.classList.toggle('hide', i >= first); });
    smart.forEach(function (bit, i) { bit.classList.toggle('hide', i >= second); });
    totals[0].classList.toggle('hide', pose < 8);
    totals[1].classList.toggle('hide', pose < 16);
    note.classList.toggle('hide', pose < 17);
  }

  return {
    show: show,
    stops: [0, 8, 16, 17],                    // the poses where the scene waits for the reader
    says: [
      'Eight letters from the source. Half of them are A, a quarter are B, and C and D come once each.',
      'The plain code spends two stored bits on every letter, and that makes 16.',
      'The smart code spends one on A, two on B and three on C and on D, and that makes 14.',
      'Fourteen stored bits for eight letters is 1.75 per letter, down from 2.'
    ],
    pace: 600                                 // milliseconds from one letter to the next
  };
};
