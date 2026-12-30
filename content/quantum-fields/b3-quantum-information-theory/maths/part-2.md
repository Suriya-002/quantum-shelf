---
title: The entropy of a quantum state, and what two systems share
tools: 12
---

This part puts numbers on lesson 2. It finds the entropy of a qubit from the length of its arrow, explains why a device that chooses between 0 and plus fills a qubit with only 0.601 bits, and then follows the three quantities that are built from the entropy, which are mutual information, relative entropy and strong subadditivity. The formulas are numbered on from the ten of part 1.

## Step 1 · The doubt that one reading leaves

Imagine your colleague hands you a qubit whose arrow you know, and you may choose the direction of your reading. How unsure are you of the answer before you read?

1. Along Z the chance of 0 is (1 + z) ÷ 2, by (6). The number z is the shadow that the arrow throws on the Z direction, which is how far along that direction its tip lies.
2. No direction is special. You can turn the whole ball until the direction you chose points up, and the same line holds with the shadow on your direction in place of z. Call that shadow c.
3. The two answers then have the chances (1 + c) ÷ 2 and (1 − c) ÷ 2, and by (T12) the doubt about the answer is the entropy of those two chances.

> doubt left by a reading = h((1 + c) ÷ 2), where c is the shadow of the arrow on the direction of the reading ……… (11)

Take the device that makes 0 or plus. Its arrow is (0.5, 0, 0.5), so along Z the shadow is 0.5, the chance of 0 is 0.75, and the doubt is h(0.75) = 0.811 bits.

## Step 2 · The best reading gives the entropy

By rule 12a the doubt is largest when the two chances are even, and it falls the further they move apart. So the best reading is the one with the longest shadow. A shadow is never longer than the arrow, and it is as long as the arrow when you read along the arrow itself. That sets c = r.

> S(ρ) = h((1 + r) ÷ 2) ……… (12)

This is the von Neumann entropy of a qubit, the doubt that is left when you choose the best reading there is. Only the length of the arrow comes into it, as lesson 2 said. For the device that makes 0 or plus, r = 0.7071 and (1 + 0.7071) ÷ 2 = 0.85355, and Tool 12 has h(0.85355) = 0.601 bits.

::: scene turning

By (8) the two chances in (12) are the two numbers λ of the table. So the entropy can be read off the table without any arrow, and that form also works for a pair of qubits or for anything larger, where the table has more numbers λ and no ball to draw.

> S(ρ) = λ₁ × log₂(1 ÷ λ₁) + λ₂ × log₂(1 ÷ λ₂) + … ……… (13)

It is formula (7) of page A4 with the numbers λ as the chances. Textbooks write it as −Tr(ρ log ρ).

## Step 3 · The entropy of a few devices

| Device | r | S in bits |
|---|---|---|
| plus every time | 1 | 0 |
| 0 nine times in ten, 1 one time in ten | 0.8 | 0.469 |
| 0 or plus, even odds | 0.7071 | 0.601 |
| 0 three times in four, 1 one time in four | 0.5 | 0.811 |
| 0 or 1, even odds | 0 | 1 |

The first line is the reason for choosing the best reading. If you read plus along Z you get a random answer, and yet nothing about the state is unknown, so its entropy has to be 0. The last line is the largest entropy a qubit can have, one bit, because no reading of a qubit has more than two answers.

## Step 4 · Both halves of a pure pair have the same entropy

You and your colleague share a pair in a pure state with the four numbers [[α; β; γ; δ]]. By (10) you know the table of your half. How does its entropy compare with hers? Take ordinary numbers without an i, which keeps the lines short.

1. Your table by (10) has α × α + β × β and γ × γ + δ × δ on the diagonal, and α × γ + β × δ in both corners.
2. The number m of (T10) is the product of the diagonal minus the product of the corners: m = (α × α + β × β) × (γ × γ + δ × δ) − (α × γ + β × δ) × (α × γ + β × δ).
3. Multiply everything out. The products with α, α, γ, γ and with β, β, δ, δ appear once with a plus sign and once with a minus sign, so they cancel.
4. What is left is α × α × δ × δ + β × β × γ × γ − 2 × α × β × γ × δ, and that is (α × δ − β × γ) × (α × δ − β × γ).
5. For her half, β and γ trade places. The result of line 4 does not change.
6. Both tables have the trace 1 and the same m, so by (T10) they have the same two numbers λ, and by (13) the same entropy.

