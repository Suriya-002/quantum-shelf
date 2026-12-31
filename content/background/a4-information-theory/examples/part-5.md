---
title: Codes: repetition, parity checks, the Hamming code, and the idea behind Shannon's theorem
---

## Example 1 · Five copies on a worse line

Let's say the line flips two bits in ten, and you send every bit five times. You want the chance that your friend's vote goes wrong, and you want to compare it with three copies.

::: steps 60
0 word 0 0 five copies of a 0, and what may arrive
0-0 box 0 4.6 5.6 5.6 y 0
0-0 box 6.4 4.6 5.6 5.6 y 0
0-0 box 12.8 4.6 5.6 5.6 y 0
0-0 box 19.2 4.6 5.6 5.6 y 0
0-0 box 25.6 4.6 5.6 5.6 y 0
0 sum chance that the vote goes wrong = ?
0 says The line flips two bits in ten. You send every bit five times, and your friend takes a vote.
1 box 0 4.6 5.6 5.6 r 1
1 box 6.4 4.6 5.6 5.6 r 1
1 box 12.8 4.6 5.6 5.6 r 1
1 box 19.2 4.6 5.6 5.6 y 0
1 box 25.6 4.6 5.6 5.6 y 0
1.1 box 0 12 5.6 5.6 r 1
1.1 box 6.4 12 5.6 5.6 r 1
1.1 box 12.8 12 5.6 5.6 r 1
1.1 box 19.2 12 5.6 5.6 r 1
1.1 box 25.6 12 5.6 5.6 y 0
1.2 box 0 19.4 5.6 5.6 r 1
1.2 box 6.4 19.4 5.6 5.6 r 1
1.2 box 12.8 19.4 5.6 5.6 r 1
1.2 box 19.2 19.4 5.6 5.6 r 1
1.2 box 25.6 19.4 5.6 5.6 r 1
1 word 35 5.8 3 flips
1.1 word 35 13.2 4 flips
1.2 word 35 20.6 5 flips
1 sum f = 0.2 and 1 − f = 0.8
1 says The vote goes wrong when three, four or all five copies are flipped. So you need the chances of these three cases.
2 word 52 5.8 10 patterns
2.1 word <86.8 5.8 0.0512
2 sum 10 × 0.008 × 0.64 = 0.0512
2 says There are 10 ways to choose which three are flipped. Together they have the chance 0.0512.
3 word 52 13.2 5 patterns
3.1 word <86.8 13.2 0.0064
3 sum 5 × 0.0016 × 0.8 = 0.0064
3 says Four flips leave one copy right, and that can be any of the five. It comes to 0.0064.
4 word 52 20.6 1 pattern
4.1 word <86.8 20.6 0.00032
4 sum 0.2^5 = 0.00032
4 says All five flipped is a single pattern, with the chance 0.00032.
5 bar 0 29 86.8/0.22 | five copies | 0.05792 g
5 sum 0.0512 + 0.0064 + 0.00032 = 0.05792
5 says Add the three, and the vote goes wrong with the chance 0.05792.
6 bar 0 39.4 86.8/0.22 | three copies | 0.104 y
6 sum 0.096 + 0.008 = 0.104
6 says Three copies fail with two or three flips. That has the chance 0.104, nearly twice as much.
A bar 0 49.8 86.8/0.22 | no code | 0.2 r
A note 58 wrong in 1,000
A sum in 1,000 bits: 58 wrong, or 104, or 200 with no code
A says Five copies cut the errors to between a third and a quarter. On the line that flips one in ten it was about a twelfth, so repeating helps less the worse the line is.
cap Red tiles are flipped copies. The three bars show the chance that a bit is read wrong.
:::

1. Here f = 0.2 and 1 − f = 0.8. By (47) the vote over five copies fails with 3, 4 or 5 flips.
2. Three flips, by (46): 10 × 0.2^3 × 0.8^2 = 10 × 0.008 × 0.64 = 0.0512.
3. Four flips: 5 × 0.2^4 × 0.8 = 5 × 0.0016 × 0.8 = 0.0064.
4. Five flips: 0.2^5 = 0.00032.
5. Together: 0.0512 + 0.0064 + 0.00032 = 0.05792.
6. Three copies on the same line fail with 2 or 3 flips: 3 × 0.2^2 × 0.8 + 0.2^3 = 0.096 + 0.008 = 0.104.

