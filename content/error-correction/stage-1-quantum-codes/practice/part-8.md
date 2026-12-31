---
title: CSS codes: two ordinary tables make a quantum code
---

## Practice sums

1. The Z checks of Steane's code answer 1 1 1. Which qubit had an X error?
2. The Z checks answer 0 0 0 and the X checks answer 0 1 0. What happened, and what do you do?
3. Qubits 4 and 7 both have a Z error. Which qubit does the code repair, and is the stored qubit all right?
4. A Z error on qubit 2 and a Y error on qubit 2 in the same round. What is left of them?
5. Do the rows 1 1 0 0 1 1 and 0 1 1 1 1 0 meet the condition (77)?
6. A CSS code has 15 qubits, and both tables have 4 independent rows. How many qubits does it store?
7. Is |1111000⟩ a label in one of the words of Steane's code? Test it with the three rows.
8. How many labels do the two words of Steane's code have together? Compare with the number of Hamming words.
9. Work out (84) for p = 0.1 and compare it with p.
10. What does a Z on all seven qubits do to the label |1110000⟩, and to which word does this label belong?
11. (Think) Could you use the table with the single row 1 1 1 for both kinds of checks on three qubits?
12. (Think) You do an S gate on all seven qubits of a stored plus. Which stored state do you get?
13. (Think) Why can the H gate of (85) not work for Shor's code?

## Solutions

1. 4 + 2 + 1 = 7.
2. The X checks give 2, so qubit 2 had a Z error. Do a Z on qubit 2.
3. The columns are 1 0 0 and 1 1 1, and their sum is 0 1 1, which is 3. The code puts a Z on qubit 3. The three Zs on 3, 4 and 7 form a word of Hamming's code with three 1s, so the stored qubit has had a Z.
4. Z × Y is an X up to a number in front. The Z checks name qubit 2, and one X repairs it.
5. They are both 1 at places 2 and 5. Two is even, so yes.
6. k = 15 − 4 − 4 = 7.
7. Row 1 meets it at place 4 only, once, which is odd. So it is not allowed.
8. 8 + 8 = 16, and Hamming's code has 2^4 = 16 words. Every word appears once, the even ones in the stored 0 and the odd ones in the stored 1.
9. 1 − 0.9^7 − 7 × 0.1 × 0.9^6 = 1 − 0.4783 − 0.3720 = 0.1497. That is worse than 0.1, so at p = 0.1 the code does harm.
10. It has three 1s, so the sign is minus. Turned over it is 0 0 0 1 1 1 1, which is a label of the stored 0, so 1 1 1 0 0 0 0 belongs to the stored 1.
11. No. The row meets itself at three places, which is odd.
12. By (87) it is an S† on the stored qubit. Plus becomes 0.7071 × (|0⟩ − i × |1⟩), the state that points against the direction Y.
13. H on every qubit turns the six Z checks into six short X checks, and those are not checks of Shor's code. Its two tables are different, so the list does not stay the same.

## Common mistakes

- Using any two good ordinary codes. The condition (77) fails for most pairs.
- Reading the syndrome from the wrong end. In (81) the first row counts 4, the second 2 and the third 1.
- Letting the Z checks repair Z errors. Z checks see X errors, and X checks see Z errors.
- Thinking that two errors are always too many. One X and one Z are fine, and two Xs are not.
- Forgetting the sign in (87). S on every qubit gives S† on the stored one.

## All results on one sheet

| What | Formula |
|---|---|
| Condition | every row of A and every row of B have an even number of common 1s |
| Stored qubits | k = n − r_A − r_B |
| Syndromes | A × e for the X part, B × f for the Z part |
| Steane's code | Hamming's table twice, n = 7, k = 1, d = 3 |
| Place of an error | the three answers read as 4, 2 and 1 |
| Words | 8 labels each, with the number 0.3536 |
| Stored X and stored Z | XXXIIII and ZZZIIII, or the letter on all seven |
| Failure, one kind of error | 1 − (1 − p)^7 − 7 × p × (1 − p)^6, about 21 × p^2 |
| H on all seven | H on the stored qubit |
| CNOT pair by pair | CNOT between the stored qubits |
| S on all seven | S† on the stored qubit |
| Shor's code | r_A = 6, r_B = 2, k = 1 |
