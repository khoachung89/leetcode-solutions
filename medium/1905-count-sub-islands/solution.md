# 1905. Count Sub Islands

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/count-sub-islands/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two binary grids of the same size mark land with 1. Count the islands (4-directionally connected groups of land) of the second grid whose every cell is also land in the first grid.

## Idea

An island of `grid2` is a sub-island exactly when none of its cells sits on water in `grid1`. So explore each island of `grid2` once with a flood fill and remember whether any visited cell has `grid1 == 0`. The important detail is to **finish** the flood fill even after a bad cell is found; stopping early would leave the rest of the island unvisited and it would be counted again later as a separate island.

## Steps

1. Scan every cell; when `grid2[r][c] == 1`, start a flood fill there.
2. Use an explicit stack (deep recursion can overflow on a 500 x 500 grid). Mark each cell 0 when it is pushed, so it is visited once.
3. For every popped cell, if `grid1` has water there, clear the `inside` flag.
4. When the stack empties, add 1 to the answer if `inside` is still true.

## Complexity

- **Time:** O(m * n); each cell is pushed at most once.
- **Space:** O(m * n) for the stack in the worst case; `grid2` is reused as the visited marker.
