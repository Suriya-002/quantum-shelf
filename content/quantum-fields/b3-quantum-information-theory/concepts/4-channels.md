---
title: Channels: anything that can happen to a qubit
---

On page A4 a channel was the noisy line between you and your friend. Here the word is wider. A quantum channel is any process that takes a state in and hands a state out. When you apply a gate to a qubit, that is a channel. When your qubit waits on a chip while other qubits are busy, that is a channel. When you send a photon down an optical fibre to your friend, that is a channel, and so is a reading whose result nobody looks at. One description covers all of them, and that is what lets the same mathematics describe storage, transmission and computation.

The Bloch sphere gives you the picture. Every gate is a turn of the whole sphere, so every arrow moves, no arrow changes length, and you can undo the turn by turning back. A noisy channel does something a turn cannot do. It shrinks or squashes the ball of states, so arrows get shorter, and shorter arrows mean more mixed states (lesson 1) and higher entropy (lesson 2). Four channels come up again and again, and each one squashes the ball in its own way.

The first is the bit flip channel, which is the bit flip line from page A4 moved to a qubit. Imagine your qubit is sitting on the chip, and now and then, with some fixed chance, something flips it between 0 and 1 (this is the X gate) and nobody tells you. Arrows along X are untouched, because the X gate leaves plus and minus as they are. Every other part of an arrow shrinks, so the ball is squeezed into a long thin shape lying along X.

The second is the phase flip channel, and nothing on page A4 matches it, because an ordinary bit has no phase. Now and then the phase between the 0 part and the 1 part of your qubit is flipped (this is the Z gate). The up and down part of every arrow is untouched, so 0 and 1 survive perfectly, but the sideways part shrinks, so superpositions fade into mixtures and the ball is squeezed into a long thin shape standing along Z. On a real chip, the time T2 measures how fast that sideways part of the arrow fades.

The third is the depolarizing channel, which treats all directions alike. Now and then your qubit's state is thrown away and replaced by the most mixed state, the centre of the ball. Every arrow shrinks by the same factor, so the ball stays round and gets smaller. People who study error correction use it as their standard noise model, because it is the simplest one that damages everything.

The fourth is the amplitude damping channel, which describes energy leaking out. A qubit in 1 holds a little more energy than a qubit in 0, so now and then it gives that energy up and falls to 0. The ball shrinks and at the same time slides toward the 0 pole, so that if you wait long enough every state has become 0. This is the loss that the time T1 measures. It also eats into the sideways part of the arrow, which is why T2 can never be longer than twice T1.

::: scene squeeze

Not every way of moving the points of the ball around is allowed, because every channel has to obey two rules. The first is that after the channel, the chances of the possible answers to any reading still add up to certainty. The second is that no chance ever becomes negative, and this must hold even when your qubit is one half of an entangled pair whose other half sits untouched with your friend.

The second rule sounds too plain to need saying, but it does real work. Let's say someone offers you a machine that mirror flips the Bloch sphere, which means it reverses one of the three directions and leaves the other two alone. On a single qubit it looks harmless, because every state is sent to another valid state. But now you apply it to your half of a perfect entangled pair and work out the odds for readings on the pair, and one of them comes out negative. A negative chance means nothing, so no physical machine can do a mirror flip. The operation is still useful on paper, because lesson 5 turns it into a test for entanglement.

You can write the same channel down in three ways, and each one answers a different question. The first way is a list of what might happen to your qubit, for example "nine times in ten nothing happens, and one time in ten the qubit is flipped". The channel is that list of possible events together with how much each one weighs. This is called the Kraus picture, and it is the one people use to simulate noise on a computer.

The second way is a meeting with something you lose track of. Imagine your qubit bumps into a stray particle or a stray bit of electromagnetic field, which we call the environment. The two interact through an ordinary reversible gate, so at that moment nothing has been lost. Then the environment drifts away where you cannot reach it. From then on your qubit is one half of a linked pair whose other half is gone, and by lesson 1 that makes its state mixed. This is called the Stinespring picture. It tells you that all noise is interaction with something you are not tracking, and it tells you where the lost information went, which is into the environment.

The third way is a fingerprint. Let's say you take a perfect entangled pair, send one half through the channel and keep the other half. The state of the pair afterwards is a complete fingerprint of the channel, because from it you can work out what the channel does to any input at all. This is called the Choi picture, and it turns the job of measuring a process into the job of measuring a state.

Two doubts usually come up here. The first is whether a perfect gate is a channel, and it is. It is the special case where nothing leaks to the environment, which is why you can undo it. The second is whether a reading is a channel, and if nobody looks at the result, it is. Let's say you read a qubit along Z and throw the result away. The up and down part of the arrow is kept and the sideways part is wiped out, which is the phase flip channel at its strongest setting, a flip chance of one half. This is the exact sense in which the environment reads a qubit and destroys its superposition.

Most channels cannot be undone. Once information has leaked into the environment, nothing you do to the qubit alone brings it back. Error correction does not break this rule. It arranges things in advance so that what leaks carries no information about the stored state and only tells you which error happened, and that is the error correction shelf.

::: words
quantum channel: Any process that takes a state in and hands a state out.
bit flip channel: Now and then, with some fixed chance, the qubit is flipped between 0 and 1 and nobody tells you.
phase flip channel: Now and then the phase between the 0 part and the 1 part is flipped, so superpositions fade into mixtures.
depolarizing channel: Now and then the state is thrown away and replaced by the most mixed state. Every arrow shrinks by the same factor.
amplitude damping channel: Energy leaking out. A qubit in 1 now and then gives up its energy and falls to 0.
environment: The stray particle or bit of field that a qubit bumps into and you then lose track of.
Kraus picture: A channel written as a list of what might happen to the qubit and how much each event weighs.
Stinespring picture: A channel written as a meeting with an environment that then drifts out of reach.
Choi picture: A channel written as a fingerprint, the state of an entangled pair after one half went through it.
:::
