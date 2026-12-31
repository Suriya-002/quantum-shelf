---
title: Stabilizers: a code written as rows of letters
---

## Practice sums

1. How many clashes do XZXZ and ZXZX have? Do they go together?
2. A code has 7 qubits and 6 independent checks. How many qubits does it store?
3. How many products do 6 independent checks have, counting I?
4. The checks are XXXX and ZZZZ. What do they say about the error YIII?
5. The checks are XXXX and ZZZZ. Which of the three fates has the error YYII?
6. Write XYIZ as two rows of bits.
7. Multiply XYIZ and ZYXI with bits. Which letters come out?
8. How many strings pass every check of a code with n = 7 and k = 1? How many of them are products of checks?
9. Is ZZZ a gate on the stored qubit of the bit-flip code with the checks ZZI and IZZ? Which one?
10. For the phase-flip code with XXI and IXX, find a stored X and a stored Z.
11. (Think) A check that is made of an odd number of Ys only, such as YYY, and the check XXX: do they go together?
12. (Think) You want a code with n = 5 and k = 1 in which every check has only two letters. How many checks do you need, and what could go wrong with the distance?
13. (Think) Two errors have the same syndrome. What do you know about their product?

## Solutions

1. Every place has two different letters, so there are four clashes, and they go together.
2. k = 7 − 6 = 1.
3. 2^6 = 64.
4. Y clashes with X and with Z, so both checks say "differ".
5. YYII clashes twice with each check, so it passes. The products of the checks are IIII, XXXX, ZZZZ and YYYY, so it is none of them. It is the third fate, unnoticed damage.
6. x = 1 1 0 0 and z = 0 1 0 1.
7. ZYXI has x′ = 0 1 1 0 and z′ = 1 1 0 0. The sums are 1 0 1 0 and 1 0 0 1, which is Y I X Z.
8. 2^8 = 256 strings pass, and 2^6 = 64 are products of checks.
9. Yes. It passes, and it is not a product of ZZI and IZZ. It gives +1 on |000⟩ and −1 on |111⟩, so it is the stored Z. ZII does the same.
10. ZZZ passes both checks, since it clashes twice with each. XII passes them too. They clash once with each other, so take one as the stored X and the other as the stored Z. In (23) the words are |+++⟩ and |−−−⟩, so ZZZ trades them and is the X, and XII is the Z.
11. No. They clash at three places, which is odd.
12. Four checks. A single letter that sits on a qubit where all checks have the same kind of letter passes unnoticed, as in the bit-flip code. With two-letter checks alone you cannot get distance 3 here.
13. It has the syndrome 0, because the two rows of answers add up to zero. So it is a product of checks, and then one repair fits both, or it is unnoticed damage.

## Common mistakes

- Counting equal letters as clashes. Two equal letters trade places without a sign.
- Counting checks without testing whether they are independent. The room is halved only by a new one.
- Calling every string that passes the checks harmless. Three quarters of them change the stored qubit when k = 1.
- Forgetting that a gate on the stored qubit has many forms. Multiply it by checks to find a shorter one.
- Mixing up the brackets [[n, k, d]] with a table of numbers.
- Adding bits as ordinary numbers in (63). Two clashes are 0 there.

## All results on one sheet

| What | Formula |
|---|---|
| One check | keeps half of the room |
| Two checks go together | even number of clashes |
| Stored qubits | k = n − r with r independent checks |
| Answer after an error E | "differ" if E has an odd number of clashes with the check |
| Three fates | product of checks, noticed, or unnoticed damage |
| How many strings pass | 2^(n + k), and 2^(n − k) of them are products of checks |
| Stored X and stored Z | pass every check, and clash oddly with each other |
| Distance | fewest letters in a string that passes and is no product of checks |
| Errors that can be repaired | every product of two is noticed or is a product of checks |
| Letters as bits | I 00, X 10, Z 01, Y 11 |
| Clashes | add x × z′ + z × x′ over all places |
