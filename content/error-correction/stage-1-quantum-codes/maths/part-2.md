---
title: The bit-flip code: spreading, asking, repairing
tools: 10
---

This part follows one qubit through the code of lesson 6. It is spread over three qubits, one of them is flipped, two questions find the flip, and a gate undoes it. After that comes the bookkeeping: how good the stored qubit is after one round, and after a thousand. States are written with labels, as in tool 8.

## Step 1 · Spreading the state

You have a qubit in the state a × |0⟩ + b × |1⟩ and two fresh qubits in 0.

1. Together that is a × |000⟩ + b × |100⟩.
2. A CNOT from qubit 1 to qubit 2 turns the second digit over where the first one is 1. By (T15) you get a × |000⟩ + b × |110⟩.
3. A CNOT from qubit 1 to qubit 3 does the same with the third digit.

> stored state: |ψ⟩ = a × |000⟩ + b × |111⟩ ……… (11)

You never needed to know a and b for this. The two gates are the same for every state.

## Step 2 · Why these are not three copies

Three copies would be the product of three times a × |0⟩ + b × |1⟩. Multiplied out it has eight labels, from a × a × a × |000⟩ to b × b × b × |111⟩, with mixed ones such as a × a × b × |001⟩ in between. Compare it with (11), taking a and b as ordinary numbers.

1. In an overlap only equal labels meet, by (T14). The two states share only |000⟩ and |111⟩.
2. So the overlap is a^3 × a + b^3 × b = a^4 + b^4.

For plus, a = b = 0.7071, this gives 0.25 + 0.25 = 0.5, so the stored state is far away from three copies of plus. The overlap is 1 only if a or b is 0. A plain 0 and a plain 1 can be copied, and a superposition of the two cannot.

## Step 3 · A question that the stored state answers for certain

Take the table Z₁Z₂, a Z on the first and on the second qubit, and let it act on a label. By tool 9 it gives +1 if the first two digits are the same, and −1 if they differ. Both labels of the stored state, |000⟩ and |111⟩, have two equal digits.

> Z₁Z₂ × |ψ⟩ = |ψ⟩ and Z₂Z₃ × |ψ⟩ = |ψ⟩ ……… (12)

So both answers are +1, which means "same", for every a and b.

## Step 4 · One flip, four cases

Now let an X error hit one of the qubits, turn over that digit in both labels, and read off the two answers.

| Error | State | Z₁Z₂ | Z₂Z₃ |
|---|---|---|---|
| none | a × \|000⟩ + b × \|111⟩ | same | same |
| X₁ | a × \|100⟩ + b × \|011⟩ | differ | same |
| X₂ | a × \|010⟩ + b × \|101⟩ | differ | differ |
| X₃ | a × \|001⟩ + b × \|110⟩ | same | differ |

> X₁ gives (differ, same), X₂ gives (differ, differ), X₃ gives (same, differ) ……… (13)

The four rows of answers are all different, so the pair of answers names the error.

## Step 5 · Why the question does no harm

By (T16) a question splits a state into two parts and keeps one of them. Do this with Z₁Z₂ for the state after X₂.

1. Both labels, |010⟩ and |101⟩, have different first digits, so Z₁Z₂ × |ψ⟩ = −|ψ⟩.
2. The part for +1 is (|ψ⟩ + Z₁Z₂ × |ψ⟩) ÷ 2 = (|ψ⟩ − |ψ⟩) ÷ 2 = 0. Nothing is left, so this answer never comes.
3. The part for −1 is (|ψ⟩ + |ψ⟩) ÷ 2 = |ψ⟩. All of the state is left.

> after a single flip the answers are certain, whatever a and b are, and the state stays as it is ……… (14)

A question like "is qubit 1 in 0?" would be different. It would keep a × |000⟩ and throw b × |111⟩ away, or the other way round, because the two labels disagree about the answer. A good check is one on which all labels of the state agree.

## Step 6 · How a helper asks

The machine cannot read Z₁Z₂ directly, so it takes a helper qubit in 0 and writes its digit at the end of the label.

1. A CNOT from qubit 1 to the helper adds the first digit to the helper's digit. In the counting of tool 10 the helper then shows 0 + d₁.
2. A CNOT from qubit 2 to the helper adds the second digit. Now it shows d₁ + d₂.
3. By (T17) that is 0 if the two digits are the same and 1 if they differ.

> helper digit = d₁ + d₂, so 0 means "same" and 1 means "differ" ……… (15)

For the state after X₂ the labels with the helper are a × |0101⟩ + b × |1011⟩, where the last digit is the helper. Both labels end in 1, so you can pull the helper out: (a × |010⟩ + b × |101⟩) ⊗ |1⟩. The helper is in 1 by itself, it is not entangled with the three, and reading it leaves the three alone.

