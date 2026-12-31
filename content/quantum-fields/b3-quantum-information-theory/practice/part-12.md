---
title: Rényi and min-entropy: one guess, two draws, the whole family, purity in the laboratory, the length of a key
---

## Practice sums

1. Four letters have the chances 1/2, 1/4, 1/8 and 1/8. Find the min-entropy, the collision entropy and the entropy.
2. Your best guess is right one time in 1,000. How large is the min-entropy?
3. All eight lockers are equally likely. Find all four counts.
4. A qubit has an arrow of length 0.8. Find its min-entropy and its collision entropy.
5. For which qubit are all the counts 0, and for which are they all 1?
6. In the test with two copies the answer 11 comes up 9 times in 100. Find the purity and the length of the arrow.
7. How often does 11 come up for two copies of the centre of the ball?
8. The purity of one half of a pair is 0.6, and the purity of the whole pair is 0.5. What does that prove?
9. A spy guesses a whole list with chance 1/32. How many bits of min-entropy does the list have for her?
10. A list has 500 bits of min-entropy for the spy. How long may the key be for a distance of 0.000001?
11. You make the key 10 bits shorter than sum 10 allows. What happens to the distance?
12. (Think) Somebody says that a password list is safe because its entropy is 20 bits. What do you ask back?
13. (Think) Why did parts 7 and 10 get by with the ordinary entropy?

## Solutions

1. The largest chance is 1/2, so the min-entropy is 1 bit. The squares add up to 1/4 + 1/16 + 1/64 + 1/64 = 0.34375, so H₂ = log₂(1 ÷ 0.34375) = 1.541 bits. The entropy is 1/2 × 1 + 1/4 × 2 + 2 × 1/8 × 3 = 1.75 bits.
2. log₂ 1,000 = 9.97 bits.
3. The largest chance is 1/8, two draws agree with the chance 8 × 1/64 = 1/8, and the count is 8. All four come to log₂ 8 = 3 bits.
4. By (120) the min-entropy is 1 − log₂ 1.8 = 1 − 0.848 = 0.152 bits, and the collision entropy is 1 − log₂ 1.64 = 1 − 0.714 = 0.286 bits.
5. For a pure state, r = 1, they are all 0. (The count of cases is then log₂ 1 = 0 as well.) At the centre of the ball, r = 0, they are all 1.
6. By (121) the purity is 1 − 0.18 = 0.82. Then r × r = 2 × 0.82 − 1 = 0.64, and r = 0.8.
7. The purity is 0.5, so the chance is (1 − 0.5) ÷ 2 = 0.25.
8. Nothing. The half is purer than the whole, which happens without entanglement too. Only a half that is more mixed than the whole would have been a proof.
9. log₂ 32 = 5 bits.
10. 1 ÷ (2 × 0.000001) = 500,000 and log₂ 500,000 = 18.93. By (124), k = 500 − 2 × 18.93 = 462.1, so 462 whole bits.
11. Every two bits cut it in half, so ten bits divide it by 2^5 = 32. It falls to about 0.00000003.
12. How often the most popular password occurs. The entropy is an average over all passwords, and a thief tries the most popular one first.
13. Because they dealt with long runs of separate draws. By (126) the min-entropy per draw then comes as close to the ordinary entropy as you like, once the lucky cases are left out.

## Common mistakes

- Working out the size of a key from the ordinary entropy. It is an average, and the spy needs to be lucky only once.
- Taking the smallest chance for the min-entropy. The name speaks of the smallest entropy, and that belongs to the largest chance.
- Mixing up purity and collision entropy. The purity is the chance that two draws agree, and the entropy is the log of 1 divided by it.
- Reading a pure half and a mixed whole as a sign of entanglement. It is the other way round.
- Forgetting the margin in (124). A key as long as the min-entropy is not safe.
- Using the min-entropy of a long list without leaving out the lucky cases. That is safe, but it throws away most of the key.

## All results on one sheet

| What | Formula |
|---|---|
| Min-entropy | log₂(1 ÷ largest chance) |
| Collision entropy | H₂ = log₂(1 ÷ (p₁ × p₁ + p₂ × p₂ + …)) |
| The order | min-entropy ≤ H₂ ≤ H ≤ log₂ N, and H₂ ≤ 2 × min-entropy |
| The family | H<sub>α</sub> = log₂(p₁^(α) + p₂^(α) + …) ÷ (1 − α) |
| For a qubit | min-entropy 1 − log₂(1 + r), collision entropy 1 − log₂(1 + r × r) |
| Purity from two copies | 1 − 2 × (chance of 11) |
| A sign of entanglement | the purity of a part is below the purity of the whole |
| Distance of a key of k bits | at most 0.5 × √(2^(k − H₂)) |
| Length of a safe key | min-entropy − 2 × log₂(1 ÷ (2 × d)) |
| Long runs | the min-entropy per draw climbs to the ordinary entropy |
