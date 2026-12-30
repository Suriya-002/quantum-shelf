// The referee's game with 0 and plus (B3, lesson 3, and maths part 4, step 3).
// Poses: 0 the two arrows, 1 the line between the tips, 2 half of it, 3 the best reading, 4 your chance.

Scenes.referee = function (fig) {
  function one(name) { return fig.querySelector(name); }
  function hide(el, yes) { el.classList.toggle('hide', yes); }

  function show(pose) {
    hide(one('.chord'), pose < 1);
    hide(one('.s1'), pose < 1);
    hide(one('.s2'), pose < 2);
    hide(one('.axis'), pose < 3);
    hide(one('.scene-note'), pose < 4);
  }

  return {
    show: show,
    stops: [0, 1, 2, 3, 4],               // the poses where the scene waits for the reader
    says: [
      'The referee hands you 0 or plus, and you have to say which one it is.',
      'The straight line from one arrow tip to the other is 1.41 long.',
      'Half of that is the trace distance, 0.71.',
      'Your best reading runs in the same direction as the line between the tips.',
      'With it you are right one half plus half of 0.71 of the time, about 85 times in 100.'
    ],
    pace: 1200                                // not used here, since every step is one pose
  };
};
