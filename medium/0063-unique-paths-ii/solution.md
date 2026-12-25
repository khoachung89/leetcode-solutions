# 63. Unique Paths II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/unique-paths-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot starts in the top-left cell of a grid and may only step right or down. Some cells are walls (marked `1`). Count the distinct routes that reach the bottom-right cell without stepping on a wall.

## Idea

The number of routes into a free cell is the routes into the cell above it plus the routes into the cell to its left, because those are the only two ways to arrive. A wall has zero routes into it, so it simply stops contributing to its neighbours.

Each row only needs the row above it, so one array of length `cols` is enough: before updating, `ways[j]` still holds the value from the row above, and `ways[j - 1]` already holds the value for the current row.

## Steps

1. `ways = [0] * cols`, then `ways[0] = 1` (one way to be at the start, before looking at it).
2. For each row, for each column `j`:
   - If the cell is a wall, set `ways[j] = 0`.
   - Otherwise, if `j > 0`, add `ways[j - 1]` to `ways[j]`.
3. Return `ways[cols - 1]`.

A wall on the start cell sets `ways[0]` to 0 on the first step, so the whole grid correctly gets 0. Column 0 keeps its value from above until a wall in that column zeroes it, which also blocks every cell beneath it.

## Complexity

- **Time:** O(m · n), every cell is visited once.
- **Space:** O(n) for the rolling row.
