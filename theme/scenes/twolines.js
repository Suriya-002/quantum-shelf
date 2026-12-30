// Two lines side by side (A4, maths part 4, step 6).
// The same ten bits go down an erasure line and down a bit flip line, and each line damages one of them.
// On the erasure line your friend sees where the damage is. On the bit flip line he does not.
// Poses: 0 the ten bits you send, 1 what the erasure line delivers, 2 what the bit flip line delivers,
// 3 the frame around the flipped bit, 4 the two capacities.

Scenes.twolines = function (fig) {
  var rows = fig.querySelectorAll('.line .bits');
  var frame = fig.querySelector('.ring');
  var stickers = fig.querySelectorAll('.line .piece');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    rows[1].classList.toggle('hide', pose < 1);
    rows[2].classList.toggle('hide', pose < 2);
    frame.classList.toggle('hide', pose < 3);
    stickers.forEach(function (sticker) { sticker.classList.toggle('hide', pose < 4); });
    note.classList.toggle('hide', pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],                   // the poses where the scene waits for the reader
    says: [
      'You send the same ten bits down two lines, and each line damages one bit in ten.',
      'The erasure line loses the fourth bit, and your friend sees an empty place where it was.',
      'The bit flip line flips the seventh bit, and to your friend all ten look like good bits.',
      'You can see which bit was flipped. He cannot, so he cannot fully trust any of the ten.',
      'That is why the erasure line has the capacity 0.9 and the bit flip line has 0.531.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
