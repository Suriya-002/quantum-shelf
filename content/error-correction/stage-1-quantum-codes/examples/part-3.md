---
title: Phase flips, and Shor's nine-qubit code
---

## Example 1 · What a hidden Z error costs

The state 0.6 × |000⟩ + 0.8 × |111⟩ has a Z error on qubit 3. What do the checks of the bit-flip code say, and how likely does the stored qubit still pass for the old one?

::: steps 34
0 word 0 1.6 0.6 ×
0 strings 13 0 6.4/1.2 | 000
0 word 0 9.4 0.8 ×
0 strings 13 7.6 6.4/1.2 | 111
0 badge 36.6 3 Z
0 sum Z₃ × (0.6 × |000⟩ + 0.8 × |111⟩)
0 says A Z error hits the third qubit.
1 card 43 .4 0.6
1 card 43 8.2 −0.8
1 sum 0.6 × |000⟩ − 0.8 × |111⟩
1 says It puts a minus sign in front of the label whose third digit is 1. The digits stay as they are.
2 box 62 0 24.8 6.4 b same
2 box 62 7.6 24.8 6.4 b same
2 sum Z₁Z₂: +1, Z₂Z₃: +1
2 says All digits agree in both labels, so both checks say "same". Nobody notices.
3 word 0 18 overlap with the old state
3 card 50 17.4 −0.28
3 sum 0.6 × 0.6 − 0.8 × 0.8 = −0.28
3 says Compare it with the state before the error. The two products have different signs now and nearly cancel.
4 bar 0 23.8 86.8 | passes for the old state | 0.0784 r 0.0784
4 sum 0.28 × 0.28 = 0.0784
4 says The size squared of the overlap is the chance to pass for the old state.
A note Unnoticed
A sum "same", "same", and only 0.0784
A says The checks are happy, and the stored qubit is nearly as wrong as it can be.
cap The checks look at digits, and the damage is in a sign.
:::

1. The third digit is 1 only in the second label, so the state becomes 0.6 × |000⟩ − 0.8 × |111⟩.
2. The digits agree in both labels, so Z₁Z₂ and Z₂Z₃ both say "same".
3. The overlap with the old state is 0.6 × 0.6 − 0.8 × 0.8 = 0.36 − 0.64 = −0.28.
4. The chance to pass for the old state is 0.28 × 0.28 = 0.0784.

Answer: the checks say "same" both times, and the stored qubit passes for the old one only 8 times in 100.

## Example 2 · The phase-flip code finds it

The same qubit, 0.6 and 0.8, is stored in the phase-flip code, and qubit 1 has a Z error. Find it and repair it.

::: steps 24
0 word 0 1.6 0.6 ×
0 word 0 9.4 0.8 ×
0-3 strings#s 13 0 6.4/1.2 | −++ ; +−−
0-0 lit s r 1.1 2.1
0 disc 52 7 8 y 1
0 disc 65 7 8 y 2
0 disc 78 7 8 y 3
0-3 badge 55.8 3 Z
0 sum 0.6 × |−++⟩ + 0.8 × |+−−⟩
0 says The Z error has turned the first sign over in both parts.
1 lit s y 1.1 1.2 2.1 2.2
1 box 52 16 13 7 r differ
1 stick 52 11 56 16 p
1 stick 65 11 61 16 p
1 sum X₁X₂: − and +, + and −, so −1
1 says The check X₁X₂ compares the first two signs. They are different in both parts.
2 lit s y 1.2 1.3 2.2 2.3
2 box 67 16 13 7 b same
2 stick 65 11 70 16 p
2 stick 78 11 75 16 p
2 sum X₂X₃: + and +, − and −, so +1
2 says The check X₂X₃ compares the last two. They are equal in both parts.
3 word 0 18 so it is Z₁
3 sum "differ" and "same" mean qubit 1
3 says Read the answers off (13), with Z in place of X.
4 strings#t 13 0 6.4/1.2 | +++ ; −−−
4-4 lit t g 1.1 2.1
4 badge 55.8 3 Z g
4 sum Z₁ × Z₁ × |ψ⟩ = |ψ⟩
4 says A Z gate on qubit 1 turns the first sign back.
A note Found and repaired
A sum 0.6 × |+++⟩ + 0.8 × |−−−⟩
A says It is example 2 of part 2 once more, with signs in place of digits.
cap The tiles show signs. The checks compare two signs and never say which ones they are.
:::

