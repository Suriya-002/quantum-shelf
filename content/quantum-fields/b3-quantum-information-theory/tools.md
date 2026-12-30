This page uses twelve tools, and each of them is built here from the beginning. The first eleven are about columns and tables of numbers, because that is how the state of a qubit is written down. The last one collects what you take along from page A4. Maths part 1 needs the first eleven, and from part 2 on you need all twelve.

## Tool 1 · Columns of numbers

Imagine you keep two numbers together because each of them answers its own question, and you write them under each other with brackets around them. That is a column. The place of a number in the column carries a meaning, so 2 above 3 is not the same column as 3 above 2.

Rule 1a says that you add two columns place by place.

> [[2; 3]] + [[1; 4]] = [[2 + 1; 3 + 4]] = [[3; 7]]

Rule 1b says that a number in front of a column multiplies every place in it.

> 2 × [[1; 4]] = [[2 × 1; 2 × 4]] = [[2; 8]]

The state of a qubit is a column of two numbers. The upper one belongs to the answer 0 and the lower one to the answer 1, for a reading along Z. Textbooks put the name of a state between a bar and a pointed bracket, so |0⟩ is the state 0, and people say "ket zero".

> |0⟩ = [[1; 0]] and |1⟩ = [[0; 1]] ……… (T1)

## Tool 2 · Square roots, and the number 0.7071

The square root of a number, written √, is the number that gives it back when you multiply it by itself. So √0.25 = 0.5, because 0.5 × 0.5 = 0.25, and rule 2a says it for every number: √a × √a = a.

Rule 2b says that the root of a product is the product of the roots, √(a × b) = √a × √b. To see why, multiply the right side by itself. The four roots can be put in any order, so you get √a × √a × √b × √b, which is a × b, and that is what a root of a × b has to give.

One root turns up on every page about qubits. It is the root of one half, and to four places it is 0.7071.

> √0.5 = 0.7071, and 0.7071 × 0.7071 = 0.5 ……… (T2)

It has a second name. By rule 2b, √0.5 × √2 = √1 = 1, so √0.5 is also 1 ÷ √2, and textbooks print it that way. When this page prints 0.7071 it means the exact root, so the product of two of them is taken as exactly one half.

## Tool 3 · Numbers with an i in them

Multiply any ordinary number by itself and the result is never below zero, since 2 × 2 = 4 and (−2) × (−2) = 4 as well. Qubits need a number whose square is below zero, so one is added to the ordinary ones. It is called i, and everything about it follows from one line: i × i = −1.

A number can now have two parts, an ordinary part and an i part, such as 3 + 4i. You add two of them part by part, so (1 + 2i) + (3 − i) = 4 + i. You multiply them by multiplying the brackets out and putting −1 wherever i × i appears.

1. (1 + 2i) × (3 − i) has four products: 1 × 3 = 3, then 1 × (−i) = −i, then 2i × 3 = 6i, and 2i × (−i) = −2 × i × i = 2.
2. Together that is 3 + 2 for the ordinary part and −i + 6i = 5i for the i part, so the result is 5 + 5i.

The mirror of a number is the same number with the sign of its i part turned over. The mirror of 3 + 4i is 3 − 4i, and an ordinary number is its own mirror. (Textbooks say complex conjugate and write a star.) Rule 3a says what the mirror is for: a number times its own mirror has no i left in it and is never below zero.

1. (3 + 4i) × (3 − 4i) = 3 × 3 − 3 × 4i + 4i × 3 − 4i × 4i.
2. The two middle products cancel.
3. The last one is −16 × i × i = 16, so the result is 9 + 16 = 25.

That result is called the size squared of the number.

> size squared of a + bi = (a + bi) × (a − bi) = a × a + b × b ……… (T3)

For an ordinary number the size squared is its square. Rule 3b says that the mirror of a product is the product of the mirrors, because turning the sign of i over everywhere before you multiply gives the same as turning it over at the end. Most examples on this page use ordinary numbers only, and the i is needed for the third direction of the Bloch sphere, Y.

## Tool 4 · The overlap of two columns

The overlap of two columns says how much they have in common, and nearly every number on this page comes out of one. Take the mirror of each number in the first column, multiply it by the number at the same place in the second column, and add the products up. The sign for it is ⟨a|b⟩.

