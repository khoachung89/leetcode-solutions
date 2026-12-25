# 3418. Maximum Amount of Money Robot Can Earn

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot walks from the top-left to the bottom-right cell of a grid, moving only right or down. A non-negative cell adds its value; a negative cell is a robber that takes away its absolute value, but the robot may cancel the effect of at most two robbers along its path. Return the largest final amount (it can be negative).

## Idea

Without the robbers' twist this is the classic "best path sum moving right or down" DP. The twist adds one small piece of state: how many cancellations have been used so far, 0, 1 or 2. So the state becomes `(row, column, used)`:

- Arriving at a cell with `used = k` comes from the cell above or the cell to the left with the same `k`, and then the cell's value is added.
- If the cell is a robber, it can also be cancelled: come from a neighbour with `k - 1` and add nothing.

Cancelling a non-negative cell would never help, so it is only offered on negative cells. The answer is the best of the three counts at the last cell, since "at most two" allows leaving cancellations unused.

Rows only depend on the previous row, so one row of `n x 3` values is enough.

## Steps

1. `dp[j][k]` is the best amount at column `j` of the current row with `k` cancellations; unreachable states hold a very negative sentinel.
2. The start cell begins from `prev = [0, -inf, -inf]`; any other cell takes `prev[k] = max(up[k], left[k])`.
3. `cur[k] = prev[k] + v`; if `v < 0`, also `cur[k] = max(cur[k], prev[k-1])` for `k >= 1`.
4. Return `max(dp[n-1][0..2])` after the last row.

## Complexity

- **Time:** O(m · n · 3).
- **Space:** O(n · 3).
