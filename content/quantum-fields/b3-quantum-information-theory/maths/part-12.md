---
title: Rényi and min-entropy: one guess, two draws, the whole family, purity in the laboratory, the length of a key
tools: 12
---

This part puts numbers on lesson 12. It counts doubt by one guess and by two draws, puts these counts in order next to the ordinary entropy, and shows the family they all belong to. Then it does the same for qubits, measures one of the numbers with two copies of a state, and works out how long a safe key can be. The formulas are numbered on from the one hundred and fifteen of parts 1 to 11.

## Step 1 · One guess

Imagine a parcel is in one of eight lockers. Locker 1 has the chance 1/2, and each of the other seven has the chance 1/14. You may open one locker. The best you can do is to open the likeliest one, and you are right with the largest chance on the list.

Count that as doubt in the way page A4 does. There, N equally likely cases were worth log₂ N bits, and a guess among N equal cases is right with the chance 1/N. So take the largest chance as if it were 1/N.

> min-entropy = log₂(1 ÷ largest chance) ……… (116)

For the eight lockers that is log₂ 2 = 1 bit. For the ordinary entropy you need log₂ 14 = 1.14613 ÷ 0.30103 = 3.807, and it comes to 0.5 × log₂ 2 + 7 × 1/14 × log₂ 14 = 0.5 + 0.5 × 3.807 = 2.404 bits. Read backwards, (116) says that your best guess is right with the chance 2^(−min-entropy).

## Step 2 · Two draws

Let your friend have a parcel in the same station, put away with the same chances and without regard to yours. How often are both in the same locker?

1. Both are in locker 1 with the chance p₁ × p₁, because separate chances multiply.
2. Both are in locker 2 with the chance p₂ × p₂, and so on for all lockers.
3. Add them up: p₁ × p₁ + p₂ × p₂ + ….

With N equal lockers that sum is N × 1/N × 1/N = 1/N. So the count of doubt is made in the same way as before.

> collision entropy H₂ = log₂(1 ÷ (p₁ × p₁ + p₂ × p₂ + …)) ……… (117)

For the eight lockers the sum is 1/4 + 7 × 1/196 = 0.25 + 0.0357 = 0.2857. That is 1 ÷ 3.5, so H₂ = log₂ 3.5 = 0.54407 ÷ 0.30103 = 1.807 bits.

## Step 3 · The order of the four counts

Next to these two stand the ordinary entropy H and the count of all lockers in use, log₂ N. They always come in the same order.

1. In the sum p₁ × p₁ + p₂ × p₂ + … replace one factor of each product by the largest chance. The sum can only grow, and it becomes the largest chance × (p₁ + p₂ + …), which is the largest chance. So two draws agree at most as often as one guess is right, and H₂ is at least the min-entropy.
2. By rule 12c the log of an average is at least the average of the logs. Take the average of the numbers p₁, p₂, … with the chances p₁, p₂, … themselves. The log of that average is log₂(p₁ × p₁ + p₂ × p₂ + …) = −H₂, and the average of the logs is p₁ × log₂ p₁ + p₂ × log₂ p₂ + … = −H. So −H₂ ≥ −H, and H is at least H₂.
3. Use the same rule on the numbers 1 ÷ p₁, 1 ÷ p₂ and so on. Their average is p₁ × 1 ÷ p₁ + p₂ × 1 ÷ p₂ + … = N, because each case that can happen adds 1. So log₂ N is at least H.
4. The sum in (117) contains the square of the largest chance and nothing below 0, so it is at least that square. Taking logs, H₂ is at most twice the min-entropy.

> min-entropy ≤ H₂ ≤ H ≤ log₂ N, and H₂ ≤ 2 × min-entropy ……… (118)

For the lockers the four counts are 1, 1.807, 2.404 and 3 bits. All four are equal only when all the lockers are equally likely.

## Step 4 · One family with a dial

Rényi put all four into one formula with a number α (alpha) that you can choose. Raise every chance to the power α, add up, take the log, and divide by 1 − α.

> H<sub>α</sub> = log₂(p₁^(α) + p₂^(α) + …) ÷ (1 − α) ……… (119)

1. At α = 2 the sum is the one from (117), and dividing by 1 − 2 = −1 turns its log over. That is H₂.
2. At α = 0 every chance above 0 becomes 1, because any number to the power 0 is 1. The sum is N, and dividing by 1 changes nothing. That is log₂ N.
3. When α is very large, the largest chance beats all the others in the sum. Then the log is close to α × log₂(largest chance), and α ÷ (1 − α) is close to −1. That is the min-entropy.
4. At α = 1 the formula says 0 ÷ 0, because the sum is 1 and its log is 0. Come close to 1 and look. For the lockers α = 1.01 gives 2.397 and α = 1.001 gives 2.403, and the ordinary entropy is 2.404. The closer you come, the better it fits, and H₁ is defined as that value.

