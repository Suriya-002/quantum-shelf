---
title: Spare qubits: the Bacon-Shor code
---

## Practice sums

1. Which of the Z pairs in (108) clash with X₄X₇?
2. Is X₄X₅X₆ a product of small questions? What does it do?
3. Multiply the two X checks XXXXXXIII and IIIXXXXXX. What do you get, and is it a check?
4. The Z pairs between columns 1 and 2 answer +1, +1, −1, and those between columns 2 and 3 answer −1, −1, +1. Where is the error?
5. Qubits 1 and 4 both have an X error. What do the checks say, and what happens to the stored qubit?
6. Qubits 1 and 2 both have an X error. What do the checks say, and what does the repair do?
7. Work out (115) for p = 0.1.
8. How many stored, spare and check places does a square with seven rows have?
9. Use the table in Step 9: which L would you choose for p = 0.01 if you may use at most 100 qubits?
10. Work out q from (117) for p = 0.01 and L = 5.
11. (Think) You ask all X pairs, then all Z pairs, then all X pairs again. Which answers may differ between the first and the third round, and which may not?
12. (Think) Why is the stored X a full row and not a full column?
13. (Think) Could you use one of the spare qubits to store something after all?

## Solutions

1. Z₄Z₅ shares qubit 4, and Z₇Z₈ shares qubit 7. The others share nothing.
2. No, it has one X in each column. It is a full row, so by (109) it goes together with everything, and it is the stored X in another form.
3. The Xs in the middle row cancel, so XXXIIIXXX. It is a product of checks, so it is a check as well.
4. The products are −1 and +1. (differ, same) means column 1, so there is an X error in column 1.
5. Column 1 has two Xs, so its digits agree with the others in every count, and all checks say "same". X₁X₄ is a small question, so the stored qubit is all right.
6. Columns 1 and 2 are both wrong. The first check compares those two and says "same", the second one says "differ", which means column 3. The repair puts an X into column 3, and now there is one X in each column. That is the stored X up to small questions, so the stored qubit is wrong.
7. q = 0.244 from part 3, practice 1. Then 3 × 0.05954 − 2 × 0.01453 = 0.1496, which is worse than 0.1.
8. 49 qubits: 1 stored, 36 spare, 12 checks.
9. L = 9 with 81 qubits and a failure of 0.000376. L = 11 would need 121 qubits.
10. 0.98^5 = 0.9039, so q = (1 − 0.9039) ÷ 2 = 0.0480.
11. Every single answer may differ. The products along a pair of rows may not, unless an error happened in between.
12. It has to go together with the Z pairs, which lie in rows. A column of Xs meets the pair Z₁Z₂ at one place only.
13. Yes, but then you may no longer ask the small questions that disturb it. You would have to ask the big checks directly, with six qubits each.

## Common mistakes

- Taking the random answers for errors. A single small answer says nothing. Only the product counts.
- Asking X pairs and Z pairs mixed up. All X pairs first and then all Z pairs, or the other way round.
- Looking for the exact qubit. The code tells you the column for an X error and the row for a Z error.
- Counting the spare qubits as stored ones. By (112) there is one stored qubit.
- Expecting that a larger square is always better. By (117) there is a best size.

## All results on one sheet

| What | Formula |
|---|---|
| Small questions | X on upper and lower neighbours, Z on left and right neighbours |
| Checks | X on two neighbouring rows, Z on two neighbouring columns |
| Answer of a check | product of its small answers |
| Stored X and stored Z | a full row of X, a full column of Z |
| 3 × 3 square | 9 = 1 stored + 4 spare + 4 checks, distance 3 |
| L × L square | 1 stored + (L − 1)^2 spare + 2 × (L − 1) checks, distance L |
| X error | found by its column, repaired by an X anywhere in it |
| Failure, 3 × 3 | 3 × q^2 − 2 × q^3 with q = 3 × p × (1 − p)^2 + p^3 |
| Failure, L × L | q = (1 − (1 − 2 × p)^L) ÷ 2, then a vote among L |
