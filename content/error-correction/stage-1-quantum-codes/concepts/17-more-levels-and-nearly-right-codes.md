---
title: More than two levels, and codes that are only nearly right
---

Imagine you look at the qubit on your chip more closely, and you find that it has more than two levels. Above 0 and 1 there is a level 2, and above that a level 3. Most of the time these are a nuisance, because a badly shaped pulse can push the qubit up there by accident. But you could also use them. If you use the three levels 0, 1 and 2 on purpose, you have a qutrit, and with any number of levels it is called a qudit. One qutrit has room for more than one qubit has, so you would need fewer of them for the same job.

The errors change with it. For a qubit an X error trades 0 and 1. For a qutrit it moves every level up by one, so 0 becomes 1, 1 becomes 2, and 2 goes back to 0, and there is a second X error that moves everything up by two. In the same way there are two Z errors, which turn the phases by a third of a turn from one level to the next, or by two thirds. Together with their combinations that makes eight errors in place of three. The checks change as well, but only a little. You no longer ask whether two qutrits are the same or different. You ask what the difference between them is, and the answer is 0, 1 or 2.

Here is a small code that shows what this is good for. Your stored value is 0, 1 or 2, and you spread it over three qutrits. For a stored 0 you make an even superposition of the three strings 000, 111 and 222. For a stored 1 you take 012, 120 and 201, and for a stored 2 you take 021, 102 and 210. Now you give one qutrit to your friend and one to your colleague and keep the last one yourself. Your friend looks at his alone, and he finds 0, 1 or 2 with even odds, whatever you stored. The same is true for each of you, so nobody has learned anything. But any two of you together can find it out, because all you have to do is compare. If your friend has a 1 and your colleague has a 2, the second is larger by one, and in all three strings for a stored 1 the second number is one step above the first, if you let 0 follow after 2. So one of the three can get lost, and the other two still have everything.

::: story 41
0 word 0 0 stored 0
0 strings#a 0 4.6 7/1 | 00 ; 11 ; 22
0-1 strings 16 4.6 7/1 | 0 ; 1 ; 2
0 word 31 0 stored 1
0 strings#b 31 4.6 7/1 | 01 ; 12 ; 20
0-1 strings 47 4.6 7/1 | 2 ; 0 ; 1
0 word 62 0 stored 2
0 strings#c 62 4.6 7/1 | 02 ; 10 ; 21
0-1 strings 78 4.6 7/1 | 1 ; 2 ; 0
0 says The three stored values. Each one is an even superposition of three strings, and the strings are written under each other.
1-1 lit a y 1.1 2.1 3.1
1-1 word 0 31 one alone: 0, 1 or 2 with even odds
1-1 lit b y 1.1 2.1 3.1
1-1 lit c y 1.1 2.1 3.1
1 says Look at the first qutrit alone. In all three cases it is 0, 1 or 2 with even odds, so your friend learns nothing from it.
2 box 16 4.6 7 23 i lost
2 box 47 4.6 7 23 i lost
2 box 78 4.6 7 23 i lost
2 says Now the third qutrit gets lost, and nobody knows what was on it.
3 word 0 31 differ by 0
3 word 31 31 differ by 1
3 word 62 31 differ by 2
3 says Compare the first two. In every string of a stored 0 they are equal, for a stored 1 the second is larger by one, and for a stored 2 it is larger by two.
4 word 0 37.4 After 2 comes 0 again, so from 2 to 0 is a step of one.
4 note Two are enough
4 says The two that are left still hold the stored value, and also every superposition of the three values. One lost qutrit does no harm.
cap One qutrit alone knows nothing, and any two of them know everything.
:::

With qubits you cannot do that with three. The smallest qubit code that survives a loss needs four. This example comes from a paper by Richard Cleve, Daniel Gottesman and Hoi-Kwong Lo from 1999, who used it as a way to share a secret among people who only trust each other in pairs. In 2025 a group at Yale kept a three-level and a four-level system alive with error correction, using microwaves in a small metal box, and both lived about 1.8 times as long as the best uncorrected version in the same device.

The second idea of this lesson is to be less strict. All the codes so far repair every error on their list perfectly, and that is more than you need, because errors that are not on the list happen as well and nobody repairs those. Let's say that your chip has one main problem, which is that its qubits lose energy, so a 1 falls to 0 now and then. A code that repairs any single error perfectly needs five qubits. In 1997 Debbie Leung, Michael Nielsen, Isaac Chuang and Yoshihisa Yamamoto found a code for this one problem that needs only four. A stored 0 is an even superposition of 0000 and 1111, and a stored 1 is an even superposition of 0011 and 1100. If one qubit loses its energy, you can tell which one it was, and you can repair it.

It is not a perfect code, and lesson 10 tells you why. An error must treat a stored 0 and a stored 1 in the same way, and here it does so only nearly. The string 1111 has four qubits that could have lost energy, and 0011 has two. So when you look and find that no energy came out, you learn a little about which string it is likely to have been, and that little piece of knowledge changes the state a tiny bit. Nobody can repair that. But the damage is small. If each qubit loses its energy one time in a hundred, a bare qubit is spoiled by it one time in a hundred, and the stored one only about three times in ten thousand. That is nearly as good as a perfect code would do, and it saves a qubit.

Codes like this are called approximate codes, and there is another reason to like them. In 2009 Bryan Eastin and Emanuel Knill proved that no code which can notice an error on any single qubit lets you do every gate on the stored qubit in the simple way, qubit by qubit, as you saw it for the H gate of Steane's code. Some gate is always missing. If the code only has to be nearly right, this rule becomes softer, and how much you gain by giving up how much is something people are still working out.

::: words
qudit: A quantum system with d levels, where d can be any number. With three levels it is called a qutrit.
approximate code: A code that repairs its errors nearly perfectly, and saves qubits in return.
Eastin-Knill theorem: No code that notices every single-qubit error can do all gates on the stored qubit in the simple way, qubit by qubit.
:::
