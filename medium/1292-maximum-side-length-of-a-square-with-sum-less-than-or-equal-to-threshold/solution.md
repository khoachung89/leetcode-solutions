# 1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold

**Difficulty:** Medium · **Tags:** Array, Binary Search, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a grid of non-negative integers and a limit, find the largest side `k` such that some `k x k` sub-square has a sum no greater than the limit (0 if no single cell fits).

## Idea

With 2D prefix sums, the sum of any square is four lookups, O(1). Checking every side at every corner would still be O(m·n·min(m, n)).

Because all values are non-negative, a square that fits contains smaller squares that also fit, so the answer only ever needs to grow. Walk the grid in row-major order, treating each cell as the bottom-right corner, and only ask: "does the square of side `best + 1` ending here fit?" If yes, `best` grows by one. One step at a time is enough: if a square of side `s` ends at this cell, then a square of side `s - 1` ends at the cell diagonally before it (inside the larger square, sum no larger), which was visited earlier, so `best` was already at least `s - 1` when we reach this cell.

Binary search on the side with an O(m·n) feasibility check is an alternative at O(m·n·log(min(m, n))).

## Steps

1. Build `pre[i][j]`, the sum of the top-left `i x j` block, while scanning.
2. At cell `(i, j)` (1-based), let `k = best + 1`. If the square of side `k` with bottom-right corner here fits in the grid and its sum `pre[i][j] - pre[i-k][j] - pre[i][j-k] + pre[i-k][j-k]` is at most the threshold, set `best = k`.
3. Return `best`.

## Complexity

- **Time:** O(m·n), constant work per cell.
- **Space:** O(m·n) for the prefix table.
