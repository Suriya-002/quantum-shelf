---
title: Qubits that you stop looking after
---

Imagine nine qubits in a square, three rows with three qubits in each, and a code on them that has four checks. Two of the checks ask about signs. The first one asks whether the first and the second row together hold an even number of minus signs, and the second one asks the same about the second and the third row. The other two ask about 1s in the same way, for the first and the second column, and for the second and the third column. Every one of these checks touches six qubits. To ask such a question with one helper you need six CNOT gates, one after the other, and all the time new errors come in and the helper can carry them around. You would much rather ask about two neighbours at a time.

So let's say you do that. You take the first and the second row, and for each of the three columns you ask the upper and the lower qubit whether they have the same sign. That makes three small questions in place of one big one. For the columns you do the same with 0 and 1, so you ask left and right neighbours whether they are the same. Now there is a problem. A small question about signs and a small question about 0 and 1 share a single qubit in many cases. That is one clash, and by lesson 11 two questions with one clash do not get along. If you ask the first sort, the answers of the second sort become random, and when you then ask the second sort, the first ones become random again. So your questions disturb the state every time, and that sounds like the last thing you want.

Look at what it is that they disturb. Nine qubits with four checks have room for five stored qubits. You only want to store one. So there are four more places in this code where something could be kept, and you keep nothing in them. The small questions disturb these four places and nothing else, because every one of them gets along with the four big checks and with everything that you do to the one qubit you care about. So you decide which of the five you want to keep, and you stop looking after the other four. Whatever happens to them is fine. Textbooks call them gauge qubits, and I call them spare qubits.

Each answer to a small question is random, so by itself it tells you nothing. But take the three small answers for the first two rows together and count how often the answer was "differ". That number is even or odd, and whether it is even or odd is not random at all. It is the answer to the big check. So you get the big answer out of three small questions, each about two neighbours, and you never have to touch six qubits with one helper.

::: story 50
0 disc 8 7 8.6 y 1
0 disc 22 7 8.6 y 2
0 disc 36 7 8.6 y 3
0 disc 8 21 8.6 y 4
0 disc 22 21 8.6 y 5
0 disc 36 21 8.6 y 6
0 disc 8 35 8.6 y 7
0 disc 22 35 8.6 y 8
0 disc 36 35 8.6 y 9
0 word 48 0 checks on the signs:
0 strings#s 48 4.6 3.4/.6 | XXX XXX III ; III XXX XXX
0 word 48 14.6 checks on 0 and 1:
0 strings#t 48 19.2 3.4/.6 | ZZI ZZI ZZI ; IZZ IZZ IZZ
0 says Nine qubits in a square with four checks. Each of them touches six qubits, two full rows or two full columns.
1-2 lit s y 1
1 box 5.6 11.6 4.8 4.8 r
1 box 19.6 11.6 4.8 4.8 r
1 box 33.6 11.6 4.8 4.8 r
1 says In place of the first big check you ask three small questions. Each one compares the signs of an upper and a lower neighbour.
2-2 word 48 30 differ, differ, same
2-2 card 48 34.4 2 times "differ": even
2 says The three answers are random one by one, but whether "differ" comes an even or an odd number of times is not. It is the answer of the big check.
3 box 12.6 4.6 4.8 4.8 b
3 box 12.6 18.6 4.8 4.8 b
3 box 12.6 32.6 4.8 4.8 b
3 says The small questions about 0 and 1 compare left and right neighbours. They do not get along with the red ones and make their answers random again.
4 bar 0 43 86.8/9 | 9 qubits | 1 g 1 ; 4 _ 4 spare ; 4 l 4 checks
4 note Only one is kept
4 says That does no harm. The small questions only disturb the four spare qubits, and the one stored qubit never notices them.
cap Red squares compare signs and blue squares compare 0 and 1. The big checks are put together from small answers.
:::

There is a second advantage. Let's say qubit five has an X error. The two big checks on 0 and 1 tell you that the error is in the second column, and they do not tell you in which row. For an ordinary stabilizer code that would be a problem. Here you flip any qubit you like in the second column, for example the top one. If that was not the right one, there are now two X errors in the same column, and that is one of the things that only touch the spare qubits. So the repair is allowed to be sloppy, and you have less to decide.

This code is called the Bacon-Shor code. It is Shor's nine-qubit code with most of its small checks given up, and Dave Bacon described it in this form in 2006. The general idea, that a code may have parts that nobody looks after, had been worked out a year earlier by David Kribs, Raymond Laflamme and David Poulin, and such codes are called subsystem codes. In 2021 a group at the University of Maryland ran the Bacon-Shor code on 13 trapped ions, nine for the code and four as helpers, and it was one of the first experiments in which every step of handling a stored qubit was done in a way that a single error cannot ruin.

The idea has a price. If you make the square larger, each big answer has to be put together from more and more small ones, and at the same time every row and every column has more qubits in which something can go wrong. So it gets better for a while and then it gets worse again. If each qubit has an X error once in 100 rounds, the best square has seventeen qubits on each side, and a larger one is not better any more. So the Bacon-Shor code has no threshold, and to go further you would have to put it inside another code, as in the last lesson.

::: words
spare qubit: A place in the code where something could be stored, but where nothing is kept and nobody looks after it. Textbooks call it a gauge qubit.
subsystem code: A code that has spare qubits on purpose, so that its checks can be put together from smaller questions.
Bacon-Shor code: A square of qubits whose checks are put together from questions about two neighbours.
:::
