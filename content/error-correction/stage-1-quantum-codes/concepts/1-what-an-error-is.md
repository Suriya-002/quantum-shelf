---
title: What an error is
---

Imagine you are running a program on a quantum computer, and the program is a list of steps. The first step makes a superposition on your first qubit, the second step links it to the next qubit, and so on, until the last step reads the qubits and gives you the answer. Your colleague wrote the list, and for every step she can tell you which state the qubits are supposed to be in when that step is done. An error is when the qubits are in some other state than the one on her list. Nothing has to be broken for that. Every qubit can still be sitting on the chip and every cable can still be connected, and the machine goes on to the next step without a complaint, because it does not know that anything has happened.

Let's say one qubit was supposed to be in 0 after step three, and it is in 1. That is an error, and it is the one everybody thinks of first, because an ordinary bit can have it as well. If the qubit was supposed to be in 1 and is in 0, that is the same error in the other direction. In both cases 0 and 1 have traded places, and since the X gate is the gate that trades them, we say that the qubit has had an X error. Textbooks also call it a bit flip. It does not matter what caused it. Maybe a gate went wrong, maybe a stray pulse hit the qubit, or maybe the qubit was left alone for too long. If the result is that 0 and 1 have traded places, it is an X error.

A qubit can also have an error that an ordinary bit cannot have. Let's say the qubit was supposed to be in plus, which is an even superposition of 0 and 1, and after the step it is in minus. If you read it along Z you get 0 half of the time and 1 half of the time in both cases, so a reading along Z would never show you the difference. But the next steps of the program do notice it, because an H gate turns plus into 0 and minus into 1. What has changed is the sign between the 0 part and the 1 part, which is called the phase, and the gate that changes this sign is the Z gate, so this one is a Z error, or a phase flip. Both can hit the same qubit together, and that is called a Y error. Lesson 7 is about the Z error, and until then we stay with the X error, because it is easier to picture.

An error does not have to be complete either. The X error trades 0 and 1 entirely, which is half a turn of the arrow on the Bloch sphere. A step can also turn the arrow a little too far, by one degree for example. The qubit is then not in the state on your colleague's list, so this counts as an error too, only a small one, and a reading would still give you the right answer nearly every time. This is why people do not ask whether a gate is right or wrong. They ask how often it is wrong. If somebody tells you that a gate has an error rate of one in a thousand, it means that after a thousand of these gates you should expect about one error.

What makes an error so harmful is that it travels. Imagine the program goes on with a CNOT gate, which flips the second qubit whenever the first qubit is 1. The first qubit should be 0, but it has had an X error, so it is 1. The CNOT does its job perfectly and flips the second qubit, and now both qubits are wrong, although nothing went wrong in this step. Then the second qubit meets a third one in the next CNOT, and the same thing happens again. After some more steps like these, one error has reached many qubits, and at the end you read an answer that has nothing to do with the right one. The machine hands it to you in the same way in which it would have handed you the right one.

::: story 31
0 wires 14 5 71 11 6 | qubit 1 ; qubit 2 ; qubit 3
0 cnot 3 1 2
0 cnot 4.2 2 3
0-0 read 6 1
0-0 read 6 2
0-0 read 6 3
0 says A short program on three qubits. All of them start in 0, then come two CNOT gates, and at the end the qubits are read.
1-1 read 6 1 0
1-1 read 6 2 0
1-1 read 6 3 0
1 says When nothing goes wrong, no CNOT finds a 1, so nothing is flipped and the readings give 0, 0 and 0.
2-4 read 6 1
2-4 read 6 2
2-4 read 6 3
2 flaw 1.8 1 X
2 word ~29.4 9 error
2 says Now qubit 1 has an X error before the first CNOT. It is in 1, and nothing on the machine shows it.
3 flaw 3.6 2 X
3 says The first CNOT finds a 1 on qubit 1, so it flips qubit 2. The gate has done what it should do, and qubit 2 is wrong now too.
4 flaw 4.8 3 X
4 says The second CNOT finds a 1 on qubit 2 and carries the error on to qubit 3.
5 read 6 1 1
5 read 6 2 1
5 read 6 3 1
5 note One error, three wrong
5 says The readings give 1, 1 and 1. There was one error, and every qubit is wrong at the end.
cap Time runs from left to right. The dot of a CNOT sits on the qubit it looks at, and the circle with the cross on the qubit it flips.
:::

So there are two things you want to do about an error. You want to notice it, because nobody tells you that it happened, and you want to undo it before the next gates carry it further. Undoing it is the easy part. If you knew that the third qubit has had an X error, you would apply an X gate to it, and 0 and 1 would trade places once more and be back where they belong. The hard part is to find out that an error happened, on which qubit, and of which kind, and to do that in the middle of the program without damaging the state that the qubits are in. That is what quantum error correction does, and before we get to it, the next three lessons look at where errors come from, why your laptop does not worry about them, and how far a quantum computer gets without any correction.

::: words
error: The qubits are in some other state than the one the program wants at that point.
X error: 0 and 1 have traded places. Textbooks also call it a bit flip.
Z error: The sign between the 0 part and the 1 part has changed. Textbooks also call it a phase flip.
Y error: An X error and a Z error on the same qubit.
error rate: How often a step goes wrong, for example one time in a thousand.
:::
