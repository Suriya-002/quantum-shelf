---
title: Monogamy: nothing left for a third, the budget of shares, and why a key is safe
---

## Practice sums

1. A pair is in a pure state, and the arrow of your half is 0.6 long. Find the share and C.
2. Your share with your friend is 0.7. How large can your share with a third person be?
3. C with your friend is 0.8. How large can C with a third person be?
4. You treat five partners alike. What are the largest share and the largest C that each can have?
5. Four qubits are in a W state, with a single 1 among them and the number 0.5 in front of each part. Find C and the share for two of them, and check the budget. (Your own qubit is 1 with chance 1/4.)
6. S(A given B) = −0.4. What do you know about S(A given C)?
7. Your two tests find 1 error in 100 along Z and 4 in 100 along X. How many pairs in 100 are perfect at least?
8. How much can a spy know about each of your bits along Z in sum 7?
9. How many secret bits per pair do you get in sum 7?
10. You test only along Z and find no errors at all. What is the length of the key that you can be sure of?
11. A table of a pair has 0.4 at 00, 0.4 at 11, 0.1 at 01, 0.1 at 10 and 0.3 in the two outer corners. Find C.
12. (Think) You send half of a perfect pair to your friend, and a third person catches it on the way and keeps it. With whom are you entangled now?
13. (Think) Why can the spy not keep a copy of every qubit that passes and let the original through?

## Solutions

1. By (95) the share is 1 − 0.36 = 0.64, and C = √0.64 = 0.8.
2. By (98) at most 1 − 0.7 = 0.3.
3. The share with your friend is 0.64. That leaves 0.36, so C is at most √0.36 = 0.6.
4. By (99) the share is at most 1/5 = 0.2, and C is at most √0.2 = 0.447.
5. As in worked example 1, C = 2 × 0.5 × 0.5 = 0.5 and the share is 0.25. You have three partners, so the sum is 0.75. Your arrow is 1 − 2 × 1/4 = 0.5 long, and 1 − 0.25 = 0.75. The budget is used up.
6. By (100) it is at least 0.4.
7. By (101) at least 100 − 1 − 4 = 95.
8. By (102) at most h(0.04) = 0.04 × 4.6439 + 0.96 × 0.0589 = 0.1858 + 0.0565 = 0.242 bits.
9. h(0.01) = 0.01 × 6.6439 + 0.99 × 0.0145 = 0.0664 + 0.0144 = 0.081. By (103) you get 1 − 0.081 − 0.242 = 0.677 bits.
10. None. Without the test along X you have to reckon with f = 0.5, and then the spy may know h(0.5) = 1 bit of every bit. Matching cards would pass your test and be known to her completely.
11. By (96), v = 0.3 and p = q = 0.1, so C = 2 × (0.3 − √0.01) = 2 × 0.2 = 0.4.
12. With the third person, completely. By (94) your friend has no link with your qubit at all, whatever he receives in its place.
13. By (70) nobody can copy an unknown qubit. Anything she does learn leaves a trace in the pair, and your two tests look for that trace.

## Common mistakes

- Adding concurrences. Only their squares go into the budget. For W the concurrences add up to 1.33, and the shares to 0.89.
- Taking a share of 0 with each partner for no entanglement. In a GHZ state the link belongs to all three.
- Testing one direction only. Matching along Z alone is something that cards can do.
- Taking a limit for a promise. Passing (98) does not mean that such a state exists, and (100) may still forbid it.
- Forgetting that the tested pairs are used up. They cannot go into the key.
- Mixing up the two error rates. The errors along Z cost you the repair, and the errors along X tell you what the spy may know about your answers along Z.

## All results on one sheet

| What | Formula |
|---|---|
| A pair in a pure state | split from everything else |
| Share of a pure pair | C × C = 1 − r × r |
| C of a table with one pair of corners v | 2 × (v − √(p × q)), or 0 |
| A pair inside a pure three | share ≤ (1 + r₃ × r₃ − r₁ × r₁ − r₂ × r₂) ÷ 2 |
| The budget | the shares add up to at most 1 − r₁ × r₁ |
| n partners treated alike | share with each ≤ 1 ÷ n |
| With entropies | S(A given B) + S(A given C) ≥ 0 |
| Two tests | at least 1 − b − f of the pairs are perfect |
| What the spy knows about a bit along Z | at most h(f), with f from the test along X |
| Length of the key per pair | at least 1 − h(b) − h(f) |
| Why a code works | what the environment has not learned, a gate on the code brings back |
