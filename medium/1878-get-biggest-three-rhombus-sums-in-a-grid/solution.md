# 1878. Get Biggest Three Rhombus Sums in a Grid

**Difficulty:** Medium · **Tags:** Array, Math, Sorting, Heap (Priority Queue), Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rhombus here is a square turned 45 degrees whose four corners sit on cells of the grid; its sum adds the cells on its border only, and a single cell counts as a rhombus of size 0. Return the three largest **distinct** rhombus sums in decreasing order (fewer if there are fewer distinct values).

## Idea

A rhombus is fixed by its top corner `(r, c)` and its half-width `k`: the side corners are `(r + k, c - k)` and `(r + k, c + k)`, the bottom corner `(r + 2k, c)`. The grid is at most 50 x 50, so we can afford to enumerate every such rhombus and walk its border directly: each of the four edges contributes `k` cells (start corner included, end corner excluded), `4k` cells in total and no cell counted twice.

Only the top three distinct values are needed, so instead of storing every sum we keep a tiny sorted list of at most three values, skipping a sum that is already in it.

(Diagonal prefix sums would make each border O(1) instead of O(k); with these limits the direct walk is fast enough and simpler.)

## Steps

1. For every cell `(r, c)`, add `grid[r][c]` as a size-0 rhombus.
2. For `k = 1, 2, ...` while the bottom corner and both side corners stay inside the grid, walk the four edges and add the total.
3. `add(v)`: ignore `v` if already present; otherwise insert, sort descending and keep the first three.
4. Return the list.

## Complexity

- **Time:** O(m * n * min(m, n)^2), about 6 million steps at the limits.
- **Space:** O(1) besides the three kept values.
