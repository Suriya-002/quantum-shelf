---
title: Every error is a mix of four
---

## Example 1 · An H gate by mistake

Somebody did an H gate on one qubit of Shor's code, and nobody told you. What will the checks find?

::: steps 39
0 eq 0 2 [[0.7071, 0.7071; 0.7071, −0.7071]]#h
0 sum H = 0.7071 × [[1, 1; 1, −1]]
0 says This is the table of the H gate. It is no X and no Z.
1 word 48 3 on the diagonal:
1 card 48 8 I: 0, Z: 0.7071
1-1 lit h y 11 22
1 sum (0.7071 − 0.7071) ÷ 2 = 0 and (0.7071 + 0.7071) ÷ 2 = 0.7071
1 says The diagonal has 0.7071 and −0.7071. The parts for I cancel, and the parts for Z add up.
2 word 48 16 in the corners:
2 card 48 21 X: 0.7071, ZX: 0
2-2 lit h y 12 21
2 sum (0.7071 + 0.7071) ÷ 2 = 0.7071 and (0.7071 − 0.7071) ÷ 2 = 0
2 says The two corners are equal, so they are an X and nothing else.
3 bar 0 30 86.8 | the checks find | 0.5 r X 0.5 ; 0.5 b Z 0.5
3 sum 0.7071 × 0.7071 = 0.5
3 says The checks find an X error half of the time and a Z error the other half. Each has its own repair.
A note Never nothing
A sum X with 0.5, Z with 0.5
A says Whatever they find, the repair brings back the stored state exactly, and the H gate has left no trace.
cap H is an even mix of X and Z.
:::

1. In (33) the diagonal gives (0.7071 − 0.7071) ÷ 2 = 0 for I and (0.7071 + 0.7071) ÷ 2 = 0.7071 for Z.
2. The corners give (0.7071 + 0.7071) ÷ 2 = 0.7071 for X and (0.7071 − 0.7071) ÷ 2 = 0 for Z × X.
3. By (36) the chances are 0.5 for X and 0.5 for Z.

Answer: an X error half of the time and a Z error half of the time, always on the qubit that was hit. Both are repaired.

## Example 2 · Twenty degrees too far

The second qubit of the bit-flip code is turned by 20 degrees around X. What do the checks say, and how likely is each answer?

::: steps 38
0 ball 17 18 14.5
0-1 arrow 0.342 0.94 r
0 word ~17 36 qubit 2
0 sum turn by 20 degrees
0 says The stored qubit is a 0, and the arrow of qubit 2 should point to 0. A pulse has turned it by 20 degrees.
1 word 40 0 half of 20 degrees is 10
1 card 40 5 0.9848 × I
1 card 64 5 0.1736 × X
1 sum cos 10° = 0.9848 and sin 10° = 0.1736
1 says By (34) the turn is mostly "nothing" with a small piece of X in it.
2-2 arrow 0 1 g
2 bar 40 13 46.8 | same, same | 0.9698 g 0.9698
2 sum 0.9848 × 0.9848 = 0.9698
2 says In 97 cases out of 100 both checks say "same", and the arrow is back at 0.
3 arrow 0 -1 r
3 bar 40 24.6 46.8 | differ, differ | 0.0302 r 0.0302
3 sum 0.17365 × 0.17365 = 0.0302
3 says In 3 cases out of 100 both say "differ". The arrow has gone all the way to 1, and you flip it back.
A note No 20 degrees left
A sum 0.9698 and 0.0302
A says The two chances add up to 1. In both cases the stored state is back after the round.
cap The arrow of the second qubit before and after the checks.
:::

1. Half of the angle is 10 degrees, and cos 10° = 0.9848, sin 10° = 0.1736. By (34) the turn is 0.9848 × I − 0.1736i × X.
2. By (35) the answers are "same" and "same" with the chance 0.9848 × 0.9848 = 0.9698, and nothing is left of the turn.
3. They are "differ" and "differ" with the chance 0.17365 × 0.17365 = 0.0302, and then qubit 2 has a full X error.

Answer: "same, same" 97 times in 100, and "differ, differ" 3 times in 100. In both cases the round ends with the stored state.

## Example 3 · An S gate by mistake

One qubit of Shor's code got an S gate that was meant for another qubit. What will the checks find?

::: steps 29
0 eq 0 2 [[1, 0; 0, i]]#s
0 sum S = [[1, 0; 0, i]]
0 says The S gate has only a diagonal, so there can be no X in it.
1 word 34 3 for I:
1 card 46 2.4 (1 + i) ÷ 2
1 sum (1 + i) ÷ 2 = 0.5 + 0.5i
1 says Half of the sum of the two diagonal numbers belongs to I.
2 word 34 10 for Z:
2 card 46 9.4 (1 − i) ÷ 2
2 sum (1 − i) ÷ 2 = 0.5 − 0.5i
2 says Half of their difference belongs to Z.
3 bar 0 20.6 86.8 | the checks find | 0.5 g nothing 0.5 ; 0.5 b Z 0.5
3 sum 0.5 × 0.5 + 0.5 × 0.5 = 0.5
3 says The size squared adds the squares of both parts of a number. It is one half in both cases.
A note Half and half
A sum nothing with 0.5, Z with 0.5
A says A quarter turn is halfway between no turn and the half turn that a Z does.
cap S is an even mix of I and Z.
:::

