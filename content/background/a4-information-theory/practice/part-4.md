---
title: Noisy lines: the bit flip line, the erasure line, and their capacities
---

## Practice sums

1. A bit flip line flips three bits in ten. What is its capacity?
2. A line flips 95 bits in every 100. What is its capacity, and what should your friend do with the bits he receives?
3. On the line that flips one bit in ten, you send a 1 only one time in ten. Find the chance b that a 1 arrives and the information that gets through, and compare with Step 3.
4. An erasure line loses half of the bits. What is its capacity, and how many times do you send a bit on average if you send again after every blank?
5. On the erasure line that loses half of the bits, you send a 1 four times in five. How much gets through for each bit you send?
6. Two bit flip lines stand in a row. The first flips two bits in ten and the second flips three in ten. Find the flip chance of the pair and its capacity, and compare the capacity with those of the two lines alone.
7. A bit flip line with any flip chance f is followed by a line that flips half of the bits. What is the flip chance of the pair, and what is its capacity?
8. (Think) A line takes one bit in at a time. Why can its capacity never be more than 1 bit, however good the line is?
9. A line takes two bits in at a time, so it has four inputs, and it never changes them. What is its capacity for each use of the line?
10. A line first loses one bit in five, and your friend sees a blank for those. Of the bits that do arrive it flips one in ten, and he cannot see which. You send 0 and 1 equally often. How much gets through for each bit you send?
11. (Think) On the lopsided line of worked example 4, why does sending the 0 more often give more than even inputs do?
12. You send a message of 900 bits over an erasure line that loses one bit in ten, and you send again after every blank. How many sends does that take on average?
13. (Think) Your friend receives 1,000 bits over the line that flips one bit in ten, and a colleague tells him that 531 of them can be trusted because the capacity is 0.531. What is wrong with that?

## Solutions

1. By (41) and the table of Step 4, the capacity is 1 − h(0.3) = 1 − 0.881 = 0.119 bits per bit sent.
2. Formula (9) gives the same value for 0.95 and for 0.05. For 0.05: log₂ 20 = 4.322. For 0.95: 1 ÷ 0.95 = 1.05263, and log₂ 1.05263 = 0.02228 ÷ 0.30103 = 0.074. So h(0.05) = 0.05 × 4.322 + 0.95 × 0.074 = 0.2161 + 0.0703 = 0.286, and the capacity is 1 − 0.286 = 0.714. Your friend should flip every bit he receives. After that only 5 in 100 are wrong, and he has a line with f = 0.05.
3. By (38) with a = 0.1 and f = 0.1: b = 0.1 × 0.9 + 0.9 × 0.1 = 0.09 + 0.09 = 0.18. Then h(0.18) = h(0.82) = 0.680, from Step 3, and by (39) I(A ; B) = 0.680 − 0.469 = 0.211 bits. That is the same as in Step 3, where you sent a 1 nine times in ten. The line treats 0 and 1 alike, so a stream that is nearly all 0s does as badly as one that is nearly all 1s.
4. By (43) the capacity is 1 − 0.5 = 0.5 bits per bit sent. By (44) you send each bit 1 ÷ (1 − 0.5) = 2 times on average.
5. By the table of part 1, H(A) = h(0.8) = 0.722 bits. By (42), I(A ; B) = (1 − 0.5) × 0.722 = 0.361 bits.
6. By (45): 0.2 × 0.7 + 0.8 × 0.3 = 0.14 + 0.24 = 0.38. For h(0.38): 1 ÷ 0.38 = 2.63158, and log₂ 2.63158 = 0.42022 ÷ 0.30103 = 1.396. 1 ÷ 0.62 = 1.6129, and log₂ 1.6129 = 0.20761 ÷ 0.30103 = 0.690. So h(0.38) = 0.38 × 1.396 + 0.62 × 0.690 = 0.5305 + 0.4278 = 0.958, and the capacity is 1 − 0.958 = 0.042 bits. Alone, the first line has 0.278 and the second has 0.119. The pair has less than the worse of the two, as the data processing rule (28) says.
7. By (45): f × 0.5 + (1 − f) × 0.5 = 0.5 × (f + 1 − f) = 0.5, whatever f is. By (41) the capacity is 1 − h(0.5) = 0. A line that flips half of the bits wipes out whatever came before it.
8. By Step 5, I(A ; B) = H(A) − H(A given B). By (14) no conditional entropy is below 0, so I(A ; B) is at most H(A). And by (23), a bit you send holds at most log₂ 2 = 1 bit. The line cannot deliver more than you put in.
9. Nothing is ever changed, so no doubt is left about what you sent, and I(A ; B) = H(A). With four inputs the most that H(A) can be is log₂ 4 = 2 bits, by (23), with all four pairs sent equally often. The capacity is 2 bits for each use.
10. From your friend's side, as in Step 5. A blank comes with chance 0.2 and leaves the full doubt of 1 bit. Something else arrives with chance 0.8, and then he is on the bit flip line with f = 0.1 and even inputs, which leaves 0.469 bits of doubt, by Step 3 of part 2. By (13), H(A given B) = 0.2 × 1 + 0.8 × 0.469 = 0.2 + 0.3752 = 0.575 bits. So I(A ; B) = 1 − 0.575 = 0.425 bits, which is 0.8 × 0.531. The loss takes its share first, and the flips take theirs from what is left.
11. The doubt the line puts in is a, the chance of sending a 1, by line 2 of the example, because only a 1 can be damaged. Every 0 you send in place of a 1 lowers that doubt. It also makes what arrives a little more lopsided, which lowers H(B). Near even inputs the first gain is the bigger one, so the best choice lies a little toward the 0. Further on, H(B) falls faster than the doubt, and the total drops again.
12. By (44) one bit takes 1 ÷ (1 − 0.1) = 1 ÷ 0.9 = 1.111 sends on average, so 900 bits take 900 ÷ 0.9 = 1,000 sends. That is 900 bits of message in 1,000 sends, a rate of 0.9, which is the capacity (43).
13. About 900 of the 1,000 bits are right, not 531, but he cannot tell which 900, so he cannot trust any single one. The 0.531 is not a count of good bits. It says that with a good code you could have carried a message of 531 bits in those 1,000 and read it back almost without error, which is the subject of part 5.

