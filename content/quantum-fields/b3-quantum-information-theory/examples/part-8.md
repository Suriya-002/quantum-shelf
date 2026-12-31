---
title: Purification and the Schmidt form: a partner for every table, one list for every pair
---

## Example 1 · A partner for a tilted state

A qubit on your desk has the table [[0.5392, 0.1344; 0.1344, 0.4608]]. You want a pair in a pure state that has this qubit as one half.

::: steps 59
0 tab#r 0 4.3 [[0.5392, 0.1344; 0.1344, 0.4608]] | your qubit
0 sum a pure pair with this half = ?
0 says This is the table of your qubit. You are looking for a partner that makes the two of them pure.
1 lit r y 11 22
1.1 lit r l 12 21
1 sum m = 0.5392 × 0.4608 − 0.1344 × 0.1344 = 0.2304
1 says Multiply the yellow numbers, multiply the blue ones, and take the second product off the first.
2 bar 40 1 46.8 | its two numbers λ | 0.64 y ; 0.36 b
2 sum λ = 0.5 ± √(0.25 − 0.2304) = 0.5 ± 0.14
2 says Together with the trace that gives the two numbers of the table, 0.64 and 0.36.
3 tab 49 16.5 [[0.8; 0.6]] | first column
3.1 tab 71 16.5 [[0.6; −0.8]] | second column
3 sum f = 0.75 × e, so [[0.8; 0.6]] and its opposite [[0.6; −0.8]]
3 says Each number has its own column, and the two columns are opposites.
4 card ~54.7 32.4 × 0.8
4 tab#a 48 43.6 [[0.64; 0.48]] | partner 0
4.1 card ~77.7 32.4 × 0.6
4.1 tab#b 70 43.6 [[0.36; −0.48]] | partner 1
4 sum 0.8 × [[0.8; 0.6]] = [[0.64; 0.48]] and 0.6 × [[0.6; −0.8]] = [[0.36; −0.48]]
4 says Multiply each column by the root of its number. The first goes with a 0 on the partner and the second goes with a 1.
5 tab 14 28.8 [[0.64; 0.36; 0.48; −0.48]] | the pair
5 word <12.8 31 00
5 word <12.8 38.4 01
5 word <12.8 45.8 10
5 word <12.8 53.2 11
5 lit a y 11
5.1 lit b y 11
5.2 lit a y 21
5.3 lit b y 21
5 sum the pair is [[0.64; 0.36; 0.48; −0.48]]
5 says Read the four numbers in the order 00, 01, 10, 11. Your digit comes first and the digit of the partner second.
A note A pure pair
A sum check: 0.4096 + 0.1296 = 0.5392 and 0.3072 − 0.1728 = 0.1344
A says Cover up the partner, and the two columns times their rows add up to the table you started from.
cap The two bars at the top are the numbers λ. Each column under them is multiplied by the root of its number.
:::

1. The trace is 1, and m = 0.5392 × 0.4608 − 0.1344 × 0.1344 = 0.2485 − 0.0181 = 0.2304.
2. By (T10), λ = 0.5 ± √(0.25 − 0.2304) = 0.5 ± √0.0196 = 0.5 ± 0.14. So λ₁ = 0.64 and λ₂ = 0.36.
3. For λ₁ the upper line says 0.5392 × e + 0.1344 × f = 0.64 × e, so f = 0.1008 ÷ 0.1344 × e = 0.75 × e. With the length 1 that is |v₁⟩ = [[0.8; 0.6]], and its opposite is |v₂⟩ = [[0.6; −0.8]].
4. The roots are √0.64 = 0.8 and √0.36 = 0.6. Next to a 0 on the partner stands 0.8 × [[0.8; 0.6]] = [[0.64; 0.48]], and next to a 1 stands 0.6 × [[0.6; −0.8]] = [[0.36; −0.48]].
5. In the order 00, 01, 10, 11 the pair is [[0.64; 0.36; 0.48; −0.48]].

Answer: [[0.64; 0.36; 0.48; −0.48]] is such a pair. Check it with (10). The first column times its row plus the second times its row has 0.4096 + 0.1296 = 0.5392 in the upper left place and 0.3072 − 0.1728 = 0.1344 in the corner.

## Example 2 · The Schmidt form of a pair without zeros

You and your friend share the pair [[0.672; 0.296; −0.096; 0.672]]. All four answers can come up when you both read along Z. You want the list of the pair and the two columns on each side.

