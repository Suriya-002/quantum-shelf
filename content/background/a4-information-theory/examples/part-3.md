---
title: Compression: why entropy is the limit, and how to build the best code
---

## Example 1 · Which of these codes can be read?

Your colleague shows you three codes and asks which of them she can use. The first has the words 0, 10 and 11. The second has the words 0, 01 and 11. The third has five words, 00, 01, 10, 110 and 111. For each one you want to know whether it can be read as it arrives, and how much of the budget it spends.

1. First code. None of 0, 10 and 11 is the start of another, so by Step 1 it can be read. Its budget is 1/2 + 1/4 + 1/4 = 1.
2. Second code. The word 0 is the start of the word 01, so it fails the test of Step 1. Let's say your friend reads a 0 and then a long run of 1s. If the run has an even number of 1s, the disk held the first word and then the third word again and again. If the run has an odd number of 1s, it held the second word and then the third word again and again. So he cannot name even the first letter until he has counted the run to its end.
3. The budget of the second code is 1/2 + 1/4 + 1/4 = 1, the same as for the first code.
4. Third code. None of the five words is the start of another, so it can be read. Its budget is 1/4 + 1/4 + 1/4 + 1/8 + 1/8 = 0.75 + 0.25 = 1.

Answer: the first and the third code can be read as they arrive, and the second cannot, although all three spend a budget of exactly 1. Lines 2 and 3 show what the budget rule (30) does and does not say. It says that words with the lengths 1, 2 and 2 can be chosen so that none starts another, and the first code is such a choice. It does not say that every choice of words with those lengths works. On the bar, the second code puts the piece of 01 inside the piece of 0 and leaves the piece of 10 empty.

## Example 2 · A code from its lengths

In Step 4 the five lines of your build system got the rounded lengths 2, 3, 3, 4 and 4. You want the words that go with those lengths, and you want to see with formula (31) where the 2.8 stored bits of that code go.

1. The lengths are sorted already. By Step 2 their pieces have the lengths 1/4, 1/8, 1/8, 1/16 and 1/16.
2. Lay them on the bar from the left. The first runs from 0 to 1/4. The second runs from 1/4 to 3/8, the third from 3/8 to 1/2, the fourth from 1/2 to 9/16 and the fifth from 9/16 to 5/8.
3. Read the first word. The piece from 0 to 1/4 lies in the left half of the bar, then in the left half of that, so the word is 00.
4. Read the third word. The piece from 3/8 to 1/2 lies in the left half of the bar, which gives a 0. Then it lies in the right half of that half, which runs from 1/4 to 1/2 and gives a 1. Then it lies in the right half of that quarter, which runs from 3/8 to 1/2 and gives another 1. The word is 011.
5. The other three go the same way, and the five words are PASS = 00, SKIP = 010, FLAKY = 011, FAIL = 1000 and TIMEOUT = 1001.
6. Now formula (31). The budget spent is S = 1/4 + 1/8 + 1/8 + 1/16 + 1/16 = 0.625.
7. The shares of the spent budget are 0.25 ÷ 0.625 = 0.4 for PASS, 0.125 ÷ 0.625 = 0.2 for SKIP and for FLAKY, and 0.0625 ÷ 0.625 = 0.1 for FAIL and for TIMEOUT.
8. Those shares are the true chances of the five lines, so by (21) D(p ‖ q) = 0.
9. The empty part of the bar costs log₂(1 ÷ 0.625) = log₂ 1.6 = 0.20412 ÷ 0.30103 = 0.678.
10. By (31) the average is 2.122 + 0 + 0.678 = 2.8 stored bits, as Step 4 found with (29).

Answer: the words are 00, 010, 011, 1000 and 1001, and the code spends 2.8 stored bits per line. Line 8 shows that the rounded lengths have exactly the right proportions for this source. All of the 0.678 stored bits that the code wastes come from the three eighths of the bar that it leaves empty, from 5/8 to 1.

## Example 3 · The answers of a web server

Your web server writes one status into its log for every request. Let's say 200 comes with chance 0.5, 304 with 0.2, 404 with 0.125, 301 with 0.1, 500 with 0.05 and 503 with 0.025. With six different statuses the plain code needs three stored bits for each, because two stored bits tell only four things apart. You want the best code, its average, and the entropy to compare it with.

1. Huffman's method, from Step 6. The table lists the merges.

| Merge | The two smallest cards | New card | Cards after the merge |
|---|---|---|---|
| 1 | 503 at 0.025 and 500 at 0.05 | 0.075 | 0.5, 0.2, 0.125, 0.1, 0.075 |
| 2 | the card of merge 1, 0.075, and 301 at 0.1 | 0.175 | 0.5, 0.2, 0.175, 0.125 |
| 3 | 404 at 0.125 and the card of merge 2, 0.175 | 0.3 | 0.5, 0.3, 0.2 |
| 4 | 304 at 0.2 and the card of merge 3, 0.3 | 0.5 | 0.5, 0.5 |
| 5 | 200 at 0.5 and the card of merge 4, 0.5 | 1 | 1 |

