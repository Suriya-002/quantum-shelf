---
title: Noisy lines: the bit flip line, the erasure line, and their capacities
---

## Example 1 · A line that flips two bits in ten

Your bits reach your friend over a bit flip line with f = 0.2, and you send 0 and 1 equally often. You want the table of pairs and the information that gets through, worked out in two ways.

::: steps 59
0 stick 9 8 29 21 r dash
0 stick 9 21 29 8 r dash
0 stick 9 8 29 8 g thick
0 stick 9 21 29 21 g thick
0 word ~4 0 sent
0 word ~34 0 arrives
0 box 0 4.5 8 7 p 0
0 box 0 17.5 8 7 p 1
0 box 30 4.5 8 7 p 0
0 box 30 17.5 8 7 p 1
0 word ~19 2.8 0.8
0 word ~19 9.8 0.2
0 word ~19 23.2 0.8
0 sum How much gets through per bit?
0 says This line flips two bits in ten. You send 0 and 1 equally often.
1 word ~62.8 0.2 gets 0
1 word ~73.6 0.2 gets 1
1 word <54.6 6.1 send 0
1 word <54.6 13.5 send 1
1 tab#t 56 4.5 [[0.4, 0.1; 0.1, 0.4]] seq w=10
1 sum 0.5 × 0.8 = 0.4 and 0.5 × 0.2 = 0.1
1 says Multiply along each path. A bit arrives as it was sent with chance 0.4 for each kind, and flipped with chance 0.1.
2 bar 0 29 86.8/2 | first way: what arrives, 1 bit | 0.278 g ; 0.722 r
2 sum 1 − h(0.2) = 1 − 0.722 = 0.278
2 says What arrives holds 1 bit, and 0.722 of it is noise from the line. The rest, 0.278 bits, is about what you sent.
3 lit t y 11 22
3.1 lit t r 12 21
3 sum log₂ 2.5 = 1.322 and log₂ 10 = 3.322
3 says The second way counts sent and arrived as one message. A pair that agrees tells you 1.322 bits and a flipped one 3.322.
4 bar 0 39.4 86.8/2 | second way: the pair together | 1.0576 y ; 0.6644 r ; 5.2:0.278 g
4 sum 0.8 × 1.322 + 0.2 × 3.322 = 1.0576 + 0.6644 = 1.722
4 says Weigh them by their chances and add. The pair holds 1.722 bits.
5 bar 0 49.8 86.8/2 | one by one | 1 p sent: 1 ; 5.1:1 p arrived: 1
5 sum 1 + 1 − 1.722 = 0.278
5 says One by one they hold 2 bits. The pair falls short of that by the green piece, and it is as long as the one from the first way.
A note 0.278 bits per bit sent
A sum one flip in ten: 0.531, two in ten: 0.278
A says With twice as many flips the capacity has dropped from 0.531 to 0.278, which is nearly half.
cap The green lines are the bits that arrive as they were sent and the red ones are the flips. The three bars use one scale, on which the full width is 2 bits.
:::

1. The table of pairs, by Step 2 with a = 0.5 and f = 0.2. A bit arrives as it was sent with chance 0.5 × 0.8 = 0.4, for a 0 and for a 1. It arrives flipped with chance 0.5 × 0.2 = 0.1, for a 0 and for a 1.

| | Arrives as 0 | Arrives as 1 | What you send, alone |
|---|---|---|---|
| You send 0 | 0.4 | 0.1 | 0.5 |
| You send 1 | 0.1 | 0.4 | 0.5 |
| What arrives, alone | 0.5 | 0.5 | 1 |

2. First way, with (39). A 1 arrives with chance b = 0.1 + 0.4 = 0.5, so h(b) = 1, and the table of part 1 gives h(0.2) = h(0.8) = 0.722. I(A ; B) = 1 − 0.722 = 0.278 bits.
3. Second way, with (18). H(A) = 1 and H(B) = 1. For H(A, B), by (12): a pair of chance 0.4 holds log₂ 2.5 = 0.39794 ÷ 0.30103 = 1.322 bits, and a pair of chance 0.1 holds log₂ 10 = 1 ÷ 0.30103 = 3.322 bits.
4. H(A, B) = 0.8 × 1.322 + 0.2 × 3.322 = 1.0576 + 0.6644 = 1.722 bits.
5. By (18), I(A ; B) = 1 + 1 − 1.722 = 0.278 bits.

