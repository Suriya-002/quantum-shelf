---
title: Spare qubits: the Bacon-Shor code
---

## Example 1 · Small against small, small against big

Does X₂X₅ go together with Z₅Z₆? And does it go together with the check ZZIZZIZZI?

::: steps 39
0 disc 4 4.4 7.4 y 1
0 disc 16 4.4 7.4 r 2
0 disc 28 4.4 7.4 y 3
0 disc 4 17 7.4 y 4
0 disc 16 17 7.4 r 5
0 disc 28 17 7.4 y 6
0 disc 4 29.6 7.4 y 7
0 disc 16 29.6 7.4 y 8
0 disc 28 29.6 7.4 y 9
0 word 42 0 red: X₂X₅
0 sum clashes of X₂X₅ = ?
0 says The two red qubits belong to the small question X₂X₅.
1-1 stick 16 23 28 23 l thick
1 word 42 7 with Z₅Z₆:
1 card 42 11.4 one clash, no
1 sum X₂X₅ and Z₅Z₆ share qubit 5
1 says Z₅Z₆ is the light bar under qubits 5 and 6. The two questions share qubit 5 only.
2-2 stick 4 10.7 16 10.7 l thick
2-2 stick 4 23.3 16 23.3 l thick
2-2 stick 4 35.8 16 35.8 l thick
2 word 42 20 with the check on
2 word 42 24 columns 1 and 2:
2 card 42 28.4 two clashes, yes
2 sum places 1, 2, 4, 5, 7, 8 share 2 and 5
2 says The check has Zs on all qubits of the first two columns. It shares both red qubits, so the clashes are even.
A note Small ones quarrel
A sum no, and yes
A says Small questions may disturb each other, and none of them disturbs a check.
cap The light bars mark the qubits with a Z.
:::

1. X₂X₅ and Z₅Z₆ share qubit 5. One clash is odd, so they do not go together.
2. ZZIZZIZZI has a Z at places 1, 2, 4, 5, 7 and 8. It shares qubits 2 and 5 with X₂X₅. Two clashes are even, so they go together.

Answer: no with Z₅Z₆, and yes with the check.

## Example 2 · Reading the small answers

The X pairs answer −1, +1, −1 between rows 1 and 2, and +1, −1, +1 between rows 2 and 3. Is there an error, and where?

::: steps 40
0 disc 4 4.4 7.4 y 1
0 disc 18 4.4 7.4 y 2
0 disc 32 4.4 7.4 y 3
0 disc 4 19 7.4 y 4
0 disc 18 19 7.4 y 5
0 disc 32 19 7.4 y 6
0 disc 4 33.6 7.4 y 7
0 disc 18 33.6 7.4 y 8
0 disc 32 33.6 7.4 y 9
0 box .8 9 6.4 5.4 r −
0 box 14.8 9 6.4 5.4 b +
0 box 28.8 9 6.4 5.4 r −
0 box .8 23.6 6.4 5.4 b +
0 box 14.8 23.6 6.4 5.4 r −
0 box 28.8 23.6 6.4 5.4 b +
0 sum six small answers
0 says Each box is the answer of the pair above and below it.
1 word 46 5.4 rows 1 and 2:
1 card 46 9.8 − × + × − = +
1 sum (−1) × (+1) × (−1) = +1
1 says Between rows 1 and 2 there are two minus signs. Their product is plus, so these two rows agree.
2 word 46 20 rows 2 and 3:
2 card 46 24.4 + × − × + = −
2 sum (+1) × (−1) × (+1) = −1
2 says Between rows 2 and 3 there is one minus sign. The product is minus, so these two rows do not agree.
3 word 46 34 so it is row 3
3 sum same, differ: row 3
3 says Rows 1 and 2 agree and row 3 is the odd one out. It has a Z error somewhere.
A note One Z anywhere in row 3
A sum repair: Z on qubit 7, 8 or 9
A says You never learn which qubit of the row it was. Any of the three will do.
cap Red boxes say "differ" and blue boxes say "same".
:::

1. Between rows 1 and 2 the product is (−1) × (+1) × (−1) = +1, so the first big check says "same".
2. Between rows 2 and 3 it is (+1) × (−1) × (+1) = −1, so the second one says "differ".
3. (same, differ) means the third row, by the rule (13).

Answer: there is a Z error in row 3, and a Z on any of the qubits 7, 8 and 9 repairs it.

## Example 3 · A repair on the wrong qubit

Qubit 5 has an X error, and the repair flips qubit 8. Show that the stored qubit is all right.

