# 3070. Count Submatrices with Top-Left Element and Sum Less Than k

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the submatrices that start at the top-left cell and whose sum is at most `k`.

## Idea

Such a submatrix is fixed by its bottom-right cell, so we need the 2D prefix sum of every cell. Keep running column sums over the rows seen so far; walking a row from left to right and adding those column sums gives the prefix sum of each cell. All values are non-negative, so once a prefix sum exceeds `k`, every cell further right and further down is also too large, and the row can stop early.

## Steps

1. Keep `colsum[j]`, the sum of column `j` over rows processed so far.
2. For each row, add the row to `colsum` while accumulating `prefix += colsum[j]`.
3. Count the cell when `prefix ≤ k`; otherwise break out of the row.

## Complexity

- **Time:** O(rows · cols)
- **Space:** O(cols)
