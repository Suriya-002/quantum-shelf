---
title: Entanglement: ebits, concurrence, the PPT test, cost and yield, GHZ, W and graph states
---

## Practice sums

1. Find C and E for the pair [[0.8; 0; 0; 0.6]].
2. Is the pair [[0.5; −0.5; 0.5; −0.5]] entangled? If not, split it.
3. You apply a Hadamard gate to your half of the pair in sum 1. What happens to E?
4. You read your half of a perfect pair along Z. How much entanglement is left, and does that agree with (54)?
5. Your pair is [[√0.9; 0; 0; √0.1]]. With which chance can you filter a perfect pair out of it, and what is the best rate when you hold many copies?
6. A noisy pair is perfect with chance w = 0.5. Is it entangled? Find its negativity and its concurrence.
7. A noisy pair has w = 0.3. What does the PPT test say?
8. A noisy pair has w = 0.6. Find C and the cost in ebits, using √0.84 = 0.9165.
9. For w = 0.6, S(A, B) is 1.357 bits. What does (59) say about the yield, and does that mean that nothing can be distilled?
10. Do one round of (60) with F = 0.7.
11. What does (60) give for F = 0.5, and what does that mean?
12. (Think) You and your friend hold two cards with the same random letter. Which of the results of this part shows that the cards are not entangled?
13. (Think) Three people share a GHZ state. One of them reads their qubit along Z and tells the others the answer. What do the others have then?

## Solutions

1. C = 2 × 0.8 × 0.6 = 0.96. The half is [[0.64, 0; 0, 0.36]], so E = h(0.64). 1 ÷ 0.64 = 1.5625, and log₂ 1.5625 = 0.19382 ÷ 0.30103 = 0.644. 1 ÷ 0.36 = 2.77778, and log₂ 2.77778 = 0.44370 ÷ 0.30103 = 1.474. E = 0.64 × 0.644 + 0.36 × 1.474 = 0.4122 + 0.5306 = 0.943 ebits.
2. α × δ = −0.25 and β × γ = −0.25, so C = 0. It is plus next to minus: [[0.7071; 0.7071]] ⊗ [[0.7071; −0.7071]] = [[0.5; −0.5; 0.5; −0.5]].
3. Nothing. A gate on your side turns the arrow of your half and does not change its length.
4. None. After the reading both qubits are in 0 or both are in 1, which is a split pair each time. The average is 0 ebits, below the 1 ebit from before, so (54) holds.
5. By Step 4 the chance is 0.2 for one pair. With many copies the rate comes as close as you want to 0.469 perfect pairs per copy.
6. Yes, since 0.5 is above one third. By (57) the lowest number is (1 − 1.5) ÷ 4 = −0.125, so the negativity is 0.125. By (58), C = (1.5 − 1) ÷ 2 = 0.25.
7. The lowest number is (1 − 0.9) ÷ 4 = 0.025, which is not below 0. For two qubits that settles it: the pair is not entangled.
8. C = (1.8 − 1) ÷ 2 = 0.4, and the larger λ is (1 + 0.9165) ÷ 2 = 0.9583. The logs with one more place: 1 ÷ 0.9583 = 1.04351, and log₂ 1.04351 = 0.018497 ÷ 0.30103 = 0.0614. 1 ÷ 0.0417 = 23.98082, and log₂ 23.98082 = 1.37986 ÷ 0.30103 = 4.5838. The cost is 0.9583 × 0.0614 + 0.0417 × 4.5838 = 0.0588 + 0.1911 = 0.250 ebits.
9. (59) gives 1 − 1.357 = −0.357, which promises nothing. It does not mean that nothing can be distilled. Rounds of (60) can raise F first, and then the block method pays off.
10. e = 0.3 ÷ 3 = 0.1. The upper part is 0.49 + 0.01 = 0.5, and the lower part is 0.49 + 0.14 + 0.05 = 0.68. F = 0.5 ÷ 0.68 = 0.7353, and the pair is kept with chance 0.68.
11. e = 0.5 ÷ 3 = 0.1667. The upper part is 0.25 + 0.0278 = 0.2778, and the lower part is 0.25 + 0.1667 + 0.1389 = 0.5556. F = 0.2778 ÷ 0.5556 = 0.5. The pair does not get better. At F = 0.5 the noisy pair has w = 1/3, and by (57) that is the point where the entanglement ends.
12. Their table is a mixture of 00 and 11, two split pairs, so it has the form (55). The mirror flip leaves it as it is, and no number λ is below 0.
13. If the answer was 0 the others hold 00, and if it was 1 they hold 11. Both are split pairs, so the reading along Z destroyed the entanglement of the other two. (Had the third person read along X and told the answer, the other two would be left with a perfect pair.)

## Common mistakes

- Using (50) for a mixed pair. The entropy of a half counts entanglement only when the pair as a whole is pure. For the two cards each half has one bit and there is no entanglement.
- Taking chances for the four numbers. The pair is described by the numbers before squaring, and a minus sign among them can matter.
- Reading a lucky filter as creation. One pair can go up to 1 ebit, and the average over all results still goes down.
- Applying the mirror flip to both halves. The test needs it on one half only.
- Mixing up cost and yield. For noisy pairs the cost is higher.
- Expecting (60) to work from any start. Below F = 0.5 there is nothing left to purify.

## All results on one sheet

| What | Formula |
|---|---|
| Entanglement of a pure pair | E = S(your half) |
| Concurrence of a pure pair | C = 2 × \|α × δ − β × γ\| |
| From C to E | E = h((1 + √(1 − C × C)) ÷ 2) |
| Mixing raises entropy | S(q₁ × ρ₁ + q₂ × ρ₂) ≥ q₁ × S(ρ₁) + q₂ × S(ρ₂) |
| Local work | the average entanglement can only stay or fall |
| PPT test | a number λ below 0 after the mirror flip of one half means entangled |
| Noisy pair | lowest number (1 − 3 × w) ÷ 4, entangled when w is above 1/3 |
| Its concurrence | C = (3 × w − 1) ÷ 2 |
| Yield of the block method | at least S(B) − S(A, B) |
| Two pairs for one | F becomes (F × F + e × e) ÷ (F × F + 2 × F × e + 5 × e × e) |
| Losing one of three | GHZ leaves nothing, W leaves entanglement |
| Two dots and a line | a perfect pair |
