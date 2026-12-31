---
title: Five qubits, and the limits for every code
---

## Practice sums

1. The checks of the five-qubit code answer 0 1 1 1. Which error was it?
2. Work out the pattern of a Y on qubit 2 from those of X and Z.
3. How many cases are there for a code with 11 qubits that repairs two errors?
4. Which k does (90) allow for n = 11 and t = 2?
5. What does (94) say about the smallest n for one stored qubit with distance 5?
6. A code has n = 8, k = 3, d = 3. Check (90) and (94).
7. Multiply ZZZZZ by the check XZZXI. How many letters are left?
8. Does XXXXX have an even number of clashes with ZZXIX?
9. Use (95) to show that a code with n = 10, k = 1 and distance 3 exists.
10. Work out (96) for δ = 0.05, with h(0.05) = 0.2864.
11. (Think) A code has as many patterns as cases, like the five-qubit code. What does such a code do when two qubits have an error?
12. (Think) Your friend claims a code with n = 6, k = 1 and distance 4. Is that possible?
13. (Think) Why does nobody use a random code with 100 qubits, although (95) says that it is good?

## Solutions

1. The table in Step 4 has 0111 for a Y on qubit 5.
2. 1000 + 0101 = 1101.
3. 1 + 3 × 11 + 9 × C(11, 2) = 1 + 33 + 9 × 55 = 529.
4. 529 ≤ 2^(11 − k). Since 2^9 = 512 is too small and 2^10 = 1,024 is enough, k = 1. A code with these numbers exists.
5. n ≥ 1 + 2 × 4 = 9. The counting limit is stricter here, and the smallest code has 11 qubits.
6. 1 + 24 = 25 ≤ 2^5 = 32, and 8 − 3 = 5 ≥ 4. Both hold.
7. Place by place: Y, I, I, Y, Z, up to a sign. Three letters are left.
8. ZZXIX has two Zs, so there are two clashes. Even, and it has to be, since ZZXIX is a check.
9. The sum is 3 × 10 + 9 × 45 = 30 + 405 = 435, and 2^9 = 512. So it exists.
10. 1 − 0.2864 − 1.585 × 0.05 = 1 − 0.2864 − 0.0793 = 0.634.
11. Every pattern stands for some single error, so it repairs the wrong thing every time. A code with patterns to spare could at least notice some of these cases.
12. No. By (94), n − k = 5 would have to be at least 2 × 3 = 6.
13. Its checks touch about three quarters of all qubits, so asking one takes about 75 CNOTs with errors of their own, and nobody knows a fast way to find the error from the pattern.

## Common mistakes

- Forgetting the case in which nothing happened. It needs a pattern too.
- Reading a limit as a promise. (89), (90) and (94) say what is impossible, and only (95) says what exists.
- Using (90) as a proof against degenerate codes. For those, (94) is the one that counts.
- Mixing up d and t. For t errors you need d = 2 × t + 1.
- Using ordinary logarithms in (96). They are to the base 2 there.

## All results on one sheet

| What | Formula |
|---|---|
| Single errors, one stored qubit | 1 + 3 × n ≤ 2^(n − 1) |
| Hamming bound | sum of 3^j × C(n, j) up to t ≤ 2^(n − k) |
| Five-qubit code | XZZXI, IXZZX, XIXZZ, ZXIXZ, distance 3 |
| Its stored gates | XXXXX and ZZZZZ |
| Singleton bound | n − k ≥ 2 × (d − 1) |
| Gilbert-Varshamov bound | exists if the sum of 3^j × C(n, j) from 1 to d − 1 is at most 2^(n − k) |
| Long codes, exists | k ÷ n = 1 − h(δ) − 1.585 × δ |
| Long codes, impossible above | 1 − 2 × δ |
