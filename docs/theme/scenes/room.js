// The drawings in 3D on the pages of Quantum Computing 101. Their moves are written for a clock (theme/drawings/qc101/kit.js),
// and here the arrows wind that clock. One picture stands for a twentieth of a second of the drawing's own time and twelve
// of them are shown per second, like in the other drawings. Between two presses everything stands still, only a sphere or
// a plane still turns with the finger or the mouse.

Scenes.room = function (fig) {
  var name = fig.dataset.drawing, film = QC.films[name];
  var PACE = 83, PICTURE = 50;               // how long a picture stands, and how much of the drawing's own time it is, in milliseconds
  var parts = [fig.querySelector('.room'), fig.querySelector('.ctrl')];
  var blank = parts.map(function (el) { return el.innerHTML; });
  var kit, now = 0, at = 0, touched = false, timer, line, jump;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var short = QC.pause, full = function (ms) { return ms; };

  // the pictures of every step, and the names of the steps: each case under a figure, and the worked example, counts from 1
  var pictures = [], stops = [], names = [];
  film.steps.forEach(function (runs) {
    runs.forEach(function (run) {
      for (var f = run[0]; f < run[1]; f += run[2] || 1) pictures.push(f);
      pictures.push(run[1]);
    });
    stops.push(pictures.length - 1);
  });
  film.chapters.forEach(function (part) {
    for (var i = 1; i <= part[1]; i++) names.push('Step ' + i + ' of ' + part[1]);
  });

  var jobs = Promise.resolve();              // the clock does one thing after the other
  function then(job) { jobs = jobs.then(job).catch(function (e) { console.error(e); }); }

  function start() {                         // everything back to the first picture
    var held = [].indexOf.call(parts[1].querySelectorAll('button'), document.activeElement);
    parts.forEach(function (el, i) { el.innerHTML = blank[i]; });
    if (held >= 0) parts[1].querySelectorAll('button')[held].focus({ preventScroll: true });
    QC.pause = short;
    kit = QC.open(name, fig, film.seed);
    kit.press = press;
    now = 0;
    touched = false;
  }
  function mark() {                          // the button of the case that is on show stays pressed
    var here = film.chapters.filter(function (part) { return part[0] <= at; }).pop();
    film.chapters.forEach(function (part) {
      if (part[2]) fig.querySelector('.ctrl ' + part[2]).setAttribute('aria-pressed', part[2] === here[2]);
    });
  }

  // a button that is not a case of its own: its move plays at once, and the next press of an arrow goes back to the steps
  function press(job) {
    if (kit.busy) return;
    var mine = kit, done = false, seen = 0;
    kit.busy = touched = true;
    clearTimeout(timer);
    function over() { return done && !QC.moving(); }
    function next() {
      timer = setTimeout(function () {
        then(async function () {
          if (kit !== mine) return;
          seen += 1;
          for (var n = seen < 80 ? 1 : seen < 140 ? 2 : 5; n > 0 && !over(); n--) await QC.tick(PICTURE);      // a long one gets faster
          QC.paint();
          if (line && kit.text) line.textContent = kit.text;
          if (over()) kit.busy = false; else next();
        });
      }, PACE);
    }
    then(async function () {
      await QC.settle();
      while (!kit.next && !kit.over) await QC.tick(PICTURE);       // the step on show comes to its end first
      kit.text = '';
      QC.pause = full;
      job().then(function () { done = true; }, function (e) { console.error(e); done = true; });
      next();
    });
  }

  // a button that is a case of its own, or the worked example, goes to the first step of it
  fig.addEventListener('click', function (e) {
    var button = e.target.closest('.ctrl button');
    var doors = button ? film.chapters.filter(function (part) { return part[2] && button.matches(part[2]); }) : [];
    if (!doors.length) return;
    e.stopPropagation();
    jump((doors.filter(function (part) { return part[0] > at; })[0] || doors[0])[3]);
  }, true);
  document.querySelectorAll('.ex-play').forEach(function (button) {
    button.addEventListener('click', function () {
      var scene = fig.querySelector('.scene');
      scene.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: scene.offsetHeight < innerHeight ? 'center' : 'end' });
      jump(film.chapters[film.chapters.length - 1][3]);
    });
  });
  fig.addEventListener('input', function () {                      // a slider
    touched = true;
    then(function () {
      QC.paint();
      if (line && kit.text) line.textContent = kit.text;
    });
  });

  // letters on a canvas do not wait for their font, so once it is there everything is drawn again
  Promise.all(QC.fonts.map(function (font) { return document.fonts.load(font, '0aθ⟩₀²'); })).then(function () { then(QC.paint); });

  return {
    stops: stops, names: names, pace: PACE, land: 120, rich: true,
    says: [].map.call(fig.querySelectorAll('.script li'), function (li) { return li.innerHTML; }),
    meet: function (el, go) { line = el; jump = go; },
    show: function (pose) {
      clearTimeout(timer);
      then(async function () {
        if (!kit || touched || pictures[pose] < now) { start(); await QC.settle(); }
        while (now < pictures[pose]) {
          now += 1;
          if (kit.next) kit.next();
          await QC.tick(PICTURE);
        }
        QC.paint();
        at = 0;
        while (stops[at] < pose) at += 1;
        mark();
        // a line that counts along while a step plays
        if (line && pose < stops[at] && at in film.talks) line.textContent = (film.talks[at] + ' ' + kit.text).trim();
      });
    }
  };
};
