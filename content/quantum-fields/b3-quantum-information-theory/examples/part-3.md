---
title: Channels: the list of events, the two rules, the environment picture, the fingerprint
---

## Example 1 · A bit flip on the state between 0 and plus

A qubit from the device that makes 0 or plus goes through the bit flip channel with f = 0.1. You want its new table and its new entropy.

::: steps 60
0 eq ~43.4 4.3 [[0.75, 0.25; 0.25, 0.25]]"0.9 as it was" + [[0.25, 0.25; 0.25, 0.75]]"0.1 flipped"@1 = [[0.7, 0.25; 0.25, 0.3]]#n"after"@2
0 ball 20 41.5 15.5
0 arrow 0.5 0.5 l
0 sum new table = ?, new entropy = ?
0 says A qubit from the device that makes 0 or plus goes through a channel that flips one qubit in ten.
1 sum [[0.75, 0.25; 0.25, 0.25]] becomes [[0.25, 0.25; 0.25, 0.75]]
1 says A flip swaps 0 and 1, so the two numbers on the diagonal change places.
2 lit n
2 sum 0.9 × [[0.75, 0.25; 0.25, 0.25]] + 0.1 × [[0.25, 0.25; 0.25, 0.75]] = [[0.7, 0.25; 0.25, 0.3]]
2 says Nine qubits in ten come through as they were and one in ten is flipped. Weigh the two tables and add them.
3 lit n y 11 22
3.1 arrow 0.5 0.4
3 sum z = 0.7 − 0.3 = 0.4 and 0.8 × 0.5 = 0.4
3 says The arrow keeps its sideways part, 0.5. Its height shrinks from 0.5 to 0.4.
4 bar 44 20.6 42.8 | length before | 0.7071 l
4.1 bar 44 30.2 42.8 | length after | 0.6403 p
4 sum √(0.25 + 0.16) = √0.41 = 0.6403
4 says So the new arrow is a little shorter, 0.6403 instead of 0.7071.
5 bar 44 40.4 42.8 | entropy before | 0.601 l
5.1 bar 44 50 42.8 | entropy after | 0.680 p
5 sum 0.8202 × 0.286 + 0.1798 × 2.476 = 0.2346 + 0.4452 = 0.680
5 says A shorter arrow means more doubt. The entropy goes up from 0.601 to 0.680 bits.
A note 0.601 to 0.680 bits
A sum arrow: (0.5, 0, 0.4), entropy: 0.680 bits
A says The part of the arrow toward plus came through unharmed, and the part toward 0 paid.
cap Light blue is the qubit before the channel and white is the qubit after it.
:::

1. The table before is [[0.75, 0.25; 0.25, 0.25]]. X from both sides turns it into [[0.25, 0.25; 0.25, 0.75]].
2. By (25): 0.9 × [[0.75, 0.25; 0.25, 0.25]] + 0.1 × [[0.25, 0.25; 0.25, 0.75]] = [[0.7, 0.25; 0.25, 0.3]].
3. The arrow was (0.5, 0, 0.5). By (26) it becomes (0.5, 0, 0.8 × 0.5) = (0.5, 0, 0.4), and the table of line 2 says the same: z = 0.7 − 0.3 = 0.4 and x = 0.5.
4. The length is r = √(0.25 + 0.16) = √0.41 = 0.6403.
5. The entropy is h((1 + 0.6403) ÷ 2) = h(0.8202). 1 ÷ 0.8202 = 1.21921, and log₂ 1.21921 = 0.08608 ÷ 0.30103 = 0.286. 1 ÷ 0.1798 = 5.56174, and log₂ 5.56174 = 0.74521 ÷ 0.30103 = 2.476. So S = 0.8202 × 0.286 + 0.1798 × 2.476 = 0.2346 + 0.4452 = 0.680 bits.

Answer: the table is [[0.7, 0.25; 0.25, 0.3]], and the entropy has risen from 0.601 to 0.680 bits. The x part of the arrow came through unharmed and the z part paid.

## Example 2 · Waiting twice as long

A qubit in the state 1 waits on a chip, and in each microsecond it loses its energy with chance 0.36. You want to know what two microseconds do to it, and what they do to plus.

