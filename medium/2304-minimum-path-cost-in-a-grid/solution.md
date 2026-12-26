# 2304. Minimum Path Cost in a Grid

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-path-cost-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds distinct values from `0` to `m*n - 1`. A path starts anywhere in the top row and moves down one row at a time to any column; moving from a cell with value `v` to column `j` of the next row costs `moveCost[v][j]`. The path's cost is the sum of the visited values plus all move costs. Return the cheapest cost to reach the bottom row.

## Idea

Moves only go downward, so the rows form layers and the best cost of reaching a cell depends only on the best costs of the row above. Let `dp[j]` be the cheapest cost of a path that ends at column `j` of the current row (including that cell's value). For the next row, `next[j] = grid[i][j] + min over p of (dp[p] + moveCost[grid[i-1][p]][j])`. The answer is the smallest entry of the last row.

## Steps

1. Start with `dp = grid[0]` (a path of one cell costs just its value).
2. For each next row `i`, for each column `j`, take the minimum over every column `p` of the previous row of `dp[p] + moveCost[grid[i-1][p]][j]`, then add `grid[i][j]`.
3. Replace `dp` with the new row.
4. Return `min(dp)`.

## Complexity

- **Time:** O(m * n^2): each of the `m * n` cells looks at `n` predecessors.
- **Space:** O(n) for two rows.
