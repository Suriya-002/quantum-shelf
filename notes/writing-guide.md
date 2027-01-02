# How I write the lessons

## The story style

Each idea is told as a small story that opens with "imagine". It is written to "you", and the people in it do things one after another: you text your friend, he texts back, you ask the attendant and she answers. A new person comes in with "let's say" or "for example, in this scenario". Every sentence picks up from the one before it, with words such as so, because, which and then, so that a paragraph reads as one piece.

This paragraph is the model. It opens lesson 1 of A4.

> Imagine you have a parcel waiting for you at the station. The station has eight lockers and your parcel is in one of the eight, but nobody has told you which one, so as far as you can tell it is equally likely to be in any of them. You are in doubt (textbooks call it uncertainty), so you text your friend who sent you the parcel, and he texts you back the number of the locker. Now your doubt is gone, and whatever takes your doubt away like that is what we call information.

Things I keep out of the story text:

- formulas and symbols, which belong in the maths sections
- bold labels in front of terms
- a closing line that repeats the point
- a question that the next sentence answers
- long dashes
- explaining a qubit by saying it is like a coin, a globe, a compass or a clock hand
- the words listed at the top of `tools/check.py`

In the error correction lessons the word is always error, never slip, and the order starts from the ground: what an error is, why errors happen, why ordinary computers can ignore them, and only then the rest.

## The order of every page

1. Concepts
2. Maths you need first
3. The maths
4. Worked examples
5. Practice, then all the results on one sheet

## The maths sections

The maths is written for someone who left it at school. Every tool is built from the beginning before it is used. Every formula is built one operation per line, with the reason for the line in plain words. Formulas are numbered (1), (2), (3) and later lines point back to them by number. Nothing is skipped because it is "easy to see".

I run every number through code before it goes into a lesson.

## How the files are laid out

Everything for a page sits in one folder, `content/<shelf>/<page>/`.

```
concepts/intro.md           opening of the Concepts section, shown on the page's front sheet
concepts/1-short-name.md    one file per lesson, numbered in reading order
concepts/check.md           the "Check yourself" questions
tools.md                    Maths you need first
maths/part-1.md             The maths, one file per part
examples/part-1.md          Worked examples for that part
practice/part-1.md          Practice for that part
```

A lesson looks like this:

```
---
title: What information is, and the bit
---

Imagine you have a parcel waiting for you at the station. ...

::: scene lockers

When you asked the attendant each of those questions, ...

::: words
doubt: Not knowing which locker holds your parcel. Textbooks call it uncertainty.
bit: What you learn from one yes or no question whose two answers were equally likely.
:::
```

`::: scene lockers` on a line of its own puts the scene from `theme/scenes/lockers.html` at that spot. The `::: words` block fills the "Words in this lesson" column and the glossary.

In `check.md` each numbered line holds a question and then its answer. The page hides the answer until it is asked for, and it takes the question to end at the last question mark on the line.

In the maths files:

- headings are `## Tool 1 · Chance`, `## Step 1 · ...`, `## Example 1 · ...`
- a line that starts with `>` is a formula on its own slip
- a dotted leader and a number at the end of that line numbers it: `> k = log₂ N ……… (3)`
- the numbers run on through all the maths parts of a page, so part 2 of A4 starts at (12)
- `tools: 4` at the top of a maths part says that the part needs only the first four tools, and its pages then list only the rules of those
- powers are typed `2^k` or `2^(m + n)`, subscripts as `log₂`, or as `E_a` and `c_ab` when they are letters. A power may hold one pair of brackets, as in `2^(n × h(f))`, and a number with a comma needs brackets around it: `2^(1,000)`
- a table of numbers is typed `[[1, 0; 0, 1]]`, with commas between the columns and semicolons between the rows, and a column is `[[1; 0]]`
- states are typed `|0⟩` and `⟨0|`. In a Markdown table a bar that is not part of a state needs a backslash: `\|x\|`
- a worked example ends with a line that starts `Answer:`
- a practice file has `## Practice sums`, then `## Solutions` with the same numbering, then `## Common mistakes` and `## All results on one sheet`

## Scenes

A scene is a figure that plays like stop motion, one step at a time. `theme/scenes/NAME.html` holds the picture in its finished state. `theme/scenes/NAME.js` lists the poses that lead up to it, the poses where the scene waits (`stops`), one line for each of those (`says`) and the time from one pose to the next (`pace`). The puppets are in `theme/cast/`.

- Things jump from pose to pose and never glide, and they jump slowly, about once a second, so that the eye can follow.
- A scene does not play by itself. It opens on its first stop, and the two arrows under it go one step on or one step back. A step plays and then waits for the next press. A second press while it plays takes it to the end of the step, and once a step has run for five seconds that press starts the next one as well.
- The line under the arrows says in one or two sentences what the step shows. It follows the rules of the lesson text.
- Only what comes into view in a pose lands. Pieces that are already there stay still. A new kind of piece lands only once its class is added to the `land` rule in the stop motion block of `site.css`.
- If the reader's system asks for less motion, a press shows the end of the step at once.
- Without the script, and on paper, a scene is its finished picture.
- A number that appears in a scene has to be the same number the lesson gives.
- A maths, examples or practice file takes `::: scene NAME` lines in the same way as a lesson, and one file can hold several scenes.
- Most scenes need no files of their own. They are written inside the Markdown file and drawn by `stage.py`, as the next two sections show.

