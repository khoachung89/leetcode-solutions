# 1329. Sort the Matrix Diagonally

**Difficulty:** Medium · **Tags:** Array, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/sort-the-matrix-diagonally/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Sort every top-left to bottom-right diagonal of a matrix in ascending order, independently of the others, and return the matrix.

## Idea

Cells on the same diagonal share the value `row - col`, and each diagonal begins either in the top row or in the left column. So walk each diagonal from its start, copy its values out, sort them, and write them back along the same path.

## Steps

1. For each start cell `(0, c)` and `(r, 0)` with `r >= 1`:
2. Its length is `min(m - r, n - c)`.
3. Read the values along `(r + k, c + k)`, sort them, write them back in the same order.
4. Return the matrix.

## Complexity

- **Time:** O(m · n · log(min(m, n))): every cell is sorted once inside a diagonal of length at most `min(m, n)`.
- **Space:** O(min(m, n)) for one diagonal at a time.
