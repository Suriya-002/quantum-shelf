---
title: Two sources, relative entropy and Gibbs' inequality
tools: 6
---

This part puts numbers on lesson 4. It works out, for the two towns, the three amounts that lesson named, and then it proves what has been left open so far: that even odds give a source its highest entropy, which part 1 promised, that knowing one report never adds to your doubt about the other on average, and that a summary of a report never tells you more than the report did. It uses Tool 5 and Tool 6 from Maths you need first, and its formulas are numbered on from the eleven of part 1.

## Step 1 · The four chances of the two towns

Go back to the two towns of lesson 4. Every evening you write down rainy or dry for town A and your friend does the same for town B, so each day gives a pair of reports, and there are four possible pairs. The lesson gave you two facts about them. In each town a day is rainy or dry with even odds, and on nine days out of ten the two reports say the same. Those two facts are enough to fix the chance of every pair. In the lines below a pair is written with your report first, so (rainy, dry) means rainy in your town and dry in his.

1. The reports agree on nine days in ten, so the chance of (rainy, rainy) and the chance of (dry, dry) add up to 0.9.
2. By rule 5a all four chances add up to 1, so the two pairs that disagree share what is left, 1 − 0.9 = 0.1.
3. Your town is rainy with chance 0.5. By rule 5b that is the chance of (rainy, rainy) plus the chance of (rainy, dry).
4. His town is rainy with chance 0.5 as well, and by rule 5b that is the chance of (rainy, rainy) plus the chance of (dry, rainy).
5. Lines 3 and 4 both start from the chance of (rainy, rainy) and both come to 0.5, so what is added must be the same in both. The chance of (rainy, dry) equals the chance of (dry, rainy).
6. By line 2 those two chances add up to 0.1, so each of them is 0.05.
7. Put that into line 3. The chance of (rainy, rainy) is 0.5 − 0.05 = 0.45.
8. Put that into line 1. The chance of (dry, dry) is 0.9 − 0.45 = 0.45.

| | His report: rainy | His report: dry | Your report alone |
|---|---|---|---|
| Your report: rainy | 0.45 | 0.05 | 0.5 |
| Your report: dry | 0.05 | 0.45 | 0.5 |
| His report alone | 0.5 | 0.5 | 1 |

If counts are easier to picture than chances, think of 20 evenings. On 9 of them both of you wrote rainy, on 9 both wrote dry, on 1 you wrote rainy and he wrote dry, and on 1 it was the other way round.

::: scene evenings

From here on your report is called A and his report is called B, which is how books name two sources.

## Step 2 · Joint entropy, the doubt about the pair

Treat each day's pair of reports as one message. That message has four possible values, with the chances 0.45, 0.05, 0.05 and 0.45, and formula (7) of part 1 never asked whether a message was one word or two, so it applies as it stands. The entropy of the pair is called the joint entropy and is written H(A, B).

> H(A, B) = formula (7), with each pair counted as one message ……… (12)

1. Information in a pair with chance 0.45, by (5). 1 ÷ 0.45 = 2.22222. log₂ 2.22222 = 0.34679 ÷ 0.30103 = 1.152 bits.
2. Information in a pair with chance 0.05. 1 ÷ 0.05 = 20. log₂ 20 = 1.30103 ÷ 0.30103 = 4.322 bits.
3. By (12), with the equal pairs grouped: (0.45 + 0.45) × 1.152 + (0.05 + 0.05) × 4.322 = 0.9 × 1.152 + 0.1 × 4.322 = 1.037 + 0.432 = 1.469 bits.

Taken alone, each report is a fair yes or no question worth 1 bit, by the even case of formula (9). Two fair questions that had nothing to do with each other would come to 1 + 1 = 2 bits, by Step 4 of part 1. The pair of reports holds 1.469 bits, which is 0.531 less, and the next three steps find out where the 0.531 went.

## Step 3 · Conditional entropy, the doubt that is left

