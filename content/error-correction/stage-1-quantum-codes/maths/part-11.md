---
title: Spare qubits: the Bacon-Shor code
tools: 12
---

This part works out the code of lesson 16. Its checks touch six qubits each, and you never ask them directly. You ask small questions about two neighbours, although these do not go together, and put the answers together. The bookkeeping shows where the damage goes that these questions do, and what such a code is worth when it grows.

## Step 1 · Twelve small questions

Number the qubits of a square row by row: 1, 2, 3 in the first row, 4, 5, 6 in the second and 7, 8, 9 in the third. Ask upper and lower neighbours about their signs, and left and right neighbours about their digits.

> six X pairs: X₁X₄, X₂X₅, X₃X₆, X₄X₇, X₅X₈, X₆X₉, and six Z pairs: Z₁Z₂, Z₂Z₃, Z₄Z₅, Z₅Z₆, Z₇Z₈, Z₈Z₉ ……… (108)

An X pair stands in one column and a Z pair lies in one row, so they share one qubit or none. If they share one, that is a single clash, and by (T20) they do not go together. For example X₁X₄ and Z₁Z₂ share qubit 1. So by (54) these twelve cannot be the checks of a code.

## Step 2 · What goes together with all twelve

Look for strings that have an even number of clashes with every small question.

1. A string of Xs has to meet each Z pair at two places or at none. So of two neighbours in a row either both have an X or neither has one. That means every row is full of Xs or empty.
2. A string of Zs has to do the same with the X pairs. So every column is full of Zs or empty.

> together with all small questions: full rows of X and full columns of Z ……… (109)

## Step 3 · The four checks

Some of these strings are products of small questions and some are not. Every X pair puts two Xs into one column, so any product of X pairs has an even number of Xs in each column. If the rows are full or empty, that means an even number of full rows.

1. Rows 1 and 2 together: X₁X₄ × X₂X₅ × X₃X₆. Three small questions.
2. Rows 2 and 3 together: X₄X₇ × X₅X₈ × X₆X₉.
3. Columns 1 and 2 together: Z₁Z₂ × Z₄Z₅ × Z₇Z₈.
4. Columns 2 and 3 together: Z₂Z₃ × Z₅Z₆ × Z₈Z₉.

> four checks: XXXXXXIII, IIIXXXXXX, ZZIZZIZZI, IZZIZZIZZ ……… (110)

They are products of small questions, and they go together with all of them, so they go together with each other too. These are the checks of the code. Compare them with (28): the two X checks are those of Shor's code, and the six Z checks of Shor's code have been multiplied down to two.

## Step 4 · The stored qubit

A single full row of Xs also goes together with everything, and it is no product of small questions, because it has one X in each column. The same holds for a single full column of Zs. The row 1, 2, 3 and the column 1, 4, 7 share qubit 1 only, so they clash once.

> stored X = X₁X₂X₃, and stored Z = Z₁Z₄Z₇ ……… (111)

No small question clashes with either of them an odd number of times. So whatever the small questions do to the state, they leave the stored qubit alone.

## Step 5 · Where the rest goes

With 9 qubits and 4 checks (56) gives k = 5. One of the five is the stored qubit of Step 4. The other four are the places that the small questions disturb. Count them in a second way.

1. The twelve small questions are independent, because in each column the two X pairs are independent, and in each row the two Z pairs are.
2. Out of twelve independent strings you can form four that go together with all others, which are the checks. The other eight can be sorted into four pairs, each pair with one clash inside and none with the rest.
3. A pair of strings with one clash behaves like the X and the Z of a qubit, by (60). So these are the X and the Z of four spare qubits.

> 9 = 1 stored qubit + 4 spare qubits + 4 checks, and 12 = 4 + 2 × 4 ……… (112)

Textbooks call the spare ones gauge qubits, and the group made by the small questions the gauge group.

## Step 6 · A big answer out of small ones

Ask X₁X₄, X₂X₅ and X₃X₆ one after the other. They go together, because they are all made of Xs. Each answer is +1 or −1, and the product of the three operators is the first check.

> answer of the big check = product of the three small answers ……… (113)

If you have asked Z pairs before, each of the three answers is random by (70), because X₁X₄ clashes once with Z₁Z₂. But the product is an answer to a check, and the state of the code has a certain answer to that. So the three are random in such a way that their product is always the same.

