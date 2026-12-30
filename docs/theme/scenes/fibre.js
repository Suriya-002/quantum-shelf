// Bits and qubits through a fibre that loses photons (B3, lesson 7, and maths part 7, step 7).
// Poses: 0 no loss, 1 one photon in four lost, 2 half of them lost.

Scenes.fibre = function (fig) {
  var groups = fig.querySelectorAll('.pairbars');
  var note = fig.querySelector('.scene-note');

  function show(pose) {
    groups.forEach(function (group, i) {
      group.querySelectorAll('em, i').forEach(function (part) { part.classList.toggle('hide', pose < i); });
    });
    note.classList.toggle('hide', pose < 2);
  }

  return {
    show: show,
    stops: [0, 1, 2],                     // the poses where the scene waits for the reader
    says: [
      'A fibre that loses nothing carries one bit or one qubit per photon.',
      'When one photon in four is lost, it still carries 0.75 bits, but only 0.5 qubits.',
      'When half of them are lost, half a bit gets through and no qubit does.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
