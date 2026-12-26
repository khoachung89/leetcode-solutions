# 2946. Matrix Similarity After Cyclic Shifts

**Difficulty:** Easy · **Tags:** Array, Math, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every row of a matrix is rotated `k` times (even-indexed rows one way, odd-indexed rows the other way). Decide whether the matrix ends up identical to how it started.

## Idea

A row looks the same after a rotation by `k` places exactly when it looks the same after the opposite rotation: both mean the row repeats with period `k mod n`. That is the case if and only if every element equals the element `k` positions further along (wrapping around). The direction therefore does not matter, and no rotation has to be simulated.

## Steps

1. Let `n` be the row length and reduce `k` to `k mod n`.
2. For every row and every column `j`, compare `row[j]` with `row[(j + k) mod n]`.
3. Return false at the first mismatch, true if none is found.

## Complexity

- **Time:** O(m * n), each cell is compared once.
- **Space:** O(1).
