---
title: CSS codes: two ordinary tables make a quantum code
tools: 13
---

This part takes the check table of an ordinary code and turns it into the checks of a quantum code. It works out the condition that the two tables have to meet, counts the stored qubits, builds Steane's code from Hamming's table, and shows how an error is found and how often the code fails. At the end it does gates on the stored qubit without taking it out of the code.

## Step 1 · Two tables and one condition

Take an ordinary check table A and write each of its rows as a string with a Z at every 1 and an I at every 0. These checks look at digits, so they find X errors. Take a second table B and write its rows with X in place of Z. These checks look at signs and find Z errors.

1. Two Z strings never clash, and neither do two X strings.
2. A Z string and an X string clash at every place where both have a letter. That is every place where the row of A and the row of B both have a 1.
3. By (54) the number of clashes has to be even.

> every row of A and every row of B have an even number of common 1s ……… (77)

That is the only condition. In the language of tool 10, every row of A meets every row of B with the result 0. Textbooks write it as H_X × H_Z^T = 0, where the small T means that the second table is laid on its side.

## Step 2 · Counting

Let A have r_A independent rows and B have r_B. A Z string is never a product of X strings, so together they are r_A + r_B independent checks. Now use (56).

> k = n − r_A − r_B ……… (78)

## Step 3 · Each table looks after its own error

Split an error into the places where it has an X in it, written as a row of bits e, and the places where it has a Z in it, written as a row of bits f. A Y counts in both. By (63) a Z check gets its clashes only from the X part, and an X check only from the Z part.

> the Z checks give the syndrome A × e, and the X checks give the syndrome B × f ……… (79)

So you have two ordinary problems, one for each table, and you can use any method that was invented for ordinary codes. If A can repair t errors and B can too, the quantum code repairs up to t X errors and, independently, up to t Z errors.

## Step 4 · Steane's code

Take Hamming's table (T22) for both A and B. Its rows are 0 0 0 1 1 1 1, 0 1 1 0 0 1 1 and 1 0 1 0 1 0 1.

1. Each row has four 1s, so a row meets itself at four places. That is even.
2. The first two rows are both 1 at places 6 and 7. The first and the third meet at places 5 and 7, the second and the third at places 3 and 7. That is two each time, which is even.
3. The three rows are independent, because places 4, 2 and 1 each lie in one row only.

> Steane's code: Hamming's table for both kinds of checks, n = 7 and k = 7 − 3 − 3 = 1 ……… (80)

The six checks are IIIZZZZ, IZZIIZZ, ZIZIZIZ and IIIXXXX, IXXIIXX, XIXIXIX.

## Step 5 · Finding an error

Let qubit j have an X error. Then e has a single 1 at place j, and A × e is column j of the table. By tool 13 that column spells j in twos.

> read the three answers as a number in twos, and you have the place of the error ……… (81)

The Z checks do this for the X part and the X checks for the Z part.

::: story 46
0 word 0 1.4 places 4 5 6 7
0 word 0 8 places 2 3 6 7
0 word 0 14.6 places 1 3 5 7
0 strings#s 30 0 5.6/1 | 0001111 ; 0110011 ; 1010101
0 says Hamming's table. Each row is one check, and each column belongs to one of the seven qubits.
1 word 0 24.4 X on qubit 5
1 strings#e 30 23 5.6/1 | 0000100
1 lit s y 1.5 2.5 3.5
1 says An X error on qubit 5 is a row of bits with a single 1. It picks out the fifth column.
2 card 78 .8 1
2 card 78 7.4 0
2 card 78 14 1
2 says The first and the third row have a 1 in that column, so these two checks answer "differ".
3 word 0 34.4 1 0 1 in twos
3 card 30 33.6 4 + 0 + 1 = 5
3 says Read the three answers from top to bottom as 4, 2 and 1. That gives 5, the number of the qubit.
4 word 0 41 the same rows with X
4 word 50 41 find a Z error
4 note One table, two jobs
4 says Written with Xs, the same three rows find a Z error in the same way.
cap The columns of the table are the numbers 1 to 7 in twos.
:::

## Step 6 · The words

Which states does this code have? Build the word for a stored 0 from the label |0000000⟩.

