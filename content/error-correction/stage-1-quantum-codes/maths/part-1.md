---
title: The odds: clean runs, three copies and a drifting arrow
tools: 3
---

This part puts numbers on lessons 1 to 5. It works out how many runs of a program come through without an error, how long a program may be, what a vote among three copies is worth, and what happens to an arrow that drifts by a little in every step. Nothing here is about quantum states yet, so chances and logarithms are all you need.

## Step 1 · A clean run

Your program has n gates, each gate goes wrong with the chance p, and what happens at one gate has nothing to do with what happens at the others. A run is clean if all n gates go well. That is (T1).

> chance of a clean run = (1 − p)^n ……… (1)

Take p = 0.002 and n = 1,000 and work it out with a logarithm.

1. By (T5), log₁₀ (0.998^(1,000)) = 1,000 × log₁₀ 0.998 = 1,000 × (−0.00086946) = −0.86946.
2. Undo the logarithm: 10^(−0.86946) = 0.135.

So 135 runs in 1,000 are clean. Here is the same machine with programs of other lengths.

| Gates n | n × p | Clean runs |
|---|---|---|
| 50 | 0.1 | 0.905 |
| 100 | 0.2 | 0.819 |
| 500 | 1 | 0.368 |
| 1,000 | 2 | 0.135 |
| 5,000 | 10 | 0.000045 |

## Step 2 · Where the first error comes

On average, how many gates do you get through until the first error? Call that average m, and count the gate with the error too.

1. You always do the first gate, so there is a 1 in m for certain.
2. With the chance 1 − p the first gate goes well. Then you stand in front of the same kind of program again and have m more gates to go on average.
3. So m = 1 + (1 − p) × m.
4. Multiply the bracket out: m = 1 + m − p × m.
5. Take m away on both sides: 0 = 1 − p × m, so p × m = 1.

> first error after 1 ÷ p gates on average ……… (2)

With p = 0.002 that is 500 gates. It is an average, and the table shows that 368 runs in 1,000 get past 500 gates without an error.

## Step 3 · Two quick estimates

By (T2) the chance that at least one gate goes wrong is at most n × p. The clean runs are the rest.

> clean runs ≥ 1 − n × p ……… (3)

For 50 gates this gives at least 0.9, and the exact value is 0.905. For 1,000 gates it gives at least −1, which is true and says nothing. So use it only while n × p is well below 1.

When n × p is exactly 1, the share of clean runs is nearly the same number for every machine. With n = 10 and p = 0.1 it is 0.349, with n = 100 and p = 0.01 it is 0.366, and with n = 1,000 and p = 0.001 it is 0.368, and from there on it hardly moves. So a program with 1 ÷ p gates comes through clean about 37 times in 100.

## Step 4 · How long may a program be?

You want at least the share c of your runs to be clean. Set (1) equal to c and solve for n.

1. (1 − p)^n = c.
2. Take the logarithm on both sides: n × log (1 − p) = log c, by (T5).
3. Divide by log (1 − p).

> longest program = log c ÷ log (1 − p) ……… (4)

For half of the runs and p = 0.002 it is 0.30103 ÷ 0.00086946 = 346 gates. Now turn it around. Your program needs a billion gates, which is 10^9, and half of the runs should be clean. How small must p be?

1. By step 2 of the list above, log₁₀ (1 − p) = −0.30103 ÷ 10^9 = −3.0103 × 10^(−10).
2. For a small p there is a short way to get p back. Look at two values from a calculator: log₁₀ 0.999 = −0.0004345 and log₁₀ 0.9999 = −0.00004343. In both cases the result is −0.434 times p, and it stays like that for every smaller p.
3. So p = 3.0103 × 10^(−10) ÷ 0.4343 = 6.93 × 10^(−10).

> for small p: log₁₀ (1 − p) is about −0.4343 × p ……… (5)

That is seven errors in ten billion gates. A machine with one error in a thousand gates is more than a million times away from it.

## Step 5 · Many runs in place of long ones

If only the share c of your runs is clean, how many runs do you need until one of them is? This is Step 2 again. There an event came with the chance p in every step, and here a clean run comes with the chance c in every run.

> runs until the first clean one = 1 ÷ c on average ……… (6)

For 1,000 gates that is 1 ÷ 0.135 = 7.4 runs. For 5,000 gates it is about 22,000 runs, and the machine does not tell you which of them it was.

## Step 6 · Three copies and a vote

Send a bit three times. Each copy is flipped with the chance p, and your friend goes with the majority. He is wrong if two or three copies are flipped.

1. By (T4), exactly two flips have the chance C(3, 2) × p^2 × (1 − p) = 3 × p^2 × (1 − p).
2. Three flips have the chance p^3.
3. The two cases cannot happen together, so add them: 3 × p^2 × (1 − p) + p^3.
4. Multiply the bracket out: 3 × p^2 − 3 × p^3 + p^3 = 3 × p^2 − 2 × p^3.

