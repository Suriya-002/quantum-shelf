---
title: Two sources, relative entropy and Gibbs' inequality
---

## Example 1 · The nightly build

Take the nightly build of Tool 5, and call the machine A and the result B. You want all five amounts of this part, H(A), H(B), H(B given A), H(A, B) and I(A ; B). The table of chances is the one from Tool 5.

| | Passed | Failed | Machine alone |
|---|---|---|---|
| Old machine | 0.08 | 0.12 | 0.2 |
| New machine | 0.72 | 0.08 | 0.8 |
| Result alone | 0.8 | 0.2 | 1 |

::: steps 61
0 word <11.6 6.1 old
0 word <11.6 13.5 new
0 word ~19.8 0.2 passed
0 word ~30.6 0.2 failed
0 tab#t 13 4.5 [[0.08, 0.12; 0.72, 0.08]] w=10
0 sum five amounts = ?
0 says For every night there are two facts, which machine ran the build and whether it passed. The table holds the chances of the four pairs.
1 tab 40.6 4.5 [[0.2; 0.8]] | alone
1.1 bar 0 31 86.8/1.291 | doubt about the machine | 0.722 k
1 sum H(A) = h(0.8) = 0.722
1 says Add up each row, and you have the machine alone, 0.2 and 0.8. That is 0.722 bits of doubt.
2 tab 13 20.6 [[0.8, 0.2]] w=10
2.1-6 bar 0 41.4 48.54/0.722 | doubt about the result | 0.722 l
2 sum H(B) = h(0.8) = 0.722
2 says Add up each column, and you have the result alone, 0.8 and 0.2. These are the same two chances, so it is 0.722 bits again.
3 lit t y 11 12
3 bar#o 57 0 29.8 | given old: 0.971 | 0.4 y 0.4 ; 0.6 r 0.6
3 sum 0.08 ÷ 0.2 = 0.4 and 0.12 ÷ 0.2 = 0.6
3 says Somebody tells you it was the old machine. Now only the first row counts. The build passed with chance 0.4 and failed with chance 0.6, and that is 0.971 bits of doubt.
4 lit t y 21 22
4 bar#n 57 10.4 29.8 | given new: 0.469 | 0.9 y 0.9 ; 0.1 r -
4 sum 0.72 ÷ 0.8 = 0.9 and 0.08 ÷ 0.8 = 0.1
4 says For the new machine it is 0.9 and 0.1, which leaves 0.469 bits.
5-5 bar 0 51.8 86.8/1.291 | doubt about the result, once you know the machine | 0.569 l
5 sum 0.2 × 0.971 + 0.8 × 0.469 = 0.1942 + 0.3752 = 0.569
5 says The old machine runs one night in five and the new one the other four. Weigh the two doubts by that, and 0.569 bits are left on average.
6 bar 0 51.8 86.8/1.291 | doubt about both together | 0.722 k ; 0.569 l
6 sum H(A, B) = 0.722 + 0.569 = 1.291
6 says Put the doubt about the machine first and add what is still open about the result. That is the doubt about both together, 1.291 bits.
7-7 bar 0 41.4 86.8/1.291 | doubt about the result | 0.569 l ; 0.153 g -
7-7 word 50 46 0.153 shared
7 sum I(A ; B) = 0.722 − 0.569 = 0.153
7 says Knowing the machine takes the doubt about the result from 0.722 down to 0.569. The green piece, 0.153 bits, is what the two share.
8 word <86.8 41.4 doubt about the result
8 bar 38.26 45 48.54/0.722 | 0.153 g - ; 0.569 l
8 word ~43.4 41.4 shared
8 sum 0.722 + 0.722 − 1.291 = 0.153
8 says Slide the bar of the result to the right until it ends where both together end. The part that lies under the bar of the machine is the green piece again.
A lit o y
A lit n y
A note 0.153 bits shared
A sum before: 0.722, old machine: 0.971, new machine: 0.469
A says One night the news can raise your doubt, as the old machine does. Over many nights it lowers it, from 0.722 to 0.569.
cap Brown is the machine and light blue is the result. In the two small bars on the right yellow is passed and red is failed.
:::

