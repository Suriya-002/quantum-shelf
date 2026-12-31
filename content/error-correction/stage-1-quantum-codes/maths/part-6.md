---
title: Stabilizers: a code written as rows of letters
tools: 12
---

This part is about codes that are given by a list of checks, each written as a string of letters. It shows why every check halves the room, which checks go together, how an error changes the answers, and which errors stay hidden. In the end every question about such a code has become arithmetic with 0 and 1. Tools 10 to 12 are needed here for the first time.

## Step 1 · One check halves the room

Take a check S, a string of letters that is not only Is. By tool 12 it has S × S = I, because every letter squares to I, so by tool 9 it is a question with the answers +1 and −1. How many of the states of n qubits have the answer +1?

1. Look for a string B that has an odd number of clashes with S. There always is one: take a place where S has a letter, and let B have one other letter there and I everywhere else.
2. Let |ψ⟩ have the answer +1, so S × |ψ⟩ = |ψ⟩. By (T20), S × B × |ψ⟩ = −B × S × |ψ⟩ = −B × |ψ⟩. So B × |ψ⟩ has the answer −1.
3. In the same way B turns every state with the answer −1 into one with the answer +1, and doing B twice brings you back. So the two rooms are equally large.

> every check keeps exactly half of the room: 2^n becomes 2^(n − 1) ……… (53)

Half of the room of n qubits is the room of n − 1 qubits.

## Step 2 · Which checks go together

A code needs states that have the answer +1 for all of its checks at once. Take two checks S₁ and S₂ and a state with S₁ × |ψ⟩ = |ψ⟩ and S₂ × |ψ⟩ = |ψ⟩.

1. S₁ × S₂ × |ψ⟩ = S₁ × |ψ⟩ = |ψ⟩.
2. If the two had an odd number of clashes, then S₁ × S₂ × |ψ⟩ = −S₂ × S₁ × |ψ⟩ = −|ψ⟩.
3. A state cannot be equal to itself with a minus sign, so there would be no such state.

> two checks of a code have an even number of clashes ……… (54)

For the same reason −I must not come out when you multiply checks. With XX, ZZ and YY, for example, any two go together, but XX × ZZ = −YY, so a state with +1 for the first two has −1 for the third one. As a set of checks you may take XX, ZZ and −YY.

## Step 3 · Products of checks are checks

If S₁ and S₂ leave |ψ⟩ alone, their product does too. So a list of checks stands for all its products. If r of them are independent, which means that none is a product of others, you may take each of them or leave it out.

> r independent checks have 2^r products, and all of them leave the code alone ……… (55)

I counts as one of them, with none of the checks taken. Textbooks call this set the stabilizer group. For the nine-qubit code it has 2^8 = 256 strings. You need only eight of them to write the code down, and which eight you pick is up to you.

## Step 4 · How many qubits are stored

Every independent check halves what the others have left. The argument of Step 1 works again, because for each of them there is a string B that clashes oddly with this one and evenly with all others. (This is (T18) for the strings written as bits, which comes in Step 8.)

> n qubits with r independent checks store k = n − r qubits ……… (56)

Shor's code has k = 9 − 8 = 1. A code with n qubits, k stored ones and distance d is written [[n, k, d]] in the textbooks, so Shor's code is the 9, 1, 3 code. Those brackets have nothing to do with a table.

## Step 5 · What an error does to the answers

Let an error E hit a state of the code and ask the check S.

1. S × E × |ψ⟩ = E × S × |ψ⟩ if the number of clashes is even, and −E × S × |ψ⟩ if it is odd.
2. S × |ψ⟩ = |ψ⟩, so this is E × |ψ⟩ or −E × |ψ⟩.

> the answer to S after the error E is "same" for an even number of clashes and "differ" for an odd number ……… (57)

The answer is certain in both cases, so asking does no harm. Write 0 for "same" and 1 for "differ". The row of all answers is the syndrome of E, and it depends on E alone and not on the stored state.

## Step 6 · The three fates of an error

Every string of letters E belongs to one of three groups.

1. E is a product of checks, up to its sign. Then E × |ψ⟩ is |ψ⟩ again, and nothing has happened.
2. E has an odd number of clashes with some check. Then that check reports it.
3. E has an even number of clashes with every check and is not a product of checks. Nobody notices it, and it changes the stored qubits.

> an error is harmless, or it is noticed, or it changes the stored qubits without being noticed ……… (58)

