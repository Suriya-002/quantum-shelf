---
title: CSS codes: two ordinary tables make a quantum code
---

## Example 1 · A Y error in Steane's code

Qubit 5 of Steane's code has a Y error. Work out both syndromes and the repair.

::: steps 42.5
0 venn#v 0 0 .7
0 qubit c1 4
0 qubit m1 6
0 qubit m2 5
0 qubit m3 3
0 qubit m4 7
0 qubit c2 2
0 qubit c3 1
0-2 fault m2 Y
0 sum Y = i × X × Z
0 says Seven qubits in three circles. The Y counts as an X and as a Z.
1 lit v r 1 3
1 word 50 2 Z checks, for the X part
1 strings 50 6.4 6/1 | 101
1 sum fifth column: 1 0 1 = 4 + 1 = 5
1 says The Z checks see the X part. The circles of the rows 4 and 1 are odd, and 4 + 1 is 5.
2 lit v r 1 3
2 word 50 17 X checks, for the Z part
2 strings 50 21.4 6/1 | 101
2 sum fifth column: 1 0 1 = 4 + 1 = 5
2 says The X checks see the Z part. They have the same rows, so they give the same answers.
3 fault m2 Y g
3 card 50 32 X and Z on qubit 5
3 sum X₅ × Z₅
3 says Each half of the syndrome asks for its own gate, both on qubit 5.
A note Found twice
A sum 1 0 1 and 1 0 1, repair X₅ and Z₅
A says The two repairs together are a Y, so the error is undone.
cap A dashed circle holds an odd number of errors.
:::

1. The X part is e = 0 0 0 0 1 0 0. By (79) the Z checks give the fifth column of the table, 1 0 1, which is 4 + 1 = 5.
2. The Z part is f = 0 0 0 0 1 0 0. The X checks have the same table and give 1 0 1 as well.
3. The first syndrome asks for an X on qubit 5 and the second one for a Z on qubit 5.

Answer: both syndromes are 1 0 1, and X₅ and Z₅ repair the error.

## Example 2 · Two errors in one round

In the same round qubit 3 has an X error and qubit 6 has a Z error. Can Steane's code repair both?

::: steps 32
0 strings#s 30 0 5/.9 | 0001111 ; 0110011 ; 1010101
0 word 0 1 checks on 4 5 6 7
0 word 0 6.9 checks on 2 3 6 7
0 word 0 12.8 checks on 1 3 5 7
0 sum X₃ and Z₆
0 says Two errors on two different qubits. One is an X and the other is a Z.
1 lit s y 1.3 2.3 3.3
1 word 0 21.4 Z checks:
1 strings 30 20.4 5/.9 | 011
1 sum third column: 0 1 1 = 2 + 1 = 3
1 says The Z checks see only the X error. The third column says 0, 1, 1, which is 3.
2 lit s r 1.6 2.6 3.6
2 word 0 28.4 X checks:
2 strings 30 27.4 5/.9 | 110
2 sum sixth column: 1 1 0 = 4 + 2 = 6
2 says The X checks see only the Z error. The sixth column says 1, 1, 0, which is 6.
3 card 52 20.8 X on qubit 3
3 card 52 27.8 Z on qubit 6
3 sum X₃ and Z₆
3 says Each syndrome names its own qubit, and the two repairs do not get in each other's way.
A note Both repaired
A sum yes
A says Distance 3 promises one repair. A CSS code does better when the two errors are of different kinds.
cap Yellow belongs to the X error and red to the Z error.
:::

1. For the X error e has its 1 at place 3. The Z checks give the third column, 0 1 1, which is 2 + 1 = 3.
2. For the Z error f has its 1 at place 6. The X checks give the sixth column, 1 1 0, which is 4 + 2 = 6.
3. The repairs are X on qubit 3 and Z on qubit 6.

Answer: yes. The two syndromes 0 1 1 and 1 1 0 are independent of each other.

## Example 3 · Two X errors fool it

Qubits 1 and 2 both have an X error. What does the code do, and what happens to the stored qubit?

