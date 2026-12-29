This part uses four tools: chance, average, powers of two and the logarithm. We build each one from the beginning and check it with small numbers before we use it.

## Tool 1 · Chance

Imagine you watch your server's health check for a long time and count the lines. If nine lines out of every ten say OK, we say the chance of OK is 9/10. So a chance is a number that tells you how often something happens over a long run of tries, and it runs from 0 to 1. A chance of 0 means the thing never happens and a chance of 1 means it happens every time, while a chance of 1/2 means it happens in half of the tries and a chance of 1/4 means one try in four. You can write the same chance as a fraction (1/4), as a decimal (0.25) or in words (one time in four), and these sections use whichever is easiest to read.

We need two rules about chances. Rule 1a says that the chances of all the things that can happen add up to 1. The reason is that on every try exactly one of them does happen, so together they account for every try. For example, if your health check says OK with chance 9/10, it must say FAIL with chance 1/10, and 9/10 + 1/10 = 1. This rule is also the first check you should run on any problem, because if the chances you were given do not add up to 1, something is missing.

Rule 1b is about two things that have nothing to do with each other, and it says the chance that both happen is the two chances multiplied. To see why, let's say you have two separate machines and each one says OK or FAIL with chance 1/2. You list the possible pairs: OK and OK, OK and FAIL, FAIL and OK, FAIL and FAIL. Nothing favours one pair over another, so the four are equally likely and each has chance 1/4. The rule gives 1/2 × 1/2 = 1/4, which is the same answer. In words, the first machine says OK in half of the tries, and in half of those tries the second machine says OK too, and half of a half is a quarter.

## Tool 2 · Average

Imagine you run the same job four times and time it. Two runs take 10 seconds, one takes 20 seconds and one takes 40 seconds, and you want one number that stands in for all four, which is the average. The slow way is to add the four times and divide by the number of runs, so 10 + 10 + 20 + 40 = 80, and 80 ÷ 4 = 20 seconds.

There is a quicker way that gives the same answer, and every formula in this subject is written that way. You multiply each different value by its chance and then add. The value 10 seconds turned up in 2 runs out of 4, so its chance is 2/4, while the value 20 has chance 1/4 and so has the value 40.

> average = 10 × 2/4 + 20 × 1/4 + 40 × 1/4 = 5 + 5 + 10 = 20 seconds ……… (T2)

The two ways agree because they are the same sum arranged differently. When you divide the total by 4 you are giving every run a weight of 1/4, and the value 10 collects two of those weights because it happened twice. From here on, when we say average we mean each value times its chance, added up.

## Tool 3 · Powers of two

A power is a short way to write repeated multiplication. 2³ means three twos multiplied together, 2 × 2 × 2 = 8, and the small raised number is the power, which counts the twos. Each time the power goes up by one, the value doubles.

| Power | 1 | 2 | 3 | 4 | 5 | 6 | 10 |
|---|---|---|---|---|---|---|---|
| Value | 2 | 4 | 8 | 16 | 32 | 64 | 1,024 |

Rule 3a says that when you multiply two powers of two, the powers add. Take 2² × 2³. Written out it is (2 × 2) × (2 × 2 × 2), and if you count the twos there are five, so the result is 2⁵. In numbers that is 4 × 8 = 32, and the table agrees that 2⁵ is 32. The same counting works for any two powers.

> 2^m × 2^n = 2^(m + n) ……… (T3)

Rule 3b says that 2⁰ = 1. This looks odd at first, because no twos multiplied together seems to leave nothing. Rule 3a settles it. 2³ × 2⁰ must equal 2^(3 + 0), which is 2³, so multiplying by 2⁰ leaves a number unchanged, and the only number that does that is 1. The table agrees, because each step to the left halves the value (8, 4, 2), and one more step to the left gives 1.

Rule 3c says that the power does not have to be a whole number. To see what 2^0.5 could mean, use rule 3a once more: 2^0.5 × 2^0.5 = 2^(0.5 + 0.5) = 2¹ = 2. So 2^0.5 is the number that gives 2 when you multiply it by itself, which is about 1.414, and you can check that 1.414 × 1.414 = 1.999. Powers that are not whole numbers fill the gaps between the entries of the table.

## Tool 4 · The logarithm to base 2

The logarithm is Tool 3 run backwards. In Tool 3 you start from the power and ask for the value, so you ask what 2³ is. With the logarithm you start from the value and ask for the power, so you ask what power of 2 gives 8. The answer is 3, and we write it log₂ 8 = 3 and read it as log base 2 of 8 is 3.

> if 2^k = N, then log₂ N = k ……… (T4)

An easy way to hold on to it is that log₂ N is the number of doublings it takes to get from 1 to N. The chain 1 → 2 → 4 → 8 has three doublings, so log₂ 8 = 3.

| N | 1 | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| log₂ N | 0 | 1 | 2 | 3 | 4 | 5 | 6 |

When a number lies between two entries, its logarithm lies between theirs too. For example 3 is between 2 and 4, so log₂ 3 is between 1 and 2. It is 1.585, and Rule C below shows you how to get such values on a calculator.

Three rules about logarithms do all the work in this subject, and each one is a rule of Tool 3 read backwards.

Rule A says that the log of a product is the sum of the logs, and the reason takes four lines.

1. Write a = 2^m and b = 2^n. By (T4) this means log₂ a = m and log₂ b = n.
2. Multiply the two: a × b = 2^m × 2^n = 2^(m + n), by (T3).
3. Read that with (T4): log₂(a × b) = m + n.
4. Replace m and n by what they stand for.

> log₂(a × b) = log₂ a + log₂ b ……… (A)

You can check it with numbers: log₂(4 × 8) = log₂ 32 = 5, and log₂ 4 + log₂ 8 = 2 + 3 = 5. This rule is the reason logarithms appear in information theory at all, because it turns multiplying into adding, and Step 4 uses it for exactly that.

Rule B says that the log of one over a number is minus the log of the number.

1. Any number times one over itself is 1: a × (1 ÷ a) = 1.
2. Take log₂ of both sides. By Rule A the left side becomes log₂ a + log₂(1 ÷ a). The right side is log₂ 1, which is 0 by the table.
3. So log₂ a + log₂(1 ÷ a) = 0. Take log₂ a over to the other side.

> log₂(1 ÷ a) = −log₂ a ……… (B)

You can check it with numbers: 8 × 1/8 = 1, so log₂ 8 + log₂(1/8) = 0, which gives log₂(1/8) = −3. In words, getting from 1 down to 1/8 takes three halvings, and a halving is a doubling counted backwards.

Rule C is how you get log₂ on a calculator. The log key on most calculators works with tens and not twos, so it answers the question "10 to the what?". It obeys Rule A as well, for the same reason with 10 in place of 2.

1. Let k = log₂ x. By (T4) this means 2^k = x.
2. Press log on both sides: log(2^k) = log x.
3. 2^k is k twos multiplied together. Rule A, used once for each two, turns the log of that product into k copies of log 2 added up: log(2^k) = k × log 2. The same holds when k is not a whole number.
4. So k × log 2 = log x. Divide both sides by log 2.

> log₂ x = log x ÷ log 2 ……… (C)

The calculator gives log 2 = 0.30103, so in practice you press log and then divide by 0.30103. You can check it on a value you know, log₂ 8 = 0.90309 ÷ 0.30103 = 3, and then get the value promised above, log₂ 3 = 0.47712 ÷ 0.30103 = 1.585.
