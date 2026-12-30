---
title: Entropy, the average doubt of a source
---

In lesson 1 your friend sent you one text, and we measured that one text. Real systems send messages all day long, so the number we care about is the average over a long run. Imagine you look after a server at work, and the server has a health check that prints one line every minute, either OK or FAIL. Anything that keeps producing messages like this is called a source, and we will look at three versions of this one.

In the first version, let's say the server is so unstable that OK and FAIL are equally likely every minute, and one minute tells you nothing about the next. Before each line arrives you have a fair yes or no question in your head, and the line answers it, so every line carries one bit.

In the second version the server is healthy most of the time, so the line says OK nine minutes out of ten. Now the two kinds of line are worth different amounts. When OK arrives you expected it, so it takes away very little doubt, and the maths section works it out as 0.152 bits, a small fraction of one question. When FAIL arrives you are surprised, and it carries 3.322 bits, which is more than three questions' worth. So the rarer a message is, the more information it carries. But the FAIL line comes only one time in ten, so over a long run the average is pulled down by all the OK lines you expected, and it comes to 0.469 bits per line, less than half of what the first version gives you.

::: scene health

In the third version the line always says OK. You have no doubt before a line arrives and you learn nothing from it, so every line carries zero bits, because a source that can never surprise you has nothing to tell you.

That long run average, the information per message, is what we call the entropy of the source, and we measure it in bits per message. A source that is hard to predict has high entropy and a source that is easy to predict has low entropy. For your health check, which has two possible messages, the entropy goes from zero when one message is certain up to one bit when the two are equally likely, and the even split is where it is highest. The same holds when there are more possible messages: the entropy is highest when all of them are equally likely, and any lean toward some of them brings it down.

Two things about this word can trip you up. The first is that entropy is an average, so it says nothing about any single line. One FAIL still carries its 3.322 bits, and the 0.469 is only what the lines come to, per line, over thousands of lines. The second is the word itself, which you may know from heat and physics, where people describe it as disorder. The two are the same family of idea and the formulas have the same shape, because both count how many possibilities are still open, but on this page it only ever means doubt, measured in bits.

::: words
source: Anything that keeps producing messages, such as a health check that prints OK or FAIL every minute.
entropy: The information per message, averaged over a long run. It is measured in bits per message.
:::
