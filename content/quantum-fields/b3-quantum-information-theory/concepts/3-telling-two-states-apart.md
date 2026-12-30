---
title: Telling two states apart
---

Imagine you ask a chip for one state and it makes a slightly different one, and your manager wants to know how good the chip was. Every claim about the quality of a gate, a memory or a whole machine needs a number for how different, or how alike, two states are. Two such numbers are standard, and each one comes from a game.

The first game gives the trace distance. Imagine a referee hands you one qubit. It is in state A or in state B, each equally likely, and she has told you what A and B are. You may make one reading, any reading you choose, and then you must tell her which state it was. Let's say A and B are opposites, such as 0 and 1. You read along Z and you are right every time. Now let's say A and B are the same state. Your reading tells you nothing and you are right half the time by luck. In between, the further apart the two states are, the more often you can be right. The trace distance is a number from zero to one that records this, where zero means you cannot tell the two states apart at all and one means you can tell them apart every time. Your best chance of being right is one half plus half the trace distance, and because the number is defined with the best possible reading, no cleverer trick can beat it.

For a single qubit the trace distance has a picture, which is half the straight line distance between the two arrow tips on the Bloch sphere. Let's say the referee uses 0 as A and plus as B. One arrow points up and the other points sideways, the straight line between their tips is about 1.41 long on a sphere of radius 1, and so the trace distance is about 0.71. Your best chance of naming the state is one half plus half of 0.71, which comes to about 85 times in 100, and you get it by reading along the direction that runs from one arrow tip to the other.

::: scene referee

The second game gives the fidelity. Take a pure state A and build the test that A passes every time, which for the state 0 is a reading along Z with 0 as the pass. Now you feed state B into that test many times, and the fraction of times B passes is the fidelity between A and B. A fidelity of one means B behaves exactly as A does in the test, and zero means B always fails, so B is the opposite of A. If you feed plus into the test for 0 it passes half the time, so the fidelity between 0 and plus is one half. When a company reports a gate fidelity of 99.9 percent, this is the kind of statement it is making: averaged over the states the gate might be given, the state it produced passes the test for the intended state 999 times in 1,000.

There are two numbers because each is good for a different job. Trace distance has the direct meaning of the first game, and it is the one proofs use. Fidelity is far easier to measure in a laboratory, and it is the one experiments report. The two move together, so high fidelity always goes with small distance, and the maths sections give the formulas that bound each by the other.

Sometimes what you need to compare is two processes and not two states, for example the gate you wanted and the gate you got. A process has to be judged on every input it might meet, so the comparison is a worst case. You play the first game again, but this time you are allowed to choose the input that shows up the difference between the two processes most strongly. One more twist is needed, because the most revealing input may be a qubit that is entangled with a second qubit you keep on the side, and such a pair can expose differences that no single qubit shows. The worst case distance with inputs of that kind allowed is called the diamond norm, and the theorems that say error correction works are stated in this measure.

One rule ties this lesson to the next. No process can make two states easier to tell apart, so after any process at all, noise included, the trace distance between two states is the same as before or smaller. A process can keep the difference between two states or blur it, but it can never sharpen it. This is the quantum form of the data processing rule from page A4, and it is why noise does so much damage, because it makes all states look more alike.

::: words
trace distance: A number from zero to one for how well one reading can tell two states apart. Your best chance of naming the state is one half plus half the trace distance.
fidelity: The fraction of times state B passes the test that state A passes every time.
diamond norm: The worst case distance between two processes, with entangled inputs allowed.
:::
