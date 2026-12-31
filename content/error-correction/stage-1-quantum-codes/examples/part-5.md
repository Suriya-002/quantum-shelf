---
title: When a code works: the two conditions and the distance
---

## Example 1 · Two qubits are not enough

Somebody stores a qubit in |00⟩ and |11⟩ and wants to repair a single X error on either of the two. Test the first condition for the errors X₁ and X₂.

::: steps 21
0 word 0 0 stored 0
0 strings 0 5 6.4/1 | 00
0 word 46 0 stored 1
0 strings 46 5 6.4/1 | 11
0 sum ⟨00| × X₁ × X₂ × |11⟩ = ?
0 says Two words with two digits each. The question is whether X₁ on one of them can be confused with X₂ on the other.
1 strings#a 0 13.4 6.4/1 | 10
1 word 16 14.8 X₁
1 sum X₁ × |00⟩ = |10⟩
1 says X₁ turns the first digit of 00 over.
2 strings#b 46 13.4 6.4/1 | 10
2 word 62 14.8 X₂
2 sum X₂ × |11⟩ = |10⟩
2 says X₂ turns the second digit of 11 over, and the result is the same string.
3 lit a r 1
3 lit b r 1
3 sum ⟨10|10⟩ = 1
3 says The two damaged states are not only similar, they are equal. The first condition asks for 0 and gets 1.
A note Noticed, not repaired
A sum broken: 1 in place of 0
A says If you find 10, you know that something went wrong, and you cannot know which word it was.
cap One damaged string, two possible origins.
:::

1. X₁ × |00⟩ = |10⟩.
2. X₂ × |11⟩ = |10⟩.
3. The overlap is ⟨10|10⟩ = 1, and (43) asks for 0.

Answer: the condition is broken, so this code cannot repair a single flip. It can notice one, because 10 and 01 are not allowed strings.

## Example 2 · The phase-flip code and two Z errors

The words are |+++⟩ and |−−−⟩, and the list is I, Z₁, Z₂, Z₃. Test both conditions for the pair Z₁ and Z₂.

::: steps 27
0 word 0 0 stored 0
0 strings#a 0 5 6.4/1 | +++
0 word 46 0 stored 1
0 strings#b 46 5 6.4/1 | −−−
0 sum M = Z₁ × Z₂
0 says The product of the two errors is what the conditions ask about. It turns the first two signs over.
1 strings#c 46 13.4 6.4/1 | ++−
1 word 70 14.8 M on it
1-1 lit a y 1
1-1 lit c y 1
1 sum ⟨+++| × M × |−−−⟩ = ⟨+++|++−⟩ = 0
1 says M turns − − − into + + −. The third sign is still different from that of + + +, so the overlap is 0.
2 strings#d 0 13.4 6.4/1 | −−+
2 word 24 14.8 M on it
2 sum ⟨+++|−−+⟩ = 0
2 says For the second condition stay with one word. M turns + + + into − − +, and that has the overlap 0 with + + +.
3 word 0 23 same for the other word
3 sum ⟨−−−|++−⟩ = 0
3 says For the other word it is 0 as well, so both words give the same value.
A note Both hold
A sum c = 0 for this pair
A says The two errors lead to opposite states, so a reading can tell them apart, and the code repairs both.
cap The letter M stands for the product of the two errors.
:::

1. For the first condition, Z₁ × Z₂ × |−−−⟩ = |++−⟩, and ⟨+++|++−⟩ = 0 because the third signs are opposites.
2. For the second condition, Z₁ × Z₂ × |+++⟩ = |−−+⟩, and ⟨+++|−−+⟩ = 0.
3. In the same way ⟨−−−| × Z₁ × Z₂ × |−−−⟩ = ⟨−−−|++−⟩ = 0, so the two values are equal.

Answer: both conditions hold, with c = 0 for this pair. For the other pairs it works in the same way.

## Example 3 · Three Z errors in Shor's code

Work out the table of the numbers c for the errors Z₁, Z₂ and Z₄ in Shor's code, on the word G₊G₊G₊.

::: steps 25
0-0 tab#c 0 3 [[?, ?, ?; ?, ?, ?; ?, ?, ?]]
0-3 word 34 3 rows and columns: Z₁, Z₂, Z₄
0 sum c_ab = ⟨w₀| × E_a† × E_b × |w₀⟩
0 says Nine numbers, one for each pair of errors.
1-1 tab#d 0 3 [[1, ?, ?; ?, 1, ?; ?, ?, 1]]
1-1 lit d y 11 22 33
1 sum Z₁ × Z₁ = I, so 1
1 says On the diagonal an error meets itself. The product is I, and the overlap of a word with itself is 1.
2-2 tab#e 0 3 [[1, 1, ?; 1, 1, ?; ?, ?, 1]]
2-2 lit e y 12 21
2 sum Z₁ × Z₂ is a check, so 1
2 says Z₁ and Z₂ are in the same group. Their product is a check, and a check leaves the word alone.
3 tab#f 0 3 [[1, 1, 0; 1, 1, 0; 0, 0, 1]]
3-3 lit f y 13 23 31 32
3 sum ⟨G₊G₊G₊|G₋G₋G₊⟩ = 0
3 says Z₁ and Z₄ are in different groups. Their product turns the signs of two groups over, and a group with the other sign is an opposite.
A lit f r 11 12 21 22
A word 34 10 one error, two names
A note Degenerate
A sum c = [[1, 1, 0; 1, 1, 0; 0, 0, 1]]
A says The block of four 1s says that Z₁ and Z₂ do the same thing to the code.
cap The table is not I, so the code is degenerate.
:::

