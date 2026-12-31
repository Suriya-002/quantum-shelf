---
title: General measurements: a table for every answer, three answers for two states, gentle readings
tools: 12
---

This part puts numbers on lesson 9. It gives every answer of a reading a table of its own, gets more than two answers out of a helper qubit, and finds the best reading that is never wrong about 0 and plus. Then it works out how much a gentle reading learns and how much it damages, and builds one reading that shows the whole arrow. The formulas are numbered on from the eighty-five of parts 1 to 8.

## Step 1 · A table for every answer

Imagine you read a qubit with the table ρ along some direction, and the two answers are |a⟩ and |b⟩. By (2) the first answer has the chance ⟨a| × ρ × |a⟩. Write that in another way.

1. Read the chance as a row times a column, with ⟨a| as the row and ρ × |a⟩ as the column.
2. By rule 9c a row times a column is the trace of the column times the row. So the chance is Tr(ρ × |a⟩⟨a|).
3. By (T9) the two tables may trade places: Tr(|a⟩⟨a| × ρ).
4. Give the table |a⟩⟨a| a name. It belongs to the answer a, so call it A₁, and call the table |b⟩⟨b| of the other answer A₂.

> chance of an answer = Tr(A × ρ), with one table A for each answer ……… (86)

Along Z the two tables are [[1, 0; 0, 0]] and [[0, 0; 0, 1]]. Along X they are [[0.5, 0.5; 0.5, 0.5]] and [[0.5, −0.5; −0.5, 0.5]]. In both cases they add up to I. They have to, because the chances of all answers add up to 1 whatever ρ is.

## Step 2 · A helper gives more answers

Now add a helper qubit in 0, let a gate act on your qubit and the helper together, and read the helper along Z. Part 3 has done most of the work.

1. By (34) the gate leaves K₀ × |ψ⟩ on your side when the helper ends in 0, and K₁ × |ψ⟩ when it ends in 1.
2. The chance of each case is the size squared of the column that is left. For the first case that is the overlap of K₀ × |ψ⟩ with itself.
3. By rule 7a the row that belongs to K₀ × |ψ⟩ is ⟨ψ| × K₀†. So the chance is ⟨ψ| × K₀† × K₀ × |ψ⟩.
4. As in Step 1 this is Tr(K₀† × K₀ × |ψ⟩⟨ψ|), and for a mixture you average over its states. So the table of this answer is K₀† × K₀.

> an answer that leaves K × |ψ⟩ behind has the table A = K† × K ……… (87)

One helper qubit gives two answers, two helpers give four, and you may read your own qubit afterwards as well. So a reading can have as many answers as you like. Three things are true for all of them. Each table is a mirror table, because laying K† × K on its side gives K† × K again by rule 7a. The tables add up to I, by (33). And no table ever gives a chance below 0, because ⟨ψ| × K† × K × |ψ⟩ is the size squared of a column.

## Step 3 · Every such list is a reading

It works the other way round too. Write down any list of tables A₁, A₂, A₃ and so on that has these three properties, and somebody can build the reading.

1. By rule 10b each table of the list is λ₁ × |v₁⟩⟨v₁| + λ₂ × |v₂⟩⟨v₂|. Neither λ is below 0, because λ₁ is the chance that the table gives for |v₁⟩ and λ₂ the one for |v₂⟩. Let K be the table with the same special columns and with √λ₁ and √λ₂ in place of the two numbers. Then K† × K gives the table back.
2. Take enough helper qubits to show the number of the answer, and look for a gate that turns |ψ⟩ ⊗ (helpers in 0) into K₁ × |ψ⟩ ⊗ (helpers show 1) + K₂ × |ψ⟩ ⊗ (helpers show 2) + ….
3. Take two states |ψ⟩ and |φ⟩ and compare overlaps. Before the gate it is ⟨ψ|φ⟩. After it only the terms in which the helpers show the same number meet, and they add up to ⟨ψ| × (K₁† × K₁ + K₂† × K₂ + …) × |φ⟩. The bracket is I, so the overlap is ⟨ψ|φ⟩ again.
4. By rule 7b a gate is something that changes no overlap, so this one is allowed.

