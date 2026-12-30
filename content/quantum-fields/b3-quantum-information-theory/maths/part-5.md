---
title: Entanglement: ebits, concurrence, the PPT test, cost and yield, GHZ, W and graph states
tools: 12
---

This part puts numbers on lesson 5. It counts the entanglement of a pure pair, shows why no work on your own side can raise the count, and then turns to noisy pairs, where the mirror flip of part 3 becomes a test and where the cost of building a pair and the yield you get back drift apart. The last steps look at three qubits and at graph states. The formulas are numbered on from the forty-nine of parts 1 to 4.

## Step 1 · Counting a pure pair in ebits

Imagine you and your friend share a pair in a pure state. The pair as a whole is known exactly, so any doubt about your half can only come from its link with the other half. That is why the doubt is taken as the count.

> entanglement of a pure pair E = S(your half) ……… (50)

By (14) your friend finds the same number on his side. A perfect pair has the half [[0.5, 0; 0, 0.5]], so E = 1, and that amount is called one ebit. Two separate qubits in pure states give E = 0. The pair whose Z readings are 00 nine times in ten and 11 one time in ten has the half [[0.9, 0; 0, 0.1]], so E = h(0.9) = 0.469 ebits.

## Step 2 · A short formula for the four numbers

You do not need the table of the half to find E. Take a pair [[α; β; γ; δ]] with ordinary numbers.

1. Step 4 of part 2 found that the table of either half has the trace 1 and m = (α × δ − β × γ) × (α × δ − β × γ).
2. Give twice the size of that bracket a name, C = 2 × |α × δ − β × γ|. Then m = C × C ÷ 4.
3. By (T10), the numbers λ are 0.5 ± √(0.25 − C × C ÷ 4), which is (1 ± √(1 − C × C)) ÷ 2.
4. Put the larger one into h.

> concurrence of a pure pair C = 2 × |α × δ − β × γ| ……… (51)

> E = h((1 + √(1 − C × C)) ÷ 2) ……… (52)

For the pair with 0.9 and 0.1, α × δ = √0.9 × √0.1 = √0.09 = 0.3 and β × γ = 0, so C = 0.6. Then √(1 − 0.36) = √0.64 = 0.8, and E = h(0.9), as before.

C runs from 0 to 1 together with E. It is 0 exactly when α × δ = β × γ, and that is the case in which the column can be split into one column for you and one for your friend, as in Tool 11.

## Step 3 · Your own work cannot raise the count

Lesson 5 said that working on your own qubit and talking on the phone never creates entanglement. For pure pairs there is a short proof.

A gate on your side changes nothing. It turns the table of your half as in (24), the length of its arrow stays, and so does E.

A reading or any other event on your side is more interesting, because it can leave different pairs behind. Let's say it ends in result 1 with chance q₁ and in result 2 with chance q₂, and leaves your friend's half in the table ρ₁ or ρ₂.

1. Nothing has touched your friend's qubit. As long as he does not know your result, his table is what it was, so ρ of his half = q₁ × ρ₁ + q₂ × ρ₂.
2. Take the relative entropies S(ρ₁ ‖ ρ) and S(ρ₂ ‖ ρ), and average them with the chances q₁ and q₂. By (20) neither is below 0, so the average is not below 0.
3. By (19), each of them is an average cost with the numbers μ of ρ as the planned chances, minus the entropy S(ρ₁) or S(ρ₂).
4. Averaged over the two results, the chances of the answers along the special directions of ρ are the numbers μ themselves, by line 1. So the average cost is S(ρ).
5. What is left is S(ρ) − q₁ × S(ρ₁) − q₂ × S(ρ₂) ≥ 0.

> S(q₁ × ρ₁ + q₂ × ρ₂) ≥ q₁ × S(ρ₁) + q₂ × S(ρ₂) ……… (53)

The left side is the entanglement before, and the right side is the average entanglement after. It works the same way when your friend acts, and telling each other the results on the phone changes no table.

> average entanglement after work on either side ≤ entanglement before ……… (54)

## Step 4 · Turning weak pairs into perfect ones

The average cannot go up, but a single pair can get lucky. Take the weak pair [[√0.9; 0; 0; √0.1]], and do the following on your side. The list of events is K₁ = [[1/3, 0; 0, 1]] and K₂ = [[√(8/9), 0; 0, 0]], which obeys (33) because 1/9 + 8/9 = 1.

