# 885. Spiral Matrix III

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/spiral-matrix-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start at a given cell of a grid facing east and walk outward in a clockwise spiral, which may leave the grid and come back. List the grid cells in the order they are first reached until every cell has been visited.

## Idea

An outward clockwise spiral has a fixed rhythm: go 1 step east, 1 south, 2 west, 2 north, 3 east, 3 south, and so on. Each run length is used for two turns and then grows by one. We simply walk this path, even when it is outside the grid, and record a position only when it lies inside. The spiral keeps growing, so it eventually covers the whole grid.

## Steps

1. Put the start cell in the answer; set `step = 1` and direction east.
2. Repeat until the answer has `rows * cols` cells:
   - twice: walk `step` cells in the current direction, adding each in-grid cell, then turn right;
   - increase `step` by one.
3. Return the answer.

## Complexity

- **Time:** O(max(rows, cols)^2). The spiral has to reach the far corner, so its side grows to about `2 * max(rows, cols)` and it walks that many squared cells in total.
- **Space:** O(rows * cols) for the answer (O(1) extra).
