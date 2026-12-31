---
title: Stabilizers: a code written as rows of letters
---

## Example 1 · Which checks go together?

Look at three pairs of strings on four qubits. The first pair is XXII and ZZII, the second is XXII and IZZI, and the third is XYZI and ZYXI. Which pairs could be checks of the same code?

::: steps 45
0 strings#a 0 0 5.4/.8 | XXII ; ZZII
0 strings#b 0 15 5.4/.8 | XXII ; IZZI
0 strings#c 0 30 5.4/.8 | XYZI ; ZYXI
0 sum even or odd?
0 says Three pairs of strings, one under the other. Compare the letters place by place.
1 lit a r 1.1 2.1 1.2 2.2
1 card 32 4.4 2 clashes: yes
1 sum first pair: 1 + 1 = 2
1 says At places 1 and 2 an X meets a Z. Two clashes, so these two go together.
2 lit b r 1.2 2.2
2 card 32 19.4 1 clash: no
2 sum second pair: 1
2 says Only at place 2 do two different letters meet. One clash is odd, so no state has a certain answer for both.
3 lit c r 1.1 2.1 1.3 2.3
3 card 32 34.4 2 clashes: yes
3 sum third pair: 1 + 0 + 1 = 2
3 says Places 1 and 3 clash. At place 2 a Y meets a Y, and equal letters do not clash.
A note Count, then even or odd
A sum yes, no, yes
A says An I never clashes with anything, so the last place does not matter in any of the pairs.
cap Dashed frames mark the clashes.
:::

1. XXII and ZZII clash at places 1 and 2. That is 1 + 1 = 2, an even number.
2. XXII and IZZI clash at place 2 only. That is 1, an odd number.
3. XYZI and ZYXI clash at places 1 and 3. At place 2 the letters are equal. That is 2, an even number.

Answer: the first and the third pair go together, by (54), and the second pair does not.

## Example 2 · Four qubits, two checks

A code on four qubits has the checks XXXX and ZZZZ. How many qubits does it store, and what are the X and the Z of the first stored qubit?

::: steps 39
0 word 0 1.4 checks
0 strings#s 19 0 5.6/.9 | XXXX ; ZZZZ
0 sum k = ?
0 says The two checks clash at four places, so they go together.
1 word 50 1.4 4 − 2 = 2 stored
1 sum k = 4 − 2 = 2
1 says Neither is a product of the other, so there are two independent checks, and two qubits are stored.
2 word 0 17.4 stored X
2 strings#x 19 16 5.6/.9 | XXII
2-2 lit s r 2.1 2.2
2 card 50 16.6 passes both
2 sum XXII against ZZZZ: 2 clashes
2 says XXII clashes twice with ZZZZ and never with XXXX. It passes and is no check, so it does something to a stored qubit.
3 word 0 25.4 stored Z
3 strings#z 19 24 5.6/.9 | ZIZI
3-3 lit s r 1.1 1.3
3 card 50 24.6 passes both
3 sum ZIZI against XXXX: 2 clashes
3 says ZIZI clashes twice with XXXX and never with ZZZZ, so it passes as well.
4 lit x y 1.1
4 lit z y 1.1
4 card 0 34.4 one clash with each other
4 sum XXII against ZIZI: 1 clash
4 says With each other they clash at place 1 only. That is odd, as it has to be for an X and a Z of the same qubit.
A note Distance 2
A sum k = 2, X = XXII, Z = ZIZI
A says These strings have two letters, and no single letter passes both checks. So the distance is 2.
cap The second stored qubit has X = XIXI and Z = ZZII.
:::

1. The checks are independent, so by (56) k = 4 − 2 = 2.
2. XXII clashes with ZZZZ at two places and with XXXX nowhere. It passes both checks and is not a product of them.
3. ZIZI clashes with XXXX at two places and with ZZZZ nowhere. It passes as well.
4. XXII and ZIZI clash at place 1 only, which is odd, so by (60) they can be the X and the Z of the first stored qubit.

Answer: two qubits are stored. The first one has X = XXII and Z = ZIZI, and the second one can be given X = XIXI and Z = ZZII.

## Example 3 · A single state as a code

Three qubits have the checks XXX, ZZI and IZZ. How much room do they leave, and what is in it?

