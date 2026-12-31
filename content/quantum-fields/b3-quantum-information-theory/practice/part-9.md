---
title: General measurements: a table for every answer, three answers for two states, gentle readings
---

## Practice sums

1. Write down the two tables of an ordinary reading along Y.
2. Do [[0.7, 0; 0, 0.2]] and [[0.3, 0; 0, 0.8]] form a reading? What does a qubit in 0 answer?
3. A reading has the three tables 0.5 × |0⟩⟨0|, 0.5 × |1⟩⟨1| and 0.5 × I. Check that it is a reading, and say what it does.
4. Two equally likely states have the overlap 0.6. How often can a reading that is never wrong name the state?
5. How often is the best reading right for the same two states if it always has to answer?
6. What is the best chance for a certain answer with the states [[0.9487; 0.3162]] and [[0.9487; −0.3162]]?
7. A gentle reading gives a hint that is right with chance 0.9. What is its strength, and how much is left of the corners?
8. You do a gentle reading of strength 0.6 twice on a qubit in plus and forget both answers. How long is the arrow?
9. A detector catches 8 photons in 10. A photon was sent with chance 0.5, and the detector is silent. How likely was there a photon?
10. In the reading with four answers of Step 9 the first answer comes up half of the time. What do you know about the state, and how often do the other three come up?
11. (Think) Along Z the answer 1 names plus with chance 0.5 when the state is plus. That is more than 0.2929. Why is the reading with three answers still the better one?
12. (Think) You build a reading with 100 answers. Can it tell you more than one bit about a qubit?
13. (Think) Your reading of 0 or plus came out as "I cannot tell". Is it worth trying again on the same qubit?

## Solutions

1. The answers are [[0.7071; 0.7071i]] and [[0.7071; −0.7071i]]. Each column times its row gives [[0.5, −0.5i; 0.5i, 0.5]] and [[0.5, 0.5i; −0.5i, 0.5]].
2. Yes. They add up to I, both are mirror tables, and all their numbers are above 0. A qubit in 0 gives the first answer with the chance 0.7 and the second with 0.3.
3. 0.5 × |0⟩⟨0| + 0.5 × |1⟩⟨1| = 0.5 × I, and together with the third table that is I. The reading does this: it tosses a coin, reads along Z if the coin shows heads, and otherwise says nothing.
4. By (90), 1 − 0.6 = 0.4.
5. By (46), D = √(1 − 0.36) = 0.8, and by (39) the reading is right with the chance 0.5 + 0.4 = 0.9.
6. The overlap is 0.9 − 0.1 = 0.8, so the chance is 1 − 0.8 = 0.2.
7. (1 + g) ÷ 2 = 0.9 gives g = 0.8, and √(1 − 0.64) = 0.6 of the corners is left.
8. Each reading multiplies the corners by 0.8, so the arrow is 0.8 × 0.8 = 0.64 long.
9. Silence has the chance 0.5 × 1 + 0.5 × 0.2 = 0.6. The part with a photon is 0.1, so the answer is 0.1 ÷ 0.6 = 0.167.
10. z = 4 × 0.5 − 1 = 1, so the state is 0. Each of the other directions has the shadow −0.3333, and (1 − 0.3333) ÷ 4 = 0.1667.
11. Because it never names 0. Averaged over the two states it is certain with the chance 0.25, and the reading with three answers is certain with 0.2929, whichever state it was.
12. No. Holevo's bound (71) holds for every reading, and for a single qubit it is at most 1 bit.
13. No. By Step 6 both states have turned into the same state |v₁⟩, so the qubit no longer holds the difference.

## Common mistakes

- Expecting the tables of a general reading to be opposites. Only the tables of an ordinary reading are. With three answers for one qubit they cannot be.
- Forgetting to check that the tables add up to I. If they do not, some cases have no answer or are counted twice.
- Reading the state after the answer off the table A. Different events K can have the same A and leave different states behind.
- Forgetting to bring the state back to the length 1 after an event. The size squared that is missing is the chance of the event.
- Treating the silence of a detector as no information. It is an answer with a table of its own.
- Hoping for a gentle reading that learns a lot and damages nothing. By (91) the two are tied to each other.

## All results on one sheet

| What | Formula |
|---|---|
| Chance of an answer | Tr(A × ρ) |
| Table of an answer from its event | A = K† × K |
| What counts as a reading | mirror tables that add up to I, with no number λ below 0 |
| 0 or plus, never wrong | certain with 0.2929, no answer with 0.7071 |
| Two states with overlap s, never wrong | certain with 1 − s, no answer with s |
| Gentle reading of strength g | right with (1 + g) ÷ 2, corners shrink to √(1 − g × g) |
| Detector that catches with chance η | click [[0, 0; 0, η]], silence [[1, 0; 0, 1 − η]] |
| Four answers at the corners of a pyramid | chance of each = (1 + shadow) ÷ 4 |
| How much a reading can learn | at most χ, however many answers it has |
