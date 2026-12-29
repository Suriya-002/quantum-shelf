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

`2^k` and `log₂` are turned into real superscripts and subscripts, and that covers the information theory pages. Matrices will need a real maths renderer, most likely KaTeX. It goes in with the first lesson that needs one.

## Stop motion is drawn in code (December 2026)

The scenes are HTML and CSS, stepped by a small script. Numbers in them stay exact, a scene is a few kilobytes, and when a lesson changes its scene is edited like any other file. A generated clip would have to be made again each time.
