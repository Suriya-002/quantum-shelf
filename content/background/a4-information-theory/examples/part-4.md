---
title: Noisy lines: the bit flip line, the erasure line, and their capacities
---

## Example 1 · A line that flips two bits in ten

Your bits reach your friend over a bit flip line with f = 0.2, and you send 0 and 1 equally often. You want the table of pairs and the information that gets through, worked out in two ways.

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

1. By (41) the capacity is 1 − h(0.11), so you need formula (9) with p = 0.11.
2. For 0.11: 1 ÷ 0.11 = 9.09091, and log₂ 9.09091 = 0.95861 ÷ 0.30103 = 3.184.
3. For 0.89: 1 ÷ 0.89 = 1.1236, and log₂ 1.1236 = 0.05061 ÷ 0.30103 = 0.168.
4. h(0.11) = 0.11 × 3.184 + 0.89 × 0.168 = 0.3502 + 0.1495 = 0.500 bits.
5. The capacity is 1 − 0.500 = 0.500 bits per bit sent.

Answer: one half, to three places. On this line, at the very best, every second bit you send has to be redundancy, although only eleven bits in a hundred are damaged.

## Example 4 · A line where even inputs are not the best

Let's say a line treats its two inputs differently. A 0 always arrives as a 0. A 1 arrives as a 1 half of the time and as a 0 the other half. You want to know how much gets through when you send 0 and 1 equally often, and whether another choice does better.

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

1. By Step 8 the first two act as one line with f = 0.18.
2. Use (45) again, with 0.18 for the pair and 0.1 for the third line: 0.18 × 0.9 + 0.82 × 0.1 = 0.162 + 0.082 = 0.244.
3. h(0.244) by formula (9). For 0.244: 1 ÷ 0.244 = 4.09836, and log₂ 4.09836 = 0.61261 ÷ 0.30103 = 2.035. For 0.756: 1 ÷ 0.756 = 1.32275, and log₂ 1.32275 = 0.12148 ÷ 0.30103 = 0.404.
4. h(0.244) = 0.244 × 2.035 + 0.756 × 0.404 = 0.4965 + 0.3054 = 0.802 bits.
5. By (41) the capacity is 1 − 0.802 = 0.198 bits.

Answer: 0.198 bits per bit sent. One line carries 0.531, two in a row carry 0.320 and three carry 0.198. Every relay that only passes the bits on loses more, as the data processing rule (28) says it must, and the flip chance creeps toward one half, where nothing gets through at all.
