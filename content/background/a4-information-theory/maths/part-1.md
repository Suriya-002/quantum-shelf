---
title: Bits, information and entropy
tools: 4
---

Everything in this part grows from one fact, which is that a yes or no question has two possible answers.

## Step 1 · How many options can k questions tell apart?

Go back to the station and the attendant who only answers yes or no. One question has two possible answers, so if you agree with her in advance that yes points to option 1 and no points to option 2, one question tells two options apart. Now you ask a second question. Each of the 2 first answers can be followed by either of 2 second answers, so there are 2 × 2 = 4 different pairs of answers: yes then yes, yes then no, no then yes, and no then no. Four different pairs can point to four different options. A third question doubles the count again to 8, and in the same way every extra question doubles the number of different strings of answers.

| Questions asked | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Options told apart | 2 | 4 | 8 | 16 |

The bottom row is the powers of two from Tool 3, so the rule is:

> options that k questions can tell apart = 2^k ……… (1)

## Step 2 · How many questions do N equally likely options need?

Now turn Step 1 around. Let's say the station has N lockers and you want to know how many questions k you need. Your questions must be able to tell all N apart, so the count from (1) has to reach N.

> 2^k = N ……… (2)

This is the situation of (T4), which says that when 2^k = N the power k is the logarithm of N.

> k = log₂ N ……… (3)

You can check it with the lockers from lesson 1, where N = 8 gives log₂ 8 = 3 questions and N = 16 gives 4, the same as you found there by halving.

Sometimes N is not in the table. Let's say the station has 6 lockers, all equally likely. Rule C gives log₂ 6 = 0.77815 ÷ 0.30103 = 2.585. You cannot ask the attendant 0.585 of a question, so the number needs explaining, and it is worth the space because the same thing happens all through the subject.

Here is a good scheme for 6 lockers. First you ask her "is it one of the first three?", and whatever she answers, 3 lockers are left. Then you point at one of the three and ask "is it this one?". If she says yes, you are done in 2 questions. If she says no, 2 lockers are left and one more question settles it, which makes 3 questions in all. So in each group of three, 1 locker is found in 2 questions and 2 lockers are found in 3, and over both groups 2 lockers take 2 questions and 4 lockers take 3. All six lockers are equally likely, so the average is the total number of questions divided by 6.

> average = (2 × 2 + 4 × 3) ÷ 6 = 16 ÷ 6 = 2.667 questions

That is a little above 2.585. Now let's say you have two parcels to find, each in its own wall of 6 lockers, and you handle both at once with one string of questions. The two walls together have 6 × 6 = 36 combined options. Five questions tell 32 options apart, by (1), which is 4 short of 36. So you take 4 of those 32 slots and split each of them in two with a sixth question. Now 28 options are found in 5 questions and 4 × 2 = 8 options are found in 6, and you can check the count: 28 + 8 = 36.

> average = (28 × 5 + 8 × 6) ÷ 36 = 188 ÷ 36 = 5.222 questions for two parcels, which is 2.611 per parcel

That is closer to 2.585. If you handle more parcels together you get closer still, and no scheme ever goes below 2.585. So log₂ N is the true number of questions per parcel when you ask as efficiently as possible, and a value that is not a whole number is an average over many parcels.

## Step 3 · The information in one outcome

In lesson 1 your friend's text named 1 locker out of 8 and carried 3 bits. Each locker had chance 1/8, so an outcome with chance 1/8 carries log₂ 8 = 3 bits. We now want the same statement for any chance. An outcome with chance p = 1 ÷ N is one out of N equally likely options, so you can turn that around to get N from p.

> N = 1 ÷ p ……… (4)

Put (4) into (3), which gave the number of questions for N options.

> information in an outcome of chance p = log₂(1 ÷ p) bits ……… (5)

By Rule B you can also write this as −log₂ p, which is the form most books print. The two are equal, and this page keeps the first one because it shows where the formula came from.

| Chance p | 1 | 1/2 | 1/4 | 1/8 | 1/16 |
|---|---|---|---|---|---|
| 1 ÷ p | 1 | 2 | 4 | 8 | 16 |
| Information in bits | 0 | 1 | 2 | 3 | 4 |

