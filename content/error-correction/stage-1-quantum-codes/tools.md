This page uses fourteen tools, and each of them is built here from the beginning. The first three are about chances and counting, and maths parts 1 and 10 need nothing more. Tools 4 to 9 are about states and gates, and together with the short tool 10 they are enough for parts 2 to 5. Tools 10 to 12 deal with rows of bits and rows of letters, which is how checks are written, and you need all three from part 6 on. Tool 13 is about ordinary codes and is used in part 8, and tool 14 is used only in part 9.

## Tool 1 · Chance

A chance is a number from 0 to 1. If a gate goes wrong with the chance 0.02, then in 100 tries you expect about 2 bad ones.

Rule 1a says that a thing which happens with the chance p fails to happen with the chance 1 − p, because one of the two has to be the case. So that gate goes well with the chance 0.98.

Rule 1b says that for two things that have nothing to do with each other you multiply. Run the gate twice, 100 times over. In 98 of the runs the first gate goes well, and of those 98 runs the second gate goes well in 98 out of 100, so in 98 × 0.98 = 96.04 of them. As a chance that is 0.98 × 0.98 = 0.9604. A third gate multiplies this by 0.98 once more, and so on.

> chance that n steps all go well = (1 − p)^n ……… (T1)

Rule 1c says that for two things that cannot happen together you add. A run cannot have its first error at gate one and also at gate two, so the chances of those two cases are added.

If you only want to know roughly how likely it is that at least one of n steps goes wrong, there is a quick way. Count the bad runs of the first step, then those of the second step, and so on, and add them all up. A run in which two steps went wrong is counted twice, so the sum is never too small.

> chance that at least one of n steps goes wrong ≤ n × p ……… (T2)

For the two gates it gives at most 0.04, and the exact value is 1 − 0.9604 = 0.0396.

## Tool 2 · Counting choices

You have three qubits and want to pick two of them. You can take qubits 1 and 2, or 1 and 3, or 2 and 3, so there are three ways. For larger numbers you do not want to write them all down, so count like this. For the first pick from seven qubits you have 7 possibilities and for the second one 6 are left, which makes 7 × 6 = 42. But you have counted every pair twice, once in each order, so there are 42 ÷ 2 = 21 pairs. If you pick three, every group is counted in 3 × 2 × 1 = 6 orders, so there are 7 × 6 × 5 ÷ 6 = 35.

> C(n, k) = (n × (n − 1) × …, with k factors) ÷ (k × (k − 1) × … × 1) ……… (T3)

You read C(7, 2) as "seven choose two". Now let each of n qubits have an error with the chance p. How likely is it that exactly k of them have one? Take one group of k qubits. By rule 1b they all have an error with the chance p^k, and the other n − k have none with the chance (1 − p)^(n − k). There are C(n, k) such groups, no two of them can be the case together, so by rule 1c you add that many equal numbers.

> chance of exactly k errors = C(n, k) × p^k × (1 − p)^(n − k) ……… (T4)

With three qubits and p = 0.1, exactly two errors have the chance 3 × 0.1 × 0.1 × 0.9 = 0.027.

## Tool 3 · Logarithms

How often do you have to multiply 10 by itself to get 1,000? Three times, since 10 × 10 × 10 = 1,000. That number is called the logarithm, and you write log₁₀ 1,000 = 3. The small number says what is being multiplied, so log₂ 8 = 3, because 2 × 2 × 2 = 8. A number below 1 has a logarithm below 0, for example log₁₀ 0.01 = −2, because 0.01 is 1 divided by 10 twice.

Rule 3a says that the logarithm turns a product into a sum: log (a × b) = log a + log b. If a is a row of tens and b is another row of tens, the product has all of them, so the counts are added. When you multiply a by itself n times, the rule is used n − 1 times, and that gives the form that is needed most.

> log (a^n) = n × log a ……… (T5)

This is how you get a number out of an exponent. Let 0.998^n = 0.5, and find n.

1. Take the logarithm on both sides: log₁₀ (0.998^n) = log₁₀ 0.5.
2. By (T5) the left side is n × log₁₀ 0.998, so n × (−0.00086946) = −0.30103.
3. Divide: n = 0.30103 ÷ 0.00086946 = 346.2.

## Tool 4 · The state of a qubit as a column