> a reading is any list of mirror tables A₁, A₂, … that add up to I and have no number λ below 0 ……… (88)

Textbooks call such a list a POVM. The theorem behind Step 3 goes back to Mark Naimark, who published it in 1940.

## Step 4 · Never wrong about 0 and plus

The referee hands you 0 or plus with even odds. You want three answers, "it was plus", "it was 0" and "I cannot tell", and the first two must never be wrong. What do the three tables look like?

1. "It was plus" must have the chance 0 when the state is 0. So ⟨0| × A₁ × |0⟩ = 0, which says that the upper left number of A₁ is 0.
2. Then the corners of A₁ are 0 as well. By rule 10a its two numbers λ multiply to m = 0 × u − (size squared of the corner), and if the corner were not 0, m would be below 0 and one λ with it.
3. So A₁ has only its lower right number. Call that c, and A₁ = c × |1⟩⟨1|.
4. In the same way "it was 0" must have the chance 0 when the state is plus, so A₂ = c × |−⟩⟨−|. It gets the same c because the two states come equally often.
5. The third table is what is missing to I: A₃ = I − c × (|1⟩⟨1| + |−⟩⟨−|). None of its numbers λ may be below 0, and that limits c.
6. The bracket is [[0, 0; 0, 1]] + [[0.5, −0.5; −0.5, 0.5]] = [[0.5, −0.5; −0.5, 1.5]]. It has t = 2 and m = 0.5 × 1.5 − 0.5 × 0.5 = 0.5, so by (T10) its numbers are 1 ± √(1 − 0.5), which is 1.7071 and 0.2929.
7. So the numbers of A₃ are 1 − c × 1.7071 and 1 − c × 0.2929. The first one reaches 0 at c = 1 ÷ 1.7071 = 0.5858, and that is the largest c you can take.

Now read off the chances. If the state is plus, the answer "it was plus" comes with the chance 0.5858 × size squared of ⟨1|+⟩ = 0.5858 × 0.5 = 0.2929, the answer "it was 0" never comes, and "I cannot tell" has the rest, 0.7071. If the state is 0 it is the same the other way round.

> 0 or plus, never wrong: certain with the chance 0.2929, no answer with the chance 0.7071 ……… (89)

## Step 5 · Any two states

The number 0.7071 looks familiar, because it is the overlap of 0 and plus. That holds in general. Let two equally likely states have an overlap of the size s. Their two opposites have an overlap of the same size.

1. Add the tables of the two opposites and call the sum G. Each has the trace 1, so t = 2 and λ₁ + λ₂ = 2.
2. Multiply G by itself and take the trace. The two tables times themselves give 1 + 1, and the two mixed products give s × s each. So λ₁ × λ₁ + λ₂ × λ₂ = 2 + 2 × s × s.
3. The square of the sum, (λ₁ + λ₂) × (λ₁ + λ₂) = 4, is λ₁ × λ₁ + λ₂ × λ₂ + 2 × m. So 2 × m = 4 − 2 − 2 × s × s, and m = 1 − s × s.
4. By (T10), λ = 1 ± √(1 − 1 + s × s) = 1 ± s.
5. The largest c is therefore 1 ÷ (1 + s).
6. A certain answer comes with the chance c × (size squared of the overlap of one state with the opposite of the other), and that size squared is 1 − s × s.
7. Since 1 − s × s = (1 − s) × (1 + s), the bracket 1 + s cancels.

> two equally likely states with overlap s, never wrong: certain with the chance 1 − s, no answer with the chance s ……… (90)

Ivanovic, Dieks and Peres found this in 1987 and 1988, together with the proof that no reading does better. Here are the three ways to play the game with 0 and plus next to each other.

| Reading | Names the right state | Names the wrong state | No answer |
|---|---|---|---|
| the best one that always answers, by (39) | 0.854 | 0.146 | 0 |
| along Z, trusting only the answer 1 | 0.25 | 0 | 0.75 |
| three answers, by (89) | 0.293 | 0 | 0.707 |

