---
title: Channels: the list of events, the two rules, the environment picture, the fingerprint
tools: 12
---

This part puts numbers on lesson 4. It works out what each of the four noise channels does to the table and to the arrow, writes any channel as a list of events, and then shows the two other ways of describing the same thing, the environment and the fingerprint. At the end the mirror flip of lesson 4 is caught producing a negative chance. The formulas are numbered on from the twenty-three of parts 1 and 2.

## Step 1 · A gate acts on a table from both sides

Imagine you apply the gate U to a qubit. A pure state |ψ⟩ becomes U × |ψ⟩. What happens to its table?

1. The new table is the new column times its row: (U × |ψ⟩) × (U × |ψ⟩)†.
2. By rule 7a the row is ⟨ψ| × U†, so the table is U × |ψ⟩⟨ψ| × U†.
3. A mixture is a sum of such tables, and U acts on each of them in the same way.

> a gate U turns ρ into U × ρ × U† ……… (24)

Take the X gate and a table with any four numbers. X × [[p, q; s, u]] exchanges the two rows, and × X exchanges the two columns, so the result is [[u, s; q, p]]. The two chances on the diagonal have traded places, which is what a bit flip should do. In the arrow, z turns its sign over, and so does y, while x stays as it was.

For the Z gate the diagonal stays and both corners turn their sign over, [[p, −q; −s, u]]. In the arrow, x and y turn their sign over and z stays.

## Step 2 · The bit flip channel

Your qubit is sitting on the chip, and with chance f something applies X to it and nobody tells you. That is a device that picks at random, so by (3) the two cases are averaged.

> bit flip channel: ρ becomes (1 − f) × ρ + f × X × ρ × X ……… (25)

Now follow the arrow. By (7) the arrows are averaged in the same way.

1. x stays x in both cases, so it stays.
2. y becomes (1 − f) × y + f × (−y) = (1 − 2 × f) × y, and the same goes for z.

> bit flip channel: the arrow (x, y, z) becomes (x, (1 − 2f) × y, (1 − 2f) × z) ……… (26)

With f = 0.1 the factor is 1 − 0.2 = 0.8. All arrows along X are untouched and everything else shrinks to eight tenths, and that is the ball squeezed into a long thin shape lying along X.

::: scene squeeze

## Step 3 · The phase flip channel

With Z in place of X the same two lines give the phase flip channel.

> phase flip channel: the corners of ρ are multiplied by 1 − 2f, and the arrow becomes ((1 − 2f) × x, (1 − 2f) × y, z) ……… (27)

The diagonal never changes, so 0 and 1 survive perfectly. At f = 0.5 the factor is 0 and the corners are gone. A superposition has then become the mixture with the same odds, as in Step 4 of part 1.

## Step 4 · The depolarizing channel

Here the qubit's state is thrown away with chance q and replaced by the centre of the ball.

> depolarizing channel: ρ becomes (1 − q) × ρ + q × [[0.5, 0; 0, 0.5]], and every arrow shrinks to 1 − q of its length ……… (28)

There is a second way to say the same thing, and error correction uses that one. Take a qubit with the arrow (x, y, z) and do one of four things with even odds: nothing, X, Y or Z.

1. The four arrows are (x, y, z), (x, −y, −z), (−x, y, −z) and (−x, −y, z).
2. In each place two of the four have a plus sign and two have a minus sign, so the four arrows add up to nothing.
3. So picking one of the four at random replaces any state by the centre of the ball.

That means "replace it with chance q" is the same as "with chance q pick one of the four". One of the four is doing nothing, and it adds to the cases in which nothing happens anyway.

> depolarizing channel: X, Y and Z each with chance q ÷ 4, and nothing with chance 1 − 3 × q ÷ 4 ……… (29)

With q = 0.2 each of the three flips has the chance 0.05, and nothing happens with chance 0.85.

## Step 5 · Losing energy: amplitude damping

The fourth channel is not a list of gates. With chance g a qubit that is in 1 gives its energy up and falls to 0, and a qubit in 0 has nothing to give. Two tables describe the two events, and textbooks call them Kraus operators.

> energy kept: K₀ = [[1, 0; 0, √(1 − g)]], energy lost: K₁ = [[0, √g; 0, 0]] ……… (30)

