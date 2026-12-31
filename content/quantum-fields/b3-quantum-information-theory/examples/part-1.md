---
title: The density matrix, built up from vectors
---

## Example 1 · The table of a tilted state

Your colleague's device makes the state [[0.6; 0.8]] every time. You want its table, the chances of a reading along X, and its arrow.

::: steps 49
0 tab#col 0 11 [[0.6; 0.8]]
0 ball 66.5 22 17
0 sum table = ?, chance of plus = ?, arrow = ?
0 says Your colleague's device makes this column every time. You want its table, its chances along X and its arrow.
1 lit col
1 sum 0.6 × 0.6 + 0.8 × 0.8 = 0.36 + 0.64 = 1
1 says The two squares add up to 1, so the column is a state.
2 tab 13.4 1 [[0.6, 0.8]] w=10
2.1 tab#t 13.4 11 [[0.36, 0.48; 0.48, 0.64]] seq w=10
2 sum [[0.6; 0.8]] × [[0.6, 0.8]] = [[0.36, 0.48; 0.48, 0.64]]
2 says Lay the column on its side and multiply each number on the left by each number on top. That is the table.
3 lit t 11 22
3 bar 0 29 38 | along Z | 0.36 y ; 0.64 b
3 sum 0.36 for 0 and 0.64 for 1
3 says A reading along Z uses the diagonal. It gives 0 with chance 0.36 and 1 with chance 0.64.
4 lit t
4 bar 0 39.6 38 | along X | 0.98 l ; 0.02 r -
4 sum 0.5 × (0.36 + 0.48 + 0.48 + 0.64) = 0.5 × 1.96 = 0.98
4 says A reading along X adds all four numbers and takes half of the sum. Plus comes up 98 times in 100.
5 arrow 0.96 −0.28
5 sum z = 0.36 − 0.64 = −0.28 and x = 0.48 + 0.48 = 0.96
5 says The arrow is read off the same table. It points far to the right, toward plus, and a little down, toward 1.
6 ring 1
6 sum 0.96 × 0.96 + 0.28 × 0.28 = 0.9216 + 0.0784 = 1
6 says Its length is 1, so the tip touches the surface of the ball.
A note A pure state
A sum plus: 0.98, arrow: (0.96, 0, −0.28), length: 1
A says A device that makes the same column every time gives a pure state, and a pure state has an arrow of full length.
cap The column stands on the left, its row on top and the table between them. In the bars yellow is 0, dark blue is 1 and light blue is plus.
:::

1. Check that it is a state: 0.6 × 0.6 + 0.8 × 0.8 = 0.36 + 0.64 = 1.
2. The table, by Tool 8: [[0.6; 0.8]] × [[0.6, 0.8]] = [[0.36, 0.48; 0.48, 0.64]].
3. Along Z the chances are the diagonal, 0.36 for 0 and 0.64 for 1.
4. Along X the chance of plus is one half of the sum of all four numbers: 0.5 × (0.36 + 0.48 + 0.48 + 0.64) = 0.5 × 1.96 = 0.98.
5. The arrow, by Step 7: z = 0.36 − 0.64 = −0.28 and x = 0.48 + 0.48 = 0.96, with y = 0.
6. Its length: 0.96 × 0.96 + 0.28 × 0.28 = 0.9216 + 0.0784 = 1, so r = 1.

Answer: the table is [[0.36, 0.48; 0.48, 0.64]], plus comes up 98 times in 100, and the arrow (0.96, 0, −0.28) has full length, as it must for a pure state.

## Example 2 · The device that makes 0 or plus

Her device makes 0 or plus with even odds. You want the table, its two numbers λ, and the reading that is easiest to predict.

