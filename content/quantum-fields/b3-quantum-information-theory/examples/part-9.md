---
title: General measurements: a table for every answer, three answers for two states, gentle readings
---

## Example 1 · A silent detector

A photon was sent toward your detector with the chance 0.7. The detector catches 9 photons in 10, and it stays silent. How likely is it now that there was a photon?

::: steps 48
0 bar 0 0 86.8 | before you look | 0.3 l no photon ; 0.7 y photon 0.7
0 sum chance of a photon after a silence = ?
0 says A photon was sent 7 times in 10. Your detector misses one photon in ten, and now it says nothing.
1 bar 0 11.6 86.8 | click | 0.37 _ - ; 0.63 g 0.63
1 sum 0.9 × 0.7 = 0.63
1 says The detector clicks when there is a photon and it is caught. That happens with the chance 0.63.
2 bar 0 23.2 86.8 | silence | 0.3 l none 0.3 ; 0.07 r - ; 0.63 _ -
2 sum 1 × 0.3 + 0.1 × 0.7 = 0.37
2 says It stays silent when there is no photon, and also when it misses one, which is the small red piece.
3 word 33 32.6 missed: 0.07
3 sum 0.1 × 0.7 = 0.07
3 says The red piece is one tenth of the photons.
4 bar 0 38.4 86.8/0.37 | only the silent cases | 0.3 l no photon 0.811 ; 0.07 r 0.189
4 sum 0.07 ÷ 0.37 = 0.189
4 says You know that it was silent, so only these cases are left. In 0.189 of them there was a photon.
A note 0.189
A sum the chance of a photon falls from 0.7 to 0.189
A says The silence has told you a lot, though not everything. With a perfect detector the red piece would be gone and the chance would be 0.
cap The last bar shows the silent cases of the bar above it, stretched to the full width.
:::

1. Let 1 stand for a photon, so the table before is [[0.3, 0; 0, 0.7]]. By (92) a click has the table [[0, 0; 0, 0.9]], and its chance is 0.9 × 0.7 = 0.63.
2. Silence has the table [[1, 0; 0, 0.1]], and its chance is 1 × 0.3 + 0.1 × 0.7 = 0.37. The two chances add up to 1.
3. The part of the silence that belongs to a photon is 0.1 × 0.7 = 0.07.
4. Among the silent cases that is 0.07 ÷ 0.37 = 0.189.

Answer: 0.189. The silence has brought the chance down from 0.7, and an ordinary reading that never misses would have brought it down to 0.

## Example 2 · Three answers a third of a turn apart

Somebody offers you a reading with three answers. Its three directions lie in the plane of Z and X, a third of a turn apart, and each answer has the table 2/3 × |d⟩⟨d|. Is that a reading at all, and what does it say about a qubit in plus?

::: steps 42
0 ball 17 20 15.5
0 arrow 0 1 y
0 arrow 0.866 -0.5 l
0 arrow -0.866 -0.5 g
0 sum Do the three tables add up to I?
0 says Three directions, a third of a turn apart. Each of them is meant to be one answer of a single reading.
1 sum 1 − 0.5 − 0.5 = 0 and 0.866 − 0.866 = 0
1 says Upward and downward cancel, and so do right and left. The three arrows add up to nothing.
2-3 bar 42 3 44.8 | upper left numbers | 0.6667 y ; 0.1667 l - ; 0.1667 g -
2-3 bar 42 15 44.8 | lower right numbers | 0.5 l ; 0.5 g
2 sum 3 × 2/3 × 0.5 = 1
2 says Because the arrows cancel, the places on the diagonal fill up to 1 and the corners to 0. That is I, so this is a reading.
3 arrow 1 0
3 sum shadows 0, 0.866 and −0.866
3 says Now comes your qubit in plus, the white arrow. Look for its shadow on each of the three directions.
4 cols 46 8 38 24/0.7 | 0.3333 y 0.333 / first ; 0.622 l 0.622 / second ; 0.0447 g 0.045 / third
4 sum (1 + 0.866) ÷ 3 = 0.622
4 says The longer the shadow, the more often that answer comes. The second direction lies closest to plus.
5 sum 0.333 + 0.622 + 0.045 = 1
5 says The three chances add up to 1, as they must.
A note Three answers, none certain
A sum 0.333, 0.622 and 0.045
A says No state gives any of these answers with certainty. The most that one of them can reach is 2/3.
cap Yellow, blue and green are the three directions of one reading. An ordinary reading would have two directions, opposite to each other.
:::

1. The three arrows are (0, 0, 1), (0.866, 0, −0.5) and (−0.866, 0, −0.5). Along Z they add up to 1 − 0.5 − 0.5 = 0, and along X to 0.866 − 0.866 = 0.
2. By (6) each table is 2/3 × 0.5 × I plus a part built from the arrow. The parts from the arrows cancel, and 3 × 2/3 × 0.5 × I = I is left. No number λ is below 0, so by (88) this is a reading.
3. The qubit in plus has the arrow (1, 0, 0). Its shadows on the three directions are 0, 0.866 and −0.866.
4. The chance of an answer is 2/3 × (1 + shadow) ÷ 2 = (1 + shadow) ÷ 3. That gives 0.333, 0.622 and 0.045.
5. Together that is 0.333 + 0.622 + 0.045 = 1.