1. The state is 0.6 × |−++⟩ + 0.8 × |+−−⟩. X₁X₂ compares the first two signs, and they are different in both parts, so its answer is "differ".
2. X₂X₃ compares the last two signs, and they are equal in both parts, so its answer is "same".
3. In (13) the pair (differ, same) belongs to qubit 1.
4. A Z gate on qubit 1 gives 0.6 × |+++⟩ + 0.8 × |−−−⟩.

Answer: the answers are "differ" and "same", and a Z gate on qubit 1 repairs the state.

## Example 3 · Asking for a sign with a helper

Two qubits are in |+−⟩. Follow the helper of (25) for the check X₁X₂.

::: steps 27
0 wires 14 4 40 9 5 | helper ; qubit 1 ; qubit 2
0 word 60 0 helper and signs
0 strings 63 5 5.6/1 | 0+− ; 1+−
0 sum 0.7071 × |0⟩ ⊗ |+−⟩ + 0.7071 × |1⟩ ⊗ |+−⟩
0 says The helper is in plus, so it is in 0 and in 1 with equal weight. The two qubits have different signs.
1 cnot 1.2 1 2
1 cnot 2.2 1 3
1 card 57 12.4 −
1 sum 0.7071 × |0⟩ ⊗ |+−⟩ − 0.7071 × |1⟩ ⊗ |+−⟩
1 says Where the helper is 1, X₁X₂ acts. By (22) the minus state gives a minus sign, and it ends up in front of the 1 part.
2 word 60 21 helper in minus
2 sum 0.7071 × (|0⟩ − |1⟩) ⊗ |+−⟩ = |−⟩ ⊗ |+−⟩
2 says The qubits are the same in both parts, so you can pull them out. The helper has taken over the sign.
3 gate 3.4 1 H
3 read 4.6 1 1
3 sum H × |−⟩ = |1⟩
3 says An H gate turns the minus into a 1, and the reading shows it.
A note 1 means "differ"
A sum the helper reads 1
A says The two qubits are still in the same state as before. Only the helper has changed.
cap The CNOTs start at the helper, because the question is about signs.
:::

1. The CNOTs from the helper do X₁X₂ where the helper is 1. By (22), X₁X₂ × |+−⟩ = −|+−⟩, so the 1 part gets a minus sign.
2. The state is 0.7071 × (|0⟩ − |1⟩) ⊗ |+−⟩, so the helper is in minus.
3. The H gate turns minus into 1, and the helper reads 1.

Answer: the helper reads 1 for certain, which means that the two signs differ. The qubits stay in |+−⟩.

## Example 4 · A Y error in Shor's code

Qubit 4 of Shor's code has a Y error. What do the eight checks say, and which gates repair it?

