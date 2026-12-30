---
title: Distances: trace distance, fidelity, and the diamond norm
---

## Example 1 · A pure state against a mixture

The referee uses 0 as A and her second device, which makes 0 or 1 at random, as B. You want your best chance of being right, and the test that gives it.

1. The arrow tips are (0, 0, 1) and (0, 0, 0), so the line between them has the length 1 and D = 0.5.
2. By (39) the best chance is 0.5 + 0.5 × 0.5 = 0.75.
3. Δ = [[1, 0; 0, 0]] − [[0.5, 0; 0, 0.5]] = [[0.5, 0; 0, −0.5]], and its special columns are |0⟩ and |1⟩. So the best test is a reading along Z.
4. Check it in the game. If the state is A you see 0 and say A, always right. If it is B you see 1 half of the time and are right then. That gives 0.5 × 1 + 0.5 × 0.5 = 0.75.

Answer: 75 times in 100, with a reading along Z. The answer 1 proves that the state was B, and the answer 0 leaves you unsure.

## Example 2 · Finding the best reading for 0 against plus

You want the table Δ for 0 against plus, its number D, and the chances that the best reading gives.

1. Δ = [[1, 0; 0, 0]] − [[0.5, 0.5; 0.5, 0.5]] = [[0.5, −0.5; −0.5, −0.5]].
2. The trace is 0 and m = 0.5 × (−0.5) − 0.5 × 0.5 = −0.5. By (T10), λ = 0 ± √0.5, so D = 0.7071.
3. The special column |v₁⟩ has its arrow along the line from the tip of plus to the tip of 0. That direction is (−0.7071, 0, 0.7071).
4. The shadow of the arrow of 0 on it is 0.7071, so 0 gives the first answer with chance (1 + 0.7071) ÷ 2 = 0.85355.
5. The shadow of the arrow of plus on it is −0.7071, so plus gives the first answer with chance (1 − 0.7071) ÷ 2 = 0.14645.
6. The difference is 0.85355 − 0.14645 = 0.7071, which is D.

Answer: read along the direction from one tip to the other. You are right 0.5 × 0.85355 + 0.5 × 0.85355 of the time, about 85 times in 100, whichever state it was.

## Example 3 · Plus after a loss of energy

Plus has gone through amplitude damping with g = 0.36. You want its fidelity with plus, the trace distance from plus, and a check of the fences (45).

1. The arrow is (0.8, 0, 0.36), from Step 5 of part 3.
2. The shadow on plus is 0.8, so F = (1 + 0.8) ÷ 2 = 0.9.
3. The difference of the tips is (0.2, 0, −0.36), with the squared length 0.04 + 0.1296 = 0.1696. So D = 0.5 × √0.1696 = 0.5 × 0.4118 = 0.2059.
4. The fences: 1 − F = 0.1 and √(1 − F) = √0.1 = 0.3162.

Answer: F = 0.9 and D = 0.206, which lies between 0.1 and 0.316 as (45) says. The fidelity did not notice the shift toward 0, and the trace distance did.

## Example 4 · Two mixed states

One device makes 0 with chance 0.9 and 1 with chance 0.1. Another one has the chances 0.8 and 0.2. You want D and F.

1. The arrows are (0, 0, 0.8) and (0, 0, 0.6), so D = 0.5 × 0.2 = 0.1.
2. Tr(ρ × σ) = 0.9 × 0.8 + 0.1 × 0.2 = 0.72 + 0.02 = 0.74.
3. The two numbers m are 0.9 × 0.1 = 0.09 and 0.8 × 0.2 = 0.16, and √(0.09 × 0.16) = √0.0144 = 0.12.
4. By (44), F = 0.74 + 2 × 0.12 = 0.98.

Answer: D = 0.1 and F = 0.98. In the game you would be right 55 times in 100, little better than guessing, and that fits worked example 3 of part 2, where it took about nineteen qubits to gather one bit of evidence between these two devices.

## Example 5 · A circuit with a thousand gates

Each gate of a circuit is within 0.0001 of the ideal gate, measured by the worst case distance (48). The circuit has 1,000 gates and ends in a reading. You want to know how far the chances of the answers can be off.

1. By (49) the state at the end is within 1,000 × 0.0001 = 0.1 of the ideal one.
2. By (38) no test shows a larger difference than D, so the chance of any answer is off by at most 0.1.
3. If the ideal circuit gives the right answer with chance 0.8, the real one gives it with chance 0.7 at least.

Answer: at most 0.1. With 10,000 such gates the same sum gives 1, and then nothing is guaranteed any more. That is why long computations need error correction.