> a vote among three is wrong with the chance P = 3 × p^2 − 2 × p^3 ……… (7)

::: story 47
0 strings 0 0 5.4/.8 | 000
0 strings 0 9.6 5.4/.8 | 100 ; 010 ; 001
0 strings 0 31 5.4/.8 | 011
0 word 21 32 and 101, 110, 111
0 says A 1 marks a flipped copy. There are eight patterns, and each copy is flipped with the chance 0.1.
1 card 21 .6 0.9 × 0.9 × 0.9 = 0.729
1 says In one pattern no copy is flipped. The vote is right.
2 card 21 15.6 3 × 0.1 × 0.9 × 0.9 = 0.243
2 says In three patterns one copy is flipped. The two good ones outvote it, so the vote is still right.
3 card 21 37 3 × 0.1 × 0.1 × 0.9 = 0.027
3 says In three patterns two copies are flipped, and now the bad ones have the majority.
4 bar 0 41.6 86.8 | 0.972 g right 0.972 ; 0.028 r -
4 says With three flips, which happens once in 1,000, that makes 0.028 for a wrong vote. A single copy would be wrong with 0.1.
4 note 0.028
cap The eight patterns for three copies with p = 0.1, sorted by the number of flips.
:::

| One copy, p | Vote among three, P | Better by a factor of |
|---|---|---|
| 0.3 | 0.216 | 1.4 |
| 0.1 | 0.028 | 3.6 |
| 0.01 | 0.000298 | 34 |
| 0.001 | 0.000002998 | 334 |

So the better your copies already are, the more the vote helps. For small p the second term hardly counts, and P is about 3 × p^2.

## Step 7 · When a vote helps at all

The vote is worth it if P is smaller than p.

1. Write the condition: 3 × p^2 − 2 × p^3 < p.
2. Divide by p, which is above 0: 3 × p − 2 × p^2 < 1.
3. Bring everything to the right side: 0 < 1 − 3 × p + 2 × p^2.
4. The right side is a product, (1 − p) × (1 − 2 × p). Multiply it out to check: 1 − 2 × p − p + 2 × p^2.
5. The bracket 1 − p is above 0. So the product is above 0 as long as 1 − 2 × p is, which means p < 0.5.

> a vote among three helps if p < 0.5, and it makes things worse if p > 0.5 ……… (8)

This is the first threshold of the course. It sits at one half because a copy that is wrong more often than right is a bad witness, and three bad witnesses are worse than one.

## Step 8 · Larger crowds

With n copies, where n is odd, the vote is wrong if more than half of them are flipped. Add up (T4) over all those numbers of flips.

> a vote among n is wrong with the chance P = sum over k above n ÷ 2 of C(n, k) × p^k × (1 − p)^(n − k) ……… (9)

| Copies | p = 0.1 | p = 0.3 |
|---|---|---|
| 1 | 0.1 | 0.3 |
| 3 | 0.028 | 0.216 |
| 5 | 0.00856 | 0.163 |
| 7 | 0.00273 | 0.126 |
| 11 | 0.000296 | 0.0782 |
| 21 | 0.00000135 | 0.0264 |

For p = 0.1 every two extra copies make a wrong vote about three times rarer. For p = 0.3 they help much less, but they still help, and with 1,001 copies even that line is as good as perfect. Below one half you can always get as good as you like by taking more copies.

## Step 9 · An arrow that drifts

Now for the kind of error that an ordinary bit does not have. A qubit in 0 is turned by the angle δ (the letter is called delta) in every step, always in the same direction. After m steps the arrow stands at the angle m × δ. A turn by an angle θ takes 0 into a state whose number at |1⟩ has the size sin (θ ÷ 2), where sin is the sine that your calculator gives for an angle. Part 4 looks at this table more closely. The chance to read a 1 is the size squared of that number.

> no checks for m steps: wrong with the chance sin² (m × δ ÷ 2) ……… (10)

With δ = 1 degree and m = 90 the angle is 90 degrees, and sin² (45°) = 0.5. So after 90 small steps the qubit is as good as random.

Now suppose something looks at the qubit after every step and asks whether it is still in 0, and assume that it is allowed to do that. After one step the answer is "no" with the chance sin² (0.5°) = 0.0000762. If the answer is "yes", the qubit is back in 0, and the drift starts from nothing again. So by (T2) the chance that something goes wrong in 90 steps is at most 90 × 0.0000762 = 0.0069.

| | Wrong after 90 steps of 1 degree |
|---|---|
| nobody looks | 0.5 |
| somebody asks after every step | at most 0.0069 |

An ordinary computer does this with every bit all the time. For a qubit you may not ask that question, because it would destroy a superposition, and the codes of the next parts are a way to ask it without doing that.
