---
title: The oldest fix, and the three walls a qubit puts up
---

Imagine you have to send one bit to your friend, a yes or a no, over a line that now and then turns a 0 into a 1 or a 1 into a 0. You cannot make the line any better. What you can do is send the bit three times, so for a yes you send 1, 1, 1. Let's say the second one is flipped on the way, and your friend receives 1, 0, 1. He does not know what you sent, but he sees two 1s and one 0, and since a flip is rare, it is far more likely that one bit was flipped than that two were. So he takes the majority, writes down 1, and he is right. He would only be wrong if two or three of the three bits had been flipped, and if one bit in a hundred is flipped, that happens only about three times in ten thousand.

That is the oldest fix there is, and lesson 6 of page A4 takes it much further. It is worth looking at what your friend did, because it has three parts. First you made copies of the bit. Then he looked at all the copies. And then he decided which of them was wrong, which he could do because every bit he received was either right or completely wrong. So you would like to do the same thing with a qubit. You would make three copies of it, wait, look at the three, and let the majority decide. Each of the three parts runs into a wall.

The first wall is the copying. Let's say a qubit is handed to you by the previous step of the program, and you do not know its state. You cannot build a machine that makes a second qubit in the same state, whatever you try. Lesson 7 of page B3 explains why. If such a machine could copy 0 and could copy 1, then it would turn a superposition of the two into an entangled pair, and an entangled pair is not two copies. So you cannot start with three copies of the state you want to protect.

The second wall is the looking. Let's pretend for a moment that you had the three copies. To find out which one is wrong you would have to read them, and a reading makes a qubit choose between 0 and 1. The superposition would be gone from all three, and with it the thing that you wanted to protect. Your friend can look at a bit as often as he likes and it stays the same, and with a qubit you get one look and it is over.

The third wall is that an error on a qubit does not have to be complete. A bit is right or it is flipped, and there is nothing in between, so your friend could say which one is wrong. The arrow of a qubit can be off by one degree or by ten degrees or by any other amount, and in any direction. All three of your qubits would be a little off all the time, each in its own way, so there would be no majority of good ones. On top of that there is the phase error from lesson 1, which has no counterpart in a bit at all, so a vote on 0 and 1 would not even notice it.

::: story 45
0 word 0 0 a bit
0-0 strings 0 5 9/1.2 | 111
0 says You send a bit three times, 1, 1 and 1.
1-1 strings#s 0 5 9/1.2 | 101
1-1 lit s r 1.2
1 word 0 16.5 one is flipped
1 says One of the three is flipped on the way. Your friend sees two 1s and one 0.
2 strings 0 5 9/1.2 | 111
2 word 0 20.5 the majority says 1
2 says He goes with the majority, and the flipped bit is found and put right.
3 stick 41.4 1 41.4 44 p dash
3 word 46 0 a qubit
3 box 46 5 38.8 10.4 r no copies
3 says Now the same with a qubit. The first wall is that nobody can copy a qubit in an unknown state.
4 box 46 18 38.8 10.4 r no looking
4 says The second wall is that a reading turns a superposition into a 0 or a 1, so you may not look at your qubits.
5 box 46 31 38.8 10.4 r errors of any size
5 says The third wall is that a qubit can be off by a little, in any direction, so there is no clear right and wrong to vote on.
cap The vote needs copies, a look at each of them, and errors that are either there or not. A qubit offers none of the three.
:::

In the middle of the nineties many physicists thought that these walls were the end of the story. In 1996 Serge Haroche and Jean-Michel Raimond, who knew better than most people how hard it is to keep a quantum state alive in a laboratory, published an article with the question in its title, whether quantum computing was a dream or a nightmare, and they leaned toward the nightmare. By then the way out had already been found. In 1995 Peter Shor published a code that protects one qubit with nine, and it goes around all three walls.

The way around the first wall is to spread the state over several qubits, which is not the same as copying it. The way around the second is to ask a question whose answer tells you something about the error and nothing about the state. The third wall goes down by itself as soon as you ask such a question, which is the most surprising part of the whole subject. The next four lessons take these one at a time.

::: words
majority vote: Send a bit three times and believe the value that comes out at least twice.
no copying: No machine can make a second qubit in the same unknown state. Textbooks call it the no-cloning theorem.
:::
