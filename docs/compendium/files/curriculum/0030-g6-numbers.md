---
title: 6th grade review: Numbers & Operations
summary: Dividing fractions, long division, decimals, GCF and LCM, integers and absolute value.
---
Each lesson is an object: `id`, title `t`, the Louisiana standard `std`, the Learn tab's HTML `learn`, and `gen()`, which makes one new problem each time it's called. The chapter [[sixth-grade-review|The 6th grade review]] walks through the unit.

@@ ^
**Dividing Fractions** (6.NS.1). The Learn text teaches "Keep · Change · Flip", with its examples drawn by [[fh]] when the page loads.

One problem in three is a word problem ("How many ¾-cup servings are in 6 cups of rice?"); the rest are bare `a/b ÷ c/d`. The numerators can be a little bigger than the denominators, so improper fractions appear too. The answer is built with [[F]], so it's stored simplified, and the solution shows the unsimplified product first when simplifying changes it.

@@ g6n / id: 'g6n2'
**Multi-Digit Division** (6.NS.2). The generator works **backwards**: it picks the divisor (12–48) and the answer (21–250) first and multiplies them to get the dividend. So the division always comes out exact, with no remainders to explain. The hint suggests rounding the divisor to the nearest ten to estimate.

@@ g6n / id: 'g6n3'
**Decimal Operations** (6.NS.3). One of four kinds, each built from whole numbers of hundredths or tenths so the arithmetic is exact (no `0.1 + 0.2` surprises):

- **Add** hundredths to tenths (the hint says to write the tenths with a trailing zero).
- **Subtract** two amounts in hundredths, the second smaller.
- **Multiply** tenths by tenths (the solution counts decimal places).
- **Divide** by a tenth, again built backwards from the answer so it's exact.

@@ g6n / id: 'g6n4'
**GCF and LCM** (6.NS.4). For a GCF, it picks the answer `g` and two numbers with no common factor, `m` and `n`, and asks about `g × m` and `g × n`. That guarantees the GCF really is `g`. For an LCM it picks two different numbers and works the answer out, and the solution lists the multiples of the larger one until the smaller one divides it.

@@ g6n / id: 'g6n5'
**Integers & Absolute Value** (6.NS.5–7). Four kinds: an absolute value, an opposite, a comparison (choose <, > or = between two integers, which can be equal), and "which is the least?" from three or four different integers. The hints all lean on the number line.
