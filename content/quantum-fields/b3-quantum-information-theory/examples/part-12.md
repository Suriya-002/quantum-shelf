---
title: Rényi and min-entropy: one guess, two draws, the whole family, purity in the laboratory, the length of a key
---

## Example 1 · A code of four digits

A bank lets its customers choose a code of four digits. One customer in ten takes 1234, and all other codes are equally likely. How much doubt is in a code?

::: steps 59
0 bar 0 0 86.8 | the customers | 0.1 r - ; 0.9 l all other codes, equally likely
0 word 1 9.8 1234: one in ten
0 sum How much doubt is in a code?
0 says One customer in ten takes the same code. The other nine tenths are spread evenly over 9,999 codes.
1 sum 0.9 ÷ 9,999 = 0.00009001
1 says Any other code has a chance of about 1 in 11,000.
2 bar 0 15 86.8/14 | codes in use | 13.29 k 13.29 bits
2 sum log₂ 10,000 = 13.29
2 says If you only count the codes, ten thousand of them make 13.29 bits.
3 bar 0 26.4 86.8/14 | questions, on average | 12.43 g 12.43
3 sum 0.332 + 0.9 × 13.440 = 12.428
3 says The ordinary entropy is hardly smaller, because most customers choose well.
4 bar 0 37.8 86.8/14 | two customers with the same code | 6.63 l 6.63
4 sum log₂ (1 ÷ 0.010081) = log₂ 99.2 = 6.63
4 says Two customers have the same code about once in a hundred. That count is only half as large.
5 bar 0 49.2 86.8/14 | one guess | 3.32 y 3.32
5 sum log₂ 10 = 3.32
5 says And a thief with one try types 1234. He is right one time in ten, as if there were only ten codes.
A note 3.32 bits, not 12.4
A sum 13.29, 12.43, 6.63 and 3.32 bits
A says The average says that the codes are nearly perfect. The min-entropy says what a thief with one try will find.
cap The four lower bars all belong to the same list of codes, and the full width stands for 14 bits.
:::

1. The code 1234 has the chance 0.1. The other 9,999 codes share 0.9, so each has 0.9 ÷ 9,999 = 0.00009001.
2. Counting the codes gives log₂ 10,000 = 4 ÷ 0.30103 = 13.29 bits.
3. For the entropy, 1 ÷ 0.1 = 10 and log₂ 10 = 1 ÷ 0.30103 = 3.322, and for one of the other codes 1 divided by its chance is 9,999 ÷ 0.9 = 11,110 and log₂ 11,110 = 4.04571 ÷ 0.30103 = 13.440. So the entropy is 0.1 × 3.322 + 0.9 × 13.440 = 0.332 + 12.096 = 12.428 bits.
4. Two customers have the same code with the chance 0.1 × 0.1 + 9,999 × 0.00009001 × 0.00009001 = 0.01 + 0.000081 = 0.010081. 1 ÷ 0.010081 = 99.2, so H₂ = log₂ 99.2 = 1.99651 ÷ 0.30103 = 6.63 bits.
5. The min-entropy is log₂ 10 = 3.32 bits.

Answer: 3.32 bits is what counts against a thief with one try. He gets in one time in ten. The entropy of 12.4 bits would have suggested about one time in 5,500.

## Example 2 · A qubit, counted in three ways

A qubit has an arrow of the length 0.6. What are its min-entropy, its collision entropy and its entropy?

::: steps 47
0 ball 17 20 15.5
0 arrow 0.36 0.48
0 sum three counts of doubt = ?
0 says The arrow is 0.6 long, so the state is mixed. Its direction makes no difference for the doubt.
1 bar 42 0 44.8 | its two numbers λ | 0.8 y 0.8 ; 0.2 b 0.2
1 sum (1 + 0.6) ÷ 2 = 0.8 and (1 − 0.6) ÷ 2 = 0.2
1 says Its two numbers follow from the length.
2 axis 0.36 0.48
2 bar 42 11.4 44.8 | one guess | 0.3219 y 0.322
2 sum log₂ (1 ÷ 0.8) = 0.322
2 says Bet on the state along the arrow. The qubit passes that test 8 times in 10, which is 0.322 bits.
3 bar 42 22.8 44.8 | two draws | 0.5564 l 0.556
3 sum (1 + 0.36) ÷ 2 = 0.68 and log₂ (1 ÷ 0.68) = 0.556
3 says The purity is 0.68, and that makes 0.556 bits.
4 bar 42 34.2 44.8 | on average | 0.7219 g 0.722
4 sum h(0.8) = 0.722
4 says The ordinary entropy is 0.722 bits.
5 sum 0.322 ≤ 0.556 ≤ 0.722 ≤ 1 and 0.556 ≤ 0.644
5 says The three stand in the order they always have, and the second is less than twice the first.
A note Three counts, one arrow
A sum 0.322, 0.556 and 0.722 bits
A says For a qubit the length of the arrow fixes all three. The longer it is, the smaller they are.
cap The dashed line is the direction of the best bet. It runs along the arrow.
:::

