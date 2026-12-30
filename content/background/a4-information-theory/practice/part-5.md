---
title: Codes: repetition, parity checks, the Hamming code, and the idea behind Shannon's theorem
---

## Practice sums

1. You send every bit three times down a line that flips three bits in ten. What is the chance of a wrong bit after the vote?
2. Work out 9 choose 2 and 9 choose 7.
3. You send every bit four times, and your friend tosses a coin when the vote is tied. Work out the chance of a wrong bit on the line that flips one in ten, and compare it with three copies.
4. What is the chance of exactly two flips in a block of seven bits on the line that flips one in ten?
5. Encode the message 1, 1, 0, 1 with the Hamming code.
6. Your friend receives 0, 1, 0, 1, 1, 0, 0. Which message was sent, if at most one bit was flipped?
7. He receives 1, 1, 1, 1, 1, 1, 0. Which message was sent, if at most one bit was flipped?
8. A code of the Hamming family has 5 check bits. Find its block length, its message bits and its rate.
9. (Think) Can three check bits protect five message bits against one flip?
10. A Hamming block of seven goes down a line that flips five bits in a hundred. What is the chance that it is read wrong?
11. Check formula (52) for a block of 20 bits and at most 2 flips.
12. On a line that flips five bits in a hundred you use blocks of 1,000 bits. By the count of Step 11, about how many message bits can one block carry at most?
13. In Step 12 your friend keeps the reach of 120 flips, and you raise the number of codewords from 2^400 to 2^450. What does (55) say now? And what does it say for 2^480 codewords?
14. (Think) The seven-copy code and the Hamming code both use blocks of seven bits. Compare what each of them repairs and what each of them carries.

## Solutions

1. By (47) the vote fails with 2 or 3 flips: 3 × 0.3^2 × 0.7 + 0.3^3 = 0.189 + 0.027 = 0.216. That is down from 0.3 with no code, a small gain for a third of the rate.
2. By (T9), 9 choose 2 = (9 × 8) ÷ (2 × 1) = 72 ÷ 2 = 36. By rule 9c, choosing 7 places out of 9 is the same job as choosing the 2 to leave, so 9 choose 7 is 36 as well.
3. Three or four flips are wrong for sure: 4 × 0.1^3 × 0.9 + 0.1^4 = 0.0036 + 0.0001 = 0.0037. Two flips make a tie. There are 4 choose 2 = (4 × 3) ÷ (2 × 1) = 6 ways to place them, so the chance of a tie is 6 × 0.1^2 × 0.9^2 = 6 × 0.01 × 0.81 = 0.0486. The coin gets half of the ties wrong, so the chance of a wrong bit is 0.0037 + 0.0486 ÷ 2 = 0.0037 + 0.0243 = 0.028. That is what three copies gave. The fourth copy bought nothing, which is why the repetition code uses odd numbers of copies.
4. By (46) and the table of Tool 9: 21 × 0.1^2 × 0.9^5 = 21 × 0.01 × 0.59049 = 0.1240.
5. Circle 1 holds message bits 1, 2, 4, which are 1, 1, 1. Three 1s, so check bit 1 is 1. Circle 2 holds message bits 1, 3, 4, which are 1, 0, 1. Two 1s, so check bit 2 is 0. Circle 3 holds message bits 2, 3, 4, which are 1, 0, 1. Two 1s, so check bit 3 is 0. You send 1, 1, 0, 1, 1, 0, 0.
6. Circle 1: message bits 1, 2, 4 and check bit 1 are 0, 1, 1, 1. Three 1s, odd. Circle 2: message bits 1, 3, 4 and check bit 2 are 0, 0, 1, 0. One 1, odd. Circle 3: message bits 2, 3, 4 and check bit 3 are 1, 0, 1, 0. Two 1s, even. Circles 1 and 2 are odd, which names message bit 1. Flipped back, the block is 1, 1, 0, 1, 1, 0, 0, the block of sum 5, and the message is 1, 1, 0, 1.
7. Circle 1: message bits 1, 2, 4 and check bit 1 are 1, 1, 1, 1. Four 1s, even. Circle 2: message bits 1, 3, 4 and check bit 2 are 1, 1, 1, 1. Four 1s, even. Circle 3: message bits 2, 3, 4 and check bit 3 are 1, 1, 1, 0. Three 1s, odd. Only circle 3 is odd, so check bit 3 was flipped, and the message is 1, 1, 1, 1.
8. By (49) with its two sides equal, the block length is 2^5 − 1 = 31. The message bits are 31 − 5 = 26, and by (48) the rate is 26 ÷ 31 = 0.839.
9. No. The block would have 5 + 3 = 8 bits, so your friend would have to tell 8 + 1 = 9 cases apart, and three circles show only 2^3 = 8 patterns. Formula (49) fails, since 8 is not at least 9. Two different flips would give the same pattern of odd circles, and he could not tell which of them to undo.
10. Powers of 0.95: 0.95^2 = 0.9025, then 0.95^4 = 0.9025 × 0.9025 = 0.814506, then 0.95^6 = 0.814506 × 0.9025 = 0.735092, and 0.95^7 = 0.735092 × 0.95 = 0.698337. One flip has the chance 7 × 0.05 × 0.735092 = 0.257282. The block is right with chance 0.698337 + 0.257282 = 0.955619 and wrong with chance 1 − 0.955619 = 0.044381, which is about 44 in a thousand.
11. The count is 1 + 20 + 190 = 211, where 20 choose 2 = (20 × 19) ÷ (2 × 1) = 380 ÷ 2 = 190. The share of flips is 2 ÷ 20 = 0.1, so the right side is 2^(20 × 0.469) = 2^9.38. That lies between 2^9 = 512 and 2^10 = 1,024, and a calculator gives about 666. So 211 ≤ 666, as (52) says.
12. Practice sum 2 of part 4 found h(0.05) = 0.286. By Step 10 a cloud holds about 2^(1,000 × 0.286) = 2^286 blocks, so by (53) there is room for about 2^(1,000 − 286) = 2^714 codewords. That is 714 message bits, a rate of 0.714, which is the capacity (41) of this line.
13. For 2^450 codewords the second part of (55) is 2^450 × 2^530 ÷ 2^(1,000) = 2^(−20), which is about one in a million, since 2^20 = 1,048,576. The first part stays 0.017, so a code with a rate of 0.45 and under 2 wrong blocks in a hundred exists at this block length. For 2^480 codewords the second part is 2^480 × 2^530 ÷ 2^(1,000) = 2^10 = 1,024. No chance is above 1, so here (55) says nothing at all. That does not prove that no such code exists. It shows that this reach is too wide for that rate, and that rates nearer to 0.531 need longer blocks and a tighter reach.
14. The seven-copy code has two codewords, 0000000 and 1111111, which differ in 7 places. By (50) with 7 = 2 × 3 + 1 it repairs up to 3 flips, and it carries 1 message bit per block, a rate of 0.143. The Hamming code has 16 codewords that differ in at least 3 places. It repairs 1 flip and carries 4 message bits, a rate of 0.571. More codewords in the same space have to sit closer together, so in a short block you pay for rate with protection. Long blocks are what lets the codes of Shannon's theorem have enough of both.