::: story 40
0 word 0 1.4 check 1
0 word 0 8.6 check 2
0 strings#s 17 0 6.2/1 | XXXX ; ZZZZ
0 word 54 1.4 four qubits
0 word 54 8.6 two are stored
0 says A small code with two checks, all Xs and all Zs. They clash at four places, so they go together.
1 word 0 18.4 XXXX
1 strings 17 17 6.2/1 | XXXX
1 card 54 17.6 harmless
1 says The first fate. This error is a check itself, so it leaves every state of the code alone.
2 word 0 26.4 Z on 2
2 strings#e 17 25 6.2/1 | IZII
2-2 lit s r 1.2
2-2 lit e r 1.2
2 card 54 25.6 check 1 differs
2 says The second fate. A Z on qubit 2 clashes once with the first check, so that check reports it.
3 word 0 34.4 X on 1, 2
3 strings#f 17 33 6.2/1 | XXII
3-3 lit s r 2.1 2.2
3-3 lit f r 1.1 1.2
3 card 54 33.6 not noticed
3 says The third fate. This one clashes with the second check twice, which is even, so nobody notices. It is no product of checks, so a stored qubit has changed.
3 note Two letters, unnoticed
cap The shortest error of the third kind has two letters, so this code has distance 2.
:::

How many strings are there of each kind? There are 4^n strings of n letters. Each independent check has an even number of clashes with half of them, so 4^n ÷ 2^r pass all checks. With r = n − k that is 2^(2n − n + k).

> 2^(n + k) strings pass every check, and 2^(n − k) of them are products of checks ……… (59)

For Shor's code these are 2^10 = 1,024 and 2^8 = 256. So 768 strings change the stored qubit without being noticed.

## Step 7 · The X and the Z of the stored qubit, and the distance

The strings of the third kind are the gates on the stored qubits. For one stored qubit you pick two of them that have an odd number of clashes with each other and call them the stored X and the stored Z.

> stored X and stored Z: an even number of clashes with every check, and an odd number with each other ……… (60)

You may multiply each of them by any check without changing what it does. So the same gate has many forms, 2^r of them, and some are shorter than others. The shortest string of the third kind says how many qubits must be hit to do unnoticed damage.

> distance d = the smallest number of letters in a string that passes every check and is not a product of checks ……… (61)

This agrees with (48). Take two errors E_a and E_b and look at their product. If some check notices it, all the numbers in (45) are 0. If it is a product of checks, the numbers are 1 on both words. In both cases the conditions hold. Only a product of the third kind breaks them.

> a list of errors can be repaired if every product E_a × E_b is noticed or is a product of checks ……… (62)

## Step 8 · Letters as bits

Counting clashes by eye gets tiring, so turn the letters into bits. Give each letter two bits, x and z, where x says whether there is an X in it and z says whether there is a Z in it.

| Letter | x | z |
|---|---|---|
| I | 0 | 0 |
| X | 1 | 0 |
| Z | 0 | 1 |
| Y | 1 | 1 |

A string of n letters becomes a row of n bits x and a row of n bits z. Multiplying two strings adds their bits, by (T17), if you do not care about the number in front. X × Z has the bits 1, 0 plus 0, 1, which is 1, 1, the bits of Y.

For the clashes, try x × z′ + z × x′ at one place, where the marks belong to the second letter.

1. X against Z: 1 × 1 + 0 × 0 = 1, a clash.
2. X against Y: 1 × 1 + 0 × 1 = 1, a clash. Z against Y: 0 × 1 + 1 × 1 = 1, a clash.
3. Y against Y: 1 × 1 + 1 × 1 = 0 by (T17), no clash. X against X: 1 × 0 + 0 × 1 = 0, no clash.
4. If one letter is I, both products are 0.

> number of clashes, even or odd: add x × z′ + z × x′ over all places ……… (63)

So a stabilizer code is a table with r rows and 2 × n columns of bits, in which any two rows give 0 by (63). Tool 11 finds out whether its rows are independent, and an ordinary computer does this in no time for thousands of qubits. Textbooks call it the binary symplectic form.

## Step 9 · Shor's code once more

Write the eight checks (28) as bits. Six rows have only z bits, two for each group, and two rows have only x bits.

1. Rows with z bits and rows with x bits cannot add up to zero together, so look at them apart.
2. In one group the rows 1 1 0 and 0 1 1 are independent, and different groups use different columns. So the six rows are independent.
3. The two x rows are different and not zero, so they are independent as well.

That makes r = 8 and k = 1. For the stored gates take (30). X₁X₂X₃ clashes with Z₁Z₂ at two places, with Z₂Z₃ at two places and with nothing else, so it passes. Z₁Z₄Z₇ clashes with the first outer check at places 1 and 4 and with the second one at places 4 and 7, so it passes too. With each other they clash at place 1 only, which is odd. And no string of the third kind has fewer than three letters. A computer that goes through all strings with one and two letters finds none, and by hand you can see it from the table in Step 8 of part 3.