Answer: about 58 wrong bits in a thousand with five copies, against 104 with three copies and 200 with no code. On the line that flips one in ten, five copies cut the errors to about a twelfth. Here they cut them to between a third and a quarter. Repeating helps less the worse the line is, and at a flip chance of one half it does not help at all, because then every copy is a coin toss and so is the vote.

## Example 2 · Encoding a message with the Hamming code

You want to send the message 0, 1, 1, 0 with the code of Step 5.

::: steps 66
0 word 16.4 0 message
0 word <71.2 0 check bits
0 box 15.9 4 7 7 p 0
0 box 23.9 4 7 7 p 1
0 box 31.9 4 7 7 p 1
0 box 39.9 4 7 7 p 0
0-0 box 47.9 4 7 7 _ ?
0-1 box 55.9 4 7 7 _ ?
0-2 box 63.9 4 7 7 _ ?
1.1 box 47.9 4 7 7 i 1
2.1 box 55.9 4 7 7 i 1
3.1 box 63.9 4 7 7 i 0
0 venn#v 16.2 13.6 0.85
0 word 61 16 circle 1
0 word <15.4 57 circle 2
0 word 71.4 57 circle 3
0 bit m1 0
0 bit m2 1
0 bit m3 1
0 bit m4 0
0 sum three check bits = ?
0 says You want to send 0, 1, 1, 0. Every message bit sits where circles overlap, and each circle still needs its own check bit.
1 lit v y 1
1.1 bit c1 1
1 sum circle 1 holds 0, 1, 0: one 1, so check bit 1 is 1
1 says Circle 1 holds message bits 1, 2 and 4. That is a single 1, an odd number, so the check bit has to be a 1.
2 lit v y 2
2.1 bit c2 1
2 sum circle 2 holds 0, 1, 0: one 1, so check bit 2 is 1
2 says Circle 2 holds message bits 1, 3 and 4. One 1 again, so its check bit is a 1 too.
3 lit v y 3
3.1 bit c3 0
3 sum circle 3 holds 1, 1, 0: two 1s, so check bit 3 is 0
3 says Circle 3 holds message bits 2, 3 and 4. Two 1s are even already, so its check bit is a 0.
4 box 15.1 3.2 56.6 8.6 _
4 sum the block is 0, 1, 1, 0, 1, 1, 0
4 says Put the check bits after the message, and you have the block of seven bits.
5 word 61 20 two 1s
5.1 word <15.4 61 two 1s
5.2 word 71.4 61 two 1s
5 sum 0, 1, 0, 1 and 0, 1, 0, 1 and 1, 1, 0, 0
5 says Count again with the check bits included. Every circle holds two 1s, so all of them are even.
A note You send 0110110
A sum four message bits and three check bits
A says The message stands at the front as it is. The other three bits are worked out from it, so they tell your friend nothing new. They are there for the repair.
cap White tiles are message bits and black tiles are check bits. Bit 1 is at the upper left, bit 2 at the upper right, bit 3 at the bottom and bit 4 in the middle.
:::

1. Circle 1 holds message bits 1, 2 and 4, which are 0, 1, 0. That is one 1, an odd number, so by (T10) check bit 1 is 1.
2. Circle 2 holds message bits 1, 3 and 4, which are 0, 1, 0. One 1 again, so check bit 2 is 1.
3. Circle 3 holds message bits 2, 3 and 4, which are 1, 1, 0. Two 1s, an even number, so check bit 3 is 0.
4. The block is 0, 1, 1, 0, 1, 1, 0.
5. Check each circle with its check bit included. Circle 1 holds 0, 1, 0, 1. Circle 2 holds 0, 1, 0, 1. Circle 3 holds 1, 1, 0, 0. Each of them has two 1s.

Answer: you send 0110110. Four of the seven bits are your message as it stands, and the other three are worked out from it, so they tell your friend nothing new. They are redundancy in the sense of lesson 6.

## Example 3 · Repairing two blocks

Your friend receives the block 1, 1, 1, 0, 1, 1, 0 and after it the block 1, 0, 1, 1, 0, 1, 1. He wants the two messages.

