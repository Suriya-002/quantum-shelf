---
title: Three levels, and a code that is nearly right
---

## Practice sums

1. A system has four levels. What is ω, and how many different errors can hit it?
2. Work out X × X × |1⟩ and Z × |2⟩ for a qutrit.
3. How many X errors does a qutrit have, and what does each of them do to |2⟩?
4. Your friend holds the second and the third qutrit of the code (123) and reads 1 and 0. What was stored?
5. What does the check ZZZ do to the label |011⟩?
6. Check (125) for d = 5 and n = 4. What does the other limit say?
7. The word |w₀⟩ of the four-qubit code loses energy from qubits 1 and 2. Which label is left, and which word does it look like?
8. Work out the two sizes of (127) for g = 0.2.
9. Work out the difference (128) for g = 0.02 and compare it with 2 × g^2.
10. A bare qubit and the four-qubit code both have g = 0.001. Give the worst case of F for each of them with (130).
11. (Think) Why does a loss of energy never need the check XXXX?
12. (Think) You have 12 qubits and only energy loss. How many stored qubits do you get with the four-qubit code, and how many with the five-qubit code?
13. (Think) Somebody offers a code that is exact for one error and costs twice as many qubits as one that is nearly exact. When would you still take it?

## Solutions

1. ω multiplied four times by itself is 1, so ω = i. By (121) there are 4 × 4 − 1 = 15 errors.
2. |1⟩ goes to |2⟩ and then to |0⟩. Z × |2⟩ = ω^2 × |2⟩.
3. Two, X and X². X moves |2⟩ to |0⟩, and X² moves it to |1⟩.
4. third digit − second digit = 0 − 1 = −1, which counts as 2. So a stored 2, from the label |210⟩.
5. The digits add up to 2, so it multiplies the label by ω^2. This label does not belong to the code.
6. 1 + 4 × 24 = 97 ≤ 5^3 = 125, so the count would allow it. (94) asks for n − 1 ≥ 4, so n ≥ 5 is needed all the same.
7. |1111⟩ becomes |0011⟩, which is a label of |w₁⟩. Nobody can tell the difference.
8. (1 + 0.8^4) ÷ 2 = (1 + 0.4096) ÷ 2 = 0.7048, and 0.8^2 = 0.64.
9. (0.04 − 0.0004)^2 ÷ 2 = 0.00156816 ÷ 2 = 0.00078, and 2 × 0.0004 = 0.0008.
10. 1 − 0.001 = 0.999 for the bare qubit, and 1 − 3 × 0.000001 = 0.999997 for the code.
11. The two events (38) turn a 1 into a 0 or make its number smaller. ZZII, IIZZ and one reading find the qubit that fell. XXXX is still useful, because the silent event contains a small Z part by (39).
12. Three with four qubits each, and two with five qubits each.
13. When the errors on your machine are not of one known kind. The four-qubit code is good against energy loss and cannot repair an unknown X or Z.

## Common mistakes

- Counting modulo 2 for qutrits. After 2 comes 0, and −1 counts as 2.
- Expecting XX and ZZ to go together for every d. For qutrits they do not.
- Thinking that a silent round changes nothing. It makes the labels with many 1s a little weaker.
- Reading a qubit of the four-qubit code before the checks have said "differ". Without a loss that would destroy the state.
- Taking (130) for an exact formula. It is the leading term for small g.

## All results on one sheet

| What | Formula |
|---|---|
| X and Z with d levels | X moves up by one, Z multiplies level k by ω^k |
| ω for three levels | −0.5 + 0.8660i |
| Trading places | Z × X = ω × X × Z |
| Errors on one system | d × d − 1 |
| Clash number | b × c − a × e, counted modulo d |
| Three-qutrit code | value = second digit − first digit, one lost qutrit does no harm |
| Count with d levels | 1 + n × (d × d − 1) ≤ d^(n − 1), and always n ≥ 5 |
| Four-qubit code | 0000 with 1111, and 0011 with 1100 |
| Nothing came out | (1 + (1 − g)^4) ÷ 2 and (1 − g)^2 |
| Difference of the sizes | (2 × g − g × g)^2 ÷ 2 |
| Worst case after one round | about 1 − 3 × g^2 |
