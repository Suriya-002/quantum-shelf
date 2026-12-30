---
title: Codes: repetition, parity checks, the Hamming code, and the idea behind Shannon's theorem
tools: 10
---

This part puts numbers on lesson 6 and on the second half of lesson 7. It works out what repeating buys and what it costs, builds the Hamming code and shows why it can find a flipped bit, and then follows the count that stands behind Shannon's theorem. It uses all ten tools, and its formulas are numbered on from the forty-five of parts 1 to 4. As in part 4, h(f) stands for formula (9) with the chance f.

## Step 1 · Three copies and a vote

Imagine you and your friend are on the line that flips one bit in ten, and you send every bit three times, as in lesson 6. Your friend takes the majority of each group of three. To find how often he ends up with the wrong bit, list everything the line can do to one group.

1. Each copy is flipped with chance 0.1 and comes through with chance 0.9, and what happens to one copy has nothing to do with the others. So by rule 1b the chance of any one pattern is its three chances multiplied.
2. No copy is flipped: 0.9 × 0.9 × 0.9 = 0.729.
3. One particular copy is flipped and the other two are not: 0.1 × 0.9 × 0.9 = 0.081. The flipped copy can be the first, the second or the third, so by Tool 9 there are 3 such patterns, and together they have the chance 3 × 0.081 = 0.243.
4. Two particular copies are flipped and the third is not: 0.1 × 0.1 × 0.9 = 0.009. There are 3 ways to choose the two, which gives 3 × 0.009 = 0.027.
5. All three are flipped: 0.1 × 0.1 × 0.1 = 0.001.
6. Check with rule 1a: 0.729 + 0.243 + 0.027 + 0.001 = 1.

The vote comes out right in lines 2 and 3 and wrong in lines 4 and 5, so the chance of a wrong bit is 0.027 + 0.001 = 0.028. That is the 28 in a thousand of lesson 6, down from 100 in a thousand with no code.

## Step 2 · The chance of exactly k flips among n bits

Step 1 did one kind of sum four times over, and the same sum works for any number of bits. Let's say you send n bits down a line with flip chance f, and you want the chance that exactly k of them are flipped.

1. Fix which k bits are the flipped ones. Each of them is flipped with chance f, and each of the other n − k comes through with chance 1 − f. By rule 1b the chance of this one pattern is f multiplied k times and 1 − f multiplied n − k times, which rule 7b writes as f^k × (1 − f)^(n − k).
2. Every pattern with k flips has that same chance, wherever its flips are.
3. By Tool 9 the number of such patterns is n choose k.
4. The patterns are different things that can happen to the block, and only one of them does happen, so their chances add, as the cells of a row do in rule 5b.

> chance of exactly k flips among n bits = (n choose k) × f^k × (1 − f)^(n − k) ……… (46)

With n = 3 and f = 0.1 this gives the lines of Step 1 back. For two flips it reads 3 × 0.1^2 × 0.9^1 = 3 × 0.01 × 0.9 = 0.027.

## Step 3 · Five copies, seven copies, and the rate

With n copies, where n is an odd number, the vote goes wrong when more than half of the copies are flipped.

> chance that a vote over n copies goes wrong = formula (46) for every k above half of n, added up ……… (47)

Take five copies on the same line. The vote fails with 3, 4 or 5 flips.

1. Three flips: 5 choose 3 = (5 × 4 × 3) ÷ (3 × 2 × 1) = 60 ÷ 6 = 10, and 10 × 0.1^3 × 0.9^2 = 10 × 0.001 × 0.81 = 0.0081.
2. Four flips: 5 × 0.1^4 × 0.9 = 5 × 0.0001 × 0.9 = 0.00045.
3. Five flips: 0.1^5 = 0.00001.
4. Together: 0.0081 + 0.00045 + 0.00001 = 0.00856, which is about 9 in a thousand.

Now seven copies. The vote fails with 4, 5, 6 or 7 flips, and the counts are in the last row of the table in Tool 9.