> ⟨a|b⟩ = mirror of a₁ × b₁ + mirror of a₂ × b₂ ……… (T4)

Take the state plus, which is |+⟩ = [[0.7071; 0.7071]]. Its overlap with |0⟩ is ⟨0|+⟩ = 1 × 0.7071 + 0 × 0.7071 = 0.7071.

The overlap of a column with itself adds up the size squared of each of its numbers. For plus that is 0.5 + 0.5 = 1, and every state of a qubit has to pass this test, because those two numbers turn out to be the chances of the two answers.

Two states with overlap 0 are called opposites on this page (textbooks say orthogonal). |0⟩ and |1⟩ are opposites, since 1 × 0 + 0 × 1 = 0, and so are plus and minus, where |−⟩ = [[0.7071; −0.7071]], since 0.5 − 0.5 = 0.

Rule 4a says that swapping the two columns gives the mirror of the overlap, so ⟨b|a⟩ is the mirror of ⟨a|b⟩. That follows from rule 3b, because each product then has its mirror on the other factor.

The left half ⟨a| can also stand alone. It is the column a with every number mirrored and laid on its side as a row, so ⟨+| = [[0.7071, 0.7071]], and an overlap is a row times a column.

## Tool 5 · A table acting on a column

A table with two rows and two columns turns a column into a new column. The upper number of the result comes from the upper row and the lower number from the lower row, and each time you multiply place by place and add.

> [[a, b; c, d]] × [[e; f]] = [[a × e + b × f; c × e + d × f]] ……… (T5)

Gates are tables of this kind. The X gate exchanges the two numbers of a state, so it turns |0⟩ into |1⟩.

> [[0, 1; 1, 0]] × [[1; 0]] = [[0 × 1 + 1 × 0; 1 × 1 + 0 × 0]] = [[0; 1]]

These are the tables with names of their own that you meet on this page.

| Name | Table | What it does to a state |
|---|---|---|
| I | [[1, 0; 0, 1]] | nothing |
| X | [[0, 1; 1, 0]] | exchanges the two numbers, a bit flip |
| Z | [[1, 0; 0, −1]] | turns the sign of the lower number over, a phase flip |
| Y | [[0, −i; i, 0]] | both at once, up to a factor i |
| H | [[0.7071, 0.7071; 0.7071, −0.7071]] | turns |0⟩ into plus and |1⟩ into minus |

## Tool 6 · One table after another

Let's say a table B acts on a column first and a table A acts on the result. You can put the two together into one table beforehand, and it is written A × B, with the one that acts first on the right. Its columns are the columns of B after A has acted on them, so rule (T5) is used once for each column.

> [[a, b; c, d]] × [[e, f; g, h]] = [[a × e + b × g, a × f + b × h; c × e + d × g, c × f + d × h]] ……… (T6)

The order matters, which is new if you are used to numbers.

> X × Z = [[0, 1; 1, 0]] × [[1, 0; 0, −1]] = [[0, −1; 1, 0]]

> Z × X = [[1, 0; 0, −1]] × [[0, 1; 1, 0]] = [[0, 1; −1, 0]]

Rule 6a says that brackets can be moved, so (A × B) × C = A × (B × C). Both sides mean that C acts first, then B, then A. A row and a column can be part of such a chain too, and the whole of maths part 1 grows out of moving one pair of brackets.

## Tool 7 · A table laid on its side

Swap the rows and the columns of a table and take the mirror of every number. The result is called the dagger of the table and is written with the sign †.

> [[1, 2i; 3, 4]]† = [[1, 3; −2i, 4]]

Rule 7a says what happens to a product, and the order turns around.

> (A × B)† = B† × A† ……… (T7)

To see why, look at one number of A × B. It is a row of A times a column of B. After the dagger that column of B has become a row and that row of A has become a column, so the row of B† has to stand on the left for the same numbers to meet.

A gate U can always be undone, and the table that undoes it is its dagger, so U† × U = I. Rule 7b follows from that: a gate changes no overlap. The overlap of U|a⟩ and U|b⟩ is ⟨a| × U† × U × |b⟩ = ⟨a|b⟩.

A table that is equal to its own dagger is called a mirror table on this page (textbooks say Hermitian). Its diagonal holds ordinary numbers, and its other two numbers are mirrors of each other. X, Y and Z are mirror tables, and so is every density matrix.

## Tool 8 · A column times a row

