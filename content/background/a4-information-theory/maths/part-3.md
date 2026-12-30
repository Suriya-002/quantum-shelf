---
title: Compression: why entropy is the limit, and how to build the best code
tools: 8
---

This part puts numbers on lesson 3. It shows what a code has to look like so that it can be read back, proves that no code spends fewer stored bits per message than the entropy, shows how close to the entropy a code can come, and builds the best code for a source step by step. It uses Tool 7 and Tool 8 from Maths you need first, and its formulas are numbered on from the twenty-eight of parts 1 and 2.

## Step 1 · What a code has to be able to do

Go back to the four letters of lesson 3, where A comes half the time, B a quarter of the time, and C and D an eighth of the time each. A code gives every letter a word made of stored bits, and the words are written one after the other with nothing between them, because a disk has no commas. So your friend, who reads the stored bits later, must be able to tell where one word ends and the next one begins.

Let's say you try the words A = 0, B = 1 and C = 01 for three letters, and your friend finds 01 on the disk. It could be A followed by B, or it could be C, and nothing on the disk settles it. The trouble is that the word for A is the start of the word for C. So a code is safe to read when no word is the start of another word, and from here on that is what this part means by a code. Books call it a prefix code.

The smart code of lesson 3 passes the test. Its words are A = 0, B = 10, C = 110 and D = 111, and none of them is the start of another. Your friend reads one stored bit at a time. Take the stored bits 0101100111.

1. The first stored bit is 0. That is the word for A, and no other word starts with 0, so the letter is A.
2. Next comes 1, which is no word yet. With the stored bit after it, it is 10, which is B.
3. Next come 1, then 11, then 110, which is C.
4. Next comes 0, which is A.
5. Last come 1, then 11, then 111, which is D.

The disk held A B C A D, and at no point did your friend have to look ahead or go back. Each stored bit he reads works like the answer to a yes or no question, and a word is finished when the answers have narrowed the letter down to one. So a code is a plan of yes or no questions, which is where part 1 began, and what you pay per letter is the average number of stored bits in a word.

> average length = p₁ × l₁ + p₂ × l₂ + p₃ × l₃ + … ……… (29)

Here l₁ is the number of stored bits in the word for message 1 and p₁ is the chance of that message, and so on for the others. It is Tool 2 with the lengths as the values. For the smart code that is 1/2 × 1 + 1/4 × 2 + 1/8 × 3 + 1/8 × 3 = 0.5 + 0.5 + 0.375 + 0.375 = 1.75 stored bits per letter, the number from lesson 3.

## Step 2 · Every word owns a piece of a bar

Short words are what you want, but the words of a code cannot all be short, and a picture shows why. Draw a bar and call its whole length 1. The first stored bit of a word picks one half of the bar, the left half for 0 and the right half for 1. The second stored bit picks a half of that half, again left for 0 and right for 1, and every further stored bit halves the piece once more. So every word owns a piece of the bar. A word of one stored bit owns a piece of length 1/2, a word of two owns 1/4, a word of three owns 1/8, and by rule 7a a word of l stored bits owns a piece of length 1 ÷ 2^l.

| Letter | Word | Its piece of the bar | Length of the piece |
|---|---|---|---|
| A | 0 | from 0 to 1/2 | 1/2 |
| B | 10 | from 1/2 to 3/4 | 1/4 |
| C | 110 | from 3/4 to 7/8 | 1/8 |
| D | 111 | from 7/8 to 1 | 1/8 |

::: scene budget

Now look at what the rule of Step 1 means on the bar. A longer word that starts with a shorter word lies inside the shorter word's piece, because its first stored bits pick the same halves. The word 01 starts with 0, and its piece, the second quarter of the bar, lies inside the left half, which belongs to the word 0. So "no word is the start of another" says the same thing as "no two pieces overlap". Pieces that do not overlap cannot add up to more than the bar they lie on, and that is the first rule about codes.