::: steps 40
0 disc 4 4.4 7.4 y 1
0 disc 18 4.4 7.4 y 2
0 disc 32 4.4 7.4 y 3
0 disc 4 19 7.4 y 4
0 disc 18 19 7.4 y 5
0 disc 32 19 7.4 y 6
0 disc 4 33.6 7.4 y 7
0 disc 18 33.6 7.4 y 8
0 disc 32 33.6 7.4 y 9
0 badge 21.8 15.6 X
0 word 46 0 both column checks
0 word 46 4 say "differ"
0 sum error X₅, repair X₈
0 says The checks have named column 2. Nobody knows that it was qubit 5.
1 badge 21.8 30.2 X g
1 word 46 12 together: X₅X₈
1 sum X₈ × X₅ = X₅X₈
1 says The repair goes to qubit 8. Now two qubits of the column have an X.
2 card 46 18.4 a small question
2 sum X₅X₈ is one of the X pairs of (108)
2 says This is one of the twelve small questions, so it goes together with all checks and does something to a spare qubit at most.
3 word 46 26 with Z₁Z₄Z₇:
3 card 46 30.4 no clash
3 sum X₅X₈ and Z₁Z₄Z₇ share nothing
3 says It does not touch the stored Z in column 1, and an X pair never clashes with the stored X.
A note A sloppy repair is fine
A sum the stored qubit is unchanged
A says In Steane's code you would have to flip qubit 5 and no other one.
cap Red is the error and green is the repair.
:::

1. Error and repair together are X₅ × X₈ = X₅X₈.
2. By (108) that is one of the small questions. By Step 5 it acts on the spare qubits only.
3. The stored Z is Z₁Z₄Z₇ and shares no qubit with X₅X₈. The stored X is made of Xs and never clashes with an X pair. So both stay as they are.

Answer: the stored qubit has not changed. Only a spare qubit has.

## Example 4 · Nine qubits at one percent

Each qubit has an X error with the chance 0.01. How often do the X errors spoil the stored qubit in the square with nine qubits?

::: steps 32
0 bar 0 0 86.8/0.033 | one qubit | 0.01 y 0.01
0 sum q = ?
0 says A single qubit is hit once in a hundred rounds.
1 bar 0 11.6 86.8/0.033 | one column | 0.0294 r 0.0294
1 sum 3 × 0.01 × 0.99^2 + 0.01^3 = 0.0294
1 says A column is wrong if one or three of its qubits are hit, which is nearly three times as likely.
2 bar 0 23.2 86.8/0.033 | stored qubit | 0.00254 g 0.00254
2 sum 3 × 0.0294^2 − 2 × 0.0294^3 = 0.00254
2 says The vote among the three columns fails if two of them are wrong.
3 sum 0.01 ÷ 0.00254 = 3.9
3 says Against a bare qubit that is about four times better.
A note Four times better
A sum 0.00254
A says For the Z errors, with rows in place of columns, it is the same number.
cap All bars have the same scale.
:::

1. By (21), a column is wrong with q = 3 × 0.01 × 0.99^2 + 0.01^3 = 0.0294.
2. By (115), the code fails with 3 × 0.0294^2 − 2 × 0.0294^3 = 0.00259 − 0.00005 = 0.00254.
3. Compared with a bare qubit that is 0.01 ÷ 0.00254 = 3.9 times better.

Answer: 0.00254, about four times rarer than on a bare qubit.

## Example 5 · Counting a larger square

Take a square with five rows and five columns. How many checks, spare qubits and small questions does it have, and what is its distance?

::: steps 39
0 dots 0 0 5 5/1.4 | y25
0 word 40 0 25 qubits
0 sum L = 5
0 says Five rows with five qubits each.
1 word 40 6.6 checks: 4 + 4
1 card 70 6 8
1 sum 2 × (5 − 1) = 8
1 says Four checks compare neighbouring rows and four compare neighbouring columns.
2 word 40 13.2 spare: 4 × 4
2 card 70 12.6 16
2 sum (5 − 1)^2 = 16
2 says The spare qubits take up most of the room.
3 word 40 19.8 pairs: 20 + 20
3 card 70 19.2 40
3 sum 2 × 5 × 4 = 40
3 says In each of the five columns there are four pairs of neighbours, and the same in each of the five rows.
4 bar 0 34 86.8/25 | 1 g - ; 16 _ 16 spare ; 8 l 8 checks
4 sum 1 + 16 + 8 = 25
4 says The one stored qubit is the thin green piece on the left. A full row has five qubits, so the distance is 5.
A note Repairs two errors
A sum 8 checks, 16 spare, 40 pairs, distance 5
A says Two errors can be repaired, and all questions are still about two neighbours.
cap How the room of 25 qubits is used.
:::

1. By (116) there are 2 × (5 − 1) = 8 checks.
2. There are (5 − 1)^2 = 16 spare qubits.
3. Each column has 4 X pairs and each row has 4 Z pairs, so there are 5 × 4 + 5 × 4 = 40 small questions.
4. Together 1 + 16 + 8 = 25. A full row or column has five qubits, so the distance is 5.

Answer: 8 checks, 16 spare qubits, 40 small questions and distance 5.