1. On the diagonal the product is I, so c = 1.
2. Z₁ × Z₂ is one of the checks (28), so it leaves the word alone, and c = 1 for this pair, in both orders.
3. Z₁ × Z₄ turns G₊G₊G₊ into G₋G₋G₊. By (T14) the overlap of G₊ with G₋ is 0.5 − 0.5 = 0, so c = 0. For Z₂ and Z₄ it is the same.

Answer: c = [[1, 1, 0; 1, 1, 0; 0, 0, 1]]. For the word G₋G₋G₋ the same steps give the same table, so (44) holds.

## Example 4 · Four qubits that can lose one

A code on four qubits has the word |w₀⟩ = 0.7071 × (|0000⟩ + |1111⟩) and the word |w₁⟩ = 0.7071 × (|0011⟩ + |1100⟩). Qubit 1 gets lost. Check the conditions for X₁ and Z₁.

::: steps 38
0 word 0 0 stored 0
0 strings#a 0 5 6/1 | 0000 ; 1111
0 word 46 0 stored 1
0 strings#b 46 5 6/1 | 0011 ; 1100
0 sum d = 2 is enough for one lost qubit
0 says By (50) a code that notices any single error can replace one lost qubit. So test every single letter on qubit 1.
1-1 lit a y 1.1 2.1
1-1 lit b y 1.1 2.1
1 word 0 21 X₁ gives strings with an odd number of 1s
1 sum ⟨w_i| × X₁ × |w_j⟩ = 0
1 says All four strings have an even number of 1s. X₁ makes that number odd, so nothing matches any more.
2 word 0 26 Z₁ on w₀: 0.5 − 0.5
2 card 50 25.4 0
2 sum ⟨w₀| × Z₁ × |w₀⟩ = 0.5 − 0.5 = 0
2 says Z₁ gives a plus sign for the string that begins with 0 and a minus sign for the other one. They cancel.
3 word 0 31 Z₁ on w₁: 0.5 − 0.5
3 card 50 30.4 0
3 sum ⟨w₁| × Z₁ × |w₁⟩ = 0.5 − 0.5 = 0
3 says For the other word it is the same, so the two values are equal, as the second condition asks.
A note One may go missing
A sum both conditions hold
A says Y₁ turns the first digit over too, so it gives 0 like X₁. The other qubits work in the same way, so this code can lose any one of the four.
cap Every digit is 0 in one string of a word and 1 in the other.
:::

1. X₁ turns the first digit over. All labels of the two words have an even number of 1s, and after X₁ the number is odd, so ⟨w_i| × X₁ × |w_j⟩ = 0 for every pair of words. Y₁ turns the digit over as well, so it gives 0 for the same reason.
2. Z₁ gives + for |0000⟩ and − for |1111⟩, so ⟨w₀| × Z₁ × |w₀⟩ = 0.5 − 0.5 = 0.
3. Z₁ gives + for |0011⟩ and − for |1100⟩, so ⟨w₁| × Z₁ × |w₁⟩ = 0.5 − 0.5 = 0. The two words share no label, so the mixed value is 0 as well.

Answer: the conditions hold for every single letter, so the distance is at least 2 and one lost qubit can be replaced.

## Example 5 · How much a silent loss tells

The words |000⟩ and |111⟩ sit on a chip where every qubit loses its energy with the chance g = 0.1 per round. No energy came out. What does the environment know now?

::: steps 34
0 bar 0 0 86.8 | stored 0: nothing came out | 1 g 1
0 sum sizes after "nothing came out" = ?
0 says In 000 there is no energy to lose, so nothing ever comes out.
1 word 0 11.6 one qubit in 1 stays silent:
1 card 58 11 0.9
1 sum 1 − 0.1 = 0.9
1 says A qubit in 1 stays silent with the chance 0.9.
2 bar 0 17.6 86.8 | stored 1: nothing came out | 0.729 r 0.729
2 sum 0.9^3 = 0.729
2 says In 111 all three have to stay silent.
3 word 0 29.6 a stored 0 after a silent round:
3 card 66 29 0.578
3 sum 1 ÷ (1 + 0.729) = 0.578
3 says If both words were equally likely before, silence now speaks for a stored 0. The outside world has learned something.
A note Condition broken
A sum 1 and 0.729 are not equal
A says The second condition is broken, so no repair is exact for this error, however clever it is.
cap The two bars would have to be equally long.
:::

1. A qubit in 1 stays silent with the chance 1 − 0.1 = 0.9, and a qubit in 0 always does.
2. For |000⟩ the size squared after a silent round is 1, and for |111⟩ it is 0.9^3 = 0.729.
3. If both were equally likely before, the chance for a stored 0 is now 1 ÷ (1 + 0.729) = 0.578.

Answer: the two sizes are 1 and 0.729, so (44) is broken. Somebody who watches the chip would bet on a stored 0 with 58 to 42.