::: steps 40
0 word 0 1.2 checks
0 strings 19 0 5.4/.8 | XXX ; ZZI ; IZZ
0 sum k = ?
0 says Three checks on three qubits. XXX clashes twice with each of the other two.
1 word 46 1.2 3 − 3 = 0 stored
1 sum k = 3 − 3 = 0
1 says No qubit is stored, so the room has a single state in it. The checks describe that state completely.
2 word 0 21.2 labels allowed
2 strings 25 20 5.4/.8 | 000 ; 111
2 sum ZZI and IZZ: all digits equal
2 says ZZI and IZZ allow only labels with three equal digits, which are 000 and 111.
3 word 0 35.4 numbers
3 card 25 34.6 0.7071 and 0.7071
3 sum XXX trades 000 and 111
3 says XXX trades the two labels and must leave the state alone, so both need the same number.
A note The GHZ state
A sum 0.7071 × |000⟩ + 0.7071 × |111⟩
A says Three short rows stand for a state with eight numbers. For a hundred qubits the rows would still be short.
cap A list of n independent checks on n qubits is a single state.
:::

1. The three checks are independent and go together, so k = 3 − 3 = 0, and the room has 2^0 = 1 state in it.
2. ZZI and IZZ give +1 only on labels with equal digits. These are |000⟩ and |111⟩.
3. XXX trades the two labels. The state stays the same only if both have the same number, so it is 0.7071 × |000⟩ + 0.7071 × |111⟩.

Answer: exactly one state, the GHZ state.

## Example 4 · Clashes by arithmetic

Write XZZXI and IXZZX as bits and find out with (63) whether they go together.

::: steps 28
0 strings#s 12 0 5.4/.8 | XZZXI
0 strings#t 54 0 5.4/.8 | IXZZX
0 sum x × z′ + z × x′ = ?
0 says Two checks of the five-qubit code, one on the left and one on the right.
1 word 0 9.6 x
1 word 0 16 z
1 strings#a 12 8.4 5.4/.8 | 10010 ; 01100
1 sum x = 1 0 0 1 0 and z = 0 1 1 0 0
1 says An X gives a 1 in the first row and a Z gives a 1 in the second row.
2 strings#b 54 8.4 5.4/.8 | 01001 ; 00110
2 sum x′ = 0 1 0 0 1 and z′ = 0 0 1 1 0
2 says The same for the second check.
3 lit a y 1.4
3 lit b y 2.4
3 card 12 23.4 x × z′ = 1
3 sum 0 + 0 + 0 + 1 + 0 = 1
3 says The first row on the left and the second row on the right are both 1 at place 4 only.
4 lit a r 2.2
4 lit b r 1.2
4 card 54 23.4 z × x′ = 1
4 sum 0 + 1 + 0 + 0 + 0 = 1
4 says The second row on the left and the first row on the right are both 1 at place 2 only.
A note Even
A sum 1 + 1 = 0
A says The sum is even, so the two checks go together. The two places are the two clashes that you also find by eye.
cap The upper row of bits stands for X and the lower one for Z.
:::

1. XZZXI has x = 1 0 0 1 0 and z = 0 1 1 0 0.
2. IXZZX has x′ = 0 1 0 0 1 and z′ = 0 0 1 1 0.
3. x × z′ is 1 at place 4 only, so it adds up to 1.
4. z × x′ is 1 at place 2 only, so it adds up to 1.

Answer: 1 + 1 = 0 by (T17), which is even, so the two checks go together.

## Example 5 · A check too many

Somebody gives you the checks ZZII, IZZI, IIZZ and ZIIZ on four qubits. How many qubits are stored?

::: steps 31
0 strings#s 0 0 5.4/.8 | ZZII ; IZZI ; IIZZ ; ZIIZ
0 sum k = 4 − 4 = 0?
0 says Four checks on four qubits. It looks as if nothing were stored.
1 lit s y 1.1 1.2 2.2 2.3 3.3 3.4
1 word 32 3 the first three
1 word 32 8 multiplied:
1 strings#t 60 4 5.4/.8 | ZIIZ
1 sum ZZII × IZZI × IIZZ = ZIIZ
1 says Multiply the first three. At place 2 and at place 3 two Zs meet and cancel.
2 lit t g 1
2 lit s g 4
2 word 32 19.6 nothing new
2 sum r = 3
2 says The product is the fourth check, so the fourth one says nothing new. There are three independent checks.
3 card 32 25.6 4 − 3 = 1 stored
3 sum k = 4 − 3 = 1
3 says One qubit is stored after all.
A note Count only new ones
A sum r = 3, so k = 1
A says The words are 0000 and 1111. It is the bit-flip code with four qubits.
cap A check that is a product of others does not halve the room again.
:::

1. Multiply the first three checks place by place: ZZII × IZZI × IIZZ = ZIIZ, because Z × Z = I at places 2 and 3.
2. So the fourth check is a product of the others, and only r = 3 of them are independent.
3. By (56), k = 4 − 3 = 1.

Answer: one qubit is stored, with the words |0000⟩ and |1111⟩.
