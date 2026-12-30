---
title: Resource theories: entanglement, coherence, magic
---

## Example 1 · The coherence of a pure state

You have the state [[0.8; 0.6]]. You want its coherence.

1. The diagonal of its table is 0.64 and 0.36.
2. h(0.64) was worked out in practice sum 1 of part 5: 0.943 bits.
3. The state is pure, so S(ρ) = 0.
4. By (65) the coherence is 0.943 − 0 = 0.943 bits.

Answer: 0.943 bits, a little less than the full bit of plus, because its two parts are not equally large.

## Example 2 · Coherence after a loss of energy

Plus goes through amplitude damping with g = 0.36 and comes out as [[0.68, 0.4; 0.4, 0.32]]. You want to know how much of its one bit of coherence is left.

1. The doubt along Z, with one more place in the logs: 1 ÷ 0.68 = 1.47059, and log₂ 1.47059 = 0.16749 ÷ 0.30103 = 0.5564. 1 ÷ 0.32 = 3.125, and log₂ 3.125 = 0.49485 ÷ 0.30103 = 1.6439. So h(0.68) = 0.68 × 0.5564 + 0.32 × 1.6439 = 0.3784 + 0.5260 = 0.904 bits.
2. The arrow is (0.8, 0, 0.36), with the length √(0.64 + 0.1296) = √0.7696 = 0.8773, so the larger λ is (1 + 0.8773) ÷ 2 = 0.9386.
3. 1 ÷ 0.9386 = 1.06542, and log₂ 1.06542 = 0.02752 ÷ 0.30103 = 0.0914. 1 ÷ 0.0614 = 16.28664, and log₂ 16.28664 = 1.21183 ÷ 0.30103 = 4.0256. So S(ρ) = 0.9386 × 0.0914 + 0.0614 × 4.0256 = 0.0858 + 0.2472 = 0.333 bits.
4. The coherence is 0.904 − 0.333 = 0.571 bits.

Answer: 0.571 bits are left of 1. The loss has raised the entropy of the state and has also made 0 more likely, and both of these cost coherence.

## Example 3 · Inside or outside the pyramid?

Three qubits have the arrows (0.5, 0.3, 0.1), (0.6, 0.5, 0.2) and (0.7071, 0, 0.7071). You want to know which of them can be made with the free tools of the magic bookkeeping.

1. First: 0.5 + 0.3 + 0.1 = 0.9, which is not more than 1. It is free.
2. Second: 0.6 + 0.5 + 0.2 = 1.3. It lies outside the pyramid. Its length squared is 0.36 + 0.25 + 0.04 = 0.65, so it is a valid state inside the ball.
3. Third: 0.7071 + 0 + 0.7071 = 1.4142. It lies outside too, and its length is 1.
4. The third one is the arrow halfway between the tips of 0 and plus, stretched to full length. H and S move the T state onto it, so it holds as much magic as a T state.

Answer: the first is free, and the other two hold magic. A state does not have to be pure to hold magic, but its tip has to lie close enough to the surface and away from the six corners.

## Example 4 · A T gate with numbers

Your data qubit is [[0.6; 0.8]], and you spend a T state on it. You want to follow both answers of the reading.

1. The gate should produce [[0.6; 0.8 × w]], and 0.8 × w = 0.5657 + 0.5657i.
2. After the CNOT the four numbers are 0.7071 × [[0.6; 0.6 × w; 0.8 × w; 0.8]], by Step 7.
3. Answer 0 has the chance 0.5 × (0.36 + 0.64) = 0.5 and leaves [[0.6; 0.8 × w]], the right result.
4. Answer 1 has the chance 0.5 × (0.36 + 0.64) = 0.5 and leaves [[0.6 × w; 0.8]].
5. The S gate turns that into [[0.6 × w; 0.8 × i]]. Take the factor w out in front: 0.8 × i = 0.8 × w × w, so the column is w × [[0.6; 0.8 × w]].

Answer: the same state in both cases. You learn the answer of the reading, and it tells you only whether an S is needed. It says nothing about the 0.6 and the 0.8.

## Example 5 · The bill for a computation

An algorithm needs 100 million T gates. Raw T states are wrong with chance 0.001. You want to know how many rounds of cleaning you need and how many raw states that takes.

1. For the whole run to have a fair chance, the 100 million T gates together should fail rarely, say with chance 0.01. That allows 0.01 ÷ 100,000,000 = 0.0000000001 for each.
2. One round gives 35 × 0.001 × 0.001 × 0.001 = 0.000000035, which is too much by a factor of 350.
3. A second round gives 35 times the third power of that number, a chance that starts with 20 zeros after the point. That is far more than enough.
4. Two rounds take 15 × 15 = 225 raw states for each clean one, so the run takes 225 × 100,000,000 = 22,500,000,000 raw states.

Answer: two rounds and about 22.5 billion raw T states. The Clifford gates of the algorithm do not even appear in the bill, and that is what lesson 6 meant by free.
