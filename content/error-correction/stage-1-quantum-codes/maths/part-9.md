---
title: Five qubits, and the limits for every code
tools: 14
---

How small can a code be, and how much can a large one store? This part counts cases against patterns, builds the five-qubit code that fits the count exactly, proves a second limit from the rule against copying, and shows that good codes exist for every size. For the last two steps you need the entropy tool, tool 14, and a few facts from page B3.

## Step 1 · Counting cases

A code with n qubits and one stored qubit should repair any single error, and every case should have its own pattern of answers.

1. Each qubit can have an X, a Y or a Z, which makes 3 × n errors. With "nothing happened" there are 1 + 3 × n cases.
2. By (56) there are n − 1 independent checks, and they give 2^(n − 1) patterns.

> 1 + 3 × n ≤ 2^(n − 1) ……… (89)

| n | Cases | Patterns |
|---|---|---|
| 3 | 10 | 4 |
| 4 | 13 | 8 |
| 5 | 16 | 16 |
| 6 | 19 | 32 |
| 7 | 22 | 64 |

So five is the first number that works, and there it fits with nothing left over.

## Step 2 · The same count for larger codes

Now let the code store k qubits and repair up to t errors. By tool 2 there are C(n, j) ways to choose the j places that are hit and 3^j ways to fill them with letters.

> sum over j from 0 to t of 3^j × C(n, j) ≤ 2^(n − k) ……… (90)

This is the quantum Hamming bound. It assumes that every case needs a pattern of its own. In a degenerate code several cases may share one, so for those codes the count is no proof. Nobody has found a degenerate code that breaks it.

## Step 3 · The five-qubit code

These are its four checks. Each one is the one above it, moved one place to the right.

> XZZXI, IXZZX, XIXZZ, ZXIXZ ……… (91)

1. The first and the second clash at places 2 and 4, as example 4 of part 6 found.
2. The first and the third have the letters X X, Z I, Z X, X Z, I Z. They clash at places 3 and 4.
3. The first and the fourth have X Z, Z X, Z I, X X, I Z. They clash at places 1 and 2.
4. Every other pair is one of these three, moved along. So all pairs clash twice and go together.
5. If you move the fourth check along once more you get ZZXIX. Multiply the four checks and you get exactly that, so it is nothing new.

With four independent checks k = 5 − 4 = 1.

## Step 4 · All fifteen patterns

Go through the errors and count clashes with each of the four checks. An X on qubit 1 clashes only where a check has a Z or a Y at place 1, which is the fourth check. So its pattern is 0 0 0 1. In this way you get the whole table.

| Qubit | X | Z | Y |
|---|---|---|---|
| 1 | 0001 | 1010 | 1011 |
| 2 | 1000 | 0101 | 1101 |
| 3 | 1100 | 0010 | 1110 |
| 4 | 0110 | 1001 | 1111 |
| 5 | 0011 | 0100 | 0111 |

> fifteen errors, fifteen different patterns, and 0000 for nothing ……… (92)

The Y column is the sum of the other two, by (T17), because a Y is an X and a Z together.

::: story 45
0 strings#s 0 0 6/1 | XZZXI ; IXZZX ; XIXZZ ; ZXIXZ
0 word 48 0 an error on qubit 3
0 lit s y 1.3 2.3 3.3 4.3
0 says The four checks of the five-qubit code. For an error on qubit 3 only the third column matters. It says Z, Z, X, I.
1 word 48 6 X clashes with Z, Z
1 strings#x 48 10.4 6/1 | 1100
1 says An X clashes with the two Zs at the top and with nothing else, so its pattern is 1, 1, 0, 0.
2 word 48 19.4 Z clashes with X
2 strings#z 48 23.8 6/1 | 0010
2 says A Z clashes only with the X in the third row. Its pattern is 0, 0, 1, 0.
3 word 48 32.8 Y clashes with all
3 strings#y 48 37.2 6/1 | 1110
3 says A Y clashes with every letter except the I. Its pattern is the sum of the other two.
4 word 0 32.8 5 qubits × 3 letters
4 word 0 37.2 and nothing: 16
4 note Every pattern is used
4 says The other four qubits give twelve more patterns, all different. With 0, 0, 0, 0 for nothing, all sixteen are used.
cap In a pattern 1 stands for "differ", in the order of the four checks.
:::

## Step 5 · Its stored gates and its distance