Answer: it is a reading, and a qubit in plus gives its second answer 62 times in 100 and its third one hardly ever. None of the three can ever be certain, because a table 2/3 × |d⟩⟨d| gives no state a chance above 2/3.

## Example 3 · Cutting two states down to opposites

The referee now uses the states [[0.8; 0.6]] and [[0.8; −0.6]], and once more a wrong answer is not allowed. How often can you be certain, and what does the helper do?

::: steps 59
0 stick 3 37 45 37 p dash
0 stick 24 37 24 5 p dash
0-2 stick 24 37 43.2 11.4 y
0-2 stick 24 37 4.8 11.4 l
0-2 word ~44 7.4 first
0-2 word ~4.8 7.4 second
0 sum certain = ?, no answer = ?
0 says The two states drawn as columns. The number for 0 goes upward and the number for 1 goes to the side.
1 bar 50 1 36.8 | certain, at best | 0.72 g 0.72
1.1 bar 50 12.6 36.8 | no answer | 0.28 r 0.28
1 sum 1 − (0.64 − 0.36) = 1 − 0.28 = 0.72
1 says Their overlap is 0.28. That much of the time you will have no answer.
2 eq ~43.4 43.9 [[0.75, 0; 0, 1]]"K₁" × [[0.8, 0.8; 0.6, −0.6]]"both states" = [[0.6, 0.6; 0.6, −0.6]]"in the good case"@3
2 sum 0.8 × 0.75 = 0.6
2 says Both states have 0.8 upward. The helper cuts that down to 0.6, the size of the part to the side.
3 stick 24 37 43.2 17.8 y
3 stick 24 37 4.8 17.8 l
3 word ~44 13.8 first
3 word ~4.8 13.8 second
3 sum 0.6 × 0.6 − 0.6 × 0.6 = 0 and 0.6 × 0.6 + 0.6 × 0.6 = 0.72
3 says Now the two stand at a right angle. They are opposites, and the size squared that is left is 0.72.
4 card ~68.4 25.6 good: plus or minus
4 sum [[0.6; 0.6]] and [[0.6; −0.6]]
4 says They point along plus and minus, so an ordinary reading along X names the state every time.
5 card ~68.4 31.8 bad: 0 for both
5 sum √(1 − 0.5625) = 0.6614 and 0.6614 × 0.8 = 0.5291
5 says In the bad case the rest of the upward part comes through, and nothing of the part to the side. Both states have become 0.
A note 72 times in 100
A sum certain 0.72, no answer 0.28
A says If you had to answer every time, you would be right 98 times in 100. Being certain costs you 28 answers in 100.
cap The angle between the two states grows to a right angle when the part they have in common is cut down.
:::

1. The overlap is 0.8 × 0.8 − 0.6 × 0.6 = 0.64 − 0.36 = 0.28. By (90) you can be certain with the chance 1 − 0.28 = 0.72.
2. The two states have the 0.8 in common, and the ±0.6 tells them apart. So in the good case the helper has to shrink 0.8 to 0.6, which is K₁ = [[0.75, 0; 0, 1]].
3. After K₁ the states are [[0.6; 0.6]] and [[0.6; −0.6]]. Their overlap is 0.36 − 0.36 = 0, and each has the size squared 0.36 + 0.36 = 0.72, which is the chance of the good case.
4. These are plus and minus, only shorter. So an ordinary reading along X tells you which state it was.
5. In the bad case K₂ lets √(1 − 0.75 × 0.75) = √0.4375 = 0.6614 of the common part through. Both states turn into 0.6614 × 0.8 = 0.5291 times the state 0, with the chance 0.28.

Answer: certain 72 times in 100 and no answer 28 times. A reading that always answers would be right with the chance 0.5 + 0.5 × √(1 − 0.28 × 0.28) = 0.98, and it would be wrong 2 times in 100 without telling you when.

## Example 4 · One gentle reading

Your qubit is in plus. You do a gentle reading of strength g = 0.6, and the helper says 0. Where is the arrow of your qubit now, and what do you have if you forget the answer?