::: steps 42.5
0 venn#v 0 0 .7
0 qubit c1 4
0 qubit m1 6
0 qubit m2 5
0 qubit m3 3
0 qubit m4 7
0 qubit c2 2
0 qubit c3 1
0 fault c2 X
0 fault c3 X
0 sum X₁ × X₂
0 says Two errors of the same kind in one round.
1 lit v r 2 3
1 word 50 2 columns 1 and 2
1 strings 50 6.4 6/1 | 001 ; 010
1 sum 0 0 1 + 0 1 0 = 0 1 1
1 says Each error makes one circle odd. The answers are the sum of the two columns.
2 word 50 22 the sum
2 strings 50 26.4 6/1 | 011
2 sum 0 1 1 = 2 + 1 = 3
2 says The sum is the third column, so the code thinks that qubit 3 was hit.
3 fault m3 X
3 card 50 35 X on 1, 2 and 3
3 sum X₁ × X₂ × X₃
3 says The repair puts an X on qubit 3 as well. Now every circle is even again.
A note A stored X
A sum the stored qubit has had an X
A says By (83) an X on qubits 1, 2 and 3 is the stored X. The checks are content, and the stored qubit is wrong.
cap Three errors that make every circle even are a gate on the stored qubit.
:::

1. The error is e = 1 1 0 0 0 0 0. The Z checks give the sum of the first two columns, 0 0 1 + 0 1 0 = 0 1 1.
2. That is 2 + 1 = 3, so the code flips qubit 3.
3. Now qubits 1, 2 and 3 have an X, which is XXXIIII. By (83) that is the stored X.

Answer: the repair hits the wrong qubit and completes a stored X. This is one of the 21 pairs in (84).

## Example 4 · Two tables that do not fit

Somebody wants to use the table with the single row 1 1 1 1 for the Z checks and the table with the row 1 1 1 0 for the X checks, on four qubits. Is that a quantum code? What if the second row is 1 1 0 0?

::: steps 36
0 strings#a 0 0 6.4/1 | ZZZZ
0 strings#b 0 8.4 6.4/1 | XXXI
0 word 36 5 first try
0 sum common places: even or odd?
0 says Both rows as strings, one above the other.
1 lit a r 1.1 1.2 1.3
1 lit b r 1.1 1.2 1.3
1 card 58 4.4 3 clashes: no
1 sum 1 1 1 1 and 1 1 1 0 share 3 places
1 says They share three places. Three is odd, so no state has a certain answer for both.
2 strings#c 0 19 6.4/1 | ZZZZ ; XXII
2 word 36 24 second try
2 lit c y 1.1 1.2 2.1 2.2
2 card 58 23.4 2 clashes: yes
2 sum 1 1 1 1 and 1 1 0 0 share 2 places
2 says With the other row they share two places. That is even, so it works.
3 sum k = 4 − 1 − 1 = 2
3 says Two independent checks on four qubits leave room for two stored ones.
A note Count the common 1s
A sum no, and yes with k = 2
A says The second one is a code, though not a good one. A single Z on qubit 3 passes both checks, so its distance is 1.
cap A Z and an X at the same place are a clash.
:::

1. The rows 1 1 1 1 and 1 1 1 0 have three common 1s. By (77) the number has to be even, so this is no code.
2. The rows 1 1 1 1 and 1 1 0 0 have two common 1s, so these two checks go together.
3. By (78), k = 4 − 1 − 1 = 2.

Answer: the first pair does not work. The second pair gives a code with two stored qubits, but a Z on qubit 3 passes unnoticed, so its distance is 1.

## Example 5 · How often Steane's code fails

Each qubit has an X error with the chance 0.01 per round. How often do the X errors spoil the stored qubit?

::: steps 39
0 bar 0 0 86.8/0.012 | bare qubit | 0.01 r 0.01
0 sum P = ?
0 says A bare qubit has an X error once in a hundred rounds.
1 word 0 12 no error on seven qubits
1 card 56 11.4 0.93207
1 sum 0.99^7 = 0.93207
1 says In 93 rounds out of 100 none of the seven qubits is hit.
2 word 0 18.4 exactly one
2 card 56 17.8 0.06590
2 sum 7 × 0.01 × 0.99^6 = 0.06590
2 says In nearly 7 rounds there is one error, and the code repairs it.
3 bar 0 24 86.8/0.012 | stored qubit | 0.00203 g 0.00203
3 sum 1 − 0.93207 − 0.06590 = 0.00203
3 says The rest are rounds with two errors or more. Those are too many.
4 word 0 36 quick: 21 pairs
4 card 56 35.4 0.0021
4 sum 21 × 0.01^2 = 0.0021
4 says The quick estimate takes 21 pairs with 0.0001 each. It is slightly too large.
A note Five times better
A sum 0.00203
A says For the Z errors it is the same number once more.
cap Both bars have the same scale.
:::

1. No error on seven qubits has the chance 0.99^7 = 0.93207.
2. Exactly one error has the chance 7 × 0.01 × 0.99^6 = 0.06590.
3. By (84), P = 1 − 0.93207 − 0.06590 = 0.00203.
4. The quick estimate is 21 × 0.01^2 = 0.0021.

Answer: 0.00203, about five times rarer than the 0.01 of a bare qubit.