::: steps 33
0 disc 6 7 7.4 y 1
0 disc 14.4 7 7.4 y 2
0 disc 22.8 7 7.4 y 3
0 disc 34.4 7 7.4 y 4
0 disc 42.8 7 7.4 y 5
0 disc 51.2 7 7.4 y 6
0 disc 62.8 7 7.4 y 7
0 disc 71.2 7 7.4 y 8
0 disc 79.6 7 7.4 y 9
0-3 badge 38 3.6 Y
0 sum Y = i × X × Z
0 says A Y is an X and a Z on the same qubit, up to a number in front.
1 word 0 14.6 inside the groups
1 strings 0 19 6/.9 | 00 10 00
1 sum X part: Z₄Z₅ says "differ"
1 says The X part turns the digit of qubit 4 over. Only the check on qubits 4 and 5 touches it.
2 word 52 14.6 between them
2 strings 52 19 6/.9 | 11
2 sum Z part: both outer checks say "differ"
2 says The Z part turns the sign of the second group. That group is in both outer checks, so both answers change.
3 card 0 28.4 differ, same: qubit 4
3 card 52 28.4 both: group 2
3 sum X part on qubit 4, Z part in group 2
3 says The left side names qubit 4 and the right side names the second group.
4 badge 38 3.6 X g
4 badge 46.4 3.6 Z g
4 sum X on qubit 4, Z on any of 4, 5, 6
4 says Repair the two parts separately. For the Z part any qubit of the group will do, here qubit 5.
A note Two half repairs
A sum X₄ and Z₅
A says Z₄ and Z₅ do the same thing to the stored state, so it does not matter that the error was on qubit 4.
cap The answers in the order of (28), with 1 for "differ".
:::

1. The X part changes the digit of qubit 4. Of the six inner checks only Z₄Z₅ has a Z there, so the row is 00 10 00.
2. The Z part turns the sign of the second group. Both outer checks contain that group, so the row is 11.
3. (differ, same) in the second group is its first qubit, which is qubit 4. The outer answers name the second group.
4. An X on qubit 4 and a Z on any qubit of the group repair it, for example X₄ and Z₅.

Answer: 00 10 00 and 11. X₄ together with Z₄, Z₅ or Z₆ brings the stored state back.

## Example 5 · Shor's code at one percent

Every qubit has an X error with the chance 0.01 and a Z error with the chance 0.01. How often does Shor's code fail?

::: steps 45
0 bar 0 0 86.8/0.022 | bare qubit, X or Z | 0.0199 r 0.0199
0 sum bare: 1 − 0.99 × 0.99 = 0.0199
0 says A bare qubit is hit by at least one of the two errors about two times in a hundred.
1 word 0 12 a vote fails:
1 card 26 11.4 0.000298
1 sum P = 3 × 0.01^2 − 2 × 0.01^3 = 0.000298
1 says In each group the X errors have to beat a vote among three.
2 bar 0 17.6 86.8/0.022 | from X errors | 0.000893 y 0.000893
2 sum 3 × 0.000298 × 0.999702^2 = 0.000893
2 says There are three groups, and one failed group is enough to spoil the stored qubit.
3 word 0 29.2 a group turns:
3 card 26 28.6 0.0294
3 sum q = 3 × 0.01 × 0.99^2 + 0.01^3 = 0.0294
3 says A Z error on any of the three qubits turns the sign of a group. That is three times as likely as on a single qubit.
4 bar 0 34.8 86.8/0.022 | from Z errors | 0.00254 l 0.00254
4 sum 3 × 0.0294^2 − 2 × 0.0294^3 = 0.00254
4 says The outer code votes among the three groups and fails if two of them are turned.
A note Six times better
A sum 0.000893 + 0.00254 = 0.00343
A says Together that is 0.00343 against 0.0199. With p = 0.001 it would be 56 times better.
cap All three bars have the same scale.
:::

1. In each group the vote fails with P = 3 × 0.01^2 − 2 × 0.01^3 = 0.000298.
2. By (31) the X errors spoil the stored qubit with the chance 3 × 0.000298 × 0.999702^2 = 0.000893. The term P^3 is too small to matter.
3. By (21), q = 3 × 0.01 × 0.99^2 + 0.01^3 = 0.0294.
4. By (32) the Z errors do it with the chance 3 × 0.0294^2 − 2 × 0.0294^3 = 0.00259 − 0.00005 = 0.00254.

Answer: about 0.0034, which is six times better than the 0.0199 of a bare qubit.
