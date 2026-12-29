---
title: What information is, and the bit
---

Imagine you have a parcel waiting for you at the station. The station has eight lockers and your parcel is in one of the eight, but nobody has told you which one, so as far as you can tell it is equally likely to be in any of them. You are in doubt (textbooks call it uncertainty), so you text your friend who sent you the parcel, and he texts you back the number of the locker. Now your doubt is gone, and whatever takes your doubt away like that is what we call information. To say how much information his text carried, see what you would have had to do without it. For example, in this scenario, let's say the station has an attendant and you ask her, but she only answers yes or no. If you go along the wall and ask her "is it this one?" at every locker, you could need as many as seven questions, so the smart way is to ask questions that cut the remaining lockers in half each time. First you ask her whether it is in the top row and she says yes, so four lockers are left. Then you ask whether it is in the left half of that row and she says no, so two are left, and a third question, whether it is the left one of those two, settles it. So with three questions you can find the parcel whichever locker it is in, and nobody can promise to do it in fewer. That means your friend's text saved you three questions, and that is why we say his text carried three bits of information.

::: scene lockers

When you asked the attendant each of those questions, you did not know which way she would answer, because yes and no were equally likely. We use the answer to a question of that kind as the unit and call it a bit, so one bit is what you learn from one yes or no question whose two answers were equally likely before you asked. The words equally likely matter. Let's say you ask her "is the parcel somewhere in this station?". You already know she will say yes, so her answer takes away almost none of your doubt and it is worth far less than a bit. A question earns a full bit only when you could not have said in advance which way it would go.

Measuring information this way has some consequences that feel strange at first, because the everyday meaning of the word gets in the way. Let's say your friend sends you the same text a second time. You already know the locker number, so the second text takes away no doubt and carries no information, even though it is word for word the same as the first one. In the same way, imagine your friend had written you a long email about the parcel that repeats things you already know. That email carries nothing, while a single character that settles a question you could not have guessed carries a good deal. So information has nothing to do with how long a message is or how important it sounds, and it depends only on how much the receiver did not know.

The number of questions also grows very slowly. Each good question cuts what is left in half, so if the station had sixteen lockers in place of eight, you would need only one more question, four in place of three. With 1,024 lockers you would need only ten questions, and with 1,048,576 lockers, which is about a million, you would need only twenty.

You have met the word bit before as the 0 or 1 inside a computer, and the two meanings are connected. Imagine one memory cell in your laptop that can hold a 0 or a 1. That cell has room for the answer to one yes or no question, so it can hold up to one bit of information, but whether it holds that much depends on your doubt. Let's say you already know the cell holds 0. When you read it you learn nothing, although it still takes up one cell. So there is the bit as a unit of storage and the bit as a unit of information, and a stored bit carries a full bit of information only when its two values were equally likely. This gap between the two is the whole reason files can be made smaller, and lesson 3 comes back to it.

::: words
doubt: Not knowing which locker holds your parcel. Textbooks call it uncertainty.
information: Whatever takes your doubt away.
bit: What you learn from one yes or no question whose two answers were equally likely.
:::
