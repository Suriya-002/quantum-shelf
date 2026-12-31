---
title: Small errors become whole errors, or none at all
---

Imagine a pulse is too strong, and it turns the second qubit of your bit-flip code too far by 40 degrees. That is a bad pulse, much worse than on a real chip, and I take it so that the numbers are easy to see. An X error would have been a turn by 180 degrees, so this is only a part of one. It is the third wall from lesson 5. Your checks know the answers "same" and "differ" and nothing in between, so it looks as if they had no way to report that a qubit has been turned by 40 degrees.

Look at what the turn has done to the state. On the Bloch sphere every turn around the X direction can be put together from two things, doing nothing and a full X flip, with a certain weight on each. For a small turn nearly all the weight is on doing nothing, and for half a turn all of it is on the flip. So after the bad pulse your three qubits are in a superposition of two situations. In the first one nothing has happened, and in the second one qubit two has been flipped completely. You never asked for this superposition, but it is a perfectly good quantum state, and it is what a qubit that is off by 40 degrees is.

Now you ask your two questions. In the first situation the answers would be "same" and "same", and in the second one they would be "differ" and "differ". So the answers can tell the two situations apart, and that makes this a reading like any other. The qubits have to choose. In 88 cases out of 100 the answers are "same" and "same", and in that moment the second situation is gone, which means that the turn by 40 degrees is gone as well. The error has been undone because you asked. In the other 12 cases the answers are "differ" and "differ", and then the first situation is gone, and qubit two has a full X error, exactly as if it had been flipped from the start. Your answers name it, you flip it back, and all is well again.

So the check does two jobs. It finds the error, and it turns an error of any size into either no error or a whole one. You do not have to know how large the turn was, and you do not have to repair a turn by 40 degrees, which you could never do because you do not know that it was 40. After the check there is nothing left that is half wrong. And the chances work in your favour, because a small turn almost always goes back to nothing. For a pulse that is off by 1 degree, the full flip comes out fewer than once in 10,000 tries.

::: story 47
0 ball 20 22 16.5
0-0 arrow 0 1 y
0 word ~20 43 qubit 2
0 says The second qubit of a stored 0. Its arrow points to 0, as it should.
1-2 arrow 0.643 0.766 r
1 says A bad pulse turns it by 40 degrees. It is not a full flip, and none of your answers is called "40 degrees".
2-2 bar 46 6 40.8 | nothing happened | 0.883 g 0.88
2-2 bar 46 19 40.8 | a full X flip | 0.117 r 0.12
2 word 46 0 the two situations
2 says The turned state is a superposition of two situations. Most of the weight is on "nothing happened", and the rest is on "flipped completely".
3-3 arrow 0 1 g
3 bar 46 6 40.8 | same, same: 88 in 100 | 0.883 g 0.88
3-3 word 46 34 The turn is gone.
3 says You ask the two checks. In 88 cases out of 100 both say "same", and the qubit is back where it was before the bad pulse.
4 arrow 0 -1 r
4 bar 46 19 40.8 | differ, differ: 12 in 100 | 0.117 r 0.12
4 word 46 34 A whole X error,
4 word 46 38 easy to repair
4 note Nothing in between
4 says In the other 12 cases both say "differ". The error has grown to a full X error, and the answers tell you where it is.
cap The check decides between the two situations. After it there is no error of 40 degrees left.
:::

Until now this was about a turn around the X direction. A turn around the Z direction is a superposition of doing nothing and a full Z error in the same way. And here is the fact that makes quantum error correction possible. Whatever happens to a single qubit, however strange it is, as long as it is still a qubit with two levels afterwards, can be put together from four things, which are doing nothing, an X error, a Z error and both of them together. A pulse with the wrong angle, a drifting phase, the loss of energy to the surroundings, or somebody taking the qubit out and putting a fresh one in its place, all of these are some superposition of the four, sometimes with the environment as a partner. So when your code can find and repair a full X error, a full Z error and both together, it can repair everything that can happen to that qubit. You do not need one repair for each way in which a qubit can go wrong. You need three.

There is one kind of small error where you have to be careful. Let's say all your pulses are off by 1 degree in the same direction, and you wait for ninety gates before you ask any question. By then the turns have added up to 90 degrees, and the full flip comes out half of the time. If you ask after every few gates, the turns are wiped out before they can add up. So the size of the error matters less than how often you ask.

::: words
superposition of situations: After a small error the qubits are partly in the situation where nothing happened and partly in the one where a full error happened.
discretization: The check turns an error of any size into a whole error or into none.
the four things: Nothing, X, Z and both together. Everything that can happen to one qubit is made of these.
:::
