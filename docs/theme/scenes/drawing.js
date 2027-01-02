// The drawings on the pages about the machines. Each one is a small program in theme/drawings/ that knows two things:
// how to move on by a little time, and how to draw itself. Here it is run like a stop motion film. One picture stands
// for a twentieth of a second of the drawing's own time and twelve of them are shown per second, so everything moves
// a little slower than it was drawn, and only between one press of an arrow and the next.

var Drawings = {
  made: {},                                  // name of the figure -> { build, warm }, added by the files in theme/drawings/
  clock: 0,                                  // the time of the drawing on show, in milliseconds
  turned: {},                                // how far the reader has turned the spheres of that drawing
  films: {},                                 // name of the figure -> where its steps begin and end, and what is turned or pressed on the way
  add: function (name, build, warm) { Drawings.made[name] = { build: build, warm: warm || 0 }; },

  // chance, but the same chances every time, so that a step looks the same when you come back to it
  seed: function (name) {
    Drawings.s = 7;
    for (var i = 0; i < name.length; i++) Drawings.s = Math.imul(Drawings.s, 31) + name.charCodeAt(i) | 0;
  },
  random: function () {
    var t = Drawings.s = Drawings.s + 0x6D2B79F5 | 0;
    t = Math.imul(t ^ t >>> 15, 1 | t);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  },

  // words that are too long for one line go on two, broken where the sign | stands
  lines: function (el, words) {
    if (el.dataset.words === words) return;
    el.dataset.words = words;
    var x = el.getAttribute('x');
    el.innerHTML = words.split('|').map(function (part, i) { return '<tspan x="' + x + '" dy="' + (i ? 17 : 0) + '">' + part + '</tspan>'; }).join('');
  },

  // words with a power typed as e^(i45°): the power is raised, in a drawing and in the line under it
  words: function (el, words) {
    var parts = words.split(/\^\(((?:[^()]|\([^()]*\))*)\)/), svg = el.namespaceURI !== document.body.namespaceURI;
    if (parts.length === 1) { el.textContent = words; return; }
    el.textContent = '';
    parts.forEach(function (part, i) {
      if (!part && i) return;
      var bit = svg ? document.createElementNS(el.namespaceURI, 'tspan') : document.createElement(i % 2 ? 'sup' : 'span');
      if (svg && i % 2) { bit.setAttribute('dy', '-.5em'); bit.setAttribute('font-size', '74%'); }
      else if (svg && i) bit.setAttribute('dy', '.37em');
      bit.textContent = part;
      el.appendChild(bit);
    });
  },

  // an arrow with a dark edge, for the arrows that lie on kraft
  edged: function (arrow, host, colour, width, head) {
    var box = host.appendChild(document.createElementNS(host.namespaceURI, 'g'));
    var under = arrow(box, 'edge', width + 2.6, head), over = arrow(box, colour, width, head);
    over.g.setAttribute('class', 'edged');
    return { g: box, set: function () { under.set.apply(under, arguments); over.set.apply(over, arguments); } };
  },

  // for drawings that come in stages: which stage it is (k), how far into it (t), and a soft start and stop (e)
  stager: function (name, count, seconds, listId, options) {
    var o = options || {}, S = { k: 0, n: count, t: 0 };
    var items = listId ? [].slice.call(document.querySelectorAll('#' + listId + ' > li')) : [];
    function length(k) { return Array.isArray(seconds) ? seconds[k] : seconds; }
    function mark() { items.forEach(function (li, i) { li.classList.toggle('now', i === S.k - 1 + (o.offset || 0)); }); }
    S.go = function (k) { S.k = (k % count + count) % count; S.t = 0; mark(); if (o.onChange) o.onChange(S.k); };
    S.step = function (dt) { S.t += dt; if (S.t >= length(S.k)) S.go(S.k + 1); };
    S.e = function (d) { var x = Math.max(0, Math.min(1, S.t / (d || 1))); return x * x * (3 - 2 * x); };
    S.label = function () {};
    mark();
    Drawings.stages = [];                    // read by the tool that works out the films
    for (var i = 0; i < count; i++) Drawings.stages.push(length(i));
    return S;
  }
};

