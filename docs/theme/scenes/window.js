// Your report and your doubt about his (A4, lesson 4).
// Before you look out of the window his report is a fair question, 1 bit of doubt.
// Your own report leaves 0.469 bits of it, so it told you 0.531 bits about his.
// Poses: 0 nothing written, 1 you write rainy, 2 your guess about his report, 3 the doubt that is left, 4 what yours told you.

Scenes.window = function (fig) {
  var yours = fig.querySelector('.report.yours');
  var his = fig.querySelector('.report.his');
  var you = fig.querySelector('[data-say=you]');
  var full = fig.querySelector('.lump.full');
  var rest = fig.querySelector('.lump.rest');
  var told = fig.querySelector('.lump.told');
  var note = fig.querySelector('.scene-note');

  function fill(card, known) {                // a report is a question mark until something is known about it
    card.querySelector('.ask').classList.toggle('hide', known);
    card.querySelector('.rain').classList.toggle('hide', !known);
  }
  function show(pose) {
    fill(yours, pose >= 1);
    you.textContent = pose >= 1 ? 'Rainy' : '';
    fill(his, pose >= 2);
    his.querySelector('.piece').classList.toggle('hide', pose < 2);
    full.classList.toggle('hide', pose >= 3);
    rest.classList.toggle('hide', pose < 3);
    told.classList.toggle('hide', pose < 4);
    note.classList.toggle('hide', pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],                   // the poses where the scene waits for the reader
    says: [
      'You have not looked out of your window yet. His report could say either thing, so your doubt about it is 1 bit.',
      'You look out, it rains, and you write rainy.',
      'He writes the same as you on nine days out of ten, so now you have a good guess.',
      'The doubt that is left about his report is 0.469 bits.',
      'So your own report told you the other 0.531 bits about his. That is the mutual information.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
