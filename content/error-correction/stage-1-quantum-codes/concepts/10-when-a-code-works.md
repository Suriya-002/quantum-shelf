---
title: When a code works: two questions, and the distance
---

Imagine your colleague comes to you with a code she has invented. She has picked one state of her qubits for a stored 0 and another one for a stored 1, and she has a list of errors that her code can repair, or so she says. You would like to know whether that is true before anybody builds it. It turns out that you need to ask only two questions about the code. In 1996 several people came close to this, and Emanuel Knill and Raymond Laflamme wrote it down in the form that is used today.

The first question is whether two errors can be confused in a way that matters. Take her stored 0 and let one error from the list happen to it. Then take her stored 1 and let another error from the list happen to that. If the two damaged states look alike, even only a little, then you have a state in your hands that could have come from a 0 or from a 1, and no repair can be right for both. You can see this with the bit-flip code of lesson 6. Flip the first qubit of 0, 0, 0 and you get 1, 0, 0. Flip the last two qubits of 1, 1, 1 and you get 1, 0, 0 as well. So the bit-flip code cannot repair both one flip and two flips. If the list only says "one flip on any qubit", nothing can be confused, and the code passes.

The second question is whether an error gives away what is stored. An error always has a cause outside the qubits, and that cause may learn something from it. Let's say one of your qubits loses its energy to the surroundings. In 1, 1, 1 there is energy to lose, and in 0, 0, 0 there is none. So if some energy comes out, the surroundings know that the stored part was 1, 1, 1. They have read your qubit without asking you, and a reading destroys a superposition, whoever does it. No repair can bring it back, because what the qubit held is already known out there. So every error on the list has to treat a stored 0 and a stored 1 in exactly the same way, which means that it happens equally easily to both.

If the answers to the two questions are good, then a repair exists, and the maths part builds it step by step from the code itself. So you never have to search for one. You check the two questions, and the rest follows.

There is one thing the two questions allow which may surprise you. Two different errors may lead to the same damaged state, as long as the same repair is right for both. You have seen this in the nine-qubit code, where a Z error on qubit seven, eight or nine leaves the same state behind. A code in which this happens is called degenerate. No ordinary code for bits is like that, and it is one of the few places where the quantum case is kinder to you than the ordinary one.

::: story 45
0 scale 6 14 74 0 3 | 0 1 2 3
0 mark 0 5 y 0
0 mark 3 5 l 1
0 word 0 0 distance 3
0 says On the line between a stored 0 and a stored 1, the numbers count how many qubits have been changed. Here it takes three to get across.
1 mark 1 2.4 g one error
1 says One error takes you one step away. A stored 0 is still the nearest proper state, so you know which way to go back.
2 mark 2 2.4 r two errors
2 says After two errors the nearest proper state is the stored 1. You go there, and the stored qubit is wrong without anybody noticing.
3 scale 6 37 74 0 5 | 0 1 2 3 4 5
3 mark 0 5 y 0
3 mark 5 5 l 1
3 word 0 23 distance 5
3 says A better code needs five changes to get across.
4 mark 2 2.4 g two errors
4 note Room for two
4 says Two errors still leave you on the near side, so this code repairs two.
cap Going back to the nearest proper state is right as long as fewer than half of the steps have been taken.
:::

There is a quick way to say how good a code is, and it is called the distance. It is the smallest number of qubits that you have to change to turn a stored 0 into a stored 1, or a stored plus into a stored minus, in such a way that no check notices. Imagine the two stored states at the two ends of a line, and each error on a qubit takes you one step along it. If the distance is three, then after one error you are still nearer to where you came from, so the repair takes you back. After two errors you are nearer to the other end, and the repair takes you to the wrong place. So a code with distance three repairs one error, a code with distance five repairs two, and a code with distance seven repairs three. Shor's nine-qubit code has distance three. The bit-flip code has distance one, because a single Z error changes the stored qubit and no check sees it.

If you only want to notice that something went wrong and you do not need to repair it, the same distance takes you further. With distance three, two errors cannot take you all the way across, so some check will complain. And if you know which qubits are damaged, that is as good as noticing. Photons in a fibre are like this, because when one gets lost, your detector stays silent and you know which one it was. A code with distance three can lose any two of its qubits and still give you back what you stored.

::: words
error-correction conditions: Two damaged states that came from different stored states must not look alike, and an error must treat all stored states in the same way.
degenerate code: A code in which different errors lead to the same damaged state, so that one repair is good for all of them.
distance: The smallest number of qubits you have to change to get from one stored state to another without any check noticing.
erasure: An error at a place that you know, for example a photon that did not arrive.
:::
