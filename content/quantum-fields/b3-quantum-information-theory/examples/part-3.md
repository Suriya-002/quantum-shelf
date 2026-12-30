---
title: Channels: the list of events, the two rules, the environment picture, the fingerprint
---

## Example 1 · A bit flip on the state between 0 and plus

A qubit from the device that makes 0 or plus goes through the bit flip channel with f = 0.1. You want its new table and its new entropy.

1. The table before is [[0.75, 0.25; 0.25, 0.25]]. X from both sides turns it into [[0.25, 0.25; 0.25, 0.75]].
2. By (25): 0.9 × [[0.75, 0.25; 0.25, 0.25]] + 0.1 × [[0.25, 0.25; 0.25, 0.75]] = [[0.7, 0.25; 0.25, 0.3]].
3. The arrow was (0.5, 0, 0.5). By (26) it becomes (0.5, 0, 0.8 × 0.5) = (0.5, 0, 0.4), and the table of line 2 says the same: z = 0.7 − 0.3 = 0.4 and x = 0.5.
4. The length is r = √(0.25 + 0.16) = √0.41 = 0.6403.
5. The entropy is h((1 + 0.6403) ÷ 2) = h(0.8202). 1 ÷ 0.8202 = 1.21921, and log₂ 1.21921 = 0.08608 ÷ 0.30103 = 0.286. 1 ÷ 0.1798 = 5.56174, and log₂ 5.56174 = 0.74521 ÷ 0.30103 = 2.476. So S = 0.8202 × 0.286 + 0.1798 × 2.476 = 0.2346 + 0.4452 = 0.680 bits.

Answer: the table is [[0.7, 0.25; 0.25, 0.3]], and the entropy has risen from 0.601 to 0.680 bits. The x part of the arrow came through unharmed and the z part paid.

## Example 2 · Waiting twice as long

A qubit in the state 1 waits on a chip, and in each microsecond it loses its energy with chance 0.36. You want to know what two microseconds do to it, and what they do to plus.

1. After one microsecond the chance of a 1 is 0.64. By (31), z goes from −1 to 0.36 + 0.64 × (−1) = −0.28, and (1 − (−0.28)) ÷ 2 = 0.64 agrees.
2. After the second one the chance of a 1 is 0.64 × 0.64 = 0.4096.
3. For plus, the sideways part shrinks by 0.8 each time: 0.8 × 0.8 = 0.64.
4. So two rounds with g = 0.36 act like one round with g = 1 − 0.4096 = 0.5904, and √0.4096 = 0.64 confirms the sideways part.

Answer: after two microseconds a 1 is still a 1 with chance 0.41, and plus has kept 0.64 of its sideways part. The sideways part after two microseconds equals the chance of a 1 after one, which is the statement that T2 is twice T1 when energy loss is the only noise.

## Example 3 · Is this list a channel?

A colleague describes a loss process with two tables, [[1, 0; 0, 0.8]] and [[0, 0.6; 0, 0]]. Another one uses [[1, 0; 0, 0.8]] and [[0, 0.5; 0, 0]]. You want to know which of the two is a channel.

1. The first table is its own dagger, and [[1, 0; 0, 0.8]] × [[1, 0; 0, 0.8]] = [[1, 0; 0, 0.64]].
2. The second table of the first list, laid on its side, is [[0, 0; 0.6, 0]], and [[0, 0; 0.6, 0]] × [[0, 0.6; 0, 0]] = [[0, 0; 0, 0.36]].
3. The sum is [[1, 0; 0, 0.64]] + [[0, 0; 0, 0.36]] = [[1, 0; 0, 1]], which is I. Rule (33) holds.
4. For the other list the second term is [[0, 0; 0.5, 0]] × [[0, 0.5; 0, 0]] = [[0, 0; 0, 0.25]], and the sum is [[1, 0; 0, 0.89]].

Answer: the first list is a channel and the second is not. With the second one, a qubit in 1 would end up somewhere with a total chance of only 0.89, so an event is missing from the list.

## Example 4 · Depolarizing plus in two ways

Plus goes through the depolarizing channel with q = 0.2. You want the result from (28) and from (29).

1. From (28): 0.8 × [[0.5, 0.5; 0.5, 0.5]] + 0.2 × [[0.5, 0; 0, 0.5]] = [[0.5, 0.4; 0.4, 0.5]].
2. From (29), nothing happens with chance 0.85, and each of X, Y and Z has the chance 0.05.
3. X leaves plus as it is, and Y and Z both turn it into minus. So plus is still plus with chance 0.85 + 0.05 = 0.9 and has become minus with chance 0.05 + 0.05 = 0.1.
4. 0.9 × [[0.5, 0.5; 0.5, 0.5]] + 0.1 × [[0.5, −0.5; −0.5, 0.5]] = [[0.5, 0.4; 0.4, 0.5]].

Answer: the same table by both routes, with the arrow (0.8, 0, 0). A reading along X gives the answer plus nine times in ten.

## Example 5 · Reading a fingerprint

A lab sends half of a perfect pair through an unknown channel and finds the table [[0.5, 0, 0, 0.4; 0, 0, 0, 0; 0, 0, 0, 0; 0.4, 0, 0, 0.5]]. You want to know which channel it is.

1. The upper left block times 2 is [[1, 0; 0, 0]]. By (35) the channel leaves a qubit in 0 as it is.
2. The lower right block times 2 is [[0, 0; 0, 1]]. A qubit in 1 stays as it is too.
3. The upper right block times 2 is [[0, 0.8; 0, 0]], where the input was |0⟩⟨1| = [[0, 1; 0, 0]]. So the channel multiplies that corner by 0.8, and the lower left block says the same of the other one.
4. A channel that keeps the diagonal and multiplies the corners by 1 − 2f is the phase flip channel. With 1 − 2f = 0.8, f = 0.1.

Answer: it is the phase flip channel with a flip chance of one in ten. One state, measured often enough, has told you what the channel does to every input.