Let's say you have written tonight's report and it says rainy. You want to know how much doubt is left about his report, and rule 5c gives you his chances on such a day.

1. The chance that his report says rainy, given that yours does, is 0.45 ÷ 0.5 = 0.9.
2. The chance that his says dry, given that yours says rainy, is 0.05 ÷ 0.5 = 0.1.
3. These are the chances of a source that says one thing nine times in ten. Its entropy is formula (9) with p = 0.9, which the table in Step 6 of part 1 gives as 0.469 bits.
4. Now let's say your report says dry. Given dry, his report says rainy with chance 0.05 ÷ 0.5 = 0.1 and dry with chance 0.45 ÷ 0.5 = 0.9. These are the same two chances the other way round, so the doubt left is 0.469 bits again.
5. Your report says rainy on half of the days and dry on the other half. By Tool 2, the doubt left on an average day is 0.5 × 0.469 + 0.5 × 0.469 = 0.469 bits.

That average is the conditional entropy, and it is written H(B given A). Books print a bar where this page writes the word given, so there it looks like H(B | A).

> H(B given A) = for each value of A, its chance × the entropy of B's chances given that value, all added up ……… (13)

In the two towns both values of A left the same doubt, so the average was easy to take. Worked example 1 has a table where the two rows leave different amounts. One more fact belongs here. Each term of formula (7) is a chance times log₂(1 ÷ chance), and 1 ÷ chance is at least 1, so its log is at least 0. That means no entropy is ever below 0, and an average of entropies is not below 0 either.

> H(B given A) ≥ 0 ……… (14)

## Step 4 · The chain rule

Put the three numbers side by side. Your report alone holds H(A) = 1 bit, his report holds 0.469 bits once yours is known, and the pair holds 1.469 bits, which is 1 + 0.469. It comes out exact for every table of chances, and the reason takes seven lines. Take any pair of values, a for A and b for B.

1. By (T5), the chance of the pair is the chance of a × the chance of b given a.
2. By (5), the information in the pair is log₂(1 ÷ (chance of a × chance of b given a)).
3. By (6), the log of one over a product splits into a sum, so the information in the pair is log₂(1 ÷ chance of a) + log₂(1 ÷ chance of b given a). In words, what the pair tells you is what a tells you, plus what b still tells you once you know a.
4. Average both sides over all the pairs, each pair weighted with its own chance, as Tool 2 says.
5. On the left, the average of the information in a pair is H(A, B), by (12).
6. The first piece on the right, log₂(1 ÷ chance of a), is the same number for every pair that has this a. By rule 5b the chances of those pairs add up to the chance of a. So the average of this piece is the chance of a × log₂(1 ÷ chance of a), added over every a, and that is formula (7) for A alone, H(A).
7. The second piece is averaged in two rounds. First take only the pairs that have one particular a. By line 1 each of them counts with the weight chance of a × chance of b given a, so together they give the chance of a × the entropy of B's chances given a. Then add over every a, and that is formula (13), H(B given A).

> H(A, B) = H(A) + H(B given A) ……… (15)

The table runs the same lines on the two towns, with one row for each pair.

| Pair (yours, his) | Chance of the pair | Information in the pair | In your report | In his, once yours is known |
|---|---|---|---|---|
| rainy, rainy | 0.45 = 0.5 × 0.9 | 1.152 | 1 | 0.152 |
| rainy, dry | 0.05 = 0.5 × 0.1 | 4.322 | 1 | 3.322 |
| dry, rainy | 0.05 = 0.5 × 0.1 | 4.322 | 1 | 3.322 |
| dry, dry | 0.45 = 0.5 × 0.9 | 1.152 | 1 | 0.152 |

In every row the third column is the fourth plus the fifth. Averaged with the chances in the second column, the fourth column gives 1 bit, which is H(A), and the fifth gives 0.9 × 0.152 + 0.1 × 3.322 = 0.137 + 0.332 = 0.469 bits, which is H(B given A).

Nothing in the seven lines cared which report was called A, so they work with the two swapped as well.

