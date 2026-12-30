---
title: Distances: trace distance, fidelity, and the diamond norm
---

## Practice sums

1. Find the trace distance of 0 and 1, and of plus and minus. What is your best chance in the game each time?
2. Two states have the arrows (0, 0, 0.8) and (0.6, 0, 0). Find D and your best chance.
3. You want the state 0, and the machine gives you the table [[0.97, 0.1; 0.1, 0.03]]. Find F, D and the two fences of (45).
4. Two pure states have the fidelity 0.96. What is their trace distance, and what is your best chance in the game?
5. The referee now gives you two copies, either two qubits in 0 or two qubits in plus. Find the fidelity of the two pairs, their trace distance and your best chance.
6. (Think) A gate is applied to the qubit before the referee hands it over, the same gate for A and for B. What happens to D?
7. 0 and plus both go through amplitude damping with g = 0.36. Find D afterwards.
8. Compare the phase flip channel with f = 0.1 with doing nothing. What does the input 0 show, and what does the input plus show?
9. (Think) A lab tests a quantum memory by storing 0 and storing 1, and both come back every time. Is the memory perfect?
10. Compare the depolarizing channel with q = 0.04 with doing nothing, once with a single qubit and once with half of a perfect pair.
11. Each of the 200 gates of a circuit has the worst case distance 0.0005 from its ideal. How far can the chance of any answer be off?
12. (Think) A gate has F = 0.999. Why does that not mean that one run in a thousand goes wrong and the other 999 are perfect?

## Solutions

1. The tips lie on opposite ends of the ball, 2 apart, so D = 1 in both cases and you are right every time.
2. The difference is (−0.6, 0, 0.8), with the length √(0.36 + 0.64) = √1 = 1. So D = 0.5 and the best chance is 0.75.
3. F is the upper left number, 0.97. The arrow is (0.2, 0, 0.94), so the difference from (0, 0, 1) is (0.2, 0, −0.06), with the squared length 0.04 + 0.0036 = 0.0436. D = 0.5 × √0.0436 = 0.5 × 0.2088 = 0.1044. The fences are 1 − 0.97 = 0.03 and √0.03 = 0.1732.
4. By (46), D = √(1 − 0.96) = √0.04 = 0.2, and the best chance is 0.5 + 0.1 = 0.6.
5. By rule 11b the overlap of the pairs is 0.7071 × 0.7071 = 0.5, and its size squared is F = 0.25. The pairs are pure, so D = √(1 − 0.25) = √0.75 = 0.8660, and the best chance is 0.5 + 0.4330 = 0.9330. A second copy lifts you from 85 to 93 times in 100.
6. It stays the same. The gate turns both arrows together, so the distance of the tips does not change. In terms of (41), it could only fall, and undoing the gate would then have to raise it again, which (41) forbids too.
7. By (31), 0 stays (0, 0, 1) and plus becomes (0.8, 0, 0.36). The difference is (−0.8, 0, 0.64), with the squared length 0.64 + 0.4096 = 1.0496, so D = 0.5 × √1.0496 = 0.5 × 1.0245 = 0.5122. It was 0.7071 before.
8. The input 0 shows nothing, because its arrow lies along Z and stays. The input plus becomes (0.8, 0, 0), so D = 0.5 × 0.2 = 0.1.
9. No. Phase flips leave 0 and 1 alone and wipe superpositions out. A test needs at least one state like plus as well, and the full comparison (48) looks at all inputs.
10. A single qubit shows 0.04 ÷ 2 = 0.02. Half of a perfect pair shows 3 × 0.04 ÷ 4 = 0.03.
11. By (49), at most 200 × 0.0005 = 0.1.
12. That is the picture for random flips only. A gate that always turns the arrow a little too far is slightly wrong in every single run, and its errors add up as angles. The same fidelity of 0.999 can go with a trace distance of 0.001 or of 0.032.

## Common mistakes

- Using the distance of the tips as D. The trace distance is half of it.
- Forgetting the blind guess. A trace distance of 0.1 means that you are right 55 times in 100, not 10.
- Reading 1 − F as the distance. It is only the lower fence, and for pure states the distance is the root of it.
- Testing a gate on 0 and 1 only. A phase error never shows up there.
- Judging a process without a partner. An entangled input can show more than any single qubit.
- Adding fidelities along a circuit. What adds is the worst case distance.

## All results on one sheet

| What | Formula |
|---|---|
| Chance of being right with a test | 0.5 + 0.5 × (a − b) |
| Trace distance | D = the largest a − b of all tests |
| Best chance of being right | 0.5 + 0.5 × D |
| D for one qubit | half of the distance between the arrow tips |
| After any process | D can only stay or fall |
| Fidelity with a pure state | F = ⟨ψ| × ρ × |ψ⟩ = (1 + c) ÷ 2 |
| Fidelity of two mixed qubits | F = Tr(ρ × σ) + 2 × √(m of ρ × m of σ) |
| The two fences | 1 − F ≤ D ≤ √(1 − F) |
| Two pure states | D = √(1 − F) |
| Depolarizing against nothing | q ÷ 2 alone, 3 × q ÷ 4 with a partner |
| Errors of a circuit | at most the sum of the worst case distances of its gates |
