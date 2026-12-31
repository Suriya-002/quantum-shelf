---
title: Compression: why entropy is the limit, and how to build the best code
---

## Example 1 · Which of these codes can be read?

Your colleague shows you three codes and asks which of them she can use. The first has the words 0, 10 and 11. The second has the words 0, 01 and 11. The third has five words, 00, 01, 10, 110 and 111. For each one you want to know whether it can be read as it arrives, and how much of the budget it spends.

::: steps 54
0 bar 0 0 86.8 | first code: 0, 10, 11 | 1:0.5 y 0 ; 1.1:0.25 l 10 ; 1.2:0.25 b 11
0 bar 0 11.4 86.8 | second code: 0, 01, 11 | 2:0.5 y 0 ; 3:0.25 _ empty ; 2.2:0.25 b 11
0 bar 0 28.4 86.8 | third code: 00, 01, 10, 110, 111 | 4:0.25 y 00 ; 4.1:0.25 r 01 ; 4.2:0.25 l 10 ; 4.3:0.125 g 110 ; 4.4:0.125 b 111
0 sum Which of them can be read as they arrive?
0 says Your colleague shows you three codes. Every word owns a piece of the bar, as in Step 2.
1 sum 1/2 + 1/4 + 1/4 = 1
1 says In the first code no word is the start of another. The three pieces lie side by side and fill the bar, so it can be read.
2.1 box 21.7 20.8 21.7 5.2 r 01
2.3 word 0 41.6 0 and four 1s
2.3 box 26 40.4 5.4 5.4 y 0
2.3 box 32.2 40.4 10.8 5.4 b 11
2.3 box 43.8 40.4 10.8 5.4 b 11
2.4 word 0 49 0 and five 1s
2.4 box 26 47.8 10.8 5.4 r 01
2.4 box 37.6 47.8 10.8 5.4 b 11
2.4 box 49.2 47.8 10.8 5.4 b 11
2 sum 0 is the start of 01
2 says In the second code 0 is the start of 01, so the piece of 01 lies under the piece of 0. Your friend reads a 0 and then 1s, and he cannot name the first letter before he has counted them all.
3 sum 1/2 + 1/4 + 1/4 = 1
3 says The budget of the second code is 1 as well. One quarter of its bar is used twice, and another quarter stays empty.
4 sum 1/4 + 1/4 + 1/4 + 1/8 + 1/8 = 1
4 says In the third code the five pieces lie side by side again. It can be read, and it spends the whole budget too.
A note First and third: yes
A sum all three spend a budget of 1
A says A budget of 1 says that words with these lengths can be chosen well. It does not say that every choice is a good one.
cap The two rows at the bottom show what your friend may have in front of him. Both start with a 0 and go on with 1s, and only the number of 1s tells the two messages apart.
:::

1. First code. None of 0, 10 and 11 is the start of another, so by Step 1 it can be read. Its budget is 1/2 + 1/4 + 1/4 = 1.
2. Second code. The word 0 is the start of the word 01, so it fails the test of Step 1. Let's say your friend reads a 0 and then a long run of 1s. If the run has an even number of 1s, the disk held the first word and then the third word again and again. If the run has an odd number of 1s, it held the second word and then the third word again and again. So he cannot name even the first letter until he has counted the run to its end.
3. The budget of the second code is 1/2 + 1/4 + 1/4 = 1, the same as for the first code.
4. Third code. None of the five words is the start of another, so it can be read. Its budget is 1/4 + 1/4 + 1/4 + 1/8 + 1/8 = 0.75 + 0.25 = 1.

Answer: the first and the third code can be read as they arrive, and the second cannot, although all three spend a budget of exactly 1. Lines 2 and 3 show what the budget rule (30) does and does not say. It says that words with the lengths 1, 2 and 2 can be chosen so that none starts another, and the first code is such a choice. It does not say that every choice of words with those lengths works. On the bar, the second code puts the piece of 01 inside the piece of 0 and leaves the piece of 10 empty.

## Example 2 · A code from its lengths

In Step 4 the five lines of your build system got the rounded lengths 2, 3, 3, 4 and 4. You want the words that go with those lengths, and you want to see with formula (31) where the 2.8 stored bits of that code go.

