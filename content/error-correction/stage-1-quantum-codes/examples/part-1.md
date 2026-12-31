---
title: The odds: clean runs, three copies and a drifting arrow
---

## Example 1 · Three hundred gates

A program has 300 gates, and each of them goes wrong with the chance 0.003. How many runs are clean, and when does the first error come on average?

::: steps 39
0 word 0 0 100 runs with 300 gates each
0-2 grid 0 4.6 20 3.6/.75 | _100
0 sum clean runs = ?
0 says Three gates in a thousand go wrong, and the program has 300 of them.
1 card 0 29 0.997^300
1 sum (1 − 0.003)^300 = 0.997^300
1 says A clean run needs 300 good gates in a row, so 0.997 is multiplied by itself 300 times.
2 card 20 29 exponent −0.39145
2 sum 300 × (−0.00130484) = −0.39145
2 says The logarithm turns the 300 multiplications into a single one.
3 grid 0 4.6 20 3.6/.75 | g41 r59
3 sum 10^(−0.39145) = 0.406
3 says Going back from the logarithm gives 0.406, so about 41 runs in 100 are clean.
4 card 0 34.8 333 gates on average
4 sum 1 ÷ 0.003 = 333
4 says On average the first error comes after 333 gates, which is a little more than the program needs.
A note 41 in 100
A sum 41 runs in 100 are clean
A says Although the average is longer than the program, more than half of the runs have an error.
cap Green runs are clean. In a red run at least one gate went wrong.
:::

1. By (1) the chance of a clean run is (1 − 0.003)^300 = 0.997^300.
2. By (T5) the logarithm is 300 × log₁₀ 0.997 = 300 × (−0.00130484) = −0.39145.
3. Undo it: 10^(−0.39145) = 0.406.
4. By (2) the first error comes after 1 ÷ 0.003 = 333 gates on average.

Answer: 41 runs in 100 are clean. The average of 333 is longer than the program, and still most runs have an error, because many first errors come early and a few come very late.

## Example 2 · How long may it be?

Your machine makes one error in 1,000 gates, and you want 90 runs in 100 to be clean. How long may the program be?

::: steps 39
0 word 0 0 gates in a row, one error in 1,000
0 scale 3 20 78 0 200 | 0 50 100 150 200
0 sum longest program = ?
0 says The line counts the gates of the program. At the left end nearly every run is clean, and further right there are fewer and fewer clean runs.
1 word 0 29 log 0.9 = −0.045757
1 sum log₁₀ 0.9 = −0.045757
1 says You want the share 0.9. Take its logarithm.
2 word 44 29 log 0.999 = −0.00043451
2 sum log₁₀ 0.999 = −0.00043451
2 says Then take the logarithm of a single good gate.
3 mark 105.3 4 g 105
3 sum 0.045757 ÷ 0.00043451 = 105.3
3 says Divide the first one by the second one. After 105 gates you are at 90 clean runs in 100.
4 word 44 34 quick: 0.1 ÷ 0.001 = 100
4 sum 0.1 ÷ 0.001 = 100
4 says The quick estimate allows a tenth of the runs to be spoiled and divides that by the error rate. It is a little too careful.
A note 105 gates
A sum 105 gates
A says A machine that gets 999 gates out of 1,000 right can only be trusted with 105 gates in a row.
cap The longest program for 90 clean runs in 100.
:::

1. In (4) you need log c with c = 0.9, and log₁₀ 0.9 = −0.045757.
2. And you need log₁₀ (1 − p) = log₁₀ 0.999 = −0.00043451.
3. Divide: 0.045757 ÷ 0.00043451 = 105.3, so 105 gates are allowed.
4. The quick estimate (3) gives 1 − n × p = 0.9, so n = 0.1 ÷ 0.001 = 100.

Answer: 105 gates. The estimate of 100 is on the safe side, as (3) promises.

## Example 3 · Three copies on a decent line

A line flips one bit in a hundred. How good is it if you send every bit three times and take the majority?

::: steps 37
0 bar 0 0 86.8/0.012 | one copy is wrong | 0.01 r 0.01
0 sum P = ?
0 says One bit in a hundred arrives flipped. The red bar is that chance.
1 card 0 14 3 × 0.01 × 0.01 = 0.0003
1 sum 3 × 0.01^2 = 0.0003
1 says Two flips can hit three pairs of copies, and each pair has the chance 0.01 × 0.01.
2 card 0 20 2 × 0.000001 = 0.000002
2 sum 2 × 0.01^3 = 0.000002
2 says The second term is tiny. It corrects for the cases with three flips.
3 bar 0 27.4 86.8/0.012 | three copies and a vote | 0.000298 g 0.000298
3 sum 0.0003 − 0.000002 = 0.000298
3 says The vote is wrong three times in ten thousand. On the scale of the upper bar you can hardly see it.
4 sum 0.01 ÷ 0.000298 = 34
4 says That is 34 times better than a single copy.
A note 34 times better
A sum 0.000298
A says You pay with three times as many bits and get a line that is 34 times better.
cap Both bars have the same scale.
:::