## Common mistakes

- Reading a line's table as a table of pairs. The line's table gives the chances of what arrives given what was sent, and each of its rows adds up to 1. The table of pairs needs your input chances as well, and all of its cells together add up to 1.
- Taking 1 − f for the capacity of the bit flip line. That is the share of bits that arrive right. The capacity is 1 − h(f), which is much lower, because your friend does not know which bits are the right ones.
- Forgetting that (41) and (43) are for the best inputs. With other inputs less gets through, and (39) and (42) say how much.
- Thinking that the worst bit flip line is the one that flips every bit. That line is perfect once your friend flips everything back. The dead line is at one half.
- Adding the flip chances of lines in a row. Two flips cancel, so (45) gives 0.18 for two lines of 0.1, not 0.2.
- Assuming that even inputs are always the best. They are for the two lines of this part, which treat 0 and 1 alike. Worked example 4 has a line where they are not.
- Reading a capacity of 0.531 as 531 good bits in every 1,000. It is the amount of message that a good code can carry in 1,000 sent bits.

## All results on one sheet

| What | Formula |
|---|---|
| Chance that a 1 arrives on the bit flip line | b = a × (1 − f) + (1 − a) × f |
| The doubt a bit flip line puts in | H(B given A) = h(f), which is formula (9) with p = f |
| What gets through the bit flip line | I(A ; B) = h(b) − h(f) |
| Capacity of any line | the largest I(A ; B) over all choices of the input chances |
| Capacity of the bit flip line | 1 − h(f), with 0 and 1 sent equally often |
| What gets through the erasure line | I(A ; B) = (1 − e) × H(A) |
| Capacity of the erasure line | 1 − e |
| Sending again after a blank | 1 ÷ (1 − e) sends for one bit, on average |
| Two bit flip lines in a row | flip chance f₁ × (1 − f₂) + (1 − f₁) × f₂ |
| The line that flips one bit in ten | capacity 0.531 |
| The line that loses one bit in four | capacity 0.75 |