## Common mistakes

- Leaving out the number of ways. One flip among three copies has the chance 3 × 0.081, not 0.081, because any of the three can be the flipped one.
- Counting the vote as wrong only when every copy is flipped. A majority of flipped copies is enough.
- Taking a check bit for a repair. One check bit tells your friend that a block is wrong and nothing about where.
- Taking a passed check for proof. Two flips pass a single check bit, and they send the Hamming code to a wrong codeword.
- Setting a check bit from the wrong bits. Check bit 1 is set from the message bits in circle 1, and when your friend counts a circle, its check bit counts too.
- Comparing codes by their errors alone. Seven copies beat the Hamming code on errors and lose badly on rate, and a fair comparison looks at both.
- Reading (53) as an exact count. It is a rough count for long blocks, and of the two only (51) is exact.
- Reading Shannon's theorem as a recipe. It says that good codes exist and how good they can be. It does not say how to find one that your friend can decode.

## All results on one sheet

| What | Formula |
|---|---|
| Exactly k flips among n bits | (n choose k) × f^k × (1 − f)^(n − k) |
| A vote over n copies goes wrong | the line above for every k above half of n, added up |
| Rate of a code | message bits ÷ sent bits |
| Three, five and seven copies at one flip in ten | a wrong bit with chance 0.028, 0.00856 and 0.002728 |
| Check bits needed to place one flip | 2^(check bits) ≥ block length + 1 |
| The Hamming code | 4 message bits and 3 check bits, rate 0.571, repairs 1 flip |
| The gap between codewords | at least 2 × t + 1 places repairs up to t flips |
| Room for a code that repairs one flip | codewords × (1 + block length) ≤ 2^(block length) |
| Patterns with at most k flips among n bits | at most 2^(n × h(k ÷ n)), for k up to half of n |
| The count behind the capacity | codewords × 2^(n × h(f)) ≤ 2^n, roughly, so rate ≤ 1 − h(f) |
| A code picked at random | error ≤ chance of more flips than the reach + codewords × blocks within reach ÷ 2^n |