1. H(A). The machine is the old one with chance 0.2 and the new one with chance 0.8. By the table in Step 6 of part 1, a source with the chances 0.8 and 0.2 has 0.722 bits.
2. H(B). The build passes with chance 0.8 and fails with chance 0.2. These are the same two chances, so H(B) = 0.722 bits as well.
3. Given the old machine, by rule 5c: passed 0.08 ÷ 0.2 = 0.4 and failed 0.12 ÷ 0.2 = 0.6. The chances 0.6 and 0.4 give 0.971 bits.
4. Given the new machine: passed 0.72 ÷ 0.8 = 0.9 and failed 0.08 ÷ 0.8 = 0.1. The chances 0.9 and 0.1 give 0.469 bits.
5. By (13), each row's entropy times the chance of that row: 0.2 × 0.971 + 0.8 × 0.469 = 0.1942 + 0.3752 = 0.569 bits.
6. By (15): H(A, B) = 0.722 + 0.569 = 1.291 bits.
7. By (17): I(A ; B) = 0.722 − 0.569 = 0.153 bits.
8. Check with (18): 0.722 + 0.722 − 1.291 = 0.153.

Answer: H(A) = 0.722, H(B) = 0.722, H(B given A) = 0.569, H(A, B) = 1.291 and I(A ; B) = 0.153 bits. Lines 3 and 4 are worth a second look. Before you know the machine, the result holds 0.722 bits of doubt. If your colleague tells you it was the old machine, your doubt goes up to 0.971 bits, because that machine fails more often than it passes and you can no longer count on a pass. If she tells you it was the new one, your doubt drops to 0.469 bits. Over many nights the average is 0.569 bits, which is below 0.722, as (26) says it has to be.

## Example 2 · The wrong chances, both ways round

Your health check says OK with chance 0.9 and FAIL with chance 0.1, but let's say you planned for even odds and store one bit for every line. You want the waste per line. Then you want the waste in the opposite case, where the truth is even odds and you planned for 0.9 and 0.1. The plan is formula (20) twice, with the true chances in front each time.

::: steps 52
0 stick 43.4 0 43.4 51 p dash
0 bar#a 0 0 40 | the truth | 0.9 y ; 0.1 r -
0 bar#b 0 10.4 40 | your plan | 0.5 y ; 0.5 r
0 bar#c 46.8 0 40 | the truth | 0.5 y ; 0.5 r
0 bar#d 46.8 10.4 40 | your plan | 0.9 y ; 0.1 r -
0 sum waste = ? on the left, waste = ? on the right
0 says On the left the truth is lopsided and you planned for even odds. On the right it is the other way round.
1 lit a y
1 lit b y
1 sum log₂ 1.8 = 0.848 and log₂ 0.2 = −2.322
1 says Compare the two bars on the left piece by piece. An OK is 1.8 times as likely as you planned, and a FAIL only 0.2 times.
2 bar 0 21.6 40/1.2 | waste | 0.531 k ; 0.232 _
2 sum 0.763 − 0.232 = 0.531
2 says Weighed by the true chances, the OK adds 0.763 bits and the FAIL takes 0.232 off again. The waste is 0.531 bits per line.
3 bar 0 32 40/1.78 | you spend | 1 p 1
3.1 bar 0 42.4 40/1.78 | the best code spends | 0.469 g ; 0.531 k
3 sum 1 − 0.469 = 0.531
3 says You can check it with the costs. You spend one stored bit per line, and the best code would spend 0.469.
4 lit c y
4 lit d y
4 sum log₂ 0.55556 = −0.848 and log₂ 5 = 2.322
4 says Now the right side. An OK is only 0.55556 times as likely as you planned, and a FAIL is 5 times as likely.
5 bar 46.8 21.6 40/1.2 | waste | 0.737 k ; 0.424 _
5 sum −0.424 + 1.161 = 0.737
5 says This time the FAIL adds 1.161 bits and the OK takes 0.424 off. The waste is 0.737 bits.
6 bar 46.8 32 40/1.78 | you spend | 1.737 p
6.1 bar 46.8 42.4 40/1.78 | the best code spends | 1 g 1 ; 0.737 k
6 sum 0.5 × 0.152 + 0.5 × 3.322 = 1.737
6 says Your plan gives an OK 0.152 bits and a FAIL 3.322. With even odds that costs 1.737 bits on average, and the best code would cost 1.
A note 0.531 or 0.737 bits
A sum D(p ‖ q) = 0.531 and D(q ‖ p) = 0.737
A says The order matters. The mistake on the right costs more, because you planned a long code for FAIL and now it turns up half the time.
cap Yellow is OK and red is FAIL. The brown pieces are the waste, and the dashed ones are what is taken off.
:::