| α | 0 | 0.5 | 1 | 2 | 5 | 20 | ∞ |
|---|---|---|---|---|---|---|---|
| H<sub>α</sub> for the lockers | 3 | 2.732 | 2.404 | 1.807 | 1.250 | 1.053 | 1 |

::: story 43
0 cols 4 6 78.8 26/3 | 3 k 3 / 0 ; 4:2.732 k 2.73 / 0.5 ; 1:2.404 g 2.40 / 1 ; 2:1.807 l 1.81 / 2 ; 4:1.25 l 1.25 / 5 ; 3:1 y 1 / ∞
0 word ~43.4 38.4 the dial α
0 sum log₂ 8 = 3
0 says With the dial at 0 every locker in use counts the same, however rarely it is used. Eight lockers make 3 bits.
1 sum 0.5 × 1 + 0.5 × 3.807 = 2.404
1 says At 1 you have the entropy of page A4.
2 sum log₂ 3.5 = 1.807
2 says At 2 it is the count from two parcels that meet.
3 sum log₂ 2 = 1
3 says Turned up without end, the dial looks only at the likeliest locker. That is the min-entropy, and it is the smallest of all.
4 sum 3 ≥ 2.73 ≥ 2.40 ≥ 1.81 ≥ 1.25 ≥ 1
4 says You can stop at any setting in between, and the numbers never go up on the way.
5 stick 30.8 6 83.8 6 y dash
5 sum eight equal lockers: 3 bits at every setting
5 note The dial only goes down
5 says If all eight lockers were equally likely, every setting would give 3 bits, and the dial would make no difference.
cap The columns belong to the eight lockers with the chances 1/2 and seven times 1/14. The dashed line is what eight equally likely lockers would give.
:::

(The sign ∞ stands for a dial turned up without end.) As the dial goes up the number goes down, because a higher power gives more weight to the likely cases and less to the rare ones.

## Step 5 · The same counts for a qubit

For a state, put the numbers λ of its table into the same formulas. For a qubit they are (1 + r) ÷ 2 and (1 − r) ÷ 2, by (8).

1. The largest number is (1 + r) ÷ 2, so the min-entropy is log₂(2 ÷ (1 + r)) = 1 − log₂(1 + r).
2. The sum of the squares is the purity (9), (1 + r × r) ÷ 2, so the collision entropy is 1 − log₂(1 + r × r).

> qubit with an arrow of length r: min-entropy 1 − log₂(1 + r), collision entropy 1 − log₂(1 + r × r) ……… (120)

What does the one guess mean for a qubit? You choose one pure state |a⟩ and bet that the qubit passes its test. By (43) the chance is (1 + shadow) ÷ 2, and the shadow is longest when |a⟩ lies along the arrow. Then it is r, and the chance is the larger λ.

For the device that makes 0 or plus, r = 0.7071 and r × r = 0.5. With log₂ 1.7071 = 0.23226 ÷ 0.30103 = 0.772 the min-entropy is 1 − 0.772 = 0.228 bits. With log₂ 1.5 = 0.17609 ÷ 0.30103 = 0.585 the collision entropy is 1 − 0.585 = 0.415 bits. The ordinary entropy was 0.601. The order of (118) holds here too.

## Step 6 · Measuring the purity with two copies

The purity Tr(ρ × ρ) can be measured without finding out ρ first. You need two copies of the state and one joint reading.

1. Write the four numbers of ρ as [[p, q; s, u]]. The table of two copies side by side has the products of these numbers in its places. The place in row 01 and column 01 holds p × u, and so does the one in row 10 and column 10. The place in row 01 and column 10 holds q × s, and so does the one in row 10 and column 01.
2. Ask the two copies for the pair state [[0; 0.7071; −0.7071; 0]]. By (2) its chance is one half of (p × u − q × s − q × s + p × u), which is p × u − q × s. That is the number m of (T10).
3. The trace p + u is 1. So 1 = (p + u) × (p + u) = p × p + u × u + 2 × p × u, and Tr(ρ × ρ) = p × p + u × u + 2 × q × s.
4. Subtract: 1 − Tr(ρ × ρ) = 2 × p × u − 2 × q × s = 2 × m.

> chance of the answer [[0; 0.7071; −0.7071; 0]] on two copies = <span class="ket">(1 − Tr(ρ × ρ))</span> ÷ 2 ……… (121)

To get this answer from a chip, apply a CNOT and then H on the first qubit, and read both. Those two gates turn the pair state into |11⟩, so you count how often 11 comes up. Two copies of a pure state never give it. Two copies from the centre of the ball give it one time in four.