> 1 ÷ 2^(l₁) + 1 ÷ 2^(l₂) + 1 ÷ 2^(l₃) + … ≤ 1 ……… (30)

This page calls the left side the budget that a code spends. Books call (30) Kraft's inequality, after Leon Kraft, who wrote it down in 1949. The smart code spends 1/2 + 1/4 + 1/8 + 1/8 = 1, which is the whole bar. The plain code has four words of two stored bits and spends 4 × 1/4 = 1 as well. The three words 0, 1 and 01 would need 1/2 + 1/2 + 1/4 = 1.25, which is more than the bar has, and that is a second way to see that they cannot work. The budget is the reason a code cannot be short everywhere. A word of one stored bit takes half of the bar for itself, so every stored bit you save on one word leaves less room for the others, and they have to be longer.

The rule also works in the other direction, and that is what lets you build codes. If a list of lengths keeps within the budget, there is a code with those lengths. The recipe is to sort the lengths from short to long and to lay their pieces on the bar from the left end, each one touching the one before it.

1. A piece of length 1 ÷ 2^l belongs to a word only if it starts a whole number of such lengths from the left end, because halving the bar l times cuts it into 2^l equal pieces, one for every possible word of l stored bits.
2. The pieces laid down before it belong to shorter words or to words of the same length, so each of them is as long as the new piece, or 2, 4, 8 or some higher power of two times as long. A piece of length 1/2, for example, is four pieces of length 1/8.
3. So the new piece starts a whole number of its own lengths from the left end, and by line 1 it is the piece of a word.
4. The pieces touch and never overlap, so no word is the start of another, and they all fit on the bar because the budget (30) was not overspent.

To read a word off its piece, halve the bar again and again and note the side each time. Take the lengths 1, 2, 3 and 3. The pieces run from 0 to 1/2, from 1/2 to 3/4, from 3/4 to 7/8 and from 7/8 to 1. The third piece lies in the right half of the bar, which gives a 1, then in the right half of that half, which gives another 1, then in the left half of that quarter, which gives a 0, so its word is 110. The four words come out as 0, 10, 110 and 111, and that is the smart code.

One remark before going on. A code that breaks the rule of Step 1 can sometimes still be read back, if your friend is willing to look ahead before he decides. Such a code does not escape the budget either. Brockway McMillan proved in 1956 that every code that can always be read back keeps to (30). His proof is not on this page, and the rest of the page stays with codes that can be read as they arrive.

## Step 3 · No code beats the entropy

Lesson 3 said that the entropy of a source is the limit for every code. This step proves it. Take any code, with the lengths l₁, l₂ and so on, and use it on a source whose messages have the chances p₁, p₂ and so on.

1. Call the budget that the code spends S, so S = 1 ÷ 2^(l₁) + 1 ÷ 2^(l₂) + …, and by (30) S is at most 1.
2. For every message, work out the share that its piece has of the spent budget, and call it q. For message 1 that is q₁ = (1 ÷ 2^(l₁)) ÷ S. The shares of a whole add up to 1, so the q's are a set of chances, by rule 1a. They are the chances the code would suit best, and they do not have to be the true ones.
3. Turn line 2 around. Multiply both sides by S, which gives 1 ÷ 2^(l₁) = q₁ × S, and then take one over each side, which gives 2^(l₁) = 1 ÷ (q₁ × S).
4. Take log₂ of both sides. By (T4) the log of 2^(l₁) is l₁, so l₁ = log₂(1 ÷ (q₁ × S)).
5. The number inside the log is (1 ÷ q₁) × (1 ÷ S), and by Rule A the log of a product is the sum of the logs. So l₁ = log₂(1 ÷ q₁) + log₂(1 ÷ S). Every other message gives the same line with its own l and q.
6. Put line 5 into (29). The first pieces add up to p₁ × log₂(1 ÷ q₁) + p₂ × log₂(1 ÷ q₂) + …, which is formula (19) of part 2, the average cost when you planned for the chances q. The second piece is the same number for every message, so it comes out once, multiplied by p₁ + p₂ + … = 1.
7. Step 6 of part 2 found that the cost in (19) is the entropy plus the relative entropy, H + D(p ‖ q).

