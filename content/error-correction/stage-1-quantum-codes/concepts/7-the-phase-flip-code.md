---
title: The error that an ordinary bit does not have
---

Imagine you use the three qubits from the last lesson, and in place of an X error one of them has a Z error, so the sign between its 0 part and its 1 part is turned over. Go through the two parts of your stored qubit. In the first part all three qubits are 0, and a Z gate does nothing to a 0. In the second part all three are 1, and a Z gate puts a minus sign in front of a 1. So the first part stays as it was and the second part gets a minus sign. Now you ask your two questions. The first two qubits are the same, and the last two are the same as well, so every check says that all is well. But a stored plus has turned into a stored minus.

It is worse than doing nothing. A single bare qubit has one place where a Z error can happen, and now there are three, and a Z error on any one of them does the same damage. So the code from the last lesson makes your qubit safer from X errors and about three times more open to Z errors. For a chip that has both, nothing has been won yet. An ordinary computer never meets this problem, because a bit has no sign to turn over, and the people who built its codes never had to think about it.

The way out comes from looking at the two errors in another direction. A Z error does nothing to 0 and 1, but it turns plus into minus and minus into plus. So if you write your states down in terms of plus and minus, a Z error is an ordinary flip between two values. With the X error it is the other way round. It trades 0 and 1, and it does nothing to plus, because plus is an even mix of the two and trading them gives the same thing back. So neither of the two errors is special. Each of them is a flip in one direction and invisible in the other, and the gate that takes you from one direction to the other is the H gate, which turns 0 into plus and 1 into minus.

That gives you the second code almost for free. You spread your qubit over three as before, and then you do an H gate on each of them. The first part of the superposition, which was 0, 0, 0, is now plus, plus, plus, and the second part is minus, minus, minus. Let's say the second qubit has a Z error. Then the first part becomes plus, minus, plus and the second part becomes minus, plus, minus. You ask whether the first two have the same sign, and they do not, in both parts. You ask whether the last two have the same sign, and again they do not. So it was the second one, you apply a Z gate to it, and the three agree again.

::: story 38
0 word 0 7.4 first part
0 word 0 17 second part
0-1 strings 22 5 8/1.4 | 000 ; 111
0 disc 57 14 9 y 1
0 disc 69.5 14 9 y 2
0 disc 82 14 9 y 3
0 says These are the three qubits of the last lesson. The checks ask whether neighbours are the same.
1-1 badge 73.4 9.4 Z
1-1 word 22 24.4 a minus sign appears
1-1 card 57 24 same, same
1 says A Z error on qubit 2 only puts a minus sign in front of the second part. All the numbers still agree, so both checks say "same" and the error stays hidden.
2-2 strings 22 5 8/1.4 | +++ ; −−−
2 word 0 24.4 after an H gate on each
2 says Now do an H gate on every qubit. The first part turns into plus, plus, plus and the second part into minus, minus, minus.
3-4 strings#s 22 5 8/1.4 | +−+ ; −+−
3-3 lit s r 1.2 2.2
3-4 badge 73.4 9.4 Z
3 says This time the Z error on qubit 2 turns a plus into a minus, and a minus into a plus.
4 box 57 24 12.5 7.4 b 1 = 2 ?
4 box 70.5 24 12.5 7.4 b 2 = 3 ?
4 stick 57 18.5 60 24 p
4 stick 69.5 18.5 66.5 24 p
4 stick 69.5 18.5 72.5 24 p
4 stick 82 18.5 79 24 p
4 card ~63.2 33.6 differ
4 card ~76.8 33.6 differ
4 lit s y 1.2 2.2
4 says The checks now ask whether two qubits have the same sign. Both answers are "differ", so it is qubit 2.
5 strings#t 22 5 8/1.4 | +++ ; −−−
5 lit t g 1.2 2.2
5 badge 73.4 9.4 Z g
5 note A turned view
5 says A Z gate on qubit 2 repairs it. It is the same code as before, seen in the other direction.
cap A Z error is invisible between 0 and 1, and it is an ordinary flip between plus and minus.
:::

The machine asks for the sign in much the same way as before, with a helper qubit. The helper starts in plus this time, the CNOTs go from the helper to the two qubits, and at the end the helper gets an H gate and is read. A 0 means that the two signs are the same and a 1 means that they differ. The maths part shows why the arrows have to be turned around.

So now you have one code for each error, and each of them is blind to the other error. If you use the second code on a chip where a qubit is flipped by an X error, then plus, plus, plus stays the same and minus, minus, minus gets a minus sign in front, and no check about signs will see it. The code of this lesson is known as the phase-flip code and the one of the last lesson as the bit-flip code. Neither of them is any use alone on a real machine. But they are the two halves of the first code that is, and the next lesson puts them together.

::: words
bit-flip code: One qubit spread over three so that the parts are 000 and 111. It finds one X error and is blind to Z errors.
phase-flip code: The same code after an H gate on each qubit, so that the parts are + + + and − − −. It finds one Z error and is blind to X errors.
H gate: Turns 0 into plus and 1 into minus, and back again. It also turns an X error into a Z error and the other way round.
:::
