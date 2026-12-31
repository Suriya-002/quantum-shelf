---
title: Codes inside codes: the threshold
---

## Practice sums

1. A code has c = 10. What is its threshold?
2. The same code starts at p = 0.01. What is the error rate after one level and after two?
3. You have c = 21 and p = 0.0476. What happens from level to level?
4. How many qubits do five levels of Steane's code need?
5. How many levels do you need for c = 21, p = 0.0001 and the target 10^(−15)?
6. What is the distance of three levels of Steane's code? How many errors could a perfect repair handle?
7. How many errors at bad places are enough to fool the repair level by level with three levels?
8. A round has 50 places where an error can happen, and any two of them may spoil the stored qubit. Give a safe value for the threshold.
9. With c = 1,000 and p = 0.0005, work out x and the error rates after one, two and three levels.
10. How large is N^0.356 for N = 49? Compare it with 2^L.
11. (Think) A code repairs two errors, so its rate is P = c × p^3. Where is its threshold, and what does a second level give?
12. (Think) Two codes have the same threshold, one with 5 qubits per level and one with 7. Is the smaller one always better?
13. (Think) Your machine sits exactly at the threshold. Somebody makes its qubits twice as good. How much does that help?

## Solutions

1. By (100), 1 ÷ 10 = 0.1.
2. 10 × 0.0001 = 0.001, then 10 × 0.000001 = 0.00001.
3. x = 21 × 0.0476 = 1, and 1 squared is 1. In the rough formula nothing changes. With the exact formula the code still helps a little.
4. 7^5 = 16,807.
5. log₁₀ (21 × 10^(−15)) = −13.678 and log₁₀ 0.0021 = −2.678. The quotient is 5.1, so 2^3 = 8 is enough and L = 3, which is 343 qubits.
6. 3^3 = 27, and by (49) up to 13 errors.
7. By (105), 2^3 = 8.
8. C(50, 2) = 1,225, so at least 1 ÷ 1,225 = 0.00082.
9. x = 0.5. The squares are 0.25, 0.0625 and 0.0039, so the rates are 0.00025, 0.0000625 and 0.0000039.
10. log₁₀ 49 = 1.690, times 0.356 is 0.602, and 10^(0.602) = 4.0. That is 2^2.
11. P < p means c × p^2 < 1, so p < 1 ÷ √c. A second level gives c × (c × p^3)^3 = c^4 × p^9. The exponent grows by a factor of 3 at every level, faster than with one repaired error.
12. No. What counts is the error rate for a given number of qubits, and how many gates the checks need. The five-qubit code has checks that mix X and Z and are harder to ask, so in a real circuit its c can be larger.
13. A lot. From x = 1 it goes to x = 0.5, and from there every level squares it. Before that no number of qubits would have helped.

## Common mistakes

- Taking the threshold for the goal. At the threshold a larger code does nothing, and you want to be well below it.
- Multiplying in place of squaring. From one level to the next the exponent doubles.
- Forgetting to divide by c at the end. (99) gives c × P and not P.
- Comparing thresholds that were computed with different assumptions. With perfect checks it is 0.05, and with faulty ones it is far lower.
- Rounding L down. If 2^L has to be at least 4.06, four is not enough.

## All results on one sheet

| What | Formula |
|---|---|
| One level | P ≤ c × p^2, with c = 21 for Steane's code |
| L levels | c × P_L = (c × p)^(2^L) |
| Threshold | p = 1 ÷ c |
| Exact border for Steane's code, perfect checks | p = 0.0579 |
| Levels for a target ε | 2^L ≥ log (c × ε) ÷ log (c × p) |
| Qubits | 7^L |
| 2^L in terms of the qubits | N^0.356 |
| Distance | 3^L |
| Errors that can fool the repair level by level | 2^L |
| Faulty checks with G places | c ≤ C(G, 2) |
