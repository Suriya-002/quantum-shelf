---
title: Purification: every mixed state is half of a pair
---

Imagine your colleague has two devices on her bench, and each of them can hand you a qubit. The first one picks at random. Nine times in ten it makes a qubit in 0 and one time in ten it makes a qubit in 1, and it tells nobody which. The second one picks nothing. It makes the same entangled pair every time, the one from lesson 5 whose two Z readings come out as 00 nine times in ten and as 11 one time in ten, and then it hands you one qubit of the pair and locks the other one in a box. She gives you a qubit without saying which device it came from, and you have to find out. So you try a reading along Z, then one along X, and then every direction you can think of, on as many qubits as she will give you, and you get nowhere, because both devices give the same chances for every reading there is.

That is strange when you think about what the two devices do. In the first one something was decided and kept from you, namely whether this run made a 0 or a 1, and your doubt is doubt about that decision. In the second one nothing was decided. The pair is in one state that is known exactly, and your doubt comes only from the box being out of your reach. So a qubit can look mixed for two entirely different reasons, and nothing you do to the qubit tells you which of the two it was.

::: story 46
0 card ~20 0 device 1
0 card ~66 0 device 2
0 grid 8.1 8 10 2.1/.3 | y9 b1
0 word ~20 14.6 0 or 1, picked at random
0 pair 56 7.6 20 linked
0-3 box 70 5.4 10.4 7 k box
0 word ~66 14.6 half of an entangled pair
0 says Two devices stand on the bench. The first one picks 0 or 1 at random. The second one makes an entangled pair and locks one qubit of it in a box.
1-1 word ~43.4 21 you read along Z
1-1 cols 9 28 22 12 | 0.9 y 0.9 / 0 ; 0.1 b 0.1 / 1
1-1 cols 55 28 22 12 | 0.9 y 0.9 / 0 ; 0.1 b 0.1 / 1
1 says You read along Z. Whichever device the qubit came from, you get a 0 nine times in ten.
2-2 word ~43.4 21 you read along X
2-2 cols 9 28 22 12 | 0.5 l 0.5 / plus ; 0.5 g 0.5 / minus
2-2 cols 55 28 22 12 | 0.5 l 0.5 / plus ; 0.5 g 0.5 / minus
2 says You read along X, and both devices give plus and minus with even odds.
3-3 word ~43.4 21 you read halfway between the two
3-3 cols 9 28 22 12 | 0.783 y 0.78 / first ; 0.217 b 0.22 / second
3-3 cols 55 28 22 12 | 0.783 y 0.78 / first ; 0.217 b 0.22 / second
3 says You try a direction halfway between Z and X. The chances are different now, and they are still the same for both devices.
4 word ~43.4 21 with the box open
4 cols 9 28 22 12 | 0.9 y 0.9 / 0 ; 0.1 b 0.1 / 1
4 cols 55 28 22 12 | 0.9 y 0.9 / 00 ; 0.1 b 0.1 / 11
4 note One state, two stories
4 says Only when the box is opened do you see the difference. The second device has made one and the same pair all along, and the partner always shows what your qubit shows.
cap On the left your doubt is about a choice that was made and kept from you. On the right it is there because the other half of the pair is out of reach.
:::

What works for this qubit works for every mixed state. Whatever mixed state she hands you, you can always suppose that it is one half of a pair with a partner in some box, and that the pair as a whole is in a pure state. Such a pair is called a purification of your state, because with the partner added the whole is pure again. Often the partner is real. Let's say your qubit has been sitting on a chip for a while, and the stray light around it has picked up a little of its state, as in lesson 4. Then the light is the partner, and what your qubit has lost has gone over into the light. And when nobody knows of a partner you can still write one down on paper, which is worth doing because a pure state is easier to work with than a mixed one.

The partner for a given state is not hard to find. Let's say her device makes 0 or plus with even odds, which is the device from lesson 2. Its state has a direction of its own, the one its arrow points along, halfway between 0 and plus, and a reading along that direction gives its two answers with the chances 0.854 and 0.146. Now you take a partner qubit and tie the two together, so that the first answer goes with a 0 on the partner and the second answer goes with a 1, with both cases in one superposition that has those same two chances. That pair is pure, and if you cover up the partner, what is left on your side is the state her device makes.

The same idea read backwards tells you what any pure pair looks like. Imagine you and your friend share a pair in a pure state, and when you both read along Z all four answers turn up, 00, 01, 10 and 11, each with a chance of its own, so that you can see no order in them. There is always one direction for you and one for him that clears this up. When you read along yours and he reads along his, only two things ever happen, because either you both get your first answer or you both get your second one. So the whole pair comes down to two directions and one short list with two chances in it. This is called the Schmidt form of the pair, after Erhard Schmidt, a mathematician who found the pattern in 1907 in a problem about integral equations, long before anybody spoke of qubits.

That short list holds all there is to know about the entanglement. If the two chances are 1 and 0, only one thing ever happens and the pair is two separate qubits. If they are one half each, it is a perfect pair. In between you count the doubt in the list the way lesson 2 does, so a list of 0.9 and 0.1 gives 0.469 bits, and that is the number of ebits from lesson 5. The list also explains something that lesson 5 only stated, which is that your friend finds the same entropy on his side as you find on yours. He has to, because the two of you read it off the same list.

The partner in the box can do one more thing, and it surprises most people when they first see it. Let's say your colleague opens the box of the second device and reads the partner along Z. Then your qubit is in 0 or in 1, and she knows which. But she could also read the partner along X, and then your qubit is in neither of them. It ends up in one of two tilted states, each half of the time, and again she knows which. So by choosing her reading she chooses the list of states that your qubit is picked from, although she never touches your qubit. Erwin Schrödinger worked out in 1936 that every list that fits your state can be called up from the other side with the right reading, and this is called steering. She cannot use it to send you a message, because until she phones you and tells you her answer, all your chances are what they were before. But it does explain a fact from lesson 1, that a mixed state keeps no record of the states it was mixed from, since the same pair can be turned into any of those lists.

::: words
purification: A pair in a pure state that has your mixed state as one of its halves.
partner: The other half of a purification. It may be real, such as stray light, or it may exist on paper only.
Schmidt form: Any pure pair, seen along the right two directions, comes down to two matching answers and one short list of chances.
steering: Choosing, by the reading of the partner, which list of states the other qubit is picked from.
:::
