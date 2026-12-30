---
title: Two sources, relative entropy and Gibbs' inequality
---

## Example 1 · The nightly build

Take the nightly build of Tool 5, and call the machine A and the result B. You want all five amounts of this part, H(A), H(B), H(B given A), H(A, B) and I(A ; B). The table of chances is the one from Tool 5.

| | Passed | Failed | Machine alone |
|---|---|---|---|
| Old machine | 0.08 | 0.12 | 0.2 |
| New machine | 0.72 | 0.08 | 0.8 |
| Result alone | 0.8 | 0.2 | 1 |

1. H(A). The machine is the old one with chance 0.2 and the new one with chance 0.8. By the table in Step 6 of part 1, a source with the chances 0.8 and 0.2 has 0.722 bits.
2. H(B). The build passes with chance 0.8 and fails with chance 0.2. These are the same two chances, so H(B) = 0.722 bits as well.
3. Given the old machine, by rule 5c: passed 0.08 ÷ 0.2 = 0.4 and failed 0.12 ÷ 0.2 = 0.6. The chances 0.6 and 0.4 give 0.971 bits.
4. Given the new machine: passed 0.72 ÷ 0.8 = 0.9 and failed 0.08 ÷ 0.8 = 0.1. The chances 0.9 and 0.1 give 0.469 bits.
5. By (13), each row's entropy times the chance of that row: 0.2 × 0.971 + 0.8 × 0.469 = 0.1942 + 0.3752 = 0.569 bits.
6. By (15): H(A, B) = 0.722 + 0.569 = 1.291 bits.
7. By (17): I(A ; B) = 0.722 − 0.569 = 0.153 bits.
8. Check with (18): 0.722 + 0.722 − 1.291 = 0.153.

Answer: H(A) = 0.722, H(B) = 0.722, H(B given A) = 0.569, H(A, B) = 1.291 and I(A ; B) = 0.153 bits. Lines 3 and 4 are worth a second look. Before you know the machine, the result holds 0.722 bits of doubt. If your colleague tells you it was the old machine, your doubt goes up to 0.971 bits, because that machine fails more often than it passes and you can no longer count on a pass. If she tells you it was the new one, your doubt drops to 0.469 bits. Over many nights the average is 0.569 bits, which is below 0.722, as (26) says it has to be.

## Example 2 · The wrong chances, both ways round

Your health check says OK with chance 0.9 and FAIL with chance 0.1, but let's say you planned for even odds and store one bit for every line. You want the waste per line. Then you want the waste in the opposite case, where the truth is even odds and you planned for 0.9 and 0.1. The plan is formula (20) twice, with the true chances in front each time.

1. Truth 0.9 and 0.1, plan 0.5 and 0.5. For OK: 0.9 ÷ 0.5 = 1.8, and log₂ 1.8 = 0.25527 ÷ 0.30103 = 0.848. For FAIL: 0.1 ÷ 0.5 = 0.2, and log₂ 0.2 = −0.69897 ÷ 0.30103 = −2.322.
2. By (20): 0.9 × 0.848 + 0.1 × (−2.322) = 0.763 − 0.232 = 0.531 bits.
3. Check with (22): log₂ 2 − H = 1 − 0.469 = 0.531.
4. Truth 0.5 and 0.5, plan 0.9 and 0.1. For OK: 0.5 ÷ 0.9 = 0.55556, and log₂ 0.55556 = −0.25527 ÷ 0.30103 = −0.848. For FAIL: 0.5 ÷ 0.1 = 5, and log₂ 5 = 0.69897 ÷ 0.30103 = 2.322.
5. By (20): 0.5 × (−0.848) + 0.5 × 2.322 = −0.424 + 1.161 = 0.737 bits.
6. Check with (19). By (5), a plan for 0.9 and 0.1 spends 0.152 bits on an OK and 3.322 bits on a FAIL. With even odds the average cost is 0.5 × 0.152 + 0.5 × 3.322 = 0.076 + 1.661 = 1.737 bits, and the true entropy is 1 bit, so the waste is 0.737.

Answer: 0.531 bits per line one way round and 0.737 the other. Both are above 0, as (21) says, and they differ, so the order inside D(p ‖ q) has to be kept. The second mistake costs more because you planned a long code for FAIL and it turns up half the time.

## Example 3 · A wall of lockers with a favourite

Let's say the station has six lockers, and the attendant puts half of all parcels into locker 1 because it is nearest to her desk, and spreads the rest evenly over the other five. You want the entropy of the locker number, and how far it falls short of the most that six lockers can hold.