Read the table from left to right. The rarer the outcome, the more it tells you, and each time the chance halves you get one more bit. At the far left, an outcome that was certain tells you nothing.

We derived formula (5) for chances of the form 1 ÷ N, and from now on we use it for every chance, including ones where 1 ÷ p is not a whole number. That stretches the formula beyond where we derived it, so it needs a reason. The reason comes in Step 4, Step 5 and Step 8: it is the only way of giving information to chances that makes the information of separate messages add up, and it is the amount that the best codes reach in practice. For example, take the OK line of your health check, which has chance 0.9. Then 1 ÷ 0.9 = 1.11111, and log₂ 1.11111 = 0.04576 ÷ 0.30103 = 0.152 bits. That is a small fraction of a question, which is right, because you were nearly sure already.

## Step 4 · Two separate messages: their information adds

Imagine your friend sends you two pages of a report. You would expect two pages to tell you twice what one page does, so whatever formula measures information, the information of two unrelated messages should be the sum of the two. This step checks that (5) behaves that way. Take two outcomes that have nothing to do with each other, with chances p and q.

1. By rule 1b, the chance that both happen is p × q.
2. By (5), the information in both together is log₂(1 ÷ (p × q)).
3. One over a product is the product of the one overs: 1 ÷ (p × q) = (1 ÷ p) × (1 ÷ q).
4. Rule A splits the log of a product into a sum.

> log₂(1 ÷ (p × q)) = log₂(1 ÷ p) + log₂(1 ÷ q) ……… (6)

The left side is the information in the pair, and the right side is the information in the first plus the information in the second. You can check it with numbers. An outcome with p = 1/4 carries 2 bits and one with q = 1/8 carries 3 bits. Both together have chance 1/4 × 1/8 = 1/32, which carries log₂ 32 = 5 bits, and 2 + 3 = 5. So this is why a logarithm sits in the formula: chances multiply, information should add, and the logarithm is the tool that turns multiplying into adding.

## Step 5 · Entropy, the average information per message

Let's say a source sends you four letters, where A has chance 1/2, B has chance 1/4, and C and D have chance 1/8 each. First you check with rule 1a that 1/2 + 1/4 + 1/8 + 1/8 = 1. By the table in Step 3, an A carries 1 bit, a B carries 2 bits, and a C or a D carries 3 bits, and we want to know what the source gives you per letter on average.

The slow way is to take a typical run and count. In a typical run of 8 letters you see A 4 times (half of 8), B 2 times (a quarter of 8), and C and D once each (an eighth of 8).

> total information = 4 × 1 + 2 × 2 + 1 × 3 + 1 × 3 = 4 + 4 + 3 + 3 = 14 bits

Per letter that is 14 ÷ 8 = 1.75 bits.

The quick way uses Tool 2, each value times its chance, added up, where the values are the bits carried by each letter.

> 1/2 × 1 + 1/4 × 2 + 1/8 × 3 + 1/8 × 3 = 0.5 + 0.5 + 0.375 + 0.375 = 1.75 bits

Both ways agree. The quick way, written for any source whose messages have chances p₁, p₂, p₃ and so on, is the definition of entropy, and the usual name for it is the letter H.

> H = p₁ × log₂(1 ÷ p₁) + p₂ × log₂(1 ÷ p₂) + p₃ × log₂(1 ÷ p₃) + … ……… (7)

Read it one term at a time. Each term is the chance of a message times the information that message carries, from (5), and adding the terms gives the average, so H is in bits per message. Books usually print the formula with Rule B applied to each term, which moves the minus sign out in front.

> H = −p₁ × log₂ p₁ − p₂ × log₂ p₂ − p₃ × log₂ p₃ − … ……… (8)

(7) and (8) are the same formula, and you may use either.

## Step 6 · A source with two outcomes

Your health check has two messages. If one has chance p, the other must have chance 1 − p, by rule 1a, so formula (7) has two terms.

