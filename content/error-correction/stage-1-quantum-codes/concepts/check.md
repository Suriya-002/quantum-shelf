1. Your program runs to the end and gives you an answer. Can you tell from the machine whether an error happened on the way? No. The machine does not notice an error, and it hands you a wrong answer in the same way as a right one.
2. Could you get rid of all errors by shielding a qubit from everything around it? No. A qubit that nothing can reach is a qubit on which you can do no gates, and every wire to it lets errors in.
3. A memory cell in your laptop has lost a fifth of its charge. Is the bit damaged for good? No. The memory asks whether the cell is more than half full and then fills it up again.
4. A machine makes two errors in a thousand gates. How many runs of a program with a thousand gates are clean? About 14 in 100.
5. Which three parts of the majority vote fail for a qubit? You cannot copy an unknown state, you may not look at it, and its errors can have any size.
6. In the bit-flip code both checks say "differ". Which qubit has the error? The second one, because it is the only qubit that is in both pairs.
7. A qubit of the bit-flip code has a Z error. What do the checks say? They say "same" both times, because a Z error changes no 0 and no 1.
8. In Shor's code, do you have to know whether a Z error was on qubit 7, 8 or 9? No. All three do the same thing to the state, and one Z gate anywhere in that group repairs it.
9. A pulse turns a qubit of the code 40 degrees too far. What is left of that after the checks? Either nothing at all or a full X error. In both cases nothing of 40 degrees is left.
10. A code has distance seven. How many errors can it repair? Three, because after three errors you are still on the near side.
11. A check and an error have two clashes. Does the error change the answer of the check? No. Only an odd number of clashes turns the answer around.
12. A program entangles a thousand qubits with H gates and CNOTs only. Can an ordinary computer follow it? Yes. It keeps a list of rows with letters, and each gate only changes some letters.
13. Two checks of a CSS code, one made of Xs and one made of Zs, share three qubits. Is that allowed? No. They would have three clashes, which is an odd number, so they do not get along.
14. Why can no code with four qubits repair every single error? There are 13 cases to tell apart, and three checks can give only 8 patterns.
15. Your qubits have an error in 6 rounds out of 100, and you put Steane's code inside itself once more. Does the stored qubit get better? No. You are above the threshold, so every level makes it worse.
16. The small questions in the Bacon-Shor code have random answers. How do you still learn something from them? You count how many of the three answers were "differ". Whether that number is even or odd is the answer of the big check.
17. Your friend holds one qutrit of the three-qutrit code. What does he know about the stored value? Nothing. He finds 0, 1 or 2 with even odds, whatever is stored.
