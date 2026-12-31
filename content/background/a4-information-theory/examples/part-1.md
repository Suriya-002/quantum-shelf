---
title: Bits, information and entropy
---

## Example 1 · The health check

Your health check says OK with chance 0.9 and FAIL with chance 0.1, and you want the entropy per line. The plan is formula (9): you find the information in each message with (5), weight each by its chance, and add.

::: steps 62
0 bar 0 0 86.8 | OK | 0.9 y 0.9 ; 0.1 r 0.1
0 word <86.8 0 FAIL
0 sum entropy of one line = ?
0 says Nine lines in ten say OK and one says FAIL. How much does a line tell you on average?
1 blocks 0 14 78.12 22.6/3.5 | 1 0.152 y 0.152
1 sum log₂ 1.11111 = 0.04576 ÷ 0.30103 = 0.152
1 says Every message gets a block as high as the information in it. You expect an OK, so its block is only 0.152 bits high.
2 blocks 78.12 14 8.68 22.6/3.5 | 1 3.322 r 3.322
2 sum log₂ 10 = 1 ÷ 0.30103 = 3.322
2 says A FAIL is rare, so it tells you far more, 3.322 bits.
3 bar 0 42 86.8 | chance times information | 0.137 y ; 0.332 r
3 sum 0.9 × 0.152 = 0.137 and 0.1 × 3.322 = 0.332
3 says Each block is as wide as the chance of its message, so its area is chance times information. OK comes to 0.137 and FAIL to 0.332.
4 bar 0 52.4 86.8 | one line on average | 0.469 g ; A:0.531 _ saved
4 sum 0.137 + 0.332 = 0.469
4 says Add the two areas, and you have the entropy, 0.469 bits per line.
A note 0.469 bits per line
A sum 1,000 lines hold about 469 bits
A says The plain code spends a whole stored bit on every line, which is the full width here. A good compressor needs about 469 stored bits for 1,000 lines.
cap The blocks are as wide as the chance of a message and as high as the information in it, so the area is what the message adds to the average.
:::

1. Information in OK. 1 ÷ 0.9 = 1.11111. log₂ 1.11111 = 0.04576 ÷ 0.30103 = 0.152 bits.
2. Information in FAIL. 1 ÷ 0.1 = 10. log₂ 10 = 1 ÷ 0.30103 = 3.322 bits.
3. Each one times its chance. 0.9 × 0.152 = 0.137. 0.1 × 3.322 = 0.332.
4. Add. 0.137 + 0.332 = 0.469 bits.

Answer: 0.469 bits per line. In practice this means that 1,000 lines hold about 469 bits of information, so a good compressor can store them in about 469 stored bits and not 1,000.

## Example 2 · Six equal options

Let's say the station has six lockers and your parcel is equally likely to be in any of them, and you want the entropy of the locker number.

::: steps 45
0 box 0 0 12.8 9.4 l 1
0 box 14.8 0 12.8 9.4 l 2
0 box 29.6 0 12.8 9.4 l 3
0 box 44.4 0 12.8 9.4 l 4
0 box 59.2 0 12.8 9.4 l 5
0 box 74 0 12.8 9.4 l 6
0 word ~43.4 11.2 each with the same chance
0 sum entropy = ?
0 says Your parcel lies in one of six lockers, and each is as likely as the next. How much does the locker number tell you?
1 scale 6 38.6 70 0 3 | 0 1 2 3
1.1 mark 2 3.4 l 4 lockers
1.2 mark 3 3.4 l 8 lockers
1 sum H = log₂ 6
1 says The chances are all the same, so the entropy is the logarithm of the number of lockers. Four lockers take 2 questions and eight take 3, so six must lie in between.
2 mark 2.585 11.4 y 6 lockers: 2.585
2 sum log₂ 6 = 0.77815 ÷ 0.30103 = 2.585
2 says Two logarithms from the calculator put the number at 2.585.
A note 2.585 bits
A sum 2.585 questions per parcel, on average
A says You cannot ask 0.585 of a question. The number is an average over many parcels, for somebody who asks as well as possible.
cap The line at the bottom counts questions, or bits.
:::

1. All six outcomes have the same chance, so formula (11) applies and H = log₂ 6.
2. Rule C turns this into two logarithms that a calculator has: log₂ 6 = 0.77815 ÷ 0.30103 = 2.585 bits.

Answer: 2.585 bits, the number you met in Step 2. You cannot ask the attendant 0.585 of a question, so it is an average over many parcels.

## Example 3 · Two sources together

Let's say you watch two things at once that have nothing to do with each other: your health check from example 1, and a separate source that sends A or B with equal chance. You want the entropy of the pair. The plan is to list every joint outcome with its chance and then use (7).

