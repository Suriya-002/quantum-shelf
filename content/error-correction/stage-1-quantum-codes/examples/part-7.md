---
title: Clifford gates: following letters in place of numbers
---

## Example 1 · Three qubits in a row

Three qubits start in 0. Then come an H on qubit 1, a CNOT from qubit 1 to qubit 2 and a CNOT from qubit 2 to qubit 3. What are the checks of the state?

::: steps 29
0 wires 11 6 36 10 5 | 1 ; 2 ; 3
0-0 strings#a 58 1 6.4/1 | ZII ; IZI ; IIZ
0 sum ZII, IZI, IIZ
0 says Each qubit in 0 has one check, a Z on that qubit.
1 gate 1 1 H
1-1 strings#b 58 1 6.4/1 | XII ; IZI ; IIZ
1-1 lit b y 1.1
1 sum H on qubit 1: Z → X
1 says The H gate turns the Z on qubit 1 into an X.
2 cnot 2.4 1 2
2-2 strings#c 58 1 6.4/1 | XXI ; ZZI ; IIZ
2-2 lit c y 1.2 2.1
2 sum CNOT 1 to 2: XII → XXI, IZI → ZZI
2 says The X moves forward to qubit 2, and the Z of the second row moves back to qubit 1.
3 cnot 3.8 2 3
3 strings#d 58 1 6.4/1 | XXX ; ZZI ; IZZ
3-3 lit d y 1.3 3.2
3 sum CNOT 2 to 3: XXI → XXX, IIZ → IZZ
3 says The X on qubit 2 moves on to qubit 3, and the Z on qubit 3 moves back to qubit 2.
A note The GHZ state
A sum XXX, ZZI, IZZ
A says These are the checks of example 3 in part 6, so the circuit has made the GHZ state.
cap The circuit on the left, and the three rows of the list on the right.
:::

1. H on qubit 1 turns ZII into XII, by (65). The other two rows have nothing at qubit 1.
2. The CNOT from 1 to 2 turns XII into XXI and IZI into ZZI, by (67).
3. The CNOT from 2 to 3 turns XXI into XXX and IIZ into IZZ. For ZZI it has a Z on the dot, and that stays.

Answer: XXX, ZZI and IZZ, the checks of the GHZ state.

## Example 2 · Reading one qubit of three

Now somebody reads qubit 1 of the GHZ state along Z and gets a 1. What are the checks afterwards, and what will qubits 2 and 3 show?

::: steps 26
0-1 strings#a 7 1 6.4/1 | XXX ; ZZI ; IZZ
0 strings#q 44 1 6.4/1 | ZII
0 word 68 2.4 the reading
0 sum ZII against XXX, ZZI, IZZ
0 says The three checks of the state on the left, and the question on the right.
1 lit a r 1.1
1 lit q r 1.1
1 card 44 10 one clash: random
1 sum clashes: 1, 0, 0
1 says The question clashes with XXX at one place, so the answer was random. It came out as a 1.
2 strings#b 7 1 6.4/1 | ZII ; ZZI ; IZZ
2-2 lit b y 1
2 card 1 1.8 −
2 sum XXX is replaced by −ZII
2 says XXX is gone, and −ZII takes its place. The minus sign stands for the answer 1.
3 word 44 17.4 qubit 2: −ZII × ZZI
3 card 44 21.4 −IZI, so 1
3 sum −ZII × ZZI = −IZI
3 says Multiply the first two rows. That gives −IZI, so qubit 2 shows a 1 for certain, and with the third row so does qubit 3.
A note All three agree
A sum −ZII, ZZI, IZZ
A says The state is |111⟩. The rows say so without a single number.
cap A minus sign in front of a row means that the answer to it is −1.
:::

1. ZII clashes with XXX at place 1 and with the other two checks nowhere. One clash is odd, so the answer was random.
2. By (70), XXX is replaced by −ZII, with the minus sign because the answer was 1. ZZI and IZZ stay.
3. −ZII × ZZI = −IZI, so qubit 2 shows 1. Then −IZI × IZZ = −IIZ, so qubit 3 shows 1.

Answer: −ZII, ZZI and IZZ. Qubits 2 and 3 will both show 1.

## Example 3 · Three CNOTs trade two qubits

Three CNOTs follow each other, from qubit 1 to 2, from 2 to 1, and from 1 to 2 again. Show that they trade the two qubits.

