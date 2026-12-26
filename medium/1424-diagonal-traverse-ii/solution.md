# 1424. Diagonal Traverse II

**Difficulty:** Medium · **Tags:** Array, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/diagonal-traverse-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a jagged 2D array (rows may have different lengths), list all its values diagonal by diagonal, where each anti-diagonal is read from its bottom-left cell up to its top-right cell, starting from the top-left corner.

## Idea

All cells of one anti-diagonal share the same `row + col`, and within a diagonal the required order is by **decreasing row**. Walking a bounding rectangle would waste time on missing cells (the array can be very ragged), so we only touch existing cells: drop each value into bucket `row + col`. If we visit the rows from the bottom up, every bucket receives its values already in decreasing-row order, so concatenating the buckets gives the answer without sorting.

## Steps

1. For `i` from the last row up to row 0, for each `j` in that row, append `nums[i][j]` to `buckets[i + j]` (growing the bucket list as needed).
2. Concatenate the buckets in order of `d = 0, 1, 2, ...`.

## Complexity

- **Time:** O(N), where `N` is the number of cells.
- **Space:** O(N) for the buckets.
