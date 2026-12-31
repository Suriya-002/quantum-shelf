---
title: When a code works: the two conditions and the distance
tools: 9
---

Lesson 10 said that two questions decide whether a code can repair a list of errors. This part writes them down as formulas, shows that they are needed, and shows that they are enough by building the repair. Then it uses them to define the distance and to count how many errors a code can handle.

A code for one stored qubit is a pair of states, |w₀⟩ for a stored 0 and |w₁⟩ for a stored 1. They have the length 1 and the overlap 0. The errors on the list are tables E₁, E₂, E₃ and so on, for example X₁, X₂, X₃, and I for "nothing happened".

## Step 1 · The first condition

Let the error E_a hit |w₀⟩ and the error E_b hit |w₁⟩. If a repair exists, it turns E_a × |w₀⟩ into |w₀⟩ next to some state of the helpers, and E_b × |w₁⟩ into |w₁⟩ next to some other state of the helpers.

1. After the repair the overlap of the two is 0, because ⟨w₀|w₁⟩ = 0, whatever the helpers are doing.
2. The repair can be done as one big gate on the qubits, the helpers and everything else that takes part in it. By (T13) a gate changes no overlap.
3. So the overlap was 0 before the repair as well. By tool 7 the overlap of E_a × |w₀⟩ with E_b × |w₁⟩ is ⟨w₀| × E_a† × E_b × |w₁⟩.

> first condition: ⟨w₀| × E_a† × E_b × |w₁⟩ = 0 for every pair of errors on the list ……… (43)

In words, no damaged 0 has anything in common with any damaged 1.

## Step 2 · The second condition

The code has to work for superpositions too, so (43) must also hold for the stored plus and the stored minus, |w₀⟩ + |w₁⟩ and |w₀⟩ − |w₁⟩, each times 0.7071. Write M for E_a† × E_b.

1. (⟨w₀| + ⟨w₁|) × M × (|w₀⟩ − |w₁⟩) = 0.
2. Multiply out: ⟨w₀| × M × |w₀⟩ − ⟨w₀| × M × |w₁⟩ + ⟨w₁| × M × |w₀⟩ − ⟨w₁| × M × |w₁⟩ = 0.
3. The two terms in the middle are 0 by (43), so ⟨w₀| × M × |w₀⟩ = ⟨w₁| × M × |w₁⟩.

> second condition: ⟨w₀| × E_a† × E_b × |w₀⟩ = ⟨w₁| × E_a† × E_b × |w₁⟩ for every pair of errors ……… (44)

For a = b this says that an error has the same size on both words. If the energy of a 1 can get lost and that of a 0 cannot, the sizes are different, and somebody outside can find out what is stored.

The two conditions fit into one line. Call the common value of (44) c_ab. It may depend on the two errors, and it may not depend on what is stored.

> ⟨w_i| × E_a† × E_b × |w_j⟩ = c_ab if i = j, and 0 if i ≠ j ……… (45)

Knill and Laflamme published it in this form, and most books call it by their names.

## Step 3 · The conditions are enough

Now start from (45) and build the repair. Take the simplest case first, in which c_ab = 0 whenever a and b are different.

1. Then for a stored 0 the damaged states E₁ × |w₀⟩, E₂ × |w₀⟩, … are all opposites of each other. The same holds for a stored 1, and by (43) the two families are opposites too.
2. Because all of them are opposites, there is a reading that tells you the number a of the error without telling you whether it was the 0 family or the 1 family. This reading is what the checks do.
3. If the answer is a, the state is E_a × (α × |w₀⟩ + β × |w₁⟩), brought to the length 1. (α and β are the two numbers of the stored state.) Both parts have the same size √c_aa by (44), so α and β have kept their proportion.
4. The two states E_a × |w₀⟩ ÷ √c_aa and E_a × |w₁⟩ ÷ √c_aa have the length 1 and the overlap 0. There is a gate that turns them back into |w₀⟩ and |w₁⟩, because a gate may turn any pair of opposites into any other pair of opposites.

> repair: read a, then do the gate that turns E_a × |w₀⟩ ÷ √c_aa into |w₀⟩ and E_a × |w₁⟩ ÷ √c_aa into |w₁⟩ ……… (46)

If c_ab is not 0 for some different a and b, the errors a and b overlap. By (40) you may replace the list by sums of its errors, and you can always choose the sums so that they no longer overlap. The table of the numbers c_ab is a mirror table, and its special columns, as built in tool 10 of page B3, are those sums. Then Step 3 works for the new list. If one of the special numbers is 0, that sum of errors gives 0 on every state of the code. It never happens, so you can leave it out.

## Step 4 · Testing the bit-flip code

The words are |w₀⟩ = |000⟩ and |w₁⟩ = |111⟩, and the list is I, X₁, X₂, X₃.

1. The product of two errors on the list flips no qubit, one qubit or two qubits.
2. It never flips all three, so it never turns |111⟩ into |000⟩. By (T14) the overlap is 0, and (43) holds.
3. ⟨000| × M × |000⟩ is 1 if M flips nothing, which means a = b, and 0 otherwise. For |111⟩ it is the same, so (44) holds.

