# Decisions

Short notes on the choices behind the site, so they are not argued again from nothing.

## One Python script, no framework (December 2026)

The site is plain HTML, CSS and a little JavaScript, written out by `build.py`. A site generator such as Eleventy or Astro would also work. The single script won because the pages need their own templates anyway, there is one package to install (`markdown`), and nothing else to keep up to date. The cost is that anything new, such as search, has to be written by hand.

## The built site is committed (December 2026)

GitHub Pages serves `docs/` from `main` as it is. Nothing is built on GitHub, so what is in `docs/` is what is live. The cost is that a change to a lesson shows up twice in a commit, once in `content/` and once in `docs/`.

## Every link is relative and spells out index.html (December 2026)

The site then works at any address, and also from a folder opened straight off the disk, where a link to a bare folder would not open its `index.html`.

## Fonts and textures live in the repo (December 2026)

No page asks another site for anything. It loads the same everywhere and works with no connection.

## The stamp mask is inlined when the site is built (December 2026)

The worn look of the stamps is a mask image. Browsers refuse to load a mask from a folder opened off the disk, and a mask that fails to load hides the stamp completely. `build.py` writes the image into the built stylesheet as text, which loads everywhere.

## Formulas are plain text for now (December 2026)

`2^k` and `log₂` are turned into real superscripts and subscripts, and that covers the information theory pages. A power can hold one pair of brackets, which the last maths part of A4 needed for `2^(n × h(f))`, and it stays in one piece at the end of a line. A matrix is typed `[[a, b; c, d]]` and drawn with plain HTML and CSS, which was enough for the whole quantum information page, so there is still no maths renderer on the site. Fractions inside roots or long sums with limits would be the reason to bring one in, most likely KaTeX.

## Stop motion is drawn in code (December 2026)

The scenes are HTML and CSS, stepped by a small script. Numbers in them stay exact, a scene is a few kilobytes, and when a lesson changes its scene is edited like any other file. A generated clip would have to be made again each time.

## Formula numbers run through the whole page (December 2026)

The maths parts of a page share one run of numbers, so part 2 of A4 starts at (12). A later part can then point back to (7) without naming the part it is in. The cost is that a formula added to an early part moves every number after it.

## The reader steps through a scene (December 2026)

A scene used to play by itself when it scrolled into view, and it ran too fast to follow. Now it waits. The arrows under it go one step on or one step back, each step plays slowly, and a line under the arrows says what the step shows. The cost is that a reader who never presses the arrow sees only the first stop.

## Theme files carry a fingerprint in their address (December 2026)

A page asks for `site.css?v=094e0f76`, where the eight characters come from what is in the file. A browser keeps a stylesheet or a script for some minutes after a visit, and without the fingerprint a page that had changed could run with the old script for that long. The cost is that a change to the stylesheet or the main script touches every page in `docs/`.

## Small cuts of other fonts for the signs (December 2026)

The three fonts of the site have no Greek letters, no pointed brackets and no ≤, so those used to come from whatever font the reader's system had. A cut of Noto Sans Math with 71 signs (6 KB) now covers them. The guides about the machines brought more signs with them, so there are three more cuts of about 2 KB each: ticks and crosses, small raised and lowered digits, and small raised and lowered letters. A sign that is in none of the cuts falls back to the system font again, so a new one has to be added to a cut.

## The scenes of the worked examples are written as text (December 2026)

I find a worked example much easier to follow when I can watch it, so each one gets a scene with one step for each of its lines. Drawing every scene by hand, as I do for the lessons, would mean two files for each example and hundreds of files in the end. So these scenes are a list of pieces inside the examples file, next to the lines they belong to, and `stage.py` turns the list into a picture. The lengths and angles come from the numbers in the list. The cost is that a scene can only show what `stage.py` knows how to draw, and a new kind of piece means a change to that file and to the stylesheet.

## Guides that were moved in keep their words (December 2026)

I had written guides about the machines before this site existed, each of them as one long page in another look. Here they are cut where their own steps begin, with one page for each step, and their words stay as they were. The exceptions are the sentences that told the reader how a picture played by itself, and a few that said above or below about something that now stands on another page. The guides are kept as HTML, because that is what they were, and turning them into Markdown would have been a chance to lose something. The cost is that `content/` now holds two kinds of files.

## The drawings of those guides are run as films (December 2026)

Their pictures are small programs that never stood still. I kept the programs and changed how they are run. One picture stands for a twentieth of a second of the drawing's own time, twelve pictures are shown per second, and a step is the stretch of pictures from one stop to the next. Chance starts from the same number each time, so a step looks the same when I come back to it. The sliders and buttons under a drawing still work, and the drawing runs on for some seconds after I touch one. The cost is that the stops are picture numbers, so when a drawing changes its steps have to be found again.

## The 3D drawings keep their own clock (January 2027)

The 50 drawings of Quantum Computing 101 are in 3D, and each of them is a list of moves that wait for one another. I wanted them to keep turning when I drag them, so they could not become a row of finished pictures. They still draw themselves, and only their clock is new: it goes on by a twentieth of a second when the page tells it to and stands still the rest of the time. A step is again a stretch of pictures from one stop to the next. A press on the back arrow starts the drawing from its beginning and winds it on to the stop before, which is too quick to notice. The cost is that these pages need JavaScript for their drawings, where the older ones still show a picture without it.

## A stop is where the drawing used to wait (January 2027)

The drawings of Quantum Computing 101 paused by themselves after each thing they had said, so that a reader could take it in. Those pauses are now the stops. I run each drawing once, write down where it waited for half a second or longer after it had said something, and cut the film there. A few drawings wait for less time or for more, and they have their own number. The cost is that one line of text can stand under two or three stops in a row, when the drawing did several things while it was saying it.

## A long toolbox gets one page for each tool (January 2027)

The tools of most pages fit on one page. Blackbody radiation has ten and Quantum Computing 101 has seven, each with its own drawings, and on one page they would have been a very long scroll. So such a guide has a page for each tool and a front page that lists them. The cost is a second way to lay out the same section.

## A press late in a long step also starts the next one (December 2026)

A second press during a step used to jump to the end of that step and stop there. Some steps of the drawings take ten seconds, and a press that far into a step is usually meant for the next one. So from five seconds on, a press finishes the step on screen and starts the next.

## The glossary has a row of letters (December 2026)

With the guides in, the glossary went from 144 words to about 500, so it now has a heading for each letter and a row of letters at the top to jump to them. A word that several pages explain stands there once, with every explanation and the page it comes from.