## Step 6 · How the helper does it

You can also watch the qubit itself. Write both states with the two columns of Step 2 of part 8, |v₁⟩ halfway between 0 and plus and its opposite |v₂⟩.

1. |0⟩ = 0.9239 × |v₁⟩ + 0.3827 × |v₂⟩ and |+⟩ = 0.9239 × |v₁⟩ − 0.3827 × |v₂⟩. The first part is the same in both. Only the sign of the second part tells them apart.
2. Let the helper do this: in the good case K₁ it cuts the common part down to the size of the other one. It multiplies |v₁⟩ by 0.3827 ÷ 0.9239 = 0.4142 and leaves |v₂⟩ alone.
3. What is left is 0.3827 × (|v₁⟩ + |v₂⟩) or 0.3827 × (|v₁⟩ − |v₂⟩). Those two are opposites, so an ordinary reading tells them apart every time.
4. The size squared of what is left is 2 × 0.3827 × 0.3827 = 0.2929, and that is the chance of the good case.
5. In the bad case K₂ the rest of the common part comes through, √(1 − 0.4142 × 0.4142) = 0.9102 of |v₁⟩, and nothing of |v₂⟩. Both states have then become the same state |v₁⟩.

::: story 46
0 stick 3 40 41 40 p dash
0 stick 22 40 22 5 p dash
0-1 stick 22 40 35.78 6.74 y
0-1 stick 22 40 8.22 6.74 l
0-1 word ~37.4 2.8 0
0-1 word ~6.6 2.8 plus
0 sum 0.9239 × |v₁⟩ + 0.3827 × |v₂⟩ and 0.9239 × |v₁⟩ − 0.3827 × |v₂⟩
0 says The two states drawn as columns. Upward goes the part along the state halfway between them, and sideways goes the rest.
1 bar 47 0 39.8 | what both share | 0.9239 k 0.9239
1.1 bar 47 11.4 39.8 | what tells them apart | 0.3827 y 0.3827
1 sum 0.9239 upward in both, 0.3827 to the right or to the left
1 says Most of each state goes upward, and that part is the same in both. Only the small part to the side tells them apart.
2-2 stick 22 40 22 9.73 r thick
2-2 card ~22 1 both
2 bar 47 22.8 39.8 | bad case, no answer | 0.7071 r 0.7071
2 sum √(1 − 0.4142 × 0.4142) = 0.9102 of the common part and nothing else
2 says In the bad case only a piece of the common part comes through. Both states have become the same one, and nothing is left to tell apart.
3 stick 22 40 35.78 26.22 y
3 stick 22 40 8.22 26.22 l
3 word ~37.6 22.4 0
3 word ~6.4 22.4 plus
3 sum 0.9239 × 0.4142 = 0.3827
3 says In the good case the common part is cut down to the size of the other one. The two states now stand at a right angle, so they are opposites.
4 bar 47 34.2 39.8 | good case, certain | 0.2929 g 0.2929
4 sum 2 × 0.3827 × 0.3827 = 0.2929
4 note A right angle
4 says An ordinary reading tells opposites apart every time. The price is that the good case comes up only 29 times in 100.
cap Two states with the overlap 0.7071 stand at half a right angle. The helper cuts away what they have in common until the angle is a right one.
:::

So when the reading says that it cannot tell, the difference between the two states is gone for good, and trying again on the same qubit does not help. This is the filter of Step 4 of part 5 once more. There it cut a weak pair down to a perfect one, and here it cuts two overlapping states down to two opposites.

## Step 7 · Gentle readings

Let the helper learn only a little about 0 and 1. The strength of the reading is a number g from 0 to 1.

> K₀ = [[√((1 + g) ÷ 2), 0; 0, √((1 − g) ÷ 2)]] and K₁ = [[√((1 − g) ÷ 2), 0; 0, √((1 + g) ÷ 2)]]

