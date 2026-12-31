---
title: Entanglement: ebits, concurrence, the PPT test, cost and yield, GHZ, W and graph states
---

## Example 1 · The entanglement of a pair from its four numbers

You share the pair [[0.8; 0; 0.36; 0.48]] of part 1. You want its concurrence and its ebits.

::: steps 56
0 tab#p 6 1.4 [[0.8; 0; 0.36; 0.48]]
0 word 0 2.9 00
0 word 0 10.3 01
0 word 0 17.7 10
0 word 0 25.1 11
0 sum concurrence = ?, ebits = ?
0 says You share this pair. You want to know how much entanglement it holds.
1 lit p y 11 41
1.1 lit p l 21 31
1.2 stick 38 28 64 28 r
1.2 card ~51 29.4 C = 0.768
1 sum 2 × (0.8 × 0.48 − 0 × 0.36) = 2 × 0.384 = 0.768
1 says Multiply the first by the last, the yellow ones, and take away the product of the middle two. Twice that is the concurrence, 0.768.
2 stick 64 28 64 6.32 y
2.1 stick 38 28 64 6.32 p
2.1 card 65.6 14.6 r = 0.6405
2.1 word <49 13 long side 1
2 sum √(1 − 0.768 × 0.768) = √(1 − 0.5898) = 0.6405
2 says Draw the concurrence as one side of a triangle whose long side is 1. The third side is the length of the arrow of either half.
3 bar 0 36.6 86.8 | the numbers λ of one half | 0.8202 y ; 0.1798 b
3 sum (1 + 0.6405) ÷ 2 = 0.8202
3 says An arrow of that length gives the larger number λ, 0.8202.
4 bar 0 47 86.8 | ebits | 0.680 g ; 0.32 _ -
4 sum E = h(0.8202) = 0.680
4 says The doubt about such a half is 0.680 bits, and for a pure pair that is the number of ebits.
A note 0.680 ebits
A sum C = 0.768 and E = 0.680
A says A perfect pair holds 1 ebit and this one holds 0.680. The arrow is as long as the two arrows in worked example 4 of part 1.
cap The triangle has the concurrence as its lower side and the length of the arrow of one half as its upright side.
:::

1. α × δ = 0.8 × 0.48 = 0.384 and β × γ = 0, so C = 2 × 0.384 = 0.768.
2. √(1 − 0.768 × 0.768) = √(1 − 0.5898) = √0.4102 = 0.6405.
3. The larger λ is (1 + 0.6405) ÷ 2 = 0.8202.
4. Worked example 1 of part 3 found h(0.8202) = 0.680.

Answer: C = 0.768 and E = 0.680 ebits. The length 0.640 of the arrow in line 2 is the one that both halves had in worked example 4 of part 1.

## Example 2 · Can this pair be split?

Two pairs lie in front of you, [[0.48; 0.36; 0.64; 0.48]] and [[0.48; 0.36; 0.64; −0.48]]. You want to know which of them is entangled.

::: steps 50
0 tab 12.4 8.2 [[0.48, 0.36; 0.64, 0.48]]
0-1 word ~24.4 3.9 first pair
0 tab 12.4 30.6 [[0.48, 0.36; 0.64, −0.48]] | second pair
0 sum Which pair is entangled?
0 says Two pairs lie in front of you, each with its four numbers in a square. They differ in one minus sign.
1 stick 64 7 64 23.4 p
1 box 64 8.6 20 5.4 y 0.2304
1 word <62.6 9.4 first × last
1.1 box 64 16.2 20 5.4 l 0.2304
1.1 word <62.6 17 middle two
1.2 card ~74 2.2 C = 0
1 sum 0.48 × 0.48 = 0.2304 and 0.36 × 0.64 = 0.2304
1 says Take the first pair. The first times the last gives 0.2304, and so do the middle two. The difference is 0, and so is the concurrence.
2 tab 0 8.2 [[0.6; 0.8]]
2.1 tab 12.4 0.4 [[0.8, 0.6]] w=9.8
2 sum 0.6 × 0.8 = 0.48, 0.6 × 0.6 = 0.36, 0.8 × 0.8 = 0.64 and 0.8 × 0.6 = 0.48
2 says It can be split. Your qubit stands on the left and the other one on top, and their products are the four numbers.
3 stick 64 29.4 64 45.8 p
3 box 44 31 20 5.4 r −0.2304
3.1 box 64 38.6 20 5.4 l 0.2304
3.2 card ~74 31.6 C = 0.9216
3 sum 2 × (0.2304 + 0.2304) = 2 × 0.4608 = 0.9216
3 says In the second pair the minus sign turns the first product to the other side. Now the two are 0.4608 apart, and twice that is the concurrence.
4 word 44 45.9 arrow of each half: 0.3882
4 sum √(1 − 0.8493) = 0.3882 and (1 + 0.3882) ÷ 2 = 0.6941
4 says Each half of the second pair has an arrow of only 0.3882, and its larger number λ is 0.6941.
A note One minus sign
A sum first pair: C = 0, second pair: C = 0.9216
A says The first pair is two separate qubits and the second is strongly entangled. No reading along Z would show it, because both pairs have the same four chances.
cap The bars to the right of the white line are positive products and the red bar on the left is a negative one. The gap between their ends is half of the concurrence.
:::

