---
title: Clifford gates: following letters in place of numbers
tools: 12
---

A state that is described by checks does not need a list of numbers. This part shows how the checks change when a gate acts, what a reading does to them, and how little work all of that is. It ends with the T gate, which is the point where it stops working.

## Step 1 · What a gate does to a check

A state |ψ⟩ has the check S, so S × |ψ⟩ = |ψ⟩. Now a gate U acts, and the state becomes U × |ψ⟩. Which check does the new state have?

1. Try S′ = U × S × U†. Let it act on the new state: U × S × U† × U × |ψ⟩.
2. U† × U = I, so this is U × S × |ψ⟩.
3. S × |ψ⟩ = |ψ⟩, so it is U × |ψ⟩, the new state itself.

> after the gate U the check S has become S′ = U × S × U† ……… (64)

If S′ is a string of letters again for every string S, the gate is called a Clifford gate. Then you can follow the checks and forget about the state.

## Step 2 · H and S

By (T12), H × X × H = Z and H × Z × H = X, and H is its own H†. For Y use Y = i × X × Z.

1. H × Y × H = i × (H × X × H) × (H × Z × H) = i × Z × X.
2. By (T11), Z × X = −X × Z, so this is −i × X × Z = −Y.

> H: X → Z, Z → X, Y → −Y ……… (65)

The S gate is [[1, 0; 0, i]] and S† is [[1, 0; 0, −i]].

1. S × X = [[0, 1; i, 0]].
2. Times S†: [[0, 1; i, 0]] × [[1, 0; 0, −i]] = [[0, −i; i, 0]], which is Y.
3. Z has only a diagonal, and so have S and S†, so nothing changes.
4. For Y use Y = i × X × Z once more: it becomes i × Y × Z = i × i × X = −X, by (T19).

> S: X → Y, Y → −X, Z → Z ……… (66)

## Step 3 · CNOT

For the CNOT from qubit 1 to qubit 2 you need four rules, one for a single X and one for a single Z on each qubit. A CNOT undoes itself, so S′ is CNOT × S × CNOT. Follow a label with the digits d₁ and d₂ through it.

1. X on qubit 1: the first CNOT gives (d₁, d₂ + d₁), then X turns the first digit over, (d₁ + 1, d₂ + d₁), then the second CNOT adds the new first digit to the second one: d₂ + d₁ + d₁ + 1 = d₂ + 1. Both digits have been turned over. So XI becomes XX.
2. X on qubit 2: the second digit gets d₁, then 1, then d₁ again, so only the 1 is left. IX stays IX.
3. Z on qubit 1 gives a minus sign if d₁ = 1, and the CNOT never changes d₁. ZI stays ZI.
4. Z on qubit 2 looks at the second digit after the first CNOT, which is d₁ + d₂. The sign is minus if that is 1, which is what ZZ does. So IZ becomes ZZ.

> CNOT from 1 to 2: XI → XX, IX → IX, ZI → ZI, IZ → ZZ ……… (67)

An X moves forward from the dot to the target, and a Z moves backward from the target to the dot.

## Step 4 · Longer strings

For a product of two strings, U × A × B × U† = (U × A × U†) × (U × B × U†), because the two gates in the middle cancel. So let every letter move by itself and multiply the results.

> U × (A × B) × U† = (U × A × U†) × (U × B × U†) ……… (68)

XX, for example, is XI times IX. After the CNOT it is XX times IX, and that is XI. All Clifford gates can be built from H, S and CNOT, so with (65) to (68) you can follow any of them.

## Step 5 · Making a perfect pair

Two qubits start in |00⟩, so the checks are ZI and IZ.

1. H on qubit 1 turns ZI into XI and leaves IZ alone.
2. The CNOT turns XI into XX and IZ into ZZ.

> |00⟩ with checks ZI, IZ → H on qubit 1 → XI, IZ → CNOT → XX, ZZ ……… (69)

These are the checks of 0.7071 × (|00⟩ + |11⟩), as in example 3 of part 6 with one qubit less. Nobody had to write down a number.

## Step 6 · A reading

Now somebody reads qubit j along Z, which is the question Z_j. Compare Z_j with the n checks of the state. There are two cases.

1. Z_j has an even number of clashes with all of them. Then Z_j is itself a product of the checks, up to a sign, because n independent checks leave no room for anything else that passes. The answer is certain, the sign says which one it is, and the checks stay as they are.
2. Z_j has an odd number of clashes with some check R. Then both answers have the chance one half. To see it, use that R leaves the state alone: the size of the part for +1, (I + Z_j) ÷ 2 × |ψ⟩, does not change if R acts on it, and R turns it into (I − Z_j) ÷ 2 × R × |ψ⟩, which is the part for −1. So the two parts are equally large.

