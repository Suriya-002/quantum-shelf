---
title: Noisy lines: the bit flip line, the erasure line, and their capacities
tools: 6
---

This part puts numbers on lesson 5 and on the first half of lesson 7. It writes a line down as a table of chances, works out how much information gets through the bit flip line and through the erasure line, and finds the best way of using each of them, which is the line's capacity. It needs only the first six tools, and its formulas are numbered on from the thirty-seven of parts 1 to 3.

## Step 1 · A line is a table of chances

Imagine you are sending bits to your friend, as in lesson 5. Whatever carries them is a line, and one table describes a line completely. For each thing you can put in, the table gives the chance of each thing that can come out. Here is the table of the bit flip line, where f stands for the chance that a bit is flipped on the way.

| | Arrives as 0 | Arrives as 1 |
|---|---|---|
| You send 0 | 1 − f | f |
| You send 1 | f | 1 − f |

And here is the table of the erasure line, where e stands for the chance that a bit is lost and your friend sees a blank in its place.

| | Arrives as 0 | Arrives as a blank | Arrives as 1 |
|---|---|---|---|
| You send 0 | 1 − e | e | 0 |
| You send 1 | 0 | e | 1 − e |

Each row describes what can happen to one input, and one of those things does happen, so by rule 1a each row adds up to 1. For the line of lesson 5 that flips one bit in ten, f = 0.1 and the rows read 0.9 and 0.1. For the line that loses one bit in four, e = 0.25 and the rows read 0.75, 0.25 and 0.

In the words of Tool 5, the numbers in a line's table are chances of what arrives given what you sent. The table does not say how often you send a 0 and how often a 1. That is your choice, and the next steps show that it matters.

## Step 2 · From what you send to the table of pairs

Call what you send A and what arrives B, and let's say you send a 1 with chance a, so you send a 0 with chance 1 − a. By (T5), the chance of each pair is the chance of what you send times the line's chance of what arrives. For the bit flip line that gives this table.

| | Arrives as 0 | Arrives as 1 | What you send, alone |
|---|---|---|---|
| You send 0 | (1 − a) × (1 − f) | (1 − a) × f | 1 − a |
| You send 1 | a × f | a × (1 − f) | a |

By rule 5b, the chance that a 1 arrives is the sum of the second column. Call that chance b.

> b = a × (1 − f) + (1 − a) × f ……… (38)

Check it on the line that flips one bit in ten, with 0 and 1 sent equally often. Then a = 0.5 and f = 0.1, and the four cells are 0.5 × 0.9 = 0.45, 0.5 × 0.1 = 0.05, 0.05 and 0.45. That is the table of the two towns from Step 1 of part 2, as lesson 5 said, and (38) gives b = 0.5 × 0.9 + 0.5 × 0.1 = 0.45 + 0.05 = 0.5.

## Step 3 · What gets through the bit flip line

What your friend wants to know is how much the bits that arrive tell him about the bits you sent. That is the mutual information of part 2, and (17) gives it as H(B) − H(B given A).

1. Start with H(B given A), by (13). Given that you sent a 0, what arrives is a 1 with chance f and a 0 with chance 1 − f. That is a source with two messages, and its entropy is formula (9). From here on this page writes h(f) for formula (9) with the chance f. Swapping the two chances only swaps the two terms of formula (9), so h(f) and h(1 − f) are always the same number, and the table in Step 6 of part 1 can be read both ways. It gives h(0.1) = h(0.9) = 0.469, and h(0.5) = 1.
2. Given that you sent a 1, what arrives has the same two chances the other way round, so the doubt is h(f) again.
3. Both rows leave h(f). By (13) the average is (1 − a) × h(f) + a × h(f), which is h(f) whatever a is. So H(B given A) is the doubt that the line itself puts in, and it does not depend on how you use the line.
4. Now H(B). A 1 arrives with the chance b of (38) and a 0 with chance 1 − b, so H(B) = h(b).

> I(A ; B) on the bit flip line = h(b) − h(f) ……… (39)

With even inputs on the line that flips one bit in ten, b = 0.5, and (39) gives h(0.5) − h(0.1) = 1 − 0.469 = 0.531 bits for every bit you send, the number of lesson 5.

Now let's say you send a 1 nine times in ten on the same line, so a = 0.9.

