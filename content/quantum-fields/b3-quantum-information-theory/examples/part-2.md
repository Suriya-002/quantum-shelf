---
title: The entropy of a quantum state, and what two systems share
---

## Example 1 · A device with uneven odds

The device of worked example 3 in part 1 makes 0 one time in four and plus three times in four. You want the entropy of the qubit, and you want to compare it with what the device knows.

::: steps 61
0 ball 17 18.4 14.4
0 arrow 0.75 0.25
0 sum entropy of the qubit = ?
0 says The device makes 0 one time in four and plus three times in four. How much doubt does its qubit hold, and how much does the device know?
1 card ~17 35.8 length 0.7906
1 sum r = √0.625 = 0.7906
1 says The arrow is 0.7906 long and ends inside the ball, so the state is mixed.
2 bar 46 30.8 36 | 0.8953 y ; 0.1047 b -
2 word ~80.1 36.8 0.1047
2 sum (1 + 0.7906) ÷ 2 = 0.8953 and (1 − 0.7906) ÷ 2 = 0.1047
2 says The length gives the two numbers λ. Read along the arrow, and the first answer comes with the chance 0.8953 and the second with 0.1047.
3 blocks 46 4 36 26/3.5 | 0.8953 0.160 y 0.160 ; 0.1047 3.256 b 3.256
3 sum log₂ 1.11694 = 0.160 and log₂ 9.5511 = 3.256
3 says Each answer gets a block, as wide as its chance and as high as the doubt it removes. The likely answer removes 0.160 bits and the rare one 3.256.
4 bar 0 42 86.8 | what the qubit holds | 0.1432 y ; 0.3409 b ; A:0.327 _ 0.327 lost
4 sum 0.8953 × 0.160 + 0.1047 × 3.256 = 0.1432 + 0.3409 = 0.484
4 says The areas of the two blocks add up to the entropy, 0.484 bits.
5 bar 0 52.2 86.8 | what the device knows | 0.811 g
5 sum h(0.75) = 0.811
5 says The device knows which of the two states it made each time, and that is 0.811 bits.
A note 0.484 of 0.811 bits
A sum 0.811 − 0.484 = 0.327
A says The other 0.327 bits cannot be read out of the qubit by anyone, because 0 and plus overlap.
cap In the blocks the width is the chance of an answer and the height is the doubt it removes, so the area is what it adds to the entropy.
:::

1. Its arrow (0.75, 0, 0.25) has the length r = √0.625 = 0.7906.
2. By (8) the numbers λ are (1 + 0.7906) ÷ 2 = 0.8953 and (1 − 0.7906) ÷ 2 = 0.1047.
3. For the first: 1 ÷ 0.8953 = 1.11694, and log₂ 1.11694 = 0.04803 ÷ 0.30103 = 0.160. For the second: 1 ÷ 0.1047 = 9.5511, and log₂ 9.5511 = 0.98005 ÷ 0.30103 = 3.256.
4. By (13), S = 0.8953 × 0.160 + 0.1047 × 3.256 = 0.1432 + 0.3409 = 0.484 bits.
5. The device's own choice has the entropy h(0.75) = 0.811 bits.

Answer: the qubit holds 0.484 bits of the 0.811 that the device knows, as (15) allows. The other 0.327 bits cannot be read out of the qubit by anyone, because 0 and plus overlap.

## Example 2 · A noisy pair

A machine tries to make perfect pairs. Eight times in ten it succeeds, and two times in ten it hands out two random qubits. You want the entropy of the pair and the information its halves share.