> H = p × log₂(1 ÷ p) + (1 − p) × log₂(1 ÷ (1 − p)) ……… (9)

Check the even case first, which is the first version of the health check. With p = 1/2 the other chance is also 1/2, and each message carries log₂ 2 = 1 bit, so H = 1/2 × 1 + 1/2 × 1 = 1 bit, as lesson 2 said.

Then check the certain case, the third version. With p = 1 the first term is 1 × log₂ 1 = 1 × 0 = 0. The second message has chance 0, so it never happens, and something that never happens adds nothing to an average, which makes its term 0 too. So H = 0.

Everything in between is in this table.

| Chance of OK | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 0.99 | 1 |
|---|---|---|---|---|---|---|---|
| H in bits | 1.000 | 0.971 | 0.881 | 0.722 | 0.469 | 0.081 | 0 |

The more lopsided the source is, the lower the entropy, and the fall is slow at first and steep at the end: going from 0.5 to 0.6 costs only 0.029 bits, while going from 0.9 to 0.99 costs 0.388. The second version of your health check, with OK at 0.9, sits at 0.469 bits per line, and worked example 1 computes it line by line.

## Step 7 · A source with N equally likely outcomes

Now let's say a source has N messages that all have the same chance, 1 ÷ N. By (5), each one carries log₂ N bits. Formula (7) has N terms and every term is the same, (1 ÷ N) × log₂ N.

> H = N × (1 ÷ N) × log₂ N ……… (10)

N times one over N is 1, so

> H = log₂ N ……… (11)

This matches Step 2, as it must, because when every message carries the same amount, the average is that amount. The table in Step 6 shows that for two outcomes the even split gives the highest entropy. The same is true for any number of outcomes, so log₂ N is the most entropy a source with N messages can have. The proof needs one more tool, called Gibbs' inequality, and it comes in maths part 2.

## Step 8 · What the number buys: short codes

Go back to the four letters from Step 5, whose entropy is 1.75 bits, and let's say you have to send them to your friend as 0s and 1s. A plain code spends 2 stored bits on every letter: A = 00, B = 01, C = 10, D = 11. A smarter code gives the common letters short codes: A = 0, B = 10, C = 110, D = 111.

First you have to make sure your friend can read the smart code back, because he receives one unbroken string with no gaps between the letters. The code is built so that no letter's code is the beginning of another letter's code, which means there is only one way to cut a string into letters. Let's say he receives 0101100 and reads it from the left. The first 0 is an A, since no other code begins with 0. Next comes 1, which is not a letter yet, then 0, and 10 is B. Next come 1, 1 and 0, and 110 is C. The last 0 is A, so the message is A B C A.

Now count the cost on the typical run of 8 letters from Step 5, with 4 A's, 2 B's, 1 C and 1 D.

> smart code: 4 × 1 + 2 × 2 + 1 × 3 + 1 × 3 = 14 stored bits. Plain code: 8 × 2 = 16 stored bits.

::: scene letters

Per letter the smart code uses 14 ÷ 8 = 1.75 stored bits, which is exactly H. This is no accident, because the length of each letter's code equals the information in that letter from Step 3 (1, 2, 3 and 3 bits), so the average length is the average information, and the average information is the entropy.

Shannon proved in 1948 that this holds for every source. No code that can be read back exactly averages fewer stored bits per message than H, and with long messages a code can get as close to H as you want. That is the source coding theorem from lesson 3, and its proof is maths part 3.

## Step 9 · A first look ahead: the same formula on a qubit

The quantum page uses formula (9) directly in one case. Let's say your colleague's device prepares a qubit as 0 with chance p and as 1 with chance 1 − p. A reading along Z tells 0 from 1 with certainty, so the qubit carries exactly the doubt of the device's choice, and its entropy is formula (9). Worked example 4 does one of these.

When the two prepared states overlap, (9) gives too much. For her device from lesson 2 of the quantum page, the one that hands out 0 or plus with even odds, (9) would say 1 bit, while the true entropy of that qubit is 0.601 bits. Getting 0.601 takes the density matrix and the entropy formula for quantum states, which are the first two maths parts of page B3.
