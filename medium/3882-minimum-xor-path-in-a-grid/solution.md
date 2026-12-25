# 3882. Minimum XOR Path in a Grid

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Bit Manipulation, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-xor-path-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Walk from the top-left to the bottom-right cell of a grid moving only right or down. A path's cost is the XOR of all values on it. Return the smallest cost over all paths. The grid has at most 1000 cells and values below 1024.

## Idea
The usual minimum-path DP (keep only the best value per cell) fails here: XOR is not monotone, so a larger XOR now can become a smaller one after the next cell. What saves us is that the **set of possible XOR values is tiny**: every value is below `2^10`, so every XOR is in `0..1023`. Keep, for every cell, the full set of XOR values reachable on some path ending there:

`reach(i, j) = { x ^ grid[i][j] : x in reach(i-1, j) or x in reach(i, j-1) }`.

The answer is the smallest value in the set of the last cell. Rows are processed top to bottom, so one row of sets is enough.

## Steps
1. For each cell in row-major order, build a boolean array of 1024 entries from the cell above and the cell to the left, XOR-ing each reachable value with the cell's value (start cell: just its own value).
2. Return the first `true` index in the last cell's array.

## Complexity
- **Time:** O(m * n * 1024), at most about one million steps.
- **Space:** O(n * 1024) for one row of sets.
