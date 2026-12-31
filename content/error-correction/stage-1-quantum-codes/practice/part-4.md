---
title: Every error is a mix of four
---

## Practice sums

1. Take the table [[0.8, 0.6; 0.6, −0.8]] apart with (33).
2. Take [[0, 1; 0, 0]] apart.
3. A qubit of the bit-flip code is turned by 60 degrees around X. How likely is it that the checks find an X error?
4. By which angle does a pulse have to be off so that the checks find an X error one time in a hundred?
5. Every qubit is turned by 20 degrees around X. How likely does the bit-flip code fail?
6. The T gate is [[1, 0; 0, 0.7071 + 0.7071i]]. How likely do the checks of Shor's code find a Z after a T by mistake?
7. A qubit loses its energy with g = 0.36. Give the four chances.
8. Show for g = 0.36 that the four chances add up to 1.
9. A qubit is turned by θ around Z. Which two of the four terms does this error have?
10. After the checks said "X error on qubit 5" you want to know by which angle the pulse was off. Can you find out?
11. (Think) A qubit of the bit-flip code is turned around the Z direction. What do its checks say?
12. (Think) Your pulses are off by 1 degree in the same direction. You ask the checks after every 10 gates, and then you change to every 5 gates. How much rarer do single X errors become over the whole program?
13. (Think) Two different qubits of Shor's code are each turned by 10 degrees. Why is that still harmless most of the time?

## Solutions

1. I: 0. Z: (0.8 + 0.8) ÷ 2 = 0.8. X: 0.6. Z × X: 0. It is a sum of X and Z, with the chances 0.64 and 0.36.
2. X: 0.5, and Z × X: 0.5.
3. sin² (30°) = 0.25.
4. sin (θ ÷ 2) = 0.1, so θ ÷ 2 = 5.74 degrees and θ = 11.5 degrees.
5. p = sin² (10°) = 0.0302, and P = 3 × 0.000909 − 2 × 0.0000274 = 0.00267.
6. The number for Z is (1 − 0.7071 − 0.7071i) ÷ 2 = 0.1464 − 0.3536i. Its size squared is 0.0214 + 0.125 = 0.146.
7. √0.64 = 0.8 and √0.36 = 0.6. Nothing: 0.9 × 0.9 = 0.81. Z: 0.1 × 0.1 = 0.01. X and Y: 0.3 × 0.3 = 0.09 each.
8. 0.81 + 0.01 + 0.09 + 0.09 = 1.
9. Nothing and Z, because (34) holds for every direction with its own letter in place of X.
10. No. By (35) the state after the answer is the same for every angle. You can only estimate the angle from how often the answer comes up in many rounds.
11. "Same" both times. The turn is a mix of nothing and Z, and by (20) that code does not see a Z. So the drift is not removed, and it goes on adding up.
12. Twice as rare. The angle per round is half as large, so by (42) the chance per round is a quarter, and there are twice as many rounds.
13. The terms with an error on one of the two qubits are repaired. Only the term with an X on both is dangerous, and only if they sit in the same group. Its number is 0.0872 × 0.0872 = 0.0076, and its chance is 0.0076 × 0.0076 = 0.000058.

## Common mistakes

- Believing that you have to repair a turn by 10 degrees. After the checks there is no such turn any more.
- Squaring too late or too early. Within one error the numbers are added first and squared at the end.
- Leaving out Z × X. Four numbers in a table need four terms.
- Taking the term with I for a failure of the check. "Nothing" is the best answer you can get.
- Using (37) without adding over all events. Every event of the list contributes to each of the four.
- Treating a drift like random errors. By (42) its angle adds up until somebody asks.

## All results on one sheet

| What | Formula |
|---|---|
| Any table as a mix of four | (a + d) ÷ 2 × I + (a − d) ÷ 2 × Z + (b + c) ÷ 2 × X + (b − c) ÷ 2 × Z × X |
| Turn by θ around X | cos (θ ÷ 2) × I − i × sin (θ ÷ 2) × X |
| After the checks | nothing with cos² (θ ÷ 2), a full X with sin² (θ ÷ 2) |
| Chances of the four | size squares of the numbers, added over all events |
| Energy loss with chance g | X and Y with g ÷ 4 each, Z with about g × g ÷ 16 |
| Fresh qubit in place of the old one | one quarter for each of the four |
| Sums of errors | if A and B can be repaired, so can every sum of them |
| All three qubits turned | P = 3 × p^2 − 2 × p^3 with p = sin² (θ ÷ 2) |
| Drift | angles add up between rounds, chances add up over rounds |
