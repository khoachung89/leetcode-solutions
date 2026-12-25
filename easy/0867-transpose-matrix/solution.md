# 867. Transpose Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/transpose-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the transpose of a (possibly non-square) matrix: its rows become columns and its columns become rows.

## Idea

The transpose of an `m x n` matrix is an `n x m` matrix with `result[j][i] = matrix[i][j]`. Because the shape changes when `m != n`, the familiar in-place trick (swapping across the main diagonal) only works for square matrices; here we allocate a new matrix and fill it.

## Steps

1. Create an `n x m` result.
2. For every `i < m` and `j < n`, set `result[j][i] = matrix[i][j]`.
3. Return the result.

## Complexity

- **Time:** O(m * n).
- **Space:** O(m * n) for the output.
