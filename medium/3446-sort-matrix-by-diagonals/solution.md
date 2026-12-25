# 3446. Sort Matrix by Diagonals

**Difficulty:** Medium · **Tags:** Array, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/sort-matrix-by-diagonals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a square matrix, sort every top-left to bottom-right diagonal: those on or below the main diagonal in non-increasing order, those above it in non-decreasing order.

## Idea

A diagonal is the set of cells with the same `col - row`. Treat each one on its own: copy it out, sort it in the required direction, and write it back along the same cells.

## Steps

1. For `d` from `-(n - 1)` to `n - 1`: start at `(-d, 0)` if `d < 0`, else `(0, d)`.
2. Collect the diagonal's values, sort descending when `d <= 0`, ascending otherwise.
3. Write them back in order.

## Complexity

- **Time:** O(n² log n).
- **Space:** O(n) for one diagonal.
