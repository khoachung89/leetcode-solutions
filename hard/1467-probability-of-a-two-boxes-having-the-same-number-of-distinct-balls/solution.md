# 1467. Probability of a Two Boxes Having The Same Number of Distinct Balls

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Backtracking, Combinatorics, Probability and Statistics · [Problem on LeetCode](https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`balls[i]` balls have colour `i`, and the total is even. The balls are shuffled uniformly and the first half goes into one box, the rest into the other. Return the probability that both boxes end up holding the same number of different colours.

## Idea

Treat every ball as distinguishable. Then each way of choosing which half of the balls lands in box 1 is equally likely, and there are `C(total, total/2)` of them. The outcome only depends on how many balls of each colour go to box 1: if `x` of the `b` balls of a colour do, that can happen in `C(b, x)` ways, and that colour counts toward box 1's distinct colours when `x > 0` and toward box 2's when `x < b`.

So we sweep the colours with a counting DP whose state is (balls placed in box 1 so far, distinct colours of box 1 minus distinct colours of box 2). Each colour multiplies in its binomial weight. The favourable count is the state with exactly half the balls in box 1 and a difference of 0.

## Steps

1. `dp[c][d]` = number of ball subsets of the colours seen so far that put `c` balls in box 1 with colour difference `d` (offset by `k` to keep indexes non-negative). Start with `dp[0][0] = 1`.
2. For each colour with `b` balls and each `x` in `0..b` (while `c + x <= half`): add `dp[c][d] * C(b, x)` to `next[c + x][d + (x > 0) - (x < b)]`.
3. Answer = `dp[half][0] / C(total, half)`.

All counts are at most `C(48, 24) ≈ 3.2·10^13`, so 64-bit integers, or doubles in JavaScript, hold them exactly.

## Complexity

- **Time:** O(k · half · k · maxBall), tiny for at most 8 colours of 6 balls.
- **Space:** O(half · k).