::: steps 46
0 ball 17 21 15.5
0-0 arrow 0 −1 r
0 word 38 0 still a 1
0 cols#a 38 8.4 21 27 | 1 r 1 / 0 ; 1.1:0.64 r 0.64 / 1 ; 2.1:0.4096 r 0.41 / 2
0 word 63 0 plus, sideways
0 cols#b 63 8.4 21 27 | 1 l 1 / 0 ; 3.1:0.8 l 0.8 / 1 ; 3.2:0.64 l 0.64 / 2
0 word ~48.5 41 microseconds
0 word ~73.5 41 microseconds
0 sum after two microseconds: a 1 = ?, plus = ?
0 says A qubit in the state 1 waits on a chip. In each microsecond it loses its energy with chance 0.36.
1-1 arrow 0 −0.28 r
1 sum 0.36 + 0.64 × (−1) = −0.28
1 says After one microsecond it is still a 1 with chance 0.64. Its arrow has climbed from the lowest point to −0.28.
2 arrow 0 0.1808 r
2 sum 0.64 × 0.64 = 0.4096
2 says The second microsecond leaves 0.64 of what was left, so a 1 is still a 1 with chance 0.4096.
3 arrow 0.64 0.5904 l
3 sum 0.8 × 0.8 = 0.64
3 says For plus, look at the sideways part. It shrinks by 0.8 in each microsecond, so 0.64 is left after two.
4 box 53 8.4 5.93 15.94 _
4 sum g = 1 − 0.4096 = 0.5904 and √0.4096 = 0.64
4 says Two rounds act like one longer round that loses 0.5904, the dashed piece. The root of what is left, 0.4096, gives the sideways part 0.64 again.
A lit a y 2
A lit b y 3
A note T2 is twice T1
A sum a 1 after 1 microsecond: 0.64, plus after 2 microseconds: 0.64
A says The two framed columns are equally high. The sideways part takes twice as long to fall as far, and that is what T2 = 2 × T1 says.
cap The columns show what is left after 0, 1 and 2 microseconds. On the ball the red arrow is the qubit that started in 1 and the blue one started in plus.
:::

1. After one microsecond the chance of a 1 is 0.64. By (31), z goes from −1 to 0.36 + 0.64 × (−1) = −0.28, and (1 − (−0.28)) ÷ 2 = 0.64 agrees.
2. After the second one the chance of a 1 is 0.64 × 0.64 = 0.4096.
3. For plus, the sideways part shrinks by 0.8 each time: 0.8 × 0.8 = 0.64.
4. So two rounds with g = 0.36 act like one round with g = 1 − 0.4096 = 0.5904, and √0.4096 = 0.64 confirms the sideways part.

Answer: after two microseconds a 1 is still a 1 with chance 0.41, and plus has kept 0.64 of its sideways part. The sideways part after two microseconds equals the chance of a 1 after one, which is the statement that T2 is twice T1 when energy loss is the only noise.

## Example 3 · Is this list a channel?

A colleague describes a loss process with two tables, [[1, 0; 0, 0.8]] and [[0, 0.6; 0, 0]]. Another one uses [[1, 0; 0, 0.8]] and [[0, 0.5; 0, 0]]. You want to know which of the two is a channel.

