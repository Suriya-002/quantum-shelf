---
title: Three levels, and a code that is nearly right
tools: 12
---

The last part leaves the two habits behind that all the others had. First it replaces the qubit by a system with d levels and shows that checks and clashes still work, with counting modulo d in place of even and odd. Then it gives up repairing everything exactly and works out a code on four qubits that protects against energy loss nearly as well as a perfect one.

## Step 1 · Letters for d levels

The levels are |0⟩, |1⟩ and so on up to d − 1. X moves every level up by one, and the last one goes back to 0. Z multiplies each level by a number that depends on the level.

> X × |k⟩ = |k + 1⟩, with 0 after d − 1, and Z × |k⟩ = ω^k × |k⟩, where ω multiplied d times by itself is 1 ……… (118)

The letter ω is called omega. For d = 2 it is −1, and you get the old X and Z back. For d = 3 you need a number whose third power is 1 and which is not 1 itself.

> d = 3: ω = −0.5 + 0.8660i, ω × ω = −0.5 − 0.8660i, and 1 + ω + ω × ω = 0 ……… (119)

Check it with tool 4.

1. ω × ω = 0.25 − 0.8660i ÷ 2 − 0.8660i ÷ 2 + 0.75 × i × i = 0.25 − 0.75 − 0.8660i = −0.5 − 0.8660i.
2. So ω × ω is the mirror of ω. Then ω × ω × ω is a number times its mirror, which is its size squared, 0.25 + 0.75 = 1.
3. The sum is 1 − 0.5 − 0.5 = 0, and the two parts with i cancel.

::: story 38
0 map 19 19 17
0 tip 1 0 y
0 seg 0 0 1 0 y
0 word 44 1 1
0 says Draw the number 1 as an arrow to the right. The direction to the right is for ordinary numbers and the direction up is for i.
1 tip -0.5 0.866 l
1 seg 0 0 -0.5 0.866 l
1 word 44 7 ω = −0.5 + 0.866i
1 says Multiplying by ω turns an arrow by a third of a full turn.
2 tip -0.5 -0.866 g
2 seg 0 0 -0.5 -0.866 g
2 word 44 13 ω × ω = −0.5 − 0.866i
2 says Once more, and you are at two thirds of a turn.
3 word 44 19 ω × ω × ω = 1
3 word 44 27 the three arrows
3 word 44 31 add up to nothing
3 note Back at 1
3 says The third time brings you back to 1. The three arrows point in three evenly spread directions, so their sum is 0.
cap For four levels ω is i, and it takes four quarter turns to come back.
:::

## Step 2 · Trading places costs a factor

For qubits, X and Z trade places with a minus sign. Now let both act on |k⟩.

1. First X, then Z: Z × X × |k⟩ = Z × |k + 1⟩ = ω^(k + 1) × |k + 1⟩.
2. First Z, then X: X × Z × |k⟩ = ω^k × X × |k⟩ = ω^k × |k + 1⟩.
3. The first is ω times the second, for every k.

> Z × X = ω × X × Z ……… (120)

From X and Z you can make the letters X^a × Z^b with a and b from 0 to d − 1. That gives d × d letters, and one of them is I.

> d × d letters, so d × d − 1 different errors on one system ……… (121)

For d = 3 that is 8, and as in part 4 every table with d rows and columns is a sum of these letters. To trade two of them, move X^c to the left past Z^b, which gives ω for each of the b × c crossings. In the other order the crossings are a × e.

> (X^a × Z^b) × (X^c × Z^e) = ω^(b × c − a × e) × (X^c × Z^e) × (X^a × Z^b) ……… (122)

So the clash is no longer a yes or no. It is the number b × c − a × e, counted modulo d, which means that after d − 1 comes 0 again. Two strings go together if their clash numbers add up to 0, and the answer of a check after an error is one of d values.

## Step 3 · Three qutrits

