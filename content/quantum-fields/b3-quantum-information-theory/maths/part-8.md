---
title: Purification and the Schmidt form: a partner for every table, one list for every pair
tools: 12
---

This part puts numbers on lesson 8. It finds a partner for any table, shows that any two partners for the same table differ only by a gate, and brings every pure pair down to one short list of numbers. Then it works out what happens on your side when the partner is read. The formulas are numbered on from the seventy-nine of parts 1 to 7.

## Step 1 · Give the table a partner

Imagine your colleague hands you a qubit with the table ρ, and you want to see it as one half of a pair. By rule 10b the table is λ₁ × |v₁⟩⟨v₁| + λ₂ × |v₂⟩⟨v₂|, with two opposite columns |v₁⟩ and |v₂⟩ and two numbers that add up to 1. Take a second qubit, the partner, and let it carry a 0 for the first column and a 1 for the second.

> a pair with the half ρ: √λ₁ × |v₁⟩ ⊗ |0⟩ + √λ₂ × |v₂⟩ ⊗ |1⟩ ……… (80)

Check that your half of this pair has the table ρ.

1. By (T11) the numbers that stand next to a 0 on the partner are √λ₁ times the two numbers of |v₁⟩, and those next to a 1 are √λ₂ times the two numbers of |v₂⟩.
2. By (10) your table is the first of these columns times its row plus the second one times its row.
3. In the first term the root meets itself, √λ₁ × √λ₁ = λ₁, so it is λ₁ × |v₁⟩⟨v₁|. In the same way the second term is λ₂ × |v₂⟩⟨v₂|.
4. The sum of the two is ρ.

The pair has the length 1, because the sizes squared of its four numbers add up to λ₁ + λ₂ = 1. So it is a pure state. Textbooks call it a purification of ρ.

## Step 2 · A partner for the device that makes 0 or plus

Take the table [[0.75, 0.25; 0.25, 0.25]] of lesson 2. Tool 10 found its two numbers, 0.85355 and 0.14645. The special columns are still missing.

1. Write the first special column as [[e; f]]. The upper line of the table acting on it says 0.75 × e + 0.25 × f = 0.85355 × e.
2. Take 0.75 × e over to the other side: 0.25 × f = 0.10355 × e, so f = 0.4142 × e.
3. The length has to be 1, so e × e + f × f = e × e × (1 + 0.17157) = 1. That gives e × e = 0.85355, and f × f is the rest, 0.14645.
4. So e = √0.85355 = 0.9239 and f = √0.14645 = 0.3827. The special column is |v₁⟩ = [[0.9239; 0.3827]], the state halfway between 0 and plus, and its opposite is |v₂⟩ = [[0.3827; −0.9239]].
5. For this table e and f happen to be the roots √λ₁ and √λ₂ themselves, which makes (80) quick to work out. Next to a 0 stands √λ₁ × |v₁⟩. Its first number is √λ₁ × √λ₁ = 0.85355, and its second is √λ₁ × √λ₂ = √0.125 = 0.35355.
6. Next to a 1 stands √λ₂ × |v₂⟩. Its first number is √λ₂ × √λ₂ = 0.14645, and its second is −√λ₂ × √λ₁ = −0.35355.

Put into the order 00, 01, 10, 11, the pair is this one.

> [[0.85355; 0.14645; 0.35355; −0.35355]]

## Step 3 · A second partner, and what links the two

Part 2 had another partner for the same device. There the device kept a note in a second qubit, 0 when it made the state 0 and 1 when it made plus, and qubit and note together were pure.

> √0.5 × |0⟩ ⊗ |0⟩ + √0.5 × |+⟩ ⊗ |1⟩ = [[0.7071; 0.5; 0; 0.5]]

By (10) your half of this pair is 0.5 × |0⟩⟨0| + 0.5 × |+⟩⟨+|, which is the same table. So one table has more than one partner. How different are they? Apply a Hadamard gate to the partner of Step 2 and look.

1. A gate on the partner works inside each pair of numbers that share your digit. So it acts on 0.85355 and 0.14645, and separately on 0.35355 and −0.35355.
2. H turns two numbers e and f into 0.7071 × (e + f) and 0.7071 × (e − f).
3. The first two add up to 1 and differ by 0.7071, so they become 0.7071 × 1 = 0.7071 and 0.7071 × 0.7071 = 0.5.
4. The other two add up to 0 and differ by 0.7071, so they become 0 and 0.7071 × 0.7071 = 0.5.

The result is [[0.7071; 0.5; 0; 0.5]], the pair with the note. So a single gate on the partner turns one pair into the other, and your qubit is not touched.