Take X on all five qubits. Every check has two Zs, so XXXXX clashes with it twice and passes. ZZZZZ passes in the same way, because every check has two Xs. With each other they clash five times.

> stored X = XXXXX, stored Z = ZZZZZ ……… (93)

Multiply XXXXX by the first check, XZZXI. At places 1 and 4 two Xs cancel, at places 2 and 3 you get Ys, and at place 5 an X stays. The result is IYYIX, up to its sign, with three letters. By Step 4 every single error is noticed, and any two different single errors have different patterns, so no string with one or two letters passes the checks. So d = 3.

## Step 6 · A limit without a loophole

The next limit holds for degenerate codes as well. Let a code store k qubits in n and have distance d. Let the k stored qubits be halves of k perfect pairs whose other halves are kept safe by your friend. By page B3 the entropy of his halves is k.

1. Split the n qubits into three groups, A with d − 1 qubits, B with d − 1 qubits, and C with the rest, n − 2 × (d − 1).
2. By (50) the code can lose the group A. By (52) that means that A knows nothing about the stored qubits, so for your friend and A together the entropies add: S(friend, A) = k + S(A).
3. All parts together are in a pure state, and by page B3 the two sides of a pure state have the same entropy. So S(friend, A) = S(B, C).
4. The entropy of two parts is at most the sum: S(B, C) ≤ S(B) + S(C). Together: k + S(A) ≤ S(B) + S(C).
5. The group B can be lost too, so in the same way k + S(B) ≤ S(A) + S(C).
6. Add the two lines. S(A) and S(B) cancel, and 2 × k ≤ 2 × S(C) is left.
7. The entropy of C is at most the number of its qubits, so k ≤ n − 2 × (d − 1).

> n − k ≥ 2 × (d − 1) ……… (94)

This is the quantum Singleton bound. For k = 1 and d = 3 it says n ≥ 5, so no code of any kind does with four qubits. For the four-qubit code of part 6, with n = 4, k = 2 and d = 2, it says 2 ≥ 2, so that code sits on the limit too.

## Step 7 · Good codes exist

Now the other direction. Pick a stabilizer code with n and k at random, and ask how likely it is that some short string of letters does unnoticed damage.

1. A given code has 2^(n + k) − 2^(n − k) damaging strings, by (59).
2. There are 4^n − 1 strings that are not only Is. Clifford gates can turn any of them into any other, so in a random code each of them is damaging with the same chance. That chance is (2^(n + k) − 2^(n − k)) ÷ (4^n − 1), which is a little less than 2^(n + k) ÷ 4^n = 2^(k − n).
3. The number of strings with at least one and at most d − 1 letters is the sum of 3^j × C(n, j) for j from 1 to d − 1. Call it N.
4. By (T2) the chance that at least one of them is damaging is at most N × 2^(k − n).
5. If that is at most 1, the exact number is below 1, so some code has no such string, and that code has distance d or more.

> if the sum over j from 1 to d − 1 of 3^j × C(n, j) is at most 2^(n − k), a code with distance d exists ……… (95)

This is the quantum Gilbert-Varshamov bound. For n = 100 and d = 11 the sum is 1.06 × 10^18, and 2^60 = 1.15 × 10^18. So a code with 100 qubits, 40 stored ones and distance 11 exists. The proof does not tell you which one it is, only that it is there.

## Step 8 · Very long codes

Let the distance be a share δ of the length, d = δ × n, and let n grow. By (T23), C(n, δ × n) is about 2^(n × h(δ)), and 3^(δ × n) is 2^(n × δ × log₂ 3), with log₂ 3 = 1.585. In a long sum of this kind the last term decides. So the three limits become limits for the share k ÷ n.

> codes exist up to k ÷ n = 1 − h(δ) − 1.585 × δ ……… (96)

> no code goes above 1 − 2 × δ, and no non-degenerate one above 1 − h(δ ÷ 2) − 1.585 × δ ÷ 2 ……… (97)

| δ = d ÷ n | Exists, (96) | Count, (97) | Lost qubits, (97) |
|---|---|---|---|
| 0.05 | 0.634 | 0.792 | 0.9 |
| 0.10 | 0.373 | 0.634 | 0.8 |
| 0.15 | 0.152 | 0.497 | 0.7 |

The best possible value lies somewhere between the second column and the last one, and nobody knows yet where. But the second column alone is good news. A code can store more than a third of its qubits and still repair errors on one in twenty of them, however long it is. Stage 5 of the course looks for codes like that whose checks are small.