1. Truth 0.9 and 0.1, plan 0.5 and 0.5. For OK: 0.9 ÷ 0.5 = 1.8, and log₂ 1.8 = 0.25527 ÷ 0.30103 = 0.848. For FAIL: 0.1 ÷ 0.5 = 0.2, and log₂ 0.2 = −0.69897 ÷ 0.30103 = −2.322.
2. By (20): 0.9 × 0.848 + 0.1 × (−2.322) = 0.763 − 0.232 = 0.531 bits.
3. Check with (22): log₂ 2 − H = 1 − 0.469 = 0.531.
4. Truth 0.5 and 0.5, plan 0.9 and 0.1. For OK: 0.5 ÷ 0.9 = 0.55556, and log₂ 0.55556 = −0.25527 ÷ 0.30103 = −0.848. For FAIL: 0.5 ÷ 0.1 = 5, and log₂ 5 = 0.69897 ÷ 0.30103 = 2.322.
5. By (20): 0.5 × (−0.848) + 0.5 × 2.322 = −0.424 + 1.161 = 0.737 bits.
6. Check with (19). By (5), a plan for 0.9 and 0.1 spends 0.152 bits on an OK and 3.322 bits on a FAIL. With even odds the average cost is 0.5 × 0.152 + 0.5 × 3.322 = 0.076 + 1.661 = 1.737 bits, and the true entropy is 1 bit, so the waste is 0.737.

Answer: 0.531 bits per line one way round and 0.737 the other. Both are above 0, as (21) says, and they differ, so the order inside D(p ‖ q) has to be kept. The second mistake costs more because you planned a long code for FAIL and it turns up half the time.

## Example 3 · A wall of lockers with a favourite

Let's say the station has six lockers, and the attendant puts half of all parcels into locker 1 because it is nearest to her desk, and spreads the rest evenly over the other five. You want the entropy of the locker number, and how far it falls short of the most that six lockers can hold.

