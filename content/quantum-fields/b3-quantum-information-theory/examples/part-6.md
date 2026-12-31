---
title: Resource theories: entanglement, coherence, magic
---

## Example 1 · The coherence of a pure state

You have the state [[0.8; 0.6]]. You want its coherence.

::: steps 42
0 ball 17 20 15.5
0 arrow 0.96 0.28
0 sum coherence = ?
0 says You have a pure state, and its arrow points mostly toward plus and a little toward 0.
1 bar 42 0 44.8 | a reading along Z | 0.64 y ; 0.36 b
1 sum 0.8 × 0.8 = 0.64 and 0.6 × 0.6 = 0.36
1 says The diagonal of its table holds the chances along Z, 0.64 for 0 and 0.36 for 1.
2 bar 42 10.6 44.8 | doubt about that reading | 0.943 l
2 sum h(0.64) = 0.943
2 says So the doubt about a reading along Z is 0.943 bits.
3 bar 42 21.2 44.8 | entropy of the state | 0 p 0
3 sum S(ρ) = 0
3 says The state is pure, so the state itself holds no doubt at all.
4 bar 42 31.8 44.8 | coherence | 0.943 g
4 sum 0.943 − 0 = 0.943
4 says The doubt that does not come from a mixture is the coherence. Here it is all of it, 0.943 bits.
A note 0.943 bits
A sum 0.943 bits, and plus has 1
A says Plus has a full bit. This state has a little less, because its two parts are not equally large.
cap The arrow is the state with the numbers 0.8 and 0.6. In the bar on top yellow is the chance of 0 and blue is the chance of 1.
:::

1. The diagonal of its table is 0.64 and 0.36.
2. h(0.64) was worked out in practice sum 1 of part 5: 0.943 bits.
3. The state is pure, so S(ρ) = 0.
4. By (65) the coherence is 0.943 − 0 = 0.943 bits.

Answer: 0.943 bits, a little less than the full bit of plus, because its two parts are not equally large.

## Example 2 · Coherence after a loss of energy

Plus goes through amplitude damping with g = 0.36 and comes out as [[0.68, 0.4; 0.4, 0.32]]. You want to know how much of its one bit of coherence is left.

::: steps 65
0 ball 16 17.5 13.5
0 arrow 1 0 l
0 arrow 0.8 0.36
0 tab#t 50 4.3 [[0.68, 0.4; 0.4, 0.32]] | after the loss
0 sum How much of 1 bit is left?
0 says Plus, the blue arrow, had one bit of coherence. It has lost some energy, and the white arrow is what came out.
1 lit t y 11 22
1.1 bar 0 35 86.8 | doubt about a reading along Z | 0.904 l
1 sum 0.68 × 0.5564 + 0.32 × 1.6439 = 0.3784 + 0.5260 = 0.904
1 says The diagonal gives the chances 0.68 and 0.32 along Z. The doubt about that reading is 0.904 bits.
2 bar 42 22 44.8 | the numbers λ | 0.9386 y ; 0.0614 b -
2 sum √0.7696 = 0.8773 and (1 + 0.8773) ÷ 2 = 0.9386
2 says The white arrow is 0.8773 long, and that gives the numbers 0.9386 and 0.0614.
3 bar 0 45.4 86.8 | where the doubt comes from | 0.333 k mixture 0.333 ; 4:0.571 g coherence 0.571
3 sum 0.9386 × 0.0914 + 0.0614 × 4.0256 = 0.0858 + 0.2472 = 0.333
3 says So the state itself holds 0.333 bits of entropy. That part of the doubt comes from the mixture.
4 sum 0.904 − 0.333 = 0.571
4 says Take it away from the 0.904, and what is left is coherence, 0.571 bits.
A bar 0 55.8 86.8 | coherence of plus before the loss | 1 g 1
A note 0.571 bits are left
A sum 0.571 of 1 bit
A says The loss has mixed the state and has also made 0 more likely. Both cost coherence.
cap The two bars in the middle are equally long. The lower one is the upper one, cut into the part from the mixture and the coherence.
:::

1. The doubt along Z, with one more place in the logs: 1 ÷ 0.68 = 1.47059, and log₂ 1.47059 = 0.16749 ÷ 0.30103 = 0.5564. 1 ÷ 0.32 = 3.125, and log₂ 3.125 = 0.49485 ÷ 0.30103 = 1.6439. So h(0.68) = 0.68 × 0.5564 + 0.32 × 1.6439 = 0.3784 + 0.5260 = 0.904 bits.
2. The arrow is (0.8, 0, 0.36), with the length √(0.64 + 0.1296) = √0.7696 = 0.8773, so the larger λ is (1 + 0.8773) ÷ 2 = 0.9386.
3. 1 ÷ 0.9386 = 1.06542, and log₂ 1.06542 = 0.02752 ÷ 0.30103 = 0.0914. 1 ÷ 0.0614 = 16.28664, and log₂ 16.28664 = 1.21183 ÷ 0.30103 = 4.0256. So S(ρ) = 0.9386 × 0.0914 + 0.0614 × 4.0256 = 0.0858 + 0.2472 = 0.333 bits.
4. The coherence is 0.904 − 0.333 = 0.571 bits.