1. By (8) the numbers λ are (1 + 0.6) ÷ 2 = 0.8 and (1 − 0.6) ÷ 2 = 0.2.
2. 1 ÷ 0.8 = 1.25, so the min-entropy is log₂ 1.25 = 0.09691 ÷ 0.30103 = 0.322 bits.
3. The purity is (1 + 0.36) ÷ 2 = 0.68. 1 ÷ 0.68 = 1.47059, so the collision entropy is log₂ 1.47059 = 0.16749 ÷ 0.30103 = 0.556 bits.
4. The ordinary entropy is h(0.8) = 0.722 bits.
5. The order of (118) holds: 0.322 ≤ 0.556 ≤ 0.722 ≤ 1, and 0.556 is less than 2 × 0.322 = 0.644.

Answer: 0.322, 0.556 and 0.722 bits. All three depend on the length of the arrow alone.

## Example 3 · The purity from two copies

Your colleague makes the same unknown state twice, and she does this 1,000 times. Each time you apply a CNOT and an H to the two copies and read both. The answer 11 comes up 125 times. How mixed is the state?

::: steps 54
0 word 2 2.4 copy 1
0 word 2 11.4 copy 2
0 stick 13 4 50 4 p
0 stick 13 13 50 13 p
0 box 16 0.6 14 15.8 k CNOT
0 box 34 0.8 7 6.4 k H
0 box 44 0.8 9 6.4 p read
0 box 44 9.8 9 6.4 p read
0 sum How mixed is the state?
0 says Two copies of the same state meet in two gates, and then both are read.
1 bar 0 21 86.8/1000 | 1,000 runs | 875 _ any other answer 875 ; 125 r 125
1 sum 125 ÷ 1,000 = 0.125
1 says The answer 11 is the one that two copies of a pure state never give. Here it came up 125 times.
2 bar 57 0 29.8 | purity | 0.75 g 0.75
2 sum 1 − 2 × 0.125 = 0.75
2 says Take it twice off 1, and you have the purity.
3 bar 0 32.4 41 | bits, from two draws | 0.415 l 0.415
3 sum log₂ (1 ÷ 0.75) = 0.415
3 says As doubt from two draws that is 0.415 bits.
4 bar 45.8 32.4 41 | length of the arrow | 0.7071 k 0.7071
4 sum r × r = 2 × 0.75 − 1 = 0.5, so r = 0.7071
4 says The purity also gives the length of the arrow.
5 bar 0 43.8 41 | bits, on average | 0.601 y 0.601
5 sum h(0.85355) = 0.601
5 says And from the length follows the ordinary entropy.
A note Purity 0.75
A sum purity 0.75, arrow 0.7071, entropy 0.601 bits
A says It could be the device that makes 0 or plus. The direction of the arrow is still unknown, and you did not need it.
cap The upper part is the circuit. The red piece of the first bar is the answer 11.
:::

1. The chance of 11 is 125 ÷ 1,000 = 0.125.
2. By (121) the purity is 1 − 2 × 0.125 = 0.75.
3. 1 ÷ 0.75 = 1.33333, so the collision entropy is log₂ 1.33333 = 0.12494 ÷ 0.30103 = 0.415 bits.
4. By (9), (1 + r × r) ÷ 2 = 0.75. So r × r = 0.5 and r = 0.7071.
5. The entropy is h((1 + 0.7071) ÷ 2) = h(0.85355) = 0.601 bits.

Answer: the purity is 0.75, so the state is mixed, with an arrow of the length 0.7071. You have found this out without learning the direction of the arrow.

## Example 4 · Entangled, by purity alone

Each run gives you and your friend two copies of a pair. You do the joint reading on your qubit and its copy, and he does it on his. Your own answer is 11 in 25 of 100 runs. In 13.5 of 100 runs the number of 11s on the two sides together is odd. Is the pair entangled?

::: steps 46
0 pair 14 4 22 linked
0 pair 50 4 22 linked
0 word ~25 8.4 copy 1
0 word ~61 8.4 copy 2
0 sum purity of a half = ?, purity of the pair = ?
0 says Two copies of one pair. You compare your half with its copy, and your friend compares his.
1 bar 0 14.4 86.8 | purity of your half | 0.5 y 0.5
1 sum 1 − 2 × 0.25 = 0.5
1 says Your own answer 11 comes one time in four. So your half is as mixed as a qubit can be.
2 bar 0 25.8 86.8 | purity of the whole pair | 0.73 g 0.73
2 sum 1 − 2 × 0.135 = 0.73
2 says For the pair as a whole you count the runs with an odd number of 11s. That gives 0.73.
3 stick 43.4 27.6 43.4 36.4 r
3 sum 0.5 < 0.73
3 says The half is more mixed than the whole. Without entanglement that never happens.
4 bar 0 37.2 86.8 | if it is a noisy pair, it is perfect with the chance | 0.8 k 0.8
4 sum (4 × 0.73 − 1) ÷ 3 = 0.64 and √0.64 = 0.8
4 says If the noise treats all directions alike, this is the noisy pair with w = 0.8.
5 sum √(1/3) = 0.577
5 says This test catches noisy pairs from 0.577 upward. The mirror flip caught them from one third.
A note Entangled
A sum 0.5 for the half, 0.73 for the pair
A says You never had to find out the table of the pair. The same trick works for systems of many atoms, where the table would be far too large.
cap The red mark stands at the purity of the half. The bar of the whole pair goes beyond it.
:::