::: steps 62
0 pairs 0 3 5 | linked8 loose2
0 word 0 13.4 8 perfect, 2 random
0 sum entropy of the pair = ?, shared information = ?
0 says A machine tries to make perfect pairs. Eight times in ten it succeeds, and two times in ten it hands out two random qubits.
1 card 0 18.6 0.8 perfect + 0.2 random
1 sum λ of two random qubits: 0.25, 0.25, 0.25 and 0.25
1 says So the table is 0.8 of the perfect pair and 0.2 of two random qubits. Two random qubits have four numbers λ of 0.25.
2 bar#s 46 19.8 38 | 0.85 y ; 2.1:0.05 r - ; 2.2:0.05 r - ; 2.3:0.05 r -
2.1 word <86.8 25.8 0.05 each
2 sum 0.8 + 0.2 × 0.25 = 0.85 and 0.2 × 0.25 = 0.05
2 says The perfect pair gets 0.8 and one quarter of the rest, which is 0.85. Each of the three opposite pair states gets one of the other quarters, 0.05.
3 lit s y
3 sum 0.85 + 3 × 0.05 = 1
3 says Together the four numbers fill the whole bar, so nothing is missing.
4 blocks 46 4 38 15/4.6 | 0.85 0.2345 y 0.2345 ; 0.05 4.3219 r - ; 0.05 4.3219 r 4.3219 ; 0.05 4.3219 r -
4 sum log₂ 1.17647 = 0.2345 and log₂ 20 = 4.3219
4 says The likely case removes 0.2345 bits of doubt, and each of the rare ones removes 4.3219.
5 bar 0 42.6 86.8/2 | the pair together | 0.848 p ; 7:1.152 g shared 1.152
5 sum 0.85 × 0.2345 + 3 × 0.05 × 4.3219 = 0.1993 + 0.6483 = 0.848
5 says The areas add up to 0.848 bits. That is the entropy of the pair as a whole.
6 bar 0 32 86.8/2 | the two halves, one by one | 1 y 1 ; 6.1:1 l 1
6 sum S(A) = S(B) = 1
6 says Each half alone sits at the centre of the ball and holds a full bit of doubt. That makes 2 bits.
7 sum 1 + 1 − 0.848 = 1.152 and 0.848 − 1 = −0.152
7 says One by one 2 bits, and together only 0.848. The difference, 1.152 bits, is what the halves share.
A bar 43.4 53.2 43.4 | two cards share at most | 1 _ 1
A note Still entangled
A sum 1.152 is more than 1
A says Two ordinary cards can share 1 bit at most. This pair shares more, so it is still entangled.
cap The three bars at the bottom use one scale, on which the full width is 2 bits.
:::

1. The table is 0.8 times the table of the perfect pair plus 0.2 times the table of two random qubits. Two random qubits have four numbers λ of 0.25 each.
2. The perfect pair is a special column of both tables, so the numbers λ add up column by column. For the perfect pair itself: 0.8 + 0.2 × 0.25 = 0.85. For each of the three opposite pair states: 0.2 × 0.25 = 0.05.
3. Check: 0.85 + 3 × 0.05 = 1.
4. The logs, with one more place because the result lies close to a rounding edge: 1 ÷ 0.85 = 1.17647, and log₂ 1.17647 = 0.07058 ÷ 0.30103 = 0.2345. For 0.05: log₂ 20 = 1.30103 ÷ 0.30103 = 4.3219.
5. S(A, B) = 0.85 × 0.2345 + 3 × 0.05 × 4.3219 = 0.1993 + 0.6483 = 0.848 bits.
6. Each half alone is still the centre of the ball, so S(A) = S(B) = 1.
7. By (17), I(A ; B) = 1 + 1 − 0.848 = 1.152 bits. By (18), S(A given B) = 0.848 − 1 = −0.152 bits.

Answer: the noise has pushed the shared information from 2 bits down to 1.152. That is still more than the one bit that two ordinary cards could share, and the conditional entropy is still below zero, so the pair is still entangled.

## Example 3 · How soon do you find out that you are wrong?

You believe that a device makes 0 with chance 0.8 and 1 with chance 0.2. In fact the chances are 0.9 and 0.1. You want the relative entropy and a feeling for what it means.