::: story 48
0 tab#r 3 4.3 [[0.75, 0.25; 0.25, 0.25]] | your table
0 sum ρ = [[0.75, 0.25; 0.25, 0.25]]
0 says This is the table of the device that makes 0 or plus. It needs a partner.
1 bar 40 1 46.8 | its two numbers λ | 0.85355 y 0.85355 ; 0.14645 b -
1 sum λ₁ = 0.85355 and λ₂ = 0.14645
1 says Its two numbers say how much there is of each special column.
2 tab#p 2 28.6 [[0.85355, 0.14645; 0.35355, −0.35355]] | the pair of Step 2
2 sum √λ₁ × |v₁⟩ next to a 0, √λ₂ × |v₂⟩ next to a 1
2 says Put the first column next to a 0 on the partner and the second next to a 1. Your digit is at the side and the partner's digit is on top.
3 card ~47.4 33.4 H
3 tab#n 54.6 28.6 [[0.7071, 0.5; 0, 0.5]] | the pair with the note
3 lit p y 11 12
3 lit n y 11 12
3 sum 0.7071 × 1 = 0.7071 and 0.7071 × 0.7071 = 0.5
3 says A Hadamard gate on the partner mixes the two numbers in each row. Out comes the pair in which the device keeps a note of its choice.
4 lit p l 11 12
4 lit n l 11 12
4 lit r l 11
4 sum 0.72855 + 0.02145 = 0.75 and 0.5 + 0.25 = 0.75
4 note Same half, two partners
4 says Take the upper row of either pair, multiply each number by itself and add. Both give 0.75, the first number of your table. The gate was on the other side, and you cannot notice it.
cap The two squares are two pure pairs with the same half. One gate on the partner leads from the left one to the right one.
:::

## Step 4 · Every pure pair has the same form

Now turn the question around. You and your friend share any pure pair, and your half has the table ρ with the special columns |v₁⟩ and |v₂⟩. What can the pair look like?

1. Every column on your side is a mix of |v₁⟩ and |v₂⟩. So the pair can be sorted into |v₁⟩ ⊗ |f₁⟩ + |v₂⟩ ⊗ |f₂⟩, with two columns |f₁⟩ and |f₂⟩ for your friend whose lengths are not known yet.
2. Work out your table with (10). Next to your friend's 0 stands the column (first number of |f₁⟩) × |v₁⟩ + (first number of |f₂⟩) × |v₂⟩, and next to his 1 stands the same with the second numbers.
3. Multiply each of these two columns by its row and add the results. In front of |v₁⟩⟨v₁| you get the size squared of the first number of |f₁⟩ plus that of its second number, which is ⟨f₁|f₁⟩. In front of |v₂⟩⟨v₂| you get ⟨f₂|f₂⟩ in the same way.
4. The mixed terms are there as well. In front of |v₁⟩⟨v₂| stands ⟨f₂|f₁⟩, and in front of |v₂⟩⟨v₁| stands ⟨f₁|f₂⟩.
5. By rule 10b the table is λ₁ × |v₁⟩⟨v₁| + λ₂ × |v₂⟩⟨v₂|, with no mixed terms. So ⟨f₁|f₁⟩ = λ₁, ⟨f₂|f₂⟩ = λ₂ and ⟨f₁|f₂⟩ = 0.
6. That means |f₁⟩ = √λ₁ × |w₁⟩ and |f₂⟩ = √λ₂ × |w₂⟩, where |w₁⟩ and |w₂⟩ have the length 1 and are opposites.

> any pure pair = √λ₁ × |v₁⟩ ⊗ |w₁⟩ + √λ₂ × |v₂⟩ ⊗ |w₂⟩ ……… (81)

This is the Schmidt form. You have two opposite columns, your friend has two opposite columns, the first goes with the first and the second with the second, and one list with two numbers says how much there is of each.

It also answers the question of Step 3. When your table is fixed, the only thing that (81) leaves open is which two opposites your friend's side uses, and a gate on his side can turn any two opposites into any other two.

> two pure pairs with the same half differ only by a gate on the other side ……… (82)

## Step 5 · What the list tells you

1. Everything in Step 4 works with the two sides exchanged. So your friend's table is λ₁ × |w₁⟩⟨w₁| + λ₂ × |w₂⟩⟨w₂|, with the same two numbers as yours. That is the reason behind (14), which says that the two halves have the same entropy.
2. If λ₁ is 1 and λ₂ is 0, one term is left, |v₁⟩ ⊗ |w₁⟩, and the pair is split. If both are above 0 the pair is entangled.
3. By (50) and (13) the entanglement is the entropy of the list, h(λ₁).
4. Step 2 of part 5 found λ₁ × λ₂ = m = C × C ÷ 4, so the concurrence can be read off the list as well.

> E = h(λ₁) and C = 2 × √(λ₁ × λ₂) ……… (83)