> average length = H + D(p ‖ q) + log₂(1 ÷ S) ……… (31)

Formula (31) splits what any code spends into three parts. H is what the source demands. D(p ‖ q) is the waste from word lengths that would suit other chances than the true ones. And log₂(1 ÷ S) is the waste from the part of the bar that the code leaves empty.

8. By Gibbs' inequality (21), D(p ‖ q) is never below 0. And S is at most 1, so 1 ÷ S is at least 1, and its log is at least 0. Both kinds of waste can only add.

> average length of any code ≥ H ……… (32)

Check (31) on three codes. The smart code on its own four letters has lengths that fit the chances exactly and it fills the bar, so it spends 1.75 + 0 + 0. The smart code on four equally likely letters still fills the bar, but its lengths suit the wrong chances, and Step 6 of part 2 found 2 + 0.25 + 0 = 2.25. For the third check take three letters with the chances 1/2, 1/4 and 1/4, and store them with the plain code that spends two stored bits on every letter. Each word owns 1/4 of the bar, so S = 3/4 and each share q is 1/3. The entropy is 1/2 × 1 + 1/4 × 2 + 1/4 × 2 = 0.5 + 0.5 + 0.5 = 1.5 bits. The shares are even, so (22) gives the relative entropy as log₂ 3 − H, and log₂ 3 = 0.47712 ÷ 0.30103 = 1.585, so D(p ‖ q) = 1.585 − 1.5 = 0.085. The empty quarter of the bar costs log₂(1 ÷ 0.75) = log₂ 1.33333 = 0.12494 ÷ 0.30103 = 0.415. Together that is 1.5 + 0.085 + 0.415 = 2 stored bits, which is what a code with three words of two stored bits spends.

The two wastes are both 0 only when the bar is full and every share equals the true chance, which means 1 ÷ 2^(l₁) = p₁ and so on. So a code that handles one message at a time reaches the entropy exactly only when every chance is 1/2, 1/4, 1/8 or another power of one half. The four letters of lesson 3 are such a source. Your health check, with the chances 0.9 and 0.1, is not.

## Step 4 · A code that is less than one stored bit over

By Step 8 of part 1 a message of chance p wants a word of log₂(1 ÷ p) stored bits, and that number is usually not whole. The simplest way out is to round it up.

1. Give every message the length l = log₂(1 ÷ p) rounded up, by Tool 8.
2. By (T8) the length is at least log₂(1 ÷ p). A higher power of two is a bigger number, so 2^l is at least 2 to the power log₂(1 ÷ p), which is 1 ÷ p by (T4).
3. Take one over both sides. That turns the order around, the way 8 is more than 4 while 1/8 is less than 1/4. So 1 ÷ 2^l ≤ p.
4. Add line 3 over all the messages. On the left stands the budget, and on the right p₁ + p₂ + … = 1. So these lengths keep within (30), and by Step 2 there is a code that has them.
5. By the other half of (T8), l < log₂(1 ÷ p) + 1. Multiply by p and add over all the messages. On the left stands the average length (29). On the right stands formula (7), which is H, plus p₁ + p₂ + …, which is 1.

So the code with rounded lengths spends less than H + 1. The best code for the source is at least as good as that one, and by (32) it is not below H.

> H ≤ average length of the best code < H + 1 ……… (33)

Try it on a source with five messages. Let's say your build system ends each run with one of five lines, PASS with chance 0.4, SKIP with 0.2, FLAKY with 0.2, FAIL with 0.1 and TIMEOUT with 0.1.