> S(your half) = S(her half), for a pair in a pure state ……… (14)

The same holds for pure states of systems of any size, and worked example 4 of part 1 is a case with numbers.

## Step 5 · What a device knows and what a qubit holds

Her device that makes 0 or plus tosses a fair coin on every run, so the device knows one full bit. The qubit holds only 0.601 bits. Step 4 explains why a qubit can hold less than its device knows and never more.

Let's say the device makes |ψ₁⟩ with chance p₁ and |ψ₂⟩ with chance p₂, and imagine that it keeps a note of its choice in a second qubit, 0 for the first state and 1 for the second. Imagine further that qubit and note together are in one pure state, the first pair with √p₁ in front of it plus the second pair with √p₂ in front of it.

1. For anyone who has only the qubit, nothing has changed. If the note is read along Z, the qubit is |ψ₁⟩ with chance p₁ and |ψ₂⟩ with chance p₂, which is what the device does.
2. The two together are pure, so by (14) the entropy of the qubit is the entropy of the note.
3. A reading of the note along Z gives 0 with chance p₁, so it leaves the doubt h(p₁).
4. By Step 2 the entropy is the doubt of the best reading, and the reading along Z cannot be better than the best one. So the entropy of the note is at most h(p₁).

> S(ρ) ≤ h(p₁), for a device that chooses between two pure states with the chances p₁ and p₂ ……… (15)

The two are equal when |ψ₁⟩ and |ψ₂⟩ are opposites, because then the note's table has nothing in its corners and Z is its best reading. The more the two states overlap, the less of the choice ends up in the qubit, and if they are the same state nothing does.

## Step 6 · Two systems: the pair, its halves, and what they share

A pair of qubits has a table with four rows, and its entropy comes from its four numbers λ by (13). If the two qubits have nothing to do with each other, those four numbers are the products of the numbers of the two halves, and since the log of a product is a sum of logs, the entropies add. That is formula (6) of page A4 again.

> S(A, B) = S(A) + S(B), for two separate systems ……… (16)

When they are linked, the bookkeeping is the one from the two towns.

> I(A ; B) = S(A) + S(B) − S(A, B) ……… (17)

> S(A given B) = S(A, B) − S(B) ……… (18)

Put two pairs next to each other. In the first, you and your friend hold the cards of lesson 5, the same random letter in both envelopes, 0 or 1 with even odds. In the second you hold a perfect pair of qubits.

| | S(A) | S(B) | S(A, B) | I(A ; B) | S(A given B) |
|---|---|---|---|---|---|
| two cards with the same letter | 1 | 1 | 1 | 1 | 0 |
| a perfect pair of qubits | 1 | 1 | 0 | 2 | −1 |

For the cards the pair has two equally likely cases, 00 and 11, so S(A, B) = 1. The perfect pair is one pure state, so S(A, B) = 0, although each half alone has the full bit. That gives the 2 shared bits of lesson 2, and it makes S(A given B) come out below zero. On page A4 that was impossible, because a conditional entropy was an average of entropies. A value below zero is a sure sign that the two systems are entangled, and part 7 finds out what the number is good for.

## Step 7 · Relative entropy, the cost of a wrong belief

You believe that her device makes the state σ (the letter is called sigma), and in fact it makes ρ. On page A4 the cost of a wrong belief was the average cost with the planned chances minus the entropy. The same idea works here.

1. Your belief σ has two special directions with the numbers μ₁ and μ₂ (the letter is called mu). If you were right, a reading along those directions would give its two answers with the chances μ₁ and μ₂, so you plan to spend log₂(1 ÷ μ₁) on the first answer and log₂(1 ÷ μ₂) on the second.
2. In fact the qubits are in the state ρ, and that reading gives its answers with other chances, p₁ and p₂, by (2). So you spend p₁ × log₂(1 ÷ μ₁) + p₂ × log₂(1 ÷ μ₂) on average.
3. Someone who knew the state would need only S(ρ).

