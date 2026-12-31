---
title: Entanglement witnesses: the limit of split pairs, two readings, the fidelity test, a witness from the mirror flip
---

## Practice sums

1. You read 400 pairs along Z and agree on 372. What is the score, and what is its error?
2. A split pair has your qubit in 0 and your friend's in the state halfway between 0 and plus. Find xx, zz and their sum.
3. A noisy pair has w = 0.45. Does the test with two scores catch it? Does the test with three?
4. Find the pass rate F of the noisy pair with w = 0.45.
5. A laboratory measures xx = 0.80, yy = −0.70 and zz = 0.75. Find F and say what it proves.
6. What is the limit of the pass rate for the pair [[√0.8; 0; 0; √0.2]]?
7. Work out Tr(W × ρ) for the W of Step 6 and the noisy pair with w = 0.8.
8. Write down a witness for the pair [[0; 0.7071; 0.7071; 0]] in the form 0.5 × I minus a table.
9. A score is about 0.9. How many pairs do you need for an error of 0.01?
10. Four qubits pass the test for GHZ with the rate 0.62. What does that prove?
11. Three qubits pass the test for the state W with the rate 0.60. What does that prove?
12. (Think) Your sum xx + zz is −1.7. Are the pairs entangled?
13. (Think) Your witness gives a result slightly inside the limit, and your colleague says that this proves that the pairs are not entangled. What do you answer?

## Solutions

1. They agree on 0.93 and differ on 0.07, so the score is 0.86. By (113) the error is √(0.2604 ÷ 400) = 0.0255.
2. xx = 0 × 0.7071 = 0 and zz = 1 × 0.7071 = 0.7071. The sum is 0.7071.
3. With two scores the sum is 2 × 0.45 = 0.9, which is below 1, so it is not caught. With three it is 3 × 0.45 = 1.35, which is above 1, so it is.
4. F = (1 + 3 × 0.45) ÷ 4 = 2.35 ÷ 4 = 0.5875.
5. F = (1 + 0.80 + 0.70 + 0.75) ÷ 4 = 3.25 ÷ 4 = 0.8125. It is above one half, so the pairs are entangled.
6. By (110) it is the larger number of the Schmidt list, 0.8.
7. It is the limit minus the pass rate: 0.5 − 0.85 = −0.35. That is below 0, so the pair is caught. It is also the lowest number that the mirror flip gave in part 5.
8. The test asks for the pair itself, whose table has 0.5 in the four middle places. So W = 0.5 × I − [[0, 0, 0, 0; 0, 0.5, 0.5, 0; 0, 0.5, 0.5, 0; 0, 0, 0, 0]] = [[0.5, 0, 0, 0; 0, 0, −0.5, 0; 0, −0.5, 0, 0; 0, 0, 0, 0.5]].
9. 1 − 0.9 × 0.9 = 0.19, and 0.19 ÷ N has to be 0.01 × 0.01 = 0.0001. So N = 1,900.
10. By (114) all four qubits are entangled in one piece, because 0.62 is above one half.
11. Nothing. For W the limit is 2/3 = 0.667, and 0.60 is below it. The three may still be entangled together.
12. Yes. The two answers differ nearly every time along both directions. Turn the second qubit of each pair around with a gate, and both scores change their sign, which gives 1.7. A gate on one side cannot create entanglement, so it was there before.
13. That a witness speaks for one side only. A result beyond the limit proves entanglement, and any other result leaves the question open.

## Common mistakes

- Reading a result inside the limit as proof of no entanglement.
- Using the limit 1/2 for every target. It belongs to the perfect pair and to GHZ. For other targets it is the larger number of the Schmidt list.
- Forgetting the sign of yy. For the perfect pair the answers along Y always differ.
- Comparing a score with the limit without its error. A sum of 1.02 with an error of 0.05 proves nothing.
- Taking matching answers along one direction for entanglement. Cards can do that.
- Mixing pairs from different days and sources and then trusting the average. The proof then says that some of them were entangled, and not that all of them were.

## All results on one sheet

| What | Formula |
|---|---|
| Score of a split pair | zz = z₁ × z₂, xx = x₁ × x₂, yy = y₁ × y₂ |
| Two scores | xx + zz ≤ 1 without entanglement |
| Three scores | xx − yy + zz ≤ 1 without entanglement |
| Pass rate for the perfect pair | F = (1 + xx − yy + zz) ÷ 4 |
| Its limit | F ≤ 1/2 without entanglement |
| Limit for any pure pair | the larger number λ₁ of its Schmidt list |
| Witness as a table | W = λ₁ × I − \|Ψ⟩⟨Ψ\|, and Tr(W × ρ) below 0 proves entanglement |
| Witness from the mirror flip | the flip of \|η⟩⟨η\|, with \|η⟩ the column of the number below 0 |
| Error of a score | √((1 − s × s) ÷ N) |
| GHZ | pass rate above 1/2: all qubits in one piece |
| W of three qubits | pass rate above 2/3: all three in one piece |
