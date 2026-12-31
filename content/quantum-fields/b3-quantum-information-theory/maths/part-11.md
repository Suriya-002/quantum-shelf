---
title: Entanglement witnesses: the limit of split pairs, two readings, the fidelity test, a witness from the mirror flip
tools: 12
---

This part puts numbers on lesson 11. It turns the answers of two people into a score, finds the limit that split pairs cannot get past, and builds from it a test with two kinds of readings and one with three. Then it finds the limit for any pure pair you may be aiming at, gets a witness out of the mirror flip, says how many pairs a test needs, and goes on to three qubits and more. The formulas are numbered on from the one hundred and four of parts 1 to 10.

## Step 1 · The score of a reading on both sides

Imagine you and your friend both read along Z on many pairs. The score is the share of equal answers minus the share of different answers. Call it zz, and call the scores along X and Y xx and yy.

From the table of the pair you can read zz off the diagonal: the places 00 and 11 count as equal, and 01 and 10 as different. So zz is the first number minus the second minus the third plus the fourth.

What is the score of a split pair, where your qubit has the arrow (x₁, y₁, z₁) and his has the arrow (x₂, y₂, z₂)?

1. By (5) your answer is 0 with the chance (1 + z₁) ÷ 2, and his is 0 with the chance (1 + z₂) ÷ 2.
2. The pair is split, so chances multiply. Both answer 0 with the chance (1 + z₁) × (1 + z₂) ÷ 4, and both answer 1 with the chance (1 − z₁) × (1 − z₂) ÷ 4.
3. Add the two. The terms with a single z cancel, and the answers are equal with the chance (1 + z₁ × z₂) ÷ 2.
4. So they differ with the chance (1 − z₁ × z₂) ÷ 2, and the difference of the two is z₁ × z₂.

> score of a split pair = product of the two shadows: zz = z₁ × z₂, xx = x₁ × x₂, yy = y₁ × y₂ ……… (105)

## Step 2 · The limit

How large can xx + zz get for a split pair?

1. The square of any number is at least 0. So (x₁ − x₂) × (x₁ − x₂) ≥ 0, and multiplied out that says x₁ × x₂ ≤ (x₁ × x₁ + x₂ × x₂) ÷ 2.
2. The same holds for z. Add the two: xx + zz ≤ (x₁ × x₁ + z₁ × z₁ + x₂ × x₂ + z₂ × z₂) ÷ 2.
3. No arrow is longer than 1, so x₁ × x₁ + z₁ × z₁ is at most 1, and so is x₂ × x₂ + z₂ × z₂.
4. That leaves (1 + 1) ÷ 2 = 1 on the right.
5. A device that picks a different split pair at random each time has the average of such sums, and an average of numbers that are at most 1 is at most 1.

> not entangled: xx + zz ≤ 1 ……… (106)

A perfect pair always answers equally along Z and along X, so xx + zz = 2. Whatever lies between 1 and 2 can come only from a device that makes entanglement.

::: story 46
0 ball 13 16 11
0-0 arrow 0 1 y
1-1 arrow 0.7071 0.7071 y
2-3 arrow 0 1 y
4 tip 0 0 p
0 ball 43 16 11
0-0 arrow 0 1 l
1-1 arrow 0.7071 0.7071 l
2-3 arrow 1 0 l
4 tip 0 0 p
0 word ~13 31 your qubit
0 word ~43 31 his qubit
0 bar 61 0 25.8/2 | both in 0 | 1 y 1
0 sum xx + zz = 0 × 0 + 1 × 1 = 1
0 says Two separate qubits, both in 0. Along Z their answers always agree, and along X they agree only by luck.
1 bar 61 11.6 25.8/2 | both halfway | 1 g 0.5 + 0.5
1 sum 0.7071 × 0.7071 + 0.7071 × 0.7071 = 0.5 + 0.5 = 1
1 says Tilt both arrows halfway to plus. Each of them has a shadow in both directions, and the two scores are one half each.
2 bar 61 23.2 25.8/2 | 0 and plus | 0 y 0
2 sum 0 × 1 + 1 × 0 = 0
2 says If the arrows point in different directions, the shadows miss each other and the sum drops.
3 stick 73.9 2.9 73.9 9.5 r
3 stick 73.9 14.5 73.9 21.1 r
3 stick 73.9 26.1 73.9 32.7 r
4 stick 73.9 37.7 73.9 44.3 r
3 sum xx + zz ≤ 1
3 says No choice of two arrows gets past 1, because neither of them is longer than 1. That is the red line.
4 bar 61 34.8 25.8/2 | a perfect pair | 2 k 1 + 1
4 sum 1 + 1 = 2
4 note No arrows, score 2
4 says In a perfect pair neither qubit has an arrow at all, and yet their answers agree every time along both directions.
cap The bars show xx + zz, on a scale that ends at 2. The red line marks the limit for two separate qubits.
:::

