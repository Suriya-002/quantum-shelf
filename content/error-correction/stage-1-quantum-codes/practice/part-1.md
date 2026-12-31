---
title: The odds: clean runs, three copies and a drifting arrow
---

## Practice sums

1. A gate goes wrong with the chance 0.01. How likely is it that 10 gates in a row go well?
2. A machine makes 2 errors in 1,000 gates. How many gates does it get through on average until the first error?
3. Use the quick estimate for a program with 40 gates and p = 0.001. How many runs are clean at least?
4. Your machine has p = 0.001. How long may a program be if half of the runs should be clean?
5. Which p do you need so that a program with a million gates is clean half of the time?
6. A program has a clean run once in 50 tries. How many runs do you need on average until the first clean one?
7. A vote among three with p = 0.05. How often is it wrong?
8. A vote among three with p = 0.2. How much better is it than one copy?
9. Work out the chance that a vote among five is wrong for p = 0.1, from the numbers of flips 3, 4 and 5.
10. A qubit drifts by 1 degree per gate. How likely is a 1 after 10 gates?
11. (Think) A program with 1 ÷ p gates is clean 37 times in 100. How often is a program with 2 ÷ p gates clean?
12. (Think) You send a bit once over a line with p = 0.5. How many copies do you need to be right 99 times in 100?
13. (Think) A drift of 1 degree per gate goes to the left or to the right at random. Is that better or worse than always to the right?

## Solutions

1. By (1), 0.99^10. The logarithm is 10 × (−0.0043648) = −0.043648, and 10^(−0.043648) = 0.904.
2. By (2), 1 ÷ 0.002 = 500 gates.
3. By (3), at least 1 − 40 × 0.001 = 0.96.
4. By (4), 0.30103 ÷ 0.00043451 = 692.8, so 692 gates.
5. log₁₀ (1 − p) = −0.30103 ÷ 1,000,000 = −0.00000030103, and by (5) p = 0.00000030103 ÷ 0.4343 = 0.000000693, which is 7 errors in 10 million gates.
6. By (6), 50 runs, because c = 1 ÷ 50.
7. By (7), 3 × 0.0025 − 2 × 0.000125 = 0.0075 − 0.00025 = 0.00725.
8. 3 × 0.04 − 2 × 0.008 = 0.12 − 0.016 = 0.104. Compared with 0.2 that is about 1.9 times better.
9. C(5, 3) × 0.001 × 0.81 + C(5, 4) × 0.0001 × 0.9 + 0.00001 = 0.0081 + 0.00045 + 0.00001 = 0.00856.
10. By (10), sin² (5°) = 0.08716 × 0.08716 = 0.0076.
11. It is two such programs in a row, and both have to be clean, so 0.37 × 0.37 = 0.137. The table has 0.135, because 0.368 × 0.368 = 0.135.
12. No number of copies is enough. Every copy is a coin toss, so the vote is right half of the time however many there are.
13. Better. Steps to the left and to the right cancel each other for the most part, so after 90 gates the arrow has usually moved by about 10 degrees and not by 90.

## Common mistakes

- Taking the average 1 ÷ p for a promise. Six runs in ten have their first error earlier than that.
- Using the quick estimate 1 − n × p when n × p is near 1 or above it. It is still true there, but it says nothing.
- Adding chances where you have to multiply. Two gates that both go well with 0.98 give 0.98 × 0.98, not 0.98 + 0.98.
- Forgetting the 3 in 3 × p^2. There are three pairs that can fail, not one.
- Believing that more copies always help. Above p = 0.5 they make the vote worse.
- Treating a drift like random errors. A drift that always goes the same way grows much faster.

## All results on one sheet

| What | Formula |
|---|---|
| Clean run with n gates | (1 − p)^n, and at least 1 − n × p |
| First error on average | after 1 ÷ p gates |
| Longest program for the share c of clean runs | log c ÷ log (1 − p) |
| Small p | log₁₀ (1 − p) is about −0.4343 × p |
| Runs until a clean one | 1 ÷ c on average |
| Vote among three | P = 3 × p^2 − 2 × p^3, about 3 × p^2 for small p |
| When it helps | p < 0.5 |
| Vote among n | sum over k above n ÷ 2 of C(n, k) × p^k × (1 − p)^(n − k) |
| Drift of δ per step, nobody asks | sin² (m × δ ÷ 2) after m steps |
| Drift of δ per step, asked every time | at most m × sin² (δ ÷ 2) |