::: steps 60
0 ball 20 42 15.5
0 arrow 0 1 y
0 arrow 1 0 l
0 sum table = ?, λ₁ = ?, best reading = ?
0 says Her device makes 0, the yellow arrow, or plus, the blue one, with even odds. Which reading is easiest to predict?
1 eq ~43.4 3.8 [[1, 0; 0, 0]]"half of 0" + [[0.5, 0.5; 0.5, 0.5]]"half of plus" = [[0.75, 0.25; 0.25, 0.25]]#m"the mixture"
1 sum 0.5 × [[1, 0; 0, 0]] + 0.5 × [[0.5, 0.5; 0.5, 0.5]] = [[0.75, 0.25; 0.25, 0.25]]
1 says Take half of the table of 0 and half of the table of plus, and add them.
2 lit m 11
2 bar 44 21 42.8 | along Z | 0.75 y ; 0.25 b
2.1 bar 44 32 42.8 | along X | 0.75 l ; 0.25 r
2 sum 0.5 × (0.75 + 0.25 + 0.25 + 0.25) = 0.75
2 says Along Z the answer 0 has the chance 0.75. Along X the answer plus has the same chance.
3-4 word 44 43 the two numbers λ
3 bar 44 46.6 42.8 | 0.85355 p ; 0.14645 k -
3 sum λ₁ = 0.85355 and λ₂ = 0.14645
3 says Tool 10 gave the two numbers λ of this table. One of them is larger than 0.75.
4 seg 0 1 1 0
4.1 arrow 0.5 0.5
4 sum (1 + 0.7071) ÷ 2 = 0.85355 and (1 − 0.7071) ÷ 2 = 0.14645
4 says The arrow of the mixture ends halfway between the two tips and is 0.7071 long. Its length gives the same two numbers.
5 axis 1 1
5 word 44 43 along the arrow
5 sum ⟨v₁| × ρ × |v₁⟩ = λ₁ = 0.85355
5 says Read along the arrow itself, and the first answer comes with the chance 0.85355.
A note 85 times in 100
A sum along Z or X: 0.75, along the arrow: 0.85355
A says Along Z or X you can predict 75 answers in 100. Along the arrow it is about 85, and no direction does better.
cap The white arrow is the mixture of 0 and plus. The dashed line is the reading that runs along it.
:::

1. The table, by (3): 0.5 × [[1, 0; 0, 0]] + 0.5 × [[0.5, 0.5; 0.5, 0.5]] = [[0.75, 0.25; 0.25, 0.25]].
2. Along Z the answer 0 has the chance 0.75. Along X the answer plus has the chance 0.5 × (0.75 + 0.25 + 0.25 + 0.25) = 0.75 as well.
3. The two numbers λ were worked out in Tool 10: 0.85355 and 0.14645.
4. The arrow is (0.5, 0, 0.5), with the length 0.7071. By (8) the two numbers are (1 + 0.7071) ÷ 2 = 0.85355 and (1 − 0.7071) ÷ 2 = 0.14645, the same again.
5. The special columns of the table are the two states that the arrow points at and away from, halfway between Z and X. A reading along that direction gives its first answer with the chance ⟨v₁| × ρ × |v₁⟩ = λ₁ = 0.85355.

Answer: along Z or X you can predict the answer 75 times in 100, and along the direction of the arrow about 85 times in 100. No direction does better, which part 2 shows.

## Example 3 · A mixture with uneven odds

A device makes 0 one time in four and plus three times in four. You want its table, its arrow and its purity.

::: steps 60
0 ball 20 42 15.5
0 arrow 0 1 y
0 arrow 1 0 l
0 sum table = ?, arrow = ?, purity = ?
0 says The device makes 0 one time in four and plus three times in four.
1 eq ~43.4 3.8 [[1, 0; 0, 0]]"0.25 of 0" + [[0.5, 0.5; 0.5, 0.5]]"0.75 of plus" = [[0.625, 0.375; 0.375, 0.375]]#m"the mixture"
1 sum 0.25 × [[1, 0; 0, 0]] + 0.75 × [[0.5, 0.5; 0.5, 0.5]] = [[0.625, 0.375; 0.375, 0.375]]
1 says The table of plus counts three times as much as the table of 0.
2 arrow 0.75 0.25
2 sum z = 0.625 − 0.375 = 0.25 and x = 0.375 + 0.375 = 0.75
2 says The diagonal of the new table gives the height of the arrow, and the corners give its sideways part.
3 seg 0 1 1 0
3.1 tip 0.25 0.75
3.2 tip 0.5 0.5
3.3 tip 0.75 0.25
3 sum 0.25 × (0, 0, 1) + 0.75 × (1, 0, 0) = (0.75, 0, 0.25)
3 says Now the other way. Walk along the straight line from the tip of 0 to the tip of plus and stop after three quarters. You stand at the same point.
4 bar 44 21 42.8 | length squared | 0.5625 l ; 0.0625 y -
4 sum 0.75 × 0.75 + 0.25 × 0.25 = 0.5625 + 0.0625 = 0.625
4 says The length squared of the arrow is 0.625.
5 bar 44 32 42.8 | purity, from the arrow | 0.8125 p
5 sum (1 + 0.625) ÷ 2 = 0.8125
5 says Add 1 and halve, and you have the purity.
6 bar 44 43 42.8 | purity, from the table | 0.53125 p ; 0.28125 k -
6 sum 0.53125 + 0.28125 = 0.8125
6 says The table times itself has 0.53125 and 0.28125 on its diagonal. They add up to 0.8125 as well.
A note Purity 0.8125
A sum arrow: (0.75, 0, 0.25), purity: 0.8125
A says Both routes agree. The centre of the ball would have the purity 0.5 and the surface has 1.
cap The three dots divide the line between the two tips into quarters. The white arrow ends at the third one.
:::