1. In (7) the first term is 3 × 0.01^2 = 0.0003.
2. The second term is 2 × 0.01^3 = 0.000002.
3. So P = 0.0003 − 0.000002 = 0.000298.
4. Compared with one copy that is 0.01 ÷ 0.000298 = 34 times better.

Answer: the vote is wrong with the chance 0.000298, about three times in ten thousand.

## Example 4 · A line that is wrong more often than right

Another line is so bad that it flips 6 bits in 10. Does a vote among three help? And is there a better way to use this line?

::: steps 49
0 bar 0 0 86.8 | one copy is wrong | 0.6 r 0.6 ; 0.4 g 0.4
0 sum P = ?
0 says This line gets more bits wrong than right.
1 card 0 11.4 3 × 0.36 = 1.08
1 card 44 11.4 2 × 0.216 = 0.432
1 sum 3 × 0.6^2 = 1.08 and 2 × 0.6^3 = 0.432
1 says Put p = 0.6 into the formula. The first term alone is above 1, which is fine, because the second one is taken away from it.
2 bar 0 17.6 86.8 | vote among three | 0.648 r 0.648 ; 0.352 g 0.352
2 sum 1.08 − 0.432 = 0.648
2 says The vote is wrong with the chance 0.648. It has made things worse, as (8) says for every p above one half.
3 bar 0 29.2 86.8 | turn every bit over first | 0.4 r 0.4 ; 0.6 g 0.6
3 sum 1 − 0.6 = 0.4
3 says But you know that the line is wrong more often than right. So your friend turns every bit over, and now only 4 in 10 are wrong.
4 bar 0 40.8 86.8 | then vote | 0.352 r 0.352 ; 0.648 g 0.648
4 sum 3 × 0.4^2 − 2 × 0.4^3 = 0.352
4 says After that the vote helps, because 0.4 is below one half.
A note Turn it over first
A sum 0.648 without the trick, 0.352 with it
A says A line that is always wrong would be as good as a perfect one. Only a line with p = 0.5 tells you nothing.
cap Red is wrong and green is right.
:::

1. In (7) the two terms are 3 × 0.6^2 = 1.08 and 2 × 0.6^3 = 0.432.
2. So P = 1.08 − 0.432 = 0.648, which is worse than 0.6.
3. If your friend turns every received bit over, a bit is wrong with the chance 1 − 0.6 = 0.4.
4. Now the vote gives 3 × 0.4^2 − 2 × 0.4^3 = 0.48 − 0.128 = 0.352.

Answer: a plain vote makes it worse, 0.648 in place of 0.6. If your friend turns every bit over first, he gets down to 0.352.

## Example 5 · Two degrees in every gate

Every gate turns a qubit in 0 too far by 2 degrees, always in the same direction. How likely is a 1 after 20 gates? And how likely is an error if somebody could ask after every gate whether the qubit is still in 0?

::: steps 38
0 ball 17 20 15.5
0-1 arrow 0 1 y
0 sum chance of a 1 = ?
0 says The qubit starts in 0. Each gate adds 2 degrees in the same direction.
1 word 42 0 20 gates of 2 degrees
1 sum 20 × 2 = 40 degrees
1 says After 20 gates the small turns have added up to 40 degrees.
2 arrow 0.643 0.766 r
2 bar 42 5 44.8 | nobody asks | 0.117 r 0.117
2 sum sin² (20°) = 0.342 × 0.342 = 0.117
2 says The chance of a 1 is the sine squared of half the angle. That is already more than one time in ten.
3 card 42 18 one gate: 0.000305
3 sum sin² (1°) = 0.01745 × 0.01745 = 0.000305
3 says After a single gate the arrow is off by 2 degrees, and the chance of a 1 is tiny.
4 bar 42 25 44.8 | asked after every gate | 0.0061 g 0.0061
4 sum 20 × 0.000305 = 0.0061
4 says If somebody asks after every gate, each question sends the arrow back to 0 nearly every time. The 20 small chances add up to 0.0061.
A note Ask early
A sum 0.117 without questions, at most 0.0061 with them
A says The drift is the same in both cases. Asking often keeps it from adding up.
cap The red arrow is the qubit after 20 gates when nobody has asked.
:::

1. After 20 gates the arrow is off by 20 × 2 = 40 degrees.
2. By (10) the chance of a 1 is sin² (20°) = 0.342 × 0.342 = 0.117.
3. After one gate it is sin² (1°) = 0.01745 × 0.01745 = 0.000305.
4. With a question after every gate, the chance that any of the 20 answers is "no" is at most 20 × 0.000305 = 0.0061 by (T2).

Answer: 0.117 if nobody asks, and at most 0.0061 if somebody asks after every gate.
