---
title: Entanglement witnesses: the limit of split pairs, two readings, the fidelity test, a witness from the mirror flip
---

## Example 1 · Two scores from counts

You and your friend read 1,000 pairs along Z and agree on 930 of them. You read another 1,000 pairs along X and agree on 910. Are the pairs entangled, and how sure can you be?

::: steps 47
0 map 21 21.6 19
0 word ~21 42 score along X
0 word 42 0.4 score along Z, upward
0 diamond
0 sum xx + zz = ?
0 says The tilted square is the place of all pairs without entanglement. Where do your pairs lie?
1 bar 47 6.4 39.8 | along Z | 0.93 g equal 0.93 ; 0.07 r -
1 sum 0.93 − 0.07 = 0.86
1 says Along Z you agreed on 930 pairs and differed on 70. The score is 0.86.
2 bar 47 18 39.8 | along X | 0.91 g equal 0.91 ; 0.09 r -
2 sum 0.91 − 0.09 = 0.82
2 says Along X you agreed on 910 and differed on 90. The score is 0.82.
3 tip 0.82 0.86 r
3 stick 19 0.6 42 23.6 r
3 sum 0.86 + 0.82 = 1.68
3 says That is one point on the map. It lies beyond the red line, where the sum is 1.
4 card ~66.9 30 errors: 0.016 and 0.018
4 sum √(0.2604 ÷ 1,000) = 0.0161 and √(0.3276 ÷ 1,000) = 0.0181
4 says A score from 1,000 pairs is not exact. Here are the errors of the two.
5 card ~66.9 36.4 together: 0.024
5 sum (1.68 − 1) ÷ 0.0242 = 28.1
5 says Together they make an error of 0.024. The point lies about 28 of these errors beyond the line.
A note Entangled
A sum 1.68 ± 0.024 against a limit of 1
A says The red dot is larger than the error. No device that hands out separate qubits ends up there by luck.
cap The point is your device. On the red line the two scores add up to 1.
:::

1. Along Z the answers were equal 930 times and different 70 times, so zz = 0.93 − 0.07 = 0.86.
2. Along X they were equal 910 times and different 90 times, so xx = 0.91 − 0.09 = 0.82.
3. xx + zz = 1.68, and by (106) pairs without entanglement stay at 1 or below.
4. By (113) the error of zz is √((1 − 0.86 × 0.86) ÷ 1,000) = √(0.2604 ÷ 1,000) = 0.0161, and the error of xx is √((1 − 0.82 × 0.82) ÷ 1,000) = √(0.3276 ÷ 1,000) = 0.0181.
5. The error of the sum is √(0.0161 × 0.0161 + 0.0181 × 0.0181) = 0.0242. The result lies (1.68 − 1) ÷ 0.0242 = 28.1 errors above the limit.

Answer: the pairs are entangled. The sum is 1.68 with an error of 0.024, and the limit is 1.

## Example 2 · The best that split pairs can do

One device makes both qubits in the state halfway between 0 and plus. Another device hands out matching cards, two qubits in 0 or two in 1 with even odds. Which sums do they reach?

::: steps 44
0-4 ball 15 17 12.5
0-4 arrow 0.7071 0.7071 y
0-4 word ~15 33.6 both qubits of device 1
5 ball 15 17 12.5
5 arrow 0.7071 0.7071 y
5 arrow 0 1 l
5 word ~15 33.6 one turned to 0
0 map 58 22.6 16
A diamond
0 word ~58 40 score along X, to the right
0 word ~58 0.4 score along Z, upward
0 sum xx + zz = ?
0 says Device 1 makes two equal arrows, halfway between 0 and plus. The map on the right waits for the scores.
1 sum (0.7071, 0, 0.7071) for both
1 says Each arrow has the shadow 0.7071 on Z and on X.
2 tip 0.5 0.5 y
2 sum 0.7071 × 0.7071 = 0.5 and 0.5 + 0.5 = 1
2 says The scores are the products of the shadows, one half each. That is the yellow point, and the sum is 1.
3 sum along Z the cards always agree: zz = 1
3 says Now the matching cards. Along Z they always agree.
4 tip 0 1 g
4 sum xx = 0 × 0 = 0 and 1 + 0 = 1
4 says Along X a qubit in 0 or in 1 has no shadow, so the cards agree only by luck. That is the green point, and the sum is again 1.
5 tip 0 0.7071 b
5 sum 0.7071 × 1 + 0.7071 × 0 = 0.7071
5 says Turn one of the two arrows of device 1 to 0. The arrows no longer point the same way, and the sum drops to 0.7071, the blue point.
A note Up to 1, never beyond
A sum 1, 1 and 0.7071
A says The two devices reach the edge of the tilted square and stay on it. No entanglement means no point outside.
cap Yellow is device 1, green is the pair of matching cards, and blue is device 1 with one arrow turned.
:::

