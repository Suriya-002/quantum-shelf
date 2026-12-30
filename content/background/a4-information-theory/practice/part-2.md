---
title: Two sources, relative entropy and Gibbs' inequality
---

## Practice sums

1. You and your colleague each run a test every day. Both tests pass with chance 0.6, only yours passes with chance 0.1, only hers passes with chance 0.2, and both fail with chance 0.1. Find the chance that yours passes, find the chance that hers passes given that yours did, and say whether the two tests are linked.
2. In the nightly build of Tool 5, last night's build failed. What is the chance that it ran on the old machine?
3. The two towns have the same weather on seven days out of ten, with even odds in each town. Find H(B given A), I(A ; B) and H(A, B).
4. (Think) Now the two towns have opposite weather on nine days out of ten. How much does your report tell you about his?
5. Source A sends X or Y with even odds. When A sends X, source B always sends 0, and when A sends Y, B sends 0 or 1 with even odds. Find H(B given A), H(B), I(A ; B) and H(A, B).
6. The truth is even odds between two messages and you planned for the chances 0.8 and 0.2. Find the waste per message. Then find it with the two swapped, where the truth is 0.8 and 0.2 and the plan is even odds.
7. Three letters have the chances 1/2, 1/4 and 1/4, and you store them with the plain code that spends two stored bits on every letter. Find the waste per letter with (22).
8. Someone tells you that a source with five possible messages has an entropy of 2.5 bits. Can that be right?
9. (Think) Why can I(A ; B) never be more than H(B)?
10. (Think) In Step 6 the truth was four equally likely letters, the plan was 1/2, 1/4, 1/8 and 1/8, and the waste came to 0.25 bits. Swap the two, so that the truth is 1/2, 1/4, 1/8 and 1/8 and the plan is four equally likely letters. What is the waste now, and does the answer show that the order in D(p ‖ q) does not matter?
11. (Think) You replace your weather report by the single word "weather" every day. Your friend's phone changes "rainy" to "wet" in his report. What does each change do to the mutual information of the two towns?
12. A bit flip line flips two bits in ten, and you send 0 and 1 equally often. How many bits get through for each bit you send?
13. Check the averaging rule (T6) with the values 1 and 16 and the chances 3/4 and 1/4.

## Solutions

1. By rule 5b, yours passes with chance 0.6 + 0.1 = 0.7 and hers passes with chance 0.6 + 0.2 = 0.8. By rule 5c, hers passes given that yours did with chance 0.6 ÷ 0.7 = 0.857. If the two tests had nothing to do with each other, rule 1b would give 0.7 × 0.8 = 0.56 for both passing, and the table says 0.6, so they are linked. A pass of yours lifts the chance of hers from 0.8 to 0.857.
2. By rule 5b the build fails with chance 0.12 + 0.08 = 0.2. By rule 5c, with the failure as the thing you know, the chance of the old machine is 0.12 ÷ 0.2 = 0.6. Before you heard of the failure it was 0.2.
3. Repeat Step 1 with 0.7. Each pair that agrees has chance 0.35 and each pair that disagrees has chance 0.15. Given your report, his is the same with chance 0.35 ÷ 0.5 = 0.7, so H(B given A) = 0.881 bits by the table in Step 6 of part 1. Then I(A ; B) = 1 − 0.881 = 0.119 bits by (17), and H(A, B) = 1 + 0.881 = 1.881 bits by (15).
4. The cells are now 0.05 where the reports agree and 0.45 where they differ. Given your report, his is the opposite with chance 0.45 ÷ 0.5 = 0.9, which again leaves 0.469 bits, so I(A ; B) = 1 − 0.469 = 0.531 bits, the same as for towns that agree on nine days in ten. Mutual information measures how well one report lets you predict the other, and a report that is nearly always the opposite predicts as well as one that is nearly always the same.
5. Given X, B is certain, which is 0 bits. Given Y, B is a fair question, which is 1 bit. By (13): H(B given A) = 0.5 × 0 + 0.5 × 1 = 0.5 bits. The cells are 0.5 for X with 0, 0 for X with 1, and 0.25 each for Y with 0 and Y with 1, so by rule 5b B sends 0 with chance 0.75 and 1 with chance 0.25, and H(B) = 0.811 bits (practice sum 3 of part 1). I(A ; B) = 0.811 − 0.5 = 0.311 bits by (17). H(A, B) = 1 + 0.5 = 1.5 bits by (15). Check with (18): 1 + 0.811 − 1.5 = 0.311.
6. Truth even, plan 0.8 and 0.2: 0.5 ÷ 0.8 = 0.625 and log₂ 0.625 = −0.20412 ÷ 0.30103 = −0.678. 0.5 ÷ 0.2 = 2.5 and log₂ 2.5 = 0.39794 ÷ 0.30103 = 1.322. By (20): 0.5 × (−0.678) + 0.5 × 1.322 = −0.339 + 0.661 = 0.322 bits. With the two swapped, (22) gives 1 − 0.722 = 0.278 bits.
7. The plain code has four words, 00, 01, 10 and 11, so it is a plan for four equally likely messages, and the fourth one has a true chance of 0. H = 1/2 × 1 + 1/4 × 2 + 1/4 × 2 = 1.5 bits. By (22): log₂ 4 − 1.5 = 0.5 stored bits wasted on every letter.
8. No. By (23) the most that five messages can hold is log₂ 5 = 0.69897 ÷ 0.30103 = 2.322 bits.
9. By (17), I(A ; B) = H(B) − H(B given A), and by (14) the amount taken away is never below 0. Your report cannot tell you more about his than his report holds.
10. By (22) the waste is log₂ 4 − 1.75 = 0.25 bits, the same number as before. That is a coincidence of these particular chances and shows nothing about the order. Worked example 2 has 0.531 one way round and 0.737 the other.
11. The single word can be worked out from your report and holds no doubt of its own, so it tells you nothing about his report and the mutual information drops to 0, which (28) allows. His change only renames a value and can be undone, so by Step 10 nothing is lost and the mutual information stays at 0.531 bits.
12. What arrives matches what was sent eight times in ten, so the table is the table of the two towns with 0.8 in place of 0.9. By (17), 1 − 0.722 = 0.278 bits get through for each bit you send.
13. The average is 3/4 × 1 + 1/4 × 16 = 0.75 + 4 = 4.75, and log₂ 4.75 = 0.67669 ÷ 0.30103 = 2.248. The logs are 0 and 4, and their average is 3/4 × 0 + 1/4 × 4 = 1. So 2.248 ≥ 1, as (T6) says.