A row times a column gives one number, the overlap. A column times a row gives a whole table, and it is the most important table on this page. Every number of the column meets every number of the row.

> |a⟩⟨b| = [[a₁ × b₁*, a₁ × b₂*; a₂ × b₁*, a₂ × b₂*]], with a star for the mirror ……… (T8)

For the state 0 that gives [[1; 0]] × [[1, 0]] = [[1, 0; 0, 0]], and for plus it gives this.

> |+⟩⟨+| = [[0.7071; 0.7071]] × [[0.7071, 0.7071]] = [[0.5, 0.5; 0.5, 0.5]]

Rule 8a says what the table |a⟩⟨b| does to a state |c⟩. Move the brackets by rule 6a, and |a⟩⟨b| × |c⟩ = |a⟩ × ⟨b|c⟩. So the result always points along |a⟩, and its length is set by how much |c⟩ has in common with |b⟩.

## Tool 9 · The trace

The trace of a table is the sum of the numbers on its diagonal, from the upper left to the lower right. It is written Tr. The trace of [[0.75, 0.25; 0.25, 0.25]] is 0.75 + 0.25 = 1.

Rule 9a says that the trace of a sum is the sum of the traces, because you add the diagonals either way. Rule 9b is less plain to see. It says that the two orders of a product have the same trace, even when the products themselves differ.

> Tr(A × B) = Tr(B × A) ……… (T9)

Read it off (T6). The diagonal of the first order adds up to a × e + b × g + c × f + d × h. In the other order the letters of the two tables trade places, and the diagonal adds up to e × a + f × c + g × b + h × d. These are the same four products.

Rule 9c is the case with a column and a row. The diagonal of |a⟩⟨b| adds up to a₁ × mirror of b₁ + a₂ × mirror of b₂, which is the overlap ⟨b|a⟩. So Tr(|a⟩⟨b|) = ⟨b|a⟩.

## Tool 10 · The special directions of a table

Most columns come out of a table pointing in a new direction. A few keep their direction and only grow or shrink, and they tell you all there is to know about the table. For such a special column the table acts as one number would, and that number is written λ, a Greek letter called lambda.

> table × special column = λ × special column

(Textbooks say eigenvector and eigenvalue.) A table with two rows has two such numbers. To find them for the table [[p, q; s, u]], write the special column as [[e; f]].

1. By (T5) the upper line says p × e + q × f = λ × e, so (p − λ) × e = −q × f.
2. The lower line says s × e + u × f = λ × f, so (u − λ) × f = −s × e.
3. Multiply the two lines with each other: (p − λ) × (u − λ) × e × f = q × s × e × f.
4. Divide by e × f. That leaves (p − λ) × (u − λ) = q × s. (If e or f is 0 the table has a 0 in a corner, and the line holds as well.)
5. Multiply the brackets out: λ × λ − (p + u) × λ + p × u − q × s = 0.
6. Give two of these amounts a name. The trace is t = p + u, and m = p × u − q × s. The line now reads λ × λ − t × λ = −m.
7. Add t × t ÷ 4 to both sides. The left side becomes (λ − t ÷ 2) × (λ − t ÷ 2), and the right side is t × t ÷ 4 − m.
8. Take the root of both sides. It can have either sign.

> λ = t ÷ 2 ± √(t × t ÷ 4 − m), with t = p + u and m = p × u − q × s ……… (T10)

Take the table [[0.75, 0.25; 0.25, 0.25]]. Here t = 1 and m = 0.75 × 0.25 − 0.25 × 0.25 = 0.125, so the root is √(0.25 − 0.125) = √0.125 = 0.35355. The two numbers are 0.5 + 0.35355 = 0.85355 and 0.5 − 0.35355 = 0.14645.

Rule 10a says that the two numbers add up to t and multiply to m. The first is plain from (T10), because the root cancels. For the second, (t ÷ 2 + root) × (t ÷ 2 − root) = t × t ÷ 4 − (t × t ÷ 4 − m) = m.

Rule 10b is about mirror tables. Their two numbers λ₁ and λ₂ are ordinary numbers, their special columns |v₁⟩ and |v₂⟩ are opposites, and the table can be put together again from them.

> mirror table = λ₁ × |v₁⟩⟨v₁| + λ₂ × |v₂⟩⟨v₂|

Each of the three claims has a short reason. Write A for the table and |v⟩ for a special column of length 1.

