# The Quantum Shelf

This is where I keep everything I learn about quantum computing, laid out as a website. I am working through it from the ground up: the basics, the machines, quantum mechanics, error correction, and the hardware under all of it.

Each topic is told as a small story first, with people doing things in it (you text your friend, you ask the attendant at the station). The maths for the topic comes after the story, in its own sections, and no step is skipped.

## What is written so far

The site has ten shelves and a page for every topic I plan to cover. Most pages only show their plan for now. Six are written:

- A4 Information theory: seven lessons and all five maths parts, with 25 worked examples and practice sums
- B3 Quantum information theory: twelve lessons and all twelve maths parts, with 60 worked examples and practice sums
- Error correction, stage 1, quantum codes: seventeen lessons and all twelve maths parts, with 60 worked examples and practice sums
- Superconducting: fourteen lessons with all their maths, 42 worked examples, practice sums and chapter tests, five pages of history, and one full run of the machine from start to finish
- The Bloch sphere: thirteen topics with all their maths, 42 worked examples and practice sums
- The Ising model and QUBO: nine lessons with all their maths, 27 worked examples, practice sums and two chapter tests

Two are part written. Quantum Computing 101 has its 50 steps, and seven of them are the maths you need first. Quantum Mechanics, part 1, has its first topic, blackbody radiation, which is nineteen lessons with all their maths, 57 worked examples and practice sums.

Seven more pages have their Concepts section: trapped ions, neutral atoms, photons, silicon spins, topological qubits, quantum annealing together with the flux qubit, and how quantum error correction works.

Those seven, the two part written pages, Superconducting, the Bloch sphere and the Ising page started as guides that I made earlier in a different look. Their words are the same as before and only the design is new. Their 699 drawings used to play by themselves, and now they wait for the arrows like every other scene. The 50 drawings of Quantum Computing 101 are in 3D, and they still turn when you drag them.

Wherever there is a scene, two arrows stand under it. A press on the right arrow plays the next step.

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
| `content/` | The lessons that are written, as Markdown. The guides that were moved in are kept as HTML |
| `theme/` | The look: stylesheets, fonts, textures, the cardboard puppets, the scenes, and the drawings of the guides |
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

Fredoka, Atkinson Hyperlegible and Stardos Stencil. What these three do not have comes from small cuts of four other fonts: the Greek letters and signs from Noto Sans Math, ticks and crosses from Noto Sans Symbols 2, small raised and lowered digits from Nunito, and small raised and lowered letters from Noto Sans. All of them are under the SIL Open Font License, and the licence files sit next to the fonts in `theme/fonts/`.