A state is written as a column of two numbers. The upper one belongs to 0 and the lower one to 1. The bar and the pointed bracket around a name say that it is a state.

> |0⟩ = [[1; 0]], |1⟩ = [[0; 1]], and a × |0⟩ + b × |1⟩ = [[a; b]] ……… (T6)

You add two columns place by place, and a number in front of a column multiplies both places. The numbers in a column may contain i, the number with i × i = −1. Turning the sign of the i part over gives the mirror of a number, so the mirror of 3 + 4i is 3 − 4i. A number times its mirror is its size squared, here 9 + 16 = 25, and for an ordinary number that is its square. A reading along Z gives 0 with the chance that is the size squared of a, and 1 with the size squared of b, so for every state the two have to add up to 1.

Two states come up all the time. Their number is the root of one half, 0.7071, and 0.7071 × 0.7071 is taken as exactly 0.5.

> |+⟩ = 0.7071 × |0⟩ + 0.7071 × |1⟩ and |−⟩ = 0.7071 × |0⟩ − 0.7071 × |1⟩ ……… (T7)

The overlap of two states says how much they have in common. Multiply the mirror of each number in the first column by the number at the same place in the second one, and add up.

> ⟨a|b⟩ = mirror of a₁ × b₁ + mirror of a₂ × b₂ ……… (T8)

The overlap of a state with itself is 1. If the overlap of two states is 0 they are opposites, and a reading can tell them apart for certain. For plus and minus it is 0.5 − 0.5 = 0. In all other cases a qubit in |b⟩ passes a test for |a⟩ with the chance that is the size squared of ⟨a|b⟩.

## Tool 5 · A table acting on a column

A gate is a square table of numbers. To let it act on a column, take the first row of the table, multiply its numbers by the numbers of the column place by place, and add up. That is the upper number of the result. The second row gives the lower one.

> [[0, 1; 1, 0]] × [[a; b]] = [[0 × a + 1 × b; 1 × a + 0 × b]] = [[b; a]]

So this table trades the two numbers, and it is the X gate. These are the gates of this page.

> I = [[1, 0; 0, 1]], X = [[0, 1; 1, 0]], Y = [[0, −i; i, 0]], Z = [[1, 0; 0, −1]] ……… (T9)

> H = 0.7071 × [[1, 1; 1, −1]] and S = [[1, 0; 0, i]] ……… (T10)

I leaves every state alone. Z leaves the upper number alone and puts a minus sign in front of the lower one, so it turns |+⟩ into |−⟩ and |−⟩ into |+⟩. H turns |0⟩ into |+⟩, because its first column is that of |+⟩, and |1⟩ into |−⟩.

A table treats the parts of a sum one by one: a gate on a × |0⟩ + b × |1⟩ gives a times the gate on |0⟩ plus b times the gate on |1⟩. So you know a gate once you know what it does to |0⟩ and to |1⟩.

## Tool 6 · One table after another

If you let Z act on a state and then X, you can put the two tables together into one. For the place in row 1 and column 2 of the product, take row 1 of the first table and column 2 of the second table, multiply place by place, and add up. The table on the right acts first.

1. X × Z = [[0, 1; 1, 0]] × [[1, 0; 0, −1]] = [[0, −1; 1, 0]].
2. Z × X = [[1, 0; 0, −1]] × [[0, 1; 1, 0]] = [[0, 1; −1, 0]].
3. The two results differ in every sign.

> X × Z = −Z × X ……… (T11)

So the order matters. This one minus sign is behind every code on this page. For the other pairs of letters it is the same, X × Y = −Y × X and Y × Z = −Z × Y. A letter times itself gives I, because doing the same flip twice changes nothing: X × X = Y × Y = Z × Z = I. The table Y is i × X × Z, so up to a number in front, Y is an X and a Z together.

The H gate also undoes itself, H × H = I, and it changes X into Z.

1. H × X = 0.7071 × [[1, 1; 1, −1]] × [[0, 1; 1, 0]] = 0.7071 × [[1, 1; −1, 1]].
2. Times H once more: 0.5 × [[1, 1; −1, 1]] × [[1, 1; 1, −1]] = 0.5 × [[2, 0; 0, −2]] = Z.

> H × X × H = Z and H × Z × H = X ……… (T12)

