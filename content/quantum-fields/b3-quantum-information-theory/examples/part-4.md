---
title: Distances: trace distance, fidelity, and the diamond norm
---

## Example 1 · A pure state against a mixture

The referee uses 0 as A and her second device, which makes 0 or 1 at random, as B. You want your best chance of being right, and the test that gives it.

::: steps 49
0 ball 17 19.5 15.5
0 arrow 0 1 y
0 tip 0 0 b
0 word ~52.5 0 if it was A
0 word ~75.5 0 if it was B
0 box 42 4.6 21 28 _
0 box 65 4.6 21 28 _
0 sum best chance = ?, best test = ?
0 says The referee uses 0 as A, the yellow arrow, and a random 0 or 1 as B, the dot at the centre.
1 seg 0 0 0 1 r
1 card 19 9.6 1 long
1 sum D = 0.5 × 1 = 0.5
1 says The line from B to the tip of A is 1 long, and the trace distance is half of it.
2 bar 0 39.6 86.8 | your best chance | 0.5 p a guess: 0.5 ; 2.1:0.25 g D adds 0.25
2 sum 0.5 + 0.5 × 0.5 = 0.75
2 says A blind guess is right half of the time. The distance adds half of 0.5 to that.
3 axis 0 1
3 sum [[1, 0; 0, 0]] − [[0.5, 0; 0, 0.5]] = [[0.5, 0; 0, −0.5]]
3 says The difference of the two tables has the special columns 0 and 1, so the best test is a reading along Z.
4 box 42 4.6 21 28 g you see 0<br>and say A:<br>right
4.1 box 65 4.6 21 13.6 r you see 0:<br>wrong
4.2 box 65 19 21 13.6 g you see 1:<br>right
4 sum 0.5 × 1 + 0.5 × 0.5 = 0.75
4 says Now play it. If it was A, you see 0 and are always right. If it was B, you see 1 half of the time and are right then.
A note Right 75 in 100
A sum chance of being right: 0.75
A says The answer 1 proves that it was B. The answer 0 leaves you unsure.
cap The two tall boxes are the two halves of the game, one for each state, and the green area is where you are right.
:::

1. The arrow tips are (0, 0, 1) and (0, 0, 0), so the line between them has the length 1 and D = 0.5.
2. By (39) the best chance is 0.5 + 0.5 × 0.5 = 0.75.
3. Δ = [[1, 0; 0, 0]] − [[0.5, 0; 0, 0.5]] = [[0.5, 0; 0, −0.5]], and its special columns are |0⟩ and |1⟩. So the best test is a reading along Z.
4. Check it in the game. If the state is A you see 0 and say A, always right. If it is B you see 1 half of the time and are right then. That gives 0.5 × 1 + 0.5 × 0.5 = 0.75.

Answer: 75 times in 100, with a reading along Z. The answer 1 proves that the state was B, and the answer 0 leaves you unsure.

## Example 2 · Finding the best reading for 0 against plus

You want the table Δ for 0 against plus, its number D, and the chances that the best reading gives.

::: steps 63
0 ball 20 43 16
0 arrow 0 1 y
0 arrow 1 0 l
0 sum Δ = ?, D = ?, best reading = ?
0 says The two states are 0, the yellow arrow, and plus, the blue one. You look for the reading that tells them apart best.
1 eq ~43.4 4.3 [[1, 0; 0, 0]]"0" − [[0.5, 0.5; 0.5, 0.5]]"plus" = [[0.5, −0.5; −0.5, −0.5]]"the difference Δ"
1 sum [[1, 0; 0, 0]] − [[0.5, 0.5; 0.5, 0.5]] = [[0.5, −0.5; −0.5, −0.5]]
1 says Take the table of plus away from the table of 0.
2 seg 1 0 0 1 r
2.1 bar 44 21 42.8 | distance D | 0.7071 r
2 sum m = 0.5 × (−0.5) − 0.5 × 0.5 = −0.5 and D = √0.5 = 0.7071
2 says The special numbers of the difference are 0.7071 and −0.7071, so D is 0.7071. That is half of the red line between the two tips.
3 axis −1 1
3 sum direction: (−0.7071, 0, 0.7071)
3 says The best reading runs in the same direction as the red line, moved to the centre of the ball.
4 shadow −1 1 0.7071 y
4.1 bar 44 31.4 42.8 | first answer, from 0 | 0.85355 y
4 sum (1 + 0.7071) ÷ 2 = 0.85355
4 says The arrow of 0 throws the shadow 0.7071 on this direction. So 0 gives the first answer with chance 0.85355.
5 shadow −1 1 −0.7071 l
5.1 bar 44 41.8 42.8 | first answer, from plus | 0.14645 l
5 sum (1 − 0.7071) ÷ 2 = 0.14645
5 says The arrow of plus throws its shadow the other way, −0.7071. So plus gives the first answer with chance 0.14645.
6 bar 44 52.2 42.8 | the difference | 0.14645 _ - ; 0.7071 r
6 sum 0.85355 − 0.14645 = 0.7071
6 says The two chances differ by 0.7071, which is D again.
A note Right 85 in 100
A sum 0.5 × 0.85355 + 0.5 × 0.85355 = 0.85355
A says Say 0 when the first answer comes and plus when the second one comes. You are right about 85 times in 100, whichever state it was.
cap The dashed line is the best reading. The two shadows on it are equally long and point in opposite directions.
:::