1. Four flips: 35 × 0.1^4 × 0.9^3 = 35 × 0.0001 × 0.729 = 0.0025515.
2. Five flips: 21 × 0.1^5 × 0.9^2 = 21 × 0.00001 × 0.81 = 0.0001701.
3. Six flips: 7 × 0.1^6 × 0.9 = 7 × 0.000001 × 0.9 = 0.0000063.
4. Seven flips: 0.1^7 = 0.0000001.
5. Together: 0.0025515 + 0.0001701 + 0.0000063 + 0.0000001 = 0.002728, which is about 3 in a thousand.

Those are the numbers of lesson 6, and the price for them is in the rate.

> rate of a code = message bits ÷ sent bits ……… (48)

| Copies | 1 | 3 | 5 | 7 | 9 |
|---|---|---|---|---|---|
| Rate | 1 | 0.333 | 0.2 | 0.143 | 0.111 |
| Chance of a wrong bit | 0.1 | 0.028 | 0.00856 | 0.002728 | 0.000891 |

Every two extra copies cut the errors to about a third, and every two extra copies also push the rate further toward 0. Now compare the last column with the capacity of this line, which part 4 found to be 0.531. Nine copies use a ninth of the line and still get about 9 bits in ten thousand wrong. The rest of this part is about how the gap between 0.111 and 0.531 can be closed.

## Step 4 · One check bit finds an error and cannot place it

Repeating protects every bit by itself. The other road is to protect several bits together, and the smallest step on that road is one check bit. Let's say you send four message bits and add a fifth bit by rule 10d, so that the five bits always hold an even number of 1s. For the message 1, 0, 1, 1 the check bit is 1, and you send 1, 0, 1, 1, 1.

Your friend counts the 1s in what arrives. If one bit was flipped on the way, the count is odd, by rule 10c, and he knows that something went wrong. What he does not know is which of the five bits it was, because a flip in any of them makes the count odd in the same way. So one check bit can find an error and cannot repair it. It also has a blind spot. Two flips turn the count even again, and such a block passes his check although it is wrong.

Formula (46) with n = 5 and f = 0.1 says how often each case comes up.

1. No flips: 0.9^5 = 0.59049. The block is right and passes.
2. One, three or five flips, which he notices: 5 × 0.1 × 0.9^4 + 10 × 0.1^3 × 0.9^2 + 0.1^5 = 0.32805 + 0.0081 + 0.00001 = 0.33616.
3. Two or four flips, which pass unnoticed: 10 × 0.1^2 × 0.9^3 + 5 × 0.1^4 × 0.9 = 0.0729 + 0.00045 = 0.07335.
4. Check with rule 1a: 0.59049 + 0.33616 + 0.07335 = 1.

The rate is 4 ÷ 5 = 0.8, which is high. On a line where your friend can ask you to send a block again, noticing is all he needs, and the last digit of a barcode in lesson 6 is used in that way. But on a line with no way back he has to repair the block himself, and for that he has to learn where the flip is.

## Step 5 · The Hamming code: three check bits that point at the error

Richard Hamming's idea was to use several check bits and to let each of them guard a different group of bits, with the groups overlapping. Take four message bits and three check bits, and draw three circles that overlap. Message bit 1 goes where circles 1 and 2 overlap, message bit 2 where circles 1 and 3 overlap, message bit 3 where circles 2 and 3 overlap, and message bit 4 goes in the middle, inside all three. Each circle then has one place left that belongs to it alone, and its check bit goes there.

| Circle | Message bits inside it | Its own check bit |
|---|---|---|
| Circle 1 | 1, 2 and 4 | check bit 1 |
| Circle 2 | 1, 3 and 4 | check bit 2 |
| Circle 3 | 2, 3 and 4 | check bit 3 |

By (T10) you set each check bit so that its circle holds an even number of 1s. Let's say your message is 1, 0, 1, 1.

1. Circle 1 holds message bits 1, 2 and 4, which are 1, 0, 1. That is two 1s, an even number, so check bit 1 is 0.
2. Circle 2 holds message bits 1, 3 and 4, which are 1, 1, 1. Three 1s is odd, so check bit 2 is 1.
3. Circle 3 holds message bits 2, 3 and 4, which are 0, 1, 1. That is two 1s, so check bit 3 is 0.
4. You send the seven bits 1, 0, 1, 1, 0, 1, 0, with the message first and the check bits after it.

::: scene circles