The code has three words, one for each stored value, and each word has three labels with the number 1 ÷ √3 = 0.5774.

> stored 0: |000⟩ + |111⟩ + |222⟩, stored 1: |012⟩ + |120⟩ + |201⟩, stored 2: |021⟩ + |102⟩ + |210⟩, each times 0.5774 ……… (123)

1. The string XXX moves every digit up by one. It turns 000 into 111, 111 into 222 and 222 into 000, and it moves the labels of the other words in the same way. So it leaves every word alone.
2. The string ZZZ multiplies a label by ω to the power of the sum of its digits. The sums are 0, 3, 6 for the stored 0 and always 3 for the other two, and ω^3 = ω^6 = 1. So it leaves every word alone too.
3. These are the two checks, and they go together, because the clash number is −1 at each of three places, and −3 counts as 0.
4. With three qutrits and two checks one qutrit is stored, as in (56).

Look at one qutrit alone. In every word each place holds a 0, a 1 and a 2 once, so a reading gives each of them with the chance one third, whatever is stored. Look at two of them.

> stored value = second digit − first digit = third digit − second digit, counted modulo 3 ……… (124)

So any two qutrits know the value and a single one knows nothing. If one gets lost, the other two still have everything. The distance is 2.

## Step 4 · Limits with d levels

The count of Step 1 of part 9 needs only one change. Each system can have d × d − 1 errors, and each check has d answers.

> any single error: 1 + n × (d × d − 1) ≤ d^(n − 1) ……… (125)

For d = 3 four systems give 33 cases against 27 patterns, which is too many, and five give 41 against 81. For d = 4 the count would allow four systems, with 61 cases against 64 patterns. But the proof of (94) works for every d, and for k = 1 and distance 3 it asks for five systems. So five is the smallest number for every d.

## Step 5 · Four qubits against energy loss

Now to the second idea. The qubits have one main problem, which is that each of them loses its energy with the chance g, with the two events (38). Take these words.

> |w₀⟩ = 0.7071 × (|0000⟩ + |1111⟩) and |w₁⟩ = 0.7071 × (|0011⟩ + |1100⟩) ……… (126)

They are the states with "same" for the three checks XXXX, ZZII and IIZZ, so by (56) one qubit is stored. By example 4 of part 5 the code can replace a lost qubit, but its distance is only 2, so it cannot repair an unknown X. Energy loss is more special than that, because it only turns a 1 into a 0 and never a 0 into a 1.

## Step 6 · Nothing came out

Let all four qubits stay silent. By (38) every digit 1 multiplies the number of its label by √(1 − g).

1. In |w₀⟩ the label |0000⟩ keeps its number, and |1111⟩ is multiplied by (1 − g)^2. The size squared is 0.5 × 1 + 0.5 × (1 − g)^4.
2. In |w₁⟩ both labels have two 1s and are multiplied by 1 − g. The size squared is 0.5 × (1 − g)^2 + 0.5 × (1 − g)^2.

> nothing came out: (1 + (1 − g)^4) ÷ 2 for a stored 0, and (1 − g)^2 for a stored 1 ……… (127)

The second condition (44) wants these two to be equal. Take the difference. Write u for (1 − g)^2. It is (1 + u × u) ÷ 2 − u = (1 − 2 × u + u × u) ÷ 2 = (1 − u)^2 ÷ 2. And 1 − u = 1 − (1 − g)^2 = 2 × g − g × g.

> difference of the two sizes = (2 × g − g × g)^2 ÷ 2, about 2 × g^2 ……… (128)

For g = 0.01 that is 0.0002. So the condition is broken, but only by a very small amount. For the bit-flip code the same difference was 1 − (1 − g)^3, about 3 × g, which is more than a hundred times as much at this g.

## Step 7 · One qubit lost its energy

Let the energy come out of qubit 1, and let the other three stay silent.

