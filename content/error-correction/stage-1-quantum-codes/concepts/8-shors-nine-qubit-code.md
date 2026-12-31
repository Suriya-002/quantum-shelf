---
title: Shor's nine-qubit code
---

Imagine you have your two codes lying in front of you. The phase-flip code protects against Z errors and is blind to X errors, and the bit-flip code protects against X errors and is blind to Z errors. In 1995 Peter Shor had the idea to use one inside the other. You start with the phase-flip code, so your qubit is spread over three qubits, and Z errors are taken care of. Those three are still open to X errors. So you take each of the three and protect it with a bit-flip code of its own, which means that you spread each of them over three more. Now you have three groups with three qubits in each, nine in all, and they hold one stored qubit.

Go through the errors one by one and see what happens. Let's say qubit five has an X error. It sits in the middle of the second group, and inside a group the bit-flip code is at work. So you ask in each group whether the first two qubits are the same and whether the last two are the same. That makes six questions, two for each group. The first and the third group answer "same" everywhere. In the second group both answers are "differ", so it is the middle one of that group, which is qubit five, and you flip it back. You never had to read a qubit of the code, and you never learned anything about the stored state.

Now let's say qubit eight has a Z error. All six questions come back with "same", as you know from the last lesson, because a Z error changes no 0 and no 1. But it changes the sign of its group. Each group has a sign of its own, because it was made from one of the three qubits of the phase-flip code, which was in plus or in minus, and a Z error on any qubit of the group turns that sign over. So you ask two more questions, whether the first and the second group have the same sign, and whether the second and the third group have the same sign. The first answer is "same" and the second one is "differ", so it must be the third group. That is where qubit eight is.

At this point you know the group and you do not know the qubit, and the pleasant surprise is that you do not need to know it. A Z error on qubit seven, on qubit eight or on qubit nine does the same thing in every case, which is to turn over the sign of the third group. So whichever of the three had the error, you put a Z gate on qubit seven, the sign turns back, and everything is as it was. This is something that no ordinary code can do. In an ordinary code two different errors always leave two different damages. Here three different errors leave exactly the same one, and one repair is good for all three.

::: story 45
0 disc 6 10 8 y 1
0 disc 15 10 8 y 2
0 disc 24 10 8 y 3
0 disc 34.4 10 8 y 4
0 disc 43.4 10 8 y 5
0 disc 52.4 10 8 y 6
0 disc 62.8 10 8 y 7
0 disc 71.8 10 8 y 8
0 disc 80.8 10 8 y 9
0 word ~15 0 group 1
0 word ~43.4 0 group 2
0 word ~71.8 0 group 3
0 says Nine qubits in three groups hold one stored qubit. Inside a group sits the bit-flip code, and the three groups together form the phase-flip code.
1-2 badge 47 6.4 X
1 says Qubit 5 has an X error.
2-2 box 7 18 7 6 b =
2-2 box 16 18 7 6 b =
2-2 box 35.4 18 7 6 r ≠
2-2 box 44.4 18 7 6 r ≠
2-2 box 63.8 18 7 6 b =
2-2 box 72.8 18 7 6 b =
2-2 word 0 27 Are neighbours in a group the same?
2-2 word 0 32 Both differ in group 2, so it is qubit 5.
2 says Six checks ask whether neighbours in a group are the same. In group 2 both say "differ", so the middle one is wrong, and you flip it back.
3 badge 75.4 6.4 Z
3 says Next, qubit 8 has a Z error. All six checks inside the groups say "same", because no 0 and no 1 has changed.
4 box 11 18 36.4 6 b same sign
4 box 39.4 26 36.4 6 r not the same sign
4 word 0 35.4 group 1 with 2
4 word 39.4 35.4 group 2 with 3
4 says Two more checks compare the signs of the groups. Groups 1 and 2 agree, groups 2 and 3 do not, so it is group 3.
5 badge 66.4 6.4 Z g
5 word 0 41 One Z gate anywhere in group 3 is enough.
5 note Repaired
5 says A Z gate on qubit 7 turns the sign of the group back. You never find out that it was qubit 8, and you do not need to.
cap Eight checks in all, six inside the groups and two between them.
:::

That leaves the Y error, which is an X error and a Z error on the same qubit. Let's say it hits qubit two. The six questions inside the groups see the X part and name qubit two, and the two questions between the groups see the Z part and name the first group. You repair the two parts separately, without ever noticing that they belong together. So this one code finds any single error of any kind on any of its nine qubits, and it was the first code that could do that.

If two of the nine qubits have an error in the same round, it can go wrong. Two X errors in the same group fool the vote in that group, and two Z errors in different groups fool the comparison of the signs. With an error rate of one in a thousand for each kind, that happens to the X errors about nine times in a million rounds and to the Z errors about twenty-seven times in a million. So the stored qubit lives much longer than a bare one, and it costs nine qubits, plus the helpers that ask the eight questions. Later codes do better than that, but all of them use the two ideas that you have seen here, which are to spread the qubit and to ask only about what several qubits have in common.

::: words
Shor's code: One stored qubit in three groups of three. It finds and repairs any single error on any of the nine qubits.
sign of a group: Whether the group as a whole is in its plus state or in its minus state. A Z error on any qubit of the group turns it over.
:::
