---
title: Phase flips, and Shor's nine-qubit code
tools: 9
---

The bit-flip code is blind to Z errors, and formula (20) says what they do to it. This part first puts a number on that weakness. Then it turns the code around with H gates so that it sees Z errors, builds a helper that can ask any check, and puts the two codes together into Shor's code. At the end you know how often that code fails.

## Step 1 · How bad a Z error is for the bit-flip code

Each of the three qubits has a Z error with the chance p. By (20) every one of them is a Z on the stored qubit. Two of them cancel, because Z × Z = I. So the stored qubit is wrong if one or three qubits had a Z error.

1. Exactly one of three: 3 × p × (1 − p)^2, by (T4).
2. All three: p^3.
3. Add them, since they cannot happen together.

> chance of an odd number of Z errors on three qubits: q = 3 × p × (1 − p)^2 + p^3, about 3 × p ……… (21)

With p = 0.001 it is q = 0.002994. A bare qubit would have 0.001. So for Z errors the code is three times worse than nothing.

## Step 2 · The same errors seen from plus and minus

Let Z and X act on plus and minus. The columns are in (T7).

1. Z × [[0.7071; 0.7071]] = [[0.7071; −0.7071]]. Z turns plus into minus.
2. X × [[0.7071; 0.7071]] = [[0.7071; 0.7071]]. X trades two equal numbers and changes nothing.
3. X × [[0.7071; −0.7071]] = [[−0.7071; 0.7071]] = −[[0.7071; −0.7071]]. X leaves minus as it is, with a minus sign in front.

> Z × |+⟩ = |−⟩ and Z × |−⟩ = |+⟩, X × |+⟩ = |+⟩ and X × |−⟩ = −|−⟩ ……… (22)

Compare that with what X and Z do to 0 and 1: X trades them, and Z leaves 0 alone and puts a minus sign in front of 1. So plus and minus see a Z in the same way in which 0 and 1 see an X. This is H × Z × H = X from (T12) in another form.

## Step 3 · The phase-flip code

Take the stored state (11) of the bit-flip code and do an H gate on each of the three qubits. Every 0 becomes a plus and every 1 becomes a minus.

> stored state: |ψ⟩ = a × |+++⟩ + b × |−−−⟩ ……… (23)

Written out in the old labels, |+++⟩ is the sum of all eight labels with the number 0.7071 × 0.7071 × 0.7071 = 0.3536 in front of each. In |−−−⟩ the numbers have the same size, and there is a minus sign in front of every label with an odd number of 1s. A Z error on qubit 2 turns (23) into a × |+−+⟩ + b × |−+−⟩, so in both parts the second sign is the odd one out.

## Step 4 · Checks for signs

The checks have to be turned as well. Put an H on each side of Z₁Z₂, on both qubits.

1. H × Z × H = X holds for each of the two qubits, so Z₁Z₂ becomes X₁X₂.
2. Let X₁X₂ act on |++⟩. By (22) nothing changes, so the answer is +1.
3. On |−−⟩ you get two minus signs, and they cancel. The answer is +1 again.
4. On |+−⟩ and on |−+⟩ you get one minus sign, so the answer is −1.

> X₁X₂ and X₂X₃ say "same" for two equal signs and "differ" for two different ones ……… (24)

The table of answers is that of (13) with Z₁, Z₂ and Z₃ in place of X₁, X₂ and X₃, and the repair is a Z gate.

## Step 5 · A helper for any question

There is one circuit that asks any check S, whatever letters it is made of. It uses a helper that starts in plus.

1. The helper in plus next to the state is 0.7071 × |0⟩ ⊗ |ψ⟩ + 0.7071 × |1⟩ ⊗ |ψ⟩, with the helper written first.
2. Let the helper switch S on: where the helper is 1, S acts on the state. For X₁X₂ that is a CNOT from the helper to qubit 1 and one from the helper to qubit 2. You get 0.7071 × |0⟩ ⊗ |ψ⟩ + 0.7071 × |1⟩ ⊗ S × |ψ⟩.
3. Do an H on the helper. |0⟩ becomes 0.7071 × (|0⟩ + |1⟩) and |1⟩ becomes 0.7071 × (|0⟩ − |1⟩), and 0.7071 × 0.7071 = 0.5.
4. Collect what stands with a helper in 0: 0.5 × (|ψ⟩ + S × |ψ⟩). With a helper in 1 it is 0.5 × (|ψ⟩ − S × |ψ⟩).

> helper in plus, S switched by the helper, H on the helper, read it: 0 leaves (|ψ⟩ + S × |ψ⟩) ÷ 2, and 1 leaves (|ψ⟩ − S × |ψ⟩) ÷ 2 ……… (25)

These are exactly the two parts of (T16). So reading the helper is the same as asking S, with 0 for "same" and 1 for "differ". This also shows why the CNOTs point from the helper to the qubits when you ask about signs.

## Step 6 · One code inside the other

Start with the phase-flip code (23) and spread each of its three qubits once more with the two CNOTs of the bit-flip code. A plus, 0.7071 × (|0⟩ + |1⟩), becomes a group of three, and so does a minus.

> G₊ = 0.7071 × (|000⟩ + |111⟩) and G₋ = 0.7071 × (|000⟩ − |111⟩), and the stored state is a × G₊G₊G₊ + b × G₋G₋G₋ ……… (26)

This is Shor's code. Each of the two words has 2 × 2 × 2 = 8 labels with nine digits, and the numbers have the size 0.3536. In the word for a stored 1 a label has a minus sign if an odd number of its groups are 111.

