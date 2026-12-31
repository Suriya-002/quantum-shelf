---
title: Clifford gates, and circuits that an ordinary computer can follow
---

Imagine your friend has a laptop, and he wants to follow what your quantum computer is doing. He keeps a list of numbers for the state of your qubits, and with every qubit you add, his list becomes twice as long. At thirty qubits it has a billion numbers, at fifty qubits it fills the largest computers in the world, and at sixty no computer can hold it, so he gives up. But now let's say your program uses only three gates, which are the H gate, the S gate (a quarter turn around the vertical direction) and the CNOT. Then he does not have to give up at all. He can follow a thousand qubits on the same laptop, and he does it with the rows of letters from the last lesson.

At the start all of your qubits are in 0. He writes that down as one row for each qubit. The row for the first qubit has a Z at the first place and an I everywhere else, and it says that a reading of the first qubit along Z gives 0 for certain. The row for the second qubit has its Z at the second place, and so on. These rows say everything there is to know about the state. Then you do an H gate on the first qubit, so that it goes from 0 to plus. What was certain about it along Z is now certain along X. So he goes to his list, takes the Z at the first place, and writes an X there. That is all the work this gate gives him.

The other two gates are as easy. An S gate turns an X into a Y and leaves a Z alone, because the quarter turn goes around the vertical direction. A CNOT carries letters from one qubit to the other. If a row has an X at the qubit with the dot, it gets an X at the target as well, and if a row has a Z at the target, it gets a Z at the qubit with the dot. So for every gate he changes a letter here and there, and the list keeps its length. For a hundred qubits his list takes about 20,000 bits. The list of numbers that he would have needed without this trick has more entries than there are grains of sand on the earth.

Gates that turn every row of letters into another row of letters are called Clifford gates, and all of them can be put together from these three. In 1998 Gottesman published this way of following a circuit and gave Knill the credit for its main theorem, so it is called the Gottesman-Knill theorem. It says that an ordinary computer can follow any program made of Clifford gates and readings, however many qubits are entangled in it. A perfect pair is made with an H gate and a CNOT, and the nine-qubit code is made with these gates as well. So entanglement alone does not make a quantum computer faster than your friend's laptop.

::: story 39
0 wires 11 7 38 15 6 | qubit 1 ; qubit 2
0 gate 2 1 H
0 cnot 4 1 2
0 word 62 0 his list
0-0 strings 62 4.6 7/1 | ZI ; IZ
0 says Two qubits in 0. His list has a row for each, and each row says that one qubit gives 0 for certain along Z.
1-1 strings#a 62 4.6 7/1 | XI ; IZ
1-1 lit a y 1.1
1-1 stick 26.6 2 26.6 27 y dash
1 says After the H gate the Z of qubit 1 has become an X.
2 strings#b 62 4.6 7/1 | XX ; ZZ
2-2 lit b y 1.2 2.1
2-2 stick 38.6 2 38.6 27 y dash
2 word 62 21.6 a perfect pair
2 says The CNOT copies the X from the dot to the target, and the Z from the target to the dot. These two rows say that the qubits form a perfect pair.
3-3 flaw 3 1 X
3-3 flaw 4.9 1 X
3-3 flaw 4.9 2 X
3 word 0 31 an X error at the dot
3 word 0 35 comes out on both
3 says Errors travel by the same rule. An X error at the dot comes out of the CNOT on both qubits.
4 flaw 3 2 Z
4 flaw 4.9 1 Z
4 flaw 4.9 2 Z
4 word 46 31 a Z error at the target
4 word 46 35 comes out on both
4 says A Z error goes the other way. It comes in at the target and leaves on both qubits.
4 note Letters stay letters
cap H turns Z into X. A CNOT carries an X from the dot to the target and a Z from the target to the dot.
:::

For error correction this is a gift. The codes of this course are built with Clifford gates, the checks are asked with Clifford gates, and X errors and Z errors are letters. So you can test a code with thousands of qubits on a laptop, long before anybody can build it. In 2021 Craig Gidney published a program called Stim that does this very fast. It takes a circuit with 20,000 qubits and eight million gates, prepares itself for 15 seconds, and then plays the whole circuit through about a thousand times per second, each time with other random errors. Most of the curves that you see in papers about error correction come from programs of this kind.

You also know now how an error moves through a circuit, because it moves in the way the letters do. An X error on the qubit with the dot leaves the CNOT as two X errors, which is what happened in lesson 1. A Z error on the target leaves it as two Z errors, so it travels against the direction of the gate. A helper qubit is one end of many CNOTs, so an error on a helper can spread to many qubits of the code. Stage 4 of this course is about keeping that under control.

There has to be a gate that breaks the trick, or quantum computers would be of no use. The best known one is the T gate, which is half of an S gate, an eighth of a turn. It turns an X into an even mix of X and Y, and a mix is not a letter. So your friend needs two rows where he had one, after the second T gate he may need four, and after a few dozen of them he is back where he started and has to give up. With T gates in the program your machine can do everything a quantum computer can do. They are also the gates that codes find hardest to protect, and that is why a later stage is devoted to them.

::: words
S gate: A quarter turn around the vertical direction. It turns an X into a Y and leaves a Z alone.
Clifford gate: A gate that turns every row of letters into another row of letters. All of them can be built from H, S and CNOT.
Gottesman-Knill theorem: An ordinary computer can follow any program that uses only Clifford gates and readings.
T gate: An eighth of a turn around the vertical direction. It is not a Clifford gate, and with it a quantum computer can do everything.
:::
