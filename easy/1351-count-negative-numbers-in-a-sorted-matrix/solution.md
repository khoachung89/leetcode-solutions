# 1351. Count Negative Numbers in a Sorted Matrix

**Difficulty:** Easy · **Tags:** Array, Binary Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid has every row and every column sorted from large to small. Count how many of its cells hold a negative value.

## Idea

In each row the negatives form a suffix. Because columns are sorted too, the first negative column can only move left (or stay) as we go from a lower row to an upper one. So we can walk a "staircase" from the bottom-left corner: when the current cell is negative, the whole rest of that row is negative and we move up; otherwise we move right. Each step discards a row or a column.

## Steps

1. Start at the bottom-left cell `(m - 1, 0)` with `count = 0`.
2. While the position is inside the grid:
   - if `grid[r][c] < 0`, add `n - c` (that cell and everything to its right) and move up one row;
   - otherwise move right one column.
3. Return `count`.

## Complexity

- **Time:** O(m + n), each step leaves a row or a column behind for good.
- **Space:** O(1).