| Line | Chance p | 1 ÷ p | log₂(1 ÷ p) | Rounded up |
|---|---|---|---|---|
| PASS | 0.4 | 2.5 | 0.39794 ÷ 0.30103 = 1.322 | 2 |
| SKIP | 0.2 | 5 | 0.69897 ÷ 0.30103 = 2.322 | 3 |
| FLAKY | 0.2 | 5 | 2.322 | 3 |
| FAIL | 0.1 | 10 | 1 ÷ 0.30103 = 3.322 | 4 |
| TIMEOUT | 0.1 | 10 | 3.322 | 4 |

The entropy is 0.4 × 1.322 + 0.2 × 2.322 + 0.2 × 2.322 + 0.1 × 3.322 + 0.1 × 3.322 = 0.5288 + 0.4644 + 0.4644 + 0.3322 + 0.3322 = 2.122 bits. The rounded lengths give an average of 0.4 × 2 + 0.2 × 3 + 0.2 × 3 + 0.1 × 4 + 0.1 × 4 = 0.8 + 0.6 + 0.6 + 0.4 + 0.4 = 2.8 stored bits, and 2.122 ≤ 2.8 < 3.122, as (33) promises. This code is far from the best one, though. Its budget is 1/4 + 1/8 + 1/8 + 1/16 + 1/16 = 0.625, so more than a third of the bar lies empty, and Step 6 builds a code for the same five lines that spends 2.2.

## Step 5 · Blocks: as close to the entropy as you like

For your health check (33) is a poor promise. The entropy is 0.469 bits per line, and "less than one stored bit over" allows up to 1.469. In fact a code that handles one line at a time spends exactly 1 stored bit per line, because a word cannot be shorter than one stored bit. The way out is to give words to pairs of lines, or to longer blocks, so that one stored bit can stand for several lines at once.

First the entropy of a block. As in lesson 2, one minute of the health check tells you nothing about the next. Call one line A and the line after it B.

1. By the chain rule (15), H(A, B) = H(A) + H(B given A).
2. B has nothing to do with A. So whatever A says, the chances of B are its usual ones, and by (13) H(B given A) is the entropy of B itself.
3. Both lines come from the same source, so H(A) and H(B) are the same number H, and the pair has 2 × H. A third line adds one more H in the same way, and so does every line after it.

> entropy of a block of n messages that have nothing to do with each other = n × H ……… (34)

Now treat a whole block as one message and use (33) on it. The best code for blocks of n spends at least n × H and less than n × H + 1 stored bits per block. Divide all three by n to get the cost per message.

> H ≤ stored bits per message, with the best code for blocks of n < H + 1 ÷ n ……… (35)

This is Shannon's source coding theorem, with both of its halves. The left half says that no code gets below the entropy, whatever the size of the blocks. The right half says that the extra can be made as small as you want, because 1 ÷ n is 0.1 for blocks of ten messages and 0.01 for blocks of a hundred.

Try pairs of health check lines. By rule 1b the pair OK OK has chance 0.9 × 0.9 = 0.81, the pairs OK FAIL and FAIL OK have 0.9 × 0.1 = 0.09 each, and FAIL FAIL has 0.1 × 0.1 = 0.01. Give them the words of the smart code, OK OK = 0, OK FAIL = 10, FAIL OK = 110 and FAIL FAIL = 111. By (29) a pair costs 0.81 × 1 + 0.09 × 2 + 0.09 × 3 + 0.01 × 3 = 0.81 + 0.18 + 0.27 + 0.03 = 1.29 stored bits, which is 1.29 ÷ 2 = 0.645 per line. Two lines at a time already beat one stored bit per line by a wide margin, and longer blocks do better still. The codes in this table are the best ones for each block size, built with the method of the next step.

| Lines in a block | 1 | 2 | 3 | 4 | 6 |
|---|---|---|---|---|---|
| Stored bits per line | 1 | 0.645 | 0.533 | 0.493 | 0.470 |
| Stored bits for a day of 1,440 lines | 1,440 | 929 | 767 | 709 | 677 |

