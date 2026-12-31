---
title: Monogamy: nothing left for a third, the budget of shares, and why a key is safe
tools: 12
---

This part puts numbers on lesson 10. It shows that a pure pair is split from everything else, finds the budget that your links with two partners have to keep to, and does the same with entropies. Then it works out from two simple tests how much a spy can know about a key, and at the end it finds the reason that a quantum code can bring a qubit back. The formulas are numbered on from the ninety-three of parts 1 to 9.

## Step 1 · A pure pair is split from everything else

Imagine you and your friend share a pair in the pure state |Ψ⟩ (a capital psi), and a third person holds something that may or may not be linked with it.

1. If your pair and her system together are not in a pure state, give them a partner by (80) and count the partner as hers. Now everything together is pure.
2. Look at it as two sides, your pair on one side and all that she holds on the other. By (81) it has a Schmidt form, and the list holds the numbers λ of your pair's table.
3. Your pair is pure, so its table |Ψ⟩⟨Ψ| has the number 1 once and otherwise 0.
4. So the list has one entry and the Schmidt form has one term, |Ψ⟩ ⊗ |c⟩, where |c⟩ is some state on her side.

> if a pair is in a pure state, it is split from everything else ……… (94)

On a split system all chances multiply, so nothing she reads on her side changes your chances. With a perfect pair this is the strict form of monogamy: her entanglement with your qubit is 0, whatever she does.

## Step 2 · The share of a pair

To see what lies between all and nothing you need a number for each link. Take the square of the concurrence, C × C, and call it the share. A perfect pair has the share 1 and a split pair has the share 0.

For a pure pair the share can be read off the arrow of your half. Step 2 of part 5 found C × C = 4 × m, and Step 8 of part 1 found m = (1 − r × r) ÷ 4.

> share of a pure pair = C × C = 1 − r × r, with r the length of the arrow of your half ……… (95)

Check it on the pair with √0.9 and √0.1. Your half has the arrow (0, 0, 0.8), so the share is 1 − 0.64 = 0.36, and C = 0.6 as in part 5.

Formula (95) also holds when the other side is larger than one qubit, as long as everything together is pure. By (85) the Schmidt list has only two numbers then, so the other side uses only two of its directions and behaves like one qubit. So 1 − r × r is your share with all the others taken together.

Mixed pairs need Wootters' formula, which part 5 used for the noisy pair. For tables that hold no numbers besides the diagonal and one pair of opposite corners it comes down to one line. Call the size of the corner number v, and let p and q be the two numbers on the diagonal that do not stand in the same rows as v.

> C = 2 × (v − √(p × q)), and 0 if that is below 0 ……… (96)

For the noisy pair v = w ÷ 2 and p = q = (1 − w) ÷ 4, so C = w − (1 − w) ÷ 2 = (3 × w − 1) ÷ 2, which is (58).

## Step 3 · A pair inside a pure three

Now let three qubits be in one pure state, yours, your friend's and the third person's, and let r₁, r₂ and r₃ be the lengths of their arrows. How large can your share with your friend be?

1. For a pure pair with the numbers [[α; β; γ; δ]], C is the size of its overlap with the pair [[δ; −γ; −β; α]] (with mirrors if there is an i in it). That is the pair in which both arrows are turned over. So C × C is the chance that the pair passes the test for its own turned pair.
2. For a mixed pair Wootters' formula never gives more than the same chance worked out with tables, so C × C ≤ Tr(ρ × turned ρ).
3. The table of a pair is fixed by fifteen numbers, three for your arrow, three for his, and nine that say how the readings along X, Y and Z on the two sides agree. Turning both arrows over changes the sign of the first six and leaves the nine alone.
4. In Tr(ρ × ρ) each of the fifteen numbers appears squared, with the factor 1/4 in front. In Tr(ρ × turned ρ) the first six appear with a minus sign. So Tr(ρ × turned ρ) = Tr(ρ × ρ) − (r₁ × r₁ + r₂ × r₂) ÷ 2.
5. Your pair on one side and the third qubit on the other are in a pure state together, so by (81) their tables have the same numbers λ and the same purity. By (9) that is (1 + r₃ × r₃) ÷ 2.