Answer: 0.571 bits are left of 1. The loss has raised the entropy of the state and has also made 0 more likely, and both of these cost coherence.

## Example 3 · Inside or outside the pyramid?

Three qubits have the arrows (0.5, 0.3, 0.1), (0.6, 0.5, 0.2) and (0.7071, 0, 0.7071). You want to know which of them can be made with the free tools of the magic bookkeeping.

::: steps 41
0 word 0 0 first: (0.5, 0.3, 0.1)
0 word 0 11.6 second: (0.6, 0.5, 0.2)
0 word 0 23.2 third: (0.7071, 0, 0.7071)
0 ball 75.6 17.6 10.6
0 diamond
0 sum Which of them can you make for free?
0 says Three qubits have three arrows. Add the three parts of each arrow and see whether the sum goes above 1.
1 bar 0 3.6 50/1.5 | 0.5 y ; 0.3 b ; 0.1 r -
1.1 word 51.4 4.4 0.9
1 sum 0.5 + 0.3 + 0.1 = 0.9
1 says The parts of the first arrow add up to 0.9. That is not more than 1, so its tip lies inside the pyramid.
2 bar 0 15.2 50/1.5 | 0.6 y ; 0.5 b ; 0.2 r -
2.1 word 51.4 16 1.3
2 sum 0.6 + 0.5 + 0.2 = 1.3 and 0.36 + 0.25 + 0.04 = 0.65
2 says The second adds up to 1.3 and lies outside. Its length squared is 0.65, so it is still inside the ball and a valid state.
3 bar 0 26.8 50/1.5 | 0.7071 y ; 0.7071 r
3.1 word 51.4 27.6 1.41
3 sum 0.7071 + 0 + 0.7071 = 1.4142 and √(0.5 + 0.5) = 1
3 says The third adds up to 1.4142, so it lies outside too. Its length is 1.
1 stick 33.33 2.8 33.33 9.8 p dash
2 stick 33.33 14.4 33.33 21.4 p dash
3 stick 33.33 26 33.33 33 p dash
1 word ~34 -0.4 limit 1
4 arrow 0.7071 0.7071 r
4 sum H and S move a T state onto this arrow
4 says On the ball the third arrow points halfway between 0 and plus and sticks out of the green pyramid. H and S are free and move a T state onto it, so it holds as much magic.
A card 51.4 8 free
A card 51.4 19.6 magic
A card 51.4 31.2 magic
A note One of three is free
A sum 0.9 is free, 1.3 and 1.4142 hold magic
A says The first one is free, and the other two hold magic. The second shows that a state can hold magic without being pure.
cap Yellow, blue and red are the three parts of an arrow. The dashed line on each bar is the limit 1. The ball shows the pyramid from the front, with the third arrow.
:::

1. First: 0.5 + 0.3 + 0.1 = 0.9, which is not more than 1. It is free.
2. Second: 0.6 + 0.5 + 0.2 = 1.3. It lies outside the pyramid. Its length squared is 0.36 + 0.25 + 0.04 = 0.65, so it is a valid state inside the ball.
3. Third: 0.7071 + 0 + 0.7071 = 1.4142. It lies outside too, and its length is 1.
4. The third one is the arrow halfway between the tips of 0 and plus, stretched to full length. H and S move the T state onto it, so it holds as much magic as a T state.

Answer: the first is free, and the other two hold magic. A state does not have to be pure to hold magic, but its tip has to lie close enough to the surface and away from the six corners.

## Example 4 · A T gate with numbers

Your data qubit is [[0.6; 0.8]], and you spend a T state on it. You want to follow both answers of the reading.

