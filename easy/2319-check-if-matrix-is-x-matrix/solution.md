# 2319. Check if Matrix Is X-Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/check-if-matrix-is-x-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A square matrix is an X-matrix when every cell on its two diagonals is non-zero and every other cell is zero. Decide whether the given matrix is one.

## Idea

Cell `(i, j)` is on the main diagonal when `i == j` and on the anti-diagonal when `i + j == n - 1`. Each cell then has one simple requirement: non-zero if it is on a diagonal, zero otherwise. A cell breaks the rule exactly when "on a diagonal" equals "is zero", which makes the check a single comparison.

## Steps

1. For every cell compute `onDiagonal = (i == j) or (i + j == n - 1)`.
2. If `onDiagonal == (grid[i][j] == 0)`, return false.
3. Return true after the scan.

## Complexity

- **Time:** O(n^2), every cell once.
- **Space:** O(1).
