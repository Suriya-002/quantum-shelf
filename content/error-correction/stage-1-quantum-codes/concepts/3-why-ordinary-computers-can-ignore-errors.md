---
title: Why an ordinary computer can ignore its errors
---

Imagine you open a photo on your laptop. The photo is many millions of bits, and each bit sits in the memory as a tiny amount of electric charge. If the little cell for a bit is full of charge, that bit is a 1, and if it is empty, the bit is a 0. The laptop is warm, the charge leaks away all the time, and there is electrical noise from everything around it, so the cells are never exactly full and never exactly empty. Yet the photo looks the same every time you open it. So the noise is there, as it is for a qubit, and something makes sure that it does no harm.

To see what that is, look at one cell. Let's say it holds a 1, so it was filled to the top, and after a short while some of the charge has leaked out and it is only four fifths full. Now the memory reads the cell. It does not ask how full the cell is. It only asks whether the cell is more than half full, and four fifths is more than half, so the answer is 1. Then the memory writes that 1 back, which means that it fills the cell to the top again. The leak is gone, and nobody ever noticed it. Your laptop does this with every cell of its memory many times each second, and the same thing happens inside the processor, where each little switch takes in a signal that has become a bit too weak or a bit too strong and hands on a clean one.

This works for two reasons. The first one is that a cell holds tens of thousands of electrons, so losing a few of them changes nothing, and it takes a very unlikely accident to lose half of them before the next time it is filled up. The second one is that a bit has only two values that mean anything. A cell that is four fifths full is not a third kind of bit that somebody might need. It is a 1 with some damage, so the memory can pull it back to the nearest proper value without asking anyone.

Errors do get through now and then. In 1978 two engineers at Intel, Timothy May and Murray Woods, looked into memory chips that lost single bits for no visible reason, and they found that the material around the chips held tiny traces of uranium and thorium. When one of those atoms decayed, it shot out a particle that could empty a cell in one go. The makers cleaned up the material, and computers that must not fail, such as the servers of a bank, store some extra bits next to the data, so that a flipped bit can be found and turned back. Page A4 shows how that works. For your laptop all of this is rare enough that you can forget about it.

::: story 45
0 word ~20 0 a bit in memory
0-0 bar 0 5 40 | charge in the cell | 1 y 1
0 stick 43.4 1 43.4 44 p dash
0 word ~66 0 a qubit
0 ball 66 24 15.5
0-0 arrow 0 1 y
0 says On the left is a memory cell that is full, so it holds a 1. On the right is a qubit in 0.
1-1 bar 0 5 40 | charge in the cell | 0.8 y 0.8 ; 0.2 _ -
1-1 arrow 0.259 0.966 y
1 says Some charge leaks out, and the cell is only four fifths full. The arrow of the qubit has drifted a little as well.
2 word 0 19.5 more than half full?
2-2 card 0 24.5 yes, so it is a 1
2-2 bar 0 5 40 | charge in the cell | 1 g 1
2-2 arrow 0.259 0.966 y
2 says The memory asks one question, whether the cell is more than half full, and then fills it to the top again. Nothing like that happens to the qubit.
3-3 bar 0 5 40 | charge in the cell | 0.75 y 0.75 ; 0.25 _ -
3-3 arrow 0.5 0.866 y
3 says More charge leaks out, and the qubit drifts further from where it already was.
4 card 0 24.5 yes, so it is a 1
4 bar 0 5 40 | charge in the cell | 1 g 1
4 arrow 0.5 0.866 r
4 word 0 34 every small error is
4 word 0 38 wiped out in time
4 note Errors add up here
4 says The cell is full again. The qubit keeps every drift, because each direction of its arrow is a proper state that somebody might have wanted.
cap The memory pulls a damaged bit back to the nearest proper value. A qubit has no nearest proper value.
:::

Now try to do the same thing for a qubit, and both reasons are gone. A qubit in a superposition can point in any direction on the Bloch sphere, and every one of those directions is a proper state. If the arrow has drifted by one degree, the qubit is now in another state that is as good as the old one, and nothing about it looks damaged. There is no nearest proper value to pull it back to. The second problem is the question itself. The memory could ask the cell whether it is more than half full, because asking does no harm to the charge. If you ask a qubit whether it is 0 or 1, it has to become one of the two, and the superposition you wanted to protect is gone.

So both machines have noise, and they differ in what happens next. The ordinary one cleans its bits up after every step, and the quantum one, as described so far, has no way of cleaning up. That is the thing we are missing, and from lesson 6 on we build it. A code gives the qubit a set of proper values that it can be pulled back to, and it gives you a question that you can ask without doing any harm.

::: words
memory cell: The place where a computer keeps one bit, as a small amount of electric charge.
restoring: Reading a bit that has become weak and writing it back at full strength. An ordinary computer does it all the time.
error-correcting memory: Memory that stores some extra bits next to the data, so that a flipped bit can be found and turned back.
:::
