---
title: Three levels, and a code that is nearly right
---

## Example 1 · Z and X on the top level

A qutrit is in |2⟩. Let X act and then Z, and let them act the other way round. Compare the results with (120).

::: steps 30.5
0 word 0 1.4 X first
0 word 0 13.4 Z first
0 strings 17 0 6.4/1 | 2
0 strings 17 12 6.4/1 | 2
0 sum Z × X × |2⟩ and X × Z × |2⟩
0 says The same qutrit twice. In the upper row X acts first, in the lower row Z does.
1 sign 29 0 →
1 strings 35 0 6.4/1 | 0
1 word 45 1.4 X: after 2 comes 0
1 sum X × |2⟩ = |0⟩
1 says X moves 2 up by one, and after 2 comes 0.
2 card 45 7 then Z: × 1
2 sum Z × |0⟩ = ω^0 × |0⟩ = |0⟩
2 says Z multiplies the level 0 by ω to the power 0, which is 1. So nothing changes.
3 sign 29 12 →
3 strings 35 12 6.4/1 | 0
3 word 45 13.4 Z, then X
3 card 45 19 × ω × ω
3 sum X × Z × |2⟩ = ω^2 × |0⟩
3 says In the other order Z finds the level 2 and gives ω twice. Then X moves the level to 0.
A word 0 27 ω × (ω × ω) = 1
A note They fit
A sum 1 = ω × ω^2
A says The first result is ω times the second one, because ω three times is 1. That is (120).
cap Both ways end in level 0, and they differ by a number in front.
:::

1. X × |2⟩ = |0⟩, because after 2 comes 0.
2. Z × |0⟩ = ω^0 × |0⟩ = |0⟩. So Z × X × |2⟩ = |0⟩.
3. In the other order, Z × |2⟩ = ω^2 × |2⟩ and then X gives ω^2 × |0⟩.

Answer: |0⟩ and ω^2 × |0⟩. By (120) the first one is ω times the second one, and ω × ω^2 = ω^3 = 1.

## Example 2 · Two out of three

You and your friend hold the first two qutrits of the code (123), and the third one is lost. You read yours and find a 2, and he reads his and finds a 0. What was stored?

::: steps 34
0 word 0 0 stored 0
0 strings#a 0 4.6 5.6/.9 | 00 ; 11 ; 22
0 word 31 0 stored 1
0 strings#b 31 4.6 5.6/.9 | 01 ; 12 ; 20
0 word 62 0 stored 2
0 strings#c 62 4.6 5.6/.9 | 02 ; 10 ; 21
0 sum first 2, second 0
0 says The first two digits of all nine labels. You found a 2 and a 0.
1 lit b y 3
1 sum 2 0 stands under a stored 1
1 says Only one label begins with 2 and 0, and it belongs to a stored 1.
2 card 0 26 0 − 2 = −2
2 card 31 26 −2 + 3 = 1
2 sum 0 − 2 = −2, and −2 + 3 = 1
2 says The rule gives the same. Take the first digit from the second one, and if the result is below 0, add 3.
A note Stored 1
A sum 1
A says The third qutrit held a 1. You do not need it, and you know what was on it.
cap The third digit is left out, because that qutrit is lost.
:::

1. Among the nine labels only |201⟩ begins with 2 and 0, and it belongs to the stored 1.
2. By (124) the value is 0 − 2 = −2, and counted modulo 3 that is −2 + 3 = 1.

Answer: a stored 1. Each of the two readings alone would have told you nothing.

## Example 3 · Do these strings go together?

Use the clash number of (122) for d = 3. Do XX and ZZ go together on two qutrits? Do XXX and ZZZ on three? And what about XX and Z followed by Z²?

::: steps 28.5
0 strings#a 0 0 5.8/.9 | XX ; ZZ
0 strings#b 0 16 5.8/.9 | XXX ; ZZZ
0 sum b × c − a × e at one place
0 says For qutrits a clash is a number and no longer a yes or no.
1 word 28 2 each place: −1
1 card 28 7 −2: no
1 sum −1 − 1 = −2, which counts as 1
1 says At each place X has a = 1 and Z has e = 1, so the number is −1. Two places give −2, and that is not 0 modulo 3.
2 word 28 18 three places: −3
2 card 28 23 0: yes
2 sum −1 − 1 − 1 = −3, which counts as 0
2 says With three places the sum is −3, and that counts as 0. So these two go together.
3 word 56 2 Z and Z²:
3 card 56 7 −3: yes
3 sum −1 − 2 = −3, which counts as 0
3 says A Z done twice has e = 2 and gives −2. With −1 from the first place that makes −3 again.
A note Count to three
A sum no, yes, yes
A says For qubits two clashes were enough to cancel. For qutrits it takes three, or one and a double one.
cap A sum of clash numbers has to be a multiple of 3.
:::

