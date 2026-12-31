---
title: Every error is a mix of four
tools: 9
---

A pulse that is too strong, a phase that drifts and a loss of energy are all different things, and none of them is an X or a Z. This part shows that each of them is a sum of I, X, Z and ZX with some numbers in front, and that asking the checks turns the sum into one of its four terms. So a code only has to handle the four, and everything else follows.

## Step 1 · Taking a table apart

Take any table [[a, b; c, d]] and look at its diagonal first, the numbers a and d.

1. I has 1 and 1 on the diagonal, and Z has 1 and −1. So look for two numbers e₀ and e₂ with e₀ + e₂ = a and e₀ − e₂ = d.
2. Add the two lines: 2 × e₀ = a + d. Take one from the other: 2 × e₂ = a − d.
3. So the diagonal is (a + d) ÷ 2 times I plus (a − d) ÷ 2 times Z.

The two corners b and c work in the same way with X = [[0, 1; 1, 0]] and Z × X = [[0, 1; −1, 0]].

> [[a, b; c, d]] = (a + d) ÷ 2 × I + (a − d) ÷ 2 × Z + (b + c) ÷ 2 × X + (b − c) ÷ 2 × Z × X ……… (33)

There are four numbers in a table and four numbers in front, so this works for every table there is. Z × X is Y up to a number in front, so the four terms are nothing, a Z error, an X error and a Y error.

## Step 2 · A turn by a small angle

A pulse that turns the arrow around the X direction by an angle θ (the letter is called theta) has this table.

> turn by θ around X = cos (θ ÷ 2) × I − i × sin (θ ÷ 2) × X ……… (34)

Here cos and sin are the cosine and the sine that your calculator gives, and for every angle cos² + sin² = 1. To see that (34) is right, look at three angles.

1. For θ = 0 it is 1 × I − i × 0 × X = I. Nothing happens.
2. For θ = 180 degrees it is cos 90° × I − i × sin 90° × X = −i × X. That is an X, and the number −i in front of a whole state cannot be seen in any reading.
3. Two turns one after the other should be one turn by the sum of the angles. Multiply two of them for 90 degrees each: (0.7071 × I − 0.7071i × X) × (0.7071 × I − 0.7071i × X) = 0.5 × I − 0.5i × X − 0.5i × X − 0.5 × X × X. Since X × X = I, the first and the last term cancel, and −i × X is left, the turn by 180 degrees.

For 10 degrees, half of the angle is 5 degrees, and the two numbers are 0.9962 and 0.0872. So this turn is mostly I with a small piece of X in it.

## Step 3 · What the checks do with it

Let the second qubit of the bit-flip code be turned by θ. By (34) the state is the sum of two states.

1. cos (θ ÷ 2) × |ψ⟩ − i × sin (θ ÷ 2) × X₂ × |ψ⟩.
2. Ask Z₁Z₂. For |ψ⟩ the answer is +1, by (12). For X₂ × |ψ⟩ it is −1, by (13).
3. By (T16) the answer +1 leaves the part that belongs to +1, which is cos (θ ÷ 2) × |ψ⟩, and its chance is the size squared, cos² (θ ÷ 2).
4. The answer −1 leaves −i × sin (θ ÷ 2) × X₂ × |ψ⟩, and its chance is sin² (θ ÷ 2).

> a turn by θ becomes no error with the chance cos² (θ ÷ 2), and a full X error with the chance sin² (θ ÷ 2) ……… (35)

After the answer you bring the part back to the length 1, and the number in front is gone. In the first case you have exactly |ψ⟩, and in the second one exactly X₂ × |ψ⟩. The second check agrees with the first one, you repair if the answers say so, and the angle has left no trace.

| Turn | No error left | Full X error |
|---|---|---|
| 1 degree | 0.99992 | 0.0000762 |
| 10 degrees | 0.9924 | 0.0076 |
| 20 degrees | 0.9698 | 0.0302 |
| 40 degrees | 0.8830 | 0.1170 |
| 90 degrees | 0.5 | 0.5 |

## Step 4 · Any wrong gate

Now let any table U hit one qubit of Shor's code. By (33) it is e₀ × I + e₁ × X + e₂ × Z + e₃ × Z × X, so the damaged state is a sum of four states, each with one of the four errors on that qubit. By part 3 they give different rows of answers, and any two of them can be told apart by some check. So asking all eight checks leaves one of the four, and its chance is the size squared of its number.

> chance of each of the four = size squared of the number in front of it in (33) ……… (36)

For a gate the four chances add up to 1. You can check it with H, whose table is 0.7071 × [[1, 1; 1, −1]]. The formula gives (a + d) ÷ 2 = 0 for I, 0.7071 for Z, 0.7071 for X and 0 for Z × X. The two size squares are 0.5 and 0.5.

