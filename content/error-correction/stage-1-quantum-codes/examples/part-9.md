---
title: Five qubits, and the limits for every code
---

## Example 1 · Why four qubits are not enough

Show in two ways that no code with four qubits stores one qubit and has distance 3.

::: steps 30
0 word 0 0 13 cases
0 grid 0 4.4 16 4.2/.9 | y13
0 sum n = 4, k = 1, d = 3?
0 says Four qubits with three possible errors each, and the case of nothing. That makes 13 cases.
1 word 0 12.4 8 patterns
1 grid 0 16.8 16 4.2/.9 | l8
1 sum 1 + 3 × 4 = 13 and 2^3 = 8
1 says Three checks give only 8 patterns. Five cases stay without a pattern of their own.
2 card 0 25 needed: 2 × 2 = 4
2 card 44 25 there are: 3
2 sum n − k = 3 and 2 × (d − 1) = 4
2 says The second limit asks for at least 4 checks, and there is room for only 3. This also rules out codes in which cases share a pattern.
A note Both say no
A sum 13 > 8 and 3 < 4
A says The first proof has a loophole for degenerate codes, and the second one has none.
cap Yellow tiles are cases and blue tiles are patterns.
:::

1. By (89) there are 1 + 3 × 4 = 13 cases, and three checks give 2^3 = 8 patterns.
2. By (94), n − k has to be at least 2 × (3 − 1) = 4, and here it is 4 − 1 = 3.

Answer: 13 cases do not fit into 8 patterns, and 3 is less than 4. The second argument holds for degenerate codes as well.

## Example 2 · A pattern read backwards

The four checks of the five-qubit code answer 1 0 0 1. Which error was it?

::: steps 39
0 strings#s 0 0 6/1 | XZZXI ; IXZZX ; XIXZZ ; ZXIXZ
0 word 48 1.6 differ
0 word 48 8.6 same
0 word 48 15.6 same
0 word 48 22.6 differ
0 sum pattern 1 0 0 1
0 says The first and the last check say "differ", the two in the middle say "same".
1 lit s y 2.4 3.4
1 word 0 30 qubit 4: X, Z, Z, X
1 sum column 4: X, Z, Z, X
1 says Look for a column where one letter clashes with the first and the last check only. Column 4 reads X, Z, Z, X.
2 lit s r 1.4 4.4
2 card 48 29.4 a Z clashes with X, X
2 sum Z₄: 1 0 0 1
2 says A Z at place 4 clashes with the two Xs and not with the two Zs. That is the pattern.
3 word 0 36 no other error has it
3 sum fifteen errors, fifteen patterns
3 says By (92) every pattern belongs to one error only, so you can stop here.
A note Z on qubit 4
A sum repair: Z on qubit 4
A says You find the same entry in the table of Step 4, in the row of qubit 4.
cap Each column belongs to one qubit.
:::

1. The pattern has a 1 for the first and the fourth check. Column 4 of the checks reads X, Z, Z, X.
2. A Z on qubit 4 clashes with the Xs in the first and the fourth check and agrees with the Zs in the other two. That gives 1 0 0 1.
3. By (92) no other single error has this pattern.

Answer: a Z error on qubit 4, and a Z gate on qubit 4 repairs it.

## Example 3 · The fifth check

Multiply the four checks of the five-qubit code and show that the result is the fifth one in the row, ZZXIX.

::: steps 38
0 strings#s 0 0 6/1 | XZZXI ; IXZZX ; XIXZZ ; ZXIXZ
0 sum XZZXI × IXZZX × XIXZZ × ZXIXZ = ?
0 says Multiply place by place, from top to bottom.
1 lit s y 1.1 3.1
1 word 48 1.6 place 1: X, X cancel
1 strings#t 0 32 6/1 | Z
1 sum X × I × X × Z = Z
1 says At place 1 the two Xs cancel, and the Z is left.
2 lit s y 2.2 4.2
2 word 48 7.6 place 2: X, X cancel
2 strings 7 32 6/1 | Z
2 sum Z × X × I × X = Z
2 says At place 2 it is the same with the Xs of the second and the fourth row.
3 lit s r 1.3 2.3 2.4 3.4 3.5 4.5
3 word 48 13.6 places 3, 4, 5:
3 word 48 17.6 Z, Z cancel
3 strings 14 32 6/1 | XIX
3 sum X, then X × Z × Z × X = I, then X
3 says At places 3, 4 and 5 two Zs cancel. At place 4 the two Xs cancel as well.
A note Nothing new
A sum ZZXIX
A says So moving the last check along once more gives a check that the code already has. The five rows form a closed ring.
cap The bottom row is the product of the four rows above it.
:::

