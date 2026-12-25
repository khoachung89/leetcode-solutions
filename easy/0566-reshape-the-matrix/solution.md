# 566. Reshape the Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/reshape-the-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rebuild an `m x n` matrix as an `r x c` matrix, filling it with the same elements in row-by-row order. If the sizes do not match, return the original matrix.

## Idea

Reading a matrix row by row numbers its elements `k = 0, 1, 2, ...`. Element `k` sits at row `k / n`, column `k % n` in the original and must go to row `k / c`, column `k % c` in the new shape. One loop over `k` does the whole copy.

## Steps

1. If `m * n != r * c`, return `mat`.
2. Create an `r x c` result.
3. For `k` from 0 to `m * n - 1`: `result[k / c][k % c] = mat[k / n][k % n]` (integer division).
4. Return the result.

## Complexity

- **Time:** O(m * n).
- **Space:** O(m * n) for the result.