## Common mistakes

- Reading H(B given A) as the doubt on one particular day. It is an average over the values of A, and a single value can leave more doubt than you began with, as the old machine does in worked example 1.
- Leaving out the weights in (13). When the values of A are not equally likely, each row's entropy counts with the chance of that row.
- Dividing by the wrong margin in rule 5c. You divide by the chance of the thing you know.
- Writing D(p ‖ q) the wrong way round. The true chances go in front and the planned ones behind.
- Expecting every term of (20) to be positive. Single terms can be negative, and only the total is never below 0.
- Adding H(A) and H(B) for two linked sources. That counts the shared part twice, and (18) takes it off once.
- Reading mutual information as cause. Your weather does not make his.
- Taking the 0.531 bits of a noisy line to mean that 53 bits in every 100 arrive safely. It is an average amount spread over all the bits.

## All results on one sheet


| What | Formula |
|---|---|
| Two things together | chance of A and B = chance of A × chance of B given A |
| The averaging rule | log₂(p₁ × x₁ + p₂ × x₂ + …) ≥ p₁ × log₂ x₁ + p₂ × log₂ x₂ + … |
| Joint entropy | H(A, B) = formula (7), with each pair counted as one message |
| Conditional entropy | H(B given A) = each chance of A × the entropy of B given that value, added up |
| Chain rule | H(A, B) = H(A) + H(B given A) = H(B) + H(A given B) |
| Mutual information | I(A ; B) = H(B) − H(B given A) = H(A) + H(B) − H(A, B) |
| Cost with the planned chances | p₁ × log₂(1 ÷ q₁) + p₂ × log₂(1 ÷ q₂) + … |
| Relative entropy | D(p ‖ q) = p₁ × log₂(p₁ ÷ q₁) + p₂ × log₂(p₂ ÷ q₂) + … |
| Gibbs' inequality | D(p ‖ q) ≥ 0, and 0 only when q is the same as p |
| Most entropy for N messages | H ≤ log₂ N |
| What is shared, as a relative entropy | I(A ; B) = D(real table ‖ unrelated table) ≥ 0 |
| Knowing more | H(B given A) ≤ H(B) |
| A pair and its parts | H(A) ≤ H(A, B) ≤ H(A) + H(B) |
| Data processing rule | I(C ; B) ≤ I(A ; B) for a summary C of A |
| The two towns, nine days in ten | 0.469 + 0.531 + 0.469 = 1.469 bits |