::: steps 62
0-0 tab 0 4.3 [[1, 0; 0, 0.8]] | first list
0-0 tab 25.9 4.3 [[0, 0.6; 0, 0]]
0-3 tab 0 25.6 [[1, 0; 0, 0.8]] | second list
0-3 tab 25.9 25.6 [[0, 0.5; 0, 0]]
0 sum Is every event on the list?
0 says Two colleagues describe a loss process with two tables each. The tables differ in one number, 0.6 or 0.5.
1 eq 0 4.3 [[1, 0; 0, 0.64]]"stays" + [[0, 0; 0, 0.36]]"falls"@2 = [[1, 0; 0, 1]]#s"first list"@3
1 bar 0 42.6 86.8 | first list, a qubit in 1 | 0.64 r stays 0.64 ; 2.1:0.36 y falls 0.36
1 sum [[1, 0; 0, 0.8]] × [[1, 0; 0, 0.8]] = [[1, 0; 0, 0.64]]
1 says The first table of the first list, with its dagger in front, gives the chances of the first event. A qubit in 1 stays there with chance 0.64.
2 sum [[0, 0; 0.6, 0]] × [[0, 0.6; 0, 0]] = [[0, 0; 0, 0.36]]
2 says The second table gives the other event. A qubit in 1 falls to 0 with chance 0.36.
3 lit s
3 sum [[1, 0; 0, 0.64]] + [[0, 0; 0, 0.36]] = [[1, 0; 0, 1]]
3 says Added up, the two events cover every qubit. The sum is the table I, as the rule asks.
4 eq 0 25.6 [[1, 0; 0, 0.64]]"stays" + [[0, 0; 0, 0.25]]"falls" = [[1, 0; 0, 0.89]]#u"second list"
4.3 bar 0 52.8 86.8 | second list, a qubit in 1 | 0.64 r stays 0.64 ; 0.25 y falls 0.25 ; A:0.11 _ ?
4 sum [[0, 0; 0.5, 0]] × [[0, 0.5; 0, 0]] = [[0, 0; 0, 0.25]] and 0.64 + 0.25 = 0.89
4 says The second list goes the same way, but its two events add up to 0.89 only.
A lit u r 22
A note An event is missing
A sum 1 − 0.89 = 0.11
A says The first list is a channel. The second is not, because for 11 qubits in 100 it does not say what happens to them.
cap The two bars follow a qubit that starts in 1. The first list accounts for all of it, and the second leaves a gap.
:::

1. The first table is its own dagger, and [[1, 0; 0, 0.8]] × [[1, 0; 0, 0.8]] = [[1, 0; 0, 0.64]].
2. The second table of the first list, laid on its side, is [[0, 0; 0.6, 0]], and [[0, 0; 0.6, 0]] × [[0, 0.6; 0, 0]] = [[0, 0; 0, 0.36]].
3. The sum is [[1, 0; 0, 0.64]] + [[0, 0; 0, 0.36]] = [[1, 0; 0, 1]], which is I. Rule (33) holds.
4. For the other list the second term is [[0, 0; 0.5, 0]] × [[0, 0.5; 0, 0]] = [[0, 0; 0, 0.25]], and the sum is [[1, 0; 0, 0.89]].

Answer: the first list is a channel and the second is not. With the second one, a qubit in 1 would end up somewhere with a total chance of only 0.89, so an event is missing from the list.

## Example 4 · Depolarizing plus in two ways

Plus goes through the depolarizing channel with q = 0.2. You want the result from (28) and from (29).

::: steps 62
0-0 tab 33.4 24 [[0.5, 0.5; 0.5, 0.5]] | plus goes in
0 sum What comes out when q = 0.2?
0 says Plus goes through the depolarizing channel. You work out the result by two routes.
1 eq ~43.4 4.3 [[0.5, 0.5; 0.5, 0.5]]"0.8 of plus" + [[0.5, 0; 0, 0.5]]"0.2 of noise" = [[0.5, 0.4; 0.4, 0.5]]#a"first route"
1 sum 0.8 × [[0.5, 0.5; 0.5, 0.5]] + 0.2 × [[0.5, 0; 0, 0.5]] = [[0.5, 0.4; 0.4, 0.5]]
1 says First route: 0.8 of plus stays, and the rest is replaced by the centre of the ball.
2 bar 0 21.6 86.8 | what happens to a qubit | 0.85 p nothing: 0.85 ; 2.1:0.05 l X ; 2.2:0.05 r Y ; 2.3:0.05 r Z
2 sum 0.85 + 3 × 0.05 = 1
2 says Second route: nothing happens with chance 0.85, and X, Y and Z come with chance 0.05 each.
3 bar 0 31.8 86.8 | what you have then | 0.9 l plus: 0.9 ; 3.1:0.1 r -
3.1 word <86.8 31.8 minus: 0.1
3 sum 0.85 + 0.05 = 0.9 and 0.05 + 0.05 = 0.1
3 says X leaves plus as it is, so it counts with the 0.85. Y and Z both turn plus into minus.
4 eq ~43.4 47 [[0.5, 0.5; 0.5, 0.5]]"0.9 of plus" + [[0.5, −0.5; −0.5, 0.5]]"0.1 of minus" = [[0.5, 0.4; 0.4, 0.5]]#b"second route"
4 sum 0.9 × [[0.5, 0.5; 0.5, 0.5]] + 0.1 × [[0.5, −0.5; −0.5, 0.5]] = [[0.5, 0.4; 0.4, 0.5]]
4 says Nine parts of plus and one part of minus make this table.
A lit a
A lit b
A note The same table
A sum arrow: (0.8, 0, 0)
A says Both routes end at the same table. A reading along X still says plus nine times in ten.
cap The first route is on top and the second one below it. Light blue stands for plus and red for minus.
:::