::: steps 64
0 bar 48 0 38.8 | health check | 0.9 y OK 0.9 ; 0.1 r -
0 word <86.8 0 FAIL 0.1
0 bar 48 10.4 38.8 | other source | 0.5 l A 0.5 ; 0.5 b B 0.5
0 word <10 6.1 OK
0 word <10 13.5 FAIL
0 word ~18.8 0.2 A
0 word ~31.6 0.2 B
0-0 tab 11 4.5 [[?, ?; ?, ?]] w=12
0 sum entropy of the pair = ?
0 says You watch two sources that have nothing to do with each other. One is your health check, and the other sends A or B with equal chance.
1 tab#t 11 4.5 [[0.45, 0.45; 0.05, 0.05]] seq w=12
1 sum 0.9 × 0.5 = 0.45 and 0.1 × 0.5 = 0.05
1 says Because they have nothing to do with each other, the chances multiply. That gives four pairs, and their chances add up to 1.
2 lit t y 11 12
2 blocks 0 26 86.8 14.4/4.6 | 0.45 1.152 y 1.152 ; 0.45 1.152 y 1.152
2 sum log₂ 2.22222 = 1.152
2 says The two pairs with an OK are the common ones. Each of them tells you 1.152 bits.
3 lit t r 21 22
3 blocks 78.12 26 86.8 14.4/4.6 | 0.05 4.322 r - ; 0.05 4.322 r -
3 word <77 26.4 4.322 each
3 sum log₂ 20 = 4.322
3 says The two pairs with a FAIL are rare, and each of them tells you 4.322 bits.
4 bar 0 43.6 86.8/1.5 | both sources together | 1.037 y ; 0.432 r
4 sum 0.9 × 1.152 + 0.1 × 4.322 = 1.037 + 0.432 = 1.469
4 says The four areas add up to 1.469 bits for the pair.
5 bar 0 54 86.8/1.5 | one at a time | 0.469 p check 0.469 ; 5.1:1 l A or B: 1
5 sum 0.469 + 1 = 1.469
5 says Now take the sources one at a time, 0.469 bits for the check and 1 bit for A or B. Laid end to end they come to the same length.
A note The entropies add
A sum 1.469 bits both ways
A says When two sources have nothing to do with each other, nothing is counted twice, and the entropy of the pair is the sum of the two.
cap The two long bars at the bottom use one scale.
:::

1. List the joint outcomes with rule 1b. OK with A: 0.9 × 0.5 = 0.45. OK with B: 0.45. FAIL with A: 0.1 × 0.5 = 0.05. FAIL with B: 0.05. Check with rule 1a: 0.45 + 0.45 + 0.05 + 0.05 = 1.
2. Information in a 0.45 outcome. 1 ÷ 0.45 = 2.22222. log₂ 2.22222 = 0.34679 ÷ 0.30103 = 1.152 bits.
3. Information in a 0.05 outcome. 1 ÷ 0.05 = 20. log₂ 20 = 1.30103 ÷ 0.30103 = 4.322 bits.
4. By (7), with the two equal pairs grouped: (0.45 + 0.45) × 1.152 + (0.05 + 0.05) × 4.322 = 0.9 × 1.152 + 0.1 × 4.322 = 1.037 + 0.432 = 1.469 bits.
5. Compare with the two sources taken one at a time: 0.469 + 1 = 1.469.

Answer: 1.469 bits. The entropies of separate sources add, which is Step 4 at work. You and your friend in the two towns of lesson 4 got 1.469 as well, because your four joint chances are the same four numbers. The difference is in how the total splits. Here it is 0.469 + 1, for two separate sources, and there it was 1 + 1 − 0.531, for two linked ones. Maths part 2 works that through.

## Example 4 · A qubit

Your colleague's device prepares a qubit as 0 with chance 0.8 and as 1 with chance 0.2, and you want its entropy. By Step 9, formula (9) applies with p = 0.8.

::: steps 66
0 who 0 0 13 colleague
0 bar 18 3 68.8 | her device makes | 0.8 y 0, eight in ten ; 0.2 b 1
0 sum entropy of the qubit = ?
0 says Your colleague's device makes a 0 eight times in ten and a 1 two times in ten. How much doubt does its qubit hold?
1 blocks 18 17 55.04 12/2.6 | 1 0.322 y 0.322
1 sum log₂ 1.25 = 0.09691 ÷ 0.30103 = 0.322
1 says A 0 is no surprise, so it tells you 0.322 bits.
2 blocks 73.04 17 13.76 12/2.6 | 1 2.322 b 2.322
2 sum log₂ 5 = 0.69897 ÷ 0.30103 = 2.322
2 says A 1 comes less often and tells you 2.322 bits.
3 bar 18 32 68.8 | on average | 0.258 y ; 0.464 b
3 sum 0.8 × 0.322 + 0.2 × 2.322 = 0.258 + 0.464 = 0.722
3 says Weigh each block by its chance and add. The entropy is 0.722 bits.
A cols 0 49 86.8 11.4/1 | 1 k 1 / 0.5 ; 0.971 k 0.971 / 0.6 ; 0.881 k 0.881 / 0.7 ; 0.722 y 0.722 / 0.8 ; 0.469 k 0.469 / 0.9 ; 0.081 k 0.081 / 0.99 ; 0 k 0 / 1
A note 0.722 bits
A sum H = 0.722 bits at the chance 0.8
A says The columns are the table of Step 6, with the chance of the likelier answer below each one. Your colleague's device is the yellow one.
cap The columns at the bottom are the entropies of a source with two outcomes. The more lopsided the source is, the lower the column.
:::

1. 1 ÷ 0.8 = 1.25. log₂ 1.25 = 0.09691 ÷ 0.30103 = 0.322 bits.
2. 1 ÷ 0.2 = 5. log₂ 5 = 0.69897 ÷ 0.30103 = 2.322 bits.
3. By (9): 0.8 × 0.322 + 0.2 × 2.322 = 0.258 + 0.464 = 0.722 bits.

Answer: 0.722 bits, which matches the 0.8 column of the table in Step 6.
