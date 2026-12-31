---
title: Sending information: no cloning, Holevo's bound, dense coding, teleportation, compression and capacities
tools: 12
---

This part puts numbers on lesson 7. It proves in three lines that an unknown state cannot be copied, finds the cap on the bits that a qubit can deliver, follows superdense coding and teleportation number by number, squeezes a long run of qubits, and ends with what a noisy quantum line can carry. The formulas are numbered on from the sixty-nine of parts 1 to 6.

## Step 1 · No machine copies an unknown state

Imagine someone sells you a copying machine. You put in a qubit in a state |ψ⟩ that nobody has told you, together with a blank qubit in 0, and out come two qubits, both in |ψ⟩. By Step 8 of part 3 anything a machine does is a gate U on the qubits and some environment, and to keep the lines short let the environment be part of the blank.

1. The machine works for every state, so it works for two states |ψ⟩ and |φ⟩ (phi): U turns |ψ⟩ ⊗ |0⟩ into |ψ⟩ ⊗ |ψ⟩ and |φ⟩ ⊗ |0⟩ into |φ⟩ ⊗ |φ⟩.
2. By rule 7b a gate changes no overlap. Before the gate the overlap of the two inputs is ⟨ψ|φ⟩ × ⟨0|0⟩ = ⟨ψ|φ⟩, by rule 11b. Afterwards it is ⟨ψ|φ⟩ × ⟨ψ|φ⟩.
3. Call the overlap s. Then s = s × s, and the only numbers with that property are 0 and 1.

> a machine can copy two states only if their overlap is 0 or 1 ……… (70)

Overlap 1 means that the two are the same state, and overlap 0 means that they are opposites. So a machine can copy 0 and 1, as every computer does, but it cannot copy both 0 and plus, whose overlap is 0.7071. If the machine leaves something different behind in its environment for each state, line 2 only gets worse, because that adds a further factor that is at most 1.

## Step 2 · Holevo's bound

You send your friend a message by choosing among qubit states: |ψ₁⟩ or any table ρ₁ with chance p₁, ρ₂ with chance p₂, and so on. He reads each qubit in the best way he can think of. How many bits per qubit can he get? Use the note of part 2 again, a label N that records your choice.

1. Label and qubit together have the table p₁ × (label 1 with ρ₁) + p₂ × (label 2 with ρ₂) + …. Its numbers λ are the numbers of ρ₁ times p₁, the numbers of ρ₂ times p₂, and so on.
2. The entropy of such a list splits as in the chain rule of page A4: S(N, qubit) = H(p) + p₁ × S(ρ₁) + p₂ × S(ρ₂) + ….
3. The label alone has the entropy H(p), and the qubit alone has the average table ρ = p₁ × ρ₁ + p₂ × ρ₂ + ….
4. By (17), I(N ; qubit) = H(p) + S(ρ) − S(N, qubit) = S(ρ) − p₁ × S(ρ₁) − p₂ × S(ρ₂) − ….
5. His reading is something that happens to the qubit, and the answer is all he keeps. By (64), used with mutual information as a relative entropy, that cannot raise what he shares with the label.

> bits he can learn ≤ χ = S(ρ) − p₁ × S(ρ₁) − p₂ × S(ρ₂) − … ……… (71)

(The letter is called chi.) When the states you send are pure, the entropies that are subtracted are 0 and χ = S(ρ). And since no qubit has more than one bit of entropy, χ is never more than 1. That is the statement of lesson 7: one qubit delivers at most one bit.

For the device that sends 0 or plus, χ = 0.601 bits, although its choice is a full bit.

## Step 3 · What a reading in fact gets

How close can your friend come to 0.601? His best reading for telling 0 from plus is the one from the referee's game in part 4.

1. If you sent 0, it gives the first answer with chance 0.85355. If you sent plus, it gives the second answer with chance 0.85355.
2. So the two of you have a bit flip line of page A4, on which a bit is flipped with chance 0.14645.
3. With even odds such a line carries 1 − h(0.14645) = 1 − 0.601 = 0.399 bits.

> 0 or plus: the device knows 1 bit, the qubit holds 0.601, and one reading delivers 0.399 ……… (72)

