---
title: NISQ: how far a noisy machine gets
---

Imagine your colleague gives you a program with a thousand gates, and you want to know whether the machine can run it. You look up the error rate of its gates and find that two gates in a thousand go wrong. That sounds good, because a gate that is right 998 times in 1,000 is a gate you can trust. But your program does not use one gate. It uses a thousand of them, one after the other, and for a clean run every single one has to be right. With two errors in a thousand gates on average, most runs will have at least one error in them, and if you work it out, only about 14 runs in 100 come through clean.

You can see how this goes if you change the length of the program and leave the machine alone. With 50 gates, 90 runs in 100 are clean. With 100 gates it is 82, and with 500 gates it is 37. With 1,000 gates you have the 14 from before, and with 5,000 gates fewer than one run in 20,000 is clean. So there is no point at which the machine suddenly stops working. The clean runs become fewer and fewer with every gate you add, and at some length there are none left to speak of.

::: story 35
0 grid 0 4.6 20 3.6/.75 | g100
0 word 0 0 100 runs of your program
0 says Each tile is one run of the program, and green means that it had no error. Two gates in a thousand go wrong.
1-1 grid 0 4.6 20 3.6/.75 | g90 r10
1-1 card 0 28.6 50 gates: 90 clean runs
1 says With 50 gates in the program, about 10 runs in 100 have an error somewhere.
2-2 grid 0 4.6 20 3.6/.75 | g82 r18
2-2 card 0 28.6 100 gates: 82 clean runs
2 says Twice as many gates give nearly twice as many bad runs.
3-3 grid 0 4.6 20 3.6/.75 | g37 r63
3-3 card 0 28.6 500 gates: 37 clean runs
3 says With 500 gates more than half of the runs are spoiled.
4-4 grid 0 4.6 20 3.6/.75 | g14 r86
4-4 card 0 28.6 1,000 gates: 14 clean runs
4 says With 1,000 gates you have to pick 14 good runs out of 100, and the machine does not tell you which ones they are.
5 grid 0 4.6 20 3.6/.75 | r100
5 card 0 28.6 5,000 gates: none
5 note Too long for this machine
5 says With 5,000 gates fewer than one run in 20,000 is clean.
cap The machine is the same in every picture. Only the program gets longer.
:::

A machine like this is still of some use, because you can run the program many times. Let's say the right answer comes out of every clean run, and a run with an error gives you some random answer. Then you do a thousand runs and count, and as long as the clean runs are a fair share of them, the right answer shows up more often than any other. There are also tricks to estimate what the result would have been without the noise. You measure how the result changes when you make the noise stronger on purpose, for example, and then you follow the line back to zero noise. This is called error mitigation. It makes a machine more useful, but it does not stop errors from happening, and it needs more and more runs as the program grows. When one run in 20,000 is clean, no counting helps you.

In 2018 the physicist John Preskill gave this stage a name that everybody has used since then. He called it NISQ, which stands for noisy intermediate-scale quantum. Noisy means that the gates have errors and nothing corrects them. Intermediate-scale means that the machine has somewhere between fifty and a few hundred qubits, so an ordinary computer can no longer follow everything it does, but it is still far too small to correct its own errors. Most of what people did with quantum computers up to now belongs to this stage.

The trouble is that the programs which people are most looking forward to are long. Breaking the RSA codes that protect much of the internet, or working out how a large molecule holds together, takes billions of gates. For a program with a billion gates to come through clean half of the time, only seven gates in ten billion may go wrong. In 2026 the large machines make about one to three errors in a thousand two-qubit gates. So you would need gates that are more than a million times better, and nobody knows how to build them. The gates do get better every few years, but by a factor of two or ten and not by a factor of a million.

There is another way, and it does not ask for perfect gates. You take many noisy qubits and use them together as one good qubit, and while the program runs you keep finding and undoing the errors. The first people who worked out how much this costs got numbers that nobody could build. In 2019 the estimate for breaking an RSA key of the usual size was twenty million noisy qubits, and in 2025 Craig Gidney at Google brought it down to less than a million, working for less than a week, with gates that make one error in a thousand. That error rate exists already. What is missing is a machine with that many qubits, all of them that good, which finds and undoes its errors all the time while the program runs.

::: words
clean run: A run of a program in which no gate had an error.
NISQ: Noisy intermediate-scale quantum. The stage with fifty to a few hundred qubits, errors in the gates and no correction.
error mitigation: Estimating the result without noise from many noisy runs. It does not stop the errors from happening.
error correction: Using many noisy qubits as one good qubit, and finding and undoing the errors while the program runs.
:::