The entropy is 0.469 bits per line, which makes 1,440 × 0.469 = 675.4 stored bits for a day, the 675 of lesson 3. Blocks of six lines are within two stored bits of it, and by (32) no block size gets below it. For blocks of six (35) only promises less than 0.469 + 1 ÷ 6 = 0.469 + 0.167 = 0.636, so the best code does much better than the promise. (35) is a guarantee that holds for every source, and a particular source usually beats it.

## Step 6 · Building the best code: Huffman's method

The rounded lengths of Step 4 give a code that works, but they do not give the best one. The method that does was found in 1951 by David Huffman, who was then a student at MIT, and he published it in 1952. It builds the code from the rare messages upward.

1. Write every message on a card, with its chance.
2. Take the two cards with the smallest chances and put them together as one card. Write the sum of their two chances on it. If several cards tie for smallest, take any two of them.
3. Repeat line 2 until one card is left. Its chance is 1.
4. Now undo the merges, from the last one back to the first. Each time a card comes apart into the two it was made of, add a 0 to the word of one and a 1 to the word of the other.

Take the five lines of the build system from Step 4.

| Merge | The two smallest cards | New card | Cards after the merge |
|---|---|---|---|
| 1 | FAIL 0.1 and TIMEOUT 0.1 | 0.2 | 0.4, 0.2, 0.2, 0.2 |
| 2 | SKIP 0.2 and FLAKY 0.2 | 0.4 | 0.4, 0.4, 0.2 |
| 3 | the card of merge 1, 0.2, and PASS 0.4 | 0.6 | 0.6, 0.4 |
| 4 | the card of merge 3, 0.6, and the card of merge 2, 0.4 | 1 | 1 |

Undo merge 4 first. The card of merge 3 gets the word 0 and the card of merge 2 gets the word 1. Undoing merge 3 splits the word 0 into PASS = 00 and the card of merge 1 = 01. Undoing merge 2 splits the word 1 into SKIP = 10 and FLAKY = 11. Undoing merge 1 splits 01 into FAIL = 010 and TIMEOUT = 011. So PASS, SKIP and FLAKY have two stored bits each, and FAIL and TIMEOUT have three. By (29) the average is 0.4 × 2 + 0.2 × 2 + 0.2 × 2 + 0.1 × 3 + 0.1 × 3 = 0.8 + 0.4 + 0.4 + 0.3 + 0.3 = 2.2 stored bits. The entropy is 2.122, so this code is 0.078 over, where the rounded code was 0.678 over.

There is a quicker way to the average. Each merge puts one more stored bit on the word of every message under the new card, and together those messages turn up with the chance written on that card. So each merge adds the chance on its card to the average.

> average length of a Huffman code = the chances on all the merged cards, added up ……… (36)

For the build system that is 0.2 + 0.4 + 0.6 + 1 = 2.2. For the four letters of lesson 3 the merges are C with D, which makes 1/4, then that card with B, which makes 1/2, then that card with A, which makes 1, and 0.25 + 0.5 + 1 = 1.75. The words that come out for the four letters have the lengths 1, 2, 3 and 3, so Huffman's method finds the smart code by itself.

## Step 7 · Why Huffman's code is the best

The claim is that no code for the same source has a lower average. The reason comes in five lines.

