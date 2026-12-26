# 3142. Check if Grid Satisfies Conditions

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/check-if-grid-satisfies-conditions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a grid has every cell equal to the cell directly below it and different from the cell directly to its right.

## Idea

Both rules only involve neighbouring pairs, so one sweep that checks each cell against its lower and right neighbour (when they exist) settles it.

## Steps

1. For every cell `(i, j)`:
2. If there is a row below and `grid[i][j] != grid[i+1][j]`, return false.
3. If there is a column to the right and `grid[i][j] == grid[i][j+1]`, return false.
4. Return true.

## Complexity

- **Time:** O(m · n).
- **Space:** O(1).