> your share with your friend ≤ (1 + r₃ × r₃ − r₁ × r₁ − r₂ × r₂) ÷ 2 ……… (97)

## Step 4 · The budget

Write (97) for both of your partners and add.

1. With your friend: (1 + r₃ × r₃ − r₁ × r₁ − r₂ × r₂) ÷ 2.
2. With the third person, r₂ and r₃ trade places: (1 + r₂ × r₂ − r₁ × r₁ − r₃ × r₃) ÷ 2.
3. In the sum r₂ and r₃ cancel, and (2 − 2 × r₁ × r₁) ÷ 2 is left.

> share with your friend + share with the third person ≤ 1 − r₁ × r₁ ……… (98)

By (95) the right side is your share with the two of them taken together, and it is never above 1. That is the budget of lesson 10. If the three qubits are not in a pure state, the two shares still add up to at most 1, because the share of a mixture is never above the average of the shares.

| Three qubits | Share with your friend | Share with the third | Sum | Share with both together |
|---|---|---|---|---|
| a perfect pair and a loose qubit | 1 | 0 | 1 | 1 |
| W | 0.444 | 0.444 | 0.889 | 0.889 |
| GHZ | 0 | 0 | 0 | 1 |

For W the pair you share with your friend is the table of Step 8 of part 5, with v = 1/3 in the middle and 1/3 and 0 on the outer diagonal. By (96), C = 2 × (1/3 − 0) = 2/3 and the share is 4/9. Each arrow is 1/3 long, so 1 − 1/9 = 8/9, and W spends its whole budget on pairs. GHZ spends nothing on pairs. All of its link belongs to the three together, and (61) showed what that means when one qubit is lost.

With more partners the budget stays the same. Osborne and Verstraete proved in 2006 that your shares with any number of qubits add up to at most 1 − r₁ × r₁. If you treat n partners alike, each of them gets at most one n-th.

> n partners treated alike: share with each ≤ 1 ÷ n ……… (99)

## Step 5 · The same rule with entropies

Shares count pairs of qubits. For large systems you need the version with entropies, and it follows from strong subadditivity. Let A be your qubit, B your friend's side and C the third person's side.

1. Let D be the partner that makes everything pure. By (81) the two sides of any cut have the same entropy. So S(A, C) = S(B, D) and S(C) = S(A, B, D).
2. Write (23) for the systems A, B and D: S(A, B) + S(B, D) ≥ S(A, B, D) + S(B).
3. Put line 1 in: S(A, B) + S(A, C) ≥ S(C) + S(B).
4. Take S(B) and S(C) to the left side. By (18), S(A, B) − S(B) is S(A given B), and S(A, C) − S(C) is S(A given C).

> S(A given B) + S(A given C) ≥ 0 ……… (100)

Part 2 said that a conditional entropy below 0 is a sure sign of entanglement, and by (59) its size is a yield of perfect pairs. Formula (100) says that it cannot be below 0 toward two partners at once. If you can distil pairs with your friend by (59), the third person cannot distil any with you in that way.

## Step 6 · Two tests that find a perfect pair

Now the key. You and your friend hold many pairs, and anything may have happened to them on the way. As in Step 7 of part 5, let a pair carry a bit flag for X and a phase flag for Z, and let b and f be the chances that they are set.

1. A perfect pair gives equal answers when you both read along Z. With a bit flag the pair is made of 01 and 10, and the answers differ. So b is the share of pairs that differ along Z, and you find it by testing some of them.
2. A perfect pair also gives equal answers along X. With a phase flag the pair is [[0.7071; 0; 0; −0.7071]], and its answers along X differ every time. So f is the share of pairs that differ along X, and you find it by testing some others.
3. A pair is perfect when neither flag is set. The chance that at least one of them is set is at most b + f.

> chance that a pair is perfect ≥ 1 − b − f ……… (101)

If a pair's table has other numbers in it as well, the two of you can wash them out. Both apply the same gate, picked at random from doing nothing, X, Y and Z, and forget which one it was. That leaves b and f as they are.

## Step 7 · What the spy can know

