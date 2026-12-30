This page uses ten tools. Maths part 1 needs the first four, which are chance, average, powers of two and the logarithm. Maths part 2 adds two more, the table of chances for two things at once and the log of an average. Maths part 3 adds powers below zero and rounding up, and maths part 5 adds counting the ways to choose and the sums of even and odd. We build each one from the beginning and check it with small numbers before we use it.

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

## Tool 5 · Two things at once

Imagine you look back over the last 100 nights of your nightly build. Each night two things were written down, which machine ran the build, the old one or the new one, and whether the build passed or failed. So every night gives you a pair, such as old machine and failed, and there are four possible pairs. You count how many nights each pair turned up and put the counts in a table, with one row for each machine and one column for each result.

| | Passed | Failed | Machine alone |
|---|---|---|---|
| Old machine | 8 | 12 | 20 |
| New machine | 72 | 8 | 80 |
| Result alone | 80 | 20 | 100 |

By Tool 1 a chance is how often something happens over a long run, so you divide every count by the 100 nights, and the same table then holds chances.

| | Passed | Failed | Machine alone |
|---|---|---|---|
| Old machine | 0.08 | 0.12 | 0.2 |
| New machine | 0.72 | 0.08 | 0.8 |
| Result alone | 0.8 | 0.2 | 1 |

We need three rules about a table like this. Rule 5a says that the chances of all the pairs add up to 1. It is rule 1a again with pairs in place of single things, because on every night exactly one pair happens, and here 0.08 + 0.12 + 0.72 + 0.08 = 1.

Rule 5b says that the chance of one thing alone is the sum along its row or its column. The old machine ran on every night in the first row, whatever the result was, so its chance is 0.08 + 0.12 = 0.2. In the same way a build passed on every night in the first column, so the chance of a pass is 0.08 + 0.72 = 0.8. These sums are the numbers in the margins of the table.

Rule 5c is about what you can say once you know one of the two things. Let's say your colleague tells you that last night's build ran on the old machine, and you want the chance that it passed. Now only the 20 nights of the old machine count, and the build passed on 8 of them, so the chance is 8 ÷ 20 = 0.4. We call this the chance of passed given old machine. Written with chances, it is the chance of the pair divided by the chance of the thing you know, 0.08 ÷ 0.2 = 0.4, and for the new machine the same division gives 0.72 ÷ 0.8 = 0.9.

> chance of B given A = chance of A and B together ÷ chance of A

Multiply both sides by the chance of A and the same rule reads the other way round.

> chance of A and B together = chance of A × chance of B given A ……… (T5)

In words, the old machine runs on 0.2 of the nights and the build passes on 0.4 of those, and 0.4 of 0.2 is 0.08, which is the number in the table.

Rule 1b is this rule in one special case. If the result had nothing to do with the machine, knowing the machine would not change the chance of a pass. The chance of passed given old machine would then be the plain chance of a pass, 0.8, and (T5) would give 0.2 × 0.8 = 0.16 for old machine and passed. The table says 0.08, so in this build the two things are linked, and maths part 2 measures how much.

## Tool 6 · The log of an average

Take the numbers 2 and 8. Their average is 5, and log₂ 5 = 0.69897 ÷ 0.30103 = 2.322. Now do it in the other order, logs first. The logs are 1 and 3, and their average is 2. So the log of the average came out bigger than the average of the logs, 2.322 against 2. This tool shows that it always comes out this way round, for any positive numbers and with any chances as weights.

The table of Tool 4 shows why. Going from 2 to 8 takes two doublings, 2 → 4 → 8, so the number whose log sits halfway between the two logs is 4, the halfway point counted in doublings. The ordinary average, 5, lies above 4. A bigger number has a bigger log, because it takes more doubling to reach, so log₂ 5 is above log₂ 4 = 2. The rest of this tool turns that into a rule in four stages, each one built on the one before. It uses the sign ≥, which is read "is at least" and says that the left side is bigger than the right side or equal to it. The same sign turned around, ≤, is read "is at most".

The first stage is for two numbers. Take any two positive numbers a and b.