1. By (38), b = 0.9 × 0.9 + 0.1 × 0.1 = 0.81 + 0.01 = 0.82.
2. h(0.82) by formula (9). For 0.82: 1 ÷ 0.82 = 1.21951, and log₂ 1.21951 = 0.08619 ÷ 0.30103 = 0.286. For 0.18: 1 ÷ 0.18 = 5.55556, and log₂ 5.55556 = 0.74473 ÷ 0.30103 = 2.474.
3. h(0.82) = 0.82 × 0.286 + 0.18 × 2.474 = 0.2345 + 0.4453 = 0.680.
4. By (39), I(A ; B) = 0.680 − 0.469 = 0.211 bits.

The line has not changed, and yet it now delivers less than half of the 0.531. A stream that is nearly all 1s has little to say in the first place, since by the table of part 1 it holds only h(0.9) = 0.469 bits per bit, and the line takes its share of that.

## Step 4 · The capacity of the bit flip line

Since the choice of inputs matters, Shannon defined the capacity of a line with the best choice.

> capacity of a line = the largest I(A ; B) that any choice of the input chances can give ……… (40)

For the bit flip line, (39) says what to do. The part h(f) belongs to the line and you cannot change it, so you make h(b) as large as it can be. By (23) with N = 2, the entropy of two messages is at most log₂ 2 = 1 bit, and it is 1 only when the two are equally likely. So you want a 1 to arrive half of the time, b = 0.5, and the question is which a does that.

1. Set (38) equal to 0.5: a × (1 − f) + (1 − a) × f = 0.5.
2. Multiply the brackets out: a − a × f + f − a × f = 0.5, which is a − 2 × a × f + f = 0.5.
3. Take f from both sides and collect the a: a × (1 − 2 × f) = 0.5 − f.
4. The right side is half of the bracket on the left, because 0.5 × (1 − 2 × f) = 0.5 − f. So a × (1 − 2 × f) = 0.5 × (1 − 2 × f).
5. Divide both sides by (1 − 2 × f), which is allowed as long as f is not 0.5. That leaves a = 0.5.

So the best you can do on a bit flip line is to send 0 and 1 equally often, and then h(b) = 1.

> capacity of the bit flip line = 1 − h(f) ……… (41)

The case f = 0.5 was left out in line 5. There (38) gives b = a × 0.5 + (1 − a) × 0.5 = 0.5 whatever a is, and (41) still holds, with a capacity of 1 − 1 = 0. Read from right to left, the table of Step 6 of part 1 turns into a table of capacities.

| Flip chance f | 0 | 0.01 | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 |
|---|---|---|---|---|---|---|---|
| Doubt the line puts in, h(f) | 0 | 0.081 | 0.469 | 0.722 | 0.881 | 0.971 | 1 |
| Capacity, 1 − h(f) | 1 | 0.919 | 0.531 | 0.278 | 0.119 | 0.029 | 0 |

These are the values of lesson 7, 0.919 for a line that flips one bit in a hundred and 0.531 for one in ten, and worked example 3 finds the flip chance of eleven in a hundred at which the capacity is one half. Two things about the table are worth a look. The fall is steep at the start, so a line that flips only one bit in a hundred has already lost 8 percent of its capacity. And since h(0.9) = h(0.1), a line that flips nine bits in ten has the capacity 0.531 as well. A line that flips every bit has h(1) = 0 and the capacity 1, which is the point lesson 5 made: your friend flips them all back. The dead line is the one in the middle, at one half.

## Step 5 · The erasure line

For the erasure line it is easier to ask the question from your friend's side: how much doubt about what you sent is left once he has seen what arrived. Formulas (18) and (16) together give that form. By (18), I(A ; B) = H(A) + H(B) − H(A, B), and by (16), H(A, B) = H(B) + H(A given B). Put the second into the first, and H(B) drops out: I(A ; B) = H(A) − H(A given B).

1. Let's say a 0 arrives. In the table of Step 1 a 1 never arrives as a 0, so you must have sent a 0, and no doubt is left. The same holds when a 1 arrives.
2. Let's say a blank arrives. By rule 5b its chance is the sum of the two ways it can happen, (1 − a) × e + a × e = e. By rule 5c, the chance that you sent a 1, given the blank, is a × e ÷ e = a.
3. So after a blank your friend gives a 1 the same chance a that he gave it before anything arrived. The blank has told him nothing, and his doubt is the full H(A).
4. By (13), with B as the thing that is known, H(A given B) = the chance of a blank × H(A) + the chances of a 0 and of a 1 × 0, which is e × H(A).
5. So I(A ; B) = H(A) − e × H(A).

> I(A ; B) on the erasure line = (1 − e) × H(A) ……… (42)

Formula (42) is largest when H(A) is, and by (23) that is 1 bit, with 0 and 1 sent equally often.

> capacity of the erasure line = 1 − e ……… (43)

