---
title: General measurements: readings with more than two answers
---

Imagine the referee of lesson 3 comes back with a harder game. She hands you one qubit that is in 0 or in plus, each equally likely, and you have to name the state, but this time a wrong answer throws you out of the game, while saying that you cannot tell costs you nothing. In lesson 3 your best reading was right 85 times in 100, so it was wrong 15 times in 100, and that is of no use here. You need a reading that is never wrong when it names a state.

An ordinary reading can already do a little of this. Let's say you read along Z. If you get a 1, the state cannot have been 0, because 0 never gives a 1, so it was plus and you are certain. If you get a 0 it could have been either one, so you say that you cannot tell. The 1 comes up only when the state was plus, and then only half of the time, so this way you are certain one time in four. And you can never be certain about 0, because this reading catches one of the two states and is blind to the other.

To do better you need a reading with three answers, which are "it was 0", "it was plus" and "I cannot tell". That sounds impossible at first, because a reading of a qubit along any direction has only two answers. The way around it is a helper. You take a second qubit that you have prepared in 0 yourself, you let a gate act on the two together, and then you read both of them. Two qubits can give four answers, so there is room for three, and since you knew the state of the helper beforehand, everything the answers tell you is about the referee's qubit. With the right gate, two of the answers name the state and are never wrong, and the others mean that you cannot tell. You are then certain 29 times in 100 and you pass 71 times in 100, and it works for 0 as well as for plus. Nobody can do better than that when the two states are equally likely, as Ivanovic, Dieks and Peres worked out in 1987 and 1988.

::: story 52
0 ball 13 15 10.5
0 arrow 0 1 y
0 arrow 1 0 l
0 word ~13 30.4 0 or plus
0 says The referee hands you 0, the yellow arrow, or plus, the blue one. Each comes half of the time.
1 bar 34 0 52.8 | you have to answer every time | 0.8536 g 85 right ; 0.1464 r 15
1 says If you must always answer, your best reading is right 85 times in 100 and wrong 15 times.
2 bar 34 11.6 52.8 | along Z, trusting only the 1 | 0.25 l 25 ; 0.75 _ 75 cannot tell
2 says A 1 along Z can only have come from plus, so 25 times in 100 you are certain that it was plus. The other 75 times you cannot tell.
3 word 34 26 her qubit
3 word 34 33.4 helper in 0
3 stick 52 27.6 78 27.6 p
3 stick 52 35 78 35 p
3 box 58 24.6 10 13.4 k gate
3.1 box 77 24.8 9.8 5.6 p read
3.1 box 77 32.2 9.8 5.6 p read
3 says Now you add a helper qubit that you have prepared in 0 yourself. A gate acts on the two together, and then you read both.
4 bar 34 41.2 52.8 | with the helper | 0.1464 y 15 ; 0.1464 l 15 ; 0.7071 _ 71 cannot tell
4 note Never wrong
4 says It was 0, it was plus, or you cannot tell. Each of the first two comes up about 15 times in 100, together 29 times, and neither is ever wrong.
cap The bars show 100 rounds of the game. Green is right and red is wrong. Yellow is a certain 0, blue is a certain plus, and a dashed piece is a round without an answer.
:::

So the same two states come with two prices, and you choose which one to pay. If you always have to answer, you are wrong 15 times in 100. If you are never allowed to be wrong, you have no answer 71 times in 100. A reading that always answers and is never wrong does not exist, because 0 and plus overlap.

A reading made with a helper is called a general measurement, and textbooks write POVM for it. It is the most general way there is to learn something about a qubit, and the ordinary reading is the special case in which the helper is left out. Every real detector belongs here as well. Imagine a photon may or may not arrive at your detector, and the detector misses one photon in ten. When it clicks you know that there was a photon. When it stays silent there may have been none, or there may have been one that it missed, so its silence is an answer too, with a meaning that no ordinary reading along one direction has.

A helper also lets you look gently. Imagine you want to check on a qubit without wiping out its superposition. You let the helper touch it only a little, so that the gate turns the helper a small way to one side if your qubit is in 0 and a small way to the other side if it is in 1, and then you read the helper and leave your qubit alone. The answer gives you a hint, for example one that is right 6 times in 10 where a guess would be right 5 times in 10, and in return the superposition is hardly damaged. If you want a better hint, the helper has to touch the qubit more strongly and the damage grows with it, because whatever you learn about 0 and 1 is paid for out of the superposition. The reading of a superconducting qubit works like this in many small steps. A microwave signal gathers hint upon hint until the answer is clear, and by then the superposition is gone.

One and the same general measurement can even show you the whole arrow of a state. Let's say you want to find out all three numbers of the arrow. With ordinary readings you need three separate runs, one along X, one along Y and one along Z. With a helper you can build a single reading that has four answers, whose directions are spread evenly around the ball, and when you repeat that one reading on many copies, the four counts give you all three numbers at once.

What a general measurement cannot do is beat the cap from lesson 7. You can build a reading with ten answers or with a thousand, and it still gets at most one bit out of each qubit, because Holevo's bound covers every reading that anybody could build. The extra answers sort what you learn in a different way, for example into certain cases and useless ones, and the amount stays under the same cap.

::: words
general measurement: A reading made with a helper qubit. It can have any number of answers. Textbooks call it a POVM, short for positive operator valued measure.
helper qubit: A second qubit that you prepared yourself, so that whatever its reading tells you is about the other qubit.
gentle reading: A reading that gives only a hint and does little damage to the superposition. Textbooks call it a weak measurement.
:::