::: steps 45
0 tab 0 4.3 [[0.6; 0.8]] | your qubit
0 sum Does the T gate work for both answers?
0 says You want to put a T gate on your qubit, and you spend a T state on it.
1 tab#g 0 28.3 [[0.6; 0.8w]] | the goal
1 sum 0.8 × w = 0.5657 + 0.5657i
1 says The gate should leave the 0.6 alone and multiply the 0.8 by w.
2 tab#c 26 6 [[0.6; 0.6w; 0.8w; 0.8]] | after the CNOT
2 sum each of the four times 0.7071
2 says After the CNOT with the T state there are four numbers. The reading of the T state will pick two of them.
3 lit c y 11 31
3.1 tab#x 50 4.3 [[0.6; 0.8w]] | answer 0
3.1 word 65.6 9.6 chance 0.5
3 sum 0.5 × (0.36 + 0.64) = 0.5
3 says Answer 0 comes half of the time and leaves the two yellow numbers. That is the goal already.
4 lit c l 21 41
4.1 tab#y 50 28.3 [[0.6w; 0.8]] | answer 1
4.1-4 word 65.6 33.6 chance 0.5
4 sum 0.5 × (0.36 + 0.64) = 0.5
4 says Answer 1 comes the other half of the time and leaves the two blue numbers. Here the w sits at the wrong place.
5 box 65.4 31.6 6.8 6.8 r S
5.1 tab#z 73.4 28.3 [[0.6; 0.8w]] | after S
5 sum [[0.6 × w; 0.8 × i]] = w × [[0.6; 0.8 × w]]
5 says The S gate puts it right. It leaves a factor w in front of the whole column, and no reading can see that factor.
A lit g
A lit x
A lit z
A note The same state
A sum both answers end in [[0.6; 0.8 × w]]
A says You get the goal in both cases. The answer tells you only whether an S is needed, and nothing about the 0.6 and the 0.8.
cap The column in the middle has two numbers for each answer of the reading. Yellow belongs to the answer 0 and blue to the answer 1.
:::

1. The gate should produce [[0.6; 0.8 × w]], and 0.8 × w = 0.5657 + 0.5657i.
2. After the CNOT the four numbers are 0.7071 × [[0.6; 0.6 × w; 0.8 × w; 0.8]], by Step 7.
3. Answer 0 has the chance 0.5 × (0.36 + 0.64) = 0.5 and leaves [[0.6; 0.8 × w]], the right result.
4. Answer 1 has the chance 0.5 × (0.36 + 0.64) = 0.5 and leaves [[0.6 × w; 0.8]].
5. The S gate turns that into [[0.6 × w; 0.8 × i]]. Take the factor w out in front: 0.8 × i = 0.8 × w × w, so the column is w × [[0.6; 0.8 × w]].

Answer: the same state in both cases. You learn the answer of the reading, and it tells you only whether an S is needed. It says nothing about the 0.6 and the 0.8.

## Example 5 · The bill for a computation

An algorithm needs 100 million T gates. Raw T states are wrong with chance 0.001. You want to know how many rounds of cleaning you need and how many raw states that takes.

::: steps 42
0 word 0 0 a raw T state
0 grid 0 4.2 20 2.6/.45 | r2
0 sum How many rounds, and how many raw states?
0 says An algorithm needs 100 million T gates. A raw T state is wrong with chance 0.001. Each tile stands for one zero right after the point, so here there are two.
1 word 0 10.4 allowed
1 grid 0 14.6 20 2.6/.45 | y9
1.1 stick 27.2 2.6 27.2 39 y dash
1 sum 0.01 ÷ 100,000,000 = 0.0000000001
1 says The whole run may fail with chance 0.01. Shared among 100 million gates, that allows a chance with nine zeros after the point for each of them.
2 word 0 20.8 after one round
2 grid 0 25 20 2.6/.45 | l7
2 sum 35 × 0.001 × 0.001 × 0.001 = 0.000000035
2 says One round brings seven zeros. The row stops short of the dashed line, so one round is not enough.
3 word 0 31.2 after two rounds
3 grid 0 35.4 20 2.6/.45 | g20
3 sum 35 × 0.000000035 × 0.000000035 × 0.000000035
3 says A second round brings twenty zeros, far more than you need.
4 word ~75.4 0 1 clean state
4 grid 65 4.6 15 1/.4 | p225
4 word ~75.4 26.4 225 raw ones
4 sum 15 × 15 = 225 and 225 × 100,000,000 = 22,500,000,000
4 says Each round makes one state out of fifteen. Two rounds turn 225 raw states into one clean one.
A note 22.5 billion raw states
A sum 22,500,000,000 raw T states
A says The run takes two rounds and about 22.5 billion raw T states. The Clifford gates do not even appear in the bill.
cap Each tile is one zero right after the point, so a longer row means a smaller chance of an error. The dashed line marks what is allowed.
:::

1. For the whole run to have a fair chance, the 100 million T gates together should fail rarely, say with chance 0.01. That allows 0.01 ÷ 100,000,000 = 0.0000000001 for each.
2. One round gives 35 × 0.001 × 0.001 × 0.001 = 0.000000035, which is too much by a factor of 350.
3. A second round gives 35 times the third power of that number, a chance that starts with 20 zeros after the point. That is far more than enough.
4. Two rounds take 15 × 15 = 225 raw states for each clean one, so the run takes 225 × 100,000,000 = 22,500,000,000 raw states.

Answer: two rounds and about 22.5 billion raw T states. The Clifford gates of the algorithm do not even appear in the bill, and that is what lesson 6 meant by free.