1. In the event K₁ the pair becomes [[√0.9 ÷ 3; 0; 0; √0.1]]. Since √0.9 = 3 × √0.1, both numbers are now √0.1.
2. That is a perfect pair, only shorter. The size squared adds up to 0.1 + 0.1 = 0.2, and that is the chance of the event.
3. In the event K₂ the pair is left as 00, which holds no entanglement, with chance 0.8.

So one time in five you get a perfect pair, and you know from your result when it has worked. The average is 0.2 × 1 + 0.8 × 0 = 0.2 ebits, well below the 0.469 you started with.

With many pairs at once almost nothing is wasted. Let's say you hold 1,000 such pairs, and you ask only one thing of your 1,000 qubits: how many of them are in 1? You will find a number close to 100. The pairs are then in a superposition of all the patterns with that number of 1s, all with the same weight, and your friend's qubits show the same pattern as yours. Page A4 counted these patterns, and there are 1,000 choose 100 of them, about 2^464. Equal weights on 2^464 matching patterns are 464 perfect pairs. For longer blocks the number per pair comes as close to 0.469 as you want, and it is the 469 per thousand of lesson 5.

## Step 5 · Noisy pairs and the mirror flip

Real pairs are mixed. A pair is not entangled if some device could have made it by handing out split pairs at random, one column for you and one for your friend each time.

> not entangled: ρ = p₁ × (split pair 1) + p₂ × (split pair 2) + … ……… (55)

How can you tell whether such a device exists? Use the mirror flip of part 3 on paper.

1. Take one split pair. Its table is the table of your qubit combined with that of his. The mirror flip on his side turns the sign of y over in his arrow and leaves a valid state.
2. So a flipped split pair is still a valid pair, and a mixture of valid pairs is valid.
3. If the flipped table has a number λ below 0, the pair cannot be of the form (55).

> if the mirror flip of one half gives a number λ below 0, the pair is entangled ……… (56)

This is the PPT test. For two qubits it also works the other way: if no number is below 0, the pair is not entangled. Michał, Paweł and Ryszard Horodecki showed that in 1996, and it fails for larger systems.

Try it on the noisy pair that is perfect with chance w and random otherwise.

1. Its table is 0.25 × [[1 + w, 0, 0, 2w; 0, 1 − w, 0, 0; 0, 0, 1 − w, 0; 2w, 0, 0, 1 + w]].
2. The mirror flip works inside each block of two by two, as in Step 10 of part 3, and moves the two corners 2w to the middle: 0.25 × [[1 + w, 0, 0, 0; 0, 1 − w, 2w, 0; 0, 2w, 1 − w, 0; 0, 0, 0, 1 + w]].
3. The middle block is 0.25 × [[1 − w, 2w; 2w, 1 − w]], and its special columns are plus and minus, so its numbers are 0.25 × (1 − w + 2w) and 0.25 × (1 − w − 2w).

> lowest number of the flipped noisy pair = (1 − 3 × w) ÷ 4 ……… (57)

It is below 0 when w is above one third. So a noisy pair stays entangled until two thirds of it is noise. How far the number lies below 0 is the negativity: for w = 0.8 it is 0.35.

::: scene below

## Step 6 · The cost of building a noisy pair

How many ebits does it take to make a noisy pair? You and your friend could build it as a device that hands out pure pairs, some more and some less entangled, and the cost is the average of E over them. Many devices make the same table, as in Step 6 of part 1, so you take the cheapest one. That is the entanglement of formation.

To find the cheapest device looks hopeless, and for two qubits it has nevertheless been solved. William Wootters proved in 1998 that (52) still gives the answer, with a concurrence C that is worked out from the table. For the noisy pair it is this.

> C = (3 × w − 1) ÷ 2 for the noisy pair, and 0 when w is one third or less ……… (58)

For w = 0.8, C = 0.7. Then √(1 − 0.49) = √0.51 = 0.7141, the larger λ is (1 + 0.7141) ÷ 2 = 0.8571, and worked example 4 finds the cost 0.592 ebits.

## Step 7 · The yield, and how to raise it

What can you get back out? One method works on a long block of pairs at once and gives at least the negative of the conditional entropy of part 2.

> yield per pair ≥ S(B) − S(A, B) ……… (59)

