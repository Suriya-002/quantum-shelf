// Codewords and their clouds (A4, lesson 7).
// The board stands for all blocks of bits. Five codewords have clouds that stay apart.
// Three more are squeezed in, and the block that arrived, which lay in one cloud, then lies in two.
// Poses: 0 the codewords, 1 their clouds, 2 a block arrives, 3 more codewords, 4 the point of it.

Scenes.clouds = function (fig) {
  var clouds = fig.querySelectorAll('.cloud:not(.extra)');
  var extra = fig.querySelectorAll('.extra');
  var came = fig.querySelector('.came');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    clouds.forEach(function (cloud) { cloud.classList.toggle('hide', pose < 1); });
    came.classList.toggle('hide', pose < 2);
    extra.forEach(function (piece) { piece.classList.toggle('hide', pose < 3); });
    note.classList.toggle('hide', pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],                   // the poses where the scene waits for the reader
    says: [
      'The board stands for all the blocks of bits there are. You pick a few of them as codewords, the only blocks you send.',
      'The line flips some of the bits, so what arrives lies somewhere in a cloud around the codeword you sent.',
      'This block arrived. It lies in one cloud only, so your friend knows which codeword it came from.',
      'Now more codewords are squeezed in. Their clouds overlap the others, and the same block lies in two clouds.',
      'So the question is how many codewords fit while their clouds stay apart, and the capacity is the answer.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