> H(A, B) = H(B) + H(A given B) ……… (16)

It makes no difference whose report you read first, because the pair comes to the same total either way. And since (14) says the last piece of (15) and of (16) is never below 0, a pair always holds at least as much doubt as either of its parts.

## Step 5 · Mutual information, what one report tells you about the other

Before you looked out of your window, his report held H(B) = 1 bit of doubt for you. Once you knew your own weather it held H(B given A) = 0.469 bits. The drop is what your report told you about his, and it is called the mutual information, written I(A ; B).

> I(A ; B) = H(B) − H(B given A) ……… (17)

For the two towns that is 1 − 0.469 = 0.531 bits, the amount that was missing in Step 2. The same thing has a second form that is easier to remember.

1. Turn (15) around: H(B given A) = H(A, B) − H(A).
2. Put that into (17): I(A ; B) = H(B) − (H(A, B) − H(A)).
3. Open the bracket. Taking away a minus gives a plus.

> I(A ; B) = H(A) + H(B) − H(A, B) ……… (18)

Check it on the towns: 1 + 1 − 1.469 = 0.531. Formula (18) treats A and B in the same way, so swapping them changes nothing, and that proves what lesson 4 said about both directions: what your report tells you about his is what his report tells him about yours. If you start from (16) in place of (15), the same three lines give I(A ; B) = H(A) − H(A given B).

::: scene shared

Formulas (15), (16) and (18) together cut the pair's 1.469 bits into three pieces.

| Piece | In symbols | Bits |
|---|---|---|
| Only in your report | H(A given B) | 0.469 |
| In both reports | I(A ; B) | 0.531 |
| Only in his report | H(B given A) | 0.469 |
| The pair | H(A, B) | 1.469 |

Your report is the first two pieces, 0.469 + 0.531 = 1 bit, and his report is the second and third. Adding H(A) and H(B) counts the middle piece twice, which is why (18) takes it off once.

The three amounts move together when the link between the towns changes. Repeat the eight lines of Step 1 with another number in place of 0.9, and call it s, the chance that the two reports agree. Each pair that agrees then has chance s ÷ 2, each pair that disagrees has chance (1 − s) ÷ 2, and given your report, his is the same with chance (s ÷ 2) ÷ 0.5 = s. So the doubt left is formula (9) with p = s, and the table in Step 6 of part 1 supplies every value.

| Days in ten with the same weather | 5 | 6 | 7 | 8 | 9 | 9.9 | 10 |
|---|---|---|---|---|---|---|---|
| Doubt left, H(B given A) | 1.000 | 0.971 | 0.881 | 0.722 | 0.469 | 0.081 | 0 |
| Shared, I(A ; B) | 0 | 0.029 | 0.119 | 0.278 | 0.531 | 0.919 | 1 |
| The pair, H(A, B) | 2 | 1.971 | 1.881 | 1.722 | 1.469 | 1.081 | 1 |

The two ends of the table are the two extreme cases of lesson 4. At 5 days in ten every pair has chance 0.25, which is what rule 1b gives for two reports that have nothing to do with each other, and nothing is shared. At 10 days in ten his report is a copy of yours, so no doubt is left and the whole bit is shared.

## Step 6 · Relative entropy, the cost of the wrong chances

In lesson 3 you used the smart code, A = 0, B = 10, C = 110 and D = 111, on a source whose four letters turned out to be equally likely, and it cost you 2.25 stored bits per letter where the plain code spends 2. This step turns that waste into a formula.

The smart code was built for a source with the chances 1/2, 1/4, 1/8 and 1/8, and Step 8 of part 1 showed that each of its codes has the length log₂(1 ÷ chance), which is 1, 2, 3 and 3 stored bits. So when you plan for a message to have chance q, you spend log₂(1 ÷ q) on it, whether you count in stored bits or in yes or no questions. Call the chances you planned for q₁, q₂ and so on, and call the true chances p₁, p₂ and so on. Message 1 turns up with its true chance p₁ and costs log₂(1 ÷ q₁) each time, and the other messages go the same way, so by Tool 2 the average cost is