1. Give the spy everything outside your pair, which is the worst case for you. Then your pair and the spy together are pure, and by (81) her entropy is that of your pair, S(A, B).
2. The table of the pair has the four opposite pair states as its special columns and the chances of the four flag settings as its numbers. So S(A, B) is the entropy of two flags, and by page A4 that is at most h(b) + h(f).
3. Now read your qubit along Z. You get a bit, and given that bit your friend's qubit and the spy together are still pure. So her entropy is now that of your friend's qubit alone.
4. His qubit is the same as your bit, except when the bit flag is set. So it holds the entropy h(b), and so does she.
5. By Holevo's bound (71), with your bit as the message, she can learn at most her entropy before minus her entropy given the bit: h(b) + h(f) − h(b).

> the spy knows at most h(f) bits about your bit along Z, where f is the share of errors along X ……… (102)

So the test along X tells you how much she knows about your answers along Z. If nothing ever differs along X, then f = 0 and she knows nothing at all.

## Step 8 · The length of the key

1. Each pair gives you one bit.
2. Your friend's bit differs from yours with the chance b. By page A4 he needs h(b) bits from you to repair that, and since you tell him on the phone, the spy hears them too. Those h(b) bits are lost for the key.
3. The spy knows up to h(f) bits of each bit, and you have to give those up as well.

> secret bits per pair ≥ 1 − h(b) − h(f) ……… (103)

::: story 44
0 bar 0 0 86.8 | each pair gives you | 1 y 1 bit
0 sum 1
0 says You and your friend read a pair along Z, and each of you gets a bit.
1 bar 0 11.6 86.8 | errors in 5 pairs of 100, in both tests | 0.2864 r repair 0.286 ; 2:0.2864 k spy 0.286 ; 3:0.4272 g key 0.427
1 sum h(0.05) = 0.286
1 says In 5 pairs of 100 your bits differ. To repair that you have to tell your friend 0.286 bits per pair, and the spy listens.
2 sum h(0.05) = 0.286
2 says The test along X found 5 errors in 100 as well. So the spy may know up to 0.286 bits of each bit, and you give those up too.
3 sum 1 − 0.2864 − 0.2864 = 0.4272
3 says What is left is the key.
4 bar 0 23.2 86.8 | errors in 2 pairs of 100 | 0.1414 r 0.141 ; 0.1414 k 0.141 ; 0.7171 g key 0.717
4 sum 1 − 2 × 0.1414 = 0.7172
4 says Cleaner pairs leave more. With 2 errors in 100 you keep more than seven tenths of every bit.
5 bar 0 34.8 86.8 | errors in 11 pairs of 100 | 0.5 r repair 0.5 ; 0.5 k spy 0.5
5 sum 1 − 2 × 0.4999 = 0.0002
5 note The limit is 11 in 100
5 says At 11 errors in 100 the two costs take everything, and no key is left.
cap Each bar is one bit. Red goes to the repair of your friend's list, brown is what the spy may know, and green is the key.
:::

If both error rates are 0.05, that is 1 − 0.2864 − 0.2864 = 0.427 secret bits per pair. At 0.11 each entropy is 0.4999, and nothing is left. This is the well known limit of 11 percent, which Peter Shor and John Preskill derived in 2000 for the key protocol called BB84.

## Step 9 · Why a code can bring a qubit back

Step 1 can also be read as good news. Lesson 7 asked how a qubit can be protected when nobody can copy it, and here is the reason that it works.

1. Take a perfect pair. Keep one half, and store the other half in a code of several qubits. Then noise comes, which means that some environment touches the code. Your half, the code and the environment are pure together.
2. Suppose that the environment has learned nothing about the stored qubit. Then it is split from your half, and the table of the two is your table combined with the environment's table.
3. Such a table has an easy partner made of two parts: a qubit that forms a perfect pair with your half, and a separate partner for the environment.
4. The code is a partner for the same table, because everything together is pure. By (82) the real one and the easy one differ only by a gate on the partner's side, and that is a gate on the code, with helper qubits if it needs more room.
5. Apply that gate, and the perfect pair with your half is back. So the stored qubit is back as well.

> if the environment has learned nothing about a stored qubit, a gate on the code brings it back ……… (104)

## Step 10 · A first look ahead

Every page on error correction rests on (104). A code is good when the errors it is made for leave no trace of the stored state in the environment. The limit (103) comes back on the page about quantum communication, and part 12 shows what has to be used in its place when a list is short and averages such as h(f) are not enough.
