// Ten lines of the health check (A4, lesson 2).
// A block stands on every line, and its height is the information the line carries:
// nine OK lines of 0.152 bits and one FAIL of 3.322 bits, 4.69 bits together, 0.469 for each line.
// Poses: 0 the lines, 1 the nine low blocks, 2 the tall one, 3 the total, 4 the total shared out.

Scenes.health = function (fig) {
  var low = fig.querySelectorAll('.col:not(.fail) em');
  var high = fig.querySelector('.col.fail em');
  var level = fig.querySelector('.level');
  var note = fig.querySelector('.scene-note');
  function sticker(name) { return fig.querySelector('.piece.' + name); }
  var each = sticker('low'), tall = sticker('high'), sum = sticker('sum'), even = sticker('even');

  function show(pose) {
    low.forEach(function (block) { block.classList.toggle('hide', pose < 1); });
    each.classList.toggle('hide', pose < 1);
    high.classList.toggle('hide', pose < 2);
    tall.classList.toggle('hide', pose < 2);
    sum.classList.toggle('hide', pose < 3);
    level.classList.toggle('hide', pose < 4);
    even.classList.toggle('hide', pose < 4);
    note.classList.toggle('hide', pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],                   // the poses where the scene waits for the reader
    says: [
      'Ten minutes of your health check. Nine lines say OK and one says FAIL.',
      'You expected every OK, so each of them carries only 0.152 bits.',
      'The FAIL is a surprise, and it alone carries 3.322 bits.',
      'Together the ten lines carry 9 × 0.152 + 3.322 = 4.69 bits.',
      'Shared out over the ten lines, that is 0.469 bits per line, the entropy of this source.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
