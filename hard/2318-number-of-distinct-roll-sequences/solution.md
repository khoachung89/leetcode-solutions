# 2318. Number of Distinct Roll Sequences

**Difficulty:** Hard · **Tags:** Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/number-of-distinct-roll-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the sequences of `n` six-sided die rolls in which every two neighbouring values are coprime, and any two equal values are more than two positions apart (so a value never repeats at distance 1 or 2). Return the count modulo 10^9 + 7.

## Idea

Whether a new roll `c` may be appended depends only on the last two rolls: `c` must be coprime with and different from the previous roll `b`, and different from the roll `a` before it. So the state "last two values" (at most 36 states) carries everything the future needs. Start with every valid pair for length 2 and extend one roll at a time. Length 1 is a special case: all six faces.

Neighbouring values that are equal are never coprime except for `1, 1`, so the rule "neighbours differ" must be checked on its own; precomputing a 6 x 6 table `ok[a][b]` = "distinct and coprime" covers both.

## Steps

1. If `n == 1`, return 6.
2. Build `ok[a][b]` for faces 1..6.
3. `dp[a][b] = 1` for every pair with `ok[a][b]`.
4. Repeat `n - 2` times: for every state `(a, b)` and next face `c` with `ok[b][c]` and `c != a`, add `dp[a][b]` to `next[b][c]` (mod 10^9 + 7).
5. Return the sum of all states.

## Complexity

- **Time:** O(n * 6^3), a constant 216 transitions per step.
- **Space:** O(6^2).
