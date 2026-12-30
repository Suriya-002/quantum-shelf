---
title: The density matrix, built up from vectors
tools: 11
---

This part puts numbers on lesson 1. It starts from the column that stores a pure state, turns the rule for chances into a table, and shows that the same kind of table also stores a mixture and half of an entangled pair. At the end the table turns into the arrow of the Bloch sphere, so you can go back and forth between the two.

## Step 1 · A state is a column, and an overlap gives a chance

Imagine your colleague hands you a qubit in the state |ψ⟩ (the letter is called psi), and you make a reading. A reading asks the qubit to choose between two opposite states. Along Z the two are |0⟩ and |1⟩. Along X they are plus and minus. Along Y they are [[0.7071; 0.7071i]] and [[0.7071; −0.7071i]].

The rule that connects the column with what you see was found by Max Born in 1926. Take the overlap of the answer's state |a⟩ with the state of the qubit, and take its size squared.

> chance of the answer a = size squared of ⟨a|ψ⟩ ……… (1)

Try it on plus, which is the column [[0.7071; 0.7071]].

1. Along Z, the overlap with |0⟩ is 1 × 0.7071 + 0 × 0.7071 = 0.7071, and its size squared is 0.5. So the answer 0 comes with chance one half.
2. Along X, the overlap with plus itself is 0.7071 × 0.7071 + 0.7071 × 0.7071 = 0.5 + 0.5 = 1. The answer plus is certain.
3. Along X, the overlap with minus is 0.7071 × 0.7071 − 0.7071 × 0.7071 = 0. The answer minus never comes.

Those are the odds of lesson 1. For any state [[α; β]] the reading along Z gives 0 with the size squared of α and 1 with the size squared of β, and that is why those two have to add up to 1.

## Step 2 · The same chance, worked out from a table

Rule (1) needs the column of the state, and in lesson 1 you met qubits that have no column of their own. So the rule is rewritten now in a form that can do without one. The rewriting takes four lines and changes no number.

1. By (T3) a size squared is the number times its mirror, so the chance is ⟨a|ψ⟩ × mirror of ⟨a|ψ⟩.
2. By rule 4a the mirror of ⟨a|ψ⟩ is ⟨ψ|a⟩. So the chance is ⟨a|ψ⟩ × ⟨ψ|a⟩.
3. Written out as a chain, that is a row, a column, a row and a column: ⟨a| × |ψ⟩ × ⟨ψ| × |a⟩.
4. By rule 6a you may put the brackets around the two in the middle: ⟨a| × (|ψ⟩⟨ψ|) × |a⟩.

The middle is a column times a row, and by Tool 8 that is a table. Call it ρ, which is the Greek letter rho.

> chance of the answer a = ⟨a| × ρ × |a⟩, with ρ = |ψ⟩⟨ψ| for a pure state ……… (2)

The table ρ is the density matrix of the state. For plus it is the table of Tool 8, with 0.5 in all four places.

::: scene table

Check (2) on plus with the reading along X. First the table acts on the column: [[0.5, 0.5; 0.5, 0.5]] × [[0.7071; 0.7071]] = [[0.7071; 0.7071]]. Then the row meets the result: 0.7071 × 0.7071 + 0.7071 × 0.7071 = 1. The answer plus is certain, as before.

## Step 3 · A device that picks at random

Now your colleague switches on her second device. On each run it makes 0 or 1, chosen with even odds, and it does not tell you which. Let's say more generally that a device makes the state |ψ₁⟩ with chance p₁, the state |ψ₂⟩ with chance p₂, and so on. You want the chance of the answer a.

1. If the device made |ψ₁⟩, the chance of a is ⟨a| × |ψ₁⟩⟨ψ₁| × |a⟩, by (2). If it made |ψ₂⟩, the same holds with |ψ₂⟩.
2. You do not know which one it was, so you take the average, each value times its chance: p₁ × ⟨a| × |ψ₁⟩⟨ψ₁| × |a⟩ + p₂ × ⟨a| × |ψ₂⟩⟨ψ₂| × |a⟩ + ….
3. Every term begins with ⟨a| and ends with |a⟩, so both can be taken outside a bracket: ⟨a| × (p₁ × |ψ₁⟩⟨ψ₁| + p₂ × |ψ₂⟩⟨ψ₂| + …) × |a⟩.

The chance has the same form as in (2), with a different table in the middle.