Now let's say message bit 3 is flipped on the way, so your friend receives 1, 0, 0, 1, 0, 1, 0. He counts the 1s in each circle, with its check bit included.

1. Circle 1 holds message bits 1, 2, 4 and check bit 1, which are 1, 0, 1, 0. Two 1s, even.
2. Circle 2 holds message bits 1, 3, 4 and check bit 2, which are 1, 0, 1, 1. Three 1s, odd.
3. Circle 3 holds message bits 2, 3, 4 and check bit 3, which are 0, 0, 1, 0. One 1, odd.

By rule 10c a flipped bit turns every circle it sits in from even to odd and leaves the other circles alone. So the flipped bit sits in circles 2 and 3 and not in circle 1, and message bit 3 is the only bit that does. He flips it back and reads 1, 0, 1, 1.

This works for every bit, because no two of the seven bits sit in the same set of circles.

| Circles that come out odd | The bit that was flipped |
|---|---|
| none | none |
| 1 only | check bit 1 |
| 2 only | check bit 2 |
| 3 only | check bit 3 |
| 1 and 2 | message bit 1 |
| 1 and 3 | message bit 2 |
| 2 and 3 | message bit 3 |
| 1, 2 and 3 | message bit 4 |

Whichever single bit is flipped, the pattern of odd circles names it. The code sends 4 message bits in 7, so by (48) its rate is 4 ÷ 7 = 0.571, against 0.333 for three copies. Both repair one flip per block, but a block of the three-copy code is 3 sent bits and a block of this code is 7, so that comparison is not an even one yet. Step 8 does it properly.

## Step 6 · Why three check bits are the right number for seven bits

Each of your friend's three circles comes out even or odd, so by formula (1) there are 2^3 = 8 patterns he can see. He needs one pattern that says no flip, and a different pattern for every bit that might have been flipped. With a block of 7 bits that makes 1 + 7 = 8 patterns, and the table of Step 5 uses all eight. Nothing is wasted and nothing is missing.

The same count works for any number of check bits.

> 2^(number of check bits) ≥ block length + 1, for a code that can place one flip ……… (49)

With r check bits the longest block has 2^r − 1 bits, and the bits that are not check bits carry the message.

| Check bits | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| Block length | 3 | 7 | 15 | 31 | 63 |
| Message bits | 1 | 4 | 11 | 26 | 57 |
| Rate | 0.333 | 0.571 | 0.733 | 0.839 | 0.905 |

The first column is a code you know already. One message bit with two check bits is the three-copy code of Step 1, because a circle that holds one message bit and one check bit makes the check bit a copy of the message bit. Hamming's paper of 1950 gave the whole family. The rate climbs toward 1 as the blocks get longer, but every block still survives only one flip, and a longer block is hit by two flips more often. So this family alone does not reach Shannon's limit, and Step 8 shows the trouble in numbers.

## Step 7 · Codewords, and how far apart they are

The blocks that a code allows you to send are its codewords. The Hamming code has 2^4 = 16 of them, one for each message of four bits, out of the 2^7 = 128 blocks of seven bits that exist. What makes the code work is that any two of its codewords differ in at least 3 places.

1. Two codewords cannot differ in 1 place only. If they did, flipping that one bit of a codeword would give another codeword, with all circles even. But every bit sits in at least one circle, and by rule 10c a single flip turns that circle odd.
2. They cannot differ in 2 places only either. By the table of Step 5 the two bits sit in different sets of circles, so some circle holds one of them and not the other, and flipping both turns that circle odd.
3. So any two codewords differ in at least 3 places. Some differ in exactly 3, for example 0000000 and 1110000, so 3 is the smallest gap.

Now let's say one bit of your codeword is flipped on the way. What arrives differs from your codeword in 1 place. Every other codeword differs from yours in at least 3 places, and one flip can bring the block at most one place closer to it, so it still differs from what arrived in at least 2. Your codeword is the closest one, and a friend who picks the closest codeword is right. The same argument with more flips gives the general rule.

> a code whose codewords differ in at least 2 × t + 1 places can repair up to t flips in a block ……… (50)

The three-copy code has the two codewords 000 and 111, which differ in 3 places, so it repairs 1 flip. The codewords of the five-copy code differ in 5 places, so it repairs 2, and the seven-copy code repairs 3. The Hamming code has a gap of 3 and repairs 1.

