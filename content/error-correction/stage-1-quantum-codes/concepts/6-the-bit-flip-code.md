---
title: One qubit spread over three, and a question about pairs
---

Imagine you have a qubit in some superposition of 0 and 1, and you do not know which one, because the step before handed it to you. You take two fresh qubits in 0 and put them next to it. Then you do a CNOT from your qubit to the second one and another CNOT from your qubit to the third one. A CNOT flips its target when it finds a 1, so where your qubit was 0, the other two stay 0, and where it was 1, the other two are flipped to 1. What you have now is a superposition with two parts. In the first part all three qubits are 0, in the second part all three are 1, and the two parts have the same sizes that the 0 part and the 1 part of your qubit had before.

This is not three copies of your qubit. If it were, each of the three would be in the superposition by itself, and you could take one of them away and use it. Here none of the three has it. If you read one of them, you find a 0 or a 1, the superposition is gone from all three, and you still do not know the sizes. What you wanted to protect now sits in the three together, in the fact that all of them agree and in the sizes of the two parts. We say that the qubit is stored in the three, and people call it the logical qubit, while the three real ones are called the physical qubits.

Now let's say the second qubit has an X error. In the first part of the superposition, 0, 0, 0 becomes 0, 1, 0, and in the second part, 1, 1, 1 becomes 1, 0, 1. You want to find out that it was the second one, and you may not ask any qubit whether it is 0 or 1. So you ask something else. You ask whether the first and the second qubit are the same. In the first part they are 0 and 1, so they differ. In the second part they are 1 and 0, so they differ as well. Both parts give the same answer, so the answer tells you nothing about which part you are in, and the superposition has no reason to choose. It stays as it was, and you have learned something about the error.

One question is not enough, because if the first two differ, either of them could be the wrong one. So you ask a second question, whether the second and the third qubit are the same. Here they differ too. If both questions come back with "differ", the qubit that is in both pairs must be the wrong one, and that is the second. If only the first question says "differ", it is the first qubit, if only the second one does, it is the third qubit, and if both say "same", nothing has been flipped. So the two answers name the qubit, you apply an X gate to it, and all three agree again. The pattern of answers has a name in the textbooks. It is called the syndrome, because it works like the signs from which a doctor concludes what is wrong.

::: story 44
0 word 0 7.4 first part
0 word 0 17 second part
0-0 strings 22 5 8/1.4 | 000 ; 111
0 disc 57 14 9 y 1
0 disc 69.5 14 9 y 2
0 disc 82 14 9 y 3
0 says One qubit is stored in three. In the first part of the superposition all three are 0, and in the second part all three are 1.
1-3 strings#s 22 5 8/1.4 | 010 ; 101
1-1 lit s r 1.2 2.2
1-3 badge 73.4 9.4 X
1 says The second qubit has an X error, so it is flipped in both parts.
2 box#a 57 24 12.5 7.4 b 1 = 2 ?
2 stick 57 18.5 60 24 p
2 stick 69.5 18.5 66.5 24 p
2 card ~63.2 33.6 differ
2 word 0 28.4 same or different?
2-2 lit s y 1.1 1.2 2.1 2.2
2 says You ask whether qubits 1 and 2 are the same. They differ in the first part and they differ in the second part, so the answer does not tell the parts apart.
3 box#b 70.5 24 12.5 7.4 b 2 = 3 ?
3 stick 69.5 18.5 72.5 24 p
3 stick 82 18.5 79 24 p
3 card ~76.8 33.6 differ
3 lit s y 1.2 1.3 2.2 2.3
3 says The second question is about qubits 2 and 3. They differ as well, again in both parts.
4 strings#t 22 5 8/1.4 | 000 ; 111
4 lit t g 1.2 2.2
4 badge 73.4 9.4 X g
4 word 0 40 both differ, so it is qubit 2
4 note Found without looking
4 says Qubit 2 is in both pairs, so it is the wrong one. An X gate on it puts both parts right, and the sizes of the parts were never touched.
cap The two questions never ask for a 0 or a 1. They only ask whether two qubits agree.
:::

You may wonder how a machine asks two qubits whether they are the same without reading them, and for that it uses one more qubit, a helper that starts in 0. You do a CNOT from the first qubit to the helper and then a CNOT from the second qubit to the helper. If both are 0, the helper is never flipped. If both are 1, it is flipped twice and is back at 0. If they differ, it is flipped once and ends in 1. Then you read the helper, and only the helper. A 0 means "same", a 1 means "differ", and since the helper does not know anything else, nothing else comes out. Textbooks call the helper an ancilla, and in a real machine a large share of all the qubits are helpers that do nothing but ask such questions.

What this does not do is protect you from two errors at once. Let's say qubits one and two are both flipped before you ask. Then they still agree with each other, and the third one is the odd one out, so your two answers say that the third qubit is wrong. You flip it, and now all three have been flipped. Every pair agrees, every question says "same", and the 0 part and the 1 part have traded places, so your stored qubit has an X error that nobody will ever notice. This is why the questions have to come often. If each qubit is flipped one time in a thousand between two rounds, two of them are flipped in the same round only about three times in a million.

::: words
stored qubit: The one qubit that is spread over several. Textbooks call it the logical qubit.
physical qubit: One of the real qubits that the stored qubit is spread over.
helper qubit: An extra qubit that collects the answer to a question and is then read. Textbooks call it an ancilla.
check: A question about several qubits whose answer says something about errors and nothing about the stored state.
syndrome: The pattern of answers from all the checks.
round: Asking all the checks once and repairing what they find.
:::
