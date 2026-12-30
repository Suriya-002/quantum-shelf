---
title: Resource theories: what is free and what costs
---

Lesson 5 had a pattern in it that turns out to be general. You and your friend had a set of cheap actions, which were working on your own qubits and talking on the phone. There was something those actions could never create, which was entanglement, and so entanglement became a currency in which you could price tasks. A resource theory is any piece of bookkeeping with this shape. You name the cheap tools, you call whatever they cannot make the resource, and then you ask what every task costs.

An everyday case has the same shape. Imagine you are on a flight with your laptop and no network connection. Whatever your own processor can compute costs you nothing you would bother to count, but anything that needs data from somewhere else costs a download once you land. So you can price every job in downloads, and you call a job hard or easy by that price.

Quantum information uses this bookkeeping three times. The first is the one you have already met, where the free tools are the LOCC moves, the resource is entanglement and prices are in ebits. For example, teleporting one qubit to your friend costs the two of you one perfect pair.

The second is the resource theory of coherence. You fix a set of basic states, such as 0 and 1. The free tools are the operations that never create a superposition out of a state that has none, and superposition itself, which is called coherence in this setting, is the resource. This is the bookkeeping behind interference and sensing, where a superposition that keeps its phase does the work and noise of the phase flip kind destroys it.

The third matters most for building computers. The free tools are the Clifford gates, such as H, S and CNOT, together with qubits prepared and read as 0 or 1. They are free in two senses. Machines with error correction can perform them cheaply, and an ordinary computer can imitate any circuit made only of them, quickly, which is the Gottesman-Knill theorem. So let's say you build a quantum computer that has only these tools. It gives you no speedup at all, however many qubits it has and however entangled they become. The missing ingredient is one more gate, such as the T gate, or else a supply of specially prepared states, called magic states, that do the same job when you feed them into a circuit of Clifford gates. They are the resource, and the quantity is called magic. This is why estimates of what Shor's algorithm needs are quoted as a number of T gates, and why the factories that turn many poor magic states into a few good ones take up a large share of most designs for fault tolerant machines.

::: scene pyramid

All three ask the same questions. They ask how much of the resource a given state holds, whether you can turn one state into another with the free tools alone, and, when you have many copies at hand, how many copies of one you need per copy of the other. The cost and the yield in lesson 5 were that last question asked about entanglement.

A fair doubt is whether free is the right word, and it is not meant literally. Clifford gates still take time and still suffer noise, so free only means cheap next to the resource in a given setting. The value of the bookkeeping is that it shows you where the real cost of a computation sits, and so where engineering effort pays off.

::: words
resource theory: Bookkeeping where you name the cheap tools, call whatever they cannot make the resource, and ask what every task costs.
coherence: Superposition, when it is counted as a resource.
Clifford gates: Gates such as H, S and CNOT. An ordinary computer can quickly imitate any circuit made only of them.
magic states: Specially prepared states that do the job of the missing gate when you feed them into a circuit of Clifford gates.
magic: The resource that Clifford gates cannot make.
:::
