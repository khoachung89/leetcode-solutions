# 3248. Snake in Matrix

**Difficulty:** Easy · **Tags:** Array, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/snake-in-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A snake starts in the top-left cell of an `n x n` grid whose cells are numbered row by row. Apply a list of moves and return the number of the final cell.

## Idea

Track the row and column; the cell number is `row * n + col`. The moves never leave the grid, so no bounds checks are needed.

## Steps

1. Start at row 0, column 0.
2. Apply each move to the row or column.
3. Return `row * n + col`.

## Complexity

- **Time:** O(k) for k commands.
- **Space:** O(1).
