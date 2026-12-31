---
title: The bit-flip code: spreading, asking, repairing
---

## Example 1 · Spreading 0.6 and 0.8

Your qubit is in the state [[0.6; 0.8]]. Spread it over three qubits. How likely is it to read three 0s afterwards, and how likely is it to read 0, 1, 0?

::: steps 31
0 word 0 6 0.6 ×
0 word 0 15 0.8 ×
0-1 strings#s 13 4 7/1.4 | 0 ; 1
0 sum 0.6 × |0⟩ + 0.8 × |1⟩
0 says Your qubit has two parts, 0.6 at the digit 0 and 0.8 at the digit 1.
1-1 strings 21.4 4 7/1.4 | 00 ; 00
1 sum 0.6 × |000⟩ + 0.8 × |100⟩
1 says Two fresh qubits in 0 come next to it, so both labels get two more zeros.
2-2 strings#t 13 4 7/1.4 | 000 ; 110
2-2 lit t y 2.2
2 sum 0.6 × |000⟩ + 0.8 × |110⟩
2 says The first CNOT turns the second digit over in the label that begins with 1.
3 strings#u 13 4 7/1.4 | 000 ; 111
3-3 lit u y 2.3
3 sum 0.6 × |000⟩ + 0.8 × |111⟩
3 says The second CNOT does the same with the third digit. Now the three digits of each label agree.
4 cols 52 6 34 20/0.7 | 0.36 y 0.36 / 000 ; 0.64 b 0.64 / 111 ; 0.004 k 0 / 010
4 sum 0.6 × 0.6 = 0.36
4 says The size squared of each number is the chance of its label. No other label has a number, so 0, 1, 0 never comes.
A note No third label
A sum 0.36 for 000, and 0 for 010
A says A reading of all three gives 000 or 111. The numbers 0.6 and 0.8 have moved from one qubit to three without a change.
cap Dark tiles are 0 and yellow tiles are 1.
:::

1. With two fresh qubits the state is 0.6 × |000⟩ + 0.8 × |100⟩.
2. The CNOT from qubit 1 to qubit 2 gives 0.6 × |000⟩ + 0.8 × |110⟩.
3. The CNOT from qubit 1 to qubit 3 gives 0.6 × |000⟩ + 0.8 × |111⟩.
4. The chance to read |000⟩ is 0.6 × 0.6 = 0.36, and |010⟩ does not occur in the state, so its chance is 0.

Answer: 0.36 for three 0s and 0 for 0, 1, 0. The reading would destroy the stored state, so this only checks the numbers.

## Example 2 · A flip on the third qubit

The state of example 1 has an X error on qubit 3. Follow the two questions and the repair.

::: steps 29
0-2 word 0 6 0.6 ×
0-2 word 0 15 0.8 ×
0-2 strings#s 13 4 7/1.4 | 001 ; 110
0-0 lit s r 1.3 2.3
0 disc 56 9 8.6 y 1
0 disc 68 9 8.6 y 2
0 disc 80 9 8.6 y 3
0-2 badge 83.8 4.8 X
0 sum X₃ × |ψ⟩ = 0.6 × |001⟩ + 0.8 × |110⟩
0 says The third digit is wrong in both labels.
1 lit s y 1.1 1.2 2.1 2.2
1 box 55.5 20 13 7 b same
1 stick 56 13.4 59.5 20 p
1 stick 68 13.4 64.5 20 p
1 sum Z₁Z₂: 0 and 0, 1 and 1, so +1
1 says Are digits 1 and 2 the same? In the first label they are 0 and 0, in the second 1 and 1. The answer is "same".
2 lit s y 1.2 1.3 2.2 2.3
2 box 70 20 13 7 r differ
2 stick 68 13.4 73 20 p
2 stick 80 13.4 78 20 p
2 sum Z₂Z₃: 0 and 1, 1 and 0, so −1
2 says Are digits 2 and 3 the same? They are not, in both labels. The answer is "differ".
3 word 0 6 0.6 ×
3 word 0 15 0.8 ×
3 strings#t 13 4 7/1.4 | 000 ; 111
3-3 lit t g 1.3 2.3
3 badge 83.8 4.8 X g
3 sum X₃ × X₃ × |ψ⟩ = |ψ⟩
3 says By (13) "same" and "differ" mean qubit 3. An X gate on it turns the third digit back in both labels.
A note As before
A sum 0.6 × |000⟩ + 0.8 × |111⟩
A says The numbers 0.6 and 0.8 took no part in this. The same two questions and the same gate work for every stored state.
cap The answers come from comparing digits inside each label.
:::

1. Z₁Z₂ compares digits 1 and 2. They are 0 and 0 in the first label and 1 and 1 in the second one, so the answer is +1, "same".
2. Z₂Z₃ compares digits 2 and 3. They are 0 and 1 in the first label and 1 and 0 in the second one, so the answer is −1, "differ".
3. By (13) that is X₃. An X gate on qubit 3 gives 0.6 × |000⟩ + 0.8 × |111⟩.

Answer: the answers are "same" and "differ", and an X gate on qubit 3 brings the stored state back exactly.

## Example 3 · The way of a helper

Qubit 1 of the stored state has an X error. Write down the state with helper 1 after each of its two CNOT gates.