There is one more thing to see in these counts. Give every codeword its own cloud, made of the codeword and the 7 blocks that are one flip away from it, so a cloud holds 1 + 7 = 8 blocks. By line 3 no block can be in two clouds, because two codewords that were both within one flip of it would differ in at most 2 places. So the clouds of the 16 codewords hold 16 × 8 = 128 different blocks, and that is every block of seven bits there is.

> number of codewords × (1 + block length) ≤ 2^(block length), for a code that repairs one flip ……… (51)

The Hamming code meets (51) with the two sides equal. Whatever arrives lies in exactly one cloud, so your friend always has an answer, and no code of this length that repairs one flip can have more codewords. Shannon's paper of 1948 already shows this code, with the credit to Hamming, as its example of a code that fits its line with nothing to spare.

## Step 8 · How the Hamming code does on a real line

On the line that flips one bit in ten, a block of seven is read right when it has no flip or one flip. By (46):

1. No flip: 0.9^7 = 0.4783.
2. One flip: 7 × 0.1 × 0.9^6 = 7 × 0.1 × 0.5314 = 0.3720.
3. The block is right with chance 0.4783 + 0.3720 = 0.8503, and wrong with chance 1 − 0.8503 = 0.1497.

About 15 blocks in a hundred come out wrong, which is poor. Put that beside two other ways of sending four message bits down the same line. With no code all four arrive right with chance 0.9^4 = 0.6561. With three copies each bit is right with chance 1 − 0.028 = 0.972, by Step 1, and all four with chance 0.972^4 = 0.8926.

| Four message bits sent | Sent bits | Rate | Chance that the four are not all right |
|---|---|---|---|
| with no code | 4 | 1 | 0.3439 |
| as three copies of each | 12 | 0.333 | 0.1074 |
| in one Hamming block | 7 | 0.571 | 0.1497 |

The Hamming code gets more blocks wrong than three copies do, 15 in a hundred against 11, but it sends the same four bits with 7 sent bits where three copies need 12. So sharing the check bits pays. Still, neither result is good, and the reason is the same for both. On this line two or more flips in a block of seven have the chance 0.1497, and a code that repairs one flip per block is beaten every time that happens.

On a better line the picture changes. With a flip chance of one in a hundred the same sums give 0.0394 with no code, 0.0012 with three copies and 0.0020 with the Hamming code. Worked example 5 goes through them.

## Step 9 · Long blocks: the number of flips keeps to its average

Short blocks fail because the noise in a short block is lumpy. Seven bits on this line carry 0.7 flips on average, and yet two or more turn up in 15 blocks out of a hundred. Lesson 7 said that long blocks behave better, and formula (46) can show it. Let's say you send a block of n bits down the line that flips one in ten, and you ask how likely it is that between 7 and 13 in a hundred of its bits are flipped.

| Block length n | 10 | 100 | 1,000 | 10,000 |
|---|---|---|---|---|
| Numbers of flips that count as close | 1 | 7 to 13 | 70 to 130 | 700 to 1,300 |
| Chance that the block is that close | 0.387 | 0.759 | 0.9987 | above 0.999999 |

For n = 10 the entry is formula (46) used once: 10 × 0.1 × 0.9^9 = 10 × 0.1 × 0.38742 = 0.387. The other entries add up formula (46) over many values of k, 61 of them for n = 1,000, and a computer did that, because the sums are long but not hard. The table says in numbers what lesson 7 said in words. Nobody can say which bits of a long block will be flipped, but how many will be flipped is close to certain, and in a block of a thousand it is close to a hundred.

## Step 10 · Counting the patterns of flips

If the line flips about a hundred bits of a thousand, how many different patterns of flips can it produce? Tool 9 could count them one number of flips at a time, and formula (9) gives a short way to the size of the result. Let's say a block has n bits and you count the patterns with at most k flips, where k is at most half of n. Write g for the share k ÷ n, and imagine for a moment a line whose flip chance is exactly g.