For two pure states with even odds no reading of single qubits does better than this one. The gap up to 0.601 can be closed only by reading long blocks of qubits together.

::: scene funnel

## Step 4 · Two bits with one qubit

Now let the two of you share a perfect pair beforehand. You want to send two bits, and you do it by acting on your half with one of four gates.

| Your two bits | Your gate | The pair afterwards |
|---|---|---|
| 00 | nothing | [[0.7071; 0; 0; 0.7071]] |
| 01 | X | [[0; 0.7071; 0.7071; 0]] |
| 10 | Z | [[0.7071; 0; 0; −0.7071]] |
| 11 | X, then Z | [[0; 0.7071; −0.7071; 0]] |

1. X on the first qubit exchanges the numbers of 00 and 10, and those of 01 and 11. Z on it turns the sign of the numbers of 10 and 11 over.
2. Take the overlap of any two of the four columns. It is 0 each time, either because their numbers stand in different places or because one product is 0.5 and the other is −0.5.
3. You send your half to your friend. He holds both qubits now, and since the four states are opposites of each other, one reading tells him which one it is.

> a perfect pair and one sent qubit carry two bits ……… (73)

Holevo's bound is not broken. Your friend reads two qubits, and two qubits may deliver two bits. The first of them reached him earlier, when the pair was handed out.

## Step 5 · Teleportation, number by number

You hold a qubit [[α; β]] in a state that you do not know, and the two of you share a perfect pair. You want him to have that state, and you have only a phone. Write the three qubits in the order: the one to send, your half, his half.

1. The perfect pair is 0.7071 × (00 + 11). Together with the first qubit that makes 0.7071 × (α × 000 + α × 011 + β × 100 + β × 111).
2. You make a joint reading of your two qubits that asks which of the four pair states of Step 4 they are in. Write the four states as pairs: 00 + 11 (call it state 1), 01 + 10 (state 2), 00 − 11 (state 3) and 01 − 10 (state 4), each with 0.7071 in front.
3. Then 00 is 0.7071 × (state 1 + state 3), and 11 is 0.7071 × (state 1 − state 3). In the same way 01 is 0.7071 × (state 2 + state 4), and 10 is 0.7071 × (state 2 − state 4).
4. Put these into line 1 and sort by your two qubits. The factor in front becomes 0.7071 × 0.7071 = 0.5.

| Your result | Chance | His qubit | What he does |
|---|---|---|---|
| state 1 | 1/4 | [[α; β]] | nothing |
| state 2 | 1/4 | [[β; α]] | X |
| state 3 | 1/4 | [[α; −β]] | Z |
| state 4 | 1/4 | [[−β; α]] | X, then Z |

> one perfect pair and two bits on the phone move one qubit ……… (74)

Check the last line of the table. X turns [[−β; α]] into [[α; −β]], and Z turns that into [[α; β]].

Two things are worth a look. Before you phone him, his qubit is one of the four with even odds, and the average of their tables is [[0.5, 0; 0, 0.5]] whatever α and β are, so he can learn nothing until your message arrives. And your own two qubits end in one of the four pair states, which holds no trace of α and β. The state has moved, and no copy was made.

## Step 6 · Squeezing a run of qubits

A source sends you qubits, each of them 0 or plus with even odds, and you want to store 1,000 of them in as few qubits as you can. By now you know the table of one of them, [[0.75, 0.25; 0.25, 0.25]], with the numbers 0.85355 and 0.14645 and its two special states |v₁⟩ and |v₂⟩.

1. The table of the whole run is the table of one qubit next to itself, a thousand times. Its special columns are all the patterns of |v₁⟩ and |v₂⟩, and the number λ of a pattern is the product of the thousand numbers.
2. So the run behaves like 1,000 flips of a coin that shows |v₂⟩ with chance 0.14645. By what page A4 found about long blocks, nearly all of the weight lies on patterns with about 146 of them.
3. Page A4 also counted such patterns. The number of patterns with at most a share g of the second kind is at most 2^(1,000 × h(g)), and h(0.14645) = 0.601.
4. Keep only the space of those patterns, and number them. About 2^601 patterns need 601 qubits.