::: steps 59
0 word 29.6 13 circle 1
0 word 0 50.4 circle 2
0 word <39.7 50.4 circle 3
0 word 76 13 circle 1
0 word 47.1 50.4 circle 2
0 word <86.8 50.4 circle 3
0 word 0 0 first block
0 word 47.1 0 second block
0-3 box 0 4 5 5 p 1
0 box 5.4 4 5 5 p 1
0 box 10.8 4 5 5 p 1
0 box 16.2 4 5 5 p 0
0 box 21.6 4 5 5 i 1
0 box 27 4 5 5 i 1
0 box 32.4 4 5 5 i 0
0 box 47.1 4 5 5 p 1
0 box 52.5 4 5 5 p 0
0 box 57.9 4 5 5 p 1
0 box 63.3 4 5 5 p 1
0 box 68.7 4 5 5 i 0
0 box 74.1 4 5 5 i 1
0-7 box 79.5 4 5 5 i 1
4 box#k 0 4 5 5 y 0
8 box 79.5 4 5 5 y 0
0 venn#v 0 12.4 .62
0-3 bit m1 1
0 bit m2 1
0 bit m3 1
0 bit m4 0
0 bit c1 1
0 bit c2 1
0 bit c3 0
4 bit#x m1 0
0 venn#w 47.1 12.4 .62
0 bit m1 1
0 bit m2 0
0 bit m3 1
0 bit m4 1
0 bit c1 0
0 bit c2 1
0-7 bit c3 1
8 bit#z c3 0
0 sum What were the two messages?
0 says Your friend has received two blocks and puts each of them into the three circles.
1 lit v y 1
1.1-A lit v r 1
1.1 word 31 16.6 odd
1 sum circle 1 holds 1, 1, 0, 1: three 1s, odd
1 says He starts with the first block and counts the 1s in circle 1. There are three, an odd number, so something is wrong here.
2 lit v y 2
2.1-A lit v r 2
2.1 word 0 54 odd
2 sum circle 2 holds 1, 1, 0, 1: three 1s, odd
2 says Circle 2 has three 1s as well, so it is odd too.
3 lit v y 3
3.1 word <39.7 54 even
3 sum circle 3 holds 1, 1, 0, 0: two 1s, even
3 says Circle 3 has two 1s and is even.
4-A lit x y
4 sum circles 1 and 2 are odd: message bit 1
4 says Only message bit 1 lies in circles 1 and 2 and outside circle 3. He flips it, and the message is 0, 1, 1, 0.
5 lit w y 1
5.1 word 78 16.6 even
5 sum circle 1 holds 1, 0, 1, 0: two 1s, even
5 says Now the second block. Circle 1 has two 1s and is even.
6 lit w y 2
6.1 word 47.1 54 even
6 sum circle 2 holds 1, 1, 1, 1: four 1s, even
6 says Circle 2 has four 1s, and four is even as well.
7 lit w y 3
7.1-A lit w r 3
7.1 word <86.8 54 odd
7 sum circle 3 holds 0, 1, 1, 1: three 1s, odd
7 says Circle 3 has three 1s and is odd.
8-A lit z y
8 sum only circle 3 is odd: check bit 3
8 says The one bit that lies in circle 3 alone is its check bit. The message was never touched and reads 1, 0, 1, 1.
A note 0110 and 1011
A sum first block: 0, 1, 1, 0, second block: 1, 0, 1, 1
A says In the second block the flip hit a check bit. The code handles that the same way, because every one of the seven bits has its own pattern of circles.
cap A circle with a dashed red frame holds an odd number of 1s. The yellow tile is the bit that your friend flips back.
:::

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