::: steps 66
0 who 0 0 13 attendant
0-0 cols 20 4.4 66.8 14/0.55 | 0.5 y 0.5 / 1 ; 0.1 _ ? / 2 ; 0.1 _ ? / 3 ; 0.1 _ ? / 4 ; 0.1 _ ? / 5 ; 0.1 _ ? / 6
0 sum entropy = ?, and how far below the most?
0 says Six lockers, and the attendant has a favourite. Half of all parcels go into locker 1, and the rest are spread evenly over the other five.
1 cols#c 20 4.4 66.8 14/0.55 | 0.5 y 0.5 / 1 ; 0.1 l - / 2 ; 0.1 l - / 3 ; 0.1 l - / 4 ; 0.1 l - / 5 ; 0.1 l - / 6
1-4 word ~36.3 12 0.1
1-4 word ~47.7 12 0.1
1-4 word ~59.1 12 0.1
1-4 word ~70.5 12 0.1
1-4 word ~81.9 12 0.1
1 sum 0.5 ÷ 5 = 0.1 and 0.5 + 5 × 0.1 = 1
1 says The other half is shared by five lockers, so each of them has the chance 0.1.
2 blocks 0 29.4 86.8 13/3.5 | 0.5 1 y 1 ; 0.1 3.322 l - ; 0.1 3.322 l - ; 0.1 3.322 l 3.322 ; 0.1 3.322 l - ; 0.1 3.322 l -
2 sum log₂ 2 = 1 and log₂ 10 = 3.322
2 says Locker 1 is a one in two chance, so it tells you 1 bit. Any other locker is one in ten and tells you 3.322 bits.
3 bar 0 45.6 86.8/2.7 | entropy | 0.5 y ; 1.661 l ; 4.1:0.424 _ 0.424
3 sum 0.5 × 1 + 5 × 0.1 × 3.322 = 0.5 + 1.661 = 2.161
3 says The areas add up to 2.161 bits.
4 bar 0 56 86.8/2.7 | the most that six lockers can hold | 2.585 g
4 sum 2.585 − 2.161 = 0.424
4 says Six equally likely lockers hold 2.585 bits, so the favourite costs 0.424 bits.
5 stick 20 14.16 86.8 14.16 p dash
5 word <19 12.6 1/6
5 sum 0.5 ÷ (1/6) = 3 and 0.1 ÷ (1/6) = 0.6
5 says The dashed line on top is an even chance, one in six. Locker 1 is 3 times as likely as that, and each of the others 0.6 times.
6 lit c y
6 sum 0.5 × 1.585 + 5 × 0.1 × (−0.737) = 0.7925 − 0.3685 = 0.424
6 says Take the logarithms of 3 and 0.6, weigh them by the chances and add. That is the distance from the even chances, and it is the same 0.424 bits.
A note 2.161 of 2.585 bits
A sum 0.424 bits below the most
A says Ask about locker 1 first. Half of the time that one question ends the search.
cap The columns on top are chances. The blocks below them are as wide as a chance and as high as the information.
:::

1. Locker 1 has chance 0.5 and each of the other five has 0.5 ÷ 5 = 0.1. Check with rule 1a: 0.5 + 5 × 0.1 = 1.
2. Information in locker 1: log₂ 2 = 1 bit. Information in any other locker: log₂ 10 = 1 ÷ 0.30103 = 3.322 bits.
3. By (7): H = 0.5 × 1 + 5 × 0.1 × 3.322 = 0.5 + 1.661 = 2.161 bits.
4. By (23), the most that six lockers can hold is log₂ 6 = 2.585 bits, the number from example 2 of part 1. The shortfall is 2.585 − 2.161 = 0.424 bits.
5. Check with (22), which says the shortfall is D(p ‖ even chances). Each even chance is 1/6. For locker 1: 0.5 ÷ (1/6) = 3, and log₂ 3 = 0.47712 ÷ 0.30103 = 1.585. For any other locker: 0.1 ÷ (1/6) = 0.6, and log₂ 0.6 = −0.22185 ÷ 0.30103 = −0.737.
6. By (20): 0.5 × 1.585 + 5 × 0.1 × (−0.737) = 0.7925 − 0.3685 = 0.424 bits.

Answer: 2.161 bits, which is 0.424 below the 2.585 bits of six equally likely lockers. In practice you would ask about locker 1 first, and half of the time that one question ends the search.

## Example 4 · Rounding a report off

Let's say you write a finer report than before, with three values, dry, light rain and heavy rain, while your friend still writes rainy or dry. Over a long run the chances are these.

| | His report: rainy | His report: dry | Your report alone |
|---|---|---|---|
| Yours: dry | 0.05 | 0.45 | 0.5 |
| Yours: light rain | 0.20 | 0.05 | 0.25 |
| Yours: heavy rain | 0.25 | 0 | 0.25 |
| His report alone | 0.5 | 0.5 | 1 |

You want to know how much your report tells you about his, and how much of that is left when you round your report off to rain or dry.

