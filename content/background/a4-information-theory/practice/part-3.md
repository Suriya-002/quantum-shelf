---
title: Compression: why entropy is the limit, and how to build the best code
---

## Practice sums

1. Which of these codes can be read as they arrive? The first has the words 0, 10, 110 and 1110. The second has 1, 10 and 100. The third has 00, 01, 100, 101 and 11.
2. Work out the budget that each of the three codes of sum 1 spends. What does the result for the second code tell you?
3. Read the stored bits 1100101110 with the smart code, A = 0, B = 10, C = 110 and D = 111.
4. Build a code with the lengths 2, 2, 3, 3 and 3. Is there room for a sixth word of three stored bits, and for a seventh?
5. A source has three messages with the chances 0.7, 0.2 and 0.1. Find the rounded lengths of Step 4, the budget they spend and their average, and check the result against (33).
6. Use Huffman's method on the source of sum 5. Find the average with (36), and say how far it is above the entropy.
7. Split the average of sum 6 into the three parts of formula (31).
8. A die has six equally likely faces. Use Huffman's method to find the best code for one throw and its average. Where have you seen that number before?
9. For two throws of the die at a time, the best code for the 36 pairs has 28 words of five stored bits and 8 words of six. Check that it spends the whole budget, find its average per throw, and check the result against (35).
10. In Step 6, Huffman's code for the build system spent 2.2 stored bits, with the lengths 2, 2, 2, 3 and 3. Split the 2.2 into the three parts of formula (31).
11. (Think) A source has four messages with the chances 0.5, 0.2, 0.2 and 0.1. Your colleague says she has a code for it that spends 1.7 stored bits per message on average. Can that be right?
12. In worked example 5, write each count in three stored bits, with 0 to 6 as counts and 7 as the signal that the count goes on. How many stored bits does a day take now?
13. (Think) In the best code for blocks of six health check lines, the block of six FAIL lines has a word of 17 stored bits. How many stored bits does a day take on which every line says FAIL, and why is the code still a good one?

## Solutions

1. In the first code no word is the start of another, so it can be read. In the second, 1 is the start of 10 and of 100, so it cannot be read as it arrives. In the third, no word is the start of another, so it can be read.
2. First code: 1/2 + 1/4 + 1/8 + 1/16 = 0.9375. Second code: 1/2 + 1/4 + 1/8 = 0.875. Third code: 1/4 + 1/4 + 1/8 + 1/8 + 1/4 = 1. The second code stays within the budget and still fails the test of Step 1. So the budget rule tells you that words with the lengths 1, 2 and 3 can be chosen well, for example 0, 10 and 110, and it does not tell you that these three were.
3. 110 is C, 0 is A, 10 is B, 111 is D and 0 is A, so the disk held C A B D A.
4. The budget is 1/4 + 1/4 + 1/8 + 1/8 + 1/8 = 0.875, which is within (30). The pieces run from 0 to 1/4, from 1/4 to 1/2, from 1/2 to 5/8, from 5/8 to 3/4 and from 3/4 to 7/8, and the words are 00, 01, 100, 101 and 110. One eighth of the bar is still empty, from 7/8 to 1, so a sixth word of three stored bits fits, and it is 111. After that the bar is full and there is no room for a seventh.
5. For 0.7: 1 ÷ 0.7 = 1.42857, and log₂ 1.42857 = 0.15490 ÷ 0.30103 = 0.515, which rounds up to 1. For 0.2: log₂ 5 = 2.322, which rounds up to 3. For 0.1: log₂ 10 = 3.322, which rounds up to 4. The budget is 1/2 + 1/8 + 1/16 = 0.6875. The average is 0.7 × 1 + 0.2 × 3 + 0.1 × 4 = 0.7 + 0.6 + 0.4 = 1.7 stored bits. The entropy is 0.7 × 0.515 + 0.2 × 2.322 + 0.1 × 3.322 = 0.3605 + 0.4644 + 0.3322 = 1.157 bits, and 1.157 ≤ 1.7 < 2.157, as (33) says.
6. Merge 0.1 and 0.2 into a card of 0.3, then that card and 0.7 into a card of 1. By (36) the average is 0.3 + 1 = 1.3 stored bits. The words have the lengths 1, 2 and 2, for example 0, 10 and 11. The code is 1.3 − 1.157 = 0.143 above the entropy.
7. The lengths 1, 2 and 2 spend 1/2 + 1/4 + 1/4 = 1, so S = 1 and log₂(1 ÷ S) = 0. The shares q are 0.5, 0.25 and 0.25. For D(p ‖ q): 0.7 ÷ 0.5 = 1.4 and log₂ 1.4 = 0.14613 ÷ 0.30103 = 0.485. 0.2 ÷ 0.25 = 0.8 and log₂ 0.8 = −0.09691 ÷ 0.30103 = −0.322. 0.1 ÷ 0.25 = 0.4 and log₂ 0.4 = −0.39794 ÷ 0.30103 = −1.322. By (20): 0.7 × 0.485 + 0.2 × (−0.322) + 0.1 × (−1.322) = 0.3395 − 0.0644 − 0.1322 = 0.143. So 1.3 = 1.157 + 0.143 + 0. The bar is full, and all of the waste comes from lengths that would suit the chances 0.5, 0.25 and 0.25.
8. Six cards of 1/6. Three merges of two such cards make three cards of 1/3. Two of those make a card of 2/3, and that card and the last 1/3 make 1. By (36): 1/3 + 1/3 + 1/3 + 2/3 + 1 = 8/3 = 2.667 stored bits. Two faces get words of two stored bits and four faces get words of three. It is the 2.667 questions of Step 2 of part 1, where you looked for a parcel in six lockers, and it is above log₂ 6 = 2.585 because 6 is not a power of two.
9. Budget: 28 words own 1/32 each and 8 words own 1/64 each, so 28 ÷ 32 + 8 ÷ 64 = 0.875 + 0.125 = 1. Average per pair, with every pair at chance 1/36: (28 × 5 + 8 × 6) ÷ 36 = 188 ÷ 36 = 5.222 stored bits. Per throw that is 5.222 ÷ 2 = 2.611. By (35) with n = 2 it has to lie between 2.585 and 2.585 + 0.5 = 3.085, and it does. Two throws at a time bring the cost from 2.667 down to 2.611.
10. The lengths spend 1/4 + 1/4 + 1/4 + 1/8 + 1/8 = 1, so S = 1 and the last part is 0. The shares q are 0.25, 0.25, 0.25, 0.125 and 0.125. 0.4 ÷ 0.25 = 1.6 and log₂ 1.6 = 0.20412 ÷ 0.30103 = 0.678. 0.2 ÷ 0.25 = 0.8 and 0.1 ÷ 0.125 = 0.8, and log₂ 0.8 = −0.322. By (20): 0.4 × 0.678 + 0.2 × (−0.322) + 0.2 × (−0.322) + 0.1 × (−0.322) + 0.1 × (−0.322) = 0.2712 − 0.0644 − 0.0644 − 0.0322 − 0.0322 = 0.078. So 2.2 = 2.122 + 0.078 + 0. Compare worked example 2, where the rounded code for the same source came to 2.122 + 0 + 0.678. Huffman's code fills the bar and is a little off in its proportions, while the rounded code has the right proportions and leaves part of the bar empty.
11. No. The entropy is 0.5 × 1 + 0.2 × 2.322 + 0.2 × 2.322 + 0.1 × 3.322 = 0.5 + 0.4644 + 0.4644 + 0.3322 = 1.761 bits, and by (32) no code spends less than that. Huffman's method merges 0.1 and 0.2 into 0.3, then 0.2 and 0.3 into 0.5, then 0.5 and 0.5 into 1, so the best code spends 0.3 + 0.5 + 1 = 1.8.
12. Seven OK lines in a row have the chance 0.9^7 = 0.9^4 × 0.9^3 = 0.6561 × 0.729 = 0.4783. So G = 1 + 0.4783 × G, which gives 0.5217 × G = 1 and G = 1 ÷ 0.5217 = 1.9168 groups per FAIL. A FAIL costs 3 × 1.9168 = 5.750 stored bits, and a day takes 144 × 5.750 = 828 stored bits. That is worse than the 725 of four stored bits. A group of three is cheaper, but runs of seven or more OK lines are common, so the signal is needed almost every second time.
13. A day has 1,440 ÷ 6 = 240 blocks, so that day takes 240 × 17 = 4,080 stored bits, nearly three times the 1,440 of the plain code. The code is still good because it was built for a server that says FAIL one time in ten. By rule 1b a day of nothing but FAIL lines has the chance 0.1^1,440, which is so small that it will never come up, and by Step 8 every code has to be long somewhere. This code puts its long words where they are almost never needed.

