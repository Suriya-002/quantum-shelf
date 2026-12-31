---
title: The bit-flip code: spreading, asking, repairing
---

## Practice sums

1. Spread the state plus over three qubits. Which labels does it have, with which numbers?
2. What do the two checks say for 0.8 × |100⟩ + 0.6 × |011⟩? Which gate repairs it?
3. The answers are "differ" and "differ". Which qubit do you flip?
4. Work out Z₁Z₂ × |01⟩ and Z₁Z₂ × |11⟩.
5. A helper gets CNOTs from all three qubits. What does it show for |000⟩ and for |111⟩? Is this a good question?
6. Qubits 2 and 3 are flipped in the same round. What do the checks say, and what does the repair do?
7. Work out P for p = 0.01 and for p = 0.1.
8. What is F for a stored plus after one round with p = 0.1?
9. How likely is a stored 0 to be wrong after 200 rounds with p = 0.001? Use the short form.
10. You start with a × |000⟩ + b × |111⟩ and do X₁X₂X₃. What is the state, and what do the checks say?
11. How do you get the qubit back out of the three at the end of the program?
12. (Think) Somebody asks only Z₁Z₂ and never Z₂Z₃. What can he find out?
13. (Think) Someone reads qubit 3 of the stored state and gets a 0. What is left?

## Solutions

1. 0.7071 × |000⟩ + 0.7071 × |111⟩. It is the GHZ state of page B3.
2. Digits 1 and 2 differ in both labels, digits 2 and 3 are the same in both. By (13) it is X₁, and an X gate on qubit 1 gives 0.8 × |000⟩ + 0.6 × |111⟩.
3. Qubit 2, because it is in both pairs.
4. The digits 0 and 1 differ, so Z₁Z₂ × |01⟩ = −|01⟩. The digits 1 and 1 are the same, so Z₁Z₂ × |11⟩ = |11⟩.
5. It shows the sum of the three digits, 0 for |000⟩ and 1 + 1 + 1 = 1 for |111⟩. So it tells the two labels apart, and reading it destroys the superposition. It is a bad question.
6. The state is a × |011⟩ + b × |100⟩. The answers are "differ" and "same", which means X₁, and the repair gives a × |111⟩ + b × |000⟩. The stored qubit has an X error now.
7. 0.0003 − 0.000002 = 0.000298, and 0.03 − 0.002 = 0.028.
8. For plus x = 1, so F = 1 − 0.028 × 0 = 1. An X on the stored plus does nothing to it.
9. 200 × 0.000002998 = 0.0006.
10. a × |111⟩ + b × |000⟩. All digits agree, so both answers are "same", and nobody notices.
11. Do the two CNOTs once more. They turn a × |000⟩ + b × |111⟩ into a × |000⟩ + b × |100⟩, and qubits 2 and 3 are back in 0.
12. If the answer is "differ", he knows that qubit 1 or qubit 2 was flipped and not which one. He can notice such an error and cannot repair it, and he never sees a flip on qubit 3.
13. Only the label with a 0 at the third place, so |000⟩. The numbers a and b are lost.

## Common mistakes

- Calling the three qubits copies. None of them has the state, and only the three together do.
- Thinking that the checks read the qubits. They compare digits, and all labels of the state give the same answer.
- Forgetting that an error changes every label. X₂ turns the second digit over in both of them.
- Reading a helper after only one of its two CNOTs. At that moment it still knows a digit.
- Taking P for the chance per qubit. It is the chance that the stored qubit is wrong after a round.
- Expecting any help against Z errors. By (20) a single one goes through unnoticed.

## All results on one sheet

| What | Formula |
|---|---|
| Stored state | a × \|000⟩ + b × \|111⟩ |
| Checks | Z₁Z₂ and Z₂Z₃, both "same" for every stored state |
| Which flip | X₁ (differ, same), X₂ (differ, differ), X₃ (same, differ) |
| Helper | shows d₁ + d₂, 0 for "same" and 1 for "differ" |
| Chance of a failure | P = 3 × p^2 − 2 × p^3 |
| Unnoticed X on the stored qubit | X₁X₂X₃ |
| Unnoticed Z on the stored qubit | a Z on any one of the three |
| Chance to be in the old state | F = 1 − P × (1 − x × x), on average 1 − 2 × P ÷ 3 |
| Wrong after m rounds | (1 − (1 − 2 × P)^m) ÷ 2, about m × P |
