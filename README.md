# The Quantum Shelf

This is where I keep everything I learn about quantum computing, laid out as a website. I am working through it from the ground up: the basics, the machines, quantum mechanics, error correction, and the hardware under all of it.

Each topic is told as a small story first, with people doing things in it (you text your friend, you ask the attendant at the station). The maths for the topic comes after the story, in its own sections, and no step is skipped.

## What is written so far

The site has ten shelves and a page for every topic I plan to cover. Most pages only show their plan for now. Three are written:

- A4 Information theory: seven lessons and all five maths parts, with 25 worked examples and practice sums
- B3 Quantum information theory: twelve lessons and all twelve maths parts, with 60 worked examples and practice sums
- Error correction, stage 1, quantum codes: seventeen lessons and all twelve maths parts, with 60 worked examples and practice sums

On all three every lesson, every maths part and every worked example has a scene with two arrows under it. A press on the right arrow plays the next step.

Twelve pages carry a "Moving in" stamp. Their material (Quantum Computing 101, the Bloch sphere, seven of the machines and a few more) was written earlier in a different look and still has to be moved in.

## Every page has five sections

1. Concepts. The whole idea in plain words, with no formulas.
2. Maths you need first. Every tool the topic uses, taught from school level.
3. The maths. Every formula from its first line to its last, one operation per line.
4. Worked examples. Real numbers put through every formula.
5. Practice. Sums with full solutions, then all the results on one sheet.

## What is in the repo

| Path | What it holds |
|---|---|
| `sitemap/` | One file per shelf: its pages, and what each page is planned to hold |
| `content/` | The lessons that are written, as Markdown |
| `theme/` | The look: stylesheet, fonts, textures, the cardboard puppets and the scenes |
| `build.py` | Turns the three folders above into `docs/` |
| `stage.py` | Draws the scenes that are written inside the Markdown files, for `build.py` |
| `docs/` | The built site. GitHub Pages serves this folder as it is |
| `tools/check.py` | Checks the links, the formula numbers, and the writing rules a script can check |
| `notes/` | How I write the lessons, and why the site is built this way |

## Build it

You need Python 3.10 or newer.

```
pip install markdown
python build.py
python tools/check.py
```

Then open `docs/index.html` in a browser. It works straight from the folder, with no server.

## Add a lesson

1. Find the page's folder under `content/`. It has the same name as the page's address on the site, for example `content/background/a4-information-theory/`. Make the folder if nothing is written for that page yet.
2. Add the lesson as `concepts/3-short-name.md`. The format and the style are in `notes/writing-guide.md`.
3. Run `python build.py`, then `python tools/check.py`.
4. Commit the lesson and `docs/` together, because `docs/` is what the site serves.

## Hosting

GitHub Pages serves the `docs/` folder of the `main` branch (Settings, Pages, Deploy from a branch). The site updates after each push to `main`.

## Fonts

Fredoka, Atkinson Hyperlegible and Stardos Stencil, and a small cut of Noto Sans Math for the Greek letters and signs, all under the SIL Open Font License. The licence files sit next to the fonts in `theme/fonts/`.
