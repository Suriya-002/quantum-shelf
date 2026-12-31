---
title: Two ordinary codes in one: CSS codes
---

Imagine you find a shelf full of books about ordinary codes, nearly fifty years of work by very clever people, and not a word about qubits in any of them. You would like to use what is in there, so that you do not have to start from nothing. In 1996 Andrew Steane in Oxford and, on their own, Robert Calderbank and Peter Shor in the United States found out how. You take one ordinary code from the shelf to look after the X errors and another one to look after the Z errors, and the two together are a quantum code. It is called a CSS code, after the first letters of the three names.

Take the code from page A4 that Richard Hamming found, the one with the three circles. It has seven bits, each at its own place in the picture, and each circle holds four of them. A string of seven bits is allowed if every circle holds an even number of 1s. If one bit is flipped, the circles that it lies in become odd, and since each of the seven places lies in a different set of circles, the odd circles tell you which bit it was.

Now put a qubit at each of the seven places. An X error flips a qubit between 0 and 1, exactly as an ordinary flip does, so you can ask the same three questions. For each circle you ask whether the number of 1s in it is even. You do not ask which of the four qubits are 1, only whether their number is even, so you learn nothing about the state. That takes care of the X errors. For the Z errors you ask the same three questions once more in the other direction, so for each circle you ask whether the number of minus signs in it is even. Three questions of the first sort and three of the second sort make six checks on seven qubits, so one qubit is stored. This is Steane's code.

There is one thing you have to make sure of before you may use an ordinary code in this way. The questions of the first sort have to get along with the questions of the second sort. A circle that asks about 0 and 1 and a circle that asks about signs clash at every place that they share, so by lesson 11 the number of shared places has to be even. Here each circle holds four qubits, and two different circles share two of them. So the number is four for a circle with itself and two for a circle with another one, and both are even. With most pairs of ordinary codes this does not work out, and then you have to look for another pair.

::: story 53
0 venn#v 2 0 .85
0 qubit c1 4
0 qubit m1 6
0 qubit m2 5
0 qubit m3 3
0 qubit m4 7
0 qubit c2 2
0 qubit c3 1
0 says Seven qubits at the seven places of Hamming's code. Every circle holds four of them.
1-2 fault m2 X
1 says Qubit 5 has an X error.
2-2 lit v r 1 3
2-2 word 61 6 number of 1s:
2-2 word 61 10 odd in two
2 says You ask each circle whether its number of 1s is even. Two circles say no. Only qubit 5 lies in exactly these two, so you flip it back.
3 fault m3 Z
3 says Next, qubit 3 has a Z error. It changes no 0 and no 1, so these three questions would not see it.
4 lit v r 2 3
4 word 61 6 number of −:
4 word 61 10 odd in two
4 says You ask the same circles about their minus signs. The two lower circles say no, and only qubit 3 lies in exactly these two.
4 note The same circles, twice
cap A dashed frame marks a circle whose answer is "odd".
:::

A Y error is both at once, and you find it twice. The first three answers name the qubit for its X part and the last three answers name it for its Z part, and you repair the two parts without having to know that they belong to the same error. It also means that an X error on one qubit and a Z error on some other qubit can be repaired in the same round, although that makes two errors. Two X errors in one round are too many for this code, because then the odd circles name a third qubit that has done nothing.

The nine-qubit code belongs to this family as well. Six of its checks have only Zs in them and two have only Xs, so it is made of two ordinary codes too, only they are two different ones. What sets Steane's code apart is that both halves are the same three circles. If you do an H gate on every one of the seven qubits, questions about 1s turn into questions about minus signs and the other way round, so the list of checks stays the same as a whole, and the stored qubit gets an H gate. In the same way, a CNOT between each qubit of one block of seven and its partner in a second block makes a CNOT between the two stored qubits. No qubit ever touches another qubit of its own block, so one error cannot turn into two in the same block. That is what makes this code popular with people who want to compute with the stored qubits and not only keep them.

::: words
CSS code: A quantum code made of two ordinary codes, one with checks of Zs for the X errors and one with checks of Xs for the Z errors. The letters stand for Calderbank, Shor and Steane.
Steane's code: One stored qubit in seven, with the three circles of Hamming's code used for both kinds of errors. It repairs any single error.
transversal gate: A gate on stored qubits that is done qubit by qubit, so that one error cannot spread inside a block.
:::
