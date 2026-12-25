# 3195. Find the Minimum Area to Cover All Ones I

**Difficulty:** Medium · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 0/1 grid contains at least one 1. Find the area of the smallest axis-aligned rectangle that contains every 1.

## Idea

A rectangle covers all the ones exactly when its top row is at or above the highest 1, its bottom row at or below the lowest 1, and likewise for the leftmost and rightmost columns. The tightest such rectangle is the bounding box of the ones, found by tracking four extremes in one scan.

## Steps

1. Scan every cell; for each 1 update the minimum and maximum row and column.
2. Return `(maxRow - minRow + 1) * (maxCol - minCol + 1)`.

## Complexity

- **Time:** O(rows · cols).
- **Space:** O(1).