Answer: 0.278 bits get through for every bit you send, by both routes, and since you used the best inputs, that is the capacity of this line. Going from one flip in ten to two in ten has cut the capacity from 0.531 to 0.278, which is nearly half.

## Example 2 · The erasure line, counted both ways

Step 5 found the capacity of the erasure line from your friend's side. You want to see the same number come out from your side, with (17), for the line that loses one bit in four, when you send 0 and 1 equally often.

::: steps 63
0 stick 9 7.5 27.6 15.5 p dash
0 stick 9 23.5 27.6 15.5 p dash
0 stick 9 7.5 29 7.5 g thick
0 stick 9 23.5 29 23.5 g thick
0 word ~4 0 sent
0 word ~34 0 arrives
0 box 0 4.5 8 6 p 0
0 box 0 20.5 8 6 p 1
0 box 30 4.5 8 6 p 0
0 box 28.4 12.5 11.2 6 _ blank
0 box 30 20.5 8 6 p 1
0 word ~19 2.4 0.75
0 word ~14 13.9 0.25
0 word ~19 25.4 0.75
0 sum capacity from your side = ?
0 says This line loses one bit in four, and your friend sees a blank in its place. You send 0 and 1 equally often.
1 word ~59.5 0.2 gets 0
1 word ~69.7 0.2 blank
1 word ~79.9 0.2 gets 1
1 word <51.8 6.1 send 0
1 word <51.8 13.5 send 1
1 tab#t 53 4.5 [[0.375, 0.125, 0; 0, 0.125, 0.375]] seq w=9.4
1 sum 0.5 × 0.75 = 0.375 and 0.5 × 0.25 = 0.125
1 says Multiply along each path. A 0 never arrives as a 1 on this line, so two cells hold a 0.
2 tab 53 20.6 [[0.375, 0.25, 0.375]] w=9.4
2 sum log₂ 2.66667 = 1.415 and log₂ 4 = 2
2 says Add up each column, and you have what your friend sees. A 0 or a 1 tells him 1.415 bits and a blank tells him 2.
3 bar 0 33 86.8/1.6 | what arrives | 0.5306 y ; 0.5 k ; 0.5306 l
3 sum 0.5306 + 0.5 + 0.5306 = 1.561
3 says Weigh them by their chances and add. What arrives holds 1.561 bits, more than the 1 bit you put in.
4 bar 0 43.4 86.8/1.6 | what it is about | 5:0.75 g your message 0.75 ; 0.811 r the line 0.811
4 sum H(B given A) = h(0.75) = 0.811
4 says Tell him what you sent, and one question is still open, whether it got through. That part, 0.811 bits, is news about the line.
5 sum 1.561 − 0.811 = 0.750
5 says Take it off, and 0.75 bits are left. They are about your message.
6 bar 0 53.8 86.8/1.6 | from his side | 0.75 g 0.75 ; 0.25 _ lost
6 sum (1 − 0.25) × 1 = 0.75
6 says From his side it is shorter. Three bits in four arrive, and each of those tells him 1 bit.
A note 0.75 bits per bit sent
A sum 0.75 by both routes
A says The blanks are news as well, and that is why more arrives than you sent. But they say nothing about your message.
cap The dashed box is the blank. In the middle bar green is news about your message and red is news about the line.
:::

1. The table of pairs, by (T5) with a = 0.5 and e = 0.25. A bit arrives as it was sent with chance 0.5 × 0.75 = 0.375, and it arrives as a blank with chance 0.5 × 0.25 = 0.125, for a 0 and for a 1.

| | Arrives as 0 | Arrives as a blank | Arrives as 1 | What you send, alone |
|---|---|---|---|---|
| You send 0 | 0.375 | 0.125 | 0 | 0.5 |
| You send 1 | 0 | 0.125 | 0.375 | 0.5 |
| What arrives, alone | 0.375 | 0.25 | 0.375 | 1 |

