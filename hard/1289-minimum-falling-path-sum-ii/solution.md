# 1289. Minimum Falling Path Sum II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-falling-path-sum-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a square grid, pick one cell from every row so that cells in consecutive rows are never in the same column. Return the smallest possible sum of the picked cells.

## Idea

The natural DP is `dp[r][c] = grid[r][c] + min(dp[r-1][j] for j != c)`, which costs O(n) per cell and O(n^3) overall. The inner minimum over "every column except `c`" only ever needs two numbers from the previous row: its smallest value (with its column) and its second smallest value. For every column except the one holding the smallest value the answer is the smallest value; for that one column it is the second smallest. So each row is processed in O(n) and only three numbers are carried from row to row.

Ties are handled naturally: if the smallest value appears in two columns, the second smallest equals it, so the column of the first one still gets the same value.

## Steps

1. Start with `best1 = 0`, `best1Col = -1`, `best2 = 0` (an imaginary row above the grid that allows any column).
2. For each row, for each column `c`: `cur = grid[r][c] + (best2 if c == best1Col else best1)`. Track the new smallest value, its column, and the new second smallest value.
3. Replace the carried triple with the new one.
4. Return `best1` after the last row.

## Complexity

- **Time:** O(n^2): every cell is visited once.
- **Space:** O(1) beyond the input.