::: story 48
0 wires 14 4 72 9.6 9 | qubit 1 ; qubit 2 ; qubit 3 ; helper 1 ; helper 2
0 cnot 1 1 2
0 cnot 1.8 1 3
0 says Two CNOT gates spread the qubit over three. The two helpers wait in 0.
1 flaw 2.8 2 X
1 says Qubit 2 has an X error.
2 cnot 3.9 1 4
2 cnot 4.7 2 4
2 says Helper 1 collects the digits of qubits 1 and 2. They differ, so it is flipped once.
3 cnot 5.7 2 5
3 cnot 6.5 3 5
3 says Helper 2 collects the digits of qubits 2 and 3. They differ as well.
4 read 7.6 4 1
4 read 7.6 5 1
4 says You read the helpers. Both show 1, so both answers are "differ", and by (13) it was qubit 2.
5 gate 8.6 2 X g
5 says An X gate on qubit 2 puts it right. The other two were never touched.
5 note Only helpers are read
cap The green gate is chosen after the two readings are known.
:::

## Step 7 · The repair

The answers name the qubit, and you do an X gate on it. Since X × X = I, the error and the repair cancel: X₂ × X₂ × |ψ⟩ = |ψ⟩. If both answers are "same", you do nothing.

## Step 8 · Two flips fool the code

Let qubits 1 and 2 both be flipped.

1. The state is a × |110⟩ + b × |001⟩.
2. The first answer is "same", the second one is "differ". By (13) that means X₃.
3. You flip qubit 3 and get a × |111⟩ + b × |000⟩.

The three qubits agree again, but a and b have traded places. That is an X error on the stored qubit, and all checks will be happy with it from now on. If all three qubits are flipped, you land in the same place without any repair.

> X₁X₂X₃ does an X on the stored qubit, and no check notices it ……… (16)

So the repair goes wrong if two or three of the qubits are flipped in one round, and that has the chance P = 3 × p^2 − 2 × p^3 from (7).

## Step 9 · How good is the stored qubit after one round?

With the chance 1 − P the stored qubit is as it was, and with the chance P it has had an X error. To put one number on it, ask how likely it passes the test "are you still in your old state?".

1. If there was no failure, it passes for certain.
2. After an X error it is in b × |0⟩ + a × |1⟩. Its overlap with the old state is mirror of a × b + mirror of b × a. That number is the shadow of the Bloch arrow on the X direction, so call it x.
3. By tool 4 it passes with the chance x × x.
4. Together: (1 − P) × 1 + P × x × x = 1 − P × (1 − x × x).

> chance to be in the old state: F = 1 − P × (1 − x × x) ……… (17)

For plus x is 1 and F = 1, because an X error does nothing to plus. For 0 and 1 it is 0, and F = 1 − P is the worst case. For an average over all states, use that the three shadows of an arrow of length 1 obey x × x + y × y + z × z = 1. No direction is special when you average over the whole ball, so each of the three squares is 1/3 on average.

> average over all states: F = 1 − 2 × P ÷ 3 ……… (18)

The same formulas hold for a bare qubit with p in place of P. With p = 0.01 the worst case is 0.99 for the bare qubit and 1 − 0.000298 = 0.999702 for the stored one.

## Step 10 · Many rounds

Let W be the chance that the stored qubit is wrong after some rounds, and do one more round.

1. It is wrong afterwards if it was wrong before and this round went well, W × (1 − P), or if it was right and this round failed, (1 − W) × P.
2. So the new W is W × (1 − P) + (1 − W) × P = W + P − 2 × W × P.
3. Look at 1 − 2 × W in place of W. The new one is 1 − 2 × W − 2 × P + 4 × W × P, and that is a product: (1 − 2 × P) × (1 − 2 × W).
4. So every round multiplies 1 − 2 × W by 1 − 2 × P. It starts at 1, because W = 0 before the first round.
5. After m rounds 1 − 2 × W = (1 − 2 × P)^m. Solve for W.

> after m rounds: W = (1 − (1 − 2 × P)^m) ÷ 2, which is about m × P while that is small ……… (19)

| Rounds, p = 0.001 | Bare qubit | Stored qubit |
|---|---|---|
| 10 | 0.0099 | 0.000030 |
| 100 | 0.0907 | 0.000300 |
| 1,000 | 0.432 | 0.00299 |
| 10,000 | 0.500 | 0.0291 |

W never goes above one half, since at one half the qubit is as good as random. The bare qubit gets there after a few thousand rounds, and the stored one takes about 330 times as long.

## Step 11 · What the code cannot see

Let a Z error hit qubit 2. A Z puts a minus sign where the digit is 1.

1. |000⟩ stays, and |111⟩ gets a minus sign: a × |000⟩ − b × |111⟩.
2. The digits have not changed, so both answers are "same".
3. For the stored qubit it is the step from a × |0⟩ + b × |1⟩ to a × |0⟩ − b × |1⟩, which is a Z.

> a Z error on any one of the three is a Z on the stored qubit, and no check notices it ……… (20)

So this code trades one error against the other. The next part puts a number on that and then builds the code that turns it around.