The second half follows from the first one if you put an H on both sides of it.

## Tool 7 · A table laid on its side

Swap the two corners of a table and take the mirror of every number. The result is written with a small cross, M†, and you say "M dagger". For X, Y, Z and H nothing changes, and S† = [[1, 0; 0, −i]].

When you lay a product on its side, the order turns around, (M × N)† = N† × M†. A column laid on its side is a row, and that row is what stands on the left of an overlap. So the row that belongs to M × |a⟩ is ⟨a| × M†.

A gate can always be undone, and the table that undoes U is U†, so U† × U = I. For S you can check it: i × (−i) = 1. This has a consequence for overlaps. The overlap of U × |a⟩ with U × |b⟩ is ⟨a| × U† × U × |b⟩, and the two tables in the middle cancel.

> a gate changes no overlap: the overlap of U × |a⟩ and U × |b⟩ is ⟨a|b⟩ ……… (T13)

## Tool 8 · Several qubits, written with labels

Two qubits in 0 and 1 are written |01⟩, and three qubits have labels with three digits. There are 8 labels for three qubits and 2^n for n qubits. A state of several qubits is a sum of labels with a number in front of each, for example 0.6 × |000⟩ + 0.8 × |111⟩, and the size squared of a number is the chance to read that label.

Two different labels are opposites, and a label with itself has the overlap 1. So in an overlap of two sums only equal labels meet.

> overlap of two sums of labels = sum of (mirror of the first number × second number) over the labels that both have ……… (T14)

A small number under a letter says on which qubit a gate acts. On labels the gates are easy. X₂ turns the second digit over. Z₂ puts a minus sign in front if the second digit is 1. A CNOT looks at one digit and turns another one over.

> CNOT from qubit 1 to qubit 2: |00⟩ → |00⟩, |01⟩ → |01⟩, |10⟩ → |11⟩, |11⟩ → |10⟩ ……… (T15)

As in tool 5, a gate treats the parts of a sum one by one. A CNOT from qubit 1 to qubit 2 turns 0.6 × |00⟩ + 0.8 × |10⟩ into 0.6 × |00⟩ + 0.8 × |11⟩. An H gate on a digit gives two labels, 0.7071 × (|0⟩ + |1⟩) for a 0 and 0.7071 × (|0⟩ − |1⟩) for a 1, and you multiply the brackets out.

## Tool 9 · A question with two answers

Take a table S with S × S = I that does not change when you lay it on its side, for example Z, or Z on two qubits at once. Such a table is a question with two answers. If S leaves a state alone, S × |ψ⟩ = |ψ⟩, the answer for this state is certain and is called +1. If S turns its sign, S × |ψ⟩ = −|ψ⟩, the answer is certain too and is called −1.

Every other state is a sum of one part of each sort, and you can write the two parts down.

1. The part for +1 is (|ψ⟩ + S × |ψ⟩) ÷ 2. Let S act on it: (S × |ψ⟩ + S × S × |ψ⟩) ÷ 2 is the same thing again, because S × S = I.
2. The part for −1 is (|ψ⟩ − S × |ψ⟩) ÷ 2, and S turns its sign.
3. Together they give |ψ⟩ back.

> the answers of S: +1 leaves (I + S) ÷ 2 × |ψ⟩, and −1 leaves (I − S) ÷ 2 × |ψ⟩. The chance is the size squared of what is left ……… (T16)

After the answer you bring the part back to the length 1. For S = Z the first part is a × |0⟩ and the second one is b × |1⟩, which is the reading along Z that you know. For S = Z₁Z₂, which is Z on the first and on the second qubit, a label with two equal digits gets two minus signs or none, so its answer is +1, and a label with two different digits gets one, so its answer is −1. On this page +1 always means "same" and −1 always means "differ".

## Tool 10 · Even and odd

Write 0 for even and 1 for odd. Then even plus even is even, even plus odd is odd, and odd plus odd is even.

> 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0 ……… (T17)

Everything else works as with ordinary numbers. Two rows of bits are added place by place, so 1 0 1 + 0 1 1 = 1 1 0, and a row added to itself gives only zeros. A row meets a string like this: multiply place by place and add up. The row 1 1 0 and the string 0 1 1 give 0 + 1 + 0 = 1. In words, the result says whether the number of places where both have a 1 is even or odd. So a row of bits is a question about a string: is the number of 1s at my places even?