::: story 45
0 disc 5 6 8 y 1
0 disc 20 6 8 y 2
0 disc 35 6 8 y 3
0 disc 5 22 8 y 4
0 disc 20 22 8 y 5
0 disc 35 22 8 y 6
0 disc 5 38 8 y 7
0 disc 20 38 8 y 8
0 disc 35 38 8 y 9
0 word 46 1 rows 1 and 2
0 says The square with nine qubits, with no error in it. You want to know the answer of the check on rows 1 and 2.
1-2 box 1 11 8 6 r −
1-2 box 16 11 8 6 r −
1-2 box 31 11 8 6 r +
1-2 card 46 6 − × − × + = +
1 says You ask the three X pairs between the two rows. The answers are random, here minus, minus and plus, and their product is plus.
2 box 9.5 3 6 6 b +
2 box 9.5 19 6 6 b −
2 box 9.5 35 6 6 b −
2 word 46 14.4 columns 1 and 2
2 card 46 19.4 + × − × − = +
2 says Then you ask the Z pairs between columns 1 and 2. They are random too, and their product is plus as well.
3 box 1 11 8 6 r +
3 box 16 11 8 6 r −
3 box 31 11 8 6 r −
3 card 46 6 + × − × − = +
3 says Ask the X pairs again. Now the answers are plus, minus and minus. Each one may have changed, because you asked the Z pairs in between.
4 word 46 28 always +
4 word 46 32 without an error
4 note The product stays
4 says The product is plus again. It belongs to a check, and only an error can change it.
cap Red boxes are answers of X pairs and blue boxes are answers of Z pairs.
:::

## Step 7 · One error

Let qubit 5 have an X error. It clashes with Zs only. ZZIZZIZZI has a Z at places 1, 2, 4, 5, 7 and 8, and IZZIZZIZZ at places 2, 3, 5, 6, 8 and 9. Place 5 is in both, so both answers change.

1. The two column checks compare columns 1 and 2, and columns 2 and 3. Both differ, so by the rule (13) it is column 2.
2. An X on qubit 2, 5 or 8 gives the same answers, so you do not learn the row.
3. Flip any qubit of column 2, for example qubit 2. Now there is an X on qubits 2 and 5, which is the X pair X₂X₅, one of the small questions. By Step 5 it only does something to the spare qubits.

> an X error is found by its column, and an X on any qubit of that column repairs it. A Z error is found by its row in the same way ……… (114)

## Step 8 · How often it fails

A column is wrong if it has an odd number of X errors, and with three qubits that has the chance q = 3 × p × (1 − p)^2 + p^3 from (21). The checks then hold a vote among the three columns.

> failure from X errors: 3 × q^2 − 2 × q^3 with q from (21), about 27 × p^2, and the same for Z errors ……… (115)

With p = 0.001 it is 0.0000268. Shor's code has the same number for one kind of error and a third of it for the other kind. So the Bacon-Shor code is a little worse in this count. It wins when the checks have errors too, because its helpers touch only two qubits each.

## Step 9 · Larger squares

Take L rows and L columns, with L odd.

1. There are L − 1 checks on neighbouring rows and L − 1 on neighbouring columns.
2. The stored X is a full row and the stored Z a full column, so the distance is L.
3. The rest is spare: L × L − 1 − 2 × (L − 1) = (L − 1) × (L − 1).

> L × L qubits = 1 stored + (L − 1)^2 spare + 2 × (L − 1) checks, distance L ……… (116)

For the failure you need the chance that an odd number of the L qubits in a column is flipped. That is the question of (19), with qubits in place of rounds.

> q = (1 − (1 − 2 × p)^L) ÷ 2, and then a vote among L columns, by (9) ……… (117)

| L | Column wrong, q | Failure, p = 0.01 |
|---|---|---|
| 1 | 0.01 | 0.01 |
| 3 | 0.0294 | 0.00254 |
| 5 | 0.0480 | 0.00103 |
| 9 | 0.0831 | 0.000376 |
| 13 | 0.115 | 0.000249 |
| 17 | 0.145 | 0.000231 |
| 21 | 0.173 | 0.000262 |
| 31 | 0.233 | 0.000563 |

Up to L = 17 a larger square is better, and then it gets worse. The reason is in the middle column. With more qubits in a column q creeps up toward one half, and by (8) a vote among bad witnesses does not help. For every p above 0 this happens at some size. So the code has a best size and no threshold, and for a smaller p the best size is larger.
