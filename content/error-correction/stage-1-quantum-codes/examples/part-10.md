---
title: Codes inside codes: the threshold
---

## Example 1 · Three levels from one in a thousand

Your qubits have the error rate p = 0.001. Follow Steane's code through three levels.

::: steps 36
0 disc 4 4.4 7 y
0 word 12 2.8 1 qubit
0 card 46 2 0.001
0 sum c = 21, p = 0.001
0 says One bare qubit with one error in a thousand rounds.
1 dots 0 11.6 7 2.8/.55 | y7
1 word 26 11.4 7 qubits
1 card 46 10.6 2.1 × 10^(−5)
1 sum 21 × 0.001^2 = 0.000021
1 says The first level squares the error rate and multiplies it by 21.
2 dots 0 18.4 14 1.35/.32 | y49
2 word 26 20.4 49 qubits
2 card 46 19.6 9.3 × 10^(−9)
2 sum 21 × 0.000021^2 = 0.0000000093
2 says The second level does the same with the new rate.
3 dots 0 27.6 35 .5/.16 | y343
3 word 26 29.4 343 qubits
3 card 46 28.6 1.8 × 10^(−15)
3 sum 21 × (9.3 × 10^(−9))^2 = 1.8 × 10^(−15)
3 says And the third one once more. The number of zeros roughly doubles with every level.
A note 343 qubits
A sum 1.8 × 10^(−15)
A says That is about one error in 500 million million rounds, made out of qubits with one error in a thousand.
cap Every level takes seven times as many qubits.
:::

1. By (98) the first level gives 21 × 0.001^2 = 0.000021.
2. The second level gives 21 × 0.000021^2 = 0.0000000093.
3. The third level gives 21 × (9.3 × 10^(−9))^2 = 1.8 × 10^(−15).

Answer: 1.8 × 10^(−15) with 343 qubits. By (99) you get the same in one go: 0.021^8 ÷ 21.

## Example 2 · Starting on the wrong side

Now the qubits are worse and have p = 0.06. Follow the exact formula (84) through three levels.

::: steps 40
0 cols 6 6 76 22/0.08 | 0.06 y 0.06 / bare ; 1:0.0618 r 0.0618 / 7 ; 2:0.0651 r 0.0651 / 49 ; 3:0.0715 r 0.0715 / 343
0 word 0 34 qubits:
0 sum x = 21 × 0.06 = 1.26
0 says Six errors in a hundred rounds. The number x is above 1, so (100) says that the code will hurt.
1 sum 1 − 0.94^7 − 7 × 0.06 × 0.94^6 = 0.0618
1 says One level makes the rate a little larger.
2 sum 1 − 0.9382^7 − 7 × 0.0618 × 0.9382^6 = 0.0651
2 says The second level starts from the worse value and makes it worse again.
3 sum 1 − 0.9349^7 − 7 × 0.0651 × 0.9349^6 = 0.0715
3 says With 343 qubits you are worse off than with one.
A note More is worse
A sum 0.06 → 0.0618 → 0.0651 → 0.0715
A says Below the border at 0.0579 every column would be lower than the one before it.
cap The columns show the error rate after each level.
:::

1. One level: 1 − 0.94^7 − 7 × 0.06 × 0.94^6 = 1 − 0.64848 − 0.28974 = 0.0618.
2. Two levels: put p = 0.0618 into the same formula and get 0.0651.
3. Three levels: put p = 0.0651 into it and get 0.0715.

Answer: the rate climbs from 0.06 to 0.0618, 0.0651 and 0.0715. Here p is above the border (101), so every level hurts.

## Example 3 · Levels for a target

Your qubits have p = 0.01, and the program needs an error rate of 10^(−12). How many levels and how many qubits do you need?

::: steps 33
0 word 0 0 target: 10^(−12)
0 sum 2^L ≥ log (c × ε) ÷ log (c × p)
0 says The qubits are ten times worse than in example 1, but they are still below the threshold.
1 word 0 6.6 log, target:
1 card 22 6 −10.678
1 sum log₁₀ (21 × 10^(−12)) = −10.678
1 says The logarithm of the target, multiplied by 21 first.
2 word 0 13 log, start:
2 card 22 12.4 −0.678
2 sum log₁₀ (21 × 0.01) = log₁₀ 0.21 = −0.678
2 says And the logarithm of the starting rate, treated in the same way.
3 scale 4 27 78 0 16 | 0 2 4 8 16
3 mark 15.75 4 r 15.75
3 sum 10.678 ÷ 0.678 = 15.75
3 says The number of squarings has to reach 15.75. Levels give 2, 4, 8 and 16.
4 card 46 6 L = 4
4 card 46 12.4 2,401 qubits
4 sum 2^4 = 16 and 7^4 = 2,401
4 says Eight is too small and sixteen is enough, so it takes four levels.
A note Seven times the price
A sum 4 levels, 2,401 qubits
A says With p = 0.001 three levels were enough. Ten times worse qubits cost seven times as many of them.
cap The ticks on the line are the values of 2, 4, 8 and 16 for one to four levels.
:::

