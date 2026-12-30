---
title: Sending information: no cloning, Holevo's bound, dense coding, teleportation, compression and capacities
---

## Practice sums

1. Can one machine copy both plus and minus? Can one machine copy both 0 and [[0.6; 0.8]]?
2. You send plus or minus with even odds. What is χ, and how does your friend reach it?
3. You send 0, 1, plus or minus, each with chance 1/4. The choice holds 2 bits. What is χ?
4. You send 0 or plus with even odds, and your friend reads along Z. The four chances are 0.5 for 0 with answer 0, 0 for 0 with answer 1, and 0.25 each for plus with either answer. How many bits does he get?
5. Check that the pair states for the two bits 01 and 11 in Step 4 are opposites.
6. In teleportation your result is state 3 and the state was [[0.8; 0.6]]. What does your friend hold before he acts, and what does he do?
7. (Think) Why does teleportation not send anything faster than light?
8. A source sends 0 nine times in ten and 1 one time in ten, as qubits. Into how many qubits can you squeeze a run of 10,000?
9. A fibre loses three photons in ten. How many bits and how many qubits per photon does it carry?
10. A phase flip channel has f = 0.05. How many qubits and how many bits per use does it carry?
11. The two of you share noisy pairs with w = 0.8 instead of perfect ones and use them for dense coding over a perfect line. How many bits per use do you get?
12. (Think) A salesman offers a fibre that loses 60 percent of its photons, together with a code that he says still carries qubits, with no way to talk back. What is your answer?

## Solutions

1. Plus and minus have the overlap 0, so yes. 0 and [[0.6; 0.8]] have the overlap 0.6, which is neither 0 nor 1, so no.
2. The average table is [[0.5, 0; 0, 0.5]], and both states are pure, so χ = 1 bit. He reads along X and learns your bit every time.
3. The average table is again [[0.5, 0; 0, 0.5]], so χ = 1 bit. Half of the 2 bits never reach him, whatever he does.
4. His answers have the chances 0.75 and 0.25, so H of the answer is 0.811 bits. If you sent 0 no doubt is left, and if you sent plus one bit is left, which is 0.5 × 0 + 0.5 × 1 = 0.5 on average. He gets 0.811 − 0.5 = 0.311 bits, less than the 0.399 of the best reading.
5. [[0; 0.7071; 0.7071; 0]] and [[0; 0.7071; −0.7071; 0]] have the overlap 0.5 − 0.5 = 0.
6. He holds [[α; −β]] = [[0.8; −0.6]], and he applies Z.
7. Until your two bits arrive his qubit has the table [[0.5, 0; 0, 0.5]] whatever you teleported, so nothing can be read from it. The two bits travel by phone, no faster than light.
8. The two states are opposites, so S(ρ) = h(0.9) = 0.469, and a long run needs about 0.469 per emitted qubit, 10,000 × 0.469 = 4,690 qubits and a little room above that.
9. By (77), 0.7 bits and 1 − 0.6 = 0.4 qubits per photon.
10. By (78), 1 − h(0.05) = 1 − 0.286 = 0.714 qubits and 1 bit per use.
11. The four pair states each arrive as a noisy pair with S = 0.848, and their average is the pair of two random qubits, with S = 2. By (71), χ = 2 − 0.848 = 1.152 bits per use.
12. He is wrong. By (77) no code carries qubits once half or more of the photons are lost. If his code worked, a second receiver with the lost 60 percent could do even better, and both would end up with the state, which (70) forbids.

## Common mistakes

- Reading no cloning as a ban on copying anything. Known states and opposite states can be copied. Unknown ones cannot.
- Taking χ for what a single reading delivers. It is a cap, and for 0 or plus a single reading stops at 0.399.
- Counting only the sent qubit in dense coding. The other half of the pair was delivered before.
- Leaving the two bits out of teleportation. Without them your friend holds a random qubit.
- Using 1 − 2 × e for bits. That is for qubits, and bits get 1 − e.
- Calling (76) the capacity. It is a lower limit for one use at a time, and for the depolarizing channel the true value is not known.

## All results on one sheet

| What | Formula |
|---|---|
| Copying two states | only if their overlap is 0 or 1 |
| Holevo's bound | bits ≤ χ = S(ρ) − p₁ × S(ρ₁) − p₂ × S(ρ₂) − … |
| One qubit | at most 1 bit |
| 0 or plus | 1 bit known, 0.601 held, 0.399 read |
| Dense coding | a perfect pair + 1 sent qubit carry 2 bits |
| Teleportation | a perfect pair + 2 bits move 1 qubit |
| Compression | S(ρ) stored qubits per emitted qubit |
| Qubits through a channel | at least S(B) − S(A, B) per use |
| Loss line | 1 − e bits and 1 − 2 × e qubits, none from e = 0.5 on |
| Phase flip channel | 1 − h(f) qubits and 1 bit |
| Depolarizing, q = 0.2 | 0.531 bits, 1.152 bits with shared pairs, at least 0.152 qubits |
