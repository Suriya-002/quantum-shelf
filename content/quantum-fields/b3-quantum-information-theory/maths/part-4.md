---
title: Distances: trace distance, fidelity, and the diamond norm
tools: 12
---

This part puts numbers on lesson 3. It plays the referee's game with tables, finds the trace distance as half the straight line between two arrow tips, builds the fidelity from its test, and shows how the two hold each other in check. Then it compares whole processes, and there an entangled partner turns out to see more than any single qubit. The formulas are numbered on from the thirty-six of parts 1 to 3.

## Step 1 · Your chance in the guessing game

Imagine a referee hands you one qubit. It is in state A or in state B, each with even odds, and she has told you what the two states are. You run any test you like that ends in one of two answers. If the first answer comes up you say A, and if the second one comes up you say B.

1. Let a be the chance of the first answer when the state is A, and b the chance of the first answer when it is B.
2. If it was A, which happens half of the time, you are right with chance a. If it was B, you are right when the second answer comes up, with chance 1 − b.
3. Together that is 0.5 × a + 0.5 × (1 − b).

> chance of being right = 0.5 + 0.5 × (a − b) ……… (37)

So the only thing that counts is the difference a − b. A test that treats both states alike has a = b and leaves you at one half, which is a blind guess.

## Step 2 · The largest difference any test can show

You want the test with the largest a − b. Chances are worked out from tables, so look at the difference of the two tables, ρ of A minus ρ of B. (Write it Δ, the Greek letter delta.)

1. Both tables have the trace 1, so Δ has the trace 0. By rule 10a its two numbers λ add up to 0, so they are D and −D for some number D that is not below 0.
2. By rule 10b, Δ = D × |v₁⟩⟨v₁| − D × |v₂⟩⟨v₂|, where |v₁⟩ and |v₂⟩ are its two special columns.
3. For any test, a − b is therefore D times the chance of the first answer for the state |v₁⟩, minus D times the chance of the first answer for the state |v₂⟩.
4. Both of these chances lie between 0 and 1, so their difference is at most 1, and a − b is at most D.
5. The reading that asks for |v₁⟩ or |v₂⟩ has the chances 1 and 0, so it reaches D.

> trace distance D = the largest a − b that any test can show = the number λ of Δ that is not below 0 ……… (38)

> best chance of being right = 0.5 + 0.5 × D ……… (39)

This is the first game of lesson 3. Line 3 holds for every test whatever, also for one that adds helper qubits or lets something happen to the qubit first, because such a test still gives each state a chance for the first answer.

## Step 3 · The picture with two arrows

By (6) the table of a state is built from its arrow, so Δ is built from the difference of the two arrows. Let dx, dy and dz be the differences in x, y and z.

1. Δ = 0.5 × [[dz, dx − dy × i; dx + dy × i, −dz]]. The two 1s of (6) have cancelled.
2. The trace is 0, and m = −0.25 × (dz × dz + dx × dx + dy × dy).
3. By (T10), λ = 0 ± √(0.25 × (dx × dx + dy × dy + dz × dz)), which is half of the length of the line from one arrow tip to the other.

> D = half of the straight line distance between the two arrow tips ……… (40)

Let's say the referee uses 0 as A and plus as B. The tips are (0, 0, 1) and (1, 0, 0), and the line between them has the length √(1 + 1) = √2 = 1.4142. So D = 0.7071, and your best chance is 0.5 + 0.5 × 0.7071 = 0.8536, about 85 times in 100.

::: scene referee

## Step 4 · No process makes two states easier to tell apart

Let the same process happen to the qubit whether it is A or B, for example one of the channels of part 3. Can the trace distance grow?

1. Take the best test for the two states after the process.
2. Running the process first and that test afterwards is a test on the original qubit.
3. By (38) no test on the original qubit shows more than the original D.

> D after a process ≤ D before it ……… (41)

A gate turns both arrows together and keeps the distance of the tips. Noise pulls the tips closer to each other. For 0 and plus, the bit flip channel with f = 0.1 turns the tips into (0, 0, 0.8) and (1, 0, 0), and D falls from 0.7071 to 0.5 × √(0.64 + 1) = 0.5 × √1.64 = 0.6403.

One more fact comes at no cost. For three states A, B and C and any test, a − c = (a − b) + (b − c). So the distance from A to C is at most the distance from A to B plus the distance from B to C, and small errors at most add up.

## Step 5 · Fidelity, the chance of passing the test

The second game of lesson 3 starts from a pure state |ψ⟩ that you want, and it tests what you got. The test asks for |ψ⟩ or its opposite, and |ψ⟩ passes every time.

> F = ⟨ψ| × ρ × |ψ⟩, the chance that the state ρ passes the test for |ψ⟩ ……… (42)

That is formula (2) with |ψ⟩ as the answer. In the picture of the ball, the test is a reading along the arrow of |ψ⟩, so by (11) the chance follows from a shadow.

> F = (1 + c) ÷ 2, where c is the shadow of the arrow of ρ on the arrow of |ψ⟩ ……… (43)

If you want 0 and get plus, the shadow is 0 and F = 0.5. If you want plus and get plus after amplitude damping with g = 0.36, the arrow is (0.8, 0, 0.36), the shadow on plus is 0.8, and F = 0.9.

