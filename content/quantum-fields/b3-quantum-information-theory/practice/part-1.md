---
title: The density matrix, built up from vectors
---

## Practice sums

1. Work out the table of minus, and compare it with the table of plus.
2. A qubit is in the state [[0.8; 0.6]]. What are the chances of its answers along Z and along X?
3. Work out the table of the state [[0.7071; 0.7071i]], and read its arrow off the table.
4. A device makes 0 nine times in ten and 1 one time in ten. Write down its table, its arrow and its purity.
5. (Think) The table of plus and the table [[0.5, 0; 0, 0.5]] have the same diagonal. Name one reading that tells the two states apart and one that does not.
6. A table is [[0.6, 0.2; 0.2, 0.4]]. Find its arrow, the length of the arrow, and its two numbers λ.
7. A device makes plus with chance 0.8 and minus with chance 0.2. Find its table and its arrow.
8. Can [[0.9, 0.3; 0.3, 0.1]] be the table of a qubit? If so, is the state pure?
9. Can [[0.5, 0.6; 0.6, 0.5]] be the table of a qubit?
10. You share the pair [[0.6; 0; 0; 0.8]] with your friend. Find the table of your half and its purity.
11. You share the pair [[0.5; 0.5; 0.5; 0.5]]. Find the table of your half. What does it say about the pair?
12. (Think) Your colleague tells you that her device makes 0 and 1 at random, and another colleague says that it makes plus and minus at random. How many qubits do you need to find out who is right?

## Solutions

1. [[0.7071; −0.7071]] × [[0.7071, −0.7071]] = [[0.5, −0.5; −0.5, 0.5]]. The diagonal is the same as for plus, and the corners have the opposite sign.
2. Along Z: 0.8 × 0.8 = 0.64 for 0 and 0.6 × 0.6 = 0.36 for 1. Along X the overlap with plus is 0.7071 × (0.8 + 0.6) = 0.7071 × 1.4 = 0.98994, and its square is 0.98. So plus comes with chance 0.98 and minus with chance 0.02.
3. The row holds the mirrors, so it is [[0.7071, −0.7071i]]. The product is [[0.5, −0.5i; 0.5i, 0.5]]. By (6), z = 0 and x = 0, and the i part of the lower left number is y ÷ 2 = 0.5, so y = 1. The arrow is (0, 1, 0), the third direction of the sphere.
4. The table is [[0.9, 0; 0, 0.1]] and the arrow is (0, 0, 0.8). The purity is (1 + 0.64) ÷ 2 = 0.82, and from the table 0.81 + 0.01 = 0.82.
5. A reading along X tells them apart, since plus gives the answer plus every time and the other state gives it half of the time. A reading along Z does not, because it uses the diagonal only.
6. x = 0.2 + 0.2 = 0.4 and z = 0.6 − 0.4 = 0.2. The length squared is 0.16 + 0.04 = 0.2, so r = √0.2 = 0.4472. The numbers λ are (1 + 0.4472) ÷ 2 = 0.7236 and (1 − 0.4472) ÷ 2 = 0.2764.
7. 0.8 × [[0.5, 0.5; 0.5, 0.5]] + 0.2 × [[0.5, −0.5; −0.5, 0.5]] = [[0.5, 0.3; 0.3, 0.5]]. The arrow is 0.8 × (1, 0, 0) + 0.2 × (−1, 0, 0) = (0.6, 0, 0).
8. The trace is 1 and it is a mirror table. x = 0.6 and z = 0.8, so the length squared is 0.36 + 0.64 = 1. Yes, and since r = 1 the state is pure. It is the state with the column [[0.9487; 0.3162]], because √0.9 = 0.9487 and √0.1 = 0.3162.
9. No. x = 1.2 and z = 0, so the arrow has the length 1.2 and would leave the ball. One of the numbers λ is (1 − 1.2) ÷ 2 = −0.1.
10. By (10), [[0.6; 0]] × [[0.6, 0]] + [[0; 0.8]] × [[0, 0.8]] = [[0.36, 0; 0, 0.64]]. The purity is 0.1296 + 0.4096 = 0.5392.
11. [[0.5; 0.5]] × [[0.5, 0.5]] + [[0.5; 0.5]] × [[0.5, 0.5]] = [[0.5, 0.5; 0.5, 0.5]]. That is the table of plus, a pure state. So your half has a state of its own, the pair is plus next to plus, and nothing is entangled.
12. No number of qubits will do it. Both devices have the table [[0.5, 0; 0, 0.5]], and by (2) every reading has the same chances for both. The two colleagues disagree about something that cannot be seen in the qubits.

## Common mistakes

- Adding columns where tables have to be added. The mixture of 0 and 1 is 0.5 × |0⟩⟨0| + 0.5 × |1⟩⟨1|. The sum of the two columns is a superposition, which is a different state.
- Forgetting the mirror in the row. For [[0.7071; 0.7071i]] the row holds −0.7071i.
- Reading the corners as chances. The chances along Z are on the diagonal, and a corner can be negative or hold an i.
- Taking the same diagonal for the same state. The corners are where a superposition and a mixture differ.
- Calling the mixture of a device the only possible one. Many devices share one table, and only the table can be found out.
- Forgetting the chances in (10). The two columns left for your half are shorter than 1, and their sizes carry the chances of her two answers.

## All results on one sheet

| What | Formula |
|---|---|
| Chance of an answer, from the column | size squared of ⟨a|ψ⟩ |
| Chance of an answer, from the table | ⟨a| × ρ × |a⟩ |
| Table of a pure state | ρ = |ψ⟩⟨ψ| |
| Table of a mixture | ρ = p₁ × |ψ₁⟩⟨ψ₁| + p₂ × |ψ₂⟩⟨ψ₂| + … |
| The three rules | Tr(ρ) = 1, ρ† = ρ, no chance below 0 |
| Table and arrow | ρ = 0.5 × [[1 + z, x − yi; x + yi, 1 − z]] |
| Arrow of a mixture | the average of the arrows, with the same chances |
| The two numbers λ | (1 + r) ÷ 2 and (1 − r) ÷ 2 |
| Purity | Tr(ρ × ρ) = (1 + r × r) ÷ 2 |
| Your half of a pure pair | [[α; γ]] times its row + [[β; δ]] times its row |