1. log₁₀ (c × ε) = log₁₀ (21 × 10^(−12)) = 1.322 − 12 = −10.678.
2. log₁₀ (c × p) = log₁₀ 0.21 = −0.678.
3. By (102), 2^L ≥ 10.678 ÷ 0.678 = 15.75.
4. 2^3 = 8 is too small and 2^4 = 16 is enough, so L = 4 and the code has 7^4 = 2,401 qubits.

Answer: four levels and 2,401 qubits.

## Example 4 · Three inside three inside three

Use the vote among three inside itself, three levels deep, for bits that are flipped with p = 0.1. Compare it with one vote among all 27 copies.

::: steps 38
0 word 0 1 1 copy
0 card 32 .4 0.1
0 sum P = 3 × p^2 − 2 × p^3
0 says One bit in ten is flipped. Each level replaces every bit by three.
1 word 0 9 3 copies
1 card 32 8.4 0.028
1 sum 3 × 0.1^2 − 2 × 0.1^3 = 0.028
1 says One level is the vote among three from part 1.
2 word 0 17 9 copies
2 card 32 16.4 0.00231
2 sum 3 × 0.028^2 − 2 × 0.028^3 = 0.00231
2 says The second level votes among three votes.
3 word 0 25 27 copies
3 card 32 24.4 0.000016
3 sum 3 × 0.00231^2 − 2 × 0.00231^3 = 0.000016
3 says The third level votes among those. It fails if eight copies at bad places are flipped.
4 word 0 33 27 copies, one vote
4 card 56 32.4 0.000000056
4 sum sum over k from 14 to 27 of (T4) = 0.000000056
4 says A single vote among all 27 fails only if 14 of them are flipped. That is about 280 times rarer.
A note Votes waste something
A sum 0.000016 against 0.000000056
A says The small votes throw away how close they were. That is what (105) says about codes too.
cap The chance that the final answer is wrong.
:::

1. By (7), one level gives 3 × 0.1^2 − 2 × 0.1^3 = 0.028.
2. Two levels give 3 × 0.028^2 − 2 × 0.028^3 = 0.00231.
3. Three levels give 3 × 0.00231^2 − 2 × 0.00231^3 = 0.000016.
4. One vote among 27 fails with 14 or more flips. Adding up (T4) from 14 to 27 gives 0.000000056.

Answer: 0.000016 level by level, and 0.000000056 with one vote among all 27 copies. The levels are easy to handle, and they are not the best you can do.

## Example 5 · Close to the threshold, and well below it

A careful circuit has c = 4,950, so its threshold is 0.0002. One machine has p = 0.0001 and another one has p = 0.00001. How many levels does each of them need for an error rate of 10^(−9)?

::: steps 32
0 word 0 0 first machine
0 word 46 0 second machine
0 sum x = c × p
0 says The second machine is only ten times better than the first one.
1 card 0 5 x = 0.495
1 card 46 5 x = 0.0495
1 sum 4,950 × 0.0001 = 0.495 and 4,950 × 0.00001 = 0.0495
1 says The first machine is at half of the threshold, the second one at a twentieth.
2 word 0 12.4 needed: x^m
2 card 26 11.8 5 × 10^(−6)
2 sum c × ε = 4,950 × 10^(−9) = 0.00000495
2 says Both have to bring x down to the same small number.
3 word 0 19.4 m = 17.4
3 word 46 19.4 m = 4.06
3 sum −5.305 ÷ −0.3054 = 17.4 and −5.305 ÷ −1.3054 = 4.06
3 says By (102) the first machine needs the exponent 17.4 and the second one 4.06.
4 card 0 26 5 levels
4 card 46 26 3 levels
4 sum 2^5 = 32 ≥ 17.4 and 2^3 = 8 ≥ 4.06
4 says The exponents you can have are 2, 4, 8, 16 and 32, so it is five levels against three.
A note 49 times cheaper
A sum 7^5 = 16,807 against 7^3 = 343 qubits
A says Being below the threshold is enough in principle. Being well below it is what makes a code affordable.
cap Two machines with the same circuit and different error rates.
:::

1. x = c × p is 4,950 × 0.0001 = 0.495 for the first machine and 4,950 × 0.00001 = 0.0495 for the second one.
2. The target is c × ε = 4,950 × 10^(−9) = 0.00000495, with the logarithm −5.305.
3. The logarithms of x are −0.3054 and −1.3054, so by (102) 2^L has to be at least 17.4 or 4.06.
4. That means L = 5 for the first machine and L = 3 for the second one.

Answer: five levels with 7^5 = 16,807 qubits against three levels with 7^3 = 343 qubits.
