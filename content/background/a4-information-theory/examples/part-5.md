---
title: Codes: repetition, parity checks, the Hamming code, and the idea behind Shannon's theorem
---

## Example 1 · Five copies on a worse line

Let's say the line flips two bits in ten, and you send every bit five times. You want the chance that your friend's vote goes wrong, and you want to compare it with three copies.

1. Here f = 0.2 and 1 − f = 0.8. By (47) the vote over five copies fails with 3, 4 or 5 flips.
2. Three flips, by (46): 10 × 0.2^3 × 0.8^2 = 10 × 0.008 × 0.64 = 0.0512.
3. Four flips: 5 × 0.2^4 × 0.8 = 5 × 0.0016 × 0.8 = 0.0064.
4. Five flips: 0.2^5 = 0.00032.
5. Together: 0.0512 + 0.0064 + 0.00032 = 0.05792.
6. Three copies on the same line fail with 2 or 3 flips: 3 × 0.2^2 × 0.8 + 0.2^3 = 0.096 + 0.008 = 0.104.

Answer: about 58 wrong bits in a thousand with five copies, against 104 with three copies and 200 with no code. On the line that flips one in ten, five copies cut the errors to about a twelfth. Here they cut them to between a third and a quarter. Repeating helps less the worse the line is, and at a flip chance of one half it does not help at all, because then every copy is a coin toss and so is the vote.

## Example 2 · Encoding a message with the Hamming code

You want to send the message 0, 1, 1, 0 with the code of Step 5.

1. Circle 1 holds message bits 1, 2 and 4, which are 0, 1, 0. That is one 1, an odd number, so by (T10) check bit 1 is 1.
2. Circle 2 holds message bits 1, 3 and 4, which are 0, 1, 0. One 1 again, so check bit 2 is 1.
3. Circle 3 holds message bits 2, 3 and 4, which are 1, 1, 0. Two 1s, an even number, so check bit 3 is 0.
4. The block is 0, 1, 1, 0, 1, 1, 0.
5. Check each circle with its check bit included. Circle 1 holds 0, 1, 0, 1. Circle 2 holds 0, 1, 0, 1. Circle 3 holds 1, 1, 0, 0. Each of them has two 1s.

Answer: you send 0110110. Four of the seven bits are your message as it stands, and the other three are worked out from it, so they tell your friend nothing new. They are redundancy in the sense of lesson 6.

## Example 3 · Repairing two blocks

Your friend receives the block 1, 1, 1, 0, 1, 1, 0 and after it the block 1, 0, 1, 1, 0, 1, 1. He wants the two messages.

1. First block, circle 1: message bits 1, 2, 4 and check bit 1 are 1, 1, 0, 1. Three 1s, odd.
2. Circle 2: message bits 1, 3, 4 and check bit 2 are 1, 1, 0, 1. Three 1s, odd.
3. Circle 3: message bits 2, 3, 4 and check bit 3 are 1, 1, 0, 0. Two 1s, even.
4. Circles 1 and 2 are odd and circle 3 is even. By the table of Step 5 that names message bit 1. He flips it and has 0, 1, 1, 0, 1, 1, 0, the block of example 2, so the message is 0, 1, 1, 0.
5. Second block, circle 1: message bits 1, 2, 4 and check bit 1 are 1, 0, 1, 0. Two 1s, even.
6. Circle 2: message bits 1, 3, 4 and check bit 2 are 1, 1, 1, 1. Four 1s, even.
7. Circle 3: message bits 2, 3, 4 and check bit 3 are 0, 1, 1, 1. Three 1s, odd.
8. Only circle 3 is odd, and the table names check bit 3. The message bits were never touched, and the message is 1, 0, 1, 1.

Answer: 0110 and 1011. In the second block the flip hit a check bit, and the code handles that the same way as a flip in the message, because every one of the seven bits has its own pattern of circles.

## Example 4 · Two flips fool the code

You send 1, 0, 1, 1, 0, 1, 0, the block of Step 5. This time the line flips two bits, message bit 1 and check bit 2, and your friend receives 0, 0, 1, 1, 0, 0, 0.