1. By (87) the answer 0 has the table [[(1 + g) ÷ 2, 0; 0, (1 − g) ÷ 2]]. If the qubit is in 0, the answer 0 comes with the chance (1 + g) ÷ 2, and if it is in 1, the answer 1 comes with that chance. So the hint is right with the chance (1 + g) ÷ 2.
2. For the damage, add up both cases, K₀ × ρ × K₀† + K₁ × ρ × K₁†. The upper left number of ρ is multiplied by (1 + g) ÷ 2 + (1 − g) ÷ 2 = 1, and so is the lower right one. The diagonal stays.
3. A corner is multiplied by √((1 + g) ÷ 2) × √((1 − g) ÷ 2) in each of the two cases. The product under the root is (1 − g × g) ÷ 4, so the root is √(1 − g × g) ÷ 2, and two of them make √(1 − g × g).

> gentle reading of strength g: right with the chance (1 + g) ÷ 2, and the corners shrink to √(1 − g × g) of their size ……… (91)

| g | Hint is right | Corners that are left |
|---|---|---|
| 0 | 0.5 | 1 |
| 0.2 | 0.6 | 0.980 |
| 0.6 | 0.8 | 0.8 |
| 0.8 | 0.9 | 0.6 |
| 1 | 1 | 0 |

Take g and the share of the corners that is left, square both, and add. The sum is always 1. So whatever you gain on one side you pay for on the other, and at g = 1 you are back at an ordinary reading, which wipes the corners out.

Many gentle readings in a row add up to a strong one. With g = 0.2 a single hint is right 6 times in 10. After 25 of them the majority is right with the chance 0.846, and the corners have shrunk 25 times, to 0.98^25 = 0.60 of their size.

## Step 8 · Real detectors

A detector that looks for a photon has two answers as well, a click and silence. Let 1 stand for a photon and 0 for none, and let the detector catch a photon with the chance η (the letter is called eta).

> click: A₁ = [[0, 0; 0, η]], silence: A₂ = [[1, 0; 0, 1 − η]] ……… (92)

They add up to I. For η = 1 they are the tables of an ordinary reading along Z. For η = 0.9 a photon stays unnoticed one time in ten, and the silent table has 0.1 where an ordinary one has 0. A chip that sometimes reports the wrong bit is described in the same way. If it reads a 0 correctly 98 times in 100 and a 1 correctly 95 times in 100, its tables are [[0.98, 0; 0, 0.05]] and [[0.02, 0; 0, 0.95]].

## Step 9 · One reading that shows the whole arrow

Take four directions that point from the centre of the ball to the corners of a pyramid with four equal faces.

> d₁ = (0, 0, 1), d₂ = (0.9428, 0, −0.3333), d₃ = (−0.4714, 0.8165, −0.3333), d₄ = (−0.4714, −0.8165, −0.3333)

Each one is an arrow of length 1, and so it belongs to a pure state. Give each answer one half of the table of that state.

1. By (6) such a table is 0.5 × I plus a part that is built from the arrow. The four arrows add up to nothing, so the four halves add up to 4 × 0.5 × 0.5 × I = I. By (88) this is a reading.
2. The chance of an answer is one half of the chance that the qubit passes the test for that direction. By (43) that test is passed with the chance (1 + shadow) ÷ 2, where the shadow is that of the qubit's arrow on the direction.

> four answers at the corners of a pyramid: chance of each = (1 + shadow of the arrow on its direction) ÷ 4 ……… (93)

Now turn (93) around and get the arrow from the four chances.

1. The first direction points straight up, so its shadow is z, and z = 4 × p₁ − 1.
2. The second one has the shadow 0.9428 × x − 0.3333 × z = 4 × p₂ − 1, and since you know z by now, this gives you x.
3. The last two differ only in the sign of y, so 2 × 0.8165 × y = 4 × p₃ − 4 × p₄, and this gives you y.

So one and the same reading, repeated on many copies, tells you the whole table of the state. Worked example 5 does it with counts.

## Step 10 · A first look ahead

More answers do not carry more information. Holevo's bound (71) was proved for anything that can happen to the qubit, so it covers a reading with a thousand answers too. Part 11 uses (86) for two qubits at a time, where one table can prove that a pair is entangled. On the error correction shelf the helper qubits come back in every circuit, because they are what asks a code which error has happened.