::: steps 65
0 box 0 0 16.4 6.6 y PASS
0 box 17.6 0 16.4 6.6 l SKIP
0 box 35.2 0 16.4 6.6 b FLAKY
0 box 52.8 0 16.4 6.6 r FAIL
0 box 70.4 0 16.4 6.6 g TIMEOUT
0-0 word ~8.2 7.9 2 bits
0-0 word ~25.8 7.9 3 bits
0-0 word ~43.4 7.9 3 bits
0-0 word ~61 7.9 4 bits
0-0 word ~78.6 7.9 4 bits
0 sum five words = ?, where do the 2.8 stored bits go?
0 says Five lines, and for each one the length of its word is known. You want the words themselves.
1-2 word ~8.2 7.9 1/4
1-4 word ~25.8 7.9 1/8
1-3 word ~43.4 7.9 1/8
1-5.3 word ~61 7.9 1/16
1-5.4 word ~78.6 7.9 1/16
1 sum 1 ÷ 2^2 = 1/4, 1 ÷ 2^3 = 1/8 and 1 ÷ 2^4 = 1/16
1 says Every stored bit halves the piece once more. A word of 2 stored bits owns 1/4 of the bar, a word of 3 owns 1/8 and a word of 4 owns 1/16.
2 bar#b 0 34 86.8 | 0.25 y - ; 2.1:0.125 l - ; 2.2:0.125 b - ; 2.3:0.0625 r - ; 2.4:0.0625 g -
2 word 0 40.2 0
2 word ~21.7 40.2 1/4
2.2 word ~43.4 40.2 1/2
2.4 word ~54.9 40.2 5/8
2 word <86.8 40.2 1
2 sum the pieces end at 1/4, 3/8, 1/2, 9/16 and 5/8
2 says Lay the five pieces on the bar from the left, the longest one first and each touching the one before it.
3 box#h0 0 14 43 4.4 p 0
3.1 box#q0 0 19 21.3 4.4 p 0
3.2 card ~8.2 7.4 00
3 lit b y 1
3 sum left, left: PASS = 00
3 says Now read a word off its piece by halving. PASS lies in the left half of the bar, and in the left half of that. Left is 0, so the word is 00.
4 lit h0 y
4 lit b y 3
4 box#q1 21.7 19 21.3 4.4 p 1
4.1 box 32.55 24 10.45 4.4 p 1
4.2 card ~43.4 7.4 011
4 sum left, right, right: FLAKY = 011
4 says The piece of FLAKY lies in the left half, then in the right half of that, and then in the right half again. Its word is 011.
5 box 21.7 24 10.45 4.4 p 0
5 card ~25.8 7.4 010
5.1 box 43.4 14 43 4.4 p 1
5.2 box 43.4 19 21.3 4.4 p 0
5.2 box 43.4 24 10.45 4.4 p 0
5.3 box 43.4 29 5.1 4.4 p 0
5.4 card ~61 7.4 1000
5.4 box 48.825 29 5.1 4.4 p 1
5.5 card ~78.6 7.4 1001
5 lit b y 2
5.2 lit b y 4 5
5 sum SKIP = 010, FAIL = 1000, TIMEOUT = 1001
5 says The other three go the same way. Every word is the path down to its piece.
6 lit b y
6 sum 1/4 + 1/8 + 1/8 + 1/16 + 1/16 = 0.625
6 says The five pieces spend 0.625 of the budget.
7 bar#s 0 45.4 86.8 | shares of the filled part | 0.4 y ; 0.2 l ; 0.2 b ; 0.1 r ; 0.1 g
7 sum 0.25 ÷ 0.625 = 0.4 and 0.125 ÷ 0.625 = 0.2
7 says Stretch the filled part to the full width, and each line has its share of it.
8 lit s y
8 word <86.8 45.4 the true chances
8 sum D(p ‖ q) = 0
8 says These shares are exactly the true chances of the five lines. So the lengths fit the source, and nothing is wasted here.
9 bar 54.25 34 32.55 | 1 _ empty
9 sum log₂ (1 ÷ 0.625) = log₂ 1.6 = 0.678
9 says The rest of the bar stays empty, and that costs 0.678 stored bits per line.
10 bar 0 55.8 86.8/2.8 | stored bits per line | 2.122 p ; 0.678 k
10 sum 2.122 + 0 + 0.678 = 2.8
10 says The entropy, the waste from wrong shares and the cost of the empty part add up to 2.8 stored bits.
A note All waste from the gap
A sum 00, 010, 011, 1000 and 1001
A says The proportions are right and the bar is not full. All of the 0.678 stored bits that this code wastes come from the empty end.
cap The white strips halve the bar again and again, 0 for left and 1 for right. A word is what you read on the way down to its piece.
:::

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