::: steps 53
0 word 34.4 1 circle 1
0 word 0 44.8 circle 2
0 word <46 44.8 circle 3
0 venn#v 0 0.6 .72
0 bit m1 0
0 bit m2 0
0 bit m3 1
0 bit m4 1
0-3 bit c1 0
0 bit c2 0
0 bit c3 0
4 bit#x c1 1
0 word 52 0 you send
0 box#a1 52 3.8 4.5 5 p 1
0 box 57 3.8 4.5 5 p 0
0 box 62 3.8 4.5 5 p 1
0 box 67 3.8 4.5 5 p 1
0 box#a5 72 3.8 4.5 5 i 0
0 box#a6 77 3.8 4.5 5 i 1
0 box 82 3.8 4.5 5 i 0
0 word 52 12.4 he receives
0 box 52 16.2 4.5 5 r 0
0 box 57 16.2 4.5 5 p 0
0 box 62 16.2 4.5 5 p 1
0 box 67 16.2 4.5 5 p 1
0 box 72 16.2 4.5 5 i 0
0 box 77 16.2 4.5 5 r 0
0 box 82 16.2 4.5 5 i 0
0 sum two flips in one block
0 says This time the line flips two bits of your block, message bit 1 and check bit 2. Your friend sees the lower row and does not know which bits are wrong.
1 lit v y 1
1.1-4 lit v r 1
1.1-4 word 35.6 4.6 odd
1 sum circle 1 holds 0, 0, 1, 0: one 1, odd
1 says He counts. Circle 1 has a single 1 and is odd.
2 lit v y 2
2.1 word 0 48.4 even
2 sum circle 2 holds 0, 1, 1, 0: two 1s, even
2 says Both flipped bits sit in circle 2. Two flips cancel out there, and the circle is even.
3 lit v y 3
3.1 word <46 48.4 even
3 sum circle 3 holds 0, 1, 1, 0: two 1s, even
3 says Circle 3 is even too.
4-A lit x y
4 word 52 24.8 he ends up with
4 box#c1 52 28.6 4.5 5 p 0
4 box 57 28.6 4.5 5 p 0
4 box 62 28.6 4.5 5 p 1
4 box 67 28.6 4.5 5 p 1
4 box#c5 72 28.6 4.5 5 y 1
4 box#c6 77 28.6 4.5 5 i 0
4 box 82 28.6 4.5 5 i 0
4 sum only circle 1 is odd: check bit 1
4 says Only circle 1 is odd, so the table points at check bit 1. He flips it.
5 word 35.6 4.6 even
5 sum he reads 0, 0, 1, 1 and you sent 1, 0, 1, 1
5 says Now all three circles are even, and nothing tells him that anything is wrong. His message has a wrong first bit.
A lit a1 r
A lit a5 r
A lit a6 r
A lit c1 r
A lit c5 r
A lit c6 r
A word 52 36.8 three places differ
A note Wrong, and he cannot know
A sum two flips by the line and one by himself
A says His block differs from yours in three places. It is another codeword, so every check passes. The code repairs one flip, and two flips fool it.
cap The red tiles are the two bits that the line flipped, and the yellow one is the bit that your friend flips himself.
:::

1. Circle 1: message bits 1, 2, 4 and check bit 1 are 0, 0, 1, 0. One 1, odd.
2. Circle 2: message bits 1, 3, 4 and check bit 2 are 0, 1, 1, 0. Two 1s, even. Both flipped bits sit in this circle, and by rule 10c two flips leave a circle even.
3. Circle 3: message bits 2, 3, 4 and check bit 3 are 0, 1, 1, 0. Two 1s, even.
4. Only circle 1 is odd, so by the table he flips check bit 1 and has 0, 0, 1, 1, 1, 0, 0.
5. All three circles are even now, so nothing tells him that anything is wrong. He reads the message 0, 0, 1, 1, and you sent 1, 0, 1, 1.

Answer: the message comes out wrong in its first bit, and he cannot know it. The block he ends up with differs from yours in three places, the two that the line flipped and the one he flipped himself, and it is another codeword. This is rule (50) seen from the other side. With a gap of 3 the code repairs one flip, and a second flip carries the block into the cloud of a neighbouring codeword. By Step 8 two or more flips hit about 15 blocks in a hundred on the line that flips one in ten.

## Example 5 · Four message bits on a line that flips one bit in a hundred

Step 8 gave three numbers for this line without showing the work. Here f = 0.01 and 1 − f = 0.99.

::: steps 65
0 word ~13.9 0 no code
0 grid 5.5 4 4 3.6/.8 | l4
0 word ~43.4 0 three copies
0 grid 35 4 4 3.6/.8 | l4 k8
0 word ~72.9 0 Hamming code
0 grid 64.5 4 4 3.6/.8 | l4 k3
0 sum How often do four message bits arrive wrong?
0 says Four message bits, sent in three ways, on a line that flips one bit in a hundred. The brown tiles are the extra bits.
1 cols#c 0 25.4 86.8 19/0.042 | 2:0.039404 r 0.0394 / 4 sent bits ; 4:0.001192 y 0.0012 / 12 sent bits ; 6:0.002031 g 0.0020 / 7 sent bits
1 sum 0.99^4 = 0.960596 and 0.99^7 = 0.932065
1 says First the powers of 0.99, the chance that a bit comes through. You get them by squaring.
2 sum 1 − 0.960596 = 0.039404
2 says With no code all four have to come through on their own. The chance that they do not is 0.0394.
3 sum 0.000297 + 0.000001 = 0.000298
3 says With three copies one vote goes wrong when two or three copies are flipped. That is a chance of 0.000298.
4 sum 1 − 0.999702^4 = 1 − 0.998808 = 0.001192
4 says All four votes have to be right. The chance that one of them is not is 0.0012.
5 bar 0 55.4 86.8 | one Hamming block | 0.932065 y no flip: 0.932065 ; 5.1:0.065904 l - ; 6:0.002031 r -
5.1 word <86.8 55.4 one flip: 0.065904
5 sum 7 × 0.01 × 0.94148 = 0.065904
5 says The Hamming code reads the block right with no flip and with one flip. These two cases have the chances 0.932065 and 0.065904.
6 sum 1 − 0.932065 − 0.065904 = 0.002031
6 says What is left is the chance of two flips or more, 0.0020. At the end of the bar it is almost too thin to see.
A note 39 in 1,000 down to 2
A sum wrong in 1,000: 39, then 1, then 2
A says Three copies do a little better, but they need 12 sent bits for the same four. The Hamming code needs 7.
cap The columns show how often the four message bits are not all right. Below each one stands the number of bits that you send for them.
:::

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

