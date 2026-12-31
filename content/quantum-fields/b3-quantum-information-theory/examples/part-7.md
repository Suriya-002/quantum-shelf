---
title: Sending information: no cloning, Holevo's bound, dense coding, teleportation, compression and capacities
---

## Example 1 · Letters that arrive already noisy

You send 0 or 1 with even odds, and each qubit goes through a bit flip channel with f = 0.1 before your friend reads it. You want Holevo's bound and what a reading along Z gets.

::: steps 63
0-0 tab 11.4 4.3 [[1, 0; 0, 0]] | you send 0
0-0 tab 36.9 4.3 [[0, 0; 0, 1]] | you send 1
0 sum the bound = ?, a reading along Z = ?
0 says You send 0 or 1 with even odds. On the way each qubit is flipped one time in ten.
1 eq ~43.4 4.3 [[0.9, 0; 0, 0.1]]"0 arrives" + [[0.1, 0; 0, 0.9]]"1 arrives" = [[0.5, 0; 0, 0.5]]"the average"@2
1.1 bar 0 22 86.8 | doubt inside each letter | 0.469 k
1 sum h(0.9) = 0.469
1 says The letters arrive as these two tables. Even if your friend knew which letter you sent, 0.469 bits of doubt would be left.
2.1 bar 0 32.4 86.8 | doubt inside the average | 1 l 1
2 sum 0.5 × [[0.9, 0; 0, 0.1]] + 0.5 × [[0.1, 0; 0, 0.9]] = [[0.5, 0; 0, 0.5]]
2 says The average of the two is the centre of the ball, with 1 full bit of doubt.
3 bar 0 42.8 86.8 | Holevo's bound | 0.469 _ - ; 0.531 g
3 sum 1 − 0.5 × 0.469 − 0.5 × 0.469 = 0.531
3 says The doubt inside the letters says nothing about your choice, so it is taken off. What is left is the bound, 0.531 bits.
4 bar 0 53.2 86.8 | what a reading along Z gets | 0.469 _ - ; 0.531 g
4 sum 1 − h(0.1) = 0.531
4 says A plain reading along Z is the bit flip line of page A4, and it gets the same 0.531 bits.
A note The bound is reached
A sum 0.531 bits both ways
A says Both tables have the same special directions. In that case a plain reading takes out everything there is.
cap The dashed pieces stand for the 0.469 bits of doubt that the noise puts into every letter.
:::

1. The two tables that arrive are [[0.9, 0; 0, 0.1]] and [[0.1, 0; 0, 0.9]], each with the entropy h(0.9) = 0.469.
2. The average table is 0.5 × [[0.9, 0; 0, 0.1]] + 0.5 × [[0.1, 0; 0, 0.9]] = [[0.5, 0; 0, 0.5]], with the entropy 1.
3. By (71), χ = 1 − 0.5 × 0.469 − 0.5 × 0.469 = 0.531 bits.
4. A reading along Z turns this into the bit flip line of page A4, which carries 1 − h(0.1) = 0.531 bits.

Answer: 0.531 bits both ways. When all the tables have the same special directions, the bound is reached by a plain reading, and nothing quantum is left in the problem.

## Example 2 · Sending plus more often than 0

You send 0 one time in four and plus three times in four. You want the cap on what your friend can learn.

::: steps 41
0 ball 17 20 15.5
0 arrow 0 1 y
0 arrow 1 0 l
0 sum How much can your friend learn at most?
0 says You send 0, the yellow arrow, one time in four and plus, the blue one, three times in four.
1 seg 0 1 1 0 r
1 sum χ = S(ρ)
1 says Both letters are pure, so there is no doubt inside them and nothing to take off. The bound is the entropy of the mixture.
2 arrow 0.75 0.25
2.1 bar 42 2 44.8 | your friend learns at most | 0.484 g
2 sum S(ρ) = 0.484
2 says The mixture is the white arrow, three quarters of the way along the line. Its entropy is 0.484 bits.
3 bar 42 13 44.8 | what your choice holds | 0.811 k
3 sum h(0.75) = 0.811
3 says Your own choice holds 0.811 bits. The rest is out of his reach, because the two letters overlap.
A tip 0.5 0.5 r
A bar 42 24 44.8 | at most, with even odds | 0.601 g
A note At most 0.484 bits
A sum 0.484 with your odds, 0.601 with even odds
A says With even odds the mixture lies at the red dot, deeper inside the ball, and the bound is 0.601 bits. For these two states even odds are the better choice.
cap The mixture of the two letters always lies on the red line. The deeper it lies in the ball, the more bits the letters can carry.
:::

1. Both states are pure, so χ = S(ρ).
2. Worked example 1 of part 2 found S(ρ) = 0.484 bits for this device.
3. The choice itself holds h(0.75) = 0.811 bits.

