---
title: Codes inside codes: the threshold
tools: 3
---

A code turns the error rate p of its qubits into a smaller error rate P of the stored qubit. This part puts such a code inside itself again and again and follows the error rate from level to level. It needs only chances and logarithms. You will see where the threshold comes from, how many qubits a given target costs, and what changes when the checks have errors themselves.

## Step 1 · One level

Take Steane's code and look at one kind of error, X or Z. By (84) it fails if two or more of the seven qubits are hit. Every pair of qubits is hit with the chance p × p, and by (T2) the chance that at least one of the 21 pairs is hit is at most the sum.

> P ≤ c × p^2 with c = 21 ……… (98)

For small p this is nearly exact. Other codes with distance 3 have other numbers c. For the five-qubit code it is C(5, 2) = 10 pairs, with every kind of error counted together.

## Step 2 · Two levels, and many

Now let each of the seven qubits be a stored qubit of another Steane code. Seen from above, a qubit has the error rate P in place of p. Put it into (98).

1. Two levels: c × P^2 = c × (c × p^2)^2 = c^3 × p^4.
2. This gets untidy, so multiply the rate by c once and look at the number x = c × p. One level turns it into c × P = c × c × p^2 = (c × p)^2 = x^2.
3. So one level squares x. Two levels square it twice, and L levels square it L times.
4. Squaring L times gives the exponent 2 × 2 × … × 2 with L factors, which is 2^L.

> after L levels: c × P_L = (c × p)^(2^L) ……… (99)

With p = 0.001 it is x = 0.021. The levels give 0.000441, 0.000000194 and so on, and dividing by 21 you get the error rates.

| Levels L | Qubits | Error rate |
|---|---|---|
| 0 | 1 | 0.001 |
| 1 | 7 | 2.1 × 10^(−5) |
| 2 | 49 | 9.3 × 10^(−9) |
| 3 | 343 | 1.8 × 10^(−15) |
| 4 | 2,401 | 6.8 × 10^(−29) |

## Step 3 · The threshold

Squaring a number below 1 makes it smaller, and squaring a number above 1 makes it larger. So everything depends on whether x = c × p is below 1.

> below p = 1 ÷ c every level helps, above it every level hurts ……… (100)

For c = 21 that is p = 0.0476. This number is the threshold. At p = 0.06 you start with x = 1.26, and the levels give 1.59, 2.52 and 6.35. As error rates that is 0.076, 0.12 and 0.30. The formula overshoots in that region, since it counts rounds with three errors several times. With the exact formula (84) the numbers are 0.0618, 0.0651 and 0.0715, and they still go up.

::: story 41
0 word 0 0 below the threshold: x = 0.7
0 word 46 0 above it: x = 1.1
0 cols 2 8 36 24/2.3 | 0.7 g 0.7 / 0 ; 1:0.49 g 0.49 / 1 ; 2:0.24 g 0.24 / 2 ; 3:0.058 g 0.058 / 3
0 cols 48 8 36 24/2.3 | 1.1 r 1.1 / 0 ; 1:1.21 r 1.21 / 1 ; 2:1.46 r 1.46 / 2 ; 3:2.14 r 2.14 / 3
0 word 2 37.6 levels
0 word 48 37.6 levels
0 says Two machines. On the left x = c × p is 0.7, on the right it is 1.1. They do not differ by much.
1 says One level squares both numbers. The left one goes down to 0.49, and the right one goes up to 1.21.
2 says The next level squares them again. The distance between the two machines grows.
3 says After three levels the left one is at 0.058 and falls faster and faster. The right one is at 2.14 and climbs.
3 note One is the border
cap Each column is the square of the one before it.
:::

## Step 4 · The exact border

Where does the exact formula (84) neither help nor hurt? You need P = p, which means 1 − (1 − p)^7 − 7 × p × (1 − p)^6 = p. There is no short way to solve this, so try numbers.