1. Place 1: X × I × X × Z = Z, because X × X = I.
2. Place 2: Z × X × I × X = Z.
3. Place 3: Z × Z × X × I = X. Place 4: X × Z × Z × X = I. Place 5: I × X × Z × Z = X.

Answer: ZZXIX. It is the check ZXIXZ moved one place to the right, so all five moved forms belong to the code, and four of them are independent.

## Example 4 · Two stored qubits

You want to store two qubits with distance 3. How many qubits do you need at least?

::: steps 34
0 word 0 2 6 qubits: 19 cases
0 grid 0 6 32 2/.5 | y19
0 sum 1 + 3 × n ≤ 2^(n − 2)
0 says Two qubits are stored, so there are n − 2 checks. With six qubits there are 19 cases.
1 grid 0 10 32 2/.5 | l16
1 card 56 1.4 16 patterns: no
1 sum n = 6: 19 > 16
1 says Four checks give 16 patterns, three too few.
2 word 0 16.4 7 qubits: 22 cases
2 grid 0 20.4 32 2/.5 | y22
2 grid 0 24.4 32 2/.5 | l32
2 card 56 15.8 32 patterns: fits
2 sum n = 7: 22 ≤ 32
2 says With seven qubits the count works out, with ten patterns to spare.
3 word 0 30.4 known best: 8 qubits
3 sum known: n = 8 with k = 3
3 says The count is only a limit. By the tables of the best codes seven qubits do not manage it, and eight do, even with three stored qubits.
A note A limit is no recipe
A sum at least 7 by counting, 8 in reality
A says For five qubits the count and the truth agree. That does not happen often.
cap Yellow tiles are cases and blue tiles are patterns.
:::

1. With n = 6 there are 1 + 18 = 19 cases and 2^4 = 16 patterns. That is too few.
2. With n = 7 there are 1 + 21 = 22 cases and 2^5 = 32 patterns. The count allows it.
3. The tables of the best known codes list distance 2 for n = 7, k = 2. With n = 8 there is a code with distance 3 that stores even three qubits.

Answer: the count says at least 7, and in fact you need 8.

## Example 5 · What a hundred qubits can do

You have 100 qubits and want distance 5. How many stored qubits does (95) promise?

::: steps 30
0 word 0 1.6 1 letter
0 word 0 7.6 2 letters
0 word 0 13.6 3 letters
0 word 0 19.6 4 letters
0 sum N = ?
0 says Count all strings with one to four letters. All the rest are Is.
1 card 26 1 300
1 card 26 7 44,550
1 sum 3 × 100 = 300 and 9 × 4,950 = 44,550
1 says One letter has 100 places and 3 kinds. Two letters have 4,950 pairs of places and 9 fillings.
2 card 26 13 4,365,900
2 card 26 19 317,619,225
2 sum 27 × 161,700 and 81 × 3,921,225
2 says With three and four letters the numbers grow quickly. The last one decides.
3 word 0 27 together
3 card 26 26.4 322,029,975
3 sum 300 + 44,550 + 4,365,900 + 317,619,225 = 322,029,975
3 says That is less than 2 multiplied by itself 29 times, which is about 537 million.
4 card 64 26.4 28.3 checks
4 sum log₂ 322,029,975 = 28.3
4 says You need at least as many patterns of answers as there are short strings. That takes 28.3 checks, so 29.
A note 71 stored
A sum k = 100 − 29 = 71
A says A code with 100 qubits exists that stores 71 and repairs any two errors.
cap The number of short strings that must not do unnoticed damage.
:::

1. Strings with one letter: 3 × 100 = 300. With two letters: 9 × C(100, 2) = 9 × 4,950 = 44,550.
2. With three letters: 27 × C(100, 3) = 27 × 161,700 = 4,365,900. With four letters: 81 × C(100, 4) = 81 × 3,921,225 = 317,619,225.
3. Together that is N = 322,029,975.
4. log₂ 322,029,975 = 28.3, so n − k = 29 is enough.

Answer: k = 100 − 29 = 71 stored qubits with distance 5.