Answer: at most 0.484 bits per qubit. With even odds the cap was 0.601, so for these two states even odds are the better choice.

## Example 3 · Teleporting a state with numbers

You teleport the qubit [[0.6; 0.8]] and get state 2 in your joint reading. You want to know what your friend holds before and after your call.

::: steps 63
0 who 0 1.6 10 you-phone
0 who 76.8 1.6 10 friend-phone
0 tab 13 5.4 [[0.6; 0.8]] | your qubit
0 sum What does your friend hold?
0 says You teleport this qubit. Your joint reading gives state 2.
1 tab#h 62 5.4 [[0.8; 0.6]] | his qubit
1 card ~43.4 10 state 2
1 sum [[β; α]] = [[0.8; 0.6]]
1 says For state 2 your friend's qubit holds your two numbers with the places exchanged.
2 tab#a 0 27.4 [[0.6; 0.8]] | 1/4
2.1 tab#b 14 27.4 [[0.8; 0.6]] | 1/4
2.2 tab#c 28 27.4 [[0.6; −0.8]] | 1/4
2.3 tab#d 44 27.4 [[−0.8; 0.6]] | 1/4
2 sum four columns, each with chance 1/4
2 says He does not know that yet. For all he can say, it is one of these four columns.
3 tab 66 27.4 [[0.5, 0; 0, 0.5]] | the average
3 sum the average of the four tables is [[0.5, 0; 0, 0.5]]
3 says The average of the four tables is the centre of the ball. Before the call his qubit tells him nothing.
4 card ~43.4 16 "It was 2"
4.1 eq ~43.4 48.8 [[0, 1; 1, 0]]"X" × [[0.8; 0.6]]"his" = [[0.6; 0.8]]#r"after X"
4 sum [[0, 1; 1, 0]] × [[0.8; 0.6]] = [[0.6; 0.8]]
4 says Now you call him and say that it was 2. He applies X, and X swaps the two numbers back.
A lit r
A note Your state, in his hands
A sum before: the centre of the ball, after: [[0.6; 0.8]]
A says The two bits of your call say which gate to use. They say nothing about 0.6 and 0.8.
cap The four columns in the middle are the ones your friend may hold before the call. The bottom row is what he does after it.
:::

1. By the table of Step 5 his qubit is [[β; α]] = [[0.8; 0.6]].
2. Before the call he does not know that. All he can say is that he holds [[0.6; 0.8]], [[0.8; 0.6]], [[0.6; −0.8]] or [[−0.8; 0.6]], each with chance 1/4.
3. The four tables are [[0.36, 0.48; 0.48, 0.64]], [[0.64, 0.48; 0.48, 0.36]], [[0.36, −0.48; −0.48, 0.64]] and [[0.64, −0.48; −0.48, 0.36]]. Their average is [[0.5, 0; 0, 0.5]].
4. After the call he applies X: [[0, 1; 1, 0]] × [[0.8; 0.6]] = [[0.6; 0.8]].

Answer: before the call he holds the centre of the ball, and after it he holds your state. The two bits you phoned him say which gate to use, and they say nothing about 0.6 and 0.8.

## Example 4 · A fibre that loses one photon in five

Your fibre loses one photon in five, and your friend sees which ones are missing. You want the bits and the qubits it carries, and what happens when you put two such fibres in a row.

::: steps 62
0-0 grid 1 5 10 2/.3 | l100
0 word 0 0 one fibre
0 sum How many bits and qubits get through?
0 says You send a hundred photons into a fibre that loses one in five. Your friend sees which ones are missing.
1 grid 1 5 10 2/.3 | l80 _20
1.1 cols 2 35 20.7 20 | 0.8 y 0.8 / bits ; 0.6 b 0.6 / qubits
1 sum 1 − 0.2 = 0.8 and 1 − 2 × 0.2 = 0.6
1 says Eighty of a hundred arrive. That is 0.8 bits for each photon, and for qubits the loss counts twice, so 0.6.
2 word 31 0 two in a row
2 grid 32 5 10 2/.3 | l64 _36
2 sum 0.8 × 0.8 = 0.64 and 1 − 0.64 = 0.36
2 says Put a second fibre behind the first one. Of a hundred photons 64 come through both.
3 cols 33 35 20.7 20 | 0.64 y 0.64 / bits ; 0.28 b 0.28 / qubits
3 sum 1 − 0.36 = 0.64 and 1 − 2 × 0.36 = 0.28
3 says The bits go down to 0.64 for each photon, and the qubits go down to 0.28.
4 word 62 0 four in a row
4.1 grid 63 5 10 2/.3 | l41 _59
4.2 cols 64 35 20.7 20 | 0.4096 y 0.41 / bits ; 0 b 0 / qubits
4 sum 0.64 × 0.64 = 0.4096 and 1 − 0.4096 = 0.5904
4 says After four fibres about 41 of a hundred are left. More than half are lost, and then no qubits get through.
A note Qubits run out first
A sum qubits: 0.6, then 0.28, then 0
A says The bits only fall to 0.41 while the qubits fall to nothing. That is why a long quantum link needs stations in between.
cap Each square on top is a hundred photons, and the dark places are the lost ones. The columns below show what one photon carries.
:::