1. In |w₀⟩ only |1111⟩ has a 1 at place 1, and it becomes |0111⟩. In |w₁⟩ only |1100⟩ does, and it becomes |0100⟩.
2. Ask ZZII. The first two digits are 0 and 1 in both cases, so the answer is "differ". IIZZ says "same". So it was qubit 1 or qubit 2.
3. Read qubit 1 along Z. It is 0 in both labels, so this reading does no harm, and it says that qubit 1 is the one that fell. If qubit 2 had fallen, qubit 1 would show a 1.
4. A gate turns |0111⟩ back into |w₀⟩ and |0100⟩ back into |w₁⟩.

> energy came out of qubit 1: g × (1 − g)^3 ÷ 2 for a stored 0, and g × (1 − g) ÷ 2 for a stored 1 ……… (129)

These two sizes differ by a factor of (1 − g)^2, which again is a small effect.

::: story 37
0 word 0 0 stored 0
0-1 strings#a 0 5 6/1 | 0000 ; 1111
0 word 46 0 stored 1
0-1 strings#b 46 5 6/1 | 0011 ; 1100
0 says The two words of the four-qubit code. In each pair of qubits, 1 and 2 or 3 and 4, the digits are equal.
1 lit a r 2.1
1 lit b r 2.1
1-1 word 0 21 only a 1 can fall to 0
1 says Qubit 1 loses its energy. That can only happen in the labels that have a 1 at the first place.
2 strings#c 0 5 6/1 | 0111
2 strings#d 46 5 6/1 | 0100
2 word 0 21 ZZII: differ
2 word 46 21 IIZZ: same
2 says What is left is 0111 or 0100. The first pair differs and the second pair agrees, so it was qubit 1 or 2.
3 lit c y 1.1
3 lit d y 1.1
3 word 0 27 read qubit 1: it is 0
3 card 0 32 so qubit 1 fell
3 says Reading qubit 1 gives a 0 in both cases, so the reading tells nothing about the stored state.
4 card 46 32 a gate brings both back
4 note Four in place of five
4 says The two damaged labels are different, so a gate can turn them back into the two words.
cap Energy loss turns a 1 into a 0 and never the other way round, and that is what the repair uses.
:::

## Step 8 · What is left over

The main thing that this code cannot repair is two losses in the same round. |1111⟩ has C(4, 2) = 6 pairs of 1s, so two of its qubits lose their energy with the chance of about 6 × g^2. That label is half of |w₀⟩, which makes 3 × g^2. After two losses it can look like a label of |w₁⟩, for example |0011⟩. The mismatch of Steps 6 and 7 adds only smaller terms.

> four qubits: F is about 1 − 3 × g^2 in the worst case, against 1 − g for a bare qubit ……… (130)

The exact numbers in the table come from a computer that looked for the worst state. For the four qubits a round with two or more losses counts as spoiled, and for the five qubits the usual repair is used.

| g | Bare qubit | Four qubits, nearly right | Five qubits, exact for one error |
|---|---|---|---|
| 0.1 | 0.9 | 0.97385 | 0.98306 |
| 0.05 | 0.95 | 0.99299 | 0.99554 |
| 0.01 | 0.99 | 0.99970 | 0.99981 |

The code that is only nearly right is close to the five-qubit code, and it saves a qubit. For small g both lose about g × g times a number, because the five-qubit code cannot repair two errors either. So nothing is gained by insisting on an exact repair of the first error if the second one spoils the result anyway.

## Step 9 · What approximate codes are good for

There is one more reason to look at them. Bryan Eastin and Emanuel Knill proved in 2009 that a code which notices every error on a single qubit cannot have all gates in the simple form of Step 9 of part 8, one gate on each qubit. The proof uses that small turns of the stored qubit would have to be sums of small turns of single qubits, and that the conditions (45) make each of those do nothing. If (45) holds only nearly, small turns become possible, and how small the error can be made is known to shrink with the number of qubits. Stage 4 comes back to this when it is about the T gate.
