---
title: The density matrix, built up from vectors
---

## Example 1 · The table of a tilted state

Your colleague's device makes the state [[0.6; 0.8]] every time. You want its table, the chances of a reading along X, and its arrow.

1. Check that it is a state: 0.6 × 0.6 + 0.8 × 0.8 = 0.36 + 0.64 = 1.
2. The table, by Tool 8: [[0.6; 0.8]] × [[0.6, 0.8]] = [[0.36, 0.48; 0.48, 0.64]].
3. Along Z the chances are the diagonal, 0.36 for 0 and 0.64 for 1.
4. Along X the chance of plus is one half of the sum of all four numbers: 0.5 × (0.36 + 0.48 + 0.48 + 0.64) = 0.5 × 1.96 = 0.98.
5. The arrow, by Step 7: z = 0.36 − 0.64 = −0.28 and x = 0.48 + 0.48 = 0.96, with y = 0.
6. Its length: 0.96 × 0.96 + 0.28 × 0.28 = 0.9216 + 0.0784 = 1, so r = 1.

Answer: the table is [[0.36, 0.48; 0.48, 0.64]], plus comes up 98 times in 100, and the arrow (0.96, 0, −0.28) has full length, as it must for a pure state.

## Example 2 · The device that makes 0 or plus

Her device makes 0 or plus with even odds. You want the table, its two numbers λ, and the reading that is easiest to predict.

1. The table, by (3): 0.5 × [[1, 0; 0, 0]] + 0.5 × [[0.5, 0.5; 0.5, 0.5]] = [[0.75, 0.25; 0.25, 0.25]].
2. Along Z the answer 0 has the chance 0.75. Along X the answer plus has the chance 0.5 × (0.75 + 0.25 + 0.25 + 0.25) = 0.75 as well.
3. The two numbers λ were worked out in Tool 10: 0.85355 and 0.14645.
4. The arrow is (0.5, 0, 0.5), with the length 0.7071. By (8) the two numbers are (1 + 0.7071) ÷ 2 = 0.85355 and (1 − 0.7071) ÷ 2 = 0.14645, the same again.
5. The special columns of the table are the two states that the arrow points at and away from, halfway between Z and X. A reading along that direction gives its first answer with the chance ⟨v₁| × ρ × |v₁⟩ = λ₁ = 0.85355.

Answer: along Z or X you can predict the answer 75 times in 100, and along the direction of the arrow about 85 times in 100. No direction does better, which part 2 shows.

## Example 3 · A mixture with uneven odds

A device makes 0 one time in four and plus three times in four. You want its table, its arrow and its purity.

1. The table: 0.25 × [[1, 0; 0, 0]] + 0.75 × [[0.5, 0.5; 0.5, 0.5]] = [[0.625, 0.375; 0.375, 0.375]].
2. The arrow, from the table: z = 0.625 − 0.375 = 0.25 and x = 0.375 + 0.375 = 0.75.
3. The arrow, from (7): 0.25 × (0, 0, 1) + 0.75 × (1, 0, 0) = (0.75, 0, 0.25). The two agree.
4. The length squared is 0.75 × 0.75 + 0.25 × 0.25 = 0.5625 + 0.0625 = 0.625.
5. The purity, by (9): (1 + 0.625) ÷ 2 = 0.8125.
6. The purity from the table itself. The diagonal of ρ × ρ holds 0.625 × 0.625 + 0.375 × 0.375 = 0.53125 and 0.375 × 0.375 + 0.375 × 0.375 = 0.28125, and the sum is 0.53125 + 0.28125 = 0.8125.

Answer: the arrow is (0.75, 0, 0.25) and the purity is 0.8125, by both routes. The point lies three quarters of the way along the straight line from the tip of 0 to the tip of plus.

## Example 4 · Half of a pair that is linked, but not perfectly

You and your colleague share the pair [[0.8; 0; 0.36; 0.48]]. You want the table of your half and the table of hers.

1. Check the pair: 0.64 + 0 + 0.1296 + 0.2304 = 1.
2. Your half, by (10): α and γ are 0.8 and 0.36, and β and δ are 0 and 0.48.
3. First term: [[0.8; 0.36]] × [[0.8, 0.36]] = [[0.64, 0.288; 0.288, 0.1296]].
4. Second term: [[0; 0.48]] × [[0, 0.48]] = [[0, 0; 0, 0.2304]].
5. Your table: [[0.64, 0.288; 0.288, 0.1296]] + [[0, 0; 0, 0.2304]] = [[0.64, 0.288; 0.288, 0.36]].
6. Her half works the same way with the places exchanged, so her columns are [[α; β]] and [[γ; δ]].
7. Her table: [[0.8; 0]] × [[0.8, 0]] + [[0.36; 0.48]] × [[0.36, 0.48]] = [[0.7696, 0.1728; 0.1728, 0.2304]].
8. Your arrow is (0.576, 0, 0.28), with the length squared 0.3318 + 0.0784 = 0.4102. Hers is (0.3456, 0, 0.5392), with the length squared 0.1194 + 0.2907 = 0.4101.

Answer: the two tables differ, and the arrows point in different directions, but they have the same length, 0.640. That is no accident. Part 5 shows that the two halves of a pure pair always have the same numbers λ, so neither half can be more mixed than the other.

## Example 5 · Is this table a state?

A program gives you the table [[0.7, 0.5; 0.5, 0.3]] and calls it the state of a qubit. You want to know whether it can be one.

1. The trace is 0.7 + 0.3 = 1, and the table is its own mirror. Both rules hold.
2. The arrow: x = 0.5 + 0.5 = 1 and z = 0.7 − 0.3 = 0.4. The length squared is 1 + 0.16 = 1.16, so r = √1.16 = 1.0770.
3. By (8) the numbers λ are (1 + 1.0770) ÷ 2 = 1.0385 and (1 − 1.0770) ÷ 2 = −0.0385.

Answer: no. There is a reading that would give one of its answers with a chance of about −0.04, which means nothing. The corners are too large for that diagonal. With 0.7 and 0.3 on the diagonal, a corner can be at most √(0.7 × 0.3) = √0.21 = 0.4583.