::: steps 57
0 bar 0 0 38 | you believe | 0.8 y ; 0.2 b
0 bar#d 0 10.4 38 | the device gives | 0.9 y ; 0.1 b -
0 sum relative entropy = ?
0 says You plan for a 0 with chance 0.8 and a 1 with chance 0.2. In fact the chances are 0.9 and 0.1.
0 word <38 10.4 0.1
1 lit d y
1 sum p₁ = 0.9 and p₂ = 0.1
1 says Both tables have empty corners, so a reading along Z shows you the real chances directly.
2 blocks 48 4 36 15.8/2.4 | 0.9 0.322 y 0.322 ; 0.1 2.322 b 2.322
2 word ~66 20.6 bits you plan for
2 sum log₂ 1.25 = 0.322 and log₂ 5 = 2.322
2 says By your plan a 0 costs 0.322 bits and a 1 costs 2.322 bits. The blocks are as wide as the real chances.
3 bar 0 27 86.8/0.6 | your plan costs | 0.2898 y ; 0.2322 b
3 sum 0.9 × 0.322 + 0.1 × 2.322 = 0.2898 + 0.2322 = 0.522
3 says The areas add up to the average cost of your plan, 0.522 bits.
4 bar 0 37.4 86.8/0.6 | the best plan costs | 0.469 g ; 5:0.053 r
4 sum h(0.9) = 0.469
4 says Somebody who knows the real chances gets by with 0.469 bits.
5 sum 0.522 − 0.469 = 0.053
5 says The red piece is the relative entropy, 0.053 bits that your wrong belief costs you for each qubit.
A word 0 48 19 qubits
A grid 0 52.2 19 3.7/.85 | l19
A note 0.053 bits per qubit
A sum 1 ÷ 0.053 = 18.9
A says It takes about nineteen qubits to halve the chance that you are still fooled. The two devices are very alike.
cap The two long bars use one scale. The red piece at the end of the lower one is the difference between them.
:::

1. Both tables have nothing in their corners, so the special directions of both are along Z, and the reading along Z gives p₁ = 0.9 and p₂ = 0.1.
2. The planned costs: 1 ÷ 0.8 = 1.25, and log₂ 1.25 = 0.09691 ÷ 0.30103 = 0.322. 1 ÷ 0.2 = 5, and log₂ 5 = 0.69897 ÷ 0.30103 = 2.322.
3. The average cost is 0.9 × 0.322 + 0.1 × 2.322 = 0.2898 + 0.2322 = 0.522 bits.
4. S(ρ) = h(0.9) = 0.469 bits.
5. By (19), S(ρ ‖ σ) = 0.522 − 0.469 = 0.053 bits.

Answer: 0.053 bits per qubit. By the Stein lemma the chance of still being fooled falls like 2^(−0.053 × n), so it takes about 1 ÷ 0.053 = 18.9 qubits, call it nineteen, to cut that chance in half once. The two devices are very alike, and it takes a long run to tell them apart.

## Example 4 · The right odds along the wrong direction

You believe that a device makes plus with chance 0.9 and minus with chance 0.1. In fact it makes 0 with chance 0.9 and 1 with chance 0.1. The odds are right and the direction is wrong.

::: steps 65
0 ball 16 17.5 13.5
0 axis 1 0
0 arrow 0.8 0 l
0 sum relative entropy = ?
0 says You believe that the device makes plus nine times in ten. In fact it makes 0 nine times in ten.
1 bar 42 1 44.8 | you plan for | 0.9 l plus 0.9 ; 0.1 r -
1 sum μ₁ = 0.9 and μ₂ = 0.1, along X
1 says Your belief is the blue arrow toward plus. Along X you plan for a plus with chance 0.9 and a minus with chance 0.1.
2 arrow 0 0.8 y
2.1 bar 42 11.6 44.8 | you get | 0.5 l plus 0.5 ; 0.5 r minus 0.5
2 sum p₁ = p₂ = 0.5
2 says The real arrow is the yellow one. It throws no shadow on your direction, so plus and minus come equally often.
3 bar 0 35 86.8/2 | your plan costs | 1.737 p
3 sum 0.5 × 0.152 + 0.5 × 3.322 = 1.737
3 says Half of the answers are the ones you planned to be rare, and each of those costs 3.322 bits.
4 bar 0 45.4 86.8/2 | the best plan costs | 0.469 g ; 4.1:1.268 r 1.268 extra
4 sum 1.737 − 0.469 = 1.268
4 says The best plan costs 0.469 bits, so you pay 1.268 bits extra for every qubit.
A bar 0 55.8 86.8/2 | extra in example 3 | 0.053 r
A note 24 times as much
A sum 1.268 ÷ 0.053 = 23.9
A says Slightly wrong odds cost 0.053 bits. The wrong direction costs about 24 times as much, and you find out within a few qubits.
cap The blue arrow is what you believe and the yellow one is what the device makes. The dashed line is the direction of your reading.
:::