1. The purity of your half is 1 − 2 × 0.25 = 0.5.
2. For the pair the same rule holds with the share of runs in which the number of 11s is odd. Its purity is 1 − 2 × 0.135 = 0.73.
3. The half has a lower purity than the whole, 0.5 against 0.73. By (122) the pair is entangled.
4. A noisy pair has the numbers (1 + 3 × w) ÷ 4 and three times (1 − w) ÷ 4, and the sum of their squares is (1 + 3 × w × w) ÷ 4. Set equal to 0.73 that gives w × w = (4 × 0.73 − 1) ÷ 3 = 0.64, so w = 0.8.
5. The test works for noisy pairs only if (1 + 3 × w × w) ÷ 4 is above 0.5. That is the case when w × w is above 1/3, so when w is above 0.577.

Answer: yes, because the half is more mixed than the whole. The test is a witness like those of part 11. It misses the noisy pairs between 0.333 and 0.577, which are entangled too.

## Example 5 · A key from 10,000 bits

After all repairs you and your friend hold 10,000 bits. For each bit the spy's best guess is right with the chance 0.8, and the bits have nothing to do with each other. How long can the key be if its distance from a perfect key should be at most 0.000000001?

::: steps 60
0 bar 0 0 86.8/10000 | the list | 10000 y 10,000 bits
0 sum length of the key = ?
0 says The spy has a hint about every bit. You want a key that is as good as perfect.
1 bar 0 11.6 86.8/10000 | one guess for the whole list | 3219 l 3,219 ; 6781 _ -
1 sum 10,000 × 0.32193 = 3,219.3
1 says To guess the whole list she has to be right 10,000 times in a row. That leaves 3,219 bits of doubt.
2 word 29.6 21.8 58 bits are given up for safety
2 sum 2 × log₂ 500,000,000 = 57.8 and 3,219 − 58 = 3,161
2 says The safety margin takes 58 bits, so a key of 3,161 bits is certainly fine.
3 bar 0 26.4 86.8/10000 | the same, without her luckiest cases | 6747 g 6,747 ; 3253 _ -
3 sum 1,764 × 2.3219 + 8,236 × 0.32193 = 6,747.2
3 says But being right every time is absurdly lucky. Leave out all runs in which she gets fewer than 1,764 bits wrong, and 6,747 bits are left.
4 bar 0 38.4 86.8/10000 | the key | 6689 k 6,689
4 sum 6,747 − 58 = 6,689
4 says With the same margin the key can have 6,689 bits.
5 bar 0 49.8 86.8/10000 | what the average would promise | 7219 r 7,219
5 sum 10,000 × 0.7219 = 7,219
5 says The ordinary entropy would promise 7,219 bits. That is too many for a list of this length.
A note 6,689 bits
A sum between 3,161 and 7,219: 6,689 bits
A says The longer the list, the closer the green bar comes to the red one. For short lists the difference is the price of being safe.
cap All bars use the same scale, on which the full width is 10,000 bits.
:::

1. She guesses the whole list with the chance 0.8^(10,000). For one bit log₂ 1.25 = 0.09691 ÷ 0.30103 = 0.32193, so the min-entropy of the list is 10,000 × 0.32193 = 3,219.3, which is 3,219 whole bits.
2. For the distance d = 0.000000001, 1 ÷ (2 × d) = 500,000,000, and log₂ 500,000,000 = 8.69897 ÷ 0.30103 = 28.9. Twice that is 57.8. By (124) a key of 3,219 − 58 = 3,161 bits is safe.
3. That is more careful than it needs to be. The chance that she gets fewer than 1,764 bits wrong is below 0.000000001, so leave those cases out as in Step 9. The likeliest list that is left has 1,764 wrong bits, each with the chance 0.2, and 8,236 right ones. log₂ 5 = 0.69897 ÷ 0.30103 = 2.3219, so its chance gives 1,764 × 2.3219 + 8,236 × 0.32193 = 6,747.2, which is 6,747 whole bits.
4. The key can then have 6,747 − 58 = 6,689 bits. The cases left out add another 0.000000001 to the distance.
5. The ordinary entropy is 10,000 × h(0.8) = 7,219 bits, and by (126) the count of line 3 climbs toward it when the list gets longer.

Answer: about 6,689 bits. The plain min-entropy would have given 3,161, and the average would have promised 7,219, which this list cannot keep.