1. In a best code, a rarer message never has a shorter word than a more common one. Let's say it did, so that a message of chance p has the longer word, of a stored bits, and a rarer message of chance r has the shorter word, of b stored bits. Together the two cost p × a + r × b. Swap the two words, and they cost p × b + r × a. The saving is the first minus the second, p × a + r × b − p × b − r × a, which is (p − r) × (a − b). Both brackets are positive, so the swap made the code better, and it was not a best code. For example, give A the word 110 and C the word 0 in the smart code. The average becomes 1/2 × 3 + 1/4 × 2 + 1/8 × 1 + 1/8 × 3 = 1.5 + 0.5 + 0.125 + 0.375 = 2.5, and swapping them back saves (1/2 − 1/8) × (3 − 1) = 0.375 × 2 = 0.75, which is the 2.5 − 1.75 you would expect.
2. In a best code, the longest word has a twin, which is a word of the same length that differs from it only in the last stored bit. Let's say the longest word had no twin. Cross out its last stored bit. The shortened word owns the piece of the long word and the piece next to it, where the twin would have been. Nothing else lies in that second piece, because a word in there would have to be the twin itself or a word even longer than the longest. And no shorter word is the start of the shortened word, because it would have been the start of the long word too. So the shortened word overlaps with nothing, the code can still be read, and it has become better.
3. By line 1 the rarest message has a word of the greatest length, and by line 2 that word has a twin. The message that owns the twin can trade words with the second rarest message at no cost. If the two are equally likely, a trade never changes the average. If they are not, line 1 says that the second rarest has a word at least as long as the twin, and no word is longer than the twin, so the two words have the same length. So there is a best code in which the two rarest messages are twins.
4. Twins share every stored bit but the last. Put the two rarest messages together as one card, with the sum of their chances, and give that card the shared part as its word. What you now hold is a code for the shorter list of cards. The full code costs the same as this shorter code, plus one stored bit each time one of the twins turns up.

> average length of the full code = average length of the merged code + the chance on the merged card ……… (37)

5. The amount added in (37) does not depend on which code you use for the shorter list. So the full code is as good as it can be exactly when the code for the shorter list is, and the shorter list can be treated in the same way, down to a list of two cards. For two cards the best code is the pair of words 0 and 1, since no word has fewer than one stored bit.

Read from the bottom up, these five lines are Huffman's recipe: merge the two rarest, solve the shorter list, and split the merged card with a 0 and a 1. And adding (37) over all the merges gives (36).

## Step 8 · No code shrinks every file

A doubt from lesson 3 can be settled now. If compression works, it is tempting to run it twice, or to hope for a code that makes every file smaller. Counting shows that there is no such code.

1. By (1), there are 2^n different files of exactly n stored bits.
2. Count the files that are shorter. There is 1 file of no stored bits at all, and there are 2 files of one, 4 of two, and so on up to 2^(n − 1) files of n − 1 stored bits. A sum of this kind is always one short of the next power of two, the way 1 + 2 + 4 = 7 = 8 − 1. So there are 2^n − 1 shorter files.
3. That is one fewer than the files of n stored bits. If a code could shorten every one of them, two different files would have to be stored as the same shorter file, and your friend could not tell which one you meant.

So a code makes some files shorter only by making other files longer. A good code is short for the files that the source is likely to produce and long for the ones it almost never produces. Your health check has 2^1,440 possible days. The code of Step 5 with blocks of six stores a usual day, with about 144 FAIL lines, in about 677 stored bits, and it pays for that on days when the server fails most of the time, which need more than 1,440. Zipping a file twice fails for the same reason. After a good first pass the stored bits come close to having even odds and nothing to do with each other, and by (11) a source like that has the highest entropy there is, one bit per stored bit, so (32) leaves the second pass next to nothing to save.

## Step 9 · A first look ahead: squeezing qubits

Lesson 7 of the quantum page asks the question of this part again for qubits. Your colleague's device hands out a long run of qubits, each one prepared as 0 or as plus with even odds, and you want to keep the run in as few qubits as you can. Benjamin Schumacher showed in 1995 that the limit is the entropy of the source's quantum state, and for this device that entropy is 0.601 bits, so a thousand of its qubits squeeze into about 601. The two halves of (35) come back there in the same form. No scheme gets below the entropy, and long blocks get as close to it as you want.

One step of this part does not carry over. In Step 5 you built the words by looking at each pair of lines. A block of qubits cannot be read like that without being disturbed, so the squeezing has to be done by an operation on the whole block that never finds out which states were sent. The seventh maths part of page B3 builds it.