1. The state halfway between 0 and plus has the arrow (0.7071, 0, 0.7071), and both qubits have the same one.
2. By (105), zz = 0.7071 × 0.7071 = 0.5 and xx = 0.7071 × 0.7071 = 0.5. The sum is 1.
3. The cards show 00 or 11. Along Z they always agree, so zz = 1.
4. A qubit in 0 or in 1 has the shadow 0 on X. So xx = 0 × 0 = 0 in both cases, and the average is 0. The sum is 1.
5. Turn the second arrow of the first device to 0. Then zz = 0.7071 × 1 = 0.7071 and xx = 0.7071 × 0 = 0, and the sum is 0.7071.

Answer: both devices reach 1 and neither gets beyond it. The sum is largest when the two arrows are as long as they can be and point the same way.

## Example 3 · The fidelity from three readings

A laboratory measures the scores xx = 0.90, yy = −0.86 and zz = 0.92 on its pairs. How good are the pairs, and are they entangled?

::: steps 53
0 bar 0 0 86.8 | score along X | 0.9 y 0.90
0 bar 0 11.4 86.8 | score along Y, turned over | 0.86 l 0.86
0 bar 0 22.8 86.8 | score along Z | 0.92 g 0.92
0 sum F = ?
0 says Three scores. Along Y the perfect pair always differs, so there a score near −1 is the good one.
1 bar 0 35.6 86.8/4 | 1 and the three scores | 1 k 1 ; 1.1:0.9 y 0.90 ; 1.2:0.86 l 0.86 ; 1.3:0.92 g 0.92
1 sum (1 + 0.90 + 0.86 + 0.92) ÷ 4 = 3.68 ÷ 4 = 0.92
1 says Lay the three scores end to end behind a 1. They fill 3.68 out of 4, and that is the pass rate 0.92.
2 stick 43.4 37.4 43.4 46.2 r
2 word ~43.4 48.4 limit without entanglement
2 sum 0.92 > 0.5
2 says Without entanglement the bar never gets past the middle. This one goes far beyond it.
3 sum (1 + 3 × w) ÷ 4 = 0.92, so w = 2.68 ÷ 3 = 0.893
3 says If the noise treats all directions alike, the pair is a noisy pair that is perfect with the chance 0.893.
4 sum C = (2.68 − 1) ÷ 2 = 0.84
4 says Its concurrence is 0.84, out of 1 for a perfect pair.
A note F = 0.92
A sum F = 0.92, entangled, C = 0.84
A says Three kinds of readings have given the quality of the pairs and the proof of their entanglement in one go.
cap The last bar is as wide as the number 4. Every perfect score adds one quarter to the pass rate.
:::

1. By (108), F = (1 + 0.90 + 0.86 + 0.92) ÷ 4 = 3.68 ÷ 4 = 0.92.
2. By (109) a pass rate above 0.5 proves entanglement, so the pairs are entangled.
3. If the noise treats all directions alike, the pair is a noisy pair with (1 + 3 × w) ÷ 4 = 0.92. That gives 3 × w = 2.68 and w = 0.893.
4. By (58) its concurrence is C = (2.68 − 1) ÷ 2 = 0.84.

Answer: the pairs pass the test for the perfect pair 92 times in 100, and they are entangled, because the limit is 50.

## Example 4 · Which test for a weak pair?

A laboratory aims at the pair [[√0.9; 0; 0; √0.1]]. Nine times in ten it gets it, and one time in ten the two qubits come out random. Which test should it use to prove that its pairs are entangled?