1. In (33) the number for I is (1 + i) ÷ 2 = 0.5 + 0.5i.
2. The number for Z is (1 − i) ÷ 2 = 0.5 − 0.5i. The corners are 0, so there is no X and no Z × X.
3. By tool 4 the size squared of both is 0.5 × 0.5 + 0.5 × 0.5 = 0.5.

Answer: half of the time the checks find nothing, and half of the time they find a Z error on that qubit.

## Example 4 · Energy loss with g = 0.19

A qubit of Shor's code loses its energy with the chance 0.19. What do the checks find, and with which chances?

::: steps 42
0 word 0 2 nothing came out:
0 word 0 14 energy came out:
0 sum g = 0.19, √(1 − g) = 0.9, √g = 0.4359
0 says Energy loss has two events, and each of them has its own table.
1 card 36 1.4 0.95 × I + 0.05 × Z
1 sum (1 + 0.9) ÷ 2 = 0.95 and (1 − 0.9) ÷ 2 = 0.05
1 says The first event is nearly I, with a small piece of Z in it.
2 card 36 13.4 0.218 × X + 0.218 × ZX
2 sum 0.4359 ÷ 2 = 0.218
2 says The second event has only one corner, and one corner is half X and half Z × X.
3 cols 6 24 76 14/1 | 0.9025 g 0.9025 / nothing ; 0.0475 r 0.0475 / X ; 0.0025 b 0.0025 / Z ; 0.0475 k 0.0475 / both
3 sum 0.95 × 0.95 = 0.9025 and 0.218 × 0.218 = 0.0475
3 says By (37) square the numbers. The four chances add up to 1.
A note A fall is half an X
A sum 0.9025, 0.0475, 0.0025, 0.0475
A says When the energy comes out, the checks see an X half of the time and a Y the other half.
cap The four chances for a qubit that loses its energy with the chance 0.19.
:::

1. K₀ has the diagonal 1 and 0.9. By (33) it is 0.95 × I + 0.05 × Z.
2. K₁ has the corner √0.19 = 0.4359. By (33) it is 0.218 × X + 0.218 × Z × X.
3. By (37) the chances are 0.95 × 0.95 = 0.9025 for nothing, 0.05 × 0.05 = 0.0025 for Z, and 0.218 × 0.218 = 0.0475 for each of X and Y.

Answer: 0.9025 for no error, 0.0475 for X, 0.0025 for Z and 0.0475 for Y. They add up to 1.

## Example 5 · A fresh qubit in place of the old one

Somebody takes one qubit of Shor's code away and puts a fresh qubit in 0 in its place. Is the stored state lost?

::: steps 31
0 word 0 2 old qubit was 0:
0 word 0 12 old qubit was 1:
0 sum K₁ = [[1, 0; 0, 0]] and K₂ = [[0, 1; 0, 0]]
0 says The new qubit is in 0 in any case. The two events say what the old qubit was, and somebody has taken that away with him.
1 card 36 1.4 0.5 × I + 0.5 × Z
1 sum (1 + 0) ÷ 2 = 0.5 and (1 − 0) ÷ 2 = 0.5
1 says The first event has a single 1 on the diagonal, which is half I and half Z.
2 card 36 11.4 0.5 × X + 0.5 × ZX
2 sum (1 + 0) ÷ 2 = 0.5 and (1 − 0) ÷ 2 = 0.5
2 says The second event has a single 1 in a corner, which is half X and half Z × X.
3 bar 0 22.4 86.8 | the checks find | 0.25 g nothing ; 0.25 r X ; 0.25 b Z ; 0.25 k both
3 sum 0.5 × 0.5 = 0.25
3 says Each of the four comes up one time in four, and each of them has its repair.
A note Nothing is lost
A sum 0.25 each, and all of them are repaired
A says Even a complete swap of a qubit is only a mix of the four. The thief learns nothing about the stored state either.
cap The worst that can happen to one qubit is still one of four things.
:::

1. The first event keeps the 0 part, K₁ = [[1, 0; 0, 0]]. By (33) it is 0.5 × I + 0.5 × Z.
2. The second one turns a 1 into a 0, K₂ = [[0, 1; 0, 0]]. By (33) it is 0.5 × X + 0.5 × Z × X.
3. By (37) every one of the four has the chance 0.5 × 0.5 = 0.25.

Answer: no. The checks find nothing, X, Z or Y with the chance 0.25 each, and the repair brings the stored state back in every case.