1. Δ = [[1, 0; 0, 0]] − [[0.5, 0.5; 0.5, 0.5]] = [[0.5, −0.5; −0.5, −0.5]].
2. The trace is 0 and m = 0.5 × (−0.5) − 0.5 × 0.5 = −0.5. By (T10), λ = 0 ± √0.5, so D = 0.7071.
3. The special column |v₁⟩ has its arrow along the line from the tip of plus to the tip of 0. That direction is (−0.7071, 0, 0.7071).
4. The shadow of the arrow of 0 on it is 0.7071, so 0 gives the first answer with chance (1 + 0.7071) ÷ 2 = 0.85355.
5. The shadow of the arrow of plus on it is −0.7071, so plus gives the first answer with chance (1 − 0.7071) ÷ 2 = 0.14645.
6. The difference is 0.85355 − 0.14645 = 0.7071, which is D.

Answer: read along the direction from one tip to the other. You are right 0.5 × 0.85355 + 0.5 × 0.85355 of the time, about 85 times in 100, whichever state it was.

## Example 3 · Plus after a loss of energy

Plus has gone through amplitude damping with g = 0.36. You want its fidelity with plus, the trace distance from plus, and a check of the fences (45).

::: steps 45
0 ball 20 21 17.5
0 arrow 1 0 l
0 arrow 0.8 0.36
0 sum fidelity = ?, trace distance = ?
0 says Plus, the blue arrow, has lost some energy. The white arrow is what came out.
1 card 37.8 12.4 (0.8, 0, 0.36)
1 sum arrow: (0.8, 0, 0.36)
1 says The new arrow is a little shorter than the old one and tilted up toward 0.
2 shadow 1 0 0.8 g
2.1 bar 46 2 40.8 | fidelity with plus | 0.9 g
2 sum F = (1 + 0.8) ÷ 2 = 0.9
2 says Its shadow on the arrow of plus is 0.8 long, the green bar. That gives the fidelity 0.9.
3 seg 1 0 0.8 0.36 r
3.1 scale 47 33 38 0 0.4 | 0 0.2 0.4
3.1 mark 0.206 8 r D = 0.206
3 sum D = 0.5 × √0.1696 = 0.5 × 0.4118 = 0.2059
3 says The red line between the two tips is 0.4118 long, and half of it is the trace distance.
4 mark 0.1 2 y 0.1
4.1 mark 0.316 2 y 0.316
4 sum 1 − F = 0.1 and √0.1 = 0.3162
4 says The fidelity puts two fences around the distance, at 0.1 and at 0.316.
A note Between the fences
A sum 0.1 is less than 0.206, and 0.206 is less than 0.316
A says The distance lies between the fences. The fidelity did not notice the tilt toward 0, and the trace distance did.
cap The white arrow is plus after the loss. The green bar is its shadow on plus, and the red line is its distance from plus.
:::

1. The arrow is (0.8, 0, 0.36), from Step 5 of part 3.
2. The shadow on plus is 0.8, so F = (1 + 0.8) ÷ 2 = 0.9.
3. The difference of the tips is (0.2, 0, −0.36), with the squared length 0.04 + 0.1296 = 0.1696. So D = 0.5 × √0.1696 = 0.5 × 0.4118 = 0.2059.
4. The fences: 1 − F = 0.1 and √(1 − F) = √0.1 = 0.3162.

Answer: F = 0.9 and D = 0.206, which lies between 0.1 and 0.316 as (45) says. The fidelity did not notice the shift toward 0, and the trace distance did.

## Example 4 · Two mixed states

One device makes 0 with chance 0.9 and 1 with chance 0.1. Another one has the chances 0.8 and 0.2. You want D and F.