K₁ takes the 1 part of a state and puts it in the 0 part, with √g in front, so that the chance comes out as g. K₀ is the event in which no energy was seen to leave. It still changes the state, because seeing nothing is also news: it makes 0 a little more likely, and the 1 part gets a little smaller. The new table is the sum of the two cases, ρ becomes K₀ × ρ × K₀† + K₁ × ρ × K₁†.

Take g = 0.36, for which the roots are √0.64 = 0.8 and √0.36 = 0.6, and start with plus.

1. K₀ from both sides: [[1, 0; 0, 0.8]] × [[0.5, 0.5; 0.5, 0.5]] × [[1, 0; 0, 0.8]] = [[0.5, 0.4; 0.4, 0.32]].
2. K₁ from both sides: [[0, 0.6; 0, 0]] × [[0.5, 0.5; 0.5, 0.5]] × [[0, 0; 0.6, 0]] = [[0.18, 0; 0, 0]].
3. The sum is [[0.5, 0.4; 0.4, 0.32]] + [[0.18, 0; 0, 0]] = [[0.68, 0.4; 0.4, 0.32]].

Its trace is 1 and its arrow is (0.8, 0, 0.36). The sideways part has shrunk to 0.8 and the tip has moved up toward 0.

> amplitude damping: (x, y, z) becomes (√(1 − g) × x, √(1 − g) × y, g + (1 − g) × z) ……… (31)

You can read the rule about T1 and T2 off this line. The chance of finding a 1 shrinks by the factor 1 − g, and that factor belongs to T1. The sideways part shrinks by its root, which is the slower fall: shrinking by a root twice is shrinking by the factor once. So if energy loss is the only noise, T2 is twice T1, and any phase flips on top make it shorter.

## Step 6 · Any channel is a list of events

Bit flips, phase flips and energy loss all have the same form, a list of tables K with one table for each thing that might happen.

> ρ becomes K₁ × ρ × K₁† + K₂ × ρ × K₂† + … ……… (32)

For the bit flip channel the list is √(1 − f) × I and √f × X, because the two roots meet when K stands on both sides, and √f × √f = f. Which lists are allowed? The first rule of lesson 4 says that the chances of all answers still add up to 1, so the trace has to stay 1 for every ρ.

1. The trace of K × ρ × K† is the trace of K† × K × ρ, by (T9) with K × ρ as the first table and K† as the second.
2. Add that up over the list: Tr((K₁† × K₁ + K₂† × K₂ + …) × ρ).
3. This has to be Tr(ρ) = 1 for every state ρ, and the only table that does that is I.

> K₁† × K₁ + K₂† × K₂ + … = I ……… (33)

For amplitude damping with g = 0.36 the two terms are [[1, 0; 0, 0.64]] and [[0, 0; 0, 0.36]], and they add up to I.

The second rule, that no chance goes below 0, needs no condition at all. The chance of an answer a after the event K is ⟨a| × K × ρ × K† × |a⟩. Write |b⟩ for K† × |a⟩, and it reads ⟨b| × ρ × |b⟩, which is not below 0 by (4). The same line works when your qubit is half of a pair and K acts on your half only. So every list that obeys (33) is a channel.

## Step 7 · Two lists for one channel

A channel can be written as more than one list. Take the phase flip channel at f = 0.5 and a table with any four numbers.

1. The list √0.5 × I and √0.5 × Z gives 0.5 × [[p, q; s, u]] + 0.5 × [[p, −q; −s, u]] = [[p, 0; 0, u]].
2. Now read the qubit along Z and throw the result away. The list for that is |0⟩⟨0| and |1⟩⟨1|, one table for each answer.
3. |0⟩⟨0| from both sides keeps the upper left number and nothing else, and |1⟩⟨1| keeps the lower right one. The sum is [[p, 0; 0, u]].

Both lists do the same thing to every state, so no experiment on the qubit can tell them apart. This is the statement of lesson 4 that a reading nobody looks at is the phase flip channel at its strongest setting. Which event happened is not a fact about the qubit. The list is one way of telling the story.

## Step 8 · The environment picture

Where does the lost relation between the 0 part and the 1 part go? Let's say your qubit [[α; β]] meets one other qubit, a stray one that stands for the environment and starts in 0. The two interact through a CNOT gate, with your qubit as the first one.

1. Before the gate the pair is [[α; β]] ⊗ [[1; 0]] = [[α; 0; β; 0]].
2. The CNOT exchanges the last two numbers: [[α; 0; 0; β]]. If α and β are both 0.7071, this is the perfect pair.
3. The stray qubit drifts away. Your table is now that of half of a pair, by (10): [[α; 0]] times its row plus [[0; β]] times its row.
4. The corners are 0, and the diagonal holds the size squared of α and of β.