> average cost with the planned chances = p₁ × log₂(1 ÷ q₁) + p₂ × log₂(1 ÷ q₂) + … ……… (19)

For the four letters that is 1/4 × 1 + 1/4 × 2 + 1/4 × 3 + 1/4 × 3 = 0.25 + 0.5 + 0.75 + 0.75 = 2.25 stored bits, the number from lesson 3. Books call the sum in (19) the cross entropy. The best that any code can do for the true source is its entropy, formula (7), which for four equally likely letters is log₂ 4 = 2 bits. The waste is the cost minus the entropy.

1. Subtract (7) from (19) one message at a time. The first message gives p₁ × log₂(1 ÷ q₁) − p₁ × log₂(1 ÷ p₁), which is p₁ × (log₂(1 ÷ q₁) − log₂(1 ÷ p₁)).
2. By Rule B, −log₂(1 ÷ p₁) is log₂ p₁. So the bracket is log₂(1 ÷ q₁) + log₂ p₁.
3. By Rule A, a sum of two logs is the log of the product, and p₁ × (1 ÷ q₁) = p₁ ÷ q₁. So the bracket is log₂(p₁ ÷ q₁).
4. Every other message gives the same thing with its own p and q.

> D(p ‖ q) = p₁ × log₂(p₁ ÷ q₁) + p₂ × log₂(p₂ ÷ q₂) + … ……… (20)

This amount is the relative entropy between the true chances p and the planned chances q. It is written D(p ‖ q), with the true chances always in front. Statisticians call it the Kullback-Leibler divergence, or KL divergence, after Solomon Kullback and Richard Leibler, who published it in 1951. For the four letters the true chances are 1/4 each and the planned ones are 1/2, 1/4, 1/8 and 1/8.

| Letter | True chance p | Planned chance q | p ÷ q | log₂(p ÷ q) | p × log₂(p ÷ q) |
|---|---|---|---|---|---|
| A | 1/4 | 1/2 | 1/2 | −1 | −0.25 |
| B | 1/4 | 1/4 | 1 | 0 | 0 |
| C | 1/4 | 1/8 | 2 | 1 | 0.25 |
| D | 1/4 | 1/8 | 2 | 1 | 0.25 |

The last column adds up to −0.25 + 0 + 0.25 + 0.25 = 0.25 bits, which is the 2.25 − 2 that you paid. The row for A is negative. You planned for A to come more often than it does, so its code of one stored bit is shorter than the two that a letter with chance 1/4 calls for, and on A alone you gain a quarter of a bit. The rows for C and D lose more than A gains.

Two warnings go with this amount. The order matters, because D(p ‖ q) and D(q ‖ p) are in general two different numbers, and worked example 2 gets 0.531 one way round and 0.737 the other. And if you planned chance 0 for a message that does turn up, p ÷ 0 has no value. That fits the story, because your code then has no word for that message at all, and no number of stored bits covers it.

## Step 7 · Gibbs' inequality

The row for A raises a doubt. If single rows can be negative, a badly wrong plan might come out ahead on the whole, with a total below zero, and then guessing wrong would beat knowing the truth. Gibbs' inequality says this never happens. It carries the name of Josiah Willard Gibbs, the American scientist who first presented it in the nineteenth century, long before Shannon's paper, and Tool 6 does nearly all the work. Use the averaging rule (T6) with one value for each message, x₁ = q₁ ÷ p₁, x₂ = q₂ ÷ p₂ and so on, and with the true chances p₁, p₂ and so on as the weights.