::: steps 28
0 wires 14 4 40 10 5 | qubit 1 ; qubit 2 ; helper
0 flaw 1 1 X
0 word 60 0 labels:
0-0 strings 60 5 5.6/1 | 1000 ; 0110
0 sum a × |1000⟩ + b × |0110⟩
0 says The last digit of each label is the helper, and it starts at 0. Qubit 3 is not needed for this question.
1 cnot 2.4 1 3
1-1 strings#s 60 5 5.6/1 | 1001 ; 0110
1-1 lit s y 1.1 1.4
1 sum a × |1001⟩ + b × |0110⟩
1 says The first CNOT looks at qubit 1. In the first label it finds a 1 and turns the helper over.
2 cnot 3.6 2 3
2 strings#t 60 5 5.6/1 | 1001 ; 0111
2-2 lit t y 2.2 2.4
2 sum a × |1001⟩ + b × |0111⟩
2 says The second CNOT looks at qubit 2. In the second label it finds a 1 and turns the helper over there.
3 read 4.8 3 1
3 word 60 21 both end in 1
3 sum (a × |100⟩ + b × |011⟩) ⊗ |1⟩
3 says Now the helper is 1 in both labels, so it stands by itself. Reading it gives 1 for certain and does nothing to the others.
A note Not entangled
A sum the helper shows 1, which means "differ"
A says Between the two CNOTs the helper was entangled with the qubits. The second CNOT has freed it again.
cap Each label has the digits of qubits 1, 2 and 3 and then the helper.
:::

1. The CNOT from qubit 1 turns the helper over where the first digit is 1: a × |1001⟩ + b × |0110⟩.
2. The CNOT from qubit 2 turns it over where the second digit is 1: a × |1001⟩ + b × |0111⟩.
3. Both labels end in 1, so the state is (a × |100⟩ + b × |011⟩) ⊗ |1⟩, and the helper reads 1.

Answer: the helper shows 1, "differ", as (15) says for the digits 1 and 0 and for the digits 0 and 1. If you had read it after the first CNOT, you would have destroyed the superposition.

## Example 4 · One round at two percent

Each qubit is flipped with the chance 0.02 per round. How good is the stored qubit after one round, in the worst case and on average, and how good would a bare qubit be?

::: steps 42
0 bar 0 0 86.8/0.022 | bare qubit wrong | 0.02 r 0.02
0 sum P = ?
0 says A bare qubit is flipped two times in a hundred rounds.
1 bar 0 11.6 86.8/0.022 | stored qubit wrong | 0.001184 g 0.001184
1 sum 3 × 0.02^2 − 2 × 0.02^3 = 0.001184
1 says Two of three flips are needed to fool the code, and that is much rarer.
2 word 0 25 worst case, a stored 0 or 1:
2 card 56 24.4 0.998816
2 sum 1 − 0.001184 = 0.998816
2 says For a stored 0 or 1 a failed round gives the opposite state, so F is 1 − P.
3 word 0 31 average over all states:
3 card 56 30.4 0.99921
3 sum 1 − 2 × 0.001184 ÷ 3 = 0.99921
3 says A flip hurts some states less than others, so the average is a little better.
4 word 0 37 the bare qubit, worst case:
4 card 56 36.4 0.98
4 sum 1 − 0.02 = 0.98
4 says The same formula with p in place of P gives the bare qubit.
A note 17 times rarer
A sum 0.998816 against 0.98
A says The code makes an error of the stored qubit about 17 times rarer, 0.02 ÷ 0.001184.
cap Both bars have the same scale.
:::

1. By (7), P = 3 × 0.02^2 − 2 × 0.02^3 = 0.0012 − 0.000016 = 0.001184.
2. By (17) the worst case is 1 − 0.001184 = 0.998816.
3. By (18) the average is 1 − 2 × 0.001184 ÷ 3 = 0.99921.
4. For the bare qubit the worst case is 1 − 0.02 = 0.98.

Answer: the stored qubit has F = 0.998816 in the worst case and 0.99921 on average. The bare qubit has 0.98 in the worst case.

## Example 5 · A thousand rounds

Now p = 0.001, and you keep a stored 0 for a thousand rounds. How likely is it to be wrong at the end, and how likely would a bare qubit be?

::: steps 38
0 word 0 0 wrong after 1,000 rounds
0 sum W = ?
0 says One qubit in a thousand is flipped per round. You ask the checks and repair in every round.
1 card 0 5 P = 0.000002998
1 sum 3 × 0.001^2 − 2 × 0.001^3 = 0.000002998
1 says In a single round the code fails three times in a million.
2 card 0 11.4 (1 − 2 × P)^1000 = 0.99402
2 sum 1,000 × (−0.000002604) = −0.002604
2 says The logarithm of 1 − 2 × P is −0.4343 × 0.000005996 by (5). Multiply it by a thousand and undo it.
3 bar 0 18.6 86.8/0.5 | stored qubit | 0.00299 g 0.00299
3 sum (1 − 0.99402) ÷ 2 = 0.00299
3 says The stored qubit is wrong three times in a thousand.
4 bar 0 29.2 86.8/0.5 | bare qubit | 0.432 r 0.432
4 sum (1 − 0.135) ÷ 2 = 0.432
4 says For the bare qubit the same formula with p gives 0.432, which is close to a coin toss.
A note 145 times rarer
A sum 0.00299 against 0.432
A says The scale ends at one half, because a qubit that is wrong half of the time is as good as random.
cap The bars show the chance to be wrong, on a scale from 0 to 0.5.
:::

1. By (7), P = 3 × 0.001^2 − 2 × 0.001^3 = 0.000002998.
2. By (5), log₁₀ (1 − 2 × P) = −0.4343 × 0.000005996 = −0.000002604. Times 1,000 that is −0.002604, and 10^(−0.002604) = 0.99402.
3. By (19), W = (1 − 0.99402) ÷ 2 = 0.00299.
4. For the bare qubit, (1 − 2 × 0.001)^(1,000) = 0.998^(1,000) = 0.135 from part 1, and (1 − 0.135) ÷ 2 = 0.432.

Answer: 0.00299 for the stored qubit and 0.432 for the bare one. The short form m × P = 0.002998 would have been good enough here.
