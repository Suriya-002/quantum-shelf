---
title: When a code works: the two conditions and the distance
---

## Practice sums

1. A code has distance 9. How many errors does it repair, how many does it notice, and how many lost qubits can it replace?
2. You need a code that repairs any four errors. Which distance does it need?
3. Test the first condition for the bit-flip code with the errors X₁ and X₂X₃.
4. Test the second condition for the bit-flip code with the pair I and Z₁Z₂.
5. The words are |01⟩ and |10⟩, and the list is I, Z₁, Z₂. Does the second condition hold?
6. The words are |00⟩ and |11⟩, and the list is I and X₁. Do both conditions hold?
7. In Shor's code, what is c for the pair X₁ and X₂?
8. In Shor's code, what is c for the pair Z₇ and Z₉?
9. A code has distance 4. Compare it with a code of distance 3: what can it do that the other one cannot?
10. For the words |000⟩ and |111⟩ and g = 0.02, how large are the two sizes after a silent round?
11. (Think) A repair that works for a stored 0 and for a stored 1 is not enough. Which condition would you miss if you only tested those two?
12. (Think) The five qubits of a code with distance 3 are given to two people, two to one of them and three to the other. Who can get the stored state back?
13. (Think) Why can the distance of a code never grow if you throw one of its checks away and keep the words?

## Solutions

1. By (49), t = 4. By (50) it notices 8 errors and replaces 8 lost qubits.
2. 2 × 4 + 1 = 9.
3. The product flips all three, so ⟨000| × X₁ × X₂X₃ × |111⟩ = ⟨000|000⟩ = 1. The condition is broken, and a flip on qubit 1 can be confused with flips on qubits 2 and 3.
4. Z₁Z₂ is a check and gives 1 on both words. The condition holds.
5. ⟨01| × Z₁ × |01⟩ = 1 and ⟨10| × Z₁ × |10⟩ = −1. They are different, so it does not hold.
6. ⟨00| × X₁ × |11⟩ = ⟨00|01⟩ = 0, and ⟨00| × X₁ × |00⟩ = 0 = ⟨11| × X₁ × |11⟩. Both hold. If you know that only qubit 1 can be flipped, two qubits are enough.
7. X₁ × X₂ flips two digits in the first group, and ⟨G₊| × X₁X₂ × |G₊⟩ = 0, because |110⟩ and |001⟩ are not in G₊. So c = 0, and the checks tell the two errors apart.
8. Z₇ × Z₉ is the product of the checks Z₇Z₈ and Z₈Z₉, so c = 1.
9. Both repair one error. The one with distance 4 can repair one and still notice when there were two. If it repairs nothing it notices up to three, where the other one notices up to two, and it can replace three lost qubits in place of two.
10. 1 and 0.98^3 = 0.941.
11. The second one, (44). A code can keep 0 and 1 apart perfectly and still lose the sign between them, as the bit-flip code does.
12. The one with three qubits, because he is missing only two. The one with two qubits learns nothing at all, by (52).
13. The words and the errors decide about (45), and the checks are only a way of asking. If you keep the words, the conditions are the same.

## Common mistakes

- Testing only whether the errors can be told apart. Two errors may look the same if one repair fits both.
- Testing only the stored 0 and the stored 1. The second condition comes from their superpositions.
- Confusing (49) and (50). With distance 3 you repair one unknown error, and you replace two lost qubits.
- Taking c for the same number in every pair. It may depend on the errors, only not on the stored state.
- Thinking that "nothing came out" is not an event. It has a table of its own and can break the condition.

## All results on one sheet

| What | Formula |
|---|---|
| First condition | ⟨w₀\| × E_a† × E_b × \|w₁⟩ = 0 |
| Second condition | ⟨w₀\| × E_a† × E_b × \|w₀⟩ = ⟨w₁\| × E_a† × E_b × \|w₁⟩ |
| Both in one line | ⟨w_i\| × E_a† × E_b × \|w_j⟩ = c_ab if i = j, and 0 if not |
| Repair | read the error, then turn the damaged pair of words back into the pair of words |
| Distance d | the smallest number of letters that breaks the conditions |
| Repairs t errors | d ≥ 2 × t + 1 |
| Notices, and replaces when lost | up to d − 1 |
| Degenerate | some c_ab with a ≠ b is not 0 |
| What the environment learns | only the numbers c_ab, which are the same for every stored state |