::: steps 67
1 stick 63 50.2 52 55 p
1 stick 63 50.2 75 55 p
1.1 stick 52 39.2 41 44 p
1.1 stick 52 39.2 63 44 p
1.2 stick 41 28.2 30 33 p
1.2 stick 41 28.2 52 33 p
1.3 stick 30 17.2 19 22 p
1.3 stick 30 17.2 41 22 p
1.4 stick 19 6.2 8.6 11 p
1.4 stick 19 6.2 30 11 p
0 box#a 0.4 11 16.4 6.2 l 200: 0.5
0 box#b 10.8 22 16.4 6.2 l 304: 0.2
0 box#c 20.8 33 18.4 6.2 l 404: 0.125
0 box#d 32.8 44 16.4 6.2 l 301: 0.1
0 box#e 43 55 17.6 6.2 l 500: 0.05
0 box#f 65.4 55 19.2 6.2 l 503: 0.025
0 sum the best code = ?, the entropy = ?
0 says Your web server writes one of six statuses for every request. The number behind each one is its chance.
1 box#n5 57.4 44 11.2 6.2 y 0.075
1.1 box#n4 46.4 33 11.2 6.2 y 0.175
1.2 box#n3 35.4 22 11.2 6.2 y 0.3
1.3 box#n2 24.4 11 11.2 6.2 y 0.5
1.4 box#n1 13.4 0 11.2 6.2 y 1
1 sum 0.025 + 0.05 = 0.075, then 0.175, 0.3, 0.5 and 1
1 says Huffman's method joins the two smallest cards into one and writes the sum of their chances on it. Then it takes the two smallest again, until one card is left.
2 word ~11 4.6 0
2 word ~27.4 4.6 1
2 card ~6.6 17.9 0
2.1 word ~21.6 15.6 0
2.1 word ~38.4 15.6 1
2.1 card ~16.6 28.9 10
2.2 word ~32.6 26.6 0
2.2 word ~49.4 26.6 1
2.2 card ~27 39.9 110
2.3 word ~43.6 37.6 0
2.3 word ~60.4 37.6 1
2.3 card ~37.4 50.9 1110
2.4 word ~54.6 48.6 0
2.4 word ~72 48.6 1
2.4 card ~51.8 61.9 11110
2.5 card ~75 61.9 11111
2 sum left is 0 and right is 1
2 says Now go down from the top and take the cards apart again. Every branch to the left adds a 0 to the word and every branch to the right a 1.
3 lit n1 y
3 lit n2 y
3 lit n3 y
3 lit n4 y
3 lit n5 y
3.1 bar 50 0 36.8/3 | stored bits, out of 3 | 2.05 g
3 sum 0.075 + 0.175 + 0.3 + 0.5 + 1 = 2.05
3 says The average is the sum of the five yellow cards, 2.05 stored bits. The plain code would spend 3.
4 lit a y
4 lit b y
4 lit c y
4 lit d y
4 lit e y
4 lit f y
4 sum 0.5 + 0.4 + 0.375 + 0.4 + 0.25 + 0.125 = 2.05
4 says Check it the long way. Take the chance of every status times the length of its word, and add. It is 2.05 again.
5 lit a y
5 lit b y
5 lit c y
5 lit d y
5 lit e y
5 lit f y
5 sum 1, 2.322, 3, 3.322, 4.322 and 5.322 bits
5 says Now the limit. The information in the six statuses runs from 1 bit for 200 to 5.322 bits for 503.
6 bar 50 10.4 36.8/3 | the entropy | 2.021 k
6 sum 0.5 + 0.4644 + 0.375 + 0.3322 + 0.2161 + 0.13305 = 2.021
6 says Weigh them by the chances and add. The entropy is 2.021 bits.
A note 2.05 stored bits
A sum 2.05 − 2.021 = 0.029
A says The best code is 0.029 above the limit. As long as you handle one status at a time, nothing closes that gap.
cap The blue cards are the statuses and the yellow ones come from the merges. Under each status stands its word.
:::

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

