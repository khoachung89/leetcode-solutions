# 3603. Minimum Cost Path with Alternating Directions II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an `m x n` grid you start at the top-left corner and must reach the bottom-right corner moving only right or down. Entering cell `(i, j)` costs `(i + 1) * (j + 1)` (the start costs 1), and seconds alternate between a forced move and a forced wait, where waiting on a cell costs that cell's `waitCost`. Return the cheapest total.

## Idea

Because moves and waits strictly alternate and the first second is a move, the timing is fixed: you leave the start immediately, you wait exactly once on every intermediate cell, and you stop as soon as you enter the target. So each cell on the path has a fixed price:

- start: `1`;
- any other cell: `(i + 1) * (j + 1) + waitCost[i][j]`;
- target: `(i + 1) * (j + 1)` (no wait).

The question becomes the classic minimum path sum with right/down moves: `dp[i][j] = price(i, j) + min(dp[i-1][j], dp[i][j-1])`. One row of `dp` is enough. Totals can exceed 32 bits.

## Steps

1. `dp[0] = 1` for the start.
2. Scan the grid row by row; for each other cell take the smaller of the value above (`dp[j]`) and to the left (`dp[j-1]`) and add the cell's price.
3. Return `dp[n-1]` after the last row.

## Complexity

- **Time:** O(m·n).
- **Space:** O(n).