1. Subtract one from the other. The difference a − b can be positive, negative or zero. A positive number times itself is positive, and so is a negative number times itself, because minus times minus gives plus. So (a − b) × (a − b) ≥ 0, and it is 0 only when a and b are the same.
2. Multiply the left side out, each part of the first bracket with each part of the second: a × a − a × b − b × a + b × b, which is a² − 2 × a × b + b². With a = 8 and b = 2 the bracket form gives 6 × 6 = 36 and the long form gives 64 − 32 + 4 = 36.
3. So a² − 2 × a × b + b² ≥ 0. Add 4 × a × b to both sides: a² + 2 × a × b + b² ≥ 4 × a × b.
4. The left side is now (a + b) × (a + b), multiplied out in the same way. With 8 and 2 that is 10 × 10 = 100, and 64 + 32 + 4 = 100. So (a + b) × (a + b) ≥ 4 × a × b.
5. Take log₂ of both sides. A bigger number has a bigger log, so the sign keeps its direction, and Rule A splits each product into a sum: log₂(a + b) + log₂(a + b) ≥ log₂ 4 + log₂ a + log₂ b.
6. The left side is 2 × log₂(a + b), and log₂ 4 = 2. Divide both sides by 2: log₂(a + b) ≥ 1 + (log₂ a + log₂ b) ÷ 2.
7. Take 1 away from both sides. On the left, log₂(a + b) − 1 is log₂((a + b) ÷ 2), because by Rule A log₂((a + b) ÷ 2) + log₂ 2 = log₂(a + b), and log₂ 2 = 1.

> log₂((a + b) ÷ 2) ≥ (log₂ a + log₂ b) ÷ 2 ……… (T6a)

The left side is the log of the average and the right side is the average of the logs. By line 1, the two sides are equal only when a and b are the same number.

The second stage is for four numbers, a, b, c and d. Call the average of the first pair m₁ = (a + b) ÷ 2 and the average of the second pair m₂ = (c + d) ÷ 2. The average of all four is the average of those two averages, because (a + b + c + d) ÷ 4 = (m₁ + m₂) ÷ 2.

1. Use (T6a) on m₁ and m₂: log₂(average of the four) ≥ (log₂ m₁ + log₂ m₂) ÷ 2.
2. Use (T6a) on a and b: log₂ m₁ ≥ (log₂ a + log₂ b) ÷ 2. In the same way, log₂ m₂ ≥ (log₂ c + log₂ d) ÷ 2.
3. Put line 2 into the right side of line 1. Replacing log₂ m₁ and log₂ m₂ by something that is no bigger keeps the sign: log₂(average of the four) ≥ (log₂ a + log₂ b + log₂ c + log₂ d) ÷ 4.

Check it with 2, 8, 4 and 16. The pair averages are 5 and 10, the average of the four is 7.5, and log₂ 7.5 = 0.87506 ÷ 0.30103 = 2.907, while the logs 1, 3, 2 and 4 average to 2.5. Two groups of four make eight numbers, and the same three lines carry the rule from four to eight, then to sixteen, and on to every power of two.

The third stage is for any count of numbers. Take three numbers a, b and c and call their average m, so that a + b + c = 3 × m. Three is not a power of two, so add a fourth number, and choose m itself.

1. The four numbers a, b, c and m add up to 3 × m + m = 4 × m, so their average is still m.
2. By the second stage: log₂ m ≥ (log₂ a + log₂ b + log₂ c + log₂ m) ÷ 4.
3. Multiply both sides by 4: 4 × log₂ m ≥ log₂ a + log₂ b + log₂ c + log₂ m.
4. Take log₂ m away from both sides: 3 × log₂ m ≥ log₂ a + log₂ b + log₂ c.
5. Divide both sides by 3: log₂ m ≥ (log₂ a + log₂ b + log₂ c) ÷ 3.

Check it with 2, 8 and 32. They add up to 42, so m = 14, and with 14 added the four numbers add up to 56 and still average 14. log₂ 14 = 1.14613 ÷ 0.30103 = 3.807, while the logs 1, 3 and 5 average to 3. The same move works for any count. With ten numbers you add six copies of their average to make sixteen, use the second stage, and take the six copies off again as in lines 3 and 4. So for any count of positive numbers, the log of their average is at least the average of their logs.