2. H(B), by (7), with the three chances 0.375, 0.25 and 0.375. For 0.375: 1 ÷ 0.375 = 2.66667, and log₂ 2.66667 = 0.42597 ÷ 0.30103 = 1.415. For 0.25: log₂ 4 = 2.
3. H(B) = 0.375 × 1.415 + 0.25 × 2 + 0.375 × 1.415 = 0.5306 + 0.5 + 0.5306 = 1.561 bits.
4. H(B given A), by (13). Given that you sent a 0, what arrives is a 0 with chance 0.75 and a blank with chance 0.25. Practice sum 3 of part 1 found 0.811 bits for a source with the chances 3/4 and 1/4. Given a 1 it is the same.
5. By (17), I(A ; B) = 1.561 − 0.811 = 0.750 bits.
6. From your friend's side, by (42): (1 − 0.25) × 1 = 0.75 bits.

Answer: 0.75 bits per bit sent, by both routes. Line 3 shows something that is easy to miss. What arrives holds 1.561 bits, more than the 1 bit you put in, because the blanks are news as well. But that extra news is about the line and not about your message, and (17) takes it off again as the 0.811.

## Example 3 · The line that keeps half

Lesson 7 said that a line which flips eleven bits in a hundred has a capacity of one half. You want to check that.

::: steps 57
0 word 0 0 a hundred bits, eleven of them flipped
0 grid 0 4.2 20 3.4/.98 | y6 r1 y10 r1 y3 r1 y12 r1 y8 r1 y7 r1 y11 r1 y5 r1 y9 r1 y10 r1 y6 r1 y2
0 sum capacity = ?
0 says This line flips eleven bits in a hundred. Lesson 7 said that it keeps half. Is that so?
1 bar 0 47.4 86.8 | one bit that you send | 4:0.3502 r ; 4.1:0.1495 y ; 5:0.5 g 0.500 gets through
1 sum capacity = 1 − h(0.11)
1 says You start from 1 bit and take off the doubt that the flips cause.
2 blocks 0 30 9.55 15/3.5 | 1 3.184 r 3.184
2 sum log₂ 9.09091 = 0.95861 ÷ 0.30103 = 3.184
2 says A flip has the chance 0.11, so it tells you 3.184 bits.
3 blocks 9.55 30 77.25 15/3.5 | 1 0.168 y 0.168
3 sum log₂ 1.1236 = 0.05061 ÷ 0.30103 = 0.168
3 says A bit that is not flipped has the chance 0.89 and tells you 0.168 bits.
4 sum 0.11 × 3.184 + 0.89 × 0.168 = 0.3502 + 0.1495 = 0.500
4 says The two areas fill half of the bar. That is the doubt from the flips.
5 sum 1 − 0.500 = 0.500
5 says The other half is the capacity, 0.500 bits per bit sent.
A note One half
A sum 11 flips in 100 cost 50 bits in 100
A says At the very best, every second bit that you send on this line has to be redundancy, although only eleven in a hundred are damaged.
cap The blocks are as wide as the chance and as high as the information, red for a flip and yellow for no flip.
:::

1. By (41) the capacity is 1 − h(0.11), so you need formula (9) with p = 0.11.
2. For 0.11: 1 ÷ 0.11 = 9.09091, and log₂ 9.09091 = 0.95861 ÷ 0.30103 = 3.184.
3. For 0.89: 1 ÷ 0.89 = 1.1236, and log₂ 1.1236 = 0.05061 ÷ 0.30103 = 0.168.
4. h(0.11) = 0.11 × 3.184 + 0.89 × 0.168 = 0.3502 + 0.1495 = 0.500 bits.
5. The capacity is 1 − 0.500 = 0.500 bits per bit sent.

Answer: one half, to three places. On this line, at the very best, every second bit you send has to be redundancy, although only eleven bits in a hundred are damaged.

## Example 4 · A line where even inputs are not the best

Let's say a line treats its two inputs differently. A 0 always arrives as a 0. A 1 arrives as a 1 half of the time and as a 0 the other half. You want to know how much gets through when you send 0 and 1 equally often, and whether another choice does better.

