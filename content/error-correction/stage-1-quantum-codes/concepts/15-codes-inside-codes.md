---
title: Codes inside codes, and the threshold
---

Imagine you use Steane's seven-qubit code, and each of your qubits has an X error once in a thousand rounds. The code fails only if two of the seven have an error in the same round, and that happens about once in 48,000 rounds. That is much better than before, but your colleague has a long program and needs something like one failure in a million million. You could go and look for a larger code. There is also a lazier way, which is to do the same thing again.

You take the seven-qubit code once more, and in place of each of its seven qubits you use a stored qubit that is itself protected by seven real ones. So there are seven blocks with seven qubits in each, forty-nine in all, and together they hold one stored qubit. Now look at it from above. Each block behaves like one qubit, and that qubit has an error once in 48,000 rounds. The upper code fails only if two of its seven blocks fail in the same round, so what it makes out of 48,000 is about one failure in a hundred million. If you do it once more, with 343 real qubits, you are at about one failure in 500 million million rounds, which is better than what your colleague asked for.

It goes so fast because of the way the code fails. There are 21 ways to pick two qubits out of seven, so the chance of a failure is about 21 times the chance that two given qubits both have an error, and that chance is the error rate multiplied by itself. When a small number is multiplied by itself it becomes much smaller, and at every level this happens again to a number that is already smaller. The number of qubits grows by seven each time, and the error rate falls much faster than that.

::: story 49
0 word 0 0 error rate one in a thousand
0 disc 4 9.6 7 y
0 card 44 7.4 1 in 1,000
0 says One bare qubit. In every round it has an error with a chance of one in a thousand.
1 dots .5 16 7 2.8/.55 | y7
1 word 26 15.8 7 qubits
1 card 44 15 1 in 48,000
1 says Seven of them in Steane's code. Two have to fail in the same round before the stored qubit is wrong.
2 dots .5 22.4 14 1.35/.32 | y49
2 word 26 24 49 qubits
2 card 44 23.2 1 in 100 million
2 says Seven blocks like that, used as the seven qubits of another Steane code.
3 dots .5 31.2 35 .5/.16 | y343
3 word 26 33 343 qubits
3 card 44 32.2 1 in 500 million million
3 says One level more. The qubits grow by a factor of seven each time, and the errors become rarer much faster than that.
4 stick 0 41 86.8 41 p dash
4 word 0 43 start at 6 in 100:
4 card 30 42.4 7.6
4 card 44 42.4 12
4 card 56 42.4 30 in 100
4 note Only below the threshold
4 says If the qubits fail 6 times in 100, every level makes it worse. Whether the code helps depends on where you start.
cap Each level multiplies the error rate by itself and by 21, the number of pairs among seven qubits.
:::

It does not always help. Let's say your qubits are bad and have an error in 6 rounds out of 100. Multiply that by itself and by 21 and you get more than 7 in 100, so the code has made things worse. The next level gives 12 in 100, and the one after that 30 in 100. The place where it tips over lies at one in 21, which is a little under 5 in 100. Below that rate every level makes the stored qubit better, and above it every level makes it worse. This tipping point is called the threshold, and it is the most important number in the whole subject. It says that your qubits do not have to be perfect. They have to be good enough, and once they are, you can make the stored qubit as good as you like by using more of them.

In real life the threshold is much lower than 5 in 100. I have left something out so far, which is that the checks themselves are made with gates, and those have errors too. While you ask your questions, new errors come in, a helper can carry an error from one qubit to several, and an answer can be wrong. When all of this is counted, there are hundreds of places where something can go wrong in a round, and the tipping point moves down. Between 1996 and 1998 several people proved independently that a tipping point still exists, Dorit Aharonov and Michael Ben-Or, Alexei Kitaev, and Emanuel Knill together with Raymond Laflamme and Wojciech Zurek. This is the threshold theorem, and without it nobody would be building large quantum computers. For the seven-qubit code used inside itself, a proof from 2005 gives a threshold of at least one error in about 37,000 steps, and tests on ordinary computers suggest that the true number is quite a bit better than that.

Today most groups do not stack small codes inside each other in this way. They use one large code that grows, the surface code of stage 3, whose threshold lies near one error in a hundred. What you have learned here carries over to it. There is a tipping point, below it more qubits make the stored qubit better, and the further below it you are, the fewer qubits you need.

::: words
concatenated code: A code in which every qubit is itself protected by a code, and so on for as many levels as you need.
threshold: The error rate at which a larger code stops helping. Below it every step up makes the stored qubit better.
threshold theorem: The proof that a threshold still exists when the checks and repairs have errors too.
:::
