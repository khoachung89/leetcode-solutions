# 766. Toeplitz Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/toeplitz-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a matrix is constant along every diagonal that runs from top-left to bottom-right.

## Idea

Every diagonal is constant exactly when each cell equals the cell diagonally above-left of it (when that exists). So compare each cell outside the first row and first column with its upper-left neighbour. This also only needs the previous row at any time, which answers the usual follow-up about reading the matrix one row at a time.

## Steps

1. For every cell `(r, c)` with `r >= 1` and `c >= 1`, compare it with `(r - 1, c - 1)`.
2. Return false on the first mismatch, otherwise true.

## Complexity

- **Time:** O(m * n): each cell is checked once.
- **Space:** O(1).
