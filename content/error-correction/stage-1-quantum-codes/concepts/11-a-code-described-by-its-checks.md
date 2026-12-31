---
title: A code described by its checks
---

Imagine you call your friend and want to tell him which code you are using, so that he can build the same one. You could read him the state that stands for a stored 0. For the nine-qubit code that is a superposition of eight strings of nine bits, which you can still read out over the phone. For a code on a hundred qubits you would be reading until the end of your life. In 1996 Daniel Gottesman found a much shorter way to say it, and nearly everybody has used it since. You do not describe the state. You describe the questions, and you say that your states are the ones for which every question is answered with "same".

For the nine-qubit code there are eight questions, and each of them fits into one row of nine letters, one letter for each qubit. A Z means that this qubit is asked about its 0 or 1, an X means that it is asked about its sign, and an I means that it is left out. So Z Z I I I I I I I is the question whether the first two qubits are the same, and X X X X X X I I I is the question whether the first two groups have the same sign. Eight short rows are all your friend needs. Textbooks call such a question a stabilizer, and a code that is written down in this way is a stabilizer code. I will go on calling them checks.

A lot can be read off the rows without any more work. You can count how many qubits are stored. Every check cuts the room for your state in half, because it allows only one of two answers, and half of the room is the room of one qubit less. So nine qubits with eight checks leave room for one qubit, and seven qubits with four checks would leave room for three.

You can also see what an error does to the answers. Write the error as a row of letters too, so a Y error on qubit five is I I I I Y I I I I, and put it under a check. Now go through the places one after the other. If one of the two letters is an I, nothing happens there. If both letters are the same, nothing happens either. If they are two different letters, that place is a clash. Count the clashes. If their number is odd, the error turns the answer of this check around, and if it is even, the answer stays. That is the whole rule, and it works for every code and every error.

::: story 49
0 strings#s 19 0 4.5/.5 | ZZI III III ; IZZ III III ; III ZZI III ; III IZZ III ; III III ZZI ; III III IZZ ; XXX XXX III ; III XXX XXX
0 word 0 .8 check 1
0 word 0 5.8 check 2
0 word 0 10.8 check 3
0 word 0 15.8 check 4
0 word 0 20.8 check 5
0 word 0 25.8 check 6
0 word 0 30.8 check 7
0 word 0 35.8 check 8
0 says The nine-qubit code, written as eight checks. Each row is one question, and each column is one qubit.
1 strings#e 19 43.4 4.5/.5 | III IYI III
1 word 0 44.2 the error
1 says A Y error on qubit 5, written as a row of letters as well.
2 lit s r 3.5 4.5 7.5 8.5
2 lit e y 1.5
2 word 71 44.2 4 clashes
2 says In four checks the letter at qubit 5 is a different one from Y. Each of those places is a clash.
3 card 71 10.6 differ
3 card 71 15.6 differ
3 card 71 30.6 differ
3 card 71 35.6 differ
3 word 71 .8 same
3 word 71 5.8 same
3 word 71 20.8 same
3 word 71 25.8 same
3 says One clash is an odd number, so these four answers turn around. The other checks have no clash and stay as they were.
4 note Qubit 5, both kinds
4 says Checks 3 and 4 name qubit 5 for the X part. Checks 7 and 8 both differ, so the sign of the second group is wrong, and that is the Z part.
cap A clash is a place where the check and the error have two different letters and neither of them is an I.
:::

The same count tells you which questions can be asked together. If two checks have an odd number of clashes between them, then asking one scrambles the answer to the other, and there is no state that gives a certain answer to both. If the number is even, they get along. Take the check on qubits four and five, which has two Zs, and the check on the signs of the first two groups, which has an X at both places. That makes two clashes, which is even, so you can ask both, in any order. When people invent a new code, most of the work goes into choosing checks that all get along in this way.

Finally you can ask which errors stay hidden. An error that has an even number of clashes with every single check changes no answer, so nobody notices it. There are two sorts of these. Some of them are harmless, because the error is itself a check or a few checks multiplied together. A Z on qubit one together with a Z on qubit two is the first row of the list, and your state was chosen so that this row does nothing to it. The others are dangerous. They pass all the checks and are not made of checks, so they do something to the state, and the only thing left that they can change is the stored qubit. In the nine-qubit code an X on each of the qubits one, two and three is such an error, and so is a Z on each of the qubits one, four and seven. Each of them hits three qubits, no dangerous error with fewer letters exists, and that is what it means when we say that the distance is three.

::: words
stabilizer: The name that textbooks use for a check, written as a row of the letters I, X, Y and Z.
stabilizer code: A code that is given by a list of checks. Its states are the ones for which every check says "same".
clash: A place where two rows have different letters and neither of them is an I. An odd number of clashes turns an answer around.
logical operator: A row of letters that passes all the checks and is not made of checks. It changes the stored qubit.
:::