::: steps 42
0 ball 17 20 15.5
0-2 arrow 1 0
0 sum Where does the arrow go?
0 says Your qubit is in plus. The helper is about to touch it, but only at the strength 0.6.
1 tab 47 5 [[0.8944, 0; 0, 0.4472]] | K₀, for the answer 0
1 sum √0.8 = 0.8944 and √0.2 = 0.4472
1 says This is what the answer 0 does to a state. It keeps most of the 0 part and less of the 1 part.
2 bar 42 24 44.8 | chance of this answer | 0.5 y 0.5
2 sum 0.6325 × 0.6325 + 0.3162 × 0.3162 = 0.5
2 says The two numbers of plus become 0.6325 and 0.3162. Their size squared is 0.5, so this answer comes half of the time.
3 arrow 0.8 0.6 y
3 sum [[0.6325; 0.3162]] ÷ 0.7071 = [[0.8944; 0.4472]]
3 says Bring the state back to the length 1. The arrow has turned toward 0 and is as long as before.
4 axis 1 0
4 sum z = 0.8 − 0.2 = 0.6 and x = 2 × 0.8944 × 0.4472 = 0.8
4 says It has gained 0.6 along Z, and along X it still has 0.8.
5 arrow 0.8 -0.6 l
5.1 seg 0.8 0.6 0.8 -0.6 r
5.2 tip 0.8 0 r
5 sum 0.5 × 0.6 + 0.5 × (−0.6) = 0
5 says With the answer 1 the arrow turns the other way, toward 1. If you forget the answer, you hold the average, the red dot.
A note (0.8, 0, 0.6)
A sum with the answer: (0.8, 0, 0.6), without it: (0.8, 0, 0)
A says If you keep the answer, the state stays pure. Only when the answer is lost does the arrow get shorter, and then it is 0.8 long.
cap The yellow arrow belongs to the answer 0 and the blue one to the answer 1. The red dot is what is left of plus when nobody writes the answer down.
:::

1. (1 + 0.6) ÷ 2 = 0.8 and (1 − 0.6) ÷ 2 = 0.2. So K₀ = [[√0.8, 0; 0, √0.2]] = [[0.8944, 0; 0, 0.4472]].
2. K₀ × [[0.7071; 0.7071]] = [[0.6325; 0.3162]]. The size squared is 0.4 + 0.1 = 0.5, and that is the chance of this answer.
3. Divide by √0.5 = 0.7071 to get the length 1 back: [[0.8944; 0.4472]].
4. The arrow of this state has z = 0.8 − 0.2 = 0.6 and x = 2 × 0.8944 × 0.4472 = 0.8.
5. For the answer 1 the two numbers trade places, and the arrow is (0.8, 0, −0.6). The average of the two arrows is (0.8, 0, 0).

Answer: the arrow is (0.8, 0, 0.6), and it still ends on the surface of the ball. If you forget the answer, it is (0.8, 0, 0). That is the factor √(1 − 0.36) = 0.8 of (91).

## Example 5 · The whole arrow from four counts

You repeat the reading with four answers on 10,000 copies of an unknown state. The four answers come up 4,500, 3,248, 1,126 and 1,126 times. What is the state?

::: steps 46
0 ball 17 20 15.5
0 cols 46 5 40 26/0.5 | 0.45 y 0.450 / first ; 0.3248 l 0.325 / second ; 0.1126 g 0.113 / third ; 0.1126 g 0.113 / fourth
0 sum x = ?, y = ?, z = ?
0 says Four counts from one and the same reading. The first direction points straight up, and the other three point downward to three sides.
1 arrow 0 1 y
1 sum z = 4 × 0.45 − 1 = 0.8
1 says The first count tells you z, because its direction is the one of 0.
2 arrow 0.9428 -0.3333 l
2 sum 0.9428 × x = 0.2992 + 0.2667 = 0.5659, so x = 0.600
2 says The second direction points to the side of plus and a little down. With z known, this count tells you x.
3 sum 4 × 0.1126 − 4 × 0.1126 = 0, so y = 0
3 says The last two directions lie in front of the picture and behind it. They came up equally often, so nothing points to the front or to the back.
4 arrow 0.6 0.8
4 tip 0.6 0.8 r
4 sum 0.8 × 0.8 + 0.6 × 0.6 = 1
4 says Here is the arrow of the state. It is 1 long, so the state is pure.
5 card ~66 40.4 0.9487 for 0, 0.3162 for 1
5 sum √((1 + 0.8) ÷ 2) = √0.9 = 0.9487 and √0.1 = 0.3162
5 says Its numbers for 0 and 1 follow from z.
A note (0.6, 0, 0.8)
A sum the arrow is (0.6, 0, 0.8)
A says One kind of reading was enough for all three numbers. With 10,000 copies each of them is known to about 0.02.
cap The yellow and the blue arrow are the first two directions of the reading, and the white one is the state you were looking for.
:::

1. By (93), z = 4 × 0.45 − 1 = 0.8.
2. For the second answer 4 × 0.3248 − 1 = 0.2992, and that is 0.9428 × x − 0.3333 × 0.8. So 0.9428 × x = 0.2992 + 0.2667 = 0.5659, and x = 0.600.
3. The last two answers came up equally often, so y = 0.
4. The arrow is (0.6, 0, 0.8), with the length √(0.36 + 0.64) = 1. So the state is pure.
5. By (6) the number for 0 has the size squared (1 + 0.8) ÷ 2 = 0.9, and x is above 0, so both numbers have the same sign. The state is [[√0.9; √0.1]] = [[0.9487; 0.3162]].

Answer: the state is [[0.9487; 0.3162]] with the arrow (0.6, 0, 0.8). A count of 10,000 is not exact, so each number of the arrow has an error of about 0.02.