1. First pair: α × δ = 0.48 × 0.48 = 0.2304 and β × γ = 0.36 × 0.64 = 0.2304. The difference is 0, so C = 0.
2. It can be split: [[0.6; 0.8]] ⊗ [[0.8; 0.6]] = [[0.48; 0.36; 0.64; 0.48]].
3. Second pair: α × δ = −0.2304 and β × γ = 0.2304. The difference is −0.4608, so C = 2 × 0.4608 = 0.9216.
4. √(1 − 0.9216 × 0.9216) = √(1 − 0.8493) = √0.1507 = 0.3882, and the larger λ is (1 + 0.3882) ÷ 2 = 0.6941.

Answer: the first pair is two separate qubits, and the second is strongly entangled, with C = 0.92. One minus sign makes the difference, and no reading along Z would show it, because both pairs have the same four chances.

## Example 3 · Filtering one weak pair

Your pair is [[√0.8; 0; 0; √0.2]]. You want a perfect pair out of it, and you want to know your odds.

::: steps 57
0 cols 2 7.4 22 23.6 | 0-1.0:0.8944 y √0.8 / 00 ; 0.4472 b √0.2 / 11
0 sum How often do you get a perfect pair?
0 says Your pair has a large number in front of 00 and a small one in front of 11. A perfect pair would have two equal ones.
1 word 0 0 K₁ halves the 00
1.1 box 2 9.89 10.2 10.55 _
1.1 box 2 20.44 10.2 10.56 y
1.1 word ~7.1 15.9 √0.2
1 sum √0.8 = 2 × √0.2 and K₁ = [[0.5, 0; 0, 1]]
1 says The large number is twice the small one. The event K₁ halves the first and leaves the other alone, so the two become equal.
2 bar 36 0 50.8 | what happens to the 00 | 0.25 y 0.25 ; 2.1:0.75 k K₂: 0.75
2 sum 0.25 + 0.75 = 1 and K₂ = [[√0.75, 0; 0, 0]]
2 says K₁ keeps 0.25 of the chance of 00. The other event, K₂, has to take the remaining 0.75.
3 word 36 12.6 ten tries
3 pairs 36 17.6 5 | linked4 loose6
3 sum 0.2 + 0.2 = 0.4
3 says After K₁ both numbers are √0.2, so a perfect pair comes out four times in ten.
4 bar 0 38 86.8 | ebits before | 0.722 l
4.1 bar 0 48.2 86.8 | ebits after, on average | 0.4 g
4 sum 0.4 × 1 = 0.4 and h(0.8) = 0.722
4 says On average you now hold 0.4 ebits. Before the filter it was 0.722.
A note Two times in five
A sum 0.722 before, 0.4 after
A says You get a perfect pair two times in five. The average may only go down, and the difference is the price of working on one pair at a time.
cap The yellow column is the number in front of 00 and the blue one the number in front of 11. The dashed piece is what the filter takes away.
:::

1. The larger number is √0.8 = 2 × √0.2, so the event K₁ = [[0.5, 0; 0, 1]] makes the two equal.
2. The other event is K₂ = [[√0.75, 0; 0, 0]], since 0.25 + 0.75 = 1 obeys (33).
3. After K₁ both numbers are √0.2, so the chance is 0.2 + 0.2 = 0.4.
4. The average entanglement afterwards is 0.4 × 1 = 0.4 ebits. Before, it was h(0.8) = 0.722 ebits.

Answer: a perfect pair two times in five. The average has dropped from 0.722 to 0.4, as (54) allows, and the difference is the price of working on one pair at a time.

## Example 4 · Cost and yield of a noisy pair

A machine makes pairs that are perfect with chance w = 0.8 and random otherwise. You want the negativity, the cost and a lower limit for the yield.