## Scenes of the worked examples

Every worked example gets a scene that goes through it line by line. The scene is written in the examples file itself, in a `::: steps` block between the opening paragraph and line 1, and `stage.py` draws it. No HTML and no script are needed for it.

```
::: steps 42
0 ball 17 20 15.5
0 arrow 0.96 0.28
0 sum coherence = ?
0 says You have a pure state, and its arrow points mostly toward plus and a little toward 0.
1 bar 42 0 44.8 | a reading along Z | 0.64 y ; 0.36 b
1 sum 0.8 × 0.8 = 0.64 and 0.6 × 0.6 = 0.36
1 says The diagonal of its table holds the chances along Z, 0.64 for 0 and 0.36 for 1.
...
A note 0.943 bits
A says Plus has a full bit. This state has a little less, because its two parts are not equally large.
cap The arrow is the state with the numbers 0.8 and 0.6.
:::
```

The number after `steps` is the height of the picture. Each line then says when a piece comes, what it is, where it stands and what is on it.

When it comes: `0` is the question, `1`, `2`, `3` are the numbered lines of the example, and `A` is the answer. A piece stays until the end unless a last step is given, so `3-5` is there from line 3 to line 5. `3.1` and `3.2` come one after the other while line 3 plays. The build stops if a step has no `says` line.

Where it stands: all sizes are hundredths of the width of the scene, counted from the top left corner. The picture is 86.8 wide. A place written `~43` is a middle and `<86.8` is a right edge.

Colours: `y` yellow, `b` blue, `l` light blue, `r` red, `g` green, `k` brown, `p` paper, `i` ink, `_` a dashed outline.

| Piece | How it is written |
|---|---|
| The line under the arrows | `1 says Two short sentences.` |
| The sum on the slip | `1 sum 0.5 + 0.5 = 1` |
| The slip in the corner | `A note A pure state` |
| The caption | `cap One or two sentences.` |
| Words, a paper sticker, a sign | `1 word 0 4 along Z`, `1 card ~20 4 length 1`, `1 sign 30 8 +` |
| A table of numbers | `1 tab 0 5 [[1, 0; 0, 1]]`, with a name after a bar and `seq` to lay its numbers one by one |
| Tables in a row | `1 eq ~43.4 4.3 [[..]]"name" + [[..]] = [[..]]@2`, where the last one waits for line 2 |
| Coloured places in a table | `1 tab#t ...` gives it a name, then `2 lit t y 11 22` |
| A bar | `1 bar 0 40 86.8/2 \| name \| 0.8 y ; 0.2 b`, where the full width stands for 2 |
| Columns | `1 cols 2 8 20 25 \| 0.8 y 0.8 / bits ; 0.6 b 0.6 / qubits` |
| A part of a bar or of columns that comes later | `1 bar 0 40 86.8 \| name \| 0.3 r repair ; 2:0.3 k spy ; 3:0.4 g key` |
| Blocks, as wide as a chance and as high as its bits | `1 blocks 46 4 36 26/3.5 \| 0.9 0.15 y 0.15 ; 0.1 3.32 b 3.32` |
| Small tiles, pairs of qubits | `1 grid 0 5 10 2/.3 \| y80 _20`, `1 pairs 0 3 5 \| linked8 loose2` |
| The ball of states from the front | `0 ball 17 20 15.5`, then `arrow`, `tip`, `axis`, `shadow`, `seg`, `ring` and `diamond` on it |
| A map of two scores, each from −1 to 1 | `0 map 25 22.6 20`, then `tip`, `seg`, `diamond` and `arrow` on it. They belong to the last ball or map above them |
| A line of numbers with flags | `1 scale 2 13 34 0 1 \| 0 0.5 1`, then `mark 0.35 2 r 0.35` |
| The three circles of the Hamming code | `0 venn#v 16 13 .85`, then `0 bit m1 0` and `1 bit c1 1` for the bits in them. `2 lit v y 2` fills circle 2 and `2 lit v r 2` frames it as odd. `0 qubit m1 6` puts a round qubit at a place, and `2 fault m1 X` a badge on it |
| Boxes and straight lines, for a line with noise or a tree of merges | `1 box#a 0 4 9 6 y 0.5`, `1 stick 9 7 20 14 r dash`, and `2 lit a y` for a frame around the box |
| Qubits of a code | `0 disc 20 12 8 y 1` is a round one with its middle at 20 and 12, and `0 dots 0 5 10 2/.3 \| y8 r1` draws many small ones |
| An error, a repair | `2 badge 23 9 X` is a red badge, `4 badge 23 9 X g` a green one |
| Strings of letters or bits | `0 strings#s ~43 4 6/.7 \| XZZXI ; 2:IXZZX`. Then `3 lit s y 2` frames row 2 and `3 lit s r 2.3` its third letter |
| A circuit | `0 wires 14 6 70 9 6 \| qubit 1 ; helper` draws a line for each name and six columns. On it go `1 cnot 2 1 2`, `1 gate 3 1 H`, `4 read 6 2` or `4 read 6 2 1` with the answer, and `2 flaw 4 1 X` |
| A wedge, a puppet | `wedge`, `who` |