> S(ρ ‖ σ) = p₁ × log₂(1 ÷ μ₁) + p₂ × log₂(1 ÷ μ₂) − S(ρ) ……… (19)

Let's say you believe the device makes plus nine times in ten and minus one time in ten, and in fact it makes 0 every time. A reading of 0 along X gives plus and minus with even odds, so p₁ = p₂ = 0.5. The planned costs are log₂(1 ÷ 0.9) = 0.152 and log₂ 10 = 3.322, and S(ρ) = 0. So S(ρ ‖ σ) = 0.5 × 0.152 + 0.5 × 3.322 − 0 = 1.737 bits.

The result is never below 0, and the reason has two parts that you already have. Write H(p) for the entropy of the two chances p₁ and p₂, and split (19) into two brackets.

1. S(ρ ‖ σ) = (p₁ × log₂(1 ÷ μ₁) + p₂ × log₂(1 ÷ μ₂) − H(p)) + (H(p) − S(ρ)).
2. The first bracket is the relative entropy of page A4 between the chances p and the planned chances μ. By rule 12b it is not below 0.
3. The second bracket compares the doubt of one particular reading with the doubt of the best reading. By Step 2 it is not below 0 either.

> S(ρ ‖ σ) ≥ 0, and it is 0 only when σ is the same as ρ ……… (20)

What does the number tell you in practice? Lesson 2 called it the speed at which evidence against your belief piles up. If you test n qubits and set up the best joint reading, the chance that you still hold on to the wrong belief falls about as fast as 2^(−n × S(ρ ‖ σ)). That statement was proved in two steps, in 1991 and 2000, and it is called the quantum Stein lemma. This page uses it without going through the proof.

One consequence costs nothing extra. If σ is the state in which A and B have nothing to do with each other, with the same halves as the real pair, then (19) turns into S(A) + S(B) − S(A, B), because the logs of products split into sums. So the mutual information is a relative entropy, and by (20) it cannot be below 0.

> S(A, B) ≤ S(A) + S(B) ……… (21)

## Step 8 · Strong subadditivity

Lesson 2 said that looking at more cannot leave you knowing less. With three systems A, B and C, this is the statement in terms of (17).

> I(A ; B and C) ≥ I(A ; B) ……… (22)

Books often print it with entropies only. To get there, write both sides out.

1. The left side is S(A) + S(B, C) − S(A, B, C).
2. The right side is S(A) + S(B) − S(A, B).
3. Subtract the right side from the left. S(A) cancels, and S(B, C) − S(A, B, C) − S(B) + S(A, B) is left, which must not be below 0.

> S(A, B) + S(B, C) ≥ S(A, B, C) + S(B) ……… (23)

For ordinary chances (23) is the statement that a conditional entropy never goes up when you learn more, and page A4 proved it with Gibbs' inequality. For qubits that proof breaks down, because the special directions of the four tables do not fit together. Elliott Lieb and Mary Beth Ruskai found the proof in 1973, and it is long, so this page uses the result and checks it on two cases.

Take three qubits in the state GHZ, which is 000 and 111 with 0.7071 in front of each. Any one qubit has the entropy 1. Any two of them are 00 or 11 with even odds, which has the entropy 1. All three together are pure, which has the entropy 0. Then I(A ; B) = 1 + 1 − 1 = 1 and I(A ; B and C) = 1 + 1 − 0 = 2, so (22) holds with room to spare. Worked example 5 does the same for the state W.

## Step 9 · A first look ahead

Everything on the rest of this page is made of these pieces. The entropy of one half of a pure pair is the amount of entanglement, in part 5. The relative entropy never grows when something happens to both states, and parts 4 and 6 use rules of that kind. The gap between what a device knows and what a qubit holds becomes Holevo's bound in part 7, and the minus sign in the last table becomes the number of qubits that a noisy channel can carry.
