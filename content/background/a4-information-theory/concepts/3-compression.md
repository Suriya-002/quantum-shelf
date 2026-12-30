---
title: Compression: what entropy buys you
---

Entropy would be only a curiosity if all it did was describe doubt. Its first practical use is that it tells you how small a stream of messages can be stored. Go back to the second version of your health check, and imagine your manager asks you to keep every day's lines on disk. A day has 1,440 minutes, so if you write the lines plainly, with one stored bit per line (0 for OK and 1 for FAIL), a day takes 1,440 stored bits. But the lines are so predictable that this is wasteful. You could store only how many OK lines came before each FAIL. Those counts are small numbers, so the file shrinks to about half its size, and nothing is lost, because you can rebuild the full day of lines from them.

The general method is to spend few stored bits on common messages and more on rare ones. Morse code did this in the 1840s: E, the most common letter in English, is a single dot, while Q takes four signals. For a small example, let's say a source sends you four letters, where A comes half the time, B a quarter of the time, and C and D an eighth of the time each. The plain way is to give every letter two stored bits, so A is 00, B is 01, C is 10 and D is 11. A smarter way is to give A the single bit 0, B the pair 10, and C and D the triples 110 and 111. Now the letter you see most is the cheapest one, and over a long run the average falls from 2 stored bits per letter to 1.75.

::: scene letters

The natural next thing to ask is how far this can go, and Shannon answered it with the first of his two great results, the source coding theorem. It says the entropy of the source is the limit. Whatever scheme you use, if the receiver must be able to rebuild every message exactly, you cannot use fewer stored bits per message on average than the entropy, and good schemes can get as close to the entropy as you want. For the four letters the entropy is 1.75 bits, so the smart code is already as good as any code can be. For your health check the entropy is 0.469 bits per line, so a day's 1,440 lines can be squeezed to about 675 stored bits on average, and no further.

This is what happens when you zip a file on your laptop. A text file shrinks a great deal because written language is predictable, for example in English after a q the next letter is almost always u. Shannon's own experiments in 1951 put printed English at roughly one bit of information per letter, although the usual way of storing text spends eight stored bits on each letter. Now let's say you take the zipped file and zip it again. It does not get any smaller, because the first pass already removed the predictability, and what is left behaves the way the first version of your health check does, where every stored bit carries a full bit of information.

A code has to match the source it was built for. Imagine you use the smart code from above on a source whose four letters are in fact equally likely. Now the codes with three bits come up as often as the code with one bit, so the average becomes 2.25 stored bits per letter, which is a quarter of a bit worse than the plain code. The extra stored bits you pay per message because you assumed the wrong source have a name, the relative entropy between the true source and the one you assumed. It is zero only when your assumption is right, so it measures in bits how wrong an assumption is, and it comes back on the quantum page.

One doubt comes up here, which is how photos, music and video are made far smaller than any of this allows. Those methods throw information away on purpose, the parts your eye or ear will not miss, so the original cannot be rebuilt exactly. That is a different trade, and the entropy limit only applies when nothing may be lost.

::: words
compression: Storing messages in fewer bits by spending few stored bits on common messages and more on rare ones.
source coding theorem: Shannon's first result. If every message must be rebuilt exactly, no scheme uses fewer stored bits per message, on average, than the entropy.
relative entropy: The extra stored bits you pay per message because your code assumed the wrong source.
:::