::: steps 55
0 word ~20.8 0.2 his: rainy
0 word ~36.6 0.2 his: dry
0-4 word <11.4 6.1 dry
0-4 word <11.4 13.5 light
0-4 word <11.4 20.9 heavy
0-4 tab#t 11.8 4.5 [[0.05, 0.45; 0.20, 0.05; 0.25, 0]] w=14.6
0 sum What is lost when you round off?
0 says Your report has three values now, dry, light rain and heavy rain, and your friend still writes rainy or dry.
1 lit t y
1 sum 0.05 + 0.45 + 0.20 + 0.05 + 0.25 + 0 = 1
1 says The six chances add up to 1, so no case is missing.
2-4 bar 50 5.2 22 | 0.1 b - ; 0.9 y 0.9
2-4 word 74 6.2 0.469
2.1-4 bar 50 12.6 22 | 0.8 b 0.8 ; 0.2 y -
2.1-4 word 74 13.6 0.722
2.2-4 bar 50 20 22 | 1 b 1
2.2-4 word 74 21 0
2-4 word <86.8 0.2 doubt left
2 sum 0.05 ÷ 0.5 = 0.1, 0.20 ÷ 0.25 = 0.8 and 0.25 ÷ 0.25 = 1
2 says Go row by row. After dry his report is a nine in ten matter, after light rain eight in ten, and after heavy rain it is certain.
3 bar 0 29 86.8 | his report, 1 bit | 4:0.585 g 0.585 shared with yours ; 0.415 k
3 sum 0.5 × 0.469 + 0.25 × 0.722 + 0.25 × 0 = 0.415
3 says Weigh the three doubts by how often you write each value. On average 0.415 bits of doubt about his report are left.
4 sum 1 − 0.415 = 0.585
4 says His report alone is a fair question worth 1 bit. So your full report tells you 0.585 bits about it.
5 word <11.4 6.1 dry
5 word <11.4 13.5 rain
5 tab#c 11.8 4.5 [[0.05, 0.45; 0.45, 0.05]] w=14.6
5 lit c y 21 22
5 sum 0.20 + 0.25 = 0.45 and 0.05 + 0 = 0.05
5 says Now you round off and write rain for both kinds of rain. The two rows are added and become one.
6 bar 0 40 86.8 | his report, when you round off | 0.531 g 0.531 shared ; 0.469 k
6 word <86.8 0.2 doubt left
6 bar 50 5.2 22 | 0.1 b - ; 0.9 y 0.9
6 word 74 6.2 0.469
6 bar 50 12.6 22 | 0.9 b 0.9 ; 0.1 y -
6 word 74 13.6 0.469
6 sum I(C ; B) = 0.531
6 says This is the table of the two towns, where the reports share 0.531 bits.
7 box 46.09 43.6 4.69 5.2 r
7 word ~48.4 49.6 lost: 0.054
7 sum 0.585 − 0.531 = 0.054
7 says The red piece is the difference. Rounding off has cost 0.054 bits.
A note 0.054 bits lost
A sum full report: 0.585, rounded: 0.531
A says A summary can lose something and never gains anything. Heavy rain made his report certain. Merged with light rain it leaves you with nine in ten.
cap In the two long bars green is what your report tells you about his and brown is the doubt that is left.
:::

1. Check with rule 5a: 0.05 + 0.45 + 0.20 + 0.05 + 0.25 + 0 = 1.
2. Given dry, his report says rainy with chance 0.05 ÷ 0.5 = 0.1, which leaves 0.469 bits. Given light rain it says rainy with chance 0.20 ÷ 0.25 = 0.8, which leaves 0.722 bits. Given heavy rain it says rainy with chance 0.25 ÷ 0.25 = 1, so his report is certain and 0 bits are left.
3. By (13): 0.5 × 0.469 + 0.25 × 0.722 + 0.25 × 0 = 0.2345 + 0.1805 + 0 = 0.415 bits.
4. His report alone is a fair question worth 1 bit. By (17): I(A ; B) = 1 − 0.415 = 0.585 bits.
5. Now round off. The summary C says rain whenever your report says light rain or heavy rain. By rule 5b its row is the two rain rows added: 0.20 + 0.25 = 0.45 with his rainy, and 0.05 + 0 = 0.05 with his dry. The row for dry stays as it is.
6. The table of C and B now has the cells 0.45 and 0.05 in one row and 0.05 and 0.45 in the other, which is the table of the two towns. So I(C ; B) = 0.531 bits, by Step 5.
7. The difference is 0.585 − 0.531 = 0.054 bits.