## Step 3 · A third score

Take the noisy pair that is perfect with chance w and random otherwise. In the random case the answers agree half of the time and the score is 0, so xx = w and zz = w, and the test (106) catches it when 2 × w is above 1. But part 5 found that this pair is entangled as soon as w is above one third. So the test misses the pairs between one third and one half.

A third kind of reading closes the gap. The perfect pair has yy = −1, because along Y its two answers always differ. So take −yy as the third term.

1. For a split pair Step 2 works with three terms in the same way, because −y₁ × y₂ ≤ (y₁ × y₁ + y₂ × y₂) ÷ 2 as well.
2. The right side is now half the sum of two full squared lengths, which is again at most 1.
3. The noisy pair has xx − yy + zz = 3 × w.

> not entangled: xx − yy + zz ≤ 1 ……… (107)

So the noisy pair is caught when 3 × w is above 1, and that is everything above one third. With two kinds of readings you catch some of the entangled noisy pairs, and with three you catch them all.

## Step 4 · The three scores give the fidelity

There is a second way to look at the sum in (107). How often does the pair pass the test for the perfect pair |Φ⟩ (a capital phi)?

1. |Φ⟩ has 0.7071 in the first and the last place, so |Φ⟩⟨Φ| has 0.5 in the four outer corners. By (42) the pass rate F is one half of the sum of the four numbers in the outer corners of ρ.
2. Two of them are the chances of 00 and 11. Together they are the chance of equal answers along Z, (1 + zz) ÷ 2.
3. The other two are the upper right and the lower left number. X on both sides exchanges 00 with 11 and 01 with 10, so xx is the sum of the two outer corners plus the sum of the two inner ones. Y on both sides does the same with a minus sign on the outer two. So xx − yy is twice the sum of the outer two.
4. Put together: F = 0.5 × ((1 + zz) ÷ 2 + (xx − yy) ÷ 2).

> F = (1 + xx − yy + zz) ÷ 4 ……… (108)

By (107) the bracket is at most 2 for pairs without entanglement, so F is at most one half.

> pass rate for the perfect pair above 1/2: the pair is entangled ……… (109)

That is a rule laboratories use every day, because it needs three kinds of readings and gives the quality of the pair along with the proof.

## Step 5 · The limit for any pure pair

You may be aiming at a pure pair |Ψ⟩ that is not perfect. How often can a split pair pass its test? The Schmidt form gives the answer.

1. By (81), |Ψ⟩ = √λ₁ × |v₁⟩ ⊗ |w₁⟩ + √λ₂ × |v₂⟩ ⊗ |w₂⟩. Let λ₁ be the larger number.
2. Take a split pair |a⟩ ⊗ |b⟩. By rule 11b its overlap with |Ψ⟩ is √λ₁ × a₁ × b₁ + √λ₂ × a₂ × b₂, where a₁ and a₂ are the overlaps of |a⟩ with |v₁⟩ and |v₂⟩, and b₁ and b₂ those of |b⟩ with |w₁⟩ and |w₂⟩.
3. Replace √λ₂ by the larger √λ₁. The size of the overlap is then at most √λ₁ × (|a₁| × |b₁| + |a₂| × |b₂|).
4. By the trick of Step 2, the bracket is at most (|a₁|² + |a₂|² + |b₁|² + |b₂|²) ÷ 2, and that is 1, because both columns have the length 1.
5. The pass rate is the size squared, so it is at most λ₁. The split pair |v₁⟩ ⊗ |w₁⟩ reaches it.

> pass rate for |Ψ⟩ above λ₁, the larger number of its Schmidt list: the pair is entangled ……… (110)

For the perfect pair λ₁ is 1/2, and (110) is (109). For the pair with 0.9 and 0.1 the limit is 0.9, which is hard to beat, because a pair in 00 passes that test nine times in ten without any entanglement. Worked example 4 shows that the test for the perfect pair is the better choice there.