::: steps 57
0 tab#p 14 4.3 [[0.672, 0.296; −0.096, 0.672]] | the pair, his digit on top
0 word <12.8 6.5 your 0
0 word <12.8 13.9 your 1
0 sum the list = ?
0 says The four numbers stand in a square, with your digit at the side and your friend's digit on top.
1 tab 54.8 4.3 [[0.5392, 0.1344; 0.1344, 0.4608]] | your table
1 sum 0.4516 + 0.0876 = 0.5392 and −0.0645 + 0.1989 = 0.1344
1 says Each of the two columns times its row, added up, gives your table. It is the one from worked example 1.
2 bar 0 21.6 86.8 | the list | 0.64 y ; 0.36 b
2 tab#v 11 41 [[0.8; 0.6]] | yours
2 tab#u 57 41 [[0.6; −0.8]] | yours
2 sum λ₁ = 0.64 with [[0.8; 0.6]], λ₂ = 0.36 with [[0.6; −0.8]]
2 says So the list and your own two columns are known already.
3-4 tab 30 41 [[0.48; 0.64]] | his, too short
3 sum 0.8 × 0.672 − 0.6 × 0.096 = 0.48 and 0.8 × 0.296 + 0.6 × 0.672 = 0.64
3 says Lay your first column on the two columns of the square, one after the other. The two overlaps are your friend's part of the first term.
4-4 tab 71.4 41 [[0.48; −0.36]] | his, too short
4 sum 0.6 × 0.672 + 0.8 × 0.096 = 0.48 and 0.6 × 0.296 − 0.8 × 0.672 = −0.36
4 says Do the same with your second column for the second term.
5 tab 30 41 [[0.6; 0.8]] | his
5.1 tab 72.4 41 [[0.8; −0.6]] | his
5 sum [[0.48; 0.64]] ÷ 0.8 = [[0.6; 0.8]] and [[0.48; −0.36]] ÷ 0.6 = [[0.8; −0.6]]
5 says Divide by the roots 0.8 and 0.6, and his two columns have the length 1. They are opposites as well.
A note 0.64 and 0.36
A sum E = h(0.64) = 0.943 ebits and C = 2 × 0.8 × 0.6 = 0.96
A says When you read along your two columns and he reads along his, only two things ever happen, one with the chance 0.64 and one with 0.36.
cap Under the yellow bar stand the two columns that go together with the chance 0.64, and under the blue bar those that go together with the chance 0.36.
:::

1. By (10) your table is [[0.672; −0.096]] times its row plus [[0.296; 0.672]] times its row. That is [[0.4516, −0.0645; −0.0645, 0.0092]] + [[0.0876, 0.1989; 0.1989, 0.4516]] = [[0.5392, 0.1344; 0.1344, 0.4608]].
2. This is the table of worked example 1. So the list is 0.64 and 0.36, and your columns are |v₁⟩ = [[0.8; 0.6]] and |v₂⟩ = [[0.6; −0.8]].
3. The overlap of |v₁⟩ with the two numbers next to his 0 is 0.8 × 0.672 − 0.6 × 0.096 = 0.48, and with those next to his 1 it is 0.8 × 0.296 + 0.6 × 0.672 = 0.64. So |f₁⟩ = [[0.48; 0.64]].
4. For |v₂⟩ the overlaps are 0.6 × 0.672 + 0.8 × 0.096 = 0.48 and 0.6 × 0.296 − 0.8 × 0.672 = −0.36. So |f₂⟩ = [[0.48; −0.36]].
5. Divide by the roots: |w₁⟩ = [[0.48; 0.64]] ÷ 0.8 = [[0.6; 0.8]] and |w₂⟩ = [[0.48; −0.36]] ÷ 0.6 = [[0.8; −0.6]].

Answer: the pair is 0.8 × [[0.8; 0.6]] ⊗ [[0.6; 0.8]] + 0.6 × [[0.6; −0.8]] ⊗ [[0.8; −0.6]]. Its list is 0.64 and 0.36, so it holds h(0.64) = 0.943 ebits, and C = 2 × 0.8 × 0.6 = 0.96.

## Example 3 · Calling up a list from the other side

Your colleague holds the partner of your qubit, and the two are in the pair of Step 2, [[0.85355; 0.14645; 0.35355; −0.35355]]. She wants your qubit to end up in 0 or in plus. Which reading does she have to make?

