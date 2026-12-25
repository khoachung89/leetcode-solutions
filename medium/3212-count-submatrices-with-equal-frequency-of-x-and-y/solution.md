# 3212. Count Submatrices With Equal Frequency of X and Y

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-submatrices-with-equal-frequency-of-x-and-y/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A grid holds `'X'`, `'Y'` and `'.'`. Count the submatrices that contain the top-left cell, hold as many `X` as `Y`, and hold at least one `X`.

## Idea
A submatrix containing the top-left cell is fixed by its bottom-right corner `(i, j)`, so there are only `rows * cols` candidates, and each is a 2D prefix rectangle. Score `X` as `+1` and `Y` as `-1`: the counts are equal exactly when the prefix sum is 0. A second prefix sum counts the `X`s to require at least one. Both prefix sums can be built row by row with a running sum per column and a running sum along the row, so no full table is needed.

## Steps
1. Keep `colBal[j]` (X minus Y) and `colX[j]` (X count) for column `j` over the rows processed so far.
2. For each row, update the column totals with the row's cells, and sweep left to right adding them into `bal` and `xs`.
3. Each time `bal == 0` and `xs > 0`, add one to the answer.

## Complexity
- **Time:** O(rows * cols).
- **Space:** O(cols).