> a long run can be stored in S(ρ) qubits per emitted qubit, and in no fewer ……… (75)

As on page A4, a real block needs a little room above the average. If you keep all patterns with at most 180 of the second kind, the chance that a run falls outside is 0.0015, and you need 1,000 × h(0.18) = 680 qubits. For blocks of 10,000 qubits, keeping up to 1,600 leaves out only 0.00007 and needs 10,000 × h(0.16), about 0.634 per qubit, and the number goes down toward 0.601 as the blocks grow. That it cannot go below S(ρ) follows from Holevo's bound: long blocks deliver χ = 0.601 bits per emitted qubit, and fewer stored qubits could not hold that.

## Step 7 · How many qubits a noisy line carries

Send one half of a perfect pair down a channel, and look at what the pair is worth afterwards. The receiver holds B and you hold A. Part 5 had the yield S(B) − S(A, B) for turning noisy pairs into perfect ones, and with perfect pairs and a phone you can teleport qubits. A code can do the same without the phone, and that gives a lower limit for every channel.

> qubits per use ≥ S(B) − S(A, B), for the pair after the channel ……… (76)

Try it on the fibre that loses a photon with chance e, where the receiver sees which ones are missing.

1. With chance 1 − e the pair arrives whole. Then B alone has the entropy 1, and the pair has 0.
2. With chance e the receiver gets a blank. Then B alone has the entropy 0, and the pair has 1, which is the entropy of your lonely half.
3. Whether it was lost is itself a source with the entropy h(e), and it adds the same amount to both S(B) and S(A, B). It cancels.
4. What is left is (1 − e) × 1 − e × 1.

> loss line: 1 − e bits per photon, and 1 − 2 × e qubits per photon as long as e is at most one half ……… (77)

With e = 0.25 that is 0.75 bits and 0.5 qubits, the numbers of lesson 7. With e = 0.5 it is 0 qubits, and there is a second way to see that this has to be so. The lost half of the photons could go to a second receiver, who would then be in exactly the same position as the first. If one of them could rebuild your state, both could, and (70) forbids that.

::: scene fibre

For the phase flip channel with the chance f, the pair ends in one of two opposite pair states with the chances 1 − f and f, so S(A, B) = h(f), and B alone still has the entropy 1.

> phase flip channel: 1 − h(f) qubits per use, and 1 bit per use ……… (78)

It carries a full bit because 0 and 1 pass unharmed.

## Step 8 · The depolarizing channel, and an open question

The pair after the depolarizing channel is the noisy pair, with the four numbers 1 − 3 × q ÷ 4 and three times q ÷ 4. For q = 0.2 that was S(A, B) = 0.848 bits.

| What you send | Per use, for q = 0.2 | Why |
|---|---|---|
| bits | 0.531 | with 0 and 1 it is a bit flip line with the flip chance q ÷ 2 = 0.1 |
| bits, with perfect pairs shared beforehand | 1.152 | 2 − S(A, B), dense coding with noise |
| qubits | at least 0.152 | 1 − S(A, B), by (76) |

For the first two lines these are the exact capacities, by theorems of Christopher King from 2003 and of Charles Bennett, Peter Shor, John Smolin and Ashish Thapliyal from 2002. The third line is only a lower limit. The exact number would be the limit of (76) over more and more uses of the channel taken together, and codes that work on several uses at once are known to beat 1 − S(A, B) when the noise is strong. So the capacity of the simplest noise model for qubits is still an open problem.

> capacity for qubits = the best value of S(B) − S(A, B) per use, over blocks of any length ……… (79)

Page A4 needed no such limit. There the best choice for one use of a line was also the best for many.

## Step 9 · A first look ahead

A code that carries qubits through noise has to exist, by (76), and the error correction shelf builds such codes one after another. The five parts that are left on this page add the tools that those codes, the secret keys and the laboratories need. They find a partner for every mixed state, readings with more than two answers, the rule that entanglement cannot be handed around, short tests that prove entanglement, and the doubt that counts when everything hangs on one guess.