> ρ = p₁ × |ψ₁⟩⟨ψ₁| + p₂ × |ψ₂⟩⟨ψ₂| + … ……… (3)

This is the step that makes the table worth having. A mixture has no column, and it has a table like any other state. For the second device the table comes out like this.

> 0.5 × [[1, 0; 0, 0]] + 0.5 × [[0, 0; 0, 1]] = [[0.5, 0; 0, 0.5]]

## Step 4 · What each place in the table says

Put her two devices side by side. The first makes plus every time, and the second makes 0 or 1 at random.

| Device | Table | Chance of 0 along Z | Chance of plus along X |
|---|---|---|---|
| first, always plus | [[0.5, 0.5; 0.5, 0.5]] | 0.5 | 1 |
| second, 0 or 1 at random | [[0.5, 0; 0, 0.5]] | 0.5 | 0.5 |

The diagonal of a table holds the chances of 0 and 1 for the reading along Z, because ⟨0| × ρ × |0⟩ picks out the upper left number and ⟨1| × ρ × |1⟩ picks out the lower right one. The two devices have the same diagonal, so a reading along Z cannot tell them apart.

The other two places hold the relation between the 0 part and the 1 part. In the table of plus they are 0.5, as large as they can be next to that diagonal, and in the table of the second device they are 0. That is the difference between a superposition and a mixture, and you can read it off the table at a glance. The reading along X uses those two places: ⟨+| × ρ × |+⟩ is one half of the sum of all four numbers, which is 1 for the first device and 0.5 for the second.

## Step 5 · Three rules that every such table obeys

1. The trace is 1. By rule 9c the trace of |ψ⟩⟨ψ| is ⟨ψ|ψ⟩, which is 1 for a state, and by rule 9a the trace of (3) is p₁ × 1 + p₂ × 1 + …, which is 1 because the chances add up to 1.
2. It is a mirror table. Laying |ψ⟩⟨ψ| on its side gives |ψ⟩⟨ψ| again by rule 7a, and adding such tables with ordinary numbers in front keeps that.
3. No reading ever gives a chance below 0, because ⟨a| × ρ × |a⟩ is an average of sizes squared.

> Tr(ρ) = 1, ρ† = ρ, and ⟨a| × ρ × |a⟩ ≥ 0 for every |a⟩ ……… (4)

It works the other way round as well. Any table that obeys all three is the density matrix of some device. By rule 10b it can be written as λ₁ × |v₁⟩⟨v₁| + λ₂ × |v₂⟩⟨v₂|. The third rule with |a⟩ = |v₁⟩ says that λ₁ is not below 0, the same goes for λ₂, and by the first rule the two add up to 1. So λ₁ and λ₂ are chances, and a device that makes |v₁⟩ and |v₂⟩ with those chances has this table.

## Step 6 · Two devices with one table

Let's say she builds a third device, which makes plus or minus at random with even odds.

> 0.5 × [[0.5, 0.5; 0.5, 0.5]] + 0.5 × [[0.5, −0.5; −0.5, 0.5]] = [[0.5, 0; 0, 0.5]]

This is the table of the second device. The two devices make entirely different states, and yet by (2) every reading you could ever choose gives the same chances for both, because the chances are worked out from the table alone. So no experiment on the qubits can tell you which of the two devices they came from. The table holds everything that can be found out about a qubit, and how the mixture was made is not part of it.

## Step 7 · From the table to the arrow

The Bloch sphere stores a state as an arrow with three numbers, x, y and z. Each of them compares the two answers of one reading.

> z = chance of 0 − chance of 1, x = chance of plus − chance of minus, and y in the same way along Y ……… (5)

You can read all three off the table ρ = [[p, q; s, u]].

1. The chances of 0 and 1 are p and u, so z = p − u. With p + u = 1 that gives p = (1 + z) ÷ 2 and u = (1 − z) ÷ 2.
2. The chance of plus is one half of p + q + s + u, and the chance of minus is one half of p − q − s + u. The difference is x = q + s.
3. In a mirror table s is the mirror of q, so q + s is twice the ordinary part of q, and that part is x ÷ 2.
4. The same sum along Y gives twice the i part of s, so the i part of s is y ÷ 2, and the i part of q is −y ÷ 2.

> ρ = 0.5 × [[1 + z, x − yi; x + yi, 1 − z]] ……… (6)

For plus, (x, y, z) = (1, 0, 0), and (6) gives 0.5 in all four places. For the second device all three are 0, so there is no arrow, and that is the centre of the ball.

