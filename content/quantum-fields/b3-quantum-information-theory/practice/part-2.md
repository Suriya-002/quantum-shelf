---
title: The entropy of a quantum state, and what two systems share
---

## Practice sums

1. The arrow of a qubit has the length 0.6. What is its entropy?
2. What is the entropy of the state [[0.6; 0.8]]?
3. A device makes plus nine times in ten and minus one time in ten. What is the entropy of its qubits?
4. A qubit's arrow has the length 0.5, and you read along a direction on which its shadow is 0.4. How much doubt does your reading leave, and how much does the best reading leave?
5. (Think) A reading of plus along Z has two even answers. Why is the entropy of plus 0 and not 1 bit?
6. You share the pair of lesson 5 whose Z readings are 00 nine times in ten and 11 one time in ten. Find S(A), S(A, B), I(A ; B) and S(A given B).
7. Two separate qubits come from the device of sum 3, one for you and one for your friend. Find S(A, B) and I(A ; B).
8. You believe that a device makes 0 or 1 with even odds, and in fact it makes plus every time. Find S(ρ ‖ σ).
9. You believe that a device makes 0 or 1 with even odds, and in fact it makes 0 nine times in ten and 1 one time in ten. Find S(ρ ‖ σ).
10. (Think) You believe that a device makes 0 every time, and in fact it makes 1 now and then. What does (19) give, and what does that mean?
11. A machine succeeds in making a perfect pair with chance 0.6 and hands out two random qubits otherwise. Find the numbers λ of the pair and S(A, B). Is S(A given B) below zero?
12. Check (23) on the state GHZ.
13. (Think) A device chooses between three pure states of a qubit with chances 1/3 each. The device knows log₂ 3 = 1.585 bits. How many bits can the qubit hold at most?

## Solutions

1. By (12), S = h((1 + 0.6) ÷ 2) = h(0.8) = 0.722 bits.
2. It is a pure state, with r = 1, so S = h(1) = 0.
3. Its arrow is 0.9 × (1, 0, 0) + 0.1 × (−1, 0, 0) = (0.8, 0, 0), so r = 0.8 and S = h(0.9) = 0.469 bits. Plus and minus are opposites, so the qubit holds all that the device knows.
4. Your reading: (1 + 0.4) ÷ 2 = 0.7, and h(0.7) = 0.881 bits. The best reading: (1 + 0.5) ÷ 2 = 0.75, and h(0.75) = 0.811 bits.
5. The entropy counts the doubt that the best reading leaves. For plus the best reading is along X, and its answer is certain. The random answers along Z are how a known state behaves, and no fact about the qubit is missing.
6. Each half has the table [[0.9, 0; 0, 0.1]], so S(A) = S(B) = 0.469. The pair is pure, so S(A, B) = 0. Then I(A ; B) = 0.469 + 0.469 − 0 = 0.938 bits, and S(A given B) = 0 − 0.469 = −0.469 bits.
7. By (16), S(A, B) = 0.469 + 0.469 = 0.938 bits, and by (17), I(A ; B) = 0.938 − 0.938 = 0.
8. The belief has μ₁ = μ₂ = 0.5, so every answer is planned to cost log₂ 2 = 1 bit, whatever the reading. S(ρ) = 0, so S(ρ ‖ σ) = 1 − 0 = 1 bit.
9. The average cost is again 1 bit, and S(ρ) = 0.469. So S(ρ ‖ σ) = 1 − 0.469 = 0.531 bits.
10. The planned chance μ₂ of the answer 1 is 0, so its cost log₂(1 ÷ 0) grows beyond every number, and S(ρ ‖ σ) is infinite. It means that one single answer 1 proves you wrong beyond doubt, because your belief said that it can never come.
11. For the perfect pair: 0.6 + 0.4 × 0.25 = 0.7. For each of the other three: 0.4 × 0.25 = 0.1. The logs: 1 ÷ 0.7 = 1.42857, and log₂ 1.42857 = 0.15490 ÷ 0.30103 = 0.515. log₂ 10 = 3.322. S(A, B) = 0.7 × 0.515 + 0.3 × 3.322 = 0.3605 + 0.9966 = 1.357 bits. S(A given B) = 1.357 − 1 = 0.357 bits, which is not below zero. Part 5 shows that this pair is entangled all the same, so the sign of S(A given B) does not catch every entangled pair.
12. S(A, B) = 1, S(B, C) = 1, S(A, B, C) = 0 and S(B) = 1. The left side is 1 + 1 = 2, and the right side is 0 + 1 = 1.
13. One bit at most, because by (12) no qubit holds more. So at least 0.585 bits of what the device knows never reach the qubit.

## Common mistakes

- Taking the entropy of whatever reading you happened to choose. The entropy of the state belongs to the best reading, along the arrow.
- Counting quantum randomness as doubt. A pure state has the entropy 0, however random some of its readings are.
- Expecting the entropy of a mixture to equal the entropy of the device's choice. That holds only when the states are opposites.
- Adding the entropies of two halves without asking whether they are linked. (16) is for separate systems only.
- Being afraid of a minus sign in S(A given B). For entangled systems it is allowed, and it carries information.
- Comparing special directions that do not match. In (19) the chances p₁ and p₂ belong to the special directions of the belief σ, not to those of ρ.

## All results on one sheet

| What | Formula |
|---|---|
| Doubt left by a reading | h((1 + c) ÷ 2), with the shadow c |
| Entropy of a qubit | S(ρ) = h((1 + r) ÷ 2) |
| Entropy of any system | S(ρ) = λ₁ × log₂(1 ÷ λ₁) + λ₂ × log₂(1 ÷ λ₂) + … |
| Halves of a pure pair | S(your half) = S(her half) |
| What a qubit holds of its device's choice | S(ρ) ≤ h(p₁) |
| Separate systems | S(A, B) = S(A) + S(B) |
| Mutual information | I(A ; B) = S(A) + S(B) − S(A, B) |
| Conditional entropy | S(A given B) = S(A, B) − S(B), which can be below zero |
| Relative entropy | S(ρ ‖ σ) = p₁ × log₂(1 ÷ μ₁) + p₂ × log₂(1 ÷ μ₂) − S(ρ) ≥ 0 |
| Strong subadditivity | S(A, B) + S(B, C) ≥ S(A, B, C) + S(B) |
| 0 or plus with even odds | 0.601 bits |
| A perfect pair | S(A, B) = 0, I(A ; B) = 2, S(A given B) = −1 |
