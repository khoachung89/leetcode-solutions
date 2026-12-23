# 664. Strange Printer

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/strange-printer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A printer can, in one turn, print a block of one repeated letter over any contiguous range, overwriting what was there. Find the fewest turns needed to produce a given string.

## Idea

First collapse runs of equal letters (`aaabbb` becomes `ab`): a run is always printed together, so this changes nothing but shortens the input.

Let `dp[i][j]` be the fewest turns for the substring `t[i..j]`. Look at the last letter `t[j]`:

- It can get its own turn: `dp[i][j - 1] + 1`.
- Or it can be printed by the same turn that prints an earlier equal letter `t[k]` (`i <= k < j`, `t[k] == t[j]`). That turn stretches from `k` to `j`, and the letters strictly between are printed on top of it afterwards. The cost is `dp[i][k] + dp[k + 1][j - 1]`: the turn is already counted inside `dp[i][k]` (it can be taken as the turn that prints `t[k]`), and the middle is an independent subproblem (zero when empty).

Take the minimum. Filling `i` from right to left and `j` from left to right means every needed value is ready.

## Steps

1. Collapse consecutive duplicates into `t` of length `n`.
2. For `i` from `n - 1` down to `0`: `dp[i][i] = 1`; for `j` from `i + 1` to `n - 1`, start with `dp[i][j - 1] + 1`.
3. For each `k` in `[i, j)` with `t[k] == t[j]`, try `dp[i][k] + dp[k + 1][j - 1]`.
4. Return `dp[0][n - 1]`.

## Complexity

- **Time:** O(n^3) over the interval endpoints and the split point.
- **Space:** O(n^2) for the table.