::: steps 42
0 ball 17 20 15.5
0 arrow 0.5 0.5
0 sum Which reading leaves you with 0 or plus?
0 says The arrow of your qubit lies halfway between 0 and plus and is shorter than 1. Your colleague is about to read the partner.
1-1 arrow 0.7071 0.7071 y
1-1 arrow -0.7071 -0.7071 b
1 bar 42 1 44.8 | she reads along Z | 0.8536 y 0.854 ; 0.1464 b -
1 sum chances 0.854 and 0.146
1 says If she reads along Z, your qubit ends up along its own direction, pointing one way or the other. That is not what she wants.
2 arrow 0 1 y
2 bar 42 13 44.8 | she reads along X | 0.5 y 0 ; 3:0.5 l plus
2 sum 0.7071 × (0.85355 + 0.14645) = 0.7071 and 0.7071 × 0 = 0
2 says She reads along X and finds plus. The two numbers on your side are now 0.7071 and 0, so your qubit is in 0.
3 arrow 1 0 l
3 sum 0.7071 × 0.7071 = 0.5 and 0.7071 × 0.7071 = 0.5
3 says If she finds minus, both numbers are 0.5, and your qubit is in plus. Each case comes with the chance one half.
4 seg 0 1 1 0 r
4 tip 0.5 0.5 r
4 bar 42 25 44.8 | your arrow until she calls | 0.7071 k 0.7071 ; 0.2929 _ -
4 sum 0.5 × (0, 0, 1) + 0.5 × (1, 0, 0) = (0.5, 0, 0.5)
4 says As long as she does not call you, your state is the average of the two, and that is the arrow you had all along.
A note She reads along X
A sum along Z: the list 0.854 and 0.146, along X: 0 or plus
A says Her reading picks the list, and a phone call tells you which state of the list you have.
cap The white arrow is your state as long as you have not heard from her. The coloured arrows are what you have once she calls.
:::

1. Along Z, a 0 leaves your qubit with [[0.85355; 0.35355]] and a 1 leaves it with [[0.14645; −0.35355]]. The sizes squared are 0.854 and 0.146. These are the two special columns of your table, so along Z she calls up the list of Step 1, and that is not the one she wants.
2. Along X, if she finds plus, your qubit keeps 0.7071 × (0.85355 + 0.14645) = 0.7071 and 0.7071 × (0.35355 − 0.35355) = 0. That is 0.7071 × [[1; 0]], the state 0, with the chance 0.5.
3. If she finds minus, it keeps 0.7071 × (0.85355 − 0.14645) = 0.5 and 0.7071 × (0.35355 + 0.35355) = 0.5. That is 0.7071 × [[0.7071; 0.7071]], the state plus, also with the chance 0.5.
4. The average of the two arrows is 0.5 × (0, 0, 1) + 0.5 × (1, 0, 0) = (0.5, 0, 0.5), which is your arrow from before.

Answer: she reads along X. Your qubit is then in 0 or in plus with even odds and she knows which. Until she calls you, your table is what it was.

## Example 4 · One qubit against two

Three qubits are in the state W, which is 001, 010 and 100 with √(1/3) in front of each. You hold the first one and two other people hold the rest. How strongly is your qubit linked with the two others together?

::: steps 58
0 bar 0 0 86.8 | the three parts of W, your digit first | 0.3333 y 001 ; 0.3333 y 010 ; 0.3333 b 100
0 sum ebits between you and the other two = ?
0 says W has three parts of equal size. In two of them your digit is 0, and in one of them it is 1.
1 bar 0 11.6 86.8 | sorted by your digit | 0.6667 y your 0 ; 0.3333 b your 1
1 sum 1/3 + 1/3 = 2/3
1 says Put the parts with your 0 together. They weigh two thirds, and the part with your 1 weighs one third.
2 box 0 27.4 57.4 6.4 p 01 and 10, a perfect pair
2.1 box 58.4 27.4 28.4 6.4 p 00
2 word 0 23.4 what the other two hold
2 sum √(2/3) × (01 and 10 with 0.7071 each) + √(1/3) × 00
2 says With your 0 go the parts 01 and 10 on the other side, and with your 1 goes the part 00.
3 card ~28.7 36 2/3
3 card ~72.6 36 1/3
3 sum the list is 2/3 and 1/3
3 says The two states over there are opposites, and so are your 0 and your 1. So this is a Schmidt form.
4 bar 0 42.6 86.8 | ebits with the two together | 0.918 g ; 0.082 _ -
4 sum 2/3 × 0.585 + 1/3 × 1.585 = 0.390 + 0.528 = 0.918
4 says The doubt in this list is 0.918 bits, and that is the number of ebits.
5 word <86.8 54.6 concurrence 0.943
5 sum 2 × √(2/9) = 2 × 0.4714 = 0.943
5 says The concurrence comes out of the same list.
A note 0.918 ebits
A sum E = 0.918 and C = 0.943
A says That is nearly a full ebit. Lesson 10 asks how much of it you have with each of the two alone.
cap A Schmidt form works for two sides of any size. Here one side is your qubit and the other side is two qubits.
:::