1. From (28): 0.8 × [[0.5, 0.5; 0.5, 0.5]] + 0.2 × [[0.5, 0; 0, 0.5]] = [[0.5, 0.4; 0.4, 0.5]].
2. From (29), nothing happens with chance 0.85, and each of X, Y and Z has the chance 0.05.
3. X leaves plus as it is, and Y and Z both turn it into minus. So plus is still plus with chance 0.85 + 0.05 = 0.9 and has become minus with chance 0.05 + 0.05 = 0.1.
4. 0.9 × [[0.5, 0.5; 0.5, 0.5]] + 0.1 × [[0.5, −0.5; −0.5, 0.5]] = [[0.5, 0.4; 0.4, 0.5]].

Answer: the same table by both routes, with the arrow (0.8, 0, 0). A reading along X gives the answer plus nine times in ten.

## Example 5 · Reading a fingerprint

A lab sends half of a perfect pair through an unknown channel and finds the table [[0.5, 0, 0, 0.4; 0, 0, 0, 0; 0, 0, 0, 0; 0.4, 0, 0, 0.5]]. You want to know which channel it is.

::: steps 56
0 tab#f 0 4.3 [[0.5, 0, 0, 0.4; 0, 0, 0, 0; 0, 0, 0, 0; 0.4, 0, 0, 0.5]] w=7.8 | what the lab finds
0 stick 18.6 3.4 18.6 34 y dash
0 stick 0.8 18.7 36.4 18.7 y dash
0 sum Which channel is it?
0 says A lab sends half of a perfect pair through an unknown channel and finds this table. Read it block by block.
1 lit f y 11 12 21 22
1.1 tab 2 41.7 [[1, 0; 0, 0]] | 0 turns into
1 sum 2 × [[0.5, 0; 0, 0]] = [[1, 0; 0, 0]]
1 says The upper left block, times 2, shows what becomes of a 0. It stays a 0.
2 lit f y 33 34 43 44
2.1 tab 31 41.7 [[0, 0; 0, 1]] | 1 turns into
2 sum 2 × [[0, 0; 0, 0.5]] = [[0, 0; 0, 1]]
2 says The lower right block shows what becomes of a 1. It stays a 1.
3 lit f y 13 14 23 24
3.1 tab 60 41.7 [[0, 0.8; 0, 0]] | the corner turns into
3 sum 2 × [[0, 0.4; 0, 0]] = [[0, 0.8; 0, 0]]
3 says The upper right block belongs to the corner of a table. Only 0.8 of the corner comes through.
4 bar 44 6 42.8 | what is left of a corner | 0.8 p 0.8 ; 0.2 r -
4.1 card 44 18.6 flip chance f = 0.1
4 sum 1 − 2 × 0.1 = 0.8
4 says A channel that keeps the diagonal and multiplies the corners by 1 − 2f is the phase flip channel. Here f is 0.1.
A note Phase flip, 1 in 10
A sum 1 − 2f = 0.8, so f = 0.1
A says One state, measured often enough, has told you what the channel does to every input.
cap The dashed lines cut the large table into its four blocks. The three small tables are twice the blocks.
:::

1. The upper left block times 2 is [[1, 0; 0, 0]]. By (35) the channel leaves a qubit in 0 as it is.
2. The lower right block times 2 is [[0, 0; 0, 1]]. A qubit in 1 stays as it is too.
3. The upper right block times 2 is [[0, 0.8; 0, 0]], where the input was |0⟩⟨1| = [[0, 1; 0, 0]]. So the channel multiplies that corner by 0.8, and the lower left block says the same of the other one.
4. A channel that keeps the diagonal and multiplies the corners by 1 − 2f is the phase flip channel. With 1 − 2f = 0.8, f = 0.1.

Answer: it is the phase flip channel with a flip chance of one in ten. One state, measured often enough, has told you what the channel does to every input.
