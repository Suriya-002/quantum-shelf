---
title: The entropy of a quantum state
---

On page A4 we measured doubt in bits and called it entropy. Now your colleague hands you a qubit, and we want the doubt in its state. There is a catch straight away. Even a pure state gives random answers to most readings, and that randomness must not be counted, because in a pure state nothing is unknown. If we did count it, plus would have an entropy of one bit when you read along Z and zero when you read along X, and a quantity that depends on how you choose to look cannot be a measure of the state.

The way out is to let you choose the best reading, the one whose answer is as predictable as it can be, and to count only the doubt that is left then. That leftover doubt is the entropy of the state. It is called the von Neumann entropy, after John von Neumann, who defined it in 1927, two decades before Shannon's paper.

Three cases show how it works. Let's say she hands you a qubit in a pure state such as plus. Your best reading is along X, its answer is certain, and no doubt is left, so the entropy is zero, and the same is true for every pure state. Now let's say the qubit comes from her second device, the one that hands out 0 or 1 with even odds. The best you can do is read along Z, which is a fair yes or no question, so the entropy is one bit, and no single qubit can have more than that, because a reading has only two answers. Last, let's say she changes the device so that it hands out 0 nine times in ten and 1 one time in ten. When you read along Z you are looking at the same thing as your health check from page A4 that said OK nine times in ten, so the entropy is 0.469 bits.

So far this is the old entropy under a new name. Something new happens when the states being mixed are not opposites. Let's say she builds a device that hands out 0 or plus, chosen with even odds. The device's own choice is a fair yes or no question, so the device holds one full bit, and you would expect the qubit to carry one bit of doubt as well. It carries only 0.601 bits. The reason is that 0 and plus overlap, which means no reading can sort them cleanly, because a qubit prepared as plus answers 0 half the time when you ask it "0 or 1?". Two states that you cannot fully tell apart cannot hold a full bit of difference between them.

The Bloch sphere shows where the number comes from. The arrow for 0 points up and the arrow for plus points sideways, and when you mix the two evenly you get the point halfway between the two arrow tips. That point is inside the sphere, about 0.71 of the way from the centre to the surface. The centre would mean one full bit and the surface would mean zero, so a point in between holds an amount in between, which here is 0.601 bits. For a single qubit this is a general rule, because the entropy depends only on the length of the arrow. An arrow of full length means zero entropy, no arrow means one bit, and the direction of the arrow makes no difference.

::: scene halfway

This has a strange consequence. Her device knew one bit and the qubit holds 0.601 bits, so the rest of what the device knew cannot be read out of the qubit by anyone, with any reading. Lesson 7 turns this into a hard limit on communication.

Three more quantities are built from this entropy, and each one is the quantum twin of something on page A4. The first is mutual information, the amount two systems share, which for you and your friend in the two towns was 0.531 bits. The bookkeeping is unchanged: you take the entropy of one, add the entropy of the other and subtract the entropy of the pair, using the quantum entropy throughout. What is new is how it behaves. Go back to the perfect entangled pair that you and your colleague share. Each half has one bit of entropy and the pair has zero, so the mutual information is two bits, while two ordinary bits can share at most one.

The second is relative entropy, the cost of a wrong assumption. On page A4 it was the extra stored bits you paid for building a code with the wrong source in mind. Here the story is told with a device. Let's say you believe her device makes one state, and in fact it makes another. Every reading you take gives you a little evidence that you are wrong, and the relative entropy says how fast that evidence piles up. If it is large you find out within a few readings, and if it is zero the two states are the same, so no number of readings will show a difference.

The third is a rule and not a quantity, and it is called strong subadditivity. It is about any three systems, and in plain words it says that what one system shares with two others taken together is at least what it shares with one of them alone, so looking at more cannot leave you knowing less. For ordinary information that is easy to prove. For quantum systems it was conjectured in 1968 and proved only in 1973, by Elliott Lieb and Mary Beth Ruskai, and a large share of the proofs in this subject lean on it.

One fact from this lesson breaks a rule you would never have thought to question. The perfect entangled pair you share with your colleague has zero entropy as a whole, while each half alone has one full bit. With ordinary information that cannot happen, because a whole document is never more certain than one of its pages, but with qubits the whole can be fully known while each half, taken alone, is fully unknown.

::: words
von Neumann entropy: The doubt left in a state when you choose the best reading, the one whose answer is as predictable as it can be.
overlap: Two states overlap when no reading can sort them cleanly.
mutual information: The amount two systems share. Take the entropy of one, add the entropy of the other and subtract the entropy of the pair.
relative entropy: How fast the evidence piles up that a device makes a different state from the one you assumed.
strong subadditivity: What one system shares with two others taken together is at least what it shares with one of them alone.
:::