1. The Z checks allow only labels whose digits meet each row of A with the result 0. |0000000⟩ does.
2. An X check adds its row to the label. A state is left alone by all X checks only if it contains every label that you can reach in this way, each with the same number.
3. By (55) there are 2^3 = 8 sums of the three rows, so there are 8 labels, and each has the number 1 ÷ √8 = 0.3536.

> stored 0 = 0.3536 × (|0000000⟩ + |0001111⟩ + |0110011⟩ + |0111100⟩ + |1010101⟩ + |1011010⟩ + |1100110⟩ + |1101001⟩) ……… (82)

All of these labels have an even number of 1s, none or four. For a stored 1 turn every digit over. The rows of A have four places each, so turning all digits over changes each count by an even number, and the Z checks still say "same". These eight labels have seven or three 1s.

## Step 7 · The gates on the stored qubit, and the distance

1. X on all seven qubits trades the two words. It clashes with each Z check at four places, so it passes.
2. Z on all seven gives a plus sign for an even number of 1s and a minus sign for an odd number. So it is +1 on the stored 0 and −1 on the stored 1, and it passes too.
3. The two clash with each other at seven places, which is odd, as (60) asks.
4. Multiply XXXXXXX by the check IIIXXXX. The result is XXXIIII, with only three letters.

> stored X = XXXXXXX, or shorter XXXIIII, and stored Z = ZZZZZZZ, or shorter ZZZIIII ……… (83)

No string with one or two letters does this job, because by tool 13 Hamming's code has distance 3. So d = 3, and the code repairs any single error.

## Step 8 · How often it fails

Look at the X errors alone. The code repairs none or one of them, so it fails with two or more.

> one kind of error: P = 1 − (1 − p)^7 − 7 × p × (1 − p)^6, about 21 × p^2 ……… (84)

The 21 comes from the C(7, 2) = 21 pairs. For the Z errors it is the same number once more.

| p | One kind of error | 21 × p^2 |
|---|---|---|
| 0.01 | 0.00203 | 0.0021 |
| 0.001 | 0.0000209 | 0.000021 |

Shor's code has about 9 × p^2 for the X errors and 27 × p^2 for the Z errors, which is 36 × p^2 in total. Steane's code has 42 × p^2 in total and needs two qubits less.

## Step 9 · Gates without unpacking

Do an H gate on every one of the seven qubits.

1. By (65) every Z check becomes the X check with the same places, and every X check becomes a Z check. The list as a whole stays the same, so you are still in the code.
2. The stored X, XXXXXXX, becomes ZZZZZZZ, the stored Z, and the other way round.

> H on all seven qubits is an H on the stored qubit ……… (85)

Now take two blocks and do a CNOT from each qubit of the first block to its partner in the second one. By (67) an X on the first block is copied to the second one, so the stored X of the first block becomes both stored Xs, and an X check of the first block becomes the product of two checks, which is a check again. For Z it is the same in the other direction.

> seven CNOTs between two blocks, pair by pair, are a CNOT between the stored qubits ……… (86)

For the S gate you have to look at signs. S on all seven turns XXXXXXX into YYYYYYY.

1. Each Y is i × X × Z. Seven of them give i^7 × XXXXXXX × ZZZZZZZ, and i^7 = −i.
2. The stored Y is i × (stored X) × (stored Z). So what you have is minus the stored Y.
3. By (66) an S gate would turn X into Y. This turns it into −Y, which is what S† does.

> S on all seven qubits is an S† on the stored qubit, and S† on all seven is an S ……… (87)

The X checks have four letters, so they become YYYY = i^4 × XXXX × ZZZZ, and i^4 = 1. That is a product of two checks, so the code stays the code. With these three gates you can do every Clifford gate on stored qubits, and no gate ever touches two qubits of the same block. For the T gate this does not work: T on all seven qubits takes you out of the code.

## Step 10 · Shor's code as a CSS code

Shor's six Z checks form a table with 9 columns and the rows 1 1 0 and 0 1 1 in each group. Its two X checks are the rows 1 1 1 1 1 1 0 0 0 and 0 0 0 1 1 1 1 1 1.

1. A Z row lies inside one group and has two 1s. An X row covers that group completely or not at all, so they meet at two places or at none. Condition (77) holds.
2. By (78), k = 9 − 6 − 2 = 1.

> Shor's code: r_A = 6, r_B = 2, k = 1 ……… (88)

So it is made of two different ordinary codes. For the X errors it uses three votes among three, and for the Z errors one vote among three groups.