So one CNOT with something you lose track of is enough to wipe the corners out. The environment has read your qubit along Z, and nobody told you.

Do the same with the interaction behind energy loss. A 0 stays as it is, and a 1 hands its energy over with chance g, so the pair becomes [[α; √g × β; √(1 − g) × β; 0]], where the second digit is the environment. By (10) your table is the sum of two terms, one for each state of the environment.

1. Environment in 0: the numbers left for you are [[α; √(1 − g) × β]], and that is K₀ × [[α; β]].
2. Environment in 1: the numbers left for you are [[√g × β; 0]], and that is K₁ × [[α; β]].

> K₀, K₁, … are what a gate on qubit and environment together leaves of your qubit, one table for each state the environment ends in ……… (34)

So the list of events and the environment are two views of the same thing. Every channel can be written in either way, and the environment picture adds something to the list: the information your qubit lost has not vanished, it sits in the environment.

## Step 9 · The fingerprint

Take a perfect pair, keep the first qubit, and send the second one through the channel. The table of the pair before that has 0.5 in its four outer corners and 0 everywhere else. Cut it into four blocks of two by two.

1. The upper left block is 0.5 × |0⟩⟨0|, the lower right one is 0.5 × |1⟩⟨1|, and the other two are 0.5 × |0⟩⟨1| and 0.5 × |1⟩⟨0|.
2. The channel acts on the second qubit only, and that means it acts inside each block.
3. So afterwards the four blocks are one half of what the channel makes of |0⟩⟨0|, |0⟩⟨1|, |1⟩⟨0| and |1⟩⟨1|.

> the four blocks of the fingerprint, times 2, are what the channel does to |0⟩⟨0|, |0⟩⟨1|, |1⟩⟨0| and |1⟩⟨1| ……… (35)

Any table [[p, q; s, u]] is p × |0⟩⟨0| + q × |0⟩⟨1| + s × |1⟩⟨0| + u × |1⟩⟨1|, and the channel treats each term by itself. So the fingerprint tells you what happens to every input. For amplitude damping with g = 0.36 it is this table.

> [[0.5, 0, 0, 0.4; 0, 0, 0, 0; 0, 0, 0.18, 0; 0.4, 0, 0, 0.32]]

The lower right block times 2 is [[0.36, 0; 0, 0.64]], and that is what the channel does to a qubit in 1: it falls to 0 with chance 0.36.

## Step 10 · Why a mirror flip is not a channel

Someone offers you a machine that turns the sign of y over and leaves x and z alone. By (6) that means it exchanges the two corners of the table. For one qubit nothing goes wrong, because the arrow keeps its length and every state goes to a valid state. Now let the machine act on the second half of a perfect pair.

1. The machine works inside each block of the fingerprint and exchanges the corners there.
2. The upper left and lower right blocks have empty corners, so they stay as they are.
3. The upper right block is 0.5 × |0⟩⟨1|, with its 0.5 in the upper right corner. It becomes 0.5 × |1⟩⟨0|, with the 0.5 in the lower left corner. The lower left block changes the other way round.

> [[0.5, 0, 0, 0; 0, 0, 0.5, 0; 0, 0.5, 0, 0; 0, 0, 0, 0.5]]

Ask this table for the chance of the pair state [[0; 0.7071; −0.7071; 0]], which is a perfectly good answer to a reading of two qubits. The table turns that column into [[0; −0.3536; 0.3536; 0]], and the row meets it with −0.7071 × 0.3536 − 0.7071 × 0.3536 = −0.5.

> the mirror flip of one half of a perfect pair gives a chance of −0.5 ……… (36)

A chance of minus one half means nothing, so no machine can do this. The example is also the general test. A rule that turns tables into tables is a channel when its fingerprint is a valid state, with no number λ below 0, and when it keeps the trace. Man-Duen Choi proved that in 1975.

## Step 11 · A first look ahead

The mirror flip comes back in part 5 as a test for entanglement, where the negative chance is the thing you look for. The fingerprint of the depolarizing channel is the noisy pair of worked example 2 in part 2, and part 7 reads a capacity off its entropy. On the error correction shelf the list (29) is the standard noise model, and the reason that it is enough to repair X, Y and Z is that every table K is a mix of I, X, Y and Z.