The code passes. Now put Z₁ on the list, and look at the pair I and Z₁.

1. ⟨000| × Z₁ × |000⟩ = 1.
2. ⟨111| × Z₁ × |111⟩ = −1.

> the bit-flip code passes for I, X₁, X₂, X₃ and fails as soon as Z₁ is on the list ……… (47)

It fails (44), which is right, because by (20) a Z error cannot even be noticed.

::: story 44
0 word 0 0 from a stored 0
0 word 33 0 from a stored 1
0 strings#a 0 5 6/1 | 000
0 strings#b 33 5 6/1 | 111
0 says The two words of the bit-flip code. An error turns each of them into something else.
1 strings#c 0 13.6 6/1 | 100 ; 010 ; 001
1 strings#d 33 13.6 6/1 | 011 ; 101 ; 110
1 says With one flip there are three damaged versions of each word. All eight strings are different, so nothing can be confused.
2 lit c g 1
2 lit d g 1
2 word 0 36 100 comes only from 000,
2 word 0 40 and 011 only from 111
2 says Whatever you find, you know which word it came from, and the repair goes back there.
3 strings#e 65 13.6 6/1 | 100
3 lit c r 1
3 lit e r 1
3 word 65 21.4 two flips
3 says Now allow two flips as well. Flipping two digits of 111 gives 100, which is also what one flip makes out of 000.
3 note Confused
cap A list with one flip passes the first condition. A list with one and two flips does not.
:::

## Step 5 · The distance

Take a string of letters E that hits as few qubits as possible and does something to the stored qubit that no check notices. In terms of the conditions, E breaks (45) when it is taken alone: ⟨w₀| × E × |w₁⟩ is not 0, or the values for |w₀⟩ and |w₁⟩ differ.

> distance d = the smallest number of letters in a string E that breaks (45) ……… (48)

Now count how many errors a code can repair. Let the list contain all strings with at most t letters.

1. E_a† × E_b is a product of two such strings, so it has at most 2 × t letters.
2. If 2 × t is smaller than d, every such product obeys (45), and the code repairs the whole list.
3. If 2 × t is d or more, the shortest bad string can be cut into two pieces with at most t letters each, and those two pieces break the condition.

> a code repairs every error on up to t qubits if d ≥ 2 × t + 1 ……… (49)

So d = 3 repairs one error, d = 5 repairs two and d = 7 repairs three.

If you only want to notice an error, the damaged state may not be mistaken for another stored state. That needs (45) for a single string E, so any string with fewer than d letters is noticed or does nothing. And if you know which qubits are damaged, for example because they are missing, then E_a and E_b sit on the same places. Their product sits on those places too, so it has no more letters than there are missing qubits.

> distance d: up to d − 1 errors are noticed, and up to d − 1 lost qubits can be replaced ……… (50)

## Step 6 · Errors that share a repair

In the nine-qubit code take the errors Z₁ and Z₂. Their product Z₁Z₂ is a check, so it leaves both words alone, and c for this pair is ⟨w₀| × Z₁Z₂ × |w₀⟩ = 1. With Z₄ from another group it is ⟨w₀| × Z₁Z₄ × |w₀⟩ = 0, because two groups have the wrong sign afterwards. So for the three errors Z₁, Z₂, Z₄ the numbers form this table.

> c = [[1, 1, 0; 1, 1, 0; 0, 0, 1]] ……… (51)

The corners say that Z₁ and Z₂ overlap completely. Take their sum and their difference instead: Z₁ + Z₂ acts on the code like 2 × Z₁, and Z₁ − Z₂ gives 0 on both words. So there is only one error here and not two. A code for which some c_ab with a ≠ b is not 0 is called degenerate.

## Step 7 · What the environment knows

By page B3 every error comes from a meeting with the environment. If the word |w⟩ is stored, the state of everything after the meeting is E₁ × |w⟩ ⊗ |env₁⟩ + E₂ × |w⟩ ⊗ |env₂⟩ + …. The table that describes the environment alone is made of the overlaps of the parts that stand next to its states, and those overlaps are ⟨w| × E_a† × E_b × |w⟩.

> the table of the environment is made of the numbers c_ab, and by (44) they are the same for every stored state ……… (52)

So the second condition says in one line that the environment learns nothing about what is stored. This is what makes a repair possible. The no-copying rule works in both directions here: if somebody outside had learned the state, you could not have it any more, and if nobody has, you can get it back.

## Step 8 · Energy loss and the bit-flip code

Let every qubit of |000⟩ and |111⟩ lose its energy with the chance g, and look at the event in which nothing came out of any of the three. By (38) it multiplies every 1 by √(1 − g).

1. |000⟩ has no 1, so its size squared stays 1.
2. |111⟩ has three, so its number becomes √(1 − g) multiplied three times, and the size squared is (1 − g)^3.
3. For g = 0.1 that is 0.729.

1 and 0.729 are not equal, so (44) is broken and this code cannot protect a qubit from energy loss, although every single loss looks like a flip. Part 12 builds a code for which the two sizes are nearly equal.