When both states are mixed there is no test that one of them always passes, and the definition is a more general one, by Armin Uhlmann in 1976. For two qubits' tables ρ and σ it comes out as a short formula, which this page uses without deriving it.

> F = Tr(ρ × σ) + 2 × √(m of ρ × m of σ), with m from (T10) ……… (44)

If one of the two is pure, its m is 0 and the formula goes back to (42).

## Step 6 · How each number holds the other

Let A be the pure state |ψ⟩ and B any state that passes its test with chance F. You can fence D in from both sides.

1. The test for |ψ⟩ is one particular test. It gives the first answer with chance 1 for A and with chance F for B, so it shows the difference 1 − F.
2. D is the largest difference of all tests, so D is at least 1 − F.
3. For the other side, use the arrows. The arrow of A has the length 1, the arrow of B has some length r, and c is the shadow of the second on the first. By Pythagoras the squared distance of the tips is 1 + r × r − 2 × c.
4. r is at most 1, so that is at most 2 − 2 × c, and by (43) this is 4 × (1 − F).
5. By (40), D is half the root of the squared distance, so D is at most √(1 − F).

> 1 − F ≤ D ≤ √(1 − F), when one of the two states is pure ……… (45)

In line 4 the two sides are equal when r = 1. So for two pure states nothing is left open.

> D = √(1 − F), for two pure states ……… (46)

For 0 and plus that gives √(1 − 0.5) = 0.7071, as before. High fidelity and small distance go together, as lesson 3 said, but between the two fences there is a lot of room, and the next step shows why that matters.

## Step 7 · What a fidelity of 99.9 percent can hide

Two labs each build a gate that should leave a qubit in 0 alone, and both report F = 0.999 for that input.

In the first lab the gate does nothing, except that it flips the qubit with chance 0.001. The arrow is (0, 0, 0.998), so D = 0.5 × 0.002 = 0.001.

In the second lab the gate turns the arrow a little too far, every time by the same angle. The state stays pure, so by (46) D = √0.001 = 0.0316, about 32 times as much.

Now run each gate ten times in a row.

1. In the first lab every gate multiplies the arrow by 0.998. After ten of them it is 0.998^10 = 0.98018 long, and the chance of a wrong answer is (1 − 0.98018) ÷ 2 = 0.0099, about ten times 0.001.
2. In the second lab the angles add. One gate has (1 + cos δ) ÷ 2 = 0.999, so cos δ = 0.998 and the angle δ is 3.624 degrees. Ten gates turn by 36.24 degrees, whose cosine is 0.80652, and the chance of a wrong answer is (1 − 0.80652) ÷ 2 = 0.0967, about a hundred times 0.001.

Both gates had the same fidelity, and the trace distance told them apart from the start. Errors that always push in the same direction pile up much faster than errors that come at random.

## Step 8 · Comparing two processes

What you often want to compare is two processes, the gate you asked for and the gate you got. A process has to be judged on its worst input, and the choice of input matters. For the bit flip channel against doing nothing, the input 0 shows D = f, and the input plus shows nothing at all, because plus comes through unharmed.

Is the best single qubit the best you can do? Take the depolarizing channel with q = 0.2 against doing nothing.

1. Any pure input has an arrow of length 1, and the channel makes it 1 − q long. The tips are q apart, so D = q ÷ 2 = 0.1, whichever pure input you choose.
2. Now send in one half of a perfect pair and keep the other half. By (29) nothing happens with chance 1 − 3 × q ÷ 4, and X, Y or Z happens with chance q ÷ 4 each.
3. X, Y and Z on one half turn the perfect pair into three other pair states. The perfect pair is [[0.7071; 0; 0; 0.7071]]. X gives [[0; 0.7071; 0.7071; 0]], Z gives [[0.7071; 0; 0; −0.7071]], and Y gives [[0; −0.7071; 0.7071; 0]] up to a factor in front. The overlap of any two of these four is 0, so they are opposites.
4. The test "is it still the perfect pair?" is passed with chance 1 if nothing was done, and with chance 1 − 3 × q ÷ 4 after the channel. So it shows the difference 3 × q ÷ 4 = 0.15.

> depolarizing channel against doing nothing: q ÷ 2 with a single qubit, 3 × q ÷ 4 with half of a perfect pair ……… (47)

The partner that never went through the channel has made the difference half as large again. That is why the worst case has to include it.

> worst case distance of two channels = the largest D between their outputs, over all inputs, with an untouched partner allowed ……… (48)

This number is one half of the diamond norm of the difference between the two channels, and some books print the norm without the half. It is the right measure for a gate inside a circuit, because there the qubit is usually entangled with others. By (41) and the last line of Step 4, the errors of a whole circuit then at most add.

> error of a circuit ≤ sum of the worst case distances of its gates ……… (49)

## Step 9 · A first look ahead

The theorems that say error correction works are of the form (49). They ask that every gate be closer to the ideal one than a certain threshold, measured by (48). A lab reports fidelities, so there is a gap to bridge, and Step 7 is the reason why people turn errors of the turning kind into random flips on purpose before they do the bridging.
