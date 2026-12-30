---
title: Noisy lines
---

Every way of sending or storing bits makes errors. A radio link picks up interference, and a scratched disc is misread. Information theory puts all of these under one word. Imagine you are sending bits to your friend. Whatever carries them from you to him is called a channel, which means anything that takes a symbol in and hands a symbol out, where what comes out is not always what went in. On this page we call it a line for short. One table describes a line completely: for each thing you could put in, it gives the chance of each thing that could come out.

Two lines are enough to learn the subject. The first is the bit flip line. You send your friend a 0 or a 1, and with some fixed chance the line flips it into the other value without telling either of you. Let's say the flip chance is one in ten. Your friend gets a stream of bits and he knows that about a tenth of them are wrong, but he does not know which tenth, and that is the whole difficulty. If he knew which bits were wrong, he could flip them back and everything would be repaired.

The second is the erasure line. Here a bit is lost now and then, and your friend sees a blank in its place, the way a packet sometimes never arrives over the internet. Nothing wrong ever reaches him, and he knows exactly where the holes are, which makes erasures much easier to live with than flips. This point returns in error correction, where knowing the place of an error is worth a great deal.

::: scene pipes

To see how much information a noisy line delivers, use lesson 4. What you send and what your friend receives are two things that mostly agree, which is the situation of the two towns. On the bit flip line with a flip chance of one in ten, what he receives matches what you sent nine times in ten, and those are the towns' numbers again. If you use 0 and 1 equally often, each bit you put in holds one bit of information, your friend is left with 0.469 bits of doubt about it, and so 0.531 bits get through for every bit you send. The erasure line is easier to count. If one bit in four is lost, three quarters of the information arrives, which is 0.75 bits for every bit you send.

Be careful about what the 0.531 means. It does not mean your friend can pick 53 bits out of every 100 and trust them. Every bit he receives is still wrong with a chance of one in ten, so he cannot trust any single one. The 0.531 is an amount of information spread thinly across all the bits he receives, and turning it into bits he can rely on takes more work, which is what the last two lessons are about.

Two special cases are worth a moment. Let's say the flip chance is one half. Then what your friend receives has nothing to do with what you sent, and nothing gets through at all. Now let's say the line flips every single bit. That is not a bad line, because your friend can flip them all back and have a perfect one. So the worst line is the one at one half, where what arrives tells him nothing about what you sent.

::: words
channel: Anything that takes a symbol in and hands a symbol out, where what comes out is not always what went in. This page calls it a line.
bit flip line: A line that, with some fixed chance, flips a bit into the other value without telling anyone.
erasure line: A line that loses a bit now and then and leaves a blank in its place, so the receiver knows where the holes are.
:::
