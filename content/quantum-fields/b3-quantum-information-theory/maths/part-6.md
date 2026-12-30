---
title: Resource theories: entanglement, coherence, magic
tools: 12
---

This part puts numbers on lesson 6. It writes down what every resource bookkeeping has in common, gives one recipe that puts a price on any state, and then uses it on entanglement and on coherence. For magic, the resource behind quantum speedups, it draws the region of the free states inside the Bloch sphere, shows that the T state lies outside, and follows one T state through the circuit that spends it. The formulas are numbered on from the sixty-two of parts 1 to 5.

## Step 1 · What every bookkeeping needs

Imagine you are on the flight of lesson 6, with a list of things you can do at no cost. In a resource theory that list has two parts, the free tools and the free states, which are the states you can make with the free tools alone. Everything else is a resource, and you want a number M that says how much of it a state holds. A useful number has to pass two tests.

1. M is 0 for every free state.
2. No free tool ever raises M.

The second test is the one that makes prices possible. If M cannot go up, then a state with M = 1 can never be made from a state with M = 0.5 by free tools, whatever you try.

## Step 2 · One recipe that always works

Take the relative entropy of part 2 and measure how far the state is from the free states. That is, try every free state σ as a belief about ρ and keep the one that costs least.

> M(ρ) = the smallest S(ρ ‖ σ) over all free states σ ……… (63)

The first test is passed at once: if ρ is free, take σ = ρ, and (20) gives 0. For the second test you need one fact about relative entropy.

> S(ρ ‖ σ) after a process ≤ S(ρ ‖ σ) before it, when the same process acts on both ……… (64)

This is the relative of (41), with evidence in place of guessing. It says that evidence against a wrong belief cannot grow by processing the qubits first. It is as deep as strong subadditivity, and either of the two can be derived from the other, so this page uses it as it used (23). With it the second test takes three lines.

