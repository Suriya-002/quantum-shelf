// Three copies and a vote (A4, lesson 6).
// You send a 1 as 1 1 1. With one flip the majority is still right, and with two flips it is wrong.
// Poses: 0 the three copies, 1 one of them is flipped, 2 the vote, 3 another time two are flipped, 4 that vote, 5 how often.

Scenes.vote = function (fig) {
  function row(name) {
    var pick = function (rest) { return fig.querySelectorAll('.' + name + rest); };
    return { sent: pick('.sent'), got: [pick('.k2')[0], pick('.got')[0]], read: [pick('.k4')[0], pick('.read')[0]] };
  }
  var first = row('r1'), second = row('r2');
  var note = fig.querySelector('.scene-note');
  function toggle(list, hidden) { list.forEach(function (el) { el.classList.toggle('hide', hidden); }); }

  function show(pose) {
    toggle(first.got, pose < 1);
    toggle(first.read, pose < 2);
    toggle(second.sent, pose < 3);
    toggle(second.got, pose < 3);
    toggle(second.read, pose < 4);
    note.classList.toggle('hide', pose < 5);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4, 5],                // the poses where the scene waits for the reader
    says: [
      'You want to send a 1, so you send it three times.',
      'The line flips the second copy, and your friend receives 1, 0, 1.',
      'Two of the three say 1, so he reads 1, and he is right.',
      'Another time the line flips two of the copies, and he receives 0, 1, 0.',
      'Now two of the three say 0, so he reads 0, and he is wrong.',
      'Two or three flips happen 28 times in a thousand. A bit sent once goes wrong 100 times in a thousand.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
