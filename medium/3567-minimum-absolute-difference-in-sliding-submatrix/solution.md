# 3567. Minimum Absolute Difference in Sliding Submatrix

**Difficulty:** Medium · **Tags:** Array, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every `k x k` window of a grid, report the smallest absolute difference between two different values inside it, or 0 if all values in the window are equal.

## Idea

The grid is at most 30 x 30, so there are at most a few hundred windows with at most 900 cells each. Sort each window's values: the closest pair of distinct values is always two neighbours in sorted order, so one pass over the sorted list (skipping equal neighbours) finds it.

## Steps

1. For each top-left corner `(i, j)`, collect the window's values and sort them.
2. Scan neighbouring pairs, ignoring equal ones, and keep the smallest gap (0 if there is none).

## Complexity

- **Time:** O((m - k + 1)(n - k + 1) · k² log k).
- **Space:** O(k²).