1. The average of the x's is p₁ × (q₁ ÷ p₁) + p₂ × (q₂ ÷ p₂) + … and in each term the p cancels. That leaves q₁ + q₂ + …, which is 1 by rule 1a.
2. So the left side of (T6) is log₂ 1, which is 0.
3. The right side of (T6) is p₁ × log₂(q₁ ÷ p₁) + p₂ × log₂(q₂ ÷ p₂) + …, and (T6) says that 0 is at least this sum.
4. By Rule B, log₂(q₁ ÷ p₁) = −log₂(p₁ ÷ q₁), because q₁ ÷ p₁ is one over p₁ ÷ q₁. So the sum is −D(p ‖ q), by (20), and line 3 says 0 ≥ −D(p ‖ q).
5. Multiply both sides by −1. Multiplying by a negative number turns the sign around.

> D(p ‖ q) ≥ 0, and it is 0 only when q is the same as p ……… (21)

The second half comes from Tool 6 as well. The two sides of (T6) are equal only when all the x's are the same number, say c. Then q₁ = c × p₁, q₂ = c × p₂ and so on. Add these up, and rule 1a on both sides gives 1 = c × 1, so c = 1 and every q equals its p.

In the words of Step 6, (21) says that the cost in (19) is never below the entropy in (7). Planning with wrong chances always costs something, and only the true chances reach the entropy.

One loose end is a message whose true chance is 0. It never turns up, so it is left out of every sum, as in part 1. The planned chances of the messages that remain then add up to 1 or less, the average in line 1 is 1 or less, its log is 0 or less, and lines 3 to 5 go through unchanged.

## Step 8 · Even odds give the most entropy

Part 1 said in its Step 7 that a source with N messages has its highest entropy, log₂ N, when all N are equally likely, and it left the proof for this part. Plan for even chances, so that every q is 1 ÷ N, and let the true chances p be anything at all.

1. In (20), the first ratio is p₁ ÷ (1 ÷ N) = p₁ × N.
2. By Rule A, log₂(p₁ × N) = log₂ p₁ + log₂ N.
3. So the first term of (20) is p₁ × log₂ p₁ + p₁ × log₂ N, and the other terms look the same with their own p.
4. Add all the terms. The first pieces together are p₁ × log₂ p₁ + p₂ × log₂ p₂ + …, which is −H by formula (8). The second pieces together are (p₁ + p₂ + …) × log₂ N, which is log₂ N by rule 1a.

> D(p ‖ even chances) = log₂ N − H ……… (22)

By (21) the left side is at least 0, and it is 0 only when p is the even one, which settles the promise of part 1.

> H ≤ log₂ N, with the two equal only when all N messages are equally likely ……… (23)

Check (22) on numbers you know. The four letters of part 1 have H = 1.75 and log₂ 4 = 2, so the gap is 0.25 bits, and that is what the plain two-bit code wastes on them, 2 stored bits against 1.75. Your health check has H = 0.469 and log₂ 2 = 1, so its gap is 0.531 bits.

## Step 9 · Knowing more never adds to your doubt, on average

Lesson 4 said that every real case sits between the two extreme ones, so at worst your report tells you nothing about his. That needs a proof as well, because it says the mutual information is never negative, and (17) is a difference that might have gone either way. The proof writes I(A ; B) as a relative entropy.

1. By (18), I(A ; B) = H(A) + H(B) − H(A, B).
2. Write each of the three as an average over the pairs, as in Step 4. H(A, B) is the average of log₂(1 ÷ chance of the pair), H(A) is the average of log₂(1 ÷ chance of a), and H(B) is the average of log₂(1 ÷ chance of b).
3. So I(A ; B) is the average, over the pairs, of log₂(1 ÷ chance of a) + log₂(1 ÷ chance of b) − log₂(1 ÷ chance of the pair).
4. By Rule B the last piece is +log₂(chance of the pair), and by Rule A the three logs join into one, log₂(chance of the pair ÷ (chance of a × chance of b)).
5. The product chance of a × chance of b is the chance the pair would have if the two reports had nothing to do with each other, by rule 1b. So line 4 is formula (20), with the real table as p and, as q, the table of two unrelated reports that have the same margins.

> I(A ; B) = D(real table ‖ table of two unrelated reports) ……… (24)

By (21) this is at least 0, and it is 0 only when the real table is the unrelated one.