::: steps 60
3 stick 76 46 70.5 50 p
3 stick 76 46 81.5 50 p
3.1 stick 54.5 46 49.5 50 p
3.1 stick 54.5 46 59.5 50 p
3.2 stick 65 36 54.5 40 p
3.2 stick 65 36 76 40 p
3.3 stick 56 26 47 30 p
3.3 stick 56 26 65 30 p
3.4 stick 23 26 15 30 p
3.4 stick 23 26 31 30 p
3.5 stick 40 16 23 20 p
3.5 stick 40 16 56 20 p
3.6 stick 24.5 6 9 10 p
3.6 stick 24.5 6 40 10 p
0 box#a 3 10 12 6 l OOO
0 box#b 10 30 10 6 l OOF
0 box#c 26 30 10 6 l OFO
0 box#d 42 30 10 6 l FOO
0 box#e 45 50 9 6 b OFF
0 box#f 55 50 9 6 b FOF
0 box#g 66 50 9 6 b FFO
0 box#h 77 50 9 6 b FFF
0 sum stored bits per line = ?
0 says You give words to three lines of the health check at once. O is an OK and F is a FAIL, and there are eight kinds of block.
1 word ~9 16.6 0.729
1.1 word ~15 36.6 0.081
1.1 word ~31 36.6 0.081
1.1 word ~46.6 36.6 0.081
1.2 word ~49.5 56.6 0.009
1.2 word ~59.5 56.6 0.009
1.2 word ~70.5 56.6 0.009
1.3 word ~81.5 56.6 0.001
1 sum 0.9 × 0.9 × 0.9 = 0.729 and 0.9 × 0.9 × 0.1 = 0.081
1 says The chances multiply. Three OKs in a row have the chance 0.729, and every F in a block makes it nine times rarer.
2 lit a y
2 lit b y
2 lit c y
2 lit d y
2 lit e y
2 lit f y
2 lit g y
2 lit h y
2 sum 0.729 + 3 × 0.081 + 3 × 0.009 + 0.001 = 1
2 says The eight chances add up to 1.
3 box#n1 70.4 40 11.2 6 y 0.010
3.1 box#n2 48.9 40 11.2 6 y 0.018
3.2 box#n3 59.4 30 11.2 6 y 0.028
3.3 box#n4 50.4 20 11.2 6 y 0.109
3.4 box#n5 17.4 20 11.2 6 y 0.162
3.5 box#n6 34.4 10 11.2 6 y 0.271
3.6 box#n7 18.9 0 11.2 6 y 1
3 sum 0.001 + 0.009 = 0.010 is the first of seven merges
3 says Huffman's method again. Join the two smallest cards, and go on until one card is left. With eight cards that takes seven merges.
4 lit n1 y
4 lit n2 y
4 lit n3 y
4 lit n4 y
4 lit n5 y
4 lit n6 y
4 lit n7 y
4.1 bar 52 0 34.8/3 | one block, out of 3 | 1.598 g
4 sum 0.010 + 0.018 + 0.028 + 0.109 + 0.162 + 0.271 + 1 = 1.598
4 says Add up the seven yellow cards, and you have the cost of a block, 1.598 stored bits on average.
5 bar 52 9.2 34.8 | one line, out of 1 | 0.533 g ; A:0.467 _ saved
5 sum 1.598 ÷ 3 = 0.533
5 says A block has three lines, so one line costs 0.533 stored bits.
6 lit a y
6 card 0 42.8 OOO: 1 stored bit
6.1 card 0 48.6 one F: 3 stored bits
6.2 card 0 54.4 the others: 5
6 sum lengths: 1, 3, 3, 3, 5, 5, 5 and 5
6 says The length of a word is the number of merges above it. OOO has one, the blocks with one F have three, and the dark ones have five.
7 lit a y
7 lit b y
7 lit c y
7 lit d y
7 lit e y
7 lit f y
7 lit g y
7 lit h y
7 sum 0.729 + 0.729 + 0.135 + 0.005 = 1.598
7 says Chance times length, added over the eight blocks, gives 1.598 once more.
A lit a y
A note 0.533 per line
A sum 480 × 1.598 = 767.04 stored bits a day
A says The quiet block OOO comes 729 times in a thousand and costs one stored bit. That one cheap word is where most of the saving comes from.
cap The number under a block is its chance. The yellow cards come from the merges, the rarest blocks first.
:::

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

Lesson 3 said you could store how many OK lines came before each FAIL. Let's say you write each count in four stored bits. Four stored bits can hold the numbers from 0 to 15, by (1), so you use 0 to 14 as counts and keep 15 as a signal that means "fifteen OK lines, and the count goes on in the next four stored bits". If seven OK lines come before a FAIL, you write 0111. If seventeen come before it, you write 1111 for the first fifteen and 0010 for the other two. You want the stored bits this takes for a day.

