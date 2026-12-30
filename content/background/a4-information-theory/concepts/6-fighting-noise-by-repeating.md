---
title: Fighting noise by repeating
---

The oldest way to fight a noisy line is to say everything more than once. Imagine you and your friend are on the bit flip line with a flip chance of one in ten, and you agree that you will send every bit three times, so 0 goes out as 000 and 1 goes out as 111. Your friend looks at each group of three and takes the majority. If one of the three was flipped on the way, the other two outvote it and he reads the bit correctly. He gets a bit wrong only when two or all three of the copies were flipped, which is much rarer than a single flip, so the chance of a wrong bit falls from 100 in a thousand to 28 in a thousand.

::: scene vote

More copies help more. With five copies and a majority vote the chance of a wrong bit is about 9 in a thousand, and with seven copies it is about 3 in a thousand. The extra symbols you add so that errors can be caught are called redundancy, and a rule for adding them is called a code, so what you and your friend are using is the repetition code. You meet redundancy every time something is scanned at a shop, because the last digit of a barcode is an extra digit worked out from the others, and it lets the scanner tell when it has misread.

The price you pay is speed. With three copies the line carries one bit of your message for every three bits you send, and with seven copies it carries one for every seven. The share of the sent bits that is message is called the rate of the code, so here the rates are one third, one fifth and one seventh. If you keep going down this road, every step toward fewer errors is a step toward a slower line, and to make the errors vanish altogether you would have to repeat without end and send nothing.

Until 1948 engineers took that trade for a law of nature. They believed a noisy line can be reliable or it can be fast, and that perfect reliability costs all of the speed. It sounds sensible, but it is wrong, and the reason comes in lesson 7.

The first hint that something better is possible is that repetition is a wasteful kind of redundancy, because it protects each bit separately. A better code protects a group of bits together, so that the extra bits are shared among them. In 1950 Richard Hamming, who also worked at Bell Labs, published a code that sends four message bits as seven by adding three check bits. Each check bit is set so that a certain group of the bits always holds an even number of 1s. Let's say one of the seven bits is flipped on the way to your friend. Then some of those groups come out odd, and the pattern of which ones are odd points to exactly which bit was flipped, so he flips it back. This code repairs one error per block, as sending each bit three times does, but its rate is four sevenths, which is well above one third.

::: words
redundancy: The extra symbols you add so that errors can be caught.
code: A rule for adding redundancy.
repetition code: The code that sends every bit several times, and the receiver takes the majority.
rate: The share of the sent bits that is message.
Hamming code: A code that sends four message bits as seven by adding three check bits, and repairs one error per block.
:::
