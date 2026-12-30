---
title: Entanglement: ebits, concurrence, the PPT test, cost and yield, GHZ, W and graph states
---

## Example 1 · The entanglement of a pair from its four numbers

You share the pair [[0.8; 0; 0.36; 0.48]] of part 1. You want its concurrence and its ebits.

1. α × δ = 0.8 × 0.48 = 0.384 and β × γ = 0, so C = 2 × 0.384 = 0.768.
2. √(1 − 0.768 × 0.768) = √(1 − 0.5898) = √0.4102 = 0.6405.
3. The larger λ is (1 + 0.6405) ÷ 2 = 0.8202.
4. Worked example 1 of part 3 found h(0.8202) = 0.680.

Answer: C = 0.768 and E = 0.680 ebits. The length 0.640 of the arrow in line 2 is the one that both halves had in worked example 4 of part 1.

## Example 2 · Can this pair be split?

Two pairs lie in front of you, [[0.48; 0.36; 0.64; 0.48]] and [[0.48; 0.36; 0.64; −0.48]]. You want to know which of them is entangled.

1. First pair: α × δ = 0.48 × 0.48 = 0.2304 and β × γ = 0.36 × 0.64 = 0.2304. The difference is 0, so C = 0.
2. It can be split: [[0.6; 0.8]] ⊗ [[0.8; 0.6]] = [[0.48; 0.36; 0.64; 0.48]].
3. Second pair: α × δ = −0.2304 and β × γ = 0.2304. The difference is −0.4608, so C = 2 × 0.4608 = 0.9216.
4. √(1 − 0.9216 × 0.9216) = √(1 − 0.8493) = √0.1507 = 0.3882, and the larger λ is (1 + 0.3882) ÷ 2 = 0.6941.

Answer: the first pair is two separate qubits, and the second is strongly entangled, with C = 0.92. One minus sign makes the difference, and no reading along Z would show it, because both pairs have the same four chances.

## Example 3 · Filtering one weak pair

Your pair is [[√0.8; 0; 0; √0.2]]. You want a perfect pair out of it, and you want to know your odds.

1. The larger number is √0.8 = 2 × √0.2, so the event K₁ = [[0.5, 0; 0, 1]] makes the two equal.
2. The other event is K₂ = [[√0.75, 0; 0, 0]], since 0.25 + 0.75 = 1 obeys (33).
3. After K₁ both numbers are √0.2, so the chance is 0.2 + 0.2 = 0.4.
4. The average entanglement afterwards is 0.4 × 1 = 0.4 ebits. Before, it was h(0.8) = 0.722 ebits.

Answer: a perfect pair two times in five. The average has dropped from 0.722 to 0.4, as (54) allows, and the difference is the price of working on one pair at a time.

## Example 4 · Cost and yield of a noisy pair

A machine makes pairs that are perfect with chance w = 0.8 and random otherwise. You want the negativity, the cost and a lower limit for the yield.

1. By (57) the lowest number of the flipped table is (1 − 2.4) ÷ 4 = −0.35, so the negativity is 0.35.
2. By (58), C = (2.4 − 1) ÷ 2 = 0.7, and the larger λ is (1 + √(1 − 0.49)) ÷ 2 = 0.8571.
3. The logs, with one more place: 1 ÷ 0.8571 = 1.16673, and log₂ 1.16673 = 0.06697 ÷ 0.30103 = 0.2225. 1 ÷ 0.1429 = 6.9979, and log₂ 6.9979 = 0.84497 ÷ 0.30103 = 2.8069.
4. The cost is h(0.8571) = 0.8571 × 0.2225 + 0.1429 × 2.8069 = 0.1907 + 0.4011 = 0.592 ebits.
5. The yield by (59) is at least 1 − 0.848 = 0.152 ebits.

Answer: 0.592 ebits to build each pair, and at least 0.152 back out. For pure pairs the two numbers would be equal.

## Example 5 · Climbing with the two for one method

You start with noisy pairs that are good with chance F = 0.85. You want to know how good they get and how many you use up.

1. Round 1: F goes from 0.85 to 0.725 ÷ 0.82 = 0.8841. Two pairs go in and one comes out with chance 0.82, so each kept pair has used 2 ÷ 0.82 = 2.44 pairs.
2. Before the next round you both shake the noise even again with random gates that you agree on by phone, so that the three wrong states have equal chances. Now e = (1 − 0.8841) ÷ 3 = 0.0386.
3. Round 2: the upper part is 0.7816 + 0.0015 = 0.7831, and the lower part is 0.7816 + 0.0683 + 0.0074 = 0.8573. So F = 0.7831 ÷ 0.8573 = 0.9134.
4. Each kept pair has now used 2.44 × 2 ÷ 0.8573 = 5.69 of the first pairs.

Answer: 88 good pairs in 100 after one round and 91 after two, for about 5.7 raw pairs each. The climb is slow and costly, which is why real designs mix this method with the block method of (59).