::: steps 65
0 grid 0 0 30 2.2/.7 | y7 r1 y17 r1 y4
0 box 5.6 4.4 14 5.4 l 0111
0 box 42.6 4.4 14 5.4 l 1111
0 box 57.4 4.4 14 5.4 l 0010
0 sum stored bits for a day = ?
0 says You store how many OK lines came before each FAIL. Seven OK lines are 0111. Seventeen are too many for one group, so it is 1111 for fifteen of them and 0010 for the other two.
1 cols 0 14.4 86.8 12/1 | 1 y - / 0 ; 0.9 y - ; 0.81 y - ; 0.729 y - ; 0.6561 y - ; 0.59049 y - / 5 ; 0.531441 y - ; 0.478297 y - ; 0.430467 y - ; 0.38742 y - ; 0.348678 y - / 10 ; 0.313811 y - ; 0.28243 y - ; 0.254187 y - ; 0.228768 y - ; 0.20589 r - / 15
1 word <86.8 13.4 chance that the run is at least this long
1 word <86.8 20 0.20589
1 sum 0.9^15 = 0.20589
1 says How often does a run reach fifteen? Every further OK line multiplies the chance by 0.9, and after fifteen of them it is 0.20589.
2 bar#g 0 33.4 86.8/2 | groups for one FAIL, on average G | 1 l 1 ; 2.1-3:0.2593 _ 0.20589 × G
2 sum G = 1 + 0.20589 × G
2 says Every FAIL takes one group. With the chance 0.20589 that group was the signal 15, and then you start over and need G more.
3 lit g y 1
3 sum 0.79411 × G = 1
3 says Take 0.20589 × G off both sides. What is left says that 0.79411 of G is one group.
4 box 43.4 37 11.25 5.2 l
4 word 56.4 38 G = 1.2593
4 sum G = 1 ÷ 0.79411 = 1.2593
4 says Divide, and you have 1.2593 groups for one FAIL.
5 bar 0 44 86.8/8 | stored bits for one FAIL | 4 l 4 ; 1.037 l 1.037
5 sum 4 × 1.2593 = 5.037
5 says Each group has four stored bits, so a FAIL costs 5.037 of them.
6 word <86.8 44 144 FAIL lines a day
6 sum 1,440 × 0.1 = 144
6 says One line in ten is a FAIL. That makes 144 on an average day.
7 bar 0 54.6 86.8/1440 | stored bits for a day, out of 1,440 | 725.3 g 725.3
7 sum 144 × 5.037 = 725.3
7 says So a day takes 725.3 stored bits.
A stick 40.71 57.4 40.71 64.2 p dash
A word 46 59.2 the limit: 675
A note About 725 for a day
A sum 5.037 ÷ 10 = 0.504 per line
A says That is half of what the plain code spends and 50 above the limit, and it needs no table of code words.
cap The top row is a stretch of the day, yellow for OK and red for FAIL. Below it stand the groups of four stored bits that you write for it.
:::

1. The chance that a run of OK lines is at least fifteen long. Each line says OK with chance 0.9 and the lines have nothing to do with each other, so by rule 1b the chance of fifteen OK lines in a row is 0.9^15 = 0.20589, the power worked out in Tool 7.
2. Call the average number of four-bit groups per FAIL G. Every FAIL takes one group. With chance 0.20589 that group was the signal 15, and then you stand where you started, with a run of OK lines of unknown length ahead and G more groups to come on average. So G = 1 + 0.20589 × G.
3. Take 0.20589 × G from both sides: G − 0.20589 × G = 1, which is 0.79411 × G = 1.
4. Divide by 0.79411: G = 1 ÷ 0.79411 = 1.2593 groups.
5. Each group has four stored bits, so a FAIL costs 4 × 1.2593 = 5.037 stored bits on average.
6. A day has 1,440 lines and one line in ten says FAIL, so there are 1,440 × 0.1 = 144 FAIL lines on an average day.
7. The day takes 144 × 5.037 = 725.3 stored bits.

Answer: about 725 stored bits for a day, which is half of the 1,440 that the plain code spends and 50 above the entropy limit of 675. One line in ten is a FAIL, so per line it is 5.037 ÷ 10 = 0.504 stored bits, which beats the code for blocks of three lines in worked example 4, and it needs no table of code words at all. The four in "four stored bits" was chosen to fit this source. Practice sum 12 tries three, and that comes out worse.