::: steps 63
0 bar 0 0 86.8/1100 | all blocks of 1,000 bits | 1000 k 2^(1,000)
0 stick 78.91 2.8 78.91 41 p dash
0 sum Do the clouds of 600 message bits fit?
0 says Every codeword needs a cloud of blocks around it, and the clouds must not overlap. On these bars the length is the power of two, so laying two pieces end to end multiplies the numbers.
1 bar 0 11 86.8/1100 | 600 message bits | 600 y 2^600 codewords ; 2:464 r 2^464 per cloud
1 sum 600 message bits: 2^600 codewords
1 says With 600 message bits there are two to the power 600 codewords.
2 sum 1,000 choose 100 is about 2^464
2 says A likely block lies about 100 flips away from its codeword. There are about two to the power 464 such blocks around each one.
3 word 0 20.8 2^(1,064) blocks needed
3 sum 2^600 × 2^464 = 2^(1,064)
3 says Codewords times cloud size is the number of blocks you need in all. The powers add, so it is two to the power 1,064.
4 box 78.91 14.6 5.05 5.2 r
4.1 word <77.6 20.8 too long by 64
4 sum 2^(1,064) ÷ 2^(1,000) = 2^64
4 says The bar runs past the dashed line. The clouds ask for two to the power 64 times as many blocks as there are.
5 bar 0 31.6 86.8/1100 | 500 message bits | 500 y 2^500 codewords ; 5.1:464 g 2^464 per cloud
5 sum 2^500 × 2^464 = 2^964
5 says With 500 message bits the bar ends before the dashed line. The count leaves room.
A scale 8 56.6 70 0.4 0.7 | 0.4 0.5 0.6 0.7
A mark 0.5 2.6 g 500 bits
A mark 0.6 2.6 r 600 bits
A mark 0.531 8.6 p capacity 0.531
A note 600 cannot work
A sum rate 0.6 is above 0.531 and rate 0.5 is below it
A says The rate 0.6 lies above the capacity, and the count shows why no cleverness helps. For 500 message bits the count has no objection, but it does not hand you a code either.
cap The dashed line is the number of blocks there are. The line at the bottom shows the two rates and the capacity of this line.
:::

1. A code with 600 message bits has 2^600 codewords, by formula (1).
2. Each codeword needs a cloud of the blocks that the line is likely to turn it into. Take only the blocks that lie exactly 100 flips away. Their number is 1,000 choose 100, and a computer finds it to be about 2^464. Formula (52) agrees, since it puts the patterns with at most 100 flips at no more than 2^469.
3. The clouds together would need 2^600 × 2^464 = 2^(1,064) blocks, by rule 3a.
4. There are only 2^(1,000) blocks. The clouds ask for 2^(1,064) ÷ 2^(1,000) = 2^64 times as many as exist, so on average every block would lie in 2^64 clouds at once.
5. Now 500 message bits. The clouds need 2^500 × 2^464 = 2^964 blocks, which is less than 2^(1,000). The count leaves room.

Answer: the code with 600 message bits cannot work. Its rate of 0.6 is above the capacity 0.531, and the count (53) shows why no cleverness helps: the clouds do not fit. For 500 message bits the count has no objection, but a count that leaves room does not hand you a code. Step 12 found one at the rate 0.4 for blocks of this length, and rates closer to 0.531 need longer blocks.
