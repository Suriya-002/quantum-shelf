// Three small jobs: the Continue buttons, the list of results that fills in
// as you read a maths page, and stepping through the stop motion scenes.

var Scenes = {};   // each file in scenes/ adds its own scene here

(function () {
  var here = document.body.dataset;

  // --- Continue: remember the last lesson that was open
  var last = null;
  try {
    last = JSON.parse(localStorage.getItem('shelf.last') || 'null');
    if (here.lesson) {
      localStorage.setItem('shelf.last', JSON.stringify({ label: here.lesson, path: here.path }));
    }
  } catch (e) {
    // private windows can refuse storage; the site works without it
  }
  if (last && last.path !== here.path) {
    document.querySelectorAll('[data-resume]').forEach(function (a) {
      a.href = here.root + last.path;
      a.querySelector('span').textContent = 'Continue: ' + last.label;
      a.hidden = false;
    });
  }

  // --- Results so far: a result stays faint until you have scrolled to it
  var list = document.querySelector('[data-spy]');
  if (list) {
    var links = list.querySelectorAll('a');
    var mark = function () {
      links.forEach(function (a) {
        var slip = document.getElementById(a.hash.slice(1));
        if (slip) a.parentNode.classList.toggle('later', slip.getBoundingClientRect().top > innerHeight * 0.85);
      });
    };
    addEventListener('scroll', mark, { passive: true });
    addEventListener('resize', mark);
    mark();
  }

  // --- Scenes: a scene waits for the reader. The arrows under it go one step on
  //     or one step back, and each step plays slowly, pose by pose.
  var DRAW = '" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" '
    + 'stroke-linecap="round" stroke-linejoin="round"><path d="';
  var ARROW = '<svg class="arrow' + DRAW + 'M4 12H20M13 5l7 7-7 7"/></svg>';
  var AGAIN = '<svg class="again' + DRAW + 'M19.5 12a7.5 7.5 0 1 1-2.4-5.5M19.5 3.5v5h-5"/></svg>';

  function setUp(fig) {
    var make = Scenes[fig.dataset.scene];
    if (!make) return;                       // no script for it on this page, so it stays a still picture
    var scene = make(fig);
    var box = fig.querySelector('.scene');
    var stops = scene.stops;                 // the poses where the scene waits for the reader
    var last = stops.length - 1;
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var at = 0;                              // the stop the reader is at, or is on the way to
    var pose = stops[0];                     // the pose on screen
    var moving = false, began = 0, timer;

    // the row under the stage: one step back, where you are, one step on, and a line about the step
    var player = document.createElement('div');
    player.className = 'player';
    player.innerHTML = '<button class="step" type="button" data-step="back">' + ARROW + '</button>'
      + '<b class="count"></b>'
      + '<button class="step go" type="button" data-step="on">' + ARROW + AGAIN + '</button>'
      + '<p class="says"><span aria-live="polite"></span></p>';
    var back = player.querySelector('[data-step=back]');
    var on = player.querySelector('[data-step=on]');
    var count = player.querySelector('.count');
    var line = player.querySelector('.says span');
    // every line also sits in that spot unseen, so the longest one sets the height and nothing below jumps
    scene.says.forEach(function (text) {
      var ghost = document.createElement('span');
      ghost.className = 'ghost';
      ghost.setAttribute('aria-hidden', 'true');
      put(ghost, text);
      line.parentNode.appendChild(ghost);
    });
    if (scene.meet) scene.meet(line, jump);  // a drawing with knobs writes into the line while the reader turns them, and may ask for a step
    // everything in the figure that can come into view during a step (the shapes inside a puppet cannot)
    var parts = [].filter.call(fig.querySelectorAll('*'), function (el) { return !el.closest('svg'); });
    box.parentNode.insertBefore(player, box.nextSibling);

    function put(el, text) { if (scene.rich) el.innerHTML = text; else el.textContent = text; }
    function seen(el) { return el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; }
    function name(button, text) { button.title = text; button.setAttribute('aria-label', text); }
    function label() {
      var again = at === last && !moving;    // at the end the red arrow turns into "start again"
      count.textContent = scene.names ? scene.names[at] : 'Step ' + (at + 1) + ' of ' + stops.length;
      put(line, scene.says[at]);
      back.setAttribute('aria-disabled', at === 0 && !moving);
      on.classList.toggle('go', !again);
      name(back, 'One step back');
      name(on, again ? 'Start again' : moving ? 'Go to the end of this step' : 'Next step');
    }
    function rest() {                        // stand still at the stop the reader is at
      clearTimeout(timer);
      moving = false;
      box.classList.remove('playing');
      parts.forEach(function (el) { el.classList.remove('fresh'); });
      pose = stops[at];
      scene.show(pose);
      label();
    }
    function move() {                        // one pose closer to the stop
      var before = parts.map(seen);
      pose += 1;
      scene.show(pose);
      // only what has come into view with this pose lands, and what was there before stays still
      parts.forEach(function (el, i) { if (!before[i] && seen(el)) el.classList.add('fresh'); });
      // after the last pose the new pieces get time to land before everything stands still
      timer = setTimeout(pose < stops[at] ? move : rest, pose < stops[at] ? scene.pace : scene.land || 900);
    }
    function stepOn() {
      if (moving) {                          // a second press goes straight to the end of the step,
        var gone = Date.now() - began;       // unless it comes so soon that it is a double press
        if (gone > 600) rest();
        if (gone < 5000 || at === last) return;      // later on in a long step it goes on to the next one
      }
      if (at === last) { at = 0; return rest(); }
      at += 1;
      if (calm) return rest();               // a reader who asked the system for less motion gets the end of the step at once
      moving = true;
      began = Date.now();
      box.classList.add('playing');
      label();
      timer = setTimeout(move, 250);
    }
    function stepBack() {
      if (at === 0) return;
      at -= 1;                               // while a step is playing this is the stop it started from
      rest();
    }
    function jump(to) {                      // straight to a step further on or further back, and then that step plays
      at = Math.max(0, to - 1);
      rest();
      if (to > 0) stepOn();
    }

    on.addEventListener('click', stepOn);
    back.addEventListener('click', stepBack);
    player.addEventListener('keydown', function (e) {
      var arrow = e.key === 'ArrowRight' || e.key === 'ArrowLeft';
      if (e.repeat && (arrow || e.key === 'Enter')) return e.preventDefault();   // a held key counts as one press
      if (!arrow) return;
      e.preventDefault();
      if (e.key === 'ArrowRight') stepOn(); else stepBack();
    });
    // on paper the scene is its finished picture
    addEventListener('beforeprint', function () { rest(); scene.show(stops[last]); });
    addEventListener('afterprint', function () { scene.show(pose); });
    rest();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('figure[data-scene]').forEach(setUp);
  });
})();