## Tool 11 · Rows that say something new

Look at the three rows 1 1 0, 0 1 1 and 1 0 1. The third is the sum of the first two. If you know that a string has an even number of 1s at the places of the first row and at the places of the second row, you know it for the third row as well, so the third row tells you nothing new. Rows are called independent if none of them is a sum of others.

To find out how many of your rows are independent, pick a row that has a 1 in the first column and add it to every other row with a 1 there. Now only that row has a 1 in the first column. Go on with the next column and the rows you have not used, until you are through. Rows that have turned into zeros were sums of the others. The rows that are left are independent, and their number is called r.

1. With r independent rows you can form 2^r different sums, because you may take each row or leave it out, and no two choices give the same sum. If two choices did, then adding the two would give zero, and one of the rows would be a sum of others after all.
2. How many strings of n bits have an even number of 1s at the places of every row? After the clean-up each row has a 1 in a column where no other row has one. So you can choose the other n − r bits as you like, and each row then fixes its own bit.

> r independent rows of n bits: 2^r sums, and 2^(n − r) strings that are even for all of them ……… (T18)

## Tool 12 · Strings of letters

A gate that acts on several qubits with one letter each is written as a string, so X Z I means X on the first qubit, Z on the second and nothing on the third. You multiply two strings place by place. The products of two different letters give the third one with a number in front.

> X × Y = i × Z, Y × Z = i × X, Z × X = i × Y, and in the other order −i in place of i ……… (T19)

Now compare A × B with B × A for two strings. At a place where one letter is I, or where both letters are the same, the order does not matter. At a place with two different letters, which I call a clash, turning the order around gives a minus sign, by (T11). The signs of all places are multiplied, so an even number of clashes gives plus and an odd number gives minus.

> A × B = B × A if the number of clashes is even, and A × B = −B × A if it is odd ……… (T20)

X X X X and Z Z Z Z have four clashes, so they can trade places. X Z Z X I and I X Z Z X clash at the second and at the fourth place, so they can trade places too. X I and Z I clash once, and there the minus sign appears.

## Tool 13 · Ordinary codes in one table

An ordinary code is a list of allowed strings, called words, and the shortest way to give it is a table of checks. Each row of the table is a question as in tool 10, and a string is a word if every row gives 0. By (T18) a table with r independent rows of n bits has 2^(n − r) words, so the code holds n − r bits.

If a word gets an error, write the error as a string e with a 1 at every flipped place. The received string is word + e. The rows give 0 for the word, so what they give for the received string is what they give for e alone. This list of answers is the syndrome.

> syndrome = what the rows of the check table give for the error e ……… (T21)

The distance of the code is the smallest number of places in which two words differ. The sum of two words is a word too, so it is also the smallest number of 1s in a word that is not all zeros. Hamming's code has this table.

> [[0, 0, 0, 1, 1, 1, 1; 0, 1, 1, 0, 0, 1, 1; 1, 0, 1, 0, 1, 0, 1]] ……… (T22)

Read a column from top to bottom as a number in twos, so that the places count 4, 2 and 1. The fifth column is 1 0 1, which is 4 + 1 = 5, and in the same way every column spells its own number. So a single error at place 5 gives the syndrome 1 0 1, and the syndrome is the place. Two errors give the sum of two columns, which is never zero because no two columns are the same, but for places 1, 2 and 3 the three columns add up to zero. So the distance is 3.

## Tool 14 · How many strings have a given share of 1s

This tool is needed only in part 9. A string of n bits in which a share p of the places holds a 1 can be made in C(n, n × p) ways. For long strings this number is close to a power of two, and the exponent is n times a number that depends only on p.

> C(n, n × p) is about 2^(n × h(p)), with h(p) = −p × log₂ p − (1 − p) × log₂ (1 − p) ……… (T23)

Page A4 shows where h comes from. It is 0 for p = 0 and 1 for p = 0.5. For p = 0.1 it is 0.1 × 3.3219 + 0.9 × 0.1520 = 0.332 + 0.137 = 0.469. So there are about 2^469 strings of 1,000 bits with 100 ones in them. The number is not exact, but the longer the string, the less that matters for the exponent per place.
