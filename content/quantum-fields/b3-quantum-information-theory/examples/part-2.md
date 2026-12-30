---
title: The entropy of a quantum state, and what two systems share
---

## Example 1 · A device with uneven odds

The device of worked example 3 in part 1 makes 0 one time in four and plus three times in four. You want the entropy of the qubit, and you want to compare it with what the device knows.

1. Its arrow (0.75, 0, 0.25) has the length r = √0.625 = 0.7906.
2. By (8) the numbers λ are (1 + 0.7906) ÷ 2 = 0.8953 and (1 − 0.7906) ÷ 2 = 0.1047.
3. For the first: 1 ÷ 0.8953 = 1.11694, and log₂ 1.11694 = 0.04803 ÷ 0.30103 = 0.160. For the second: 1 ÷ 0.1047 = 9.5511, and log₂ 9.5511 = 0.98005 ÷ 0.30103 = 3.256.
4. By (13), S = 0.8953 × 0.160 + 0.1047 × 3.256 = 0.1432 + 0.3409 = 0.484 bits.
5. The device's own choice has the entropy h(0.75) = 0.811 bits.

Answer: the qubit holds 0.484 bits of the 0.811 that the device knows, as (15) allows. The other 0.327 bits cannot be read out of the qubit by anyone, because 0 and plus overlap.

## Example 2 · A noisy pair

A machine tries to make perfect pairs. Eight times in ten it succeeds, and two times in ten it hands out two random qubits. You want the entropy of the pair and the information its halves share.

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

1. Both tables have nothing in their corners, so the special directions of both are along Z, and the reading along Z gives p₁ = 0.9 and p₂ = 0.1.
2. The planned costs: 1 ÷ 0.8 = 1.25, and log₂ 1.25 = 0.09691 ÷ 0.30103 = 0.322. 1 ÷ 0.2 = 5, and log₂ 5 = 0.69897 ÷ 0.30103 = 2.322.
3. The average cost is 0.9 × 0.322 + 0.1 × 2.322 = 0.2898 + 0.2322 = 0.522 bits.
4. S(ρ) = h(0.9) = 0.469 bits.
5. By (19), S(ρ ‖ σ) = 0.522 − 0.469 = 0.053 bits.

Answer: 0.053 bits per qubit. By the Stein lemma the chance of still being fooled falls like 2^(−0.053 × n), so it takes about 1 ÷ 0.053 = 18.9 qubits, call it nineteen, to cut that chance in half once. The two devices are very alike, and it takes a long run to tell them apart.

## Example 4 · The right odds along the wrong direction

You believe that a device makes plus with chance 0.9 and minus with chance 0.1. In fact it makes 0 with chance 0.9 and 1 with chance 0.1. The odds are right and the direction is wrong.

1. The special directions of your belief are along X, with μ₁ = 0.9 and μ₂ = 0.1.
2. The real table is [[0.9, 0; 0, 0.1]]. Its corners are 0, so a reading along X gives plus and minus with even odds: p₁ = p₂ = 0.5.
3. The average cost is 0.5 × 0.152 + 0.5 × 3.322 = 1.737 bits.
4. S(ρ) = 0.469 bits, so S(ρ ‖ σ) = 1.737 − 0.469 = 1.268 bits.

Answer: 1.268 bits per qubit, about 24 times as much as in example 3. Believing in the wrong direction is a far bigger mistake here than believing in slightly wrong odds, and you find out within a few qubits.

## Example 5 · Three qubits in the state W

Three people hold one qubit each of the state W, which is 001, 010 and 100 with the same number √(1 ÷ 3) in front of each. You want to check (22) on it.

1. Any one qubit is 1 in one case out of three and 0 in two cases out of three. The two cases with a 0 leave the other two qubits in states that are opposites of the one with a 1, so its table has empty corners and the numbers λ are 0.6667 and 0.3333.
2. S(A) = h(0.6667). 1 ÷ 0.6667 = 1.49993, and log₂ 1.49993 = 0.17607 ÷ 0.30103 = 0.585. 1 ÷ 0.3333 = 3.0003, and log₂ 3.0003 = 0.47716 ÷ 0.30103 = 1.585. So S(A) = 0.6667 × 0.585 + 0.3333 × 1.585 = 0.3900 + 0.5283 = 0.918 bits.
3. All three together are pure, so S(A, B, C) = 0.
4. Two of them are what is left of a pure state when the third is taken away, so by (14) their entropy is that of the third: S(A, B) = S(B, C) = 0.918 bits.
5. I(A ; B) = 0.918 + 0.918 − 0.918 = 0.918 bits.
6. I(A ; B and C) = 0.918 + 0.918 − 0 = 1.836 bits.

Answer: A shares 0.918 bits with B alone and 1.836 bits with B and C together, so (22) holds. A second look at line 4 shows how useful (14) is: it gave the entropy of two qubits without writing down their table.
