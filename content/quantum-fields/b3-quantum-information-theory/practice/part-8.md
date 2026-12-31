---
title: Purification and the Schmidt form: a partner for every table, one list for every pair
---

## Practice sums

1. A device makes 0 with chance 0.8 and 1 with chance 0.2. Write down a pure pair that has its table as one half.
2. Find C and E for the pair in sum 1.
3. Write down a second pure pair with the same half, the one you get from an H gate on the partner.
4. How many numbers above 0 does the Schmidt list of [[0.5; 0.5; 0.5; 0.5]] have?
5. Find the Schmidt list of the pair [[0.6; 0; 0; 0.8]]. Which column goes with the larger number?
6. Find the Schmidt list of the pair [[0.7071; 0; 0; −0.7071]]. What happens to the minus sign?
7. Your colleague reads the partner of the pair in sum 1 along X and finds minus. What is the state of your qubit, and what is its arrow?
8. Your qubit is in a pure state. What does (80) say about its partner?
9. You hold two qubits and your friend holds three, all in one pure state. How many numbers can the Schmidt list have at most?
10. Give two different purifications of [[0.5, 0; 0, 0.5]] and the gate on the partner that leads from one to the other.
11. A noisy pair has w = 0.8. How many qubits does its partner need, and what is the entropy of the partner?
12. (Think) Your friend says that your table and his must be the same, because the two of you have the same Schmidt list. Is he right?
13. (Think) Your colleague has read the partner and has not told you. Has anything changed for you?

## Solutions

1. The table is [[0.8, 0; 0, 0.2]], so λ₁ = 0.8 with |0⟩ and λ₂ = 0.2 with |1⟩. By (80) the pair is √0.8 × |0⟩ ⊗ |0⟩ + √0.2 × |1⟩ ⊗ |1⟩ = [[0.8944; 0; 0; 0.4472]].
2. C = 2 × √(0.8 × 0.2) = 2 × √0.16 = 2 × 0.4 = 0.8, and E = h(0.8) = 0.722 ebits.
3. H works on 0.8944 and 0 and turns them into 0.6325 and 0.6325. It turns 0 and 0.4472 into 0.3162 and −0.3162. So the pair is [[0.6325; 0.6325; 0.3162; −0.3162]].
4. One. It is plus next to plus, a split pair, so the list is 1 and 0.
5. The sizes squared are 0.36 and 0.64, and the pair is already in Schmidt form. The larger number is 0.64, and it goes with |1⟩ on both sides.
6. The list is 0.5 and 0.5. The minus sign goes into one of the columns: your columns are |0⟩ and |1⟩, and your friend's are |0⟩ and −|1⟩.
7. Next to minus your numbers are 0.7071 × 0.8944 and −0.7071 × 0.4472. Brought back to the length 1 that is [[0.8944; −0.4472]]. The arrow has z = 0.8 − 0.2 = 0.6 and x = −2 × 0.8944 × 0.4472 = −0.8.
8. The table has the numbers 1 and 0, so (80) has one term, |v₁⟩ ⊗ |0⟩. The partner is split from your qubit. A pure state has no doubt that a partner could explain.
9. Your table has four rows and his has eight. By (85) the list has at most four numbers.
10. The perfect pair [[0.7071; 0; 0; 0.7071]] is one, and H on the partner turns it into [[0.5; 0.5; 0.5; −0.5]]. By (62) that is two dots joined by a line, and it has the same half.
11. The table has the four numbers 0.85, 0.05, 0.05 and 0.05, so the partner needs four states, which is two qubits. By (81) its entropy is that of the noisy pair, 0.848 bits.
12. No. The two tables have the same numbers λ, but each side has its own special columns. In worked example 2 yours were [[0.8; 0.6]] and [[0.6; −0.8]], and his were [[0.6; 0.8]] and [[0.8; −0.6]].
13. No. Your table is the average over her answers, and that average is the table you had before. Only her phone call changes what you know.

## Common mistakes

- Putting λ₁ and λ₂ in front of the terms of (80). The roots belong there, because (10) multiplies each column by its own row.
- Reading the list off the four numbers of any pair. The four sizes squared are the list only if the pair is in Schmidt form.
- Taking the partner for something unique. Every gate on the partner gives another one.
- Taking a note for a Schmidt form. The pair with the note of Step 3 is a purification, but its two states 0 and plus are not opposites, so its two chances are not the list.
- Treating steering as a message. Without the phone call nothing on your side has changed.
- Looking for a Schmidt form of three separate sides. It exists for two sides, and for three it exists only in special cases such as GHZ.

## All results on one sheet

| What | Formula |
|---|---|
| A pure pair with the half ρ | √λ₁ × \|v₁⟩ ⊗ \|0⟩ + √λ₂ × \|v₂⟩ ⊗ \|1⟩ |
| Schmidt form of any pure pair | √λ₁ × \|v₁⟩ ⊗ \|w₁⟩ + √λ₂ × \|v₂⟩ ⊗ \|w₂⟩ |
| Two pure pairs with the same half | differ by a gate on the other side |
| One number in the list | the pair is split |
| Entanglement from the list | E = h(λ₁) |
| Concurrence from the list | C = 2 × √(λ₁ × λ₂) |
| Steering | every list of states that gives ρ can be called up by a reading of the partner |
| Length of the list | at most the number of rows of the smaller side |
| Partner of two matching cards | one qubit, and the three together are GHZ |