## Common mistakes

- Taking the budget rule for a test of the words in front of you. It is a statement about lengths. Words with those lengths can be chosen so that none starts another, but a particular choice can still fail, as the second code of worked example 1 does.
- Rounding the lengths down in Step 4. Lengths below log₂(1 ÷ p) overspend the budget, and then no code has them.
- Expecting the rounded code to be the best one. It only promises less than one stored bit over the entropy, and Huffman's code is never worse.
- Merging the two biggest cards in Huffman's method. It is the two smallest, every time, and the new card goes back among the others before you look for the two smallest again.
- Adding the chances of the first cards in (36). Only the cards made by a merge are added.
- Reading (35) as the cost of the best code. It is a ceiling that holds for every source, and for a given source the best code is often far below it.
- Thinking that a code at the entropy shortens every file. It shortens the average, and Step 8 shows that some files must get longer.
- Comparing a code with the entropy of the wrong source. The limit in (32) is the entropy of the source that the messages do come from.

## All results on one sheet

| What | Formula |
|---|---|
| A power below zero | 2^(−n) = 1 ÷ 2^n |
| Rounding up | x ≤ x rounded up < x + 1 |
| Average length of a code | p₁ × l₁ + p₂ × l₂ + … |
| The budget of a code | 1 ÷ 2^(l₁) + 1 ÷ 2^(l₂) + … ≤ 1 |
| Where the stored bits go | average length = H + D(p ‖ q) + log₂(1 ÷ S) |
| The limit | average length of any code ≥ H |
| The best code, one message at a time | H ≤ average length < H + 1 |
| A block of n messages | entropy = n × H, when the messages have nothing to do with each other |
| Source coding theorem | H ≤ stored bits per message with blocks of n < H + 1 ÷ n |
| Huffman's average | the chances on all the merged cards, added up |
| One merge | full code = merged code + the chance on the merged card |
| No code shrinks every file | 2^n files of n stored bits, and only 2^n − 1 shorter ones |
| The health check | 0.469 bits per line, 675 stored bits for a day |
