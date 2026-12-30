---
title: Bits, information and entropy
---

## Example 1 · The health check

Your health check says OK with chance 0.9 and FAIL with chance 0.1, and you want the entropy per line. The plan is formula (9): you find the information in each message with (5), weight each by its chance, and add.

1. Information in OK. 1 ÷ 0.9 = 1.11111. log₂ 1.11111 = 0.04576 ÷ 0.30103 = 0.152 bits.
2. Information in FAIL. 1 ÷ 0.1 = 10. log₂ 10 = 1 ÷ 0.30103 = 3.322 bits.
3. Each one times its chance. 0.9 × 0.152 = 0.137. 0.1 × 3.322 = 0.332.
4. Add. 0.137 + 0.332 = 0.469 bits.

Answer: 0.469 bits per line. In practice this means that 1,000 lines hold about 469 bits of information, so a good compressor can store them in about 469 stored bits and not 1,000.

## Example 2 · Six equal options

Let's say the station has six lockers and your parcel is equally likely to be in any of them, and you want the entropy. All outcomes have the same chance, so formula (11) applies: H = log₂ 6 = 0.77815 ÷ 0.30103 = 2.585 bits.

Answer: 2.585 bits, the number you met in Step 2.

## Example 3 · Two sources together

Let's say you watch two things at once that have nothing to do with each other: your health check from example 1, and a separate source that sends A or B with equal chance. You want the entropy of the pair. The plan is to list every joint outcome with its chance and then use (7).

1. List the joint outcomes with rule 1b. OK with A: 0.9 × 0.5 = 0.45. OK with B: 0.45. FAIL with A: 0.1 × 0.5 = 0.05. FAIL with B: 0.05. Check with rule 1a: 0.45 + 0.45 + 0.05 + 0.05 = 1.
2. Information in a 0.45 outcome. 1 ÷ 0.45 = 2.22222. log₂ 2.22222 = 0.34679 ÷ 0.30103 = 1.152 bits.
3. Information in a 0.05 outcome. 1 ÷ 0.05 = 20. log₂ 20 = 1.30103 ÷ 0.30103 = 4.322 bits.
4. By (7), with the two equal pairs grouped: (0.45 + 0.45) × 1.152 + (0.05 + 0.05) × 4.322 = 0.9 × 1.152 + 0.1 × 4.322 = 1.037 + 0.432 = 1.469 bits.
5. Compare with the two sources taken one at a time: 0.469 + 1 = 1.469.

Answer: 1.469 bits. The entropies of separate sources add, which is Step 4 at work. You and your friend in the two towns of lesson 4 got 1.469 as well, because your four joint chances are the same four numbers. The difference is in how the total splits. Here it is 0.469 + 1, for two separate sources, and there it was 1 + 1 − 0.531, for two linked ones. Maths part 2 works that through.

## Example 4 · A qubit

Your colleague's device prepares a qubit as 0 with chance 0.8 and as 1 with chance 0.2, and you want its entropy. By Step 9, formula (9) applies with p = 0.8.

1. 1 ÷ 0.8 = 1.25. log₂ 1.25 = 0.09691 ÷ 0.30103 = 0.322 bits.
2. 1 ÷ 0.2 = 5. log₂ 5 = 0.69897 ÷ 0.30103 = 2.322 bits.
3. By (9): 0.8 × 0.322 + 0.2 × 2.322 = 0.258 + 0.464 = 0.722 bits.

Answer: 0.722 bits, which matches the 0.8 column of the table in Step 6.
