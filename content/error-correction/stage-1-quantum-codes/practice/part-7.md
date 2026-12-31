---
title: Clifford gates: following letters in place of numbers
---

## Practice sums

1. What does an H gate do to the check XZ if it acts on qubit 2?
2. A CNOT from 1 to 2 acts on the check XZ. What comes out? Start from XI times IZ.
3. What do two S gates in a row do to X? Which gate is that?
4. Two qubits have the checks XI and IX. Which state is it? What are the checks after a CNOT from 1 to 2?
5. A state has the checks XX and ZZ. Somebody reads qubit 2 along X. Is the answer random or certain?
6. How many bits does the list of letters need for 1,000 qubits?
7. A Z error sits on the target of a CNOT. Where is it after the gate?
8. A Y error sits on the dot of a CNOT from 1 to 2. What is the error after the gate?
9. How many strings can a check become after 12 T gates?
10. Which checks does the state |01⟩ have?
11. (Think) A helper starts in 0 and gets CNOTs from two qubits. An X error hits the helper between the two CNOTs. What happens to the qubits of the code? And what would a Z error on the helper do?
12. (Think) Your friend says that his laptop can follow a quantum computer with 5,000 entangled qubits. When is he right?
13. (Think) Why is it no surprise that the T gate is the one that breaks (64)?

## Solutions

1. The Z on qubit 2 becomes an X, so XZ becomes XX.
2. XI → XX and IZ → ZZ. The product is (X × Z)(X × Z) = (−iY)(−iY) = −YY.
3. X → Y → −X. Z stays. That is what a Z gate does, and S × S = Z.
4. Plus and plus, |++⟩. XI becomes XX, and IX stays, so the checks are XX and IX. Their product is XI, so it is still |++⟩. The CNOT has done nothing.
5. The question is IX. It clashes with ZZ at place 2, once, so the answer is random.
6. 1,000 × 2,001 = 2,001,000 bits, about a quarter of a megabyte.
7. On both qubits, because IZ → ZZ.
8. Y is an X and a Z together. The X spreads to both, the Z stays on the dot. So it is a Y on qubit 1 and an X on qubit 2.
9. 2^12 = 4,096.
10. ZI and −IZ.
11. An X on the target of a CNOT stays there, so the qubits of the code are not touched, and only the answer is wrong. A Z on the helper moves back through every CNOT that comes later, so one qubit of the code gets a Z error.
12. If the program has only Clifford gates and readings, or a small number of T gates besides. Entanglement is no obstacle.
13. With Clifford gates alone an ordinary computer can follow everything. So whatever makes a quantum computer more powerful has to be a gate that does not turn letters into letters.

## Common mistakes

- Sending the Z the wrong way through a CNOT. It moves from the target to the dot.
- Dropping signs. H turns Y into −Y, and S turns Y into −X.
- Forgetting to multiply the other clashing checks by R in (70). If you only replace R, the list no longer goes together.
- Thinking that a random answer means noise. The state was perfect, and the question did not go together with its checks.
- Counting qubits in place of T gates when you estimate the work.

## All results on one sheet

| What | Formula |
|---|---|
| Check after a gate | S′ = U × S × U† |
| H | X → Z, Z → X, Y → −Y |
| S | X → Y, Y → −X, Z → Z |
| CNOT from 1 to 2 | XI → XX, IX → IX, ZI → ZI, IZ → ZZ |
| Perfect pair | checks XX and ZZ |
| Reading, no odd clash | certain, and the checks stay |
| Reading, odd clash with R | random, R is replaced by ±Z_j, and other clashing checks are multiplied by R |
| Memory for n qubits | n × (2 × n + 1) bits |
| T | X → 0.7071 × (X + Y) |
| t gates of the kind T | up to 2^t strings |
| Number of Clifford gates | 24 on one qubit, 11,520 on two |
| Error before a gate | the same as U × E × U† after it |