- The picture takes its lengths and angles from the numbers on the line, so a bar of 0.36 is 0.36 long and nobody has to draw it.
- While a line plays, the same line is marked in the text under the scene. A table may stand between two lines.
- The sum on the slip is copied from the line it belongs to. A scene without any `sum` line has no slip.
- After a change, look at the scene on a phone as well. Letters have a smallest size there and need more room.

## Story scenes in lessons and maths parts

A lesson or a maths part can carry a scene of the same kind. It is written in a `::: story` block at the spot where it belongs, with the same pieces.

```
::: story 48
0 map 25 22.6 20
0 word ~25 43.8 score along X, to the right
0 says Every device has its place on this map.
1 tip 0 1 y
1 says Here is a device that makes both qubits in 0.
...
cap The tilted square holds everything that can be done without entanglement.
:::
```

- The steps are counted from 0, and the last one is the highest number that has a `says` line. There is no question and no answer, so the player shows "Step 1 of 6" in place of the line numbers.
- No line of the text is marked while it plays, because a story has no numbered lines to follow.

## Guides that were moved in

The pages about the machines, and the one about how error correction works, were written before the site. Their files are HTML with the same names and the same order as the Markdown files of the other pages, and the style rules above do not apply to them, because their words stay as they were.

```
---
title: Why the chip must be so cold
mark: 1
stamp: Lesson 1
group: Chapter 1 · Cold and quiet
drawings: superconducting/kit superconducting/l1
---
```

Where the tools are too many for one page, there is a `toolkit/` folder with one file for each tool, and `tools.html` is the page in front of them.

`mark` stands in front of the title in the list beside the page, `stamp` is what the stamp on the sheet says, and `group` is the heading above it in the list. `drawings` names the scripts in `theme/drawings/` that the page needs.

A drawing in such a file is a `<figure data-drawing="fig-L1-m">`. It holds the picture as SVG, the sliders and buttons under it if there are any, and a hidden list with one line for each stop, which is what the reader sees under the arrows. The script of the drawing knows how to move on by a little time and how to draw itself. Its films stand at the end of the script:

```
"fig-13": {"steps": [[0, 0], [0, 90], [90, 360, 2]], "acts": [{"press": "n13-tog", "at": 91}]},
```

- The numbers count pictures, and twenty pictures are one second of the drawing's own time.
- The first pair is the stop the drawing opens on. Every pair after it is one press, from its first picture to its last. A third number of 2 shows only every second picture, for a step that would take too long.
- `acts` turns a slider or presses a button at a picture, as a reader would do it.
- `pace` is how many milliseconds one picture stands. It is 83 when nothing is given.
- `live` is how many seconds the drawing runs on after a reader presses one of its buttons, `seed` picks other chances, and `careful` is needed when a drawing counts something each time it is drawn.
- There have to be as many lines in the hidden list as there are stops.

The colours, the letters and the dark edges of these drawings are in `theme/machines.css`.

## The drawings in 3D

Quantum Computing 101 has its own kind of drawing, `<figure data-scene="room" data-drawing="fig-12">`. What it is made of:

- `theme/drawings/qc101/kit.js` draws spheres, bars, planes and circuits, and holds the clock
- `theme/drawings/qc101/fig-12.js` holds the drawing of step 12 as a list of moves, and its film at the end
- `theme/scenes/room.js` ties the arrows, the buttons and the sliders to that clock
- `theme/room.css` has the colours, and the slip of paper for the numbers

The film of such a drawing looks like this:

```
QC.films['fig-12'] = { seed: '14',
  steps: [[[10,10]],[[11,24]],[[25,28],[32,38]], ... ,[[68,524,6],[526,526]], ... ],
  chapters: [[0,6,"",0],[6,4,"[data-ex]",6]], talks: {} };
```

- `steps` has one entry for each stop. It lists the stretches of pictures that play on the way to it, so that a pause in the middle of a step can be left out. A third number of 6 shows only every sixth picture, for a step that would take too long.
- `chapters` are the cases that a button chooses: the first stop, how many stops, the button, and the stop the button goes to. The steps are counted from 1 in each chapter. The last chapter is always the worked example.
- `talks` are lines that count along while a step plays, such as "After 40 shots".
- `seed` is the number that chance starts from.

A button that is not a case, such as "Run 40 shots", plays at once. The next press of an arrow goes back to the steps.
