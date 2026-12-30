---
title: Channels: the list of events, the two rules, the environment picture, the fingerprint
---

## Practice sums

1. Apply the X gate to the table [[0.9, 0.3; 0.3, 0.1]], and check the result with the arrow.
2. Plus goes through the phase flip channel with f = 0.25. Find its table and its arrow.
3. A qubit in 0 goes through the bit flip channel with f = 0.3. Find its table and its entropy.
4. (Think) Which states does the bit flip channel leave alone, whatever f is, and why?
5. A qubit in 1 goes through the depolarizing channel with q = 0.4. Find its table.
6. Plus goes through amplitude damping with g = 0.19. Find its arrow and its table.
7. A qubit goes through two bit flip channels in a row, each with f = 0.1. Which single bit flip channel does the same?
8. Is the list [[1, 0; 0, 0]] and [[0, 0; 0, 1]] a channel? What does it do to the table [[p, q; s, u]]?
9. Someone lists only one event, K = [[1, 0; 0, 0.9]]. What is wrong, and which second event would repair the list if the missing chance goes from 1 to 0?
10. Which state does every qubit approach when it goes through amplitude damping again and again? And which one under the depolarizing channel?
11. Write down the fingerprint of the channel that does nothing, and the fingerprint of the depolarizing channel with q = 1.
12. (Think) A chip has T1 = 50 microseconds. A paper reports T2 = 120 microseconds for the same qubit. What do you say?
13. (Think) The environment picture says that your qubit's lost information sits in the environment. Why can you not get it back with a gate on your qubit?

## Solutions

1. By Step 1 the diagonal trades places and so do the corners: [[0.1, 0.3; 0.3, 0.9]]. The arrow goes from (0.6, 0, 0.8) to (0.6, 0, −0.8). z has turned its sign over and x has stayed.
2. The factor is 1 − 2 × 0.25 = 0.5, so the table is [[0.5, 0.25; 0.25, 0.5]] and the arrow is (0.5, 0, 0).
3. The factor is 1 − 0.6 = 0.4, so the arrow is (0, 0, 0.4) and the table is [[0.7, 0; 0, 0.3]]. The entropy is h(0.7) = 0.881 bits.
4. All states whose arrow lies along X, which are plus, minus and every mixture of the two. The X gate exchanges the two numbers of a state, and for plus they are equal, so nothing changes. Minus only gets a minus sign in front of the whole column, which no reading can see.
5. The arrow (0, 0, −1) shrinks to (0, 0, −0.6), so the table is [[0.2, 0; 0, 0.8]].
6. √(1 − 0.19) = √0.81 = 0.9. By (31) the arrow is (0.9, 0, 0.19), and by (6) the table is 0.5 × [[1.19, 0.9; 0.9, 0.81]] = [[0.595, 0.45; 0.45, 0.405]].
7. The y and z parts shrink by 0.8 × 0.8 = 0.64. Set 1 − 2f = 0.64, which gives f = 0.18. That is the number page A4 found for two lines in a row.
8. Both tables are their own daggers and equal to their own squares, so the sum in (33) is [[1, 0; 0, 0]] + [[0, 0; 0, 1]] = [[1, 0; 0, 1]]. It is a channel. It wipes the corners out and gives [[p, 0; 0, u]], a reading along Z that nobody looks at.
9. K† × K = [[1, 0; 0, 0.81]], which is not I. A qubit in 1 ends up nowhere with the chance 0.19. The missing event takes 1 to 0 with that chance, so it is [[0, √0.19; 0, 0]], and √0.19 = 0.4359.
10. Under amplitude damping the arrow approaches (0, 0, 1), the state 0, because (31) shrinks the sideways part and pulls z toward 1. Under the depolarizing channel every arrow shrinks to nothing, so every state approaches the centre of the ball.
11. Doing nothing leaves the perfect pair, [[0.5, 0, 0, 0.5; 0, 0, 0, 0; 0, 0, 0, 0; 0.5, 0, 0, 0.5]]. With q = 1 the second qubit is replaced by the centre of the ball and has nothing to do with the first any more, so the table has 0.25 four times on the diagonal and 0 everywhere else.
12. T2 cannot be longer than twice T1, which is 100 microseconds here. So at least one of the two numbers is wrong, or they were measured under different conditions.
13. A gate on your qubit alone acts from both sides as in (24), and that only turns the arrow. It never makes it longer. To undo the damage you would need a gate on your qubit and the environment together, and the environment has gone.

## Common mistakes

- Using U on one side only. A table needs U on the left and U† on the right.
- Adding the tables K and then applying the sum. Each event acts on its own from both sides, and the results are added.
- Forgetting the root. An event with chance f stands in the list as √f times its gate, because the table meets it twice.
- Shrinking by f. A flip chance of f shrinks the arrow by the factor 1 − 2f, because a flipped arrow points the other way and does not vanish.
- Mixing up the two depolarizing numbers. With q in (28), each flip has the chance q ÷ 4. Some books use the total flip chance 3 × q ÷ 4 as their number.
- Testing a rule on one qubit only. The mirror flip passes that test and fails on half of a pair.

## All results on one sheet

| What | Formula |
|---|---|
| A gate | ρ becomes U × ρ × U† |
| Bit flip | (1 − f) × ρ + f × X × ρ × X, arrow (x, (1 − 2f) × y, (1 − 2f) × z) |
| Phase flip | corners times 1 − 2f, arrow ((1 − 2f) × x, (1 − 2f) × y, z) |
| Depolarizing | every arrow times 1 − q, which is X, Y, Z with chance q ÷ 4 each |
| Amplitude damping | K₀ = [[1, 0; 0, √(1 − g)]] and K₁ = [[0, √g; 0, 0]] |
| Its arrow | (√(1 − g) × x, √(1 − g) × y, g + (1 − g) × z) |
| Any channel | ρ becomes K₁ × ρ × K₁† + K₂ × ρ × K₂† + … |
| The rule for the list | K₁† × K₁ + K₂† × K₂ + … = I |
| The environment | one table K for each state the environment ends in |
| The fingerprint | its four blocks, times 2, are the outputs for |0⟩⟨0|, |0⟩⟨1|, |1⟩⟨0| and |1⟩⟨1| |
| The mirror flip | gives a chance of −0.5 on half of a perfect pair |
