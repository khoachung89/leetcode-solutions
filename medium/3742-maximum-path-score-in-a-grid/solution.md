# 3742. Maximum Path Score in a Grid

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-path-score-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The grid holds only 0, 1 and 2. Walk from the top-left to the bottom-right cell moving only right or down. A cell with value `v` adds `v` to the score; a cell with 0 costs nothing, while a cell with 1 or 2 costs 1. Return the largest score of a path whose total cost is at most `k`, or `-1` if every path costs too much.

## Idea

Score and cost pull in different directions, so a plain "best score per cell" DP loses information: a high-score path might be over budget while a lower one fits. Add the spent cost to the state:

`dp[i][j][c]` = best score of a path to `(i, j)` that has spent exactly `c`.

Cell `(i, j)` with value `v` and cost `w` gets `dp[i][j][c] = v + max(dp[i-1][j][c-w], dp[i][j-1][c-w])`, using only reachable states (marked `-1` otherwise). Every path visits `m + n - 1` cells, so `k` can be capped there, which keeps the table at `m * n * (m + n)` entries. Only the previous row is needed.

## Steps

1. Cap `k` at `m + n - 1`.
2. Fill the DP row by row; the start cell uses its own value and cost.
3. Return the maximum of the bottom-right cell's states over all costs `0..k` (still `-1` if none is reachable).

## Complexity

- **Time:** O(m * n * min(k, m + n)).
- **Space:** O(n * min(k, m + n)).