1. On that line one pattern with exactly k flips has the chance g^k × (1 − g)^(n − k), by line 1 of Step 2.
2. The information in such a pattern is log₂ of 1 divided by its chance, by (5). Rule (A) turns the log of a product into a sum of logs, so the information is k × log₂(1 ÷ g) + (n − k) × log₂(1 ÷ (1 − g)).
3. Put g × n in place of k and (1 − g) × n in place of n − k. The information is n × (g × log₂(1 ÷ g) + (1 − g) × log₂(1 ÷ (1 − g))), and the bracket is formula (9). So the information is n × h(g) bits.
4. Turn that around with (T4) and rule 7a. The chance of one such pattern is 2^(−n × h(g)).
5. A pattern with fewer flips is at least as likely on that line. Each flip less swaps a factor g for a factor 1 − g, and 1 − g is not the smaller of the two as long as g is at most a half. So every pattern with at most k flips has a chance of at least 2^(−n × h(g)).
6. All these patterns are different things that can happen, so by rule 1a their chances add up to at most 1. That gives the number of patterns × 2^(−n × h(g)) ≤ 1.
7. Multiply both sides by 2^(n × h(g)).

> number of patterns with at most k flips among n bits ≤ 2^(n × h(k ÷ n)), when k is at most half of n ……… (52)

Check it on a small case. With n = 10 and k = 1 there are 1 + 10 = 11 patterns, one with no flip and ten with one flip. The right side is 2^(10 × 0.469) = 2^4.69, which lies between 2^4 = 16 and 2^5 = 32, and a calculator gives about 26. So 11 ≤ 26, as (52) says.

Now the case of lesson 7. With n = 1,000 and k = 100 the right side is 2^(1,000 × 0.469) = 2^469. A computer that adds up the counts of Tool 9 finds that the patterns with at most 100 flips number about 2^465, so for long blocks the bound sits close to the true count. A number like 2^469 has 142 digits. That is how many ways the line has of spoiling a block of a thousand bits without going over its average, and it is still next to nothing beside the 2^(1,000) blocks that exist.

## Step 11 · The count behind Shannon's limit

Now put Steps 7, 9 and 10 together for a long block on a line with flip chance f. Whatever codeword you send, what arrives is almost surely one of the blocks that lie about f × n flips away from it, by Step 9. Call those blocks the cloud of the codeword. By Step 10 a cloud holds about 2^(n × h(f)) blocks. Your friend can tell your codeword from the others only if its cloud stays clear of theirs, as the clouds of Step 7 stayed clear of each other. There are 2^n blocks in all, so the clouds of all the codewords together have to fit into 2^n.

> number of codewords × 2^(n × h(f)) ≤ 2^n, roughly ……… (53)

1. Divide both sides by 2^(n × h(f)). By rules 7a and 3a, dividing by a power of two subtracts its power, so the number of codewords is at most 2^(n − n × h(f)).
2. By (3), choosing one out of that many codewords takes n − n × h(f) message bits.
3. By (48) the rate is the message bits divided by n, which is 1 − h(f).

> rate ≤ 1 − h(f), which is the capacity (41) of the bit flip line ……… (54)

So the capacity that part 4 found from mutual information comes out of a count as well. On the line that flips one in ten, a block of 1,000 bits has clouds of about 2^469 blocks, which leaves room for about 2^(1,000 − 469) = 2^531 codewords. That is 531 message bits in 1,000 sent bits. Formula (51) was this same count in a case small enough to be done exactly, with clouds of 8 blocks, 128 blocks in all and 16 codewords.

The word roughly in (53) is there for a reason. The edge of a cloud is not sharp. Step 9 says that the number of flips is close to f × n, not equal to it, so a proof has to say how close and has to count a band of patterns around the average. Shannon showed that for long blocks the band changes the power in (53) by as small a share of n as you want, and this page does not go through that part. What the count does show is the second half of the theorem as lesson 7 stated it. If you try to send at a rate above 1 − h(f), the clouds cannot all fit. They must overlap heavily, and no rule your friend could follow can sort out the overlaps.

## Step 12 · Why codes that good exist

The first half of the theorem says that rates below the capacity can be reached, and Shannon's way of showing it is an unusual one. He did not build a code. He picked one at random and showed that it works.