::: steps 61
0 ball 18.5 20.5 17
0 tip 0 0.8 y
0 tip 0 0.6 b
0 bar 42 2 44.8 | first device | 0.9 y ; 0.1 b -
0 bar 42 12.4 44.8 | second device | 0.8 y ; 0.2 b
0 sum D = ?, F = ?
0 says Two devices make 0 and 1 at random, one with the chances 0.9 and 0.1 and the other with 0.8 and 0.2.
1 seg 0 0.8 0 0.6 r
1 card 42 25.4 D = 0.1
1 sum D = 0.5 × 0.2 = 0.1
1 says The tips of the two arrows lie 0.8 and 0.6 above the centre. The gap is 0.2, and half of it is D.
2 bar 0 41.4 86.8 | fidelity F | 0.72 y ; 2.1:0.02 b - ; 3:0.12 g 0.12 ; 4:0.12 g 0.12
2 sum 0.9 × 0.8 + 0.1 × 0.2 = 0.72 + 0.02 = 0.74
2 says For the fidelity, multiply the chances that belong together. The two products give 0.74.
3 sum √(0.09 × 0.16) = √0.0144 = 0.12
3 says Each table has a number m, 0.9 × 0.1 = 0.09 and 0.8 × 0.2 = 0.16. The root of their product is 0.12.
4 sum 0.74 + 2 × 0.12 = 0.98
4 says That number counts twice, and the bar is almost full.
A bar 0 51.6 86.8 | right in the game | 0.5 p a guess: 0.5 ; 0.05 g 0.05
A note Very alike
A sum 0.5 + 0.5 × 0.1 = 0.55
A says In the game you would be right 55 times in 100, little better than guessing.
cap The yellow dot is the tip of the first arrow and the blue dot is the tip of the second.
:::

1. The arrows are (0, 0, 0.8) and (0, 0, 0.6), so D = 0.5 × 0.2 = 0.1.
2. Tr(ρ × σ) = 0.9 × 0.8 + 0.1 × 0.2 = 0.72 + 0.02 = 0.74.
3. The two numbers m are 0.9 × 0.1 = 0.09 and 0.8 × 0.2 = 0.16, and √(0.09 × 0.16) = √0.0144 = 0.12.
4. By (44), F = 0.74 + 2 × 0.12 = 0.98.

Answer: D = 0.1 and F = 0.98. In the game you would be right 55 times in 100, little better than guessing, and that fits worked example 3 of part 2, where it took about nineteen qubits to gather one bit of evidence between these two devices.

## Example 5 · A circuit with a thousand gates

Each gate of a circuit is within 0.0001 of the ideal gate, measured by the worst case distance (48). The circuit has 1,000 gates and ends in a reading. You want to know how far the chances of the answers can be off.

::: steps 46
0 stick 0 26 40 26 p
0 word 0 27 gate 1
0 word <40 27 gate 1,000
0 bar 47 0 39.8 | right in the ideal circuit | 0.8 g
0 sum How far off can the chances be?
0 says A circuit has 1,000 gates, and each one is within 0.0001 of the ideal gate.
1 wedge 0 7 40 19 r
1.1 card <40 1.6 up to 0.1
1 sum 1,000 × 0.0001 = 0.1
1 says The distances of the gates add up along the circuit. After the last gate the state is at most 0.1 away from the ideal one.
2 bar 47 10.4 39.8 | off by at most | 0.1 r
2 sum 0.1 at most
2 says No test shows a larger difference than that, so the chance of any answer is off by at most 0.1.
3 bar 47 20.8 39.8 | right in the real circuit | 0.7 g at least 0.7 ; 0.1 _ -
3 sum 0.8 − 0.1 = 0.7
3 says If the ideal circuit is right with chance 0.8, the real one is right with chance 0.7 at least.
A bar 0 36 86.8 | the same sum for 10,000 gates | 1 r 1
A note At most 0.1
A sum 10,000 × 0.0001 = 1
A says With ten thousand such gates the sum is 1, and nothing is guaranteed any more. That is why long computations need error correction.
cap The wedge shows how far from the ideal circuit the real one can be after each gate.
:::

1. By (49) the state at the end is within 1,000 × 0.0001 = 0.1 of the ideal one.
2. By (38) no test shows a larger difference than D, so the chance of any answer is off by at most 0.1.
3. If the ideal circuit gives the right answer with chance 0.8, the real one gives it with chance 0.7 at least.

Answer: at most 0.1. With 10,000 such gates the same sum gives 1, and then nothing is guaranteed any more. That is why long computations need error correction.
