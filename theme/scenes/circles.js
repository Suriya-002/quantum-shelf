// The three circles of the Hamming code (A4, maths part 5, step 5).
// Four message bits sit where the circles overlap, and each circle gets one check bit
// that makes its number of 1s even. A flipped bit turns the circles it sits in odd,
// and no two bits sit in the same set of circles, so the odd circles name the bit.
// Poses: 0 the message 1011, 1 the three check bits, 2 message bit 3 is flipped on the line,
// 3 the count in each circle, 4 the frame around the flipped bit.

Scenes.circles = function (fig) {
  var checks = fig.querySelectorAll('.bit.c');
  var sent = fig.querySelector('.bit.sent');        // message bit 3 as you sent it
  var got = fig.querySelector('.bit.got');          // and as it arrived
  var odd = fig.querySelectorAll('.k2, .k3');
  var verdicts = fig.querySelectorAll('.verdict');
  var frame = fig.querySelector('.ring');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    checks.forEach(function (bit) { bit.classList.toggle('hide', pose < 1); });
    sent.classList.toggle('hide', pose >= 2);
    got.classList.toggle('hide', pose < 2);
    odd.forEach(function (circle) { circle.classList.toggle('odd', pose >= 3); });
    verdicts.forEach(function (verdict) { verdict.classList.toggle('hide', pose < 3); });
    frame.classList.toggle('hide', pose < 4);
    note.classList.toggle('hide', pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],                   // the poses where the scene waits for the reader
    says: [
      'Your message is 1, 0, 1, 1. Each message bit sits where circles overlap, and bit 4 sits in all three.',
      'You give each circle one check bit, chosen so that the circle holds an even number of 1s.',
      'On the line message bit 3, the one at the bottom, is flipped from 1 to 0.',
      'Your friend counts the 1s in each circle. Circle 1 is still even, and circles 2 and 3 are odd.',
      'Only one bit lies in circles 2 and 3 and outside circle 1, so that is the bit he flips back.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