::: steps 60
0 pairs 0 24.6 5 | linked8 loose2
0 sum cost = ?, yield = ?
0 says A machine makes pairs that are perfect eight times in ten and random otherwise.
1 word 0 0 lowest number after the flip
1 scale 2 13 34 −0.5 0.5 | −0.5 0 0.5
1.1 mark −0.35 1.6 r −0.35
1 sum (1 − 3 × 0.8) ÷ 4 = −0.35
1 says Flip one half on paper, and the lowest number of the table is −0.35. It is below zero, so the pair is entangled, and the negativity is 0.35.
2 bar 48 26.6 34 | 0.8571 y ; 0.1429 b -
2 word ~79.6 32.4 0.1429
2 sum C = (3 × 0.8 − 1) ÷ 2 = 0.7 and (1 + √0.51) ÷ 2 = 0.8571
2 says The concurrence is 0.7. It gives the two numbers 0.8571 and 0.1429.
3 blocks 48 4 34 21.8/3 | 0.8571 0.2225 y 0.2225 ; 0.1429 2.8069 b 2.8069
3 sum log₂ 1.16673 = 0.2225 and log₂ 6.9979 = 2.8069
3 says The likely case removes 0.2225 bits of doubt and the rare one 2.8069.
4 bar 0 40.4 86.8 | cost of a pair | 0.1907 y ; 0.4011 b
4 sum 0.8571 × 0.2225 + 0.1429 × 2.8069 = 0.1907 + 0.4011 = 0.592
4 says The areas of the blocks add up to the cost. To build such a pair you need 0.592 ebits.
5 bar 0 50.8 86.8 | what you can get back, at least | 0.152 g
5 sum 1 − 0.848 = 0.152
5 says The other way round, a pair gives back at least 0.152 ebits.
A note In 0.592, out 0.152
A sum cost: 0.592, yield: at least 0.152
A says For pure pairs the two numbers would be equal. With noise, what you put in and what is sure to come back are far apart.
cap The two bars at the bottom use one scale, on which the full width is 1 ebit.
:::

1. By (57) the lowest number of the flipped table is (1 − 2.4) ÷ 4 = −0.35, so the negativity is 0.35.
2. By (58), C = (2.4 − 1) ÷ 2 = 0.7, and the larger λ is (1 + √(1 − 0.49)) ÷ 2 = 0.8571.
3. The logs, with one more place: 1 ÷ 0.8571 = 1.16673, and log₂ 1.16673 = 0.06697 ÷ 0.30103 = 0.2225. 1 ÷ 0.1429 = 6.9979, and log₂ 6.9979 = 0.84497 ÷ 0.30103 = 2.8069.
4. The cost is h(0.8571) = 0.8571 × 0.2225 + 0.1429 × 2.8069 = 0.1907 + 0.4011 = 0.592 ebits.
5. The yield by (59) is at least 1 − 0.848 = 0.152 ebits.

Answer: 0.592 ebits to build each pair, and at least 0.152 back out. For pure pairs the two numbers would be equal.

## Example 5 · Climbing with the two for one method

You start with noisy pairs that are good with chance F = 0.85. You want to know how good they get and how many you use up.

::: steps 53
0 word 0 0 share of good pairs
0 cols 1 9.4 37 25/0.2 | 0.05 y 0.85 / start ; 1.1:0.0841 y 0.8841 / 1 ; 3:0.1134 y 0.9134 / 2
0 stick 0.2 9.4 38.8 9.4 p dash
0 word 40 7.4 1
0 word 40 32.4 0.8
0 word 50 0 first pairs used up
0 cols 51 9.4 35 25/6 | 1 l 1 / start ; 1.2:2.44 l 2.44 / 1 ; 4:5.69 l 5.69 / 2
0 sum How good do the pairs get?
0 says You start with noisy pairs that are good with chance 0.85. The left columns stand on 0.8, so that you can see small steps.
1 sum 0.725 ÷ 0.82 = 0.8841 and 2 ÷ 0.82 = 2.44
1 says In round 1 two pairs go in and one comes out, with chance 0.82. The good share climbs to 0.8841, and each kept pair has used up 2.44 of the first ones.
2 bar 0 43.6 86.8 | after shaking the noise even | 0.8841 y 0.8841 ; 2.1:0.0386 r - ; 2.2:0.0386 r - ; 2.3:0.0386 r -
2.1 word <86.8 43.6 0.0386 each
2 sum e = (1 − 0.8841) ÷ 3 = 0.0386
2 says Before the next round you both shake the noise even, so that the three wrong states have equal chances, 0.0386 each.
3 sum 0.7831 ÷ 0.8573 = 0.9134
3 says Round 2 lifts the good share to 0.9134.
4 sum 2.44 × 2 ÷ 0.8573 = 5.69
4 says Each pair that is left has now used up 5.69 of the first ones.
A note 85 to 91 in 100
A sum good pairs in 100: 85, then 88, then 91
A says The climb is slow and costly. Real designs mix this method with the block method for that reason.
cap The left columns begin at 0.8 and the dashed line is 1. The right columns count how many of the first pairs went into each pair that is left.
:::

1. Round 1: F goes from 0.85 to 0.725 ÷ 0.82 = 0.8841. Two pairs go in and one comes out with chance 0.82, so each kept pair has used 2 ÷ 0.82 = 2.44 pairs.
2. Before the next round you both shake the noise even again with random gates that you agree on by phone, so that the three wrong states have equal chances. Now e = (1 − 0.8841) ÷ 3 = 0.0386.
3. Round 2: the upper part is 0.7816 + 0.0015 = 0.7831, and the lower part is 0.7816 + 0.0683 + 0.0074 = 0.8573. So F = 0.7831 ÷ 0.8573 = 0.9134.
4. Each kept pair has now used 2.44 × 2 ÷ 0.8573 = 5.69 of the first pairs.

Answer: 88 good pairs in 100 after one round and 91 after two, for about 5.7 raw pairs each. The climb is slow and costly, which is why real designs mix this method with the block method of (59).
