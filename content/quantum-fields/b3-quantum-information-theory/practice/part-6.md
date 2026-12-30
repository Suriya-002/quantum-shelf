---
title: Resource theories: entanglement, coherence, magic
---

## Practice sums

1. Find the coherence of plus after a phase flip channel with f = 0.25.
2. Find the coherence of 0 after a Hadamard gate, and of 0 itself.
3. (Think) Is the Hadamard gate a free tool in the bookkeeping of coherence?
4. Use (63) to find the entanglement of the perfect pair. The closest free state is the pair of cards with the same letter.
5. A qubit has the arrow (0.4, 0.4, 0.4). Can you make it with Clifford gates, 0s, readings and coins?
6. A pure state has x = y = z. Find the three numbers and the sum |x| + |y| + |z|.
7. A T state goes through a depolarizing channel with q = 0.2. Does it still hold magic? What about q = 0.3?
8. Apply H to the arrow of the T state. Which arrow comes out, and how much is |x| + |y| + |z| now?
9. A factory gets raw T states that are wrong with chance 0.002. How often is a clean state wrong after one round?
10. (Think) Why can a machine with only Clifford gates create a great deal of entanglement and still give no speedup?
11. (Think) You have 10 copies of a state with M = 0.3 each, for a number M that adds up over copies. How many copies of a state with M = 1 can you make at most with free tools?
12. How many raw states does a computation with one million T gates take with one round of cleaning, and how many with two?

## Solutions

1. The corners shrink to half, so the arrow is (0.5, 0, 0). The doubt along Z is h(0.5) = 1, and S(ρ) = h(0.75) = 0.811. The coherence is 1 − 0.811 = 0.189 bits.
2. H turns 0 into plus, which has the coherence 1 − 0 = 1 bit. For 0 itself h(1) = 0 and S = 0, so it has none.
3. No. It makes plus out of 0, and that raises the coherence from 0 to 1. A tool that creates the resource cannot be free.
4. The free state has the numbers 0.5 and 0.5 on 00 and 11, and a reading of the perfect pair gives those two answers with even odds. S(ρ) = 0, so S(ρ ‖ σ) = 0.5 × 1 + 0.5 × 1 = 1 ebit.
5. 0.4 + 0.4 + 0.4 = 1.2, which is more than 1. No.
6. For a pure state x × x + y × y + z × z = 1, so x × x = 1/3 and x = √(1/3) = 0.5774. The sum is 3 × √(1/3) = √3 = 1.7321, the largest that any state can have.
7. The arrow shrinks to 0.8, and 1.4142 × 0.8 = 1.1314, which is above 1, so it still holds magic. With q = 0.3 it is 1.4142 × 0.7 = 0.9899, which is below 1, and the magic is gone.
8. H exchanges x and z and turns the sign of y over, so (0.7071, 0.7071, 0) becomes (0, −0.7071, 0.7071). The sum of the sizes is still 1.4142, because Clifford gates are free and cannot change it.
9. 35 × 0.002 × 0.002 × 0.002 = 0.00000028, about 3 in ten million.
10. Because entanglement is not what the free tools of that bookkeeping lack. CNOT is a Clifford gate and makes perfect pairs, and an ordinary computer can still follow every state such a machine reaches. The missing resource is magic.
11. Together they hold 10 × 0.3 = 3. Free tools cannot raise the total, so at most 3 copies.
12. One round takes 15 × 1,000,000 = 15,000,000 raw states, and two rounds take 225 × 1,000,000 = 225,000,000.

## Common mistakes

- Taking free for worthless or instant. Free tools take time and make errors. They are cheap next to the resource.
- Expecting one resource to do for all jobs. A state can be full of entanglement and hold no magic, and plus is full of coherence and holds no magic either.
- Measuring coherence without saying which basic states are fixed. Plus has one bit of it with respect to 0 and 1, and none with respect to plus and minus.
- Forgetting S(ρ) in (65). Random answers along Z can come from plain not knowing, and that part does not count.
- Calling every state outside the six corners magic. The whole double pyramid is free.
- Using (69) for large errors. It holds when ε is small, because it leaves out groups of more than three.

## All results on one sheet

| What | Formula |
|---|---|
| Price of a state | M(ρ) = the smallest S(ρ ‖ σ) over all free states σ |
| Relative entropy after a process | it can only stay or fall |
| Weak pair, by the recipe | 0.469 ebits, the same as S(your half) |
| Coherence | h(p₁) − S(ρ) |
| Coherence of plus | 1 bit |
| Free states of the magic bookkeeping | \|x\| + \|y\| + \|z\| ≤ 1 |
| T state | \|x\| + \|y\| + \|z\| = 1.4142 |
| Phase flips it survives | f below 0.1464 |
| Spending it | one T state + CNOT + reading + sometimes S = one T gate |
| Cleaning, 15 for 1 | chance of an error about 35 × ε × ε × ε |