In the second case the list has to be brought up to date. The new state has the check +Z_j or −Z_j, depending on the answer. R no longer holds, because it does not go together with Z_j. If other checks have an odd number of clashes with Z_j too, multiply each of them by R. The product has an even number, so it survives.

> reading Z_j: certain if it goes together with all checks. If not, the answer is random, one clashing check R is replaced by ±Z_j, and every other clashing check is multiplied by R ……… (70)

::: story 32
0 word 0 0 checks of the pair
0-1 strings#a 0 5 6.6/1 | XX ; ZZ
0 word 46 0 the reading
0 strings#q 46 5 6.6/1 | ZI
0 says A perfect pair has the checks XX and ZZ. Now somebody reads qubit 1 along Z.
1 lit a r 1.1
1 lit q r 1.1
1 card 0 21.4 one clash: random
1 says The question clashes once with XX and never with ZZ. One clash is odd, so the answer is 0 or 1 with even odds.
2 strings#b 0 5 6.6/1 | ZI ; ZZ
2-2 lit b g 1
2 word 20 6.4 or −ZI
2 says XX no longer holds. The answer takes its place, as ZI for a 0 or as −ZI for a 1. ZZ stays, because it does not clash.
3 word 46 13.4 qubit 2 next:
3 strings#r 46 18 6.6/1 | IZ
3 word 0 28.4 ZI × ZZ = IZ
3 card 46 27.6 no clash: certain
3 says If you read qubit 2 afterwards, its question IZ is the product of the two checks. The answer is certain, and it is the same as for qubit 1.
3 note Two halves agree
cap Two rows of letters are enough to follow an entangled pair through two readings.
:::

## Step 7 · How much work this is

A state of n qubits needs n checks. Each of them is n letters, which are 2 × n bits by Step 8 of part 6, and one more bit for its sign.

> memory for n qubits: n × (2 × n + 1) bits ……… (71)

For n = 100 that is 100 × 201 = 20,100 bits. The list of numbers would have 2^100 = 1.27 × 10^30 entries. A gate changes one or two columns of the table, so it takes about n steps, and a reading takes at most about n × n steps. This is the Gottesman-Knill theorem. Programs such as Stim use it with some further tricks.

## Step 8 · The T gate

T is [[1, 0; 0, w]] with w = 0.7071 + 0.7071i, and w × w = i, so T × T = S. Follow an X through it.

1. T × X = [[0, 1; w, 0]].
2. Times T†, which is [[1, 0; 0, mirror of w]]: [[0, mirror of w; w, 0]].
3. The two corners are 0.7071 − 0.7071i and 0.7071 + 0.7071i. By (T9) that is 0.7071 times [[0, 1; 1, 0]] plus 0.7071 times [[0, −i; i, 0]].

> T: X → 0.7071 × (X + Y), Y → 0.7071 × (Y − X), Z → Z ……… (72)

A check has become a sum of two strings. The next T gate can split each of them again.

> t gates of the kind T: up to 2^t strings for one check ……… (73)

With 10 of them that is 1,024, which is no trouble. With 50 of them it is about 10^15. So the work grows with the number of T gates and hardly at all with the number of qubits. Better methods bring the 2^t down to something like 2^(0.4 × t) or less, and it still doubles again and again.

## Step 9 · How many Clifford gates there are

A Clifford gate is fixed by what it does to X and Z of every qubit. Count the choices for one qubit.

1. X can become any of X, Y, Z with a plus or a minus sign. That makes 6 choices.
2. Z must then become a letter that clashes with the new X. Two letters do, each with two signs. That makes 4 choices.

> one qubit: 6 × 4 = 24 Clifford gates ……… (74)

For two qubits there are 15 strings that are not II.

1. X₁ can become any of them with either sign: 30 choices.
2. Z₁ must clash oddly with it. Half of the 16 strings do, which is 8, with two signs: 16 choices.
3. X₂ must go together with both, and must not be II. Each of the two conditions halves the 16 strings, so 4 are left, and without II there are 3: with signs 6 choices.
4. Z₂ goes together with the first two and clashes with X₂: 2 strings with two signs, 4 choices.

> two qubits: 30 × 16 × 6 × 4 = 11,520 Clifford gates ……… (75)

These are few enough to go through all of them, and that is what people do when they look for the shortest circuit.

## Step 10 · Errors travel by the same rule

If an error E happens before a gate U, the state is U × E × |ψ⟩. Put U† × U in the middle: U × E × U† × U × |ψ⟩. So it is as if the gate had worked perfectly and the error E′ = U × E × U† had come after it.

> an error E before the gate U is the same as the error U × E × U† after it ……… (76)

With (67) you see it at once: an X on the dot of a CNOT becomes an X on both qubits, and a Z on the target becomes a Z on both. In lesson 1 one X error went through two CNOTs and reached three qubits, and by (67) that is XII → XXI → XXX.