::: story 38
0-0 cols 4 5 78 26/1 | 1 g 1 / nothing ; 0.002 r 0 / X ; 0.002 b 0 / Z ; 0.002 k 0 / both
0 says A qubit that nothing happened to. All of the weight is on "nothing".
1-1 cols 4 5 78 26/1 | 0.883 g 0.883 / nothing ; 0.117 r 0.117 / X ; 0.002 b 0 / Z ; 0.002 k 0 / both
1 says A pulse turned it 40 degrees too far around X. It is a mix of nothing and an X.
2-2 cols 4 5 78 26/1 | 0.5 g 0.5 / nothing ; 0.002 r 0 / X ; 0.5 b 0.5 / Z ; 0.002 k 0 / both
2 says An S gate was done by mistake, a quarter turn around the vertical direction. It is half nothing and half a Z.
3-3 cols 4 5 78 26/1 | 0.002 g 0 / nothing ; 0.5 r 0.5 / X ; 0.5 b 0.5 / Z ; 0.002 k 0 / both
3 says An H gate was done by mistake. It is half an X and half a Z, with nothing left for "nothing".
4-4 cols 4 5 78 26/1 | 0.9025 g 0.903 / nothing ; 0.0475 r 0.048 / X ; 0.0025 b 0.003 / Z ; 0.0475 k 0.048 / both
4 says The qubit loses its energy with the chance 0.19. All four terms appear, and most of the weight is still on "nothing".
5 cols 4 5 78 26/1 | 0.25 g 0.25 / nothing ; 0.25 r 0.25 / X ; 0.25 b 0.25 / Z ; 0.25 k 0.25 / both
5 says Somebody took the qubit out and put a fresh one in its place. That is an even mix of all four, and the code can repair it as well.
5 note Always these four
cap What the checks of a code find after different accidents on one qubit, as chances.
:::

## Step 5 · When the environment is part of it

Many errors are not a gate on the qubit alone. The qubit meets something in the environment, and afterwards the two are entangled. Page B3 describes such an error as a list of events K₁, K₂ and so on, one for each state in which the environment can end up. The state of everything is then K₁ × |ψ⟩ ⊗ |env₁⟩ + K₂ × |ψ⟩ ⊗ |env₂⟩ + ….

1. Take every K apart with (33). Then each term is a sum of four, and you can sort all of them by their letter.
2. All terms with an X on the qubit together are X × |ψ⟩ ⊗ (e₁ of K₁ × |env₁⟩ + e₁ of K₂ × |env₂⟩ + …). The bracket is some state of the environment.
3. When the checks say "X error", only this group is left. It is X × |ψ⟩ next to a state of the environment, so the qubits are no longer entangled with it.
4. The chance of that is the size squared of the bracket, which is the sum of the size squares of its numbers.

> chance of each of the four = sum over all events K of the size squared of its number in (33) ……… (37)

So asking the checks also cuts the tie between your qubits and the environment. The entanglement has moved to the answers.

## Step 6 · Losing energy

A qubit loses its energy with the chance g. Its two events are "nothing came out" and "the energy came out".

> K₀ = [[1, 0; 0, √(1 − g)]] and K₁ = [[0, √g; 0, 0]] ……… (38)

Take them apart with (33).

1. K₀ has the diagonal 1 and √(1 − g). So it is (1 + √(1 − g)) ÷ 2 × I + (1 − √(1 − g)) ÷ 2 × Z.
2. K₁ has only the upper corner, √g. So it is √g ÷ 2 × X + √g ÷ 2 × Z × X.
3. For g = 0.04, √0.96 = 0.9798 and √0.04 = 0.2. The four numbers are 0.9899, 0.0101, 0.1 and 0.1.
4. The size squares are 0.9799, 0.0001, 0.01 and 0.01, and they add up to 1.

> energy loss: X and Y with the chance g ÷ 4 each, Z with about g × g ÷ 16, the rest is no error ……… (39)

The Z term comes from K₀, the event in which nothing came out. Even seeing nothing changes the state a little, because a qubit in 1 would have been more likely to send something out.

## Step 7 · If two errors can be repaired, so can their sum

Suppose a code repairs the error A and the error B. Then it repairs every sum e × A + f × B as well. The repair consists of gates, helpers and readings, and all of them treat a sum term by term, as in tool 5. On the term with A it gives |ψ⟩ next to some state of the helpers, and on the term with B it gives |ψ⟩ next to some other state of the helpers. So the sum gives |ψ⟩ next to a sum of helper states.

> a code that repairs a list of errors repairs every sum of them, with any numbers in front ……… (40)

This is the reason why a code for X, Y and Z on one qubit is a code for everything that can happen to one qubit. It has a name, the discretization of errors, and Shor's paper of 1995 already used it.

## Step 8 · All qubits are turned at once

Now let all three qubits of the bit-flip code be turned by θ. Multiply the three brackets (34) out. There are eight terms, and a term with an X on k qubits has the number cos (θ ÷ 2) multiplied 3 − k times by itself, and sin (θ ÷ 2) multiplied k times.

1. The checks look at which qubits were flipped, so they keep the terms with the same answers. One flip on qubit 1 and two flips on qubits 2 and 3 give the same answers, by (13).
2. If you start from a stored 0, those two terms are different labels, |100⟩ and |011⟩. So they do not add up to one number, and you add their chances.
3. The chance for two or three flips is then 3 × p^2 × (1 − p) + p^3 with p = sin² (θ ÷ 2), which is (7) again.

> all three turned by θ: the code fails with P = 3 × p^2 − 2 × p^3, where p = sin² (θ ÷ 2) ……… (41)

For 10 degrees p = 0.0076 and P = 0.000172.

## Step 9 · Ask before it adds up

A drift is dangerous because its numbers add up before they are squared. Let every gate turn all three qubits of the code by 2 degrees in the same direction, and do 90 gates.

1. If you ask after every gate, each round has p = sin² (1°) = 0.000305, and by (41) P = 3 × 0.000305^2 = 0.00000028. After 90 rounds that is about 0.000025.
2. If you ask only once at the end, the angle is 180 degrees. Every qubit has a full X error, and by (16) the stored qubit is wrong for certain.

> angles add up between two rounds of checks, and chances add up from one round to the next ……… (42)

For a drift of the size δ per gate, m gates between two rounds make p about m × m times as large as a single gate does. For random errors m gates make it m times as large. This is why people measure how much of the noise on a chip is a drift.