1. Sort the parts by your digit. With your 0 go 01 and 10 on the other side, each with √(1/3), and with your 1 goes 00 with √(1/3). The first group weighs 1/3 + 1/3 = 2/3 and the second 1/3.
2. So W is √(2/3) × |0⟩ ⊗ (01 and 10 with 0.7071 each) + √(1/3) × |1⟩ ⊗ |00⟩.
3. The two states on the other side have the overlap 0, and so do |0⟩ and |1⟩. By (81) this is a Schmidt form, and its list is 2/3 and 1/3.
4. E = 2/3 × log₂ 1.5 + 1/3 × log₂ 3. On the calculator log₂ 1.5 = 0.17609 ÷ 0.30103 = 0.585 and log₂ 3 = 0.47712 ÷ 0.30103 = 1.585. So E = 2/3 × 0.585 + 1/3 × 1.585 = 0.390 + 0.528 = 0.918 ebits.
5. By (83), C = 2 × √(2/3 × 1/3) = 2 × √(2/9) = 2 × 0.4714 = 0.943.

Answer: 0.918 ebits. Whenever your qubit is in 0 the other two share a perfect pair, and whenever it is in 1 they hold 00.

## Example 5 · The partner of two matching cards

You and your friend hold two qubits that are 00 or 11 with even odds, like the matching cards of lesson 5. What does the partner of this pair look like, and what can your colleague do if she holds it?

::: steps 62
0 bar 0 0 86.8 | your pair | 0.5 y 00 ; 0.5 b 11
0 sum What is the partner, and what is it good for?
0 says Your two qubits match every time, but there is no entanglement between them.
1 card ~21.7 11.4 λ₁ = 0.5
1 card ~65.1 11.4 λ₂ = 0.5
1 sum 0.5, 0.5, 0 and 0
1 says The table of the pair has two numbers above 0, one for 00 and one for 11.
2 bar 0 17 86.8 | her qubit | 0.5 y 0 ; 0.5 b 1
2 sum √0.5 × |00⟩ ⊗ |0⟩ + √0.5 × |11⟩ ⊗ |1⟩
2 says So one qubit is enough as a partner. It shows 0 next to 00 and 1 next to 11, and the three together are a GHZ state.
3 card ~43.4 28.4 along Z she learns: 00 or 11
3 sum along Z: 00 or 11, each with the chance 0.5
3 says If your colleague reads her qubit along Z, she knows what your two qubits show, and no entanglement comes out.
4 tab 6 39.6 [[0.5, 0; 0, 0.5]] | along X, plus
4.1 pair 9 58 11.4 linked
4 sum 0.7071 × 0.7071 = 0.5 in both places
4 says If she reads along X and finds plus, your pair keeps 0.5 in both places and both at once. That is a perfect pair.
5 tab 53 39.6 [[0.5, 0; 0, −0.5]] | along X, minus
5.1 pair 58 58 11.4 linked
5 sum 0.5 and −0.5
5 says If she finds minus, the second number has its sign turned over. That is a perfect pair too, only a different one.
A note Two perfect pairs
A sum half of the time one perfect pair, half of the time the other
A says With her call you hold a perfect pair. Without it you hold the average of the two, and there the corners cancel, which gives the matching cards.
cap The squares at the bottom hold the numbers of your pair, with your digit at the side and your friend's digit on top. Their size squared is the chance of the case, one half each.
:::

1. The table of the pair has 0.5 at 00, 0.5 at 11 and 0 everywhere else. Its numbers λ are 0.5, 0.5, 0 and 0, and the first two have the special columns |00⟩ and |11⟩.
2. Two numbers above 0 need a partner with two states, so one qubit is enough. By (80) the three qubits are in √0.5 × |00⟩ ⊗ |0⟩ + √0.5 × |11⟩ ⊗ |1⟩, which is the state GHZ.
3. If your colleague reads the third qubit along Z, she learns whether your two qubits show 00 or 11.
4. If she reads it along X and finds plus, your pair keeps 0.7071 × 0.7071 = 0.5 in the place of 00 and 0.5 in the place of 11. That is 0.7071 times the perfect pair, so it happens with the chance 0.5.
5. If she finds minus, your pair keeps 0.5 and −0.5. That is 0.7071 times the pair [[0.7071; 0; 0; −0.7071]], which is a perfect pair as well, and it happens with the chance 0.5.

Answer: the partner turns the matching cards into a GHZ state. With a reading along X and a phone call your colleague can hand you a perfect pair every time. Without the call you hold the average of the two perfect pairs, whose corners 0.5 and −0.5 cancel, and that average is the pair of matching cards.
