# 470. Implement Rand10() Using Rand7()

**Difficulty:** Medium · **Tags:** Math, Rejection Sampling, Randomized, Probability and Statistics · [Problem on LeetCode](https://leetcode.com/problems/implement-rand10-using-rand7/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Only a function `rand7()` that returns a uniform random integer in 1..7 is available. Build `rand10()` that returns a uniform random integer in 1..10 using nothing but `rand7()`. The follow-up asks to keep the expected number of `rand7()` calls low.

## Idea

One roll has 7 outcomes, too few for 10. Simple arithmetic on rolls does not help either: the sum of two rolls is not uniform, and `rand7() % 10` can never give 8, 9 or 10.

Two independent rolls, however, address a **7 x 7 table**: `(r1 - 1) * 7 + r2` is uniform over 1..49. 49 is not a multiple of 10, so keep only 1..40, which splits into ten groups of four (`1 + (a - 1) % 10`), and **reject** 41..49 and try again. Rejection keeps the result uniform because, given that we accepted, each of the 40 kept values is equally likely. The chance to accept is 40/49, so the expected number of rolls is `2 * 49/40 = 2.45`.

The follow-up: a rejected value is not useless. If `a` fell in 41..49, then `a - 40` is uniform over 1..9; combined with one more roll it is uniform over 1..63. Keep 1..60, and if rejected again, `a - 60` is uniform over 1..3, which with one more roll gives 1..21; keep 1..20. Only after that do we start over. This brings the expected calls down to about 2.19.

The tests run `rand10()` up to 200000 times with the harness's `rand7()` and check that every value from 1 to 10 comes up about equally often (a value 10 seen only 4/49 of the time, as with "no rejection", is far outside the bound). They also check that `rand7()` really is used: fewer `rand7()` calls than `rand10()` calls fails.

## Steps

1. Loop:
2. `a = (rand7() - 1) * 7 + rand7()` (1..49). If `a <= 40`, return `1 + (a - 1) % 10`.
3. `a = (a - 41) * 7 + rand7()` (1..63). If `a <= 60`, return `1 + (a - 1) % 10`.
4. `a = (a - 61) * 7 + rand7()` (1..21). If `a <= 20`, return `1 + (a - 1) % 10`.
5. Otherwise repeat.

## Complexity

- **Time:** O(1) expected (about 2.19 calls to `rand7()` per result); the loop ends with probability 1.
- **Space:** O(1).