1. At one place X has a = 1, b = 0 and Z has c = 0, e = 1, so the clash number is 0 × 0 − 1 × 1 = −1. Two places give −2, which counts as 1. They do not go together.
2. Three places give −3, which counts as 0. XXX and ZZZ go together.
3. Z² has e = 2 and gives −2. Together with −1 that is −3, which counts as 0.

Answer: no for XX with ZZ, yes for XXX with ZZZ, and yes for XX with Z and Z².

## Example 4 · How far the two sizes are apart

Every qubit of the four-qubit code loses its energy with g = 0.05. Work out the two sizes for "nothing came out" and compare the difference with that of the bit-flip code.

::: steps 40
0 word 0 0 four-qubit code
0 sum g = 0.05
0 says Nothing came out of any qubit. The two words should have the same size now.
1 bar 0 4.4 86.8 | stored 0 | 0.90725 y 0.90725
1 sum (1 + 0.95^4) ÷ 2 = 0.90725
1 says For a stored 0 one label stays as it is and the other one loses four times.
2 bar 0 14 86.8 | stored 1 | 0.9025 l 0.9025
2 sum 0.95^2 = 0.9025
2 says For a stored 1 both labels lose twice.
3 card 0 24.4 difference 0.00475
3 sum 0.90725 − 0.9025 = 0.00475
3 says The two bars are nearly equal. The formula (128) gives the same difference.
4 bar 0 30 86.8 | bit-flip code, stored 1 (stored 0 has 1) | 0.857 r 0.857
4 sum 1 − 0.95^3 = 0.143
4 says In the bit-flip code a stored 0 keeps the size 1 and a stored 1 falls to 0.857. That is a difference of 0.143.
A note 30 times smaller
A sum 0.00475 against 0.143
A says Both words have two 1s on average, one as 0 and 4 and the other as 2 and 2. So at first the two sizes fall equally fast, and only smaller terms differ.
cap The closer the bars are, the less the outside world learns.
:::

1. For a stored 0, (1 + 0.95^4) ÷ 2 = (1 + 0.81451) ÷ 2 = 0.90725.
2. For a stored 1, 0.95^2 = 0.9025.
3. The difference is 0.90725 − 0.9025 = 0.00475. By (128) it is (0.1 − 0.0025)^2 ÷ 2 = 0.00475.
4. In the bit-flip code the sizes are 1 and 0.95^3 = 0.857, so the difference is 0.143.

Answer: 0.90725 and 0.9025, which differ by 0.00475. In the bit-flip code the difference is thirty times as large.

## Example 5 · A loss on qubit 3

The state a × |w₀⟩ + b × |w₁⟩ is stored in the four-qubit code, and qubit 3 loses its energy. Follow the state and find the qubit.

::: steps 30
0 word 0 1.4 a ×
0 word 46 1.4 b ×
0-0 strings 9 0 5.6/.9 | 0000 ; 1111
0-0 strings 55 0 5.6/.9 | 0011 ; 1100
0 sum K₁ on qubit 3
0 says The two words before the loss.
1 strings#c 9 0 5.6/.9 | 1101
1 strings#d 55 0 5.6/.9 | 0001
1-1 lit c r 1.3
1-1 lit d r 1.3
1 sum |1111⟩ → |1101⟩ and |0011⟩ → |0001⟩
1 says Only labels with a 1 at the third place can lose something there. That leaves one label in each word.
2 word 0 14 ZZII: same
2 word 46 14 IIZZ: differ
2 sum first pair equal, second pair different
2 says The first pair is 1 and 1, or 0 and 0. The second pair is 0 and 1 in both labels.
3 word 0 20 read qubit 3: 0
3 card 0 25 qubit 3 fell
3 sum third digit 0 in both labels
3 says It was qubit 3 or 4. Reading qubit 3 gives 0 in both labels, so it is the one that fell.
A card 46 25 1101 and 0001 go back
A note a and b are safe
A sum a × |1101⟩ + b × |0001⟩
A says A gate turns the two labels back into the two words. Nobody has learned anything about a and b.
cap The reading of qubit 3 is safe because both labels agree there.
:::

1. In |w₀⟩ only |1111⟩ has a 1 at place 3, and it becomes |1101⟩. In |w₁⟩ only |0011⟩ does, and it becomes |0001⟩. So the state is a × |1101⟩ + b × |0001⟩, up to its length and a small change of the sizes.
2. ZZII says "same", since the first pair is 11 or 00. IIZZ says "differ", since the second pair is 01 in both.
3. Qubit 3 reads 0 in both labels, so qubit 3 is the one that lost its energy.

Answer: the answers "same" and "differ" and the reading 0 name qubit 3. A gate turns |1101⟩ back into |w₀⟩ and |0001⟩ back into |w₁⟩.
