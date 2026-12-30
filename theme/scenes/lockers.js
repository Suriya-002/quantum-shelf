// The station with eight lockers (A4, lesson 1).
// You ask the attendant three yes or no questions and each answer rules out half the doors.
// Poses: 0 nothing asked yet, then ask and answer for each question, and at 7 the parcel is found.
// The scene waits for the reader before the first question and after every answer.

Scenes.lockers = function (fig) {
  var doors = fig.querySelectorAll('.locker');
  var cards = fig.querySelectorAll('.qcards li');
  var you = fig.querySelector('[data-say=you]');
  var her = fig.querySelector('[data-say=her]');
  var note = fig.querySelector('.scene-note');

  // which doors each answer rules out (door numbers), and what she says
  var ruledOut = [[5, 6, 7, 8], [1, 2], [4]];
  var answers = ['Yes', 'No', 'Yes'];

  function show(step) {
    var asked = Math.min(3, Math.ceil(step / 2));
    var answered = Math.min(3, Math.floor(step / 2));

    doors.forEach(function (door, i) {
      var n = i + 1;
      var out = ruledOut.some(function (group, q) { return q < answered && group.indexOf(n) >= 0; });
      door.classList.toggle('out', out);
      door.classList.toggle('open', n === 3 && answered === 3);
    });
    cards.forEach(function (card, i) {
      card.classList.toggle('waiting', i >= asked);
      card.classList.toggle('asked', i === asked - 1 && answered < asked);
    });

    you.textContent = step === 0 ? '' : step === 7 ? 'Locker 3' : 'Q' + asked + '?';
    her.textContent = step > 0 && step < 7 && step % 2 === 0 ? answers[answered - 1] : '';
    note.classList.toggle('hide', step < 7);
  }

  return {
    show: show,
    stops: [0, 2, 4, 6, 7],                   // the poses where the scene waits for the reader
    says: [
      'Your parcel is in one of eight lockers.',
      'You ask if it is in the top row. She says yes, so lockers 5 to 8 are out.',
      'You ask if it is in the left half of that row. She says no, so lockers 1 and 2 are out.',
      'You ask if it is the left one of those two. She says yes, so locker 4 is out.',
      'It is locker 3. Three questions found it, and that is 3 bits.'
    ],
    pace: 2200                                // milliseconds between a question and its answer
  };
};
