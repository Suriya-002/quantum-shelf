---
title: Monogamy: entanglement cannot be handed around
---

Imagine you and your friend share a perfect pair, and a third person asks to join. She would like her qubit to be entangled with yours as well, as strongly as your friend's is, and she has everything a good laboratory can offer. You let her try every gate and every helper qubit she likes, and all she can ever get is a trade, because whatever link she builds with your qubit is taken from the link you had with your friend. As long as your pair with him is perfect she has nothing at all, and this is called the monogamy of entanglement.

Ordinary links have no such rule. Go back to the two cards with the same letter from lesson 5. The third person looks at your card and writes the same letter on a card of her own, and now all three cards match, and your match with your friend is as good as it was. She could hand out a thousand cards like that. A perfect pair does not allow even one, and lesson 8 has the reason. When two things are linked, each of them has some doubt that the other one can clear up. A perfect pair is in a pure state, so there is no doubt left about it that anything else could clear up, and therefore nothing outside the pair can be linked with it. That holds for her qubit, for the air in the room and for the rest of the world.

Between all and nothing there is a budget. Let's say you count your link with your friend on a scale from zero to one, and your link with the third person on the same scale. (Textbooks use the square of the concurrence from lesson 5.) Then the two numbers together never come to more than one. In the W state of lesson 5 you have 0.44 with each of the two, which makes 0.89 and stays inside the budget. In the GHZ state you have zero with each of them, although your qubit is fully entangled with the two of them taken together, so three people can share a link that shows up in no pair at all. Valerie Coffman, Joydip Kundu and William Wootters found this budget for three qubits in 2000, and in 2006 Tobias Osborne and Frank Verstraete proved it for any number of them. So the more partners your qubit has, the less there is for each.

::: story 64
0 who 38.4 0 10 you
0 who 9 0 10 friend
0 who 67.8 0 10 colleague
0 word ~43.4 16.4 you
0 word ~14 16.4 your friend
0 word ~72.8 16.4 a third person
0-1 stick 20.5 8.4 37 8.4 y thick
0 bar 0 21.4 86.8 | a perfect pair with your friend | 1 y your friend 1
0 says You share a perfect pair with your friend. He has your whole budget, and nothing is left for the third person.
1-1 stick 50 8.4 66.4 8.4 l thick
1 bar 0 32.4 86.8 | the W state | 0.4444 y your friend 0.44 ; 0.4444 l the third 0.44 ; 0.1111 _ -
1 says In a W state each of the two has 0.44 of your budget, and 0.11 of it is not used.
2 bar 0 43.4 86.8 | the GHZ state | 1 k with the two together 1, with each alone 0
2 says In a GHZ state you have no link with either of them alone. The whole budget belongs to the three of you together.
3 stick 20.5 8.4 37 8.4 y thick
3 bar 0 54.4 86.8 | pairs that differ once in 100 in both tests | 0.92 y your friend 0.92 ; 0.08 r -
3 note 0.08 at most for a spy
3 says You test your pairs, and they differ only once in a hundred along Z and once in a hundred along X. Then your friend has at least 0.92 of the budget, and a spy can have 0.08 at most.
cap The full width of each bar is the budget of your qubit, which is 1. The budget is the same however many others want a part of it.
:::

This budget is what makes a secret key safe. Imagine you and your friend want a secret list of bits that nobody else knows, and a spy may have touched your pairs on their way to you. You cannot see her, and it turns out that you do not have to. You pick some of the pairs at random and test them. On half of those you both read along Z and compare your answers on the phone, and on the other half you both read along X and compare again. If your answers match nearly every time in both tests, the pairs are nearly perfect, because only a perfect pair can match every time along both. And when your pairs are nearly perfect, the budget says that next to nothing is left over for anyone else, so whatever the spy is holding is hardly linked with your qubits. You then both read the pairs you have not tested along Z, and your two lists of answers are the key. Artur Ekert proposed in 1991 to make keys out of entangled pairs, and the page on quantum communication goes through the methods.

You need both tests. If you compared only along Z, the spy could have sent you matching cards in the form of qubits, two in 0 or two in 1 each time, and kept a note of which. Your answers would then match every time and she would know them all. The test along X catches her, because qubits like that match along X only half of the time.

The same rule turns up in places where nobody is keeping secrets. In many magnetic materials two electrons next to each other have the lowest energy when they form a perfect pair. But every electron has several neighbours and it cannot be in a perfect pair with all of them, so the material has to settle for a state in which each electron is linked a little with all of those around it. To work out what that state looks like is one of the hard problems of physics.

Monogamy also answers the doubt that lesson 7 left open, how an error correcting code can protect a qubit that nobody can copy. Let's say you spread the state of one qubit over several qubits, and then noise touches them. If the noise has learned nothing about the stored state, then nothing outside has a share in it, so all of it must still be in the qubits you hold. And if it is all there, some gate on those qubits brings it back. So a good code is one that keeps its stored state hidden from the noise, and that is how the error correction pages choose their codes.

::: words
monogamy of entanglement: A qubit that is perfectly entangled with one partner has no entanglement left for anyone else.
secret key: A list of random bits that you and your friend both have and nobody else knows.
:::