For the pair of Step 2 that is E = h(0.85355) = 0.601 ebits and C = 2 × √0.125 = 0.7071.

Two pairs with the same list can be turned into each other with one gate on each side, because each gate only has to exchange one set of opposites for another. So for pure pairs the list is all that counts, and lesson 5 could measure all their entanglement in one unit.

## Step 6 · Finding the Schmidt form of a given pair

You get the four numbers [[α; β; γ; δ]] of a pair and want its list and its columns.

1. Work out the table of your half with (10).
2. Find its two numbers λ₁ and λ₂ and its special columns |v₁⟩ and |v₂⟩ with Tool 10.
3. Take the overlap of |v₁⟩ with [[α; γ]], the two numbers that stand next to your friend's 0, and then with [[β; δ]], the two that stand next to his 1. These two overlaps are the numbers of |f₁⟩. Do the same with |v₂⟩ to get |f₂⟩.
4. Divide |f₁⟩ by √λ₁ and |f₂⟩ by √λ₂. That gives |w₁⟩ and |w₂⟩.

Worked example 2 goes through the four lines with a pair in which no number is 0. Textbooks call this the singular value decomposition of the square [[α, β; γ, δ]], and every numerical library has a command for it.

## Step 7 · What a reading of the partner does on your side

Your colleague holds the partner, and she reads it. Take the pair [[√0.9; 0; 0; √0.1]] and watch your qubit.

1. She reads along Z. If she finds 0, your two numbers are [[√0.9; 0]], and if she finds 1 they are [[0; √0.1]]. So your qubit is in 0 with chance 0.9 or in 1 with chance 0.1, and she knows which.
2. She reads along X and finds plus. Next to your 0 the partner has the numbers √0.9 and 0, and their overlap with plus is 0.7071 × √0.9. Next to your 1 it has 0 and √0.1, and the overlap is 0.7071 × √0.1. So your qubit is left with 0.7071 × [[√0.9; √0.1]], and the size squared of that is 0.5.
3. If she finds minus, your qubit is left with 0.7071 × [[√0.9; −√0.1]], again with chance 0.5.
4. So this time your qubit is in [[0.9487; 0.3162]] or in [[0.9487; −0.3162]] with even odds, and she knows which.
5. Mix these two. Their tables have 0.9 and 0.1 on the diagonal and 0.3 or −0.3 in the corners. The corners cancel, and your table is [[0.9, 0; 0, 0.1]], the same as before.

Her choice decides which list of states your qubit is picked from, and your table does not change until she tells you what she found. This is steering. Which lists can she call up?

1. Take any list that gives your table ρ, for example |ψ₁⟩ with chance p₁ and |ψ₂⟩ with chance p₂.
2. Write down the pair that keeps a note of it: √p₁ × |ψ₁⟩ ⊗ |0⟩ + √p₂ × |ψ₂⟩ ⊗ |1⟩. By (10) its half is ρ.
3. By (82) this pair and the one she holds a part of differ only by a gate on her side.
4. So she applies that gate and then reads along Z. She finds 0 with chance p₁, and then your qubit is in |ψ₁⟩, or she finds 1 with chance p₂, and then it is in |ψ₂⟩.

> every list of states that gives the table ρ can be called up by some reading of the partner ……… (84)

Schrödinger found this in 1936. For a list with more than two states her side needs helper qubits, and part 9 brings those in. With (84) in hand, Step 6 of part 1 looks less strange. Two devices with the same table are the same pair, read in two ways on the side that you cannot see.

## Step 8 · Larger systems

Nothing in Step 4 needs one qubit on each side. Let's say you hold two qubits and your friend holds one. His table has two numbers λ, so (81) has two terms, and your table with its four rows has the same two numbers and two zeros.

> the Schmidt list has at most as many numbers as the smaller side has rows in its table ……… (85)

The state W is an example with one qubit against two. By Step 8 of part 5 your own qubit is 0 with chance 2/3 and 1 with chance 1/3, so the list is 2/3 and 1/3, and your link with the other two together is worth h(1/3) = 0.918 ebits.

The other way round, a partner needs only as many states as the table has numbers λ above 0. A noisy pair has four of them, so its partner has to be two qubits. And the environment of part 3 is a partner too. When a channel acts on one half of a perfect pair, the pair and the environment stay pure as a whole, so by (81) the entropy of the fingerprint is the entropy of whatever has gone into the environment.

## Step 9 · A first look ahead

The rest of this page leans on (82) again and again. Part 9 builds readings out of a gate and a helper, part 10 uses it to show that a hidden state can be brought back, and the fidelity (44) has a meaning in these terms as well: it is the largest size squared of the overlap that a purification of one state can have with a purification of the other, as Uhlmann showed in 1976.