Scenes.drawing = function (fig) {
  var name = fig.dataset.drawing, made = Drawings.made[name], film = Drawings.films[name];
  var parts = ['.drawn', '.ctrl', '.live'].map(function (what) { return fig.querySelector(what); });
  var blank = parts.map(function (el) { return el && el.innerHTML; });
  var pace = film.pace || 83;                // milliseconds that a picture stands
  var api, now, drawn, touched = false, timer, line;
  var luck = 0, clock = 0, turned = {};      // two drawings on one page must not mix up their chances, their clocks and their spheres

  // The pictures of the film: from the first stop on, step by step, without the stretches in which nothing moves.
  // A step that gathers many runs into a chart can name a third number: it then shows every third picture, say.
  var pictures = [film.steps[0][1]], stops = [0];
  film.steps.slice(1).forEach(function (step) {
    var by = step[2] || 1;
    for (var f = step[0] + by; f < step[1]; f += by) pictures.push(f);
    pictures.push(step[1]);
    stops.push(pictures.length - 1);
  });

  function own(work) {                       // whatever the drawing does, it does with its own chances and its own clock
    Drawings.s = luck;
    Drawings.clock = clock;
    Drawings.turned = turned;
    work();
    luck = Drawings.s;
    clock = Drawings.clock;
  }
  function start() {                         // everything back to the first picture
    clearInterval(timer);
    parts.forEach(function (el, i) { if (el) el.innerHTML = blank[i]; });
    Drawings.seed(name + (film.seed || ''));
    Drawings.clock = 0;
    api = made.build({ resume: function () {} });
    for (var s = 0; s < made.warm; s += .02) if (api.step) api.step(.02);
    now = 0;
    touched = false;
    act();
  }
  function act() {                           // what a reader would turn or press at this picture
    (film.acts || []).forEach(function (a) {
      if (a.press && a.at === now) document.getElementById(a.press).dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (a.turn && now >= a.at && now <= a.to) {
        var knob = document.getElementById(a.turn), way = a.to > a.at ? (now - a.at) / (a.to - a.at) : 1;
        if (now === a.at) a.from = +knob.value;
        knob.value = a.from + (a.goal - a.from) * way * way * (3 - 2 * way);
        knob.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }
  function run() {                           // a twentieth of a second of the drawing's own time
    for (var i = 0; i < 3; i++) {
      Drawings.clock += 1000 / 60;
      if (api.step) api.step(1 / 60);
    }
  }
  function next() {                          // one picture further
    now += 1;
    act();
    run();
  }
  function draw() {                          // once for each picture, because some drawings notice when they are drawn twice
    if (drawn !== now) api.draw();
    drawn = now;
  }
  function show(pose) {
    var goal = pictures[pose];
    own(function () {
      if (!api || touched || goal < now) { start(); drawn = -1; draw(); }      // some drawings set themselves up when they are first drawn
      while (now < goal) { next(); if (film.careful) draw(); }
      draw();
    });
  }

  // a reader who turns a knob or presses a button under the drawing takes over for a while
  function play(e) {
    if (!e.isTrusted) return;
    touched = true;
    clearInterval(timer);
    var left = (e.type === 'click' ? film.live || 30 : 12) * 1000 / pace;      // a button may start something that takes a while
    timer = setInterval(function () {
      own(function () { run(); api.draw(); });
      var words = parts[2] ? parts[2].innerHTML.trim() : '';
      if (words && line) line.innerHTML = words;
      if (--left < 0) clearInterval(timer);
    }, pace);
  }
  fig.addEventListener('input', play);
  fig.addEventListener('click', function (e) {
    if (e.target.closest('.ctrl button, .drawn [tabindex]')) play(e);
  });

  // a sphere turns with the finger or the mouse, also while nothing else moves
  parts[0].addEventListener('pointermove', function (e) {
    if (e.buttons && api && e.target.closest('.drag')) own(function () { api.draw(); });
  });

  function fits() { fig.classList.toggle('slides', parts[0].scrollWidth > parts[0].clientWidth + 8); }      // on a phone it is wider than its board
  fits();
  addEventListener('resize', fits);

  return {
    show: show, stops: stops, pace: pace, land: 120, rich: true,
    says: [].map.call(fig.querySelectorAll('.script li'), function (li) { return li.innerHTML; }),
    meet: function (el) { line = el; }
  };
};
