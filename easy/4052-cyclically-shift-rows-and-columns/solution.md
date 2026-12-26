# 4052. Cyclically Shift Rows and Columns

**Difficulty:** Easy · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/cyclically-shift-rows-and-columns/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Rotate every row of a square grid to the left by its own amount, then rotate every column of the result upward by its own amount, and return the final grid.

## Idea
Instead of moving elements step by step, ask where each destination cell gets its value from. After a left rotation by `k`, column `j` holds what was in column `(j + k) mod n`; after an upward rotation by `k`, row `i` holds what was in row `(i + k) mod n`. Two passes with this "pull" formula build the answer directly. The order matters: rows first, then columns of the already shifted grid.

## Steps
1. Build `rows[i][j] = grid[i][(j + rowShift[i]) % n]`.
2. Build `result[i][j] = rows[(i + colShift[j]) % n][j]`.
3. Return `result`.

## Complexity
- **Time:** O(n^2).
- **Space:** O(n^2) for the two new grids.