1. The special directions of your belief are along X, with μ₁ = 0.9 and μ₂ = 0.1.
2. The real table is [[0.9, 0; 0, 0.1]]. Its corners are 0, so a reading along X gives plus and minus with even odds: p₁ = p₂ = 0.5.
3. The average cost is 0.5 × 0.152 + 0.5 × 3.322 = 1.737 bits.
4. S(ρ) = 0.469 bits, so S(ρ ‖ σ) = 1.737 − 0.469 = 1.268 bits.

Answer: 1.268 bits per qubit, about 24 times as much as in example 3. Believing in the wrong direction is a far bigger mistake here than believing in slightly wrong odds, and you find out within a few qubits.

## Example 5 · Three qubits in the state W

Three people hold one qubit each of the state W, which is 001, 010 and 100 with the same number √(1 ÷ 3) in front of each. You want to check (22) on it.

::: steps 64
0 tab#w 3 6 [[0, 0, 1; 0, 1, 0; 1, 0, 0]]
0 word ~7.9 1.7 A
0 word ~14.9 1.7 B
0 word ~21.9 1.7 C
0 sum Does A share more with B and C than with B alone?
0 says Three people hold one qubit each of the state W. The three rows are its three cases, all equally likely.
1 lit w y 11 21
1.1 lit w l 31
1.1 bar 46 24.2 38 | 0.6667 y ; 0.3333 l
1 sum λ₁ = 0.6667 and λ₂ = 0.3333
1 says Look at A alone. It holds a 0 in two cases out of three and a 1 in the third.
2 blocks 46 4.6 38 18.8/1.8 | 0.6667 0.585 y 0.585 ; 0.3333 1.585 l 1.585
2.2 bar 0 33.4 41/2 | doubt about A | 0.918 p
2 sum 0.6667 × 0.585 + 0.3333 × 1.585 = 0.3900 + 0.5283 = 0.918
2 says The two blocks add up to 0.918 bits of doubt about A, and it is the same for B and for C.
3 bar 0 43.8 41/2 | doubt about all three | 0 p 0
3 sum S(A, B, C) = 0
3 says The three together are in one pure state, so there is no doubt about them at all.
4 bar 0 54.2 41/2 | doubt about A and B | 0.918 p
4 sum S(A, B) = S(C) = 0.918
4 says Take C away from a pure state, and A and B are left with exactly as much doubt as C has.
5 bar 45.8 33.4 41/2 | A shares with B | 0.918 g
5 sum 0.918 + 0.918 − 0.918 = 0.918
5 says Doubt about A plus doubt about B minus doubt about both. A shares 0.918 bits with B.
6 bar 45.8 43.8 41/2 | A shares with B and C | 1.836 g
6 sum 0.918 + 0.918 − 0 = 1.836
6 says With B and C together nothing has to be taken off, because all three have no doubt. That gives 1.836 bits.
A note Twice as much
A sum 1.836 is more than 0.918
A says A shares twice as much with both as with B alone. A further qubit never lowers what is shared, and that is what strong subadditivity says.
cap Doubt stands on the left and what is shared on the right. The full width of each of these bars is 2 bits.
:::

1. Any one qubit is 1 in one case out of three and 0 in two cases out of three. The two cases with a 0 leave the other two qubits in states that are opposites of the one with a 1, so its table has empty corners and the numbers λ are 0.6667 and 0.3333.
2. S(A) = h(0.6667). 1 ÷ 0.6667 = 1.49993, and log₂ 1.49993 = 0.17607 ÷ 0.30103 = 0.585. 1 ÷ 0.3333 = 3.0003, and log₂ 3.0003 = 0.47716 ÷ 0.30103 = 1.585. So S(A) = 0.6667 × 0.585 + 0.3333 × 1.585 = 0.3900 + 0.5283 = 0.918 bits.
3. All three together are pure, so S(A, B, C) = 0.
4. Two of them are what is left of a pure state when the third is taken away, so by (14) their entropy is that of the third: S(A, B) = S(B, C) = 0.918 bits.
5. I(A ; B) = 0.918 + 0.918 − 0.918 = 0.918 bits.
6. I(A ; B and C) = 0.918 + 0.918 − 0 = 1.836 bits.

Answer: A shares 0.918 bits with B alone and 1.836 bits with B and C together, so (22) holds. A second look at line 4 shows how useful (14) is: it gave the entropy of two qubits without writing down their table.
