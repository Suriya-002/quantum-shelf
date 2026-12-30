// What the two reports share (A4, maths part 2, step 5).
// Two strips of 1 bit each. End to end they would make 2 bits. They slide over each other
// until they overlap by 0.531 bits, and what is left from end to end is the pair, 1.469 bits.
// Poses: 0 your strip, 1 his strip next to it (2 bits), 2 to 7 they close up in six small moves,
// 8 the shared part, 9 the two outer parts, 10 the length of the pair.

Scenes.shared = function (fig) {
  var yours = fig.querySelector('.strip.yours');
  var his = fig.querySelector('.strip.his');
  var both = fig.querySelector('.both');
  var apart = fig.querySelector('.apart');
  var inBoth = fig.querySelector('.in-both');
  var outer = fig.querySelectorAll('.only-yours, .only-his');
  var whole = fig.querySelector('.whole');
  var note = fig.querySelector('.scene-note');

  // The full width stands for 2 bits, so a strip is 50 wide. In the end your strip starts at
  // 13.275 and his at 36.725, which leaves an overlap of 26.55, and that is 0.531 bits.
  var end = 13.275, moves = 6;

  function show(pose) {
    var moved = Math.min(Math.max(pose - 1, 0), moves) / moves;      // how far the strips have closed up, 0 to 1
    yours.style.left = (end * moved) + '%';
    his.style.left = (50 - end * moved) + '%';
    his.classList.toggle('hide', pose < 1);
    apart.classList.toggle('hide', pose !== 1);
    both.classList.toggle('hide', pose < 8);
    inBoth.classList.toggle('hide', pose < 8);
    outer.forEach(function (piece) { piece.classList.toggle('hide', pose < 9); });
    whole.classList.toggle('hide', pose < 10);
    note.classList.toggle('hide', pose < 10);
  }

  return {
    show: show,
    stops: [0, 1, 7, 8, 9, 10],               // the poses where the scene waits for the reader
    says: [
      'Your report holds 1 bit.',
      'His report holds 1 bit too. Laid end to end, the two make 2 bits.',
      'The two reports are linked, so the strips slide over each other.',
      'The overlap is what both reports say, 0.531 bits.',
      'That leaves 0.469 bits only in yours and 0.469 bits only in his.',
      'From end to end, the pair holds 1.469 bits.'
    ],
    pace: 600                                 // milliseconds from one small move to the next
  };
};
