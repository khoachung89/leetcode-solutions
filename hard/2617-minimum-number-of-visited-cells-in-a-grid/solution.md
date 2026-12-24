# 2617. Minimum Number of Visited Cells in a Grid

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Stack, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From the top-left cell of a grid, each cell's value says how far right (in its row) or how far down (in its column) one jump may go. Return the fewest cells visited on a path to the bottom-right cell, counting both ends, or -1 if it cannot be reached.

## Idea

Every jump costs one, so plain BFS finds the shortest path. The trouble is the number of edges: a cell may jump to up to `m + n` cells, giving O(mn(m + n)) work. But BFS reaches each cell for the first time at its final distance, so once a cell is reached it never needs to be looked at again. Keep, for every row and every column, a "next unreached index" structure (union-find on indices, where a reached index points to the one after it). Expanding a cell then visits only cells that are still unreached, each of them exactly once.

## Steps

1. For each row `i`, `rowNext[i]` is a union-find over columns `0..n` (`n` is a sentinel); for each column `j`, `colNext[j]` is one over rows `0..m`.
2. Reaching cell `(i, j)` sets its distance, pushes it on the queue and links `j` to `j + 1` in row `i` and `i` to `i + 1` in column `j`.
3. Reach `(0, 0)` with distance 1 and run BFS.
4. For a popped cell with value `g`: walk `k = find(rowNext[i], j + 1)` while `k <= min(j + g, n - 1)`, reaching `(i, k)` and continuing from `find(k + 1)`. Do the same down the column with `colNext[j]`.
5. Return the distance when the bottom-right cell is popped, or -1 when the queue empties.

## Complexity

- **Time:** O(mn · α(mn)), since every cell is reached once and each `find` is near constant with path compression.
- **Space:** O(mn) for the union-find arrays, distances and the queue.