1. p = 0.05 gives 0.0444, which is smaller. The code helps.
2. p = 0.06 gives 0.0618, which is larger. The code hurts.
3. Between them, p = 0.058 gives 0.05812, which is still larger, and p = 0.0578 gives 0.05776, which is smaller.

> exact border for Steane's code with perfect checks: about p = 0.0579 ……… (101)

So the quick value 1 ÷ 21 = 0.0476 was on the safe side.

## Step 5 · How many levels for a target

You want an error rate of at most ε (the letter is called epsilon). Solve (99) for L.

1. (c × p)^(2^L) ≤ c × ε.
2. Take logarithms: 2^L × log (c × p) ≤ log (c × ε), by (T5).
3. Both logarithms are below 0, because both numbers are below 1. If you divide by a number below 0, the sign turns around.

> 2^L ≥ log (c × ε) ÷ log (c × p), and the code has 7^L qubits ……… (102)

For p = 0.001 and ε = 10^(−12) it is log₁₀ (21 × 10^(−12)) = −10.678 and log₁₀ 0.021 = −1.678. The quotient is 6.36. 2^2 = 4 is too small and 2^3 = 8 is enough, so you need three levels and 343 qubits.

## Step 6 · Qubits against error rate

With N = 7^L qubits, how does 2^L grow with N? By (T5), log N = L × log 7, so L = log N ÷ log 7, and log (2^L) = L × log 2 = log N × (log 2 ÷ log 7). The bracket is 0.30103 ÷ 0.84510 = 0.356.

> 2^L = N^0.356, so P_L = (1 ÷ c) × (c × p)^(N^0.356) ……… (103)

If you want the number of correct digits of the result to double, you need one level more, which is seven times as many qubits. The surface code of stage 3 needs about four times as many qubits for the same step.

## Step 7 · How good could it be?

L levels of a code with distance 3 make a code with distance 3^L. To change the stored qubit you have to change three blocks, in each of them three smaller blocks, and so on. By (49) such a code could repair up to (3^L − 1) ÷ 2 errors.

> distance of L levels: 3^L ……… (104)

But the repair level by level that we have used here fails earlier. It is enough if two qubits fail in each of two blocks, which is four errors, and every further level doubles that number.

> level by level, 2^L errors at bad places are enough to fail ……… (105)

For L = 2 the distance is 9 and four errors could always be repaired, but four errors already fool the simple repair. The lower levels throw information away. If each block also reported how sure it is of its repair, the upper level could do better. Stage 3 of the course is about finding repairs that use everything the checks have said.

## Step 8 · When the checks have errors too

So far the checks were perfect. In a real round every CNOT, every helper and every reading can go wrong. Let there be G places in a round where that can happen, each with the chance p, and suppose the circuit is built so carefully that a single error never spoils the stored qubit. Then at least two are needed, and Step 1 works again with G in place of 7.

> with errors in G places of a round: c ≤ C(G, 2), and the threshold is at least 1 ÷ C(G, 2) ……… (106)

For G = 100 there are 4,950 pairs, and the threshold is at least 0.0002. That is about 240 times lower than for perfect checks. In 2005 Panos Aliferis, Daniel Gottesman and John Preskill counted the bad pairs of the seven-qubit code one by one with the help of a computer and proved a threshold of at least 0.0000273. Tests on ordinary computers put the true value for this kind of code more than ten times higher, because a proof has to assume the worst in every place.

How to build a circuit in which one error never spoils the stored qubit is the subject of stage 4. If that is done, (99) holds with the new c, and so does everything that followed from it.

> threshold theorem: if p is below the threshold, a program with any number of steps can be run with an error as small as you like, and the number of extra qubits and gates grows only slowly ……… (107)

To see how slowly, let the program have M steps. Then it needs an error rate of about 1 ÷ M per step. By (102) the number 2^L grows like the logarithm of M, and the number of qubits grows like a power of that logarithm. If the program becomes a thousand times longer, one more level is usually enough.
