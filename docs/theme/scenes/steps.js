// The scenes of the worked examples, and those of the lessons and maths parts that are written in the text file.
// One script serves all of them, because every piece carries its own times:
// data-on="2 5" keeps it on the stage from pose 2 to pose 5, and data-lit="y:3:3" gives it a yellow ground in pose 3.
// stage.py writes these numbers from the '::: steps' or '::: story' block.

Scenes.steps = function (fig) {
  function all(what) { return [].slice.call(fig.querySelectorAll(what)); }

  var pieces = all('[data-on]').map(function (el) {
    var t = el.dataset.on.split(' ');
    return { el: el, from: +t[0], to: t.length > 1 ? +t[1] : Infinity };
  });
  var lights = [];
  all('[data-lit]').forEach(function (el) {
    el.dataset.lit.split(' ').forEach(function (one) {
      var t = one.split(':');
      lights.push({ el: el, name: 'lit-' + t[0], from: +t[1], to: +t[2] });
    });
  });

  var stops = fig.dataset.stops.split(' ').map(Number);
  var says = all('.script li').map(function (li) { return li.textContent; });
  var story = fig.hasAttribute('data-story');   // no numbered lines to follow, so the player counts the steps by itself
  var lines = stops.length - 2;                 // what is left without the question and the answer
  var names = story ? null : stops.map(function (stop, i) {
    return i === 0 ? 'The question' : i > lines ? 'The answer' : 'Line ' + i + ' of ' + lines;
  });

  // the numbered lines of the example stand under the scene, some of them with a table between two lines,
  // and the one being played is marked there
  var text = [null];
  for (var el = story ? null : fig.nextElementSibling; el; el = el.nextElementSibling) {
    if (el.matches('ol')) text = text.concat([].slice.call(el.children));
    if (el.matches('.answer')) { text.push(el); break; }
  }

  function show(pose) {
    pieces.forEach(function (p) { p.el.classList.toggle('hide', pose < p.from || pose > p.to); });
    lights.forEach(function (l) { l.el.classList.remove(l.name); });
    lights.forEach(function (l) { if (pose >= l.from && pose <= l.to) l.el.classList.add(l.name); });
    var at = stops.findIndex(function (stop) { return pose <= stop; });
    text.forEach(function (el, i) { if (el) el.classList.toggle('now', i === at); });
  }

  return { show: show, stops: stops, says: says, names: names, pace: 800 };
};