1. ⟨v| × A × |v⟩ = λ × ⟨v|v⟩ = λ. Laying that product on its side by rule 7a gives the same product again, since A is its own dagger. So λ is its own mirror, which means that it has no i in it.
2. Work out ⟨v₂| × A × |v₁⟩ in two ways. Letting A act to the right gives λ₁ × ⟨v₂|v₁⟩, and letting it act to the left gives λ₂ × ⟨v₂|v₁⟩. When λ₁ and λ₂ differ, the two can be equal only if ⟨v₂|v₁⟩ = 0.
3. By rule 8a both sides of the line above do the same thing to |v₁⟩, and the same thing to |v₂⟩, and every column is a mix of those two.

The X gate shows it. Its special columns are plus with λ = 1 and minus with λ = −1, and [[0.5, 0.5; 0.5, 0.5]] − [[0.5, −0.5; −0.5, 0.5]] = [[0, 1; 1, 0]].

## Tool 11 · Two systems in one column

Let's say you hold a qubit in the state |a⟩ and your friend holds one in the state |b⟩. The pair is written as one column of four numbers, in the order 00, 01, 10, 11, where your answer comes first and his second. Each number is the product of one of yours and one of his.

> [[a₁; a₂]] ⊗ [[b₁; b₂]] = [[a₁ × b₁; a₁ × b₂; a₂ × b₁; a₂ × b₂]] ……… (T11)

With your qubit in 0 and his in plus, the pair is [[1; 0]] ⊗ [[0.7071; 0.7071]] = [[0.7071; 0.7071; 0; 0]].

Rule 11a says that when you act on your qubit with A and he acts on his with B, each of the two columns changes by itself, so the pair becomes (A|a⟩) ⊗ (B|b⟩). Rule 11b says that the overlap of two such pairs is the overlap of your halves times the overlap of his, because multiplying out the two overlaps gives the same four products.

Not every column of four numbers can be split in this way, and those that cannot are the reason for this whole subject. Take the perfect pair, [[0.7071; 0; 0; 0.7071]]. If it could be split, a₁ × b₂ = 0 would mean that a₁ or b₂ is 0. But a₁ × b₁ = 0.7071 rules out the first and a₂ × b₂ = 0.7071 rules out the second. So neither qubit has a column of its own, and the two are entangled.

A gate can also act on both qubits at once. The CNOT gate flips the second qubit when the first one is 1, so it exchanges the last two of the four numbers, the ones for 10 and 11.

## Tool 12 · What you take along from page A4

Page A4 built the tools for chances, and this page uses them as they are: the chances of all the answers add up to 1, separate chances multiply, an average is each value times its chance, and log₂ asks for the power of two. The logs are taken on a calculator in the same way, log₂ x = log x ÷ 0.30103.

The formula you need most is the entropy of a source with two messages.

> h(p) = p × log₂(1 ÷ p) + (1 − p) × log₂(1 ÷ (1 − p)) ……… (T12)

| p | 0.5 | 0.6 | 0.7 | 0.75 | 0.8 | 0.85355 | 0.9 | 0.95 | 1 |
|---|---|---|---|---|---|---|---|---|---|
| h(p) in bits | 1 | 0.971 | 0.881 | 0.811 | 0.722 | 0.601 | 0.469 | 0.286 | 0 |

Swapping p and 1 − p changes nothing, so h(0.1) is 0.469 as well. One column is new, and it is worked out here once. 1 ÷ 0.85355 = 1.17158, and log₂ 1.17158 = 0.06877 ÷ 0.30103 = 0.228. 1 ÷ 0.14645 = 6.82827, and log₂ 6.82827 = 0.83431 ÷ 0.30103 = 2.772. So h(0.85355) = 0.85355 × 0.228 + 0.14645 × 2.772 = 0.1946 + 0.4060 = 0.601.

Four results of page A4 come back under these names. Rule 12a says that h(p) is largest at p = 0.5 and falls as p moves away from it in either direction. Rule 12b, Gibbs' inequality, says that p₁ × log₂(p₁ ÷ q₁) + p₂ × log₂(p₂ ÷ q₂) + … is never below 0 for two lists of chances. Rule 12c says that the log of an average is at least the average of the logs. Rule 12d, the data processing rule, says that nothing you do to a message afterwards can raise its mutual information with the original.
