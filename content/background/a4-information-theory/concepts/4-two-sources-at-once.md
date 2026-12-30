---
title: Two sources at once: what they share
---

So far there was one source. Most real questions involve two things that are related, such as the message that was sent and the message that arrived, or a sensor and the thing it watches. Three more quantities handle this, and one scenario explains all of them. Imagine you live in town A and your friend lives in town B, a few kilometres away, and every evening each of you writes down whether the day was rainy or dry. In each town a day is rainy or dry with even odds, so taken alone your report is a fair yes or no question, and so is your friend's, which means each report has an entropy of one bit per day.

If the two towns had nothing to do with each other, the two reports together would carry two bits a day, one from each of you. But the towns sit under the same clouds, so let's say that on nine days out of ten you and your friend write down the same weather. Then the pair of reports is easier to predict than two separate fair questions, and the doubt about the pair, which we call the joint entropy, is less than two bits. With these numbers it is 1.469 bits.

Now let's say you have already written your own report for today, and you ask yourself how much doubt is left about your friend's report. Before you looked out of your window, his report was a fair question worth one bit. Now that you know your own weather, you would guess that his is the same and be right nine times in ten. What is left is the doubt of a source that says the same thing nine times in ten, and lesson 2 gave that as 0.469 bits. This leftover doubt about one thing once you know another is called the conditional entropy.

The difference between those two numbers is the one that matters most. Your friend's report held one bit of doubt, and knowing your own weather removed all but 0.469 of it, so your report told you 1 minus 0.469, which is 0.531 bits, about his. We call that amount the mutual information between the two reports, because it is the part of one report's information that the other already contains. It works the same in both directions, so his report also tells him 0.531 bits about yours. It also makes the earlier numbers add up: one bit for your report, plus one bit for his, minus the 0.531 bits that would be counted twice, gives the 1.469 bits of the pair.

::: scene window

Two extreme cases make the idea firm. Let's say the two towns always had the same weather. Then your friend's report would add nothing once you had yours, so the conditional entropy would be zero and the mutual information would be the full one bit. Now let's say the towns had nothing to do with each other. Then your report would not help at all, so the conditional entropy would stay at one bit and the mutual information would be zero, and every real case sits between these two.

Two more things complete the picture. Mutual information says nothing about cause, because your weather does not make your friend's weather, and the number only measures how far knowing one cuts the doubt about the other. There is also a rule about what you can do with a report afterwards, called the data processing rule. Let's say you summarise your report or round it off before you use it. Whatever you do to it, it cannot tell you more about your friend's report than the original did, so processing can keep that information or lose it but never add to it. Mutual information is the main quantity for the rest of this page, because a communication line is this same situation: what goes in at one end and what comes out at the other are two things that mostly agree, and the information the line delivers is the mutual information between them.

::: words
joint entropy: The doubt about a pair of things taken together.
conditional entropy: The doubt left about one thing once you know another.
mutual information: The part of one report's information that the other already contains.
data processing rule: Whatever you do to a report afterwards, it cannot tell you more about the other thing than the original did.
:::