::: steps 24
0 wires 13 6 44 14 5 | qubit 1 ; qubit 2
0 word 64 0 X on 1, Z on 1
0-0 strings#a 64 5 6.4/1 | XI ; ZI
0 sum XI → ? and ZI → ?
0 says Follow an X and a Z that start on qubit 1.
1 cnot 1 1 2
1-1 strings#b 64 5 6.4/1 | XX ; ZI
1-1 lit b y 1.2
1 sum first CNOT: XI → XX, ZI → ZI
1 says The X moves from the dot to the target. A Z on the dot stays.
2 cnot 3 2 1
2-2 strings#c 64 5 6.4/1 | IX ; ZZ
2-2 lit c y 1.1 2.2
2 sum second CNOT: XX → IX, ZI → ZZ
2 says Now the dot is on qubit 2. Its X is copied onto qubit 1 and cancels the X there. The Z on the target moves back to qubit 2.
3 cnot 5 1 2
3 strings#d 64 5 6.4/1 | IX ; IZ
3-3 lit d y 2.1
3 sum third CNOT: IX → IX, ZZ → IZ
3 says The X is on the target and stays. The Z on the target moves back to qubit 1 and cancels the Z there.
A note Swapped
A sum XI → IX and ZI → IZ
A says What was on qubit 1 is now on qubit 2. In the same way everything on qubit 2 has moved to qubit 1.
cap Two equal letters on one qubit cancel, because X × X = I and Z × Z = I.
:::

1. The first CNOT has its dot on qubit 1. By (67), XI becomes XX and ZI stays.
2. The second one has its dot on qubit 2. The X on qubit 2 gives another X on qubit 1, so XX becomes IX. The Z on qubit 1 is on the target now, so ZI becomes ZZ.
3. The third one is like the first. IX stays, and in ZZ the Z on the target gives another Z on qubit 1, so ZZ becomes IZ.

Answer: an X on qubit 1 ends as an X on qubit 2, and a Z ends as a Z on qubit 2. Since every state is described by such letters, the two qubits have been traded.

## Example 4 · S and H in turn

What does an S gate followed by an H gate do to X, to Y and to Z? How often do you have to repeat the pair until every letter is back?

::: steps 33
0 word 0 1.4 start
0 strings#a 26 0 6.4/3 | XYZ
0 sum S first, then H
0 says Follow all three letters through the two gates.
1 word 0 10.6 after S
1 strings#b 26 9.4 6.4/3 | YXZ
1 card 62 10 Y → −X
1 sum X → Y, Y → −X, Z → Z
1 says The S gate trades X and Y and puts a minus sign on one of them. Z stays.
2 word 0 20 after H
2 strings#c 26 18.8 6.4/3 | YZX
2 card 62 19.4 − − +
2 sum Y → −Y, −X → −Z, Z → X
2 says Then H turns Y into −Y, X into Z, and Z into X.
3 word 0 28.6 X → −Y → Z → X
3 sum X → −Y, Y → −Z, Z → X
3 says Repeat the pair. X goes to −Y, −Y goes to Z, and Z goes to X, so after three rounds X is back.
A note Three rounds
A sum after three rounds every letter is back
A says On the ball of states this pair of gates is a turn by a third of a full turn around a slanted axis.
cap Each column follows one letter from top to bottom.
:::

1. By (66), S gives X → Y, Y → −X and Z → Z.
2. By (65), H then gives Y → −Y, −X → −Z and Z → X.
3. Together that is X → −Y, Y → −Z and Z → X. Starting from X you get −Y, then −(−Z) = Z, then X.

Answer: X → −Y, Y → −Z, Z → X. After three rounds every letter is back where it was.

## Example 5 · What fits on a laptop

A program has 50 qubits, many Clifford gates and 30 T gates. Compare the memory for the list of letters without the T gates, the number of strings with the T gates, and the list of all numbers.

::: steps 34
0 word 0 1 letters, Clifford only
0 word 0 11 with 30 T gates
0 word 0 21 all the numbers
0 sum 50 qubits
0 says Three ways to follow the same program on an ordinary computer.
1 card 42 0.4 5,050 bits
1 sum 50 × 101 = 5,050
1 says Without T gates 50 rows with 101 bits each are enough. That is less than a page of text.
2 card 42 10.4 up to 10^9 strings
2 sum 2^30 = 1,073,741,824
2 says Each T gate can double the number of strings. Thirty of them make about a billion.
3 card 42 20.4 10^15 numbers
3 sum 2^50 = 1.13 × 10^15
3 says The full list has a million times more entries than that.
A word 0 30 A few T gates more, and it is hopeless again.
A note T gates cost
A sum 5,050 bits, 10^9 strings, 10^15 numbers
A says With 30 T gates a large laptop can still do it. With 50 it would be as hard as the full list.
cap Clifford gates are free here, and every T gate doubles the work.
:::

1. By (71) the list of letters takes 50 × 101 = 5,050 bits.
2. By (73), 30 T gates lead to at most 2^30 = 1,073,741,824 strings for a check.
3. The list of all numbers has 2^50 = 1.13 × 10^15 entries.

Answer: 5,050 bits without T gates, up to about a billion strings with them, and about 10^15 numbers for the full list.
