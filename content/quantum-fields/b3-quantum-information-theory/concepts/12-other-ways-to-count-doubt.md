---
title: Other ways to count doubt: one guess, two draws
---

Imagine you are back at the station of page A4 with your parcel in one of the eight lockers. This time the attendant answers no questions. She lets you open one locker, once, and if your parcel is not in it, it goes back to the sender. You happen to know that locker 1 is used half of the time and that the other seven share the rest evenly. On page A4 you would have worked out the entropy, and here it comes to 2.4 bits, which is about as much doubt as five lockers that are all equally likely. But for what you have to do today that number misleads you. You open locker 1, and you are right half of the time, as if there were only two lockers.

So how much doubt you have depends on what you are going to do with it. The entropy of page A4 is about questions, averaged over many parcels. When everything hangs on one guess, only the most likely case counts, and the number for that is called the min-entropy. If your best guess is right half of the time the min-entropy is 1 bit, if it is right one time in four it is 2 bits, and if it is right one time in a thousand it is about 10 bits. It is never more than the ordinary entropy, and at this station it is 1 bit where the ordinary entropy says 2.4.

Between the two sits a number that is easy to measure. Let's say your friend has a parcel at the station too, put away by the same people with the same habits, and you ask how often the two parcels end up in the same locker. The chance of that gives you the collision entropy, which is 1.8 bits for these lockers. You do not need to know a single one of the eight chances for it, because you only have to watch pairs of parcels and count how often the two meet. Alfréd Rényi showed in 1961 that all of these numbers belong to one family with a dial on it. At 0 the dial counts how many lockers are in use at all, which is 3 bits for eight lockers. At 1 it gives the entropy of page A4, at 2 the collision entropy, and at the far end the min-entropy. The further you turn it, the more the likely cases count and the smaller the number gets, and only when all lockers are equally likely does the dial make no difference.

::: story 45
0 cols 1 5 50 26/0.5 | 0.5 y 1/2 / 1 ; 0.0714 b - / 2 ; 0.0714 b - / 3 ; 0.0714 b - / 4 ; 0.0714 b - / 5 ; 0.0714 b - / 6 ; 0.0714 b - / 7 ; 0.0714 b - / 8
0 word ~29 22 1/14 each
0 word ~26 37 the eight lockers
0 says Your parcel is in locker 1 half of the time. The other seven lockers share the rest evenly.
1 bar 57 0 29.8/3 | one guess | 1 y 1 bit
1 says You may open one locker. You open the first one and you are right half of the time, as if there were two lockers. That is 1 bit.
2 bar 57 11.4 29.8/3 | two parcels meet | 1.807 l 1.8 bits
2 says Two parcels put away by the same people are in the same locker about 29 times in 100. That counts as 1.8 bits.
3 bar 57 22.8 29.8/3 | yes/no questions | 2.404 g 2.4 bits
3 says If you may ask yes or no questions, as on page A4, you need 2.4 of them on average.
4 bar 57 34.2 29.8/3 | lockers in use | 3 k 3 bits
4 note Four counts
4 says And if you only count how many lockers are in use, the eight of them make 3 bits.
cap The four bars belong to the same eight lockers. The likelier cases count more in the upper bars and less in the lower ones.
:::

Qubits have the same family. A mixed state has two chances of its own, which are the ones you find when you read along its own direction, and you put those two into the same rules. The device from lesson 2 that makes 0 or plus has an entropy of 0.60 bits, a collision entropy of 0.42 bits and a min-entropy of 0.23 bits. The last number belongs to one guess here as well, because it says that no single test is passed by this qubit more often than 85 times in 100.

The collision entropy of a qubit can be measured without knowing its state. You ask your colleague to make the same state twice, and you do one joint reading on the two copies. One of the four answers never comes when the two copies are pure, and the more mixed they are the more often it turns up, so counting that one answer gives you the number. This is how entanglement has been measured inside systems of many atoms. If one half of a system is more mixed than the whole, the two halves must be entangled, because without entanglement a part never holds more doubt than the whole. A group at Harvard showed it this way in 2015 with two copies of a short row of atoms.

The min-entropy is the number behind every secret key. Imagine that after the tests of lesson 10 you and your friend hold a list of 1,000 bits, and you want to know how much of it is safe. Let's say that one time in four the spy has managed to see the whole list, and three times in four she has seen nothing. Her doubt is 750 bits on average, so you might think that 750 safe bits can be made out of the list. But one time in four she knows all of it, and then she also knows whatever you make out of it. The min-entropy takes that into account. Her best guess for the whole list is right one time in four, so it says 2 bits, and that is the warning you need, because a list that is lost one time in four is worth next to nothing as a key. In his thesis of 2005 Renato Renner showed that the min-entropy, worked out for everything the spy holds, qubits included, gives the number of safe bits apart from a small margin. To get them, you and your friend agree in public on a rule that mixes the long list down to a shorter one, and this step is called privacy amplification.

With that the list of tools on this page is complete. The entropy of lesson 2 tells you what happens on average over long runs, and the min-entropy tells you what can happen in a single go. When a run gets very long and you leave out the few cases in which a guess would be unusually lucky, the two come together again, which is why the lessons on compression and capacity could work with the first one alone. The next shelf is error correction, and it takes up the thought at the end of lesson 10, how to spread one qubit over many so that the noise learns nothing about it.

::: words
min-entropy: Doubt counted by one guess. If your best guess is right one time in four, it is 2 bits.
collision entropy: Doubt counted by how often two separate draws agree.
Rényi entropies: The family with a dial that holds the count of the cases, the ordinary entropy, the collision entropy and the min-entropy.
privacy amplification: Mixing a long list that a spy partly knows down to a shorter key that she does not know.
:::