## Step 6 · A witness as a table

Put the limit and the test into one table, W = λ₁ × I − |Ψ⟩⟨Ψ|. Then Tr(W × ρ) is λ₁ minus the pass rate.

> witness W: Tr(W × ρ) is at least 0 for every pair without entanglement, so a result below 0 proves entanglement ……… (111)

For the perfect pair, W = 0.5 × I − |Φ⟩⟨Φ|, and it looks like this.

> [[0, 0, 0, −0.5; 0, 0.5, 0, 0; 0, 0, 0.5, 0; −0.5, 0, 0, 0]]

A result of 0 or more proves nothing. The pair [[0; 0.7071; 0.7071; 0]] is as entangled as two qubits can be, and yet this W gives 0.5 for it, because it never passes the test for |Φ⟩. It needs a witness of its own.

Where does one get a witness for a given entangled pair? For two qubits the mirror flip hands you one.

1. The pair is entangled, so by Step 5 of part 5 its flipped table has a number λ below 0. Let |η⟩ be the special column that goes with it.
2. That says Tr(|η⟩⟨η| × flipped ρ) = λ, which is below 0.
3. The mirror flip moves the numbers of a table to other places. If you multiply two tables and take the trace, you may flip the one or the other, because the same products are added up. So Tr(flipped |η⟩⟨η| × ρ) = λ as well.
4. For a pair without entanglement the flipped table is a valid state, so by (4) the same trace is not below 0.

> W = the mirror flip of |η⟩⟨η| is a witness that catches the pair it was made from ……… (112)

For the noisy pair |η⟩ is [[0; 0.7071; −0.7071; 0]]. Its table has 0.5 twice on the diagonal and −0.5 twice in the middle, and the flip moves the two −0.5 into the outer corners. The result is the W printed above, so the limit of Step 5 and the mirror flip lead to the same witness here.

## Step 7 · How many pairs a test needs

A score comes from counting, so it has an error. Each pair adds +1 or −1 to the count.

1. The squares of these numbers are all 1, so the average square is 1.
2. Take off the square of the average, which is the score s. The spread of a single pair is √(1 − s × s).
3. For the average of N pairs the spread is smaller by the factor √N. That is the usual rule for averages.

> error of a score after N pairs = √((1 − s × s) ÷ N) ……… (113)

With s = 0.86 and N = 1,000 the error is √(0.2604 ÷ 1,000) = 0.016. Errors of separate scores add as squares under a root. In worked example 1 the sum of two scores comes out at 1.68 with an error of 0.024, so it lies 28 errors above the limit, and nobody will put that down to luck.

## Step 8 · Three qubits and more

For n qubits the witness is built around the state GHZ, all in 0 and all in 1 with 0.7071 each.

1. Cut the n qubits into any two groups. Seen from the two groups, GHZ is 0.7071 × (all 0) ⊗ (all 0) + 0.7071 × (all 1) ⊗ (all 1). That is a Schmidt form with the list 1/2 and 1/2.
2. By (110), a state that is split between these two groups passes the test for GHZ with the chance 1/2 at most.
3. That holds for every cut, and for mixtures of states that are split along different cuts, because an average of numbers up to 1/2 is at most 1/2.

> pass rate for GHZ above 1/2: all the qubits are entangled in one piece ……… (114)

For three qubits the pass rate takes four kinds of readings along X and Y and one along Z. Write xxx for the score when all three read along X, which is the share of runs in which minus came up an even number of times minus the share in which it came up an odd number of times, and write xyy when the first reads along X and the other two along Y. The same steps as for (108) give this.

> F = (chance of 000 + chance of 111) ÷ 2 + (xxx − xyy − yxy − yyx) ÷ 8 ……… (115)

A clean GHZ state has the chances 1/2 and 1/2, xxx = 1 and the other three −1, so F = 1/2 + 4/8 = 1. For the state W the limit is a different one. Its list for one qubit against two is 2/3 and 1/3, so a state has to pass its test more often than 2/3 to prove that all three qubits are entangled together.

## Step 9 · A first look ahead

A witness trusts its devices. It takes for granted that a reading along X is a reading along X. The Bell test on the entanglement page under Concepts drops even that. It is a witness as well, one that works when the devices come from somebody you do not trust, and the price is that it catches fewer states. The counting rule (113) comes back wherever a page deals with results from a laboratory.
