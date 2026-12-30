---
title: Sending information: no cloning, Holevo's bound, dense coding, teleportation, compression and capacities
---

## Example 1 · Letters that arrive already noisy

You send 0 or 1 with even odds, and each qubit goes through a bit flip channel with f = 0.1 before your friend reads it. You want Holevo's bound and what a reading along Z gets.

1. The two tables that arrive are [[0.9, 0; 0, 0.1]] and [[0.1, 0; 0, 0.9]], each with the entropy h(0.9) = 0.469.
2. The average table is 0.5 × [[0.9, 0; 0, 0.1]] + 0.5 × [[0.1, 0; 0, 0.9]] = [[0.5, 0; 0, 0.5]], with the entropy 1.
3. By (71), χ = 1 − 0.5 × 0.469 − 0.5 × 0.469 = 0.531 bits.
4. A reading along Z turns this into the bit flip line of page A4, which carries 1 − h(0.1) = 0.531 bits.

Answer: 0.531 bits both ways. When all the tables have the same special directions, the bound is reached by a plain reading, and nothing quantum is left in the problem.

## Example 2 · Sending plus more often than 0

You send 0 one time in four and plus three times in four. You want the cap on what your friend can learn.

1. Both states are pure, so χ = S(ρ).
2. Worked example 1 of part 2 found S(ρ) = 0.484 bits for this device.
3. The choice itself holds h(0.75) = 0.811 bits.

Answer: at most 0.484 bits per qubit. With even odds the cap was 0.601, so for these two states even odds are the better choice.

## Example 3 · Teleporting a state with numbers

You teleport the qubit [[0.6; 0.8]] and get state 2 in your joint reading. You want to know what your friend holds before and after your call.

1. By the table of Step 5 his qubit is [[β; α]] = [[0.8; 0.6]].
2. Before the call he does not know that. All he can say is that he holds [[0.6; 0.8]], [[0.8; 0.6]], [[0.6; −0.8]] or [[−0.8; 0.6]], each with chance 1/4.
3. The four tables are [[0.36, 0.48; 0.48, 0.64]], [[0.64, 0.48; 0.48, 0.36]], [[0.36, −0.48; −0.48, 0.64]] and [[0.64, −0.48; −0.48, 0.36]]. Their average is [[0.5, 0; 0, 0.5]].
4. After the call he applies X: [[0, 1; 1, 0]] × [[0.8; 0.6]] = [[0.6; 0.8]].

Answer: before the call he holds the centre of the ball, and after it he holds your state. The two bits you phoned him say which gate to use, and they say nothing about 0.6 and 0.8.

## Example 4 · A fibre that loses one photon in five

Your fibre loses one photon in five, and your friend sees which ones are missing. You want the bits and the qubits it carries, and what happens when you put two such fibres in a row.

1. One fibre: 1 − 0.2 = 0.8 bits per photon and 1 − 0.4 = 0.6 qubits per photon, by (77).
2. Two fibres in a row: a photon survives with chance 0.8 × 0.8 = 0.64, so e = 0.36.
3. That gives 0.64 bits and 1 − 0.72 = 0.28 qubits per photon.
4. Four in a row: a photon survives with chance 0.64 × 0.64 = 0.4096, so e = 0.5904, which is above one half.

Answer: one fibre carries 0.6 qubits per photon, two in a row carry 0.28, and four in a row carry none, while the bits only fall to 0.41. This is why a long quantum link needs stations in between.

## Example 5 · A quiet depolarizing channel

A chip has depolarizing noise with q = 0.04. You want the three numbers of Step 8 for it.

1. The four numbers λ of the pair are 1 − 0.03 = 0.97 and three times 0.01.
2. 1 ÷ 0.97 = 1.03093, and log₂ 1.03093 = 0.01323 ÷ 0.30103 = 0.044. log₂ 100 = 2 ÷ 0.30103 = 6.644.
3. S(A, B) = 0.97 × 0.044 + 0.03 × 6.644 = 0.0427 + 0.1993 = 0.242 bits.
4. Qubits: at least 1 − 0.242 = 0.758 per use.
5. Bits: the flip chance is 0.02. 1 ÷ 0.02 = 50, and log₂ 50 = 1.69897 ÷ 0.30103 = 5.644. 1 ÷ 0.98 = 1.02041, and log₂ 1.02041 = 0.00877 ÷ 0.30103 = 0.029. So h(0.02) = 0.02 × 5.644 + 0.98 × 0.029 = 0.1129 + 0.0284 = 0.141, and the capacity is 1 − 0.141 = 0.859 bits.
6. Bits with shared pairs: 2 − 0.242 = 1.758.

Answer: at least 0.758 qubits, 0.859 bits, or 1.758 bits with shared pairs. The same noise costs qubits about one and a half times as much as bits, because qubits suffer from phase flips as well.