::: steps 61
0 stick 9 21 29 8 r dash
0 stick 9 8 29 8 g thick
0 stick 9 21 29 21 g dash
0 word ~4 0 sent
0 word ~34 0 arrives
0 box 0 4.5 8 7 p 0
0 box 0 17.5 8 7 p 1
0 box 30 4.5 8 7 p 0
0 box 30 17.5 8 7 p 1
0 word ~19 2.8 1
0 word ~14.6 11.6 0.5
0 word ~19 22.4 0.5
0 sum best way to use this line = ?
0 says A 0 always arrives as a 0. A 1 arrives as a 1 half of the time and as a 0 the other half.
1 word ~56.8 0.2 gets 0
1 word ~67.6 0.2 gets 1
1 word <48.8 6.1 send 0
1 word <48.8 13.5 send 1
1 tab#t 50 4.5 [[1, 0; 0.5, 0.5]] seq w=10
1 sum after a 0: 1 and 0, after a 1: 0.5 and 0.5
1 says This is the table of the line, with one row for each bit that you can send.
2 word ~4 25.8 chance a
2 word 76 6.1 0 bits
2 word 76 13.5 1 bit
2 sum (1 − a) × 0 + a × 1 = a
2 says After a 0 nothing is open, and after a 1 it is a fair question worth 1 bit. If you send a 1 with chance a, the doubt left is a on average.
3 word ~34 25.8 a × 0.5
3 sum H(B) = h(0.5 × a)
3 says A 1 arrives only when you sent one and it got through. That has the chance a × 0.5.
4 cols#c 0 35.4 86.8 20/0.33 | 7.1:0.269 k 0.269 / a = 0.2 ; 6:0.322 g 0.322 / a = 0.4 ; 5:0.311 y 0.311 / a = 0.5 ; 7:0.281 k 0.281 / a = 0.6
4 sum I(A ; B) = h(0.5 × a) − a
4 says The doubt about what arrives, minus the doubt that is left, is what gets through. That is a formula for every choice of a, and now you try some.
5 sum h(0.25) − 0.5 = 0.811 − 0.5 = 0.311
5 says Even odds first. A 1 arrives with chance 0.25, and 0.311 bits get through.
6 sum h(0.2) − 0.4 = 0.722 − 0.4 = 0.322
6 says Send the 1 a little less often, four times in ten, and it is 0.322 bits. That is better.
7 sum 0.881 − 0.6 = 0.281 and 0.469 − 0.2 = 0.269
7 says Now look on both sides of it. Six times in ten gives 0.281 and two times in ten gives 0.269, and both are worse.
A lit c y 2
A note 0.322 bits at a = 0.4
A sum capacity = 0.322
A says The 0 is the safe input on this line and the 1 is the risky one. It pays to use the safe one a little more often, but not always, because nothing but 0s says nothing.
cap Each column is what gets through for one choice of a, the chance of sending a 1.
:::

1. The line's table. The row for 0 is 1 and 0, and the row for 1 is 0.5 and 0.5.
2. H(B given A), by (13). After a 0 there is no doubt about what arrives, which is 0 bits. After a 1 what arrives is a fair yes or no question, which is 1 bit. With a 1 sent with chance a, the average is (1 − a) × 0 + a × 1 = a.
3. H(B). By rule 5b a 1 arrives with chance a × 0.5, so H(B) = h(0.5 × a).
4. By (17), I(A ; B) = h(0.5 × a) − a.
5. Even inputs, a = 0.5. A 1 arrives with chance 0.25, and example 2 had h(0.25) = 0.811, so I = 0.811 − 0.5 = 0.311 bits.
6. Now send the 1 a little less often, a = 0.4. A 1 arrives with chance 0.2, and the table of part 1 gives h(0.2) = 0.722, so I = 0.722 − 0.4 = 0.322 bits.
7. Try both sides of that, with the same table. With a = 0.6 a 1 arrives with chance 0.3, and I = 0.881 − 0.6 = 0.281. With a = 0.2 a 1 arrives with chance 0.1, and I = 0.469 − 0.2 = 0.269.

| Chance a of sending a 1 | 0.2 | 0.4 | 0.5 | 0.6 |
|---|---|---|---|---|
| I(A ; B) in bits | 0.269 | 0.322 | 0.311 | 0.281 |