1. The table: 0.25 × [[1, 0; 0, 0]] + 0.75 × [[0.5, 0.5; 0.5, 0.5]] = [[0.625, 0.375; 0.375, 0.375]].
2. The arrow, from the table: z = 0.625 − 0.375 = 0.25 and x = 0.375 + 0.375 = 0.75.
3. The arrow, from (7): 0.25 × (0, 0, 1) + 0.75 × (1, 0, 0) = (0.75, 0, 0.25). The two agree.
4. The length squared is 0.75 × 0.75 + 0.25 × 0.25 = 0.5625 + 0.0625 = 0.625.
5. The purity, by (9): (1 + 0.625) ÷ 2 = 0.8125.
6. The purity from the table itself. The diagonal of ρ × ρ holds 0.625 × 0.625 + 0.375 × 0.375 = 0.53125 and 0.375 × 0.375 + 0.375 × 0.375 = 0.28125, and the sum is 0.53125 + 0.28125 = 0.8125.

Answer: the arrow is (0.75, 0, 0.25) and the purity is 0.8125, by both routes. The point lies three quarters of the way along the straight line from the tip of 0 to the tip of plus.

## Example 4 · Half of a pair that is linked, but not perfectly

You and your colleague share the pair [[0.8; 0; 0.36; 0.48]]. You want the table of your half and the table of hers.

::: steps 60
0 tab#p 6 4.5 [[0.8; 0; 0.36; 0.48]]
0 word 0 6.1 00
0 word 0 13.5 01
0 word 0 20.9 10
0 word 0 28.3 11
0 ball 46 41.5 15.5
0 sum table of your half = ?, table of hers = ?
0 says You and your colleague share this pair. The first digit is your answer and the second is hers.
1 lit p
1 sum 0.64 + 0 + 0.1296 + 0.2304 = 1
1 says The four squares add up to 1, so the pair is a state.
2 lit p y 11 31
2.1 lit p l 21 41
2 sum α and γ: 0.8 and 0.36, β and δ: 0 and 0.48
2 says For your half, sort the four numbers by her answer. The yellow ones belong to her 0 and the blue ones to her 1.
3 lit p y 11 31
3-4 tab 26 4.5 [[0.64, 0.288; 0.288, 0.1296]] | from her 0
3 sum [[0.8; 0.36]] × [[0.8, 0.36]] = [[0.64, 0.288; 0.288, 0.1296]]
3 says The two yellow numbers as a column times a row give the first table.
4 lit p l 21 41
4-4 sign 60.2 8.9 +
4-4 tab 63.4 4.5 [[0, 0; 0, 0.2304]] | from her 1
4 sum [[0; 0.48]] × [[0, 0.48]] = [[0, 0; 0, 0.2304]]
4 says The two blue numbers give the second table.
5 tab 26 4.5 [[0.64, 0.288; 0.288, 0.36]] | your half
5.1 arrow 0.576 0.28 y
5 sum [[0.64, 0.288; 0.288, 0.1296]] + [[0, 0; 0, 0.2304]] = [[0.64, 0.288; 0.288, 0.36]]
5 says Add the two, and you have the table of your half. The yellow arrow belongs to it.
6 lit p y 11 21
6.1 lit p l 31 41
6 sum [[α; β]] = [[0.8; 0]] and [[γ; δ]] = [[0.36; 0.48]]
6 says For her half, sort by your answer. Now the first two numbers belong together, and so do the last two.
7 tab 57 4.5 [[0.7696, 0.1728; 0.1728, 0.2304]] | her half
7.1 arrow 0.3456 0.5392 l
7 sum [[0.8; 0]] × [[0.8, 0]] + [[0.36; 0.48]] × [[0.36, 0.48]] = [[0.7696, 0.1728; 0.1728, 0.2304]]
7 says The same two products and one sum give the table of her half, with the blue arrow.
8 ring 0.6405
8 sum 0.3318 + 0.0784 = 0.4102 and 0.1194 + 0.2907 = 0.4101
8 says The two arrows point in different directions, and both end on the same circle.
A note Both 0.640 long
A sum √0.4102 = 0.640 and √0.4101 = 0.640
A says The arrows are equally long. Neither half can be more mixed than the other.
cap The yellow arrow is your half and the blue one is hers. The dashed circle has the radius 0.640.
:::