> I(A ; B) ≥ 0, and it is 0 only when A and B have nothing to do with each other ……… (25)

Put (25) into (17) and then into (18), and it says two more things.

> H(B given A) ≤ H(B) ……… (26)

> H(A, B) ≤ H(A) + H(B) ……… (27)

In words, learning A never adds to your doubt about B on average, and a pair never holds more doubt than its two parts counted separately. Now check (24) on the towns. The unrelated table has 0.5 × 0.5 = 0.25 in every cell.

1. Pairs that agree: 0.45 ÷ 0.25 = 1.8. log₂ 1.8 = 0.25527 ÷ 0.30103 = 0.848.
2. Pairs that disagree: 0.05 ÷ 0.25 = 0.2. log₂ 0.2 = −0.69897 ÷ 0.30103 = −2.322.
3. By (20), with the equal cells grouped: 0.9 × 0.848 + 0.1 × (−2.322) = 0.763 − 0.232 = 0.531 bits.

That is the 0.531 of Step 5, reached by a third road. The words "on average" in (26) carry weight. A single value of A can leave you with more doubt about B than you started with, as long as the other values make up for it, and worked example 1 shows one that does.

## Step 10 · The data processing rule

Lesson 4 ended with a rule about what you can do to a report afterwards. Let's say you keep only a summary C of your report A, one that you work out from A alone, for example by rounding it off or by merging some of its values. The rule says the summary cannot tell you more about his report B than A did.

1. Anyone who knows A can work out C, so knowing A and C together is the same as knowing A. The doubt left about B is the same in both cases: H(B given A and C) = H(B given A).
2. Formula (26) holds for every table of chances. So it holds for the table of A and B on the days when the summary has one particular value, and averaging over the values of the summary keeps the sign. That gives H(B given A and C) ≤ H(B given C), which says that once you know C, learning A as well never adds to your doubt about B on average.
3. Lines 1 and 2 together: H(B given A) ≤ H(B given C).
4. Subtract both sides from H(B). Taking away something bigger leaves something smaller, so the sign turns around: H(B) − H(B given A) ≥ H(B) − H(B given C).
5. By (17), the left side is I(A ; B) and the right side is I(C ; B).

> I(C ; B) ≤ I(A ; B), for any summary C worked out from A ……… (28)

Worked example 4 rounds a report off and loses 0.054 bits. Sometimes nothing is lost. If you can get A back from C, as when you only rename the values, then A is in turn a summary of C, so (28) holds in both directions and the two amounts are equal.

The rule also covers processing that uses chance, such as sending your report down a noisy line. Let's say the summary is worked out from A and from a dice roll R, where the dice have nothing to do with the weather in either town. Then C is a summary of the pair (A, R), so by (28) it tells you no more about B than the pair does. The pair in turn tells you what A alone tells you, because on the days with any one value of A the dice still have nothing to do with B, so knowing R as well leaves your doubt about B where it was.

## Step 11 · A first look ahead: lines and qubits

Lesson 5 has already used this part once. On the bit flip line that flips one bit in ten, what your friend receives matches what you sent nine times in ten, and when you send 0 and 1 equally often, the table of sent and received bits is the table of Step 1. So the 0.531 bits that get through for each bit you send are the mutual information of Step 5. Maths part 4 starts from there and asks what the best way of using a line is.

The quantum page uses formulas (15) and (18) with the quantum entropy of its lesson 2 in place of H, and one result of this part does not survive the move. Here, a pair never holds less doubt than one of its parts, by Step 4, and by (14) and (17) the mutual information is at most H(B), so two one-bit reports share at most one bit. Lesson 2 of the quantum page has a perfect entangled pair whose entropy is zero as a whole while each half has one full bit. Put those into (15), and the doubt left about one half given the other comes to 0 − 1 = −1 bit, while (18) gives 1 + 1 − 0 = 2 bits shared. No table of chances can produce a conditional entropy below zero, and page B3 takes up what it means in its second maths part.
