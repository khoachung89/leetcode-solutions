# 931. Minimum Falling Path Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-falling-path-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a square grid, go from any cell of the top row to the bottom row, moving each step one row down and at most one column sideways. Return the smallest possible sum of the visited cells.

## Idea

The cheapest way to reach a cell only depends on the cheapest ways to reach the (up to) three cells above it. So the best sums for one row are computed from the best sums of the row before, and only one previous row has to be kept.

## Steps

1. Let `prev` be the first row.
2. For each next row and each column `c`, set `cur[c] = matrix[r][c] + min(prev[c-1], prev[c], prev[c+1])`, skipping neighbours outside the grid.
3. Replace `prev` by `cur`.
4. Return the minimum of the last row.

## Complexity

- **Time:** O(n²), each cell is handled once with three lookups.
- **Space:** O(n) for two rows.