## Step 7 · What X on a whole group does

Let XXX act on a group. It turns |000⟩ into |111⟩ and back.

1. On G₊ the two labels trade places and nothing changes.
2. On G₋ you get 0.7071 × (|111⟩ − |000⟩) = −G₋.

> XXX × G₊ = G₊ and XXX × G₋ = −G₋ ……… (27)

So XXX reads the sign of a group. To compare the signs of two groups without learning either of them, take XXX on both groups at once. That gives two minus signs or none if the signs are equal, and one if they are not.

> eight checks: Z₁Z₂, Z₂Z₃, Z₄Z₅, Z₅Z₆, Z₇Z₈, Z₈Z₉ inside the groups, and X₁X₂X₃X₄X₅X₆ and X₄X₅X₆X₇X₈X₉ between them ……… (28)

## Step 8 · Every single error

Write 0 for "same" and 1 for "differ", and list the eight answers in the order of (28), first the six inside the groups and then the two between them.

| Error | Inside the groups | Between them |
|---|---|---|
| none | 00 00 00 | 00 |
| X₅ | 00 11 00 | 00 |
| Z₇, Z₈ or Z₉ | 00 00 00 | 01 |
| Y₂ | 11 00 00 | 10 |

An X error turns digits over, and by (13) the answers inside its group name the qubit. The checks between the groups are made of Xs only, so they do not care about an X error. A Z error leaves every digit alone and turns G₊ into G₋ or back, so only the checks between the groups change, and they name the group. A Y is an X and a Z together, so both things happen.

::: story 38
0 disc 16.3 2.4 4.8 y 1
0 disc 21.5 2.4 4.8 y 2
0 disc 26.7 2.4 4.8 y 3
0 disc 33.5 2.4 4.8 y 4
0 disc 38.7 2.4 4.8 y 5
0 disc 43.9 2.4 4.8 y 6
0 disc 50.7 2.4 4.8 y 7
0 disc 55.9 2.4 4.8 y 8
0 disc 61.1 2.4 4.8 y 9
0 word 0 9.6 error
0 word 14 9.6 six answers inside
0 word 58 9.6 two between
0 says Nine qubits, eight answers. A 0 means "same" and a 1 means "differ".
1 word 0 15.2 X₅
1 strings 14 14 4.6/.6 | 00 11 00
1 strings 58 14 4.6/.6 | 00
1 says An X error on qubit 5 changes both answers in the second group and nothing else.
2 word 0 21.6 Z₇
2 strings 14 20.4 4.6/.6 | 00 00 00
2 strings 58 20.4 4.6/.6 | 01
2 says A Z error on qubit 7 is not seen inside the groups. The third group no longer has the same sign as the second.
3 word 0 28 Z₈
3 strings 14 26.8 4.6/.6 | 00 00 00
3 strings 58 26.8 4.6/.6 | 01
3 says A Z error on qubit 8 gives the same eight answers. The state is the same as well, so one repair fits both.
4 word 0 34.4 Y₂
4 strings 14 33.2 4.6/.6 | 11 00 00
4 strings 58 33.2 4.6/.6 | 10
4 says A Y error on qubit 2 shows its X part on the left and its Z part on the right.
4 note 22 patterns
cap The 27 single errors give 21 different rows, and no error at all gives one more.
:::

Count the rows. There is 1 for nothing, there are 9 for the X errors, 9 for the Y errors, and 3 for the Z errors, one for each group.

> 22 different rows of answers for 28 cases, and cases with the same row need the same repair ……… (29)

## Step 9 · The X and the Z of the stored qubit

By (27), XXX on the first group gives +1 on the word G₊G₊G₊ and −1 on the word G₋G₋G₋. That is what a Z does to a 0 and to a 1. And a Z on one qubit of each group turns every G₊ into G₋ and back, so it trades the two words, which is what an X does.

> stored Z = X₁X₂X₃, and stored X = Z₁Z₄Z₇ ……… (30)

The letters have changed sides because the outer code is the phase-flip code. Both strings pass all eight checks, so if errors happen to form one of them, nobody notices.

## Step 10 · How often Shor's code fails

Let every qubit have an X error with the chance p and, independently, a Z error with the chance p. Look at the X errors first.

1. Inside a group the vote fails with the chance P = 3 × p^2 − 2 × p^3 from (7).
2. After a failed vote all three qubits of the group are flipped. That is XXX on the group, and by (30) it is a Z on the stored qubit.
3. Two failed groups cancel. So the stored qubit is wrong if one or three of the three groups failed, and that is (21) with P in place of p.

> failure from X errors: 3 × P × (1 − P)^2 + P^3, about 9 × p^2 ……… (31)

Now the Z errors.

1. A group has the wrong sign if an odd number of its qubits had a Z error, which has the chance q from (21), about 3 × p.
2. The two outer checks find one wrong group. With two or three wrong groups they fail, and that is (7) with q in place of p.

> failure from Z errors: 3 × q^2 − 2 × q^3, about 27 × p^2 ……… (32)

| p | From X errors | From Z errors | Together | Bare qubit, X or Z |
|---|---|---|---|---|
| 0.01 | 0.000893 | 0.00254 | 0.00343 | 0.0199 |
| 0.001 | 0.00000899 | 0.0000268 | 0.0000358 | 0.0020 |

Together that is about 36 × p^2, and the bare qubit has about 2 × p. The code is better as long as 36 × p^2 < 2 × p, so for p below about 1 in 18. With the long formulas, which do not count any case twice, the border lies at about 1 in 13.