Since (3) adds tables and (6) turns tables into arrows place by place, mixing two states mixes their arrows.

> arrow of a mixture = p₁ × arrow of the first state + p₂ × arrow of the second + … ……… (7)

A device that makes 0 or plus with even odds has the arrow 0.5 × (0, 0, 1) + 0.5 × (1, 0, 0) = (0.5, 0, 0.5). That is the point halfway between the two arrow tips, as lesson 2 says.

## Step 8 · The length of the arrow

How far from the centre is that point? Write r for the length of the arrow. By the rule of Pythagoras, r × r = x × x + y × y + z × z. For the device that makes 0 or plus that is 0.25 + 0.25 = 0.5, so r = √0.5 = 0.7071, the 0.71 of lesson 2.

The length has a second meaning, which you find by asking for the special directions of the table (6).

1. The trace is t = 1.
2. The other number is m = 0.25 × ((1 + z) × (1 − z) − (x − yi) × (x + yi)). By (T3) the last product is x × x + y × y, and the first is 1 − z × z. So m = (1 − r × r) ÷ 4.
3. By (T10), λ = 0.5 ± √(0.25 − (1 − r × r) ÷ 4). Inside the root the two quarters cancel and r × r ÷ 4 is left, and its root is r ÷ 2.

> the two numbers λ of a qubit's table are (1 + r) ÷ 2 and (1 − r) ÷ 2 ……… (8)

By Step 5 neither of them is below 0, so r is never more than 1, and no arrow ever leaves the ball. A pure state |ψ⟩⟨ψ| has the numbers 1 and 0, because it keeps |ψ⟩ and turns its opposite into nothing. That means r = 1, a point on the surface. The other extreme is r = 0, with both numbers one half.

There is a quick test that needs no special directions. Multiply the table by itself and take the trace. By rule 10b that gives λ₁ × λ₁ + λ₂ × λ₂, and with (8) it is ((1 + r) × (1 + r) + (1 − r) × (1 − r)) ÷ 4 = (2 + 2 × r × r) ÷ 4.

> Tr(ρ × ρ) = (1 + r × r) ÷ 2 ……… (9)

This number is called the purity. It is 1 for a pure state and 0.5 at the centre, and for the device that makes 0 or plus it is (1 + 0.5) ÷ 2 = 0.75.

## Step 9 · Half of an entangled pair

The last case of lesson 1 is the qubit your colleague leaves with you while she carries the other one of the pair to another city. The pair is in a pure state with the four numbers [[α; β; γ; δ]] for 00, 01, 10 and 11, where the first digit is yours. You want the table of your half.

1. Let's say she reads her qubit along Z. You are not told the result, and it makes no difference to your chances whether she does it at all, because she could do it after you.
2. If she finds 0, the two numbers that go with her 0 are left for you, α and γ. If she finds 1, they are β and δ. So your qubit is in the column [[α; γ]] or in the column [[β; δ]].
3. These two columns are shorter than 1. The size squared of the first, added up, is the chance that she finds 0, and that of the second is the chance that she finds 1. So the chances p₁ and p₂ of (3) are already inside them.
4. Put both into (3): your table is the first column times its row plus the second column times its row.

> table of your half = [[α; γ]] times its row + [[β; δ]] times its row ……… (10)

For the perfect pair α and δ are 0.7071 and the other two are 0.

> [[0.7071; 0]] × [[0.7071, 0]] + [[0; 0.7071]] × [[0, 0.7071]] = [[0.5, 0; 0, 0.5]]

Your half has the table of her second device, the centre of the ball. The pair is known exactly and your half is as mixed as a qubit can be. For the weaker pair of lesson 5, whose Z readings come out as 00 nine times in ten and as 11 one time in ten, α = √0.9 and δ = √0.1, and your half has the table [[0.9, 0; 0, 0.1]].

When the pair itself has a table of four rows and four columns, the same rule reads as follows. Cut the table into four blocks of two by two, and put the trace of each block in its place. Textbooks call that the partial trace.

## Step 10 · A first look ahead

The two numbers λ of (8) are chances, and they add up to 1. So they have an entropy in the sense of page A4, and part 2 shows that this entropy is the doubt in the state. Everything that can happen to a qubit, from a gate to a loss, becomes an operation on the table ρ in part 3. And formula (6) is used on nearly every page about hardware, where the shrinking of the numbers in the corners is what the time T2 measures.