The fourth stage brings in chances as weights. Tool 2 defined the average as each value times its chance, added up. Let's say a value x₁ has chance 9/10 and a value x₂ has chance 1/10. Then 9/10 × x₁ + 1/10 × x₂ is the plain average of ten numbers, nine of them equal to x₁ and one equal to x₂, and the third stage applies to those ten numbers. Their logs are nine copies of log₂ x₁ and one copy of log₂ x₂, which average to 9/10 × log₂ x₁ + 1/10 × log₂ x₂. So the rule holds with the chances as weights. The same works for any chances you can write as fractions, because you can put them over one bottom number and count copies, and every chance written as a decimal is such a fraction. For the rare chance that is no fraction at all, you can come as close to it as you like with fractions, and the rule holds for each of those, so it holds there as well.

> log₂(p₁ × x₁ + p₂ × x₂ + …) ≥ p₁ × log₂ x₁ + p₂ × log₂ x₂ + … ……… (T6)

We call (T6) the averaging rule. Check it with x₁ = 2 and x₂ = 32 and the chances 0.9 and 0.1. The average is 0.9 × 2 + 0.1 × 32 = 5, and log₂ 5 = 2.322. The logs are 1 and 5, and 0.9 × 1 + 0.1 × 5 = 1.4.

The two sides of (T6) are equal only when all the x's are the same number. That was true in the first stage, by line 1 there, and every later stage is built from the first. If any two of the numbers differ, at least one use of (T6a) along the way has a left side that is strictly bigger, and that carries through to the end.

## Tool 7 · Powers below zero, and powers of other numbers

The table of Tool 3 can be read from right to left. Each step to the left halves the value, 8, 4, 2, and rule 3b took one more step and reached 2⁰ = 1. Nothing stops you from going on, and each further step halves again, so the next values are 1/2, 1/4 and 1/8. The powers that belong to them are below zero.

| Power | 3 | 2 | 1 | 0 | −1 | −2 | −3 |
|---|---|---|---|---|---|---|---|
| Value | 8 | 4 | 2 | 1 | 1/2 | 1/4 | 1/8 |

Rule 7a says that a power below zero is one divided by the same power above zero. Rule 3a agrees with it, because 2^3 × 2^(−3) has to be 2^(3 − 3) = 2^0 = 1, and in numbers 8 × 1/8 = 1.

> 2^(−n) = 1 ÷ 2^n ……… (T7)

The logarithm reads this table backwards as well, so log₂(1/8) = −3. That is Rule B at work, because log₂(1 ÷ 8) = −log₂ 8.

Rule 7b says that other numbers have powers too, and they mean the same thing. 0.9^3 is three copies of 0.9 multiplied together, 0.9 × 0.9 × 0.9 = 0.729. When the number is below 1, every further copy makes the value smaller, 0.9, then 0.81, then 0.729. The counting argument of rule 3a did not depend on the number being 2, so powers of the same number still add when you multiply them, and that gives a quick way to a long power. Square your way up first: 0.9^2 = 0.9 × 0.9 = 0.81, 0.9^4 = 0.81 × 0.81 = 0.6561 and 0.9^8 = 0.6561 × 0.6561 = 0.43047. Then put the pieces together, and since 8 + 4 + 2 + 1 = 15, the fifteenth power is 0.9^15 = 0.43047 × 0.6561 × 0.81 × 0.9 = 0.20589.

## Tool 8 · Rounding up to a whole number

A word of a code cannot have 2.3 stored bits. It has 2 or it has 3, so now and then a number has to be moved to a whole number, and when it must not get smaller on the way, you round up. Rounding up takes a number to the next whole number above it, and leaves it alone if it is whole already. So 2.3 rounds up to 3, 3.322 rounds up to 4, and 2 stays 2.

Rule 8 puts a fence on both sides of the result. The rounded number is at least the number you started from, and it is less than that number plus 1, because the next whole number is never a full step away. The sign < is read "is less than", and unlike ≤ it does not allow the two sides to be equal.

> x ≤ x rounded up < x + 1 ……… (T8)

Check it with the three numbers above. 2.3 ≤ 3 < 3.3, then 3.322 ≤ 4 < 4.322, and 2 ≤ 2 < 3.

## Tool 9 · Counting the ways to choose

Maths part 5 keeps asking one kind of question. Out of n bits that were sent, in how many ways can k of them be the ones that got flipped? Start small. Let's say you send three bits and exactly two of them are flipped. The two can be the first and the second, the first and the third, or the second and the third, so there are 3 ways. You found that by listing them, but a list gets long fast, so here is a way to count without one.