Answer: your full report tells you 0.585 bits about his and the rounded one tells you 0.531, so rounding lost 0.054 bits, and (28) said it could not gain any. The loss comes from the two rain rows. Light rain put his report at eight in ten and heavy rain made it certain, and once the two are merged you only know nine in ten for both.

## Example 5 · Two qubits

Your colleague's device prepares two qubits at a time and always makes them opposite, 0 with 1 or 1 with 0, with even odds. She hands one of the two to you and keeps the other, and each of you reads along Z. You want to know what the two readings share.

::: steps 63
0 who 0 0 13 you
0 who 73.8 0 13 colleague
0 box 24 2 8 8 y 0
0 box 54.8 2 8 8 l 1
0 stick 33.6 6 53.2 6 p
0 word ~43.4 1 half the time
0 box 24 13 8 8 l 1
0 box 54.8 13 8 8 y 0
0 stick 33.6 17 53.2 17 p
0 word ~43.4 12 half the time
0 sum What do the two readings share?
0 says Your colleague's device always makes two opposite qubits, 0 with 1 or 1 with 0. You get one and she keeps the other.
1 word ~20.7 28 hers: 0
1 word ~32.5 28 hers: 1
1 word <12.4 33.8 yours: 0
1 word <12.4 41.2 yours: 1
1 tab#t 13.4 32.2 [[0, 0.5; 0.5, 0]] w=11
1 sum 0.5 + 0.5 = 1
1 says The table of the two readings has only two cells that ever happen, each with chance 0.5.
2 bar 46 23 40.8/2 | your reading alone | 1 y 1
2.1 bar 46 33.4 40.8/2 | her reading alone | 1 l 1
2 sum H(A) = H(B) = 1
2 says Each reading by itself is a 0 or a 1 with even odds. That is one full bit of doubt on either side.
3 bar 46 43.8 40.8/2 | both together | 1 p 1
3 sum H(A, B) = 1
3 says The pair has two possible values as well, so the doubt about both together is only 1 bit.
4 bar 46 54.2 40.8/2 | what they share | 1 g 1 ; A:1 _ singlet
4 sum 1 + 1 − 1 = 1 and H(B given A) = 1 − 1 = 0
4 says Two bits one by one and one bit together, so the readings share 1 bit. Once you have read yours, nothing about hers is open.
A note 1 bit shared
A sum this pair: 1 bit, the singlet: 2 bits
A says That is the most that two readings with one bit each can share. The singlet of the quantum page shares a second bit, which shows when both of you read along X.
cap The four bars use one scale, on which the full width is 2 bits.
:::

1. The table of the two readings: 0 with 1 has chance 0.5, 1 with 0 has chance 0.5, and the two pairs with equal readings have chance 0.
2. Each reading alone is 0 or 1 with even odds, so H(A) = H(B) = 1 bit.
3. By (12), the pair has two possible values with chance 0.5 each, and pairs that never happen add nothing, so H(A, B) = 1 bit.
4. By (18): I(A ; B) = 1 + 1 − 1 = 1 bit. By (15): H(B given A) = 1 − 1 = 0 bits.

Answer: the readings share 1 bit and no doubt is left over, which is the most that two one-bit readings can share. The singlet of the quantum page gives this same table when both of you read along Z, and its two halves share 2 bits. The second bit shows when both of you read along X. The singlet still gives opposite answers there, while the two qubits of this example give answers that have nothing to do with each other.
