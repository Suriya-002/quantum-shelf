---
title: Phase flips, and Shor's nine-qubit code
---

## Practice sums

1. Work out q from (21) for p = 0.1. Compare it with p.
2. Work out X × Z × |+⟩ in two steps.
3. The phase-flip code says "same" for X₁X₂ and "differ" for X₂X₃. Which qubit had the Z error?
4. Which error is the phase-flip code blind to, and what does it do to a × |+++⟩ + b × |−−−⟩?
5. Which three labels with an odd number of 1s have exactly one 1? What number do they have in |−−−⟩?
6. In the circuit (25) you take S = Z₁Z₂. Which gates does the helper switch?
7. How many labels does the word for a stored 0 have in Shor's code, and what is the size squared of each number?
8. What do the eight checks of Shor's code say after an X error on qubit 9?
9. What do they say after a Z error on qubit 1? Name three gates that repair it.
10. Qubits 1 and 2 of Shor's code both have a Z error. What do the checks say?
11. Work out (31) and (32) roughly for p = 0.002, with 9 × p^2 and 27 × p^2.
12. (Think) You do an H gate on each of the nine qubits of Shor's code and use the code in that form. What changes in (31) and (32)?
13. (Think) Your chip has many Z errors and hardly any X errors. Which code would you pick?

## Solutions

1. 3 × 0.1 × 0.81 + 0.001 = 0.243 + 0.001 = 0.244, more than twice as bad as 0.1.
2. Z × |+⟩ = |−⟩, and X × |−⟩ = −|−⟩ by (22).
3. (same, differ) is the third row of (13), so it was qubit 3.
4. An X error. Every X leaves |+++⟩ alone and puts a minus sign in front of |−−−⟩, so the state becomes a × |+++⟩ − b × |−−−⟩, and no check on signs sees it.
5. |100⟩, |010⟩ and |001⟩. Each has the number −0.3536.
6. A Z on qubit 1 and a Z on qubit 2, each done only where the helper is 1. People call this gate a CZ.
7. 8 labels, and 0.3536 × 0.3536 = 0.125, one eighth each.
8. Inside the groups 00 00 01, because only Z₈Z₉ contains qubit 9, and 00 between them.
9. 00 00 00 inside, and 10 between, because the first group is only in the first outer check. Z₁, Z₂ or Z₃ repairs it.
10. "Same" everywhere. The two Z errors turn the sign of the group twice, so nothing has happened to the stored state.
11. 9 × 0.000004 = 0.000036 and 27 × 0.000004 = 0.000108.
12. H trades X and Z, so the checks inside the groups are now made of X and those between the groups of Z. The Z errors are then handled in the small groups and give about 9 × p^2, and the X errors give about 27 × p^2.
13. The phase-flip code with three or more qubits. It votes on signs, and the few X errors it cannot see do not come often. Stage 7 of the course is about codes for such chips.

## Common mistakes

- Thinking that a Z error does nothing because no digit changes. The minus sign is there, and the next H gate turns it into a wrong digit.
- Using Z checks for the phase-flip code. By (24) its checks are made of X.
- Asking for the sign of one group. That is XXX on one group, and by (30) it reads the stored qubit.
- Looking for the qubit that had the Z error in Shor's code. The checks name only the group, and that is enough.
- Mixing up (30). In Shor's code the stored Z is made of X gates and the stored X of Z gates.
- Forgetting that two failed groups cancel in (31), while in (32) two wrong groups are what makes the code fail.

## All results on one sheet

| What | Formula |
|---|---|
| Odd number of Z errors on three qubits | q = 3 × p × (1 − p)^2 + p^3, about 3 × p |
| Z and X on plus and minus | Z trades them, X leaves them and puts a minus sign on minus |
| Phase-flip code | a × \|+++⟩ + b × \|−−−⟩, checks X₁X₂ and X₂X₃ |
| Helper for any check S | 0 leaves (\|ψ⟩ + S × \|ψ⟩) ÷ 2, and 1 leaves (\|ψ⟩ − S × \|ψ⟩) ÷ 2 |
| Shor's groups | G₊ and G₋, 0.7071 × (\|000⟩ ± \|111⟩) |
| Checks of Shor's code | six ZZ inside the groups, two XXXXXX between them |
| Stored Z and X | X₁X₂X₃ and Z₁Z₄Z₇ |
| Failure from X errors | 3 × P × (1 − P)^2 + P^3, about 9 × p^2 |
| Failure from Z errors | 3 × q^2 − 2 × q^3, about 27 × p^2 |