Answer: even inputs give 0.311 bits and sending a 1 four times in ten gives 0.322, and a finer search finds nothing better than 0.4, so the capacity of this line is 0.322. This is why (40) asks for the largest value over all choices of the inputs. On this line the 0 is the safe input and the 1 is the risky one, and it pays to use the safe one a little more often, but not always, because a stream of nothing but 0s says nothing.

## Example 5 · Three lines in a row

Step 8 put two lines in a row that each flip one bit in ten. Now a third line of the same kind is added. You want the capacity of the three together.

::: steps 56
0 who 0 0 10 you
0 who 76.8 0 10 friend
0 stick 11.4 8 25 8 p
0 stick 37 8 50 8 p
0 stick 62 8 75.6 8 p
0 box 26 4.5 10 7 k relay
0 box 51 4.5 10 7 k relay
0 word ~18.2 3.4 0.1
0 word ~43.5 3.4 0.1
0 word ~68.8 3.4 0.1
0 sum capacity of all three = ?
0 says Three lines in a row, and each of them flips one bit in ten. The relays pass on whatever reaches them.
1 stick 11.4 14.6 50 14.6 y
1 word ~30.7 15.8 together 0.18
1 sum 0.1 × 0.9 + 0.9 × 0.1 = 0.18
1 says The first two lines act like one line that flips 0.18. A bit is wrong at the end when one of the two flips it and the other does not.
2 stick 11.4 20.6 75.6 20.6 r
2 word ~43.5 21.8 together 0.244
2 sum 0.18 × 0.9 + 0.82 × 0.1 = 0.162 + 0.082 = 0.244
2 says Use the same rule once more, with 0.18 for the pair and 0.1 for the third line. All three together flip 0.244.
3 blocks 0 31.6 41.6 10/2.3 | 0.244 2.035 r 2.035 ; 0.756 0.404 y 0.404
3 sum log₂ 4.09836 = 2.035 and log₂ 1.32275 = 0.404
3 says A flip tells you 2.035 bits and a bit that comes through tells you 0.404.
4 bar 0 44.4 41.6 | doubt from the flips | 0.4965 r ; 0.3054 y
4 sum 0.244 × 2.035 + 0.756 × 0.404 = 0.4965 + 0.3054 = 0.802
4 says The areas add up to 0.802 bits of doubt for every bit you send.
5 cols#c 48 32.6 38.8 16.4/0.6 | 0.531 l 0.531 / 1 line ; 5.1:0.320 l 0.320 / 2 lines ; 5.2:0.198 g 0.198 / 3 lines
5 sum 1 − 0.802 = 0.198
5 says What is left of 1 bit is the capacity. One line carries 0.531, two carry 0.320 and three carry 0.198.
A lit c y 3
A note 0.198 bits per bit sent
A sum capacity of the three lines = 0.198
A says Every relay that only passes the bits on loses more. The flip chance creeps toward one half, and there nothing gets through at all.
cap The numbers over the white lines are the chances that a bit is flipped on that piece of the way. The columns on the right are capacities.
:::

1. By Step 8 the first two act as one line with f = 0.18.
2. Use (45) again, with 0.18 for the pair and 0.1 for the third line: 0.18 × 0.9 + 0.82 × 0.1 = 0.162 + 0.082 = 0.244.
3. h(0.244) by formula (9). For 0.244: 1 ÷ 0.244 = 4.09836, and log₂ 4.09836 = 0.61261 ÷ 0.30103 = 2.035. For 0.756: 1 ÷ 0.756 = 1.32275, and log₂ 1.32275 = 0.12148 ÷ 0.30103 = 0.404.
4. h(0.244) = 0.244 × 2.035 + 0.756 × 0.404 = 0.4965 + 0.3054 = 0.802 bits.
5. By (41) the capacity is 1 − 0.802 = 0.198 bits.

Answer: 0.198 bits per bit sent. One line carries 0.531, two in a row carry 0.320 and three carry 0.198. Every relay that only passes the bits on loses more, as the data processing rule (28) says it must, and the flip chance creeps toward one half, where nothing gets through at all.
