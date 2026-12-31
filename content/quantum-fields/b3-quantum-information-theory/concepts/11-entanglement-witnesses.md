---
title: Entanglement witnesses: proof from a few readings
---

Imagine you have built a device that is supposed to make perfect pairs, and your manager asks you to prove that the pairs are entangled at all. You know one way from lesson 5, which is to find out the whole table of the pair and to apply the mirror flip on paper. But finding out the whole table takes time, because you and your friend have to read along every combination of X, Y and Z, which makes nine kinds of readings, and each of them has to be repeated many times. For two qubits you can live with that. For ten qubits there are 59,049 combinations, and nobody has time for those. So you would like a short test that looks at one or two things and still proves the point.

Here is one that needs two kinds of readings. You and your friend both read along Z on a few hundred pairs, you compare your answers, and you work out a score, which is the share of pairs on which you agreed minus the share on which you differed. If you always agree the score is 1, and if you agree only by luck it is 0. Then you do the same along X on a few hundred fresh pairs, and you add the two scores.

Now ask what a device could reach that makes no entanglement and hands out two separate qubits each time. Let's say it makes both qubits in 0. Then you always agree along Z, but along X each of you gets a random answer, so the scores are 1 and 0. If it makes both in plus it is the other way round. It could also tilt both qubits halfway between 0 and plus, and then each score is one half. The sum is 1 in all three cases, and whatever two states the device chooses, the sum never gets above 1. It does not help to pick a different pair of states at random each time either, because then the sum is an average of numbers that are at most 1.

A perfect pair agrees every time along Z and every time along X, so its sum is 2. Let's say your own device comes out at 1.68. No device that hands out separate qubits can do that, so your pairs are entangled, and you have proved it without knowing the rest of the table. A test of this kind is called an entanglement witness.

::: story 48
0 map 25 22.6 20
0 word ~25 43.8 score along X, to the right
0 word 49 0.6 score along Z, upward
0 says Every device has its place on this map. Its score along X counts to the right and its score along Z counts upward.
1 tip 0 1 y
1 box 53 14 2.6 2.6 y
1 word 57.4 13.8 both in 0
1.1 tip 1 0 l
1.1 box 53 18.8 2.6 2.6 l
1.1 word 57.4 18.6 both in plus
1.2 tip 0.5 0.5 g
1.2 box 53 23.6 2.6 2.6 g
1.2 word 57.4 23.4 both halfway
1 says Here are three devices that hand out two separate qubits, both in 0, both in plus, or both halfway between. The two scores add up to 1 each time.
2 diamond
2 says Whatever separate qubits a device hands out, it lands inside this tilted square or on its edge.
3 tip 1 1 p
3 box 53 9.2 2.6 2.6 p
3 word 57.4 9 a perfect pair
3 says The perfect pair scores 1 along both directions. It lies in the corner at the upper right, well outside.
4 stick 23 0.6 47 24.6 r
4 tip 0.82 0.86 r
4 box 53 28.4 2.6 2.6 r
4 word 57.4 28.2 your device
4 says The witness is the red line along the edge. Your device scores 0.82 and 0.86, which puts it beyond the line, so its pairs are entangled.
5 tip 0.4 0.4 b
5 box 53 33.2 2.6 2.6 b
5 word 57.4 33 a noisy pair
5.1 tip 1 -1 p
5 note Beyond the line
5 says The noisy pair at 0.4 and 0.4 is entangled as well, and this witness says nothing about it. The other perfect pair, in the lower corner, needs a line of its own.
cap The middle of the map is the place of two qubits that agree only by luck. The tilted square holds everything that can be done without entanglement.
:::

You can see how it works on a map. Draw the score along X to the right and the score along Z upward, so that every device has its place on the map. The devices that make no entanglement all lie inside a tilted square in the middle, and the perfect pair lies in the corner at the upper right, outside it. The witness is a straight line drawn along the edge of the tilted square, and whatever lies beyond the line is entangled for sure. For the full table of a pair the map has fifteen directions in place of two, but the picture stays the same. The states without entanglement fill a region without dents, because mixing two of them gives a state on the straight line between them, and any point outside a region without dents can be cut off from it with one straight cut.

A witness speaks up for one side only. A result beyond the line proves entanglement, and a result on the near side proves nothing. A noisy pair can be entangled and still stay inside the tilted square, and there are perfect pairs that fail this test altogether, for example the one whose answers are always equal along X and always opposite along Z. Its scores are 1 and minus 1, which makes 0, because this witness was built to look for another pair. That pair needs a witness of its own. For every entangled state there is some witness that catches it, which Michał, Paweł and Ryszard Horodecki proved in 1996, but no single witness catches them all. The name comes from a paper by Barbara Terhal in 2000.

With many qubits the same idea is what makes large claims possible. The usual witness there asks how often your state passes the test for the GHZ state of lesson 5. If even one qubit stands apart from the rest, or one group of qubits from another, the state passes at most half of the time. So a laboratory whose state passes more than half of the time has shown that all of its qubits are entangled in one piece, and it needs far fewer kinds of readings for this than the whole table would take. In 2025 a team at IBM reported a state of 120 qubits that passed with 0.56.

::: words
entanglement witness: A short test with a limit that separate qubits can never get past. A result beyond the limit proves entanglement, and any other result proves nothing.
score: The share of pairs on which two answers agree minus the share on which they differ.
:::
