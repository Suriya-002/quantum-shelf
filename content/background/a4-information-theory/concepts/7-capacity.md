---
title: Capacity: the speed limit of a line
---

Shannon's second great result is the noisy channel coding theorem. It says that every noisy line has a number attached to it, called its capacity, which is measured in bits of message per bit sent. The theorem has two halves. If you send at any rate below the capacity, there are codes that make the chance of an error as small as you want, and the rate does not have to drop any further to get there. If you send at a rate above the capacity, no code at all can make the errors rare. So the capacity is a sharp wall between what is possible on that line and what is not.

The capacity is the largest mutual information the line can deliver between what you send and what your friend receives, where you are free to choose how often you use each input. On the bit flip line the best choice is to use 0 and 1 equally often, so with a flip chance of one in ten the capacity is the 0.531 from lesson 5. Compare that with what you and your friend managed by repeating. Sending every bit seven times runs at a rate of one seventh, about 0.14, and still gets 3 bits in a thousand wrong. Shannon's theorem says the same line can carry a little over half a bit of message for every bit sent, which is almost four times as fast, with errors as rare as you care to demand.

A few more values show how capacity behaves. If the flip chance is one in a hundred, the capacity is 0.919, so only about 8 percent of what you send has to be redundancy. If the flip chance is eleven in a hundred, the capacity is one half. If the flip chance is one half, the capacity is zero, which is the dead line from lesson 5. For the erasure line the capacity is the share of bits that survive, so it is 0.75 when a quarter of them are lost.

The way to make errors rare without slowing toward zero is to stop protecting bits one at a time and to protect long blocks. Imagine you send your friend a block of a thousand bits on the line that flips one bit in ten. Neither of you can say which bits will be flipped, but both of you can be nearly sure how many, which is close to a hundred. The longer the block, the more closely the noise keeps to its average, so although every single bit is unreliable, the noise on a long block is predictable in bulk. A good code picks the blocks you are allowed to send, called codewords, so that they are very different from one another, different enough that about a hundred flips cannot turn one codeword into something that looks more like another. Your friend then picks the codeword closest to what arrived, and he is almost always right. The capacity is the answer to a counting question, which is how many codewords you can choose while keeping them that far apart.

::: scene clouds

Shannon proved that such codes exist without showing how to build one, and for decades the codes people could build fell well short of the limit. Codes that come close were found, or found again, from the 1990s on. They are called turbo codes, LDPC codes (low density parity check codes) and polar codes, and today they run in mobile phones, in Wi-Fi and in deep space probes, within a small margin of the capacity.

There is a reason this whole page comes before anything quantum. Every idea here has a quantum twin, and quantum error correction is the same fight against noise under harder rules. Entropy becomes the entropy of a quantum state, the noisy line becomes the quantum channel, and capacity splits into several capacities. Two rules of the game also change. A qubit cannot be copied, so you and your friend cannot use the repetition code the way it is written above, and a qubit cannot be read without being disturbed, so your friend cannot look at a block and take a vote. The quantum page starts from there.

::: words
capacity: The number attached to a noisy line. Below it, codes can make errors as rare as you want, and above it no code can. It is measured in bits of message per bit sent.
noisy channel coding theorem: Shannon's second result, which says every noisy line has a capacity.
codewords: The blocks a code allows you to send.
:::