Let's say you want 2^400 codewords of 1,000 bits each, which is a rate of 0.4 on the line that flips one in ten. You choose every codeword by tossing a fair coin 1,000 times, and you give your friend the whole list. He follows this rule: he looks for a codeword that differs from what arrived in at most 120 places, and if there is exactly one, he takes it. Two things can go wrong.

1. The line may flip more than 120 bits, and then your own codeword is out of his reach. Formula (46), added up by computer for every k above 120, puts the chance of that at 0.017.
2. Some other codeword may lie within 120 places of what arrived. By (52), the blocks within 120 places of what arrived number at most 2^(1,000 × h(0.12)).
3. h(0.12) by formula (9). For 0.12: 1 ÷ 0.12 = 8.33333, and log₂ 8.33333 = 0.92082 ÷ 0.30103 = 3.059. For 0.88: 1 ÷ 0.88 = 1.13636, and log₂ 1.13636 = 0.05552 ÷ 0.30103 = 0.184. So h(0.12) = 0.12 × 3.059 + 0.88 × 0.184 = 0.3671 + 0.1619 = 0.529. To stay on the safe side, take it as at most 0.53, and then at most 2^530 blocks are within his reach.
4. Any one other codeword was chosen by coin tosses, so it is equally likely to be each of the 2^(1,000) blocks. The chance that it is one of those 2^530 is 2^530 ÷ 2^(1,000) = 2^(−470).
5. There are fewer than 2^400 other codewords. The chance that at least one of them lands within reach is at most the sum of their chances, because adding counts a case twice when two of them land there and never counts a case too little. The sum is 2^400 × 2^(−470) = 2^(−70).

> chance of an error ≤ chance that the line flips more than the reach + number of codewords × blocks within reach ÷ 2^n ……… (55)

Here that is 0.017 + 2^(−70). The second part is one chance in a number with 22 digits, and the first part is under 2 in a hundred. This was the average over all the lists that the coin could have produced, and an average cannot be below every one of its members, so at least one list does this well or better. So a code with a rate of 0.4 and under 2 wrong blocks in a hundred exists, on a line where nine copies ran at a rate of 0.111.

Longer blocks shrink the first part as well. Take blocks of 10,000 bits, a reach of 1,100 flips and 2^(4,500) codewords, which is a rate of 0.45. The chance that the line flips more than 1,100 bits is 0.0005, again by computer. Worked example 3 of part 4 found that h(0.11) is one half to three places, and it lies a shade under one half, so at most 2^(5,000) blocks are within reach and the second part is 2^(4,500) × 2^(5,000) ÷ 2^(10,000) = 2^(−500). As the blocks grow, the reach can be drawn closer to one flip in ten, and the rate can be pushed as near to 0.531 as you want while the errors keep shrinking. That is the first half of the theorem. A full proof needs more care than this page has taken, above all with line 1 for every block length at once, but its plan is the one you see here.

Two things keep this from being the end of the story. A list of 2^400 random codewords cannot be stored anywhere, and your friend could not search it, so Shannon's code is a proof that good codes exist and not a code you can use. Finding codes that come close to the limit and can be decoded quickly took until the 1990s, as lesson 7 said.

## Step 13 · A first look ahead: codes for qubits

The codes of this part lean on two things that a qubit does not allow. The repetition code copies a bit, and a qubit cannot be copied. The Hamming code has your friend read all seven bits and count, and reading a qubit disturbs it. Quantum error correction keeps the ideas and changes how they are carried out.

The check survives best. A check bit never said what the message bits are. It said only whether a group of bits holds an even or an odd number of 1s. A quantum code measures that kind of fact about a group of qubits, even or odd, without learning any single qubit, and the pattern of odd checks still points at the error, as in Step 5. Topic 2 of the error correction shelf builds the first such code, which protects one qubit with three and is the three-copy code of Step 1 with the copying taken out. Topic 7 builds a quantum code from the Hamming code of this part. It uses the three circles twice, once to find bit flips and once to find the phase flips that the last step of part 4 mentioned, and it stores one qubit in seven. Topic 8 has the quantum twin of the count (51).

The counting of Steps 10 to 12 moves over as well, and lesson 7 of the quantum page says what comes out of it. A quantum channel has more than one capacity, and for some of them the exact value is still unknown.