For a larger system you do the same with every qubit and its copy, and count how often the number of 11s is odd. If P is the share of runs with an odd number, the purity is 1 − 2 × P. This finds entanglement as well. Without entanglement a part is never more mixed than the whole. So if the purity of one part comes out below the purity of the whole, the parts are entangled.

> purity of a part < purity of the whole: the part is entangled with the rest ……… (122)

## Step 7 · How long a safe key can be

You and your friend hold the same list of bits, and a spy knows something about it. You boil it down to a key of k bits. The rule for that is picked at random and in public: each bit of the key is the sum, even or odd, of about half of the bits of the list, chosen by tossing coins. How close is the key to one that nobody knows anything about?

1. Compare two separate runs. The two lists are the same with the chance 2^(−H₂), by (117). If they are not the same, each key bit still agrees with the chance 1/2, because of the coin tosses, so all k agree with the chance 2^(−k).
2. So two keys agree with a chance of at most 2^(−H₂) + 2^(−k).
3. A perfect key has the chance 2^(−k) for each of its 2^k values. Call the difference between a real chance and 2^(−k) the error d of that value. The errors add up to 0, because both lists of chances add up to 1.
4. The chance that two keys agree is the sum of the squares of the real chances. Written with the errors, it is 2^(−k) plus the sum of all d × d. The mixed terms vanish by line 3.
5. Compare lines 2 and 4: the sum of all d × d is at most 2^(−H₂), on average over the rules that the coins could have picked.
6. The distance from a perfect key is half the sum of the sizes of the errors, as the trace distance is. The average size of 2^k numbers is at most the root of their average square, which is √(2^(−H₂) ÷ 2^k). Multiply by 2^k values and by one half.

> distance of the key from a perfect one ≤ 0.5 × √(2^(k − H₂)) ……… (123)

So every two bits you give up cut the distance in half. If the key is 20 bits shorter than H₂, the distance is at most 0.5 × 2^(−10) = 0.0005, and by (39) nobody can tell this key from a perfect one with more than half of that as an advantage over a blind guess.

By (118), H₂ is at least the min-entropy, so you stay on the safe side if you put the min-entropy in its place. Turned around, that is the rule for the length.

> safe key: k = min-entropy − 2 × log₂(1 ÷ (2 × d)) bits for a distance d ……… (124)

The min-entropy in this rule is the one the spy has: log₂(1 ÷ her chance of guessing the whole list). When she holds qubits, the proof takes more work, and Renato Renner gave it in 2005. The formula stays the same, with her best guess worked out over all the readings she could make.

## Step 8 · Why the average misleads

Let's say the list has 1,000 bits, and one time in four the spy has seen all of it.

1. Her doubt is 0 bits one time in four and 1,000 bits otherwise. On average that is 0.75 × 1,000 = 750 bits.
2. Her best guess is right with the chance 0.25 × 1 + 0.75 × 2^(−1,000). The second term is nothing for all practical purposes.
3. So the min-entropy is log₂ 4 = 2 bits, and by (124) there is no safe key in this list, not even a short one.

> safe bits are counted by the min-entropy, and the ordinary entropy can be far above it ……… (125)

A thief with one try at a password is in the same position. Let's say that of 1,000 people 100 use the same popular password and the other 900 all have different ones. The entropy of a password is then 9.3 bits, and yet his first guess is right one time in ten, which is a min-entropy of 3.3 bits.

## Step 9 · Long runs bring the counts together

If the two counts can be so far apart, how could parts 7 and 10 work with the ordinary entropy? The answer is that they looked at long runs of separate draws. Take a coin that shows 1 with the chance 0.1. One toss has the min-entropy log₂(1 ÷ 0.9) = 0.152 bits and the entropy h(0.1) = 0.469 bits.

Now toss it n times. The pattern that a single guess would pick is the one with no 1 at all, and the next likeliest are those with very few 1s. In such a case the guess is lucky. But so few 1s hardly ever come up in a long run, so leave these lucky cases out, as many of them as together have the chance 0.001.

| Tosses | Leave out patterns with fewer 1s than | Min-entropy per toss of what is left |
|---|---|---|
| 1,000 | 72 | 0.380 |
| 10,000 | 908 | 0.440 |
| 1,000,000 | 99,074 | 0.466 |

The number climbs toward 0.469. So for long runs, with a tiny chance of failure allowed, each of the counts gives the entropy per draw, and (103) and (75) hold. For short lists the gap is what you have to pay.

> long run of separate draws, lucky cases left out: min-entropy per draw → ordinary entropy ……… (126)

## Step 10 · Where this leads

You now have every number of the twelve lessons in your hands, and with them the tools that the rest of quantum computing borrows from this field. The next shelf is error correction. It starts from two results of this page. By (76) codes that carry qubits through noise have to exist, and by (104) a code works when it leaves the noise no trace of what it stores. The pages there build such codes one after another, starting with three qubits that protect one.