1. Let σ be the free state that is closest to ρ, so M(ρ) = S(ρ ‖ σ).
2. A free tool turns ρ into ρ' and σ into σ', and σ' is free again, because free tools make free states out of free states.
3. By (64), S(ρ' ‖ σ') is at most M(ρ). The smallest value over all free states is at most this one, so M(ρ') is at most M(ρ).

## Step 3 · Entanglement as the first case

The free tools are work on your own qubit, work on your friend's qubit, and the phone. The free states are the mixtures of split pairs (55). For the weak pair with 0.9 and 0.1 the closest free state is the pair of cards with the same odds, 00 nine times in ten and 11 one time in ten.

1. The special directions of that σ are 00 and 11, with the numbers 0.9 and 0.1.
2. A reading of the weak pair along those directions gives them with the chances 0.9 and 0.1 as well.
3. The weak pair is pure, so S(ρ) = 0. By (19), S(ρ ‖ σ) = 0.9 × 0.152 + 0.1 × 3.322 − 0 = 0.1368 + 0.3322 = 0.469.

So the recipe gives the 0.469 ebits that part 5 found in another way. For every pure pair the two agree.

## Step 4 · Coherence

Fix the two basic states 0 and 1. The free states are the tables with nothing in their corners, and the resource is what sits in the corners. Which free state is closest to a given ρ?

1. A free σ has the special directions 0 and 1, with some numbers μ₁ and μ₂. By (19), S(ρ ‖ σ) = p₁ × log₂(1 ÷ μ₁) + p₂ × log₂(1 ÷ μ₂) − S(ρ), where p₁ and p₂ are the diagonal of ρ.
2. Add and subtract the entropy of the diagonal: S(ρ ‖ σ) = (p₁ × log₂(p₁ ÷ μ₁) + p₂ × log₂(p₂ ÷ μ₂)) + h(p₁) − S(ρ).
3. The bracket is never below 0 by Gibbs' inequality, and it is 0 when μ₁ = p₁ and μ₂ = p₂. So the closest free state is ρ with its corners erased.

> coherence of ρ = h(p₁) − S(ρ), where p₁ is the first number on the diagonal ……… (65)

In words, it is the doubt of a reading along Z minus the doubt that is in the state itself. What is left over is the quantum randomness of lesson 1.

| State | Doubt along Z | S(ρ) | Coherence |
|---|---|---|---|
| plus | 1 | 0 | 1 |
| 0 or plus with even odds | 0.811 | 0.601 | 0.210 |
| 0 or 1 with even odds | 1 | 1 | 0 |
| plus after a phase flip channel with f = 0.1 | 1 | 0.469 | 0.531 |

The second and the last line show why noise of the phase flip kind is the enemy here. It leaves the diagonal alone and eats the corners.

## Step 5 · Magic: which states are free?

Now the free tools are the Clifford gates, qubits prepared in 0, readings along Z, and coin tosses. For one qubit you can see on the ball what they reach.

1. The Hadamard gate H exchanges the x and z of an arrow and turns the sign of y over. The gate S = [[1, 0; 0, i]] turns the ball by a quarter turn around Z, so x becomes y and y becomes −x.
2. Start with 0, the arrow (0, 0, 1). H makes it (1, 0, 0), S makes that (0, 1, 0), and with X and Z you reach the opposite points too. That gives six arrows, and all of these gates only move them among each other.
3. Coin tosses mix the six. Let the chances be p₁ to p₆. By (7), x is the chance of plus minus the chance of minus, so its size is at most the sum of those two chances. The same holds for y and for z with the other four.
4. Add the three sizes. The sum is at most p₁ + … + p₆ = 1.

> free states of one qubit: |x| + |y| + |z| ≤ 1 ……… (66)

These points fill a double pyramid with its six corners on the sphere. Any arrow whose tip lies outside of it cannot be made with the free tools.

::: scene pyramid

## Step 6 · The T state lies outside

The T gate is the table [[1, 0; 0, w]] with w = 0.7071 + 0.7071i. It turns the ball by an eighth of a full turn around Z. Apply it to plus.

1. The column becomes [[0.7071; 0.7071 × w]], and 0.7071 × w = 0.5 + 0.5i.
2. The lower left number of the table is (0.5 + 0.5i) × 0.7071 = 0.3536 + 0.3536i. By (6) it is (x + yi) ÷ 2, so x = 0.7071 and y = 0.7071, and z = 0.
3. The sum of the sizes is 0.7071 + 0.7071 = 1.4142, which is more than 1.

> T state: |x| + |y| + |z| = 1.4142, so it holds magic ……… (67)

Noise pulls the arrow toward the centre. If it shrinks to the factor k of its length, the sum is 1.4142 × k, and the magic is gone when that reaches 1, at k = 0.7071. A phase flip channel with the chance f has k = 1 − 2f, so the T state keeps some magic as long as f is below (1 − 0.7071) ÷ 2 = 0.1464. That number is a target for real machines: raw T states with fewer errors than about 14 in 100 are still worth collecting.

## Step 7 · Spending a T state

A T state does the work of a T gate. Your data qubit is [[α; β]], and next to it lies the T state [[0.7071; 0.7071 × w]].

1. The pair is 0.7071 × [[α; α × w; β; β × w]], by (T11).
2. Apply CNOT with the data qubit first. It exchanges the last two numbers: 0.7071 × [[α; α × w; β × w; β]].
3. Read the second qubit along Z. The answers 0 and 1 have even odds.
4. With the answer 0, the numbers of 00 and 10 are left, so the data qubit is [[α; β × w]]. That is the T gate applied to it.
5. With the answer 1, the numbers of 01 and 11 are left, [[α × w; β]]. Apply S, which multiplies the lower number by i. Since w × w = i, the result is [[α × w; β × w × w]] = w × [[α; β × w]]. The factor w stands in front of the whole column, and no reading can see it.

> one T state + CNOT + a reading + sometimes an S gate = one T gate ……… (68)

Every tool in that line except the T state is free. So the price of a circuit is the number of T states it eats, and that is why the cost of an algorithm is quoted in T gates.

## Step 8 · Making good T states out of poor ones

Raw T states come with errors. The standard way to clean them takes 15 of them and gives back one, using Clifford gates and a set of checks. Each check looks at whether a certain group of the 15 holds an even number of errors.

1. One wrong state, or two, always make some check come out odd. Then all 15 are thrown away.
2. Three wrong states can hide. For any two of the 15 there is exactly one third that makes all the checks come out even. There are 15 choose 2 = 105 pairs, and every hidden group of three contains three pairs, so there are 105 ÷ 3 = 35 such groups.
3. If each raw state is wrong with a small chance ε (the letter is called epsilon), each group is wrong together with chance ε × ε × ε.

> chance that the clean state is wrong = about 35 × ε × ε × ε ……… (69)

With ε = 0.01 that is 35 × 0.000001 = 0.000035. Feed 15 of these clean states into a second round and the chance falls to about 0.0000000000015, at a price of 15 × 15 = 225 raw states for one. This is the factory of lesson 6, and the 225 is why it fills so much of a design.

## Step 9 · The three side by side

| | Entanglement | Coherence | Magic |
|---|---|---|---|
| Free tools | work on one side, phone calls | whatever makes no superposition | Clifford gates, 0s, readings, coins |
| Free states | mixtures of split pairs | tables with empty corners | the double pyramid |
| Unit of the resource | the perfect pair | plus | the T state |
| What noise does | w below 1/3 ends it | f = 0.5 ends it | f above 0.1464 ends it for the T state |
| What it buys | teleportation, dense coding | interference, sensing | quantum speedup |

## Step 10 · A first look ahead

Part 7 spends the first resource, a perfect pair, on sending two bits with one qubit and on teleporting a qubit with two bits. On the error correction shelf the third one returns as the most expensive part of a fault tolerant machine, and the 35 of Step 8 is a count of codewords of the same family of codes that page A4 built in its last maths part.
