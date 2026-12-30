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
- powers are typed `2^k` or `2^(m + n)`, subscripts as `log₂`. A power may hold one pair of brackets, as in `2^(n × h(f))`, and a number with a comma needs brackets around it: `2^(1,000)`
- a table of numbers is typed `[[1, 0; 0, 1]]`, with commas between the columns and semicolons between the rows, and a column is `[[1; 0]]`
- states are typed `|0⟩` and `⟨0|`. In a Markdown table a bar that is not part of a state needs a backslash: `\|x\|`
- a worked example ends with a line that starts `Answer:`
- a practice file has `## Practice sums`, then `## Solutions` with the same numbering, then `## Common mistakes` and `## All results on one sheet`

## Scenes

A scene is a figure that plays like stop motion, one step at a time. `theme/scenes/NAME.html` holds the picture in its finished state. `theme/scenes/NAME.js` lists the poses that lead up to it, the poses where the scene waits (`stops`), one line for each of those (`says`) and the time from one pose to the next (`pace`). The puppets are in `theme/cast/`.

- Things jump from pose to pose and never glide, and they jump slowly, about once a second, so that the eye can follow.
- A scene does not play by itself. It opens on its first stop, and the two arrows under it go one step on or one step back. A step plays and then waits for the next press. A second press while it plays takes it to the end of the step.
- The line under the arrows says in one or two sentences what the step shows. It follows the rules of the lesson text.
- Only what comes into view in a pose lands. Pieces that are already there stay still. A new kind of piece lands only once its class is added to the `land` rule in the stop motion block of `site.css`.
- If the reader's system asks for less motion, a press shows the end of the step at once.
- Without the script, and on paper, a scene is its finished picture.
- A number that appears in a scene has to be the same number the lesson gives.
- A maths, examples or practice file takes `::: scene NAME` lines in the same way as a lesson, and one file can hold several scenes.