For w = 0.8 worked example 2 of part 2 had S(A, B) = 0.848, so the yield is at least 1 − 0.848 = 0.152. It cost 0.592 ebits to build the pair, and this method returns 0.152. Better methods return more, but nobody knows the exact yield of the noisy pair, and it is never above the cost.

A second method takes two pairs and gives back one better pair. Sort what can be wrong with a pair into two flags, a bit flag for X and a phase flag for Z. A good pair has no flag set, and each of the three wrong ones (X, Z and both) has the same chance e.

1. Both of you apply a CNOT from your qubit of pair 1 to your qubit of pair 2. That copies the bit flag of pair 1 onto pair 2, and it copies the phase flag of pair 2 back onto pair 1.
2. You both read pair 2 along Z and compare on the phone. The two answers agree when the bit flags of the two pairs were equal. If they differ, you throw both pairs away.
3. The bit flags are equal and both unset in four cases: good with good, Z with Z, good with Z, and Z with good. In the first two the phase flags cancel or are both unset, so pair 1 is good, with the chance F × F + e × e. In the other two pair 1 ends up with a phase flag, with the chance 2 × F × e.
4. The bit flags are equal and both set in the four cases made of X and both. Pair 1 then still has its bit flag, with the chance 4 × e × e.

> F after one round = (F × F + e × e) ÷ (F × F + 2 × F × e + 5 × e × e), with e = (1 − F) ÷ 3 ……… (60)

A noisy pair with w = 0.8 is good with chance F = 0.85, so e = 0.05. The upper part is 0.7225 + 0.0025 = 0.725, and the lower part, which is the chance of keeping the pair, is 0.7225 + 0.085 + 0.0125 = 0.82. So the kept pair is good with chance 0.725 ÷ 0.82 = 0.884. Round after round the pairs get better, as long as F starts above one half.

For some states of systems larger than two qubits the PPT test finds nothing below 0 although the state is entangled. Those are the bound entangled states of lesson 5: they cost something to make, and no method gets a perfect pair back out of them.

## Step 8 · Three qubits: GHZ and W

You, your friend and a third person hold one qubit each, and the third person loses theirs. What is left for the two of you?

In the state GHZ, 000 and 111 with 0.7071 each, the lost qubit was 0 or 1. By (10) your pair is 00 or 11 with even odds.

> [[0.5, 0, 0, 0; 0, 0, 0, 0; 0, 0, 0, 0; 0, 0, 0, 0.5]]

That is a mixture of two split pairs, exactly the form (55). It is the pair of matching cards from lesson 5, and no entanglement is left.

In the state W, 001, 010 and 100 with √(1/3) each, the lost qubit was 1 in one case out of three, which leaves 00. In the other two cases it was 0, which leaves 01 and 10 in superposition.

> [[1/3, 0, 0, 0; 0, 1/3, 1/3, 0; 0, 1/3, 1/3, 0; 0, 0, 0, 0]]

1. The mirror flip moves the two numbers 1/3 from the middle to the outer corners.
2. The outer corners then form the block [[1/3, 1/3; 1/3, 0]], with t = 1/3 and m = −1/9.
3. By (T10), λ = 1/6 ± √(1/36 + 1/9) = 0.1667 ± 0.3727, so the lower one is −0.206.

> after losing one qubit, GHZ leaves no entanglement and W leaves some ……… (61)

## Step 9 · Graph states

Draw two dots and join them with a line. The dots are two qubits, each in plus, and the line is a CZ gate, which turns the sign of the number for 11 over.

1. Two qubits in plus are [[0.5; 0.5; 0.5; 0.5]], a split pair.
2. The CZ gate makes it [[0.5; 0.5; 0.5; −0.5]].
3. By (51), C = 2 × |0.5 × (−0.5) − 0.5 × 0.5| = 2 × 0.5 = 1.

> two dots with one line are a perfect pair, up to a gate on one side ……… (62)

With more dots and lines you get larger states, and the drawing tells you all of it. Three dots in a row, for example, are a GHZ state up to gates on single qubits.

## Step 10 · A first look ahead

The rules of this part, free tools and something they cannot make, are the pattern that part 6 turns into a general bookkeeping. The yield (59) comes back in part 7 as a number of qubits that a noisy line can carry. And (60) is what a quantum repeater does at every station, because it turns many poor pairs over a long distance into a few good ones.
