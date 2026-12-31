---
title: Why errors happen
---

Imagine you have a single qubit on a chip at the bottom of a cooler, and you have two wishes for it. The first wish is that nobody touches it, so that its state stays the way it is. The second wish is that you can do gates on it and read it, and for that you have to be able to reach it. The two wishes work against each other, because every wire that lets you reach the qubit is also a way for other things to reach it. If you cut all the wires, the qubit would be safe and you could do nothing with it. So you lay the wires, and from then on errors are only a matter of how often.

The first place where they come from is the gate itself. On this chip a gate is a short microwave pulse, and the pulse turns the arrow of the qubit on the Bloch sphere. How far it turns depends on how strong the pulse is and how long it lasts. Let's say you want half a turn, which is 180 degrees, and you set the strength this morning. By the afternoon the electronics have warmed up a little, the pulse has become a tiny bit stronger, and the arrow goes to 181 degrees. That is one degree too far, and a reading would almost never show it. But the next pulse adds another degree in the same direction, and so does the one after it, so after ninety pulses the arrow is a quarter of a turn away from where you think it is. This is why your colleague measures and resets all the pulses again and again, and even so they are never exact.

Then there is waiting. A qubit in 1 holds a little more energy than a qubit in 0, and sooner or later it gives that energy away to something around it and falls to 0. Nobody did anything to it. On good chips in 2026 this takes a few tenths of a thousandth of a second on average, which sounds short, but a gate is several thousand times shorter, so you get a good number of gates done before it happens. The qubits that have nothing to do while others are busy are waiting as well, and they lose their energy at the same speed.

Waiting damages the phase too, and for that no energy has to be lost. The arrow of a qubit in a superposition runs around the vertical direction all the time, at a speed that belongs to this qubit, and your control program keeps track of it, so that it knows at every moment where the arrow points. Now let's say some stray electric or magnetic field near the qubit changes a little, and the arrow runs a tiny bit faster for a while. Your program does not know that. It keeps counting at the old speed, so after some time the arrow points somewhere else than your program believes, and that is a phase error.

The neighbours cause errors as well. While you send a pulse to qubit five, qubit six sits right next to it and feels a small part of that pulse, so it turns a little although nobody wanted it to. The larger the chip and the closer the qubits, the harder this is to avoid. And then the reading at the end can be wrong. Your qubit is in 1, the signal that comes out of the cooler is weak and noisy, and the electronics decide that it looks more like a 0. On many machines this happens more often than an error in a gate.

::: story 47
0 disc 43.4 22.5 12 y qubit
0 says One qubit on a chip. It is safe as long as nothing can reach it, but then you cannot use it either.
1 stick 22 7 38.2 19.2 p
1 box 0 2 22 10 l your pulse
1 word 1 12.8 a degree too far
1 says You reach it with pulses, and a pulse is never exact. This one turns the arrow one degree too far.
2 stick 37.4 22.5 22 22.5 p dash
2 box 0 17.5 22 10 r energy
2 word 1 28.3 1 falls to 0
2 says While it waits, a qubit in 1 gives its energy away to its surroundings and falls to 0.
3 stick 22 38 38.2 25.8 p
3 box 0 33 22 10 g stray fields
3 word 1 43.8 the phase drifts
3 says Small fields nearby make its arrow run a little faster or slower than your program believes, so the phase drifts away.
4 stick 64.8 7 48.6 19.2 p
4 box 64.8 2 22 10 l neighbours
4 word 65.8 12.8 part of a pulse
4 says A pulse for the qubit next door is felt here as well, and turns the arrow a little.
5 stick 49.4 22.5 64.8 22.5 p
5 box 64.8 17.5 22 10 y the reading
5 word 65.8 28.3 taken for a 0
5 says The signal of a reading is weak, so now and then a 1 is taken for a 0.
6 stick 64.8 38 48.6 25.8 p
6 box 64.8 33 22 10 k a particle
6 word 65.8 43.8 all at once
6 says Rarely, a particle from outside goes through the chip and disturbs all of its qubits together.
cap Six ways to an error. The first five are at work all the time, and the last one is rare.
:::

The last cause is rare and hits everything at once. High-energy particles come down from space all day long, and some more come from tiny traces of radioactive material in the building. Most of them pass by, but now and then one goes through the chip and leaves some energy in it, and for a short while all the qubits on the chip lose their states much faster than usual. A group at Google watched this happen on one of its chips and published it in 2022. Newer chips are built so that such a hit does less damage, although it still does some.

If you go through this list again, you can see two sorts of errors in it. Some push the arrow in the same direction every time, like the pulse that is one degree too strong, and these add up. Others come at random, like the lost energy, and you can only say how likely they are. Better chips make all of them rarer, and the machines of today are far better than those of ten years ago. But nobody expects them to reach zero, because the qubit can only be used as long as something can reach it.

::: words
pulse: A short burst of microwaves that turns the arrow of a qubit. It is how a gate is done on a superconducting chip.
energy loss: A qubit in 1 gives its energy away and falls to 0. The average time until then is called T1.
phase drift: The arrow of a superposition runs faster or slower than the control program believes, so the phase is wrong after a while.
crosstalk: A pulse meant for one qubit is also felt by its neighbours.
readout error: The reading reports a 0 for a qubit that was in 1, or the other way round.
:::