1. Circle 1: message bits 1, 2, 4 and check bit 1 are 0, 0, 1, 0. One 1, odd.
2. Circle 2: message bits 1, 3, 4 and check bit 2 are 0, 1, 1, 0. Two 1s, even. Both flipped bits sit in this circle, and by rule 10c two flips leave a circle even.
3. Circle 3: message bits 2, 3, 4 and check bit 3 are 0, 1, 1, 0. Two 1s, even.
4. Only circle 1 is odd, so by the table he flips check bit 1 and has 0, 0, 1, 1, 1, 0, 0.
5. All three circles are even now, so nothing tells him that anything is wrong. He reads the message 0, 0, 1, 1, and you sent 1, 0, 1, 1.

Answer: the message comes out wrong in its first bit, and he cannot know it. The block he ends up with differs from yours in three places, the two that the line flipped and the one he flipped himself, and it is another codeword. This is rule (50) seen from the other side. With a gap of 3 the code repairs one flip, and a second flip carries the block into the cloud of a neighbouring codeword. By Step 8 two or more flips hit about 15 blocks in a hundred on the line that flips one in ten.

## Example 5 · Four message bits on a line that flips one bit in a hundred

Step 8 gave three numbers for this line without showing the work. Here f = 0.01 and 1 − f = 0.99.

1. Powers of 0.99, by squaring as in rule 7b: 0.99^2 = 0.9801, and 0.99^4 = 0.9801 × 0.9801 = 0.960596. Then 0.99^6 = 0.960596 × 0.9801 = 0.94148, and 0.99^7 = 0.94148 × 0.99 = 0.932065.
2. With no code all four bits are right with chance 0.99^4 = 0.960596, so the chance that they are not all right is 1 − 0.960596 = 0.039404.
3. With three copies, one vote goes wrong with chance 3 × 0.01^2 × 0.99 + 0.01^3 = 0.000297 + 0.000001 = 0.000298, by (47). So one vote is right with chance 1 − 0.000298 = 0.999702.
4. The four votes have nothing to do with each other, so by rule 1b all four are right with chance 0.999702^4. Squaring twice: 0.999702 × 0.999702 = 0.999404, and 0.999404 × 0.999404 = 0.998808. The chance that they are not all right is 1 − 0.998808 = 0.001192.
5. With the Hamming code the block is right with no flip or one flip. No flip: 0.99^7 = 0.932065. One flip: 7 × 0.01 × 0.99^6 = 7 × 0.01 × 0.94148 = 0.065904.
6. Together: 0.932065 + 0.065904 = 0.997969, so the block is wrong with chance 1 − 0.997969 = 0.002031.

| Four message bits sent | Sent bits | Rate | Chance that the four are not all right |
|---|---|---|---|
| with no code | 4 | 1 | 0.0394 |
| as three copies of each | 12 | 0.333 | 0.0012 |
| in one Hamming block | 7 | 0.571 | 0.0020 |

Answer: on this line the Hamming code cuts the wrong blocks from 39 in a thousand to 2 in a thousand and still sends 4 message bits in every 7. Three copies get down to about 1 in a thousand and need 12 sent bits for the same 4. Part 4 found the capacity of this line to be 0.919, so both codes still run far below what the line allows.

## Example 6 · Will the clouds fit?

Someone offers you a code for the line that flips one bit in ten. It has blocks of 1,000 bits, and each block carries 600 message bits. You want to know whether it can work, and what the count says about 500 message bits.

1. A code with 600 message bits has 2^600 codewords, by formula (1).
2. Each codeword needs a cloud of the blocks that the line is likely to turn it into. Take only the blocks that lie exactly 100 flips away. Their number is 1,000 choose 100, and a computer finds it to be about 2^464. Formula (52) agrees, since it puts the patterns with at most 100 flips at no more than 2^469.
3. The clouds together would need 2^600 × 2^464 = 2^(1,064) blocks, by rule 3a.
4. There are only 2^(1,000) blocks. The clouds ask for 2^(1,064) ÷ 2^(1,000) = 2^64 times as many as exist, so on average every block would lie in 2^64 clouds at once.
5. Now 500 message bits. The clouds need 2^500 × 2^464 = 2^964 blocks, which is less than 2^(1,000). The count leaves room.

Answer: the code with 600 message bits cannot work. Its rate of 0.6 is above the capacity 0.531, and the count (53) shows why no cleverness helps: the clouds do not fit. For 500 message bits the count has no objection, but a count that leaves room does not hand you a code. Step 12 found one at the rate 0.4 for blocks of this length, and rates closer to 0.531 need longer blocks.