Take five bits with two of them flipped, and pick the two flipped places one after the other. The first can be any of the 5 places and the second any of the 4 that are left, which makes 5 × 4 = 20 picks. But the order of picking does not matter here, because places 2 and 5 are the same pair as places 5 and 2. Every pair was counted twice, so the number of pairs is 20 ÷ 2 = 10.

With three flipped places out of seven it goes the same way. There are 7 × 6 × 5 = 210 picks in order. Three places can be put in order in 3 × 2 × 1 = 6 ways, because any of the 3 can come first, either of the other 2 next, and then 1 is left. So every set of three places was counted 6 times, and the number of sets is 210 ÷ 6 = 35.

Rule 9a is the recipe behind both counts. On top, multiply k numbers, starting at n and going down by one each time. Underneath, multiply the whole numbers from k down to 1. This page writes the result as n choose k. Books stack the n above the k inside one tall pair of brackets.

> n choose k = (n × (n − 1) × …, k numbers in all) ÷ (k × (k − 1) × … × 1) ……… (T9)

Rule 9b covers the two ends of the range. There is exactly one way to choose nothing and exactly one way to choose everything, so n choose 0 is 1 and n choose n is 1.

Rule 9c says that choosing which k places to take is the same job as choosing which n − k places to leave. So choosing 4 places out of 7 must come out the same as choosing 3 out of 7, and it does: (7 × 6 × 5 × 4) ÷ (4 × 3 × 2 × 1) = 840 ÷ 24 = 35.

These are the rows that part 5 needs.

| Places chosen | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Out of 3 | 1 | 3 | 3 | 1 | | | | |
| Out of 5 | 1 | 5 | 10 | 10 | 5 | 1 | | |
| Out of 7 | 1 | 7 | 21 | 35 | 35 | 21 | 7 | 1 |

Rule 9d is a check on a whole row. Each of the n places is either chosen or not chosen. One place alone gives 2 possibilities, and every further place doubles the number, so in the words of Tool 3 there are 2^n ways to choose in all, with every number of places from 0 to n among them. That means a row has to add up to 2^n. The first row gives 1 + 3 + 3 + 1 = 8, which is 2^3. The second gives 1 + 5 + 10 + 10 + 5 + 1 = 32, which is 2^5, and the third gives 1 + 7 + 21 + 35 + 35 + 21 + 7 + 1 = 128, which is 2^7.

## Tool 10 · Even and odd

A whole number is even when it splits into two equal whole halves, as 0, 2, 4 and 6 do, and odd when one is left over, as with 1, 3, 5 and 7. Zero counts as even, because it splits into 0 and 0 with nothing left over.

Rule 10a is about adding. Even plus even is even, odd plus odd is even, and even plus odd is odd. The middle one is the one to look at. An odd number is some pairs and one left over, so when you add two odd numbers the two leftovers make a pair of their own, as in 3 + 5 = 8.

Rule 10b turns that into a statement about bits. A bit is 0 or 1, so a row of bits adds up to the number of 1s in it, and the sum is even when the row holds an even number of 1s. The row 1, 0, 1, 1 holds three 1s, so it is odd. The row 1, 0, 1, 0 holds two, so it is even.

Rule 10c says what a flip does. Flipping a bit turns a 0 into a 1 or a 1 into a 0, so the number of 1s goes up by one or down by one, and either way an even row becomes odd and an odd row becomes even. A second flip anywhere in the row changes it back. So an odd number of flips changes whether the row is even or odd, and an even number of flips leaves that as it was.

Rule 10d is the one that the codes of part 5 are built on. For any row of bits there is exactly one extra bit that makes the row even. It is 0 if the row is even already and 1 if the row is odd. That extra bit is called a check bit. Books also call it a parity bit, because parity is the name for whether a number is even or odd.

> check bit = 0 if the bits it guards hold an even number of 1s, and 1 if they hold an odd number ……… (T10)

For the row 1, 0, 1, 1 the check bit is 1, and the five bits 1, 0, 1, 1, 1 together hold four 1s. For the row 1, 0, 1, 0 the check bit is 0, and the five bits hold two 1s as before.
