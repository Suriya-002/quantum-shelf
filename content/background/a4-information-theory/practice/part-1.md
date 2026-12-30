---
title: Bits, information and entropy
---

## Practice sums

1. Find log₂ 64.
2. An outcome has chance 1/32. How many bits does it carry?
3. Two outcomes have chances 3/4 and 1/4. Find the entropy.
4. Five outcomes are equally likely. Find the entropy.
5. Three letters have chances 1/2, 1/4 and 1/4. Find the entropy, and give a code that reaches it.
6. A source sends the same letter every time. Find the entropy.
7. A qubit is prepared as 0 with chance 0.99 and as 1 with chance 0.01. Find its entropy.
8. (Think) Why can a source with two outcomes never have more than 1 bit of entropy?
9. Your health check says OK with chance 0.9 and prints 1,440 lines a day. How few stored bits can hold a day of lines?

## Solutions

1. 64 is in the table of Tool 3 at power 6, so log₂ 64 = 6.
2. 1 ÷ (1/32) = 32, and log₂ 32 = 5 bits.
3. For 3/4: 1 ÷ 0.75 = 1.33333, and log₂ 1.33333 = 0.12494 ÷ 0.30103 = 0.415 bits. For 1/4: log₂ 4 = 2 bits. H = 0.75 × 0.415 + 0.25 × 2 = 0.311 + 0.5 = 0.811 bits.
4. By (11): log₂ 5 = 0.69897 ÷ 0.30103 = 2.322 bits.
5. H = 1/2 × 1 + 1/4 × 2 + 1/4 × 2 = 0.5 + 0.5 + 0.5 = 1.5 bits. Code: A = 0, B = 10, C = 11. No code is the beginning of another, and its average length is 1/2 × 1 + 1/4 × 2 + 1/4 × 2 = 1.5 stored bits.
6. The one message has chance 1. H = 1 × log₂ 1 = 1 × 0 = 0 bits.
7. For 0.99: 1 ÷ 0.99 = 1.010101, and log₂ 1.010101 = 0.004365 ÷ 0.30103 = 0.0145 bits. For 0.01: 1 ÷ 0.01 = 100, and log₂ 100 = 2 ÷ 0.30103 = 6.644 bits. H = 0.99 × 0.0145 + 0.01 × 6.644 = 0.0144 + 0.0664 = 0.081 bits.
8. One yes or no question always settles a choice between two options, so the average number of questions you need can never be more than one. The table in Step 6 shows the same thing, because its largest entry is 1.000, at the even split.
9. Example 1 gave 0.469 bits per line. 1,440 × 0.469 = 675.4, so about 675 stored bits on average, against 1,440 for one stored bit per line.

## Common mistakes

- Using the calculator's log key and forgetting to divide by log 2, which is 0.30103.
- Chances that do not add up to 1. Run rule 1a before anything else.
- Getting stuck on an outcome with chance 0. It never happens, so its term is 0.
- Reading entropy as meaning or importance. It counts doubt and nothing else.
- Mixing up the two uses of the word bit. A stored 0 or 1 is one bit of storage, and it holds one bit of information only if both values were equally likely.
- Adding the entropies of two sources that are linked. Entropies add only for sources that have nothing to do with each other (Step 4), and for linked sources the total is smaller, as with the two towns.

## All results on one sheet


| What | Formula |
|---|---|
| Options that k questions tell apart | 2^k |
| Questions for N equal options | log₂ N |
| Information in an outcome of chance p | log₂(1 ÷ p) |
| Entropy of a source | H = p₁ × log₂(1 ÷ p₁) + p₂ × log₂(1 ÷ p₂) + … |
| Two outcomes | H = p × log₂(1 ÷ p) + (1 − p) × log₂(1 ÷ (1 − p)) |
| N equal outcomes | H = log₂ N |
| Separate sources | their entropies add |
| Calculator | log₂ x = log x ÷ 0.30103 |