::: steps 45
0 bar 0 0 86.8 | what comes out | 0.9 y the weak pair 0.9 ; 0.1 _ 0.1
0 sum the pair's own test, or the test for the perfect pair?
0 says The pair that the laboratory wants is only weakly entangled, and on top of that it comes with some noise.
1 bar 0 12 86.8 | passes its own test | 0.9 y 0.9 ; 0.025 l - ; 0.075 _ -
1 sum 0.9 × 1 + 0.1 × 0.25 = 0.925
1 says Try the pair's own test first. The good pair always passes, and the random one passes one time in four.
2 stick 78.1 15.3 78.1 22 r
2 word <86.8 23 limit 0.9
2 sum 0.925 − 0.9 = 0.025
2 says The limit for this test is 0.9, because 00 alone passes that often. The laboratory is above it by a hair.
3 bar 0 28.6 86.8 | passes the test for the perfect pair | 0.72 y 0.72 ; 4:0.025 l - ; 4:0.255 _ -
3 sum 0.7071 × (√0.9 + √0.1) = 0.8944 and 0.8944 × 0.8944 = 0.8
3 says Now the test for the perfect pair. The weak pair passes it 8 times in 10.
4 stick 43.4 31.9 43.4 38.6 r
4 word ~43.4 39.8 limit 0.5
4 sum 0.9 × 0.8 + 0.1 × 0.25 = 0.745
4 says With the noise that makes 0.745, and the limit for this test is one half.
5 sum 0.745 − 0.5 = 0.245
5 says The room above the limit is 0.245, about ten times as much as before.
A note Use the perfect pair's test
A sum 0.025 above the limit, or 0.245 above it
A says The test for the state you want is not always the best proof. Here a somewhat stronger noise would make the first test fail while the second one still works.
cap The red marks are the limits that pairs without entanglement cannot pass. They stand at different places for the two tests.
:::

1. The pair's own test: the good pair passes every time and a random pair 1 time in 4. So the pass rate is 0.9 × 1 + 0.1 × 0.25 = 0.925.
2. By (110) the limit of this test is λ₁ = 0.9. The laboratory is above it by 0.025.
3. The test for the perfect pair: the overlap of the good pair with |Φ⟩ is 0.7071 × (√0.9 + √0.1) = 0.7071 × 1.2649 = 0.8944, and the size squared is 0.8.
4. So the pass rate is 0.9 × 0.8 + 0.1 × 0.25 = 0.745, and by (109) the limit is 0.5.
5. The laboratory is above that one by 0.245, about ten times as far.

Answer: both tests prove the entanglement, and the test for the perfect pair does it with ten times the room. With twice the noise the first test would give 0.8 + 0.2 × 0.25 = 0.85 and fail, and the second would give 0.8 × 0.8 + 0.2 × 0.25 = 0.69 and still succeed.

## Example 5 · Three qubits in one piece

Three laboratories hold one qubit each. Reading along Z they find 000 in 46 of 100 runs and 111 in 44 of 100. The scores with X and Y are xxx = 0.84, xyy = −0.80, yxy = −0.82 and yyx = −0.78. Are all three qubits entangled together?

::: steps 61
0 bar 0 0 86.8 | readings along Z | 0.46 y 000 ; 0.44 b 111 ; 0.1 _ -
0 sum F = ?
0 says Ninety times in a hundred the three laboratories see the same digit. Three matching cards would do that too, so this is no proof yet.
1 bar 0 46.4 86.8 | pass rate for the GHZ state | 0.45 y 0.45 ; 2:0.405 g 0.405
1 sum (0.46 + 0.44) ÷ 2 = 0.45
1 says The readings along Z give the first half of the pass rate, 0.45.
2 cols 14 16 58 18/1 | 0.84 g 0.84 / xxx ; 0.8 g 0.80 / −xyy ; 0.82 g 0.82 / −yxy ; 0.78 g 0.78 / −yyx
2 sum (0.84 + 0.80 + 0.82 + 0.78) ÷ 8 = 3.24 ÷ 8 = 0.405
2 says The four scores with X and Y give the second half, 0.405.
3 sum 0.45 + 0.405 = 0.855
3 says Together the pass rate is 0.855.
4 stick 43.4 49.6 43.4 56.4 r
4 word ~43.4 57.2 limit 0.5
4 sum 0.855 > 0.5
4 says The limit is one half. A state in which even one qubit stands apart cannot get past it.
5 sum matching cards: 0.5 + 0 = 0.5
5 says Three matching cards would fill the yellow half completely and leave the green one empty. They end exactly at the limit.
A note All three, in one piece
A sum F = 0.855 against a limit of 0.5
A says The readings along X and Y make the difference. They show that 000 and 111 are there together, in one superposition.
cap The yellow part of the last bar comes from the readings along Z, and the green part comes from the four scores above it.
:::

1. By (115) the first part of the pass rate is (0.46 + 0.44) ÷ 2 = 0.45.
2. The second part is (0.84 + 0.80 + 0.82 + 0.78) ÷ 8 = 3.24 ÷ 8 = 0.405.
3. F = 0.45 + 0.405 = 0.855.
4. By (114) the limit is 0.5, and 0.855 lies far above it.
5. Three matching cards, 000 or 111 with even odds, have the first part 0.5. Along X and Y they agree only by luck, so their second part is 0, and they end at 0.5.

Answer: yes. The three qubits pass the test for GHZ 85.5 times in 100, and no state in which one of them stands apart gets past 50.