1. One fibre: 1 − 0.2 = 0.8 bits per photon and 1 − 0.4 = 0.6 qubits per photon, by (77).
2. Two fibres in a row: a photon survives with chance 0.8 × 0.8 = 0.64, so e = 0.36.
3. That gives 0.64 bits and 1 − 0.72 = 0.28 qubits per photon.
4. Four in a row: a photon survives with chance 0.64 × 0.64 = 0.4096, so e = 0.5904, which is above one half.

Answer: one fibre carries 0.6 qubits per photon, two in a row carry 0.28, and four in a row carry none, while the bits only fall to 0.41. This is why a long quantum link needs stations in between.

## Example 5 · A quiet depolarizing channel

A chip has depolarizing noise with q = 0.04. You want the three numbers of Step 8 for it.

::: steps 66
0-0 bar 0 17 82 | 1 y 1
0 sum qubits = ?, bits = ?, bits with shared pairs = ?
0 says A perfect pair starts out as one state with the chance 1. Half of it goes through a chip with depolarizing noise, q = 0.04.
1 bar 0 17 82 | 0.97 y ; 1.1:0.01 r - ; 1.2:0.01 r - ; 1.3:0.01 r -
1.1 word <86.8 23 0.01 each
1 sum 1 − 0.03 = 0.97
1 says The noise leaves 0.97 for the perfect pair, and the three other pair states get 0.01 each.
2 blocks 0 4 82 12.4/7 | 0.97 0.044 y 0.044 ; 0.01 6.644 r - ; 0.01 6.644 r 6.644 ; 0.01 6.644 r -
2 sum log₂ 1.03093 = 0.044 and log₂ 100 = 6.644
2 says The likely case removes 0.044 bits of doubt and each rare one 6.644.
3 bar 0 26 86.8/2 | doubt of the pair | 0.242 k
3 sum 0.97 × 0.044 + 0.03 × 6.644 = 0.0427 + 0.1993 = 0.242
3 says Weighed by their chances and added, they give 0.242 bits.
4 bar 0 36.4 86.8/2 | qubits, at least | 0.758 b ; 0.242 _ 0.242
4 sum 1 − 0.242 = 0.758
4 says Take that off one qubit, and at least 0.758 qubits get through per use.
5 bar 0 46.8 86.8/2 | bits | 0.859 y ; 0.141 _ -
5 sum h(0.02) = 0.141 and 1 − 0.141 = 0.859
5 says A bit is flipped with chance 0.02 only. That costs 0.141 bits and leaves 0.859.
6 bar 0 57.2 86.8/2 | bits with shared pairs | 1.758 g ; 0.242 _ 0.242
6 sum 2 − 0.242 = 1.758
6 says With shared pairs you start from 2 bits, and the noise takes the same 0.242.
A note 0.758, 0.859 or 1.758
A sum the noise costs 0.242 qubits or 0.141 bits
A says The same noise costs qubits about one and a half times as much as bits. Qubits suffer from phase flips as well.
cap The four long bars use one scale, on which the full width is 2. The dashed pieces are what the noise takes away.
:::

1. The four numbers λ of the pair are 1 − 0.03 = 0.97 and three times 0.01.
2. 1 ÷ 0.97 = 1.03093, and log₂ 1.03093 = 0.01323 ÷ 0.30103 = 0.044. log₂ 100 = 2 ÷ 0.30103 = 6.644.
3. S(A, B) = 0.97 × 0.044 + 0.03 × 6.644 = 0.0427 + 0.1993 = 0.242 bits.
4. Qubits: at least 1 − 0.242 = 0.758 per use.
5. Bits: the flip chance is 0.02. 1 ÷ 0.02 = 50, and log₂ 50 = 1.69897 ÷ 0.30103 = 5.644. 1 ÷ 0.98 = 1.02041, and log₂ 1.02041 = 0.00877 ÷ 0.30103 = 0.029. So h(0.02) = 0.02 × 5.644 + 0.98 × 0.029 = 0.1129 + 0.0284 = 0.141, and the capacity is 1 − 0.141 = 0.859 bits.
6. Bits with shared pairs: 2 − 0.242 = 1.758.

Answer: at least 0.758 qubits, 0.859 bits, or 1.758 bits with shared pairs. The same noise costs qubits about one and a half times as much as bits, because qubits suffer from phase flips as well.
