---
title: Five qubits, and what no code can do
---

Imagine somebody pays for every qubit you use, and he asks you what the smallest code is that repairs any single error. Shor's code has nine qubits and Steane's has seven, so he wants to know whether six would do, or five, or four. You can answer him by counting, before you have any idea what such a code would look like.

First count what can happen. If the code has four qubits, the error can be on any of the four, and on each of them it can be X, Y or Z. That makes twelve errors, and with the case where nothing happened it is thirteen. Your checks have to tell these thirteen cases apart, because each of them needs its own repair. Now count what the checks can say. Four qubits that store one qubit have room for three checks, each check has two answers, and three of them together can give eight different patterns. Eight patterns cannot stand for thirteen cases, so four qubits are not enough. With five qubits there are fifteen errors and the case of nothing, which makes sixteen, and there are four checks, which give sixteen patterns. It fits exactly, with not a single pattern left over.

That a count fits does not mean that the code exists, but this one does. In 1996 two groups found it independently, Raymond Laflamme, Cesar Miquel, Juan Pablo Paz and Wojciech Zurek in one, and Charles Bennett, David DiVincenzo, John Smolin and William Wootters in the other. Its first check is X Z Z X I, and you get the other three by moving all the letters one place to the right, with the last one coming back in at the front. Every single error on every qubit gives a pattern of its own. The checks mix Xs and Zs in one row, so this is not one of the CSS codes from the last lesson, and it cannot be taken apart into two ordinary codes.

::: story 47
0 word 0 0 cases to tell apart
0 word 0 14.6 patterns the checks can give
0-0 grid 0 4.4 16 4.2/.9 | y13
0-0 grid 0 19 16 4.2/.9 | l8 _5
0-0 word 0 27 four qubits, three checks
0 says With four qubits there are 13 cases, 12 errors and nothing at all. Three checks can only give 8 patterns, so it cannot work.
1 grid 0 4.4 16 4.2/.9 | y16
1 grid 0 19 16 4.2/.9 | l16
1-1 word 0 27 five qubits, four checks
1 says With five qubits there are 16 cases and 16 patterns. There is one pattern for each case and none left over.
2 strings#s 0 27.4 4.2/.6 | XZZXI ; IXZZX ; XIXZZ ; ZXIXZ
2 says This is the code. The first check is moved along by one place to get the second, and so on.
3 word 32 28 an X error on qubit 1
3 lit s r 4.1
3 card 32 32.4 0 0 0 1
3 says An X error on qubit 1 clashes only with the last check, so its pattern is 0, 0, 0, 1.
4 word 32 38.4 a Y error on qubit 1
4 card 32 42.8 1 0 1 1
4 lit s r 1.1 3.1 4.1
4 says A Y error on the same qubit clashes with three checks and has the pattern 1, 0, 1, 1. All fifteen errors have different patterns.
4 note Nothing left over
cap In a pattern, 0 stands for "same" and 1 for "differ".
:::

The count gives a limit for larger codes too, and it is named after Hamming, who had used the same argument for ordinary codes. If you want to repair more errors or store more qubits, the number of cases grows, and the checks have to keep up with it. There is one loophole in it. In a degenerate code several errors share one repair, so they can share one pattern as well, and the count no longer proves anything. People have looked for a code that slips under the limit in this way, and so far nobody has found one.

A second limit has no loophole. Let's say you have a code that can lose any two of its qubits, which is what distance three gives you, and let's say it has only four qubits. Then you could give two of them to your friend and two to your colleague. Your friend is missing two qubits, so he can rebuild what you stored. Your colleague is missing two qubits as well, so she can rebuild it too. Now there are two copies of a state that nobody knows, and that is forbidden. So a code on four qubits with distance three cannot exist, not even a degenerate one. Textbooks call this the Singleton bound, and the five-qubit code sits exactly on it.

So much for what cannot be done. In the other direction there is good news. If you pick the checks at random, only taking care that they get along with each other, you will most likely end up with a good code. With a hundred qubits, for example, there is a code that stores forty of them and still has distance eleven, so it repairs any five errors. This was known early on, and still nobody uses such random codes. Each of their checks touches about three quarters of the qubits, so a single check would take 75 gates with errors of their own, and when the answers come in, there is no quick way to work out which error they stand for. The codes of the later stages are chosen because their checks are small and their answers can be read quickly.

::: words
five-qubit code: The smallest code that repairs any single error. It has one stored qubit and four checks.
quantum Hamming bound: A limit from counting. The checks need at least as many patterns as there are cases to tell apart.
quantum Singleton bound: A limit from losing qubits. If any two could be lost from four, two people could each rebuild the same unknown state.
Gilbert-Varshamov bound: A promise in the other direction. It says how good a code is certain to exist, because random checks are good enough.
:::
