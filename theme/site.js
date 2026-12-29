// Three small jobs: the Continue buttons, the list of results that fills in
// as you read a maths page, and playing the stop motion scenes.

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

  // --- Scenes: play once when the figure scrolls into view, with one button to pause or replay
  function setUp(fig) {
    var make = Scenes[fig.dataset.scene];
    if (!make) return;                       // no script for it on this page, so it stays a still picture
    var scene = make(fig);
    var box = fig.querySelector('.scene');
    var button = fig.querySelector('.player button');
    var end = scene.pace.length;
    var step = end, playing = false, timer;

    function label() {
      button.textContent = playing ? 'Pause' : step === end ? 'Play again' : 'Play';
    }
    function stop() {
      clearTimeout(timer);
      playing = false;
      box.classList.remove('playing');
      label();
    }
    function next() {
      if (step === end) return stop();
      timer = setTimeout(function () {
        step += 1;
        scene.show(step);
        next();
      }, scene.pace[step]);
    }
    function start() {
      if (step === end) { step = 0; scene.show(0); }
      playing = true;
      box.classList.add('playing');
      label();
      next();
    }

    button.addEventListener('click', function () { playing ? stop() : start(); });
    fig.querySelector('.player').hidden = false;
    label();

    // people who asked their system for less motion get the finished picture and a Play button
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    var seen = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { seen.disconnect(); start(); }
    }, { threshold: 0.6 });
    seen.observe(box);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('figure[data-scene]').forEach(setUp);
  });
})();