2. Undo the merges from the last to the first. 200 gets the word 0 and the card of merge 4 gets 1. That card splits into 304 = 10 and the card of merge 3 = 11, which splits into 404 = 110 and the card of merge 2 = 111, which splits into 301 = 1110 and the card of merge 1 = 1111, which splits into 500 = 11110 and 503 = 11111.
3. By (36) the average is the sum of the merged cards, 0.075 + 0.175 + 0.3 + 0.5 + 1 = 2.05 stored bits.
4. Check with (29): 0.5 × 1 + 0.2 × 2 + 0.125 × 3 + 0.1 × 4 + 0.05 × 5 + 0.025 × 5 = 0.5 + 0.4 + 0.375 + 0.4 + 0.25 + 0.125 = 2.05.
5. The entropy, by (7). The information in each status is log₂ 2 = 1, log₂ 5 = 0.69897 ÷ 0.30103 = 2.322, log₂ 8 = 3, log₂ 10 = 1 ÷ 0.30103 = 3.322, log₂ 20 = 1.30103 ÷ 0.30103 = 4.322 and log₂ 40 = 1.60206 ÷ 0.30103 = 5.322.
6. H = 0.5 × 1 + 0.2 × 2.322 + 0.125 × 3 + 0.1 × 3.322 + 0.05 × 4.322 + 0.025 × 5.322 = 0.5 + 0.4644 + 0.375 + 0.3322 + 0.2161 + 0.13305 = 2.021 bits.

Answer: the words are 0, 10, 110, 1110, 11110 and 11111, and the code spends 2.05 stored bits per status where the plain code spends 3. The entropy is 2.021 bits, so the best code is 0.029 above the limit, and by (32) nothing that handles one status at a time can close that gap.

## Example 4 · Three health check lines at a time

Step 5 gave 0.533 stored bits per line for blocks of three health check lines. You want to see where that number comes from. Write O for OK and F for FAIL.

1. The chances of the blocks, by rule 1b. OOO has 0.9 × 0.9 × 0.9 = 0.729. A block with one F, which is OOF, OFO or FOO, has 0.9 × 0.9 × 0.1 = 0.081. A block with two Fs, which is OFF, FOF or FFO, has 0.9 × 0.1 × 0.1 = 0.009. FFF has 0.1 × 0.1 × 0.1 = 0.001.
2. Check with rule 1a: 0.729 + 3 × 0.081 + 3 × 0.009 + 0.001 = 0.729 + 0.243 + 0.027 + 0.001 = 1.
3. Huffman's method on these eight cards takes seven merges.

| Merge | The two smallest cards | New card |
|---|---|---|
| 1 | FFF at 0.001 and FFO at 0.009 | 0.010 |
| 2 | OFF at 0.009 and FOF at 0.009 | 0.018 |
| 3 | the cards of merges 1 and 2 | 0.028 |
| 4 | the card of merge 3 and FOO at 0.081 | 0.109 |
| 5 | OOF at 0.081 and OFO at 0.081 | 0.162 |
| 6 | the cards of merges 4 and 5 | 0.271 |
| 7 | the card of merge 6 and OOO at 0.729 | 1 |

4. By (36) a block costs 0.010 + 0.018 + 0.028 + 0.109 + 0.162 + 0.271 + 1 = 1.598 stored bits on average.
5. Per line that is 1.598 ÷ 3 = 0.533 stored bits.
6. The lengths, counted from the table. OOO is in merge 7 only, so its word has 1 stored bit. A block with one F is in three merges (FOO in 4, 6 and 7, the other two in 5, 6 and 7), so it has 3. A block with two Fs and FFF are in five merges each, so they have 5.
7. Check with (29): 0.729 × 1 + 3 × 0.081 × 3 + 3 × 0.009 × 5 + 0.001 × 5 = 0.729 + 0.729 + 0.135 + 0.005 = 1.598.

Answer: 1.598 stored bits per block of three, which is 0.533 per line, against an entropy of 0.469. A day has 1,440 ÷ 3 = 480 blocks, and 480 × 1.598 = 767.04, so it takes about 767 stored bits. The quiet block OOO turns up 729 times in a thousand and costs a single stored bit, and that one cheap word is where most of the saving comes from.

## Example 5 · Counting the OK lines between two FAILs

Lesson 3 said you could store how many OK lines came before each FAIL. Let's say you write each count in four stored bits. Four stored bits can hold the numbers from 0 to 15, by (1), so you use 0 to 14 as counts and keep 15 as a signal that means "fifteen OK lines, and the count goes on in the next four stored bits". You want the stored bits this takes for a day.

1. The chance that a run of OK lines is at least fifteen long. Each line says OK with chance 0.9 and the lines have nothing to do with each other, so by rule 1b the chance of fifteen OK lines in a row is 0.9^15 = 0.20589, the power worked out in Tool 7.
2. Call the average number of four-bit groups per FAIL G. Every FAIL takes one group. With chance 0.20589 that group was the signal 15, and then you stand where you started, with a run of OK lines of unknown length ahead and G more groups to come on average. So G = 1 + 0.20589 × G.
3. Take 0.20589 × G from both sides: G − 0.20589 × G = 1, which is 0.79411 × G = 1.
4. Divide by 0.79411: G = 1 ÷ 0.79411 = 1.2593 groups.
5. Each group has four stored bits, so a FAIL costs 4 × 1.2593 = 5.037 stored bits on average.
6. A day has 1,440 lines and one line in ten says FAIL, so there are 1,440 × 0.1 = 144 FAIL lines on an average day.
7. The day takes 144 × 5.037 = 725.3 stored bits.

Answer: about 725 stored bits for a day, which is half of the 1,440 that the plain code spends and 50 above the entropy limit of 675. One line in ten is a FAIL, so per line it is 5.037 ÷ 10 = 0.504 stored bits, which beats the code for blocks of three lines in worked example 4, and it needs no table of code words at all. The four in "four stored bits" was chosen to fit this source. Practice sum 12 tries three, and that comes out worse.