1. Locker 1 has chance 0.5 and each of the other five has 0.5 ÷ 5 = 0.1. Check with rule 1a: 0.5 + 5 × 0.1 = 1.
2. Information in locker 1: log₂ 2 = 1 bit. Information in any other locker: log₂ 10 = 1 ÷ 0.30103 = 3.322 bits.
3. By (7): H = 0.5 × 1 + 5 × 0.1 × 3.322 = 0.5 + 1.661 = 2.161 bits.
4. By (23), the most that six lockers can hold is log₂ 6 = 2.585 bits, the number from example 2 of part 1. The shortfall is 2.585 − 2.161 = 0.424 bits.
5. Check with (22), which says the shortfall is D(p ‖ even chances). Each even chance is 1/6. For locker 1: 0.5 ÷ (1/6) = 3, and log₂ 3 = 0.47712 ÷ 0.30103 = 1.585. For any other locker: 0.1 ÷ (1/6) = 0.6, and log₂ 0.6 = −0.22185 ÷ 0.30103 = −0.737.
6. By (20): 0.5 × 1.585 + 5 × 0.1 × (−0.737) = 0.7925 − 0.3685 = 0.424 bits.

Answer: 2.161 bits, which is 0.424 below the 2.585 bits of six equally likely lockers. In practice you would ask about locker 1 first, and half of the time that one question ends the search.

## Example 4 · Rounding a report off

Let's say you write a finer report than before, with three values, dry, light rain and heavy rain, while your friend still writes rainy or dry. Over a long run the chances are these.

| | His report: rainy | His report: dry | Your report alone |
|---|---|---|---|
| Yours: dry | 0.05 | 0.45 | 0.5 |
| Yours: light rain | 0.20 | 0.05 | 0.25 |
| Yours: heavy rain | 0.25 | 0 | 0.25 |
| His report alone | 0.5 | 0.5 | 1 |

You want to know how much your report tells you about his, and how much of that is left when you round your report off to rain or dry.

1. Check with rule 5a: 0.05 + 0.45 + 0.20 + 0.05 + 0.25 + 0 = 1.
2. Given dry, his report says rainy with chance 0.05 ÷ 0.5 = 0.1, which leaves 0.469 bits. Given light rain it says rainy with chance 0.20 ÷ 0.25 = 0.8, which leaves 0.722 bits. Given heavy rain it says rainy with chance 0.25 ÷ 0.25 = 1, so his report is certain and 0 bits are left.
3. By (13): 0.5 × 0.469 + 0.25 × 0.722 + 0.25 × 0 = 0.2345 + 0.1805 + 0 = 0.415 bits.
4. His report alone is a fair question worth 1 bit. By (17): I(A ; B) = 1 − 0.415 = 0.585 bits.
5. Now round off. The summary C says rain whenever your report says light rain or heavy rain. By rule 5b its row is the two rain rows added: 0.20 + 0.25 = 0.45 with his rainy, and 0.05 + 0 = 0.05 with his dry. The row for dry stays as it is.
6. The table of C and B now has the cells 0.45 and 0.05 in one row and 0.05 and 0.45 in the other, which is the table of the two towns. So I(C ; B) = 0.531 bits, by Step 5.
7. The difference is 0.585 − 0.531 = 0.054 bits.

Answer: your full report tells you 0.585 bits about his and the rounded one tells you 0.531, so rounding lost 0.054 bits, and (28) said it could not gain any. The loss comes from the two rain rows. Light rain put his report at eight in ten and heavy rain made it certain, and once the two are merged you only know nine in ten for both.

## Example 5 · Two qubits

Your colleague's device prepares two qubits at a time and always makes them opposite, 0 with 1 or 1 with 0, with even odds. She hands one of the two to you and keeps the other, and each of you reads along Z. You want to know what the two readings share.

1. The table of the two readings: 0 with 1 has chance 0.5, 1 with 0 has chance 0.5, and the two pairs with equal readings have chance 0.
2. Each reading alone is 0 or 1 with even odds, so H(A) = H(B) = 1 bit.
3. By (12), the pair has two possible values with chance 0.5 each, and pairs that never happen add nothing, so H(A, B) = 1 bit.
4. By (18): I(A ; B) = 1 + 1 − 1 = 1 bit. By (15): H(B given A) = 1 − 1 = 0 bits.

Answer: the readings share 1 bit and no doubt is left over, which is the most that two one-bit readings can share. The singlet of the quantum page gives this same table when both of you read along Z, and its two halves share 2 bits. The second bit shows when both of you read along X. The singlet still gives opposite answers there, while the two qubits of this example give answers that have nothing to do with each other.