For the line that loses one bit in four the capacity is 1 − 0.25 = 0.75, the number in lessons 5 and 7. The capacity is the share of the bits that survive.

## Step 6 · Why a blank costs less than a flip

Put two lines side by side that each damage one bit in ten. The erasure line with e = 0.1 has the capacity 0.9, by (43). The bit flip line with f = 0.1 has 0.531, by (41). The damage is the same in both, and yet the flip line loses 0.469 of each bit where the erasure line loses 0.1. The one thing that differs is that on the erasure line your friend knows where the damage is.

::: scene twolines

Formula (41) can be read in that light. Imagine an assistant who can see which bits were flipped and wants to tell your friend. For every bit the assistant has one of two things to report, flipped with chance f or not flipped with chance 1 − f. That is a source, and its entropy is h(f) bits per bit. By the source coding theorem (35) of part 3, the report cannot be made shorter than that on average. So h(f) is what it would cost to say where the flips are, and the capacity of the flip line is one bit minus that cost. On the erasure line the place of every loss comes for free, and all that is lost is the erased bits themselves.

This reading returns in error correction. A code for flips has to spend most of its extra bits on finding out where the errors are, and a machine that can say which of its bits have failed turns flips into blanks, which are much cheaper to deal with.

## Step 7 · Sending again on the erasure line

The erasure line can reach its capacity with a scheme that needs no clever code. Let's say your friend has a way to tell you which bits arrived as blanks, and each time you send those bits again, until every one has come through. Call the average number of times a bit has to be sent N.

1. Every bit is sent once.
2. With chance e that try is lost, and then you stand where you started, with N more sends to come on average. So N = 1 + e × N.
3. Take e × N from both sides: N − e × N = 1, which is N × (1 − e) = 1.
4. Divide by (1 − e).

> average number of sends for one bit = 1 ÷ (1 − e) ……… (44)

With e = 0.25 that is 1 ÷ 0.75 = 1.333 sends for each bit of your message, so each send carries 1 ÷ 1.333 = 0.75 bits of message. That is the capacity, and nothing ever arrives wrong. This is how the internet deals with lost packets. Two remarks belong here. The scheme leans on the return path from your friend to you. Shannon's theorem in part 5 says that you can come as close to the same rate as you want with no return path at all, by a code agreed in advance, but such a code is much harder to find. And the scheme has no twin on the bit flip line, because there your friend cannot say which bits he wants again.

## Step 8 · Lines in a row

Let's say your bits reach your friend over two bit flip lines, one after the other, with a relay station in between that passes on whatever it receives. A bit arrives flipped if exactly one of the two lines flipped it, because two flips bring it back.

1. By rule 1b the chance that the first line flips it and the second does not is f₁ × (1 − f₂), since the two lines have nothing to do with each other.
2. In the same way, the chance that the first does not flip it and the second does is (1 − f₁) × f₂.
3. These are two different ways for the bit to arrive flipped, so by rule 5b their chances add.

> two bit flip lines in a row flip a bit with chance f₁ × (1 − f₂) + (1 − f₁) × f₂ ……… (45)

For two lines that each flip one bit in ten, that is 0.1 × 0.9 + 0.9 × 0.1 = 0.09 + 0.09 = 0.18. It is a little less than 0.2, because once in a hundred bits both lines flip and the damage undoes itself. The pair of lines acts as one bit flip line with f = 0.18, and h(0.18) is the h(0.82) = 0.680 of Step 3. So by (41) its capacity is 1 − 0.680 = 0.320.

Each line alone has the capacity 0.531, and the two in a row have 0.320, which is less than either. That is the data processing rule (28) at work. What reaches your friend was worked out from what reached the relay, with some dice thrown in, so it cannot tell him more about your bits than the relay's copy would. A relay that only passes bits on can never repair anything. A relay that decodes the message and encodes it afresh can, and that is one reason codes matter.

## Step 9 · A first look ahead: lines for qubits

Lesson 4 of the quantum page moves the bit flip line to a qubit and calls it the bit flip channel. Now and then, with some fixed chance, the qubit is flipped between 0 and 1 and nobody is told. A qubit can also suffer a second kind of flip, the phase flip, which has no twin on this page because an ordinary bit has no phase. A code for qubits has to find both kinds without reading the qubits, and that is what the error correction shelf builds.

Step 6 comes back there as well. Some quantum machines can tell when a qubit has been lost, for example when an atom has left its trap, and such a loss is an erasure and not a flip. Topic 36 of the error correction shelf, on erasure and loss, shows how much more damage a code can take when the machine says where the damage is.
