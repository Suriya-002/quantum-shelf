// A bit on its way through two lines (A4, lesson 5).
// It goes down the bit flip line twice, once unharmed and once flipped, and then down the erasure line, where it is lost.
// Every trip has five poses: at your end, on its way, inside the noise, on its way again, and at his end.
// Poses 0 to 4 are the first trip, 5 to 9 the second and 10 to 14 the third.

Scenes.pipes = function (fig) {
  var above = fig.querySelector('.pipe.flips .go');
  var below = fig.querySelector('.pipe.loses .go');
  var second = fig.querySelector('.pipe.loses');
  var him = fig.querySelector('[data-say=him]');
  var note = fig.querySelector('.scene-note');
  var places = [0, 0.2, 0.5, 0.8, 1];         // how far along the line the bit is

  function put(bit, at) { bit.style.left = 'calc((100% - 6.6cqi) * ' + places[at] + ')'; }
  function show(pose) {
    var trip = Math.floor(pose / 5), at = pose % 5;
    put(above, trip < 2 ? at : 4);
    above.textContent = trip === 0 || (trip === 1 && at < 3) ? '1' : '0';
    second.classList.toggle('hide', trip < 2);
    put(below, trip < 2 ? 0 : at);
    below.textContent = at < 3 ? '1' : '';
    below.classList.toggle('gone', at >= 3);
    him.textContent = pose === 4 ? 'A 1' : pose === 9 ? 'A 0' : pose === 14 ? 'Lost' : '';
    note.classList.toggle('hide', pose < 14);
  }

  return {
    show: show,
    stops: [0, 4, 9, 14],                     // the poses where the scene waits for the reader
    says: [
      'You put a 1 into the bit flip line.',
      'It reaches your friend as a 1. On this line that happens nine times in ten.',
      'The next 1 is flipped on the way. He receives a 0, and nothing tells him that it is wrong.',
      'On the erasure line a bit gets lost. He sees an empty place, so he knows that something is missing.'
    ],
    pace: 800                                 // milliseconds from one pose of a trip to the next
  };
};