1. Check the pair: 0.64 + 0 + 0.1296 + 0.2304 = 1.
2. Your half, by (10): α and γ are 0.8 and 0.36, and β and δ are 0 and 0.48.
3. First term: [[0.8; 0.36]] × [[0.8, 0.36]] = [[0.64, 0.288; 0.288, 0.1296]].
4. Second term: [[0; 0.48]] × [[0, 0.48]] = [[0, 0; 0, 0.2304]].
5. Your table: [[0.64, 0.288; 0.288, 0.1296]] + [[0, 0; 0, 0.2304]] = [[0.64, 0.288; 0.288, 0.36]].
6. Her half works the same way with the places exchanged, so her columns are [[α; β]] and [[γ; δ]].
7. Her table: [[0.8; 0]] × [[0.8, 0]] + [[0.36; 0.48]] × [[0.36, 0.48]] = [[0.7696, 0.1728; 0.1728, 0.2304]].
8. Your arrow is (0.576, 0, 0.28), with the length squared 0.3318 + 0.0784 = 0.4102. Hers is (0.3456, 0, 0.5392), with the length squared 0.1194 + 0.2907 = 0.4101.

Answer: the two tables differ, and the arrows point in different directions, but they have the same length, 0.640. That is no accident. Part 5 shows that the two halves of a pure pair always have the same numbers λ, so neither half can be more mixed than the other.

## Example 5 · Is this table a state?

A program gives you the table [[0.7, 0.5; 0.5, 0.3]] and calls it the state of a qubit. You want to know whether it can be one.

::: steps 44
0 tab#t 8 5 [[0.7, 0.5; 0.5, 0.3]]
0 ball 64 22 18
0 sum Can this table be a state?
0 says A program gives you this table and calls it the state of a qubit.
1 lit t y 11 22
1.1 lit t l 12 21
1 sum 0.7 + 0.3 = 1 and 0.5 = 0.5
1 says The diagonal adds up to 1 and the two corners are equal. So far it looks like a state.
2 arrow 1 0.4
2 sum x = 1, z = 0.4 and r = √1.16 = 1.0770
2 says The arrow is 1.0770 long, so its tip sticks out of the ball.
3 scale 3 32 34 −0.1 1.1 | 0 1
3.1 mark 1.0385 3 y 1.0385
3.2 mark −0.0385 3 r −0.0385
3 sum (1 + 1.0770) ÷ 2 = 1.0385 and (1 − 1.0770) ÷ 2 = −0.0385
3 says The two numbers λ should be chances between 0 and 1. One lies above 1 and the other below 0.
A note Not a state
A sum a corner can be at most √(0.7 × 0.3) = √0.21 = 0.4583
A says No qubit has this table. The corners are too large for that diagonal.
cap The line at the lower left runs from 0 to 1, and the two numbers λ of the table lie outside it.
:::

1. The trace is 0.7 + 0.3 = 1, and the table is its own mirror. Both rules hold.
2. The arrow: x = 0.5 + 0.5 = 1 and z = 0.7 − 0.3 = 0.4. The length squared is 1 + 0.16 = 1.16, so r = √1.16 = 1.0770.
3. By (8) the numbers λ are (1 + 1.0770) ÷ 2 = 1.0385 and (1 − 1.0770) ÷ 2 = −0.0385.

Answer: no. There is a reading that would give one of its answers with a chance of about −0.04, which means nothing. The corners are too large for that diagonal. With 0.7 and 0.3 on the diagonal, a corner can be at most √(0.7 × 0.3) = √0.21 = 0.4583.
