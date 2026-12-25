# 2556. Disconnect Path in a Binary Matrix by at Most One Flip

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/disconnect-path-in-a-binary-matrix-by-at-most-one-flip/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 grid you may walk only right or down, and only on cells holding 1. You may change at most one cell (not the two corners). Decide whether this can leave no path from the top-left corner to the bottom-right one.

## Idea

A right/down step always increases `i + j` by one, so every path visits exactly one cell on each anti-diagonal `i + j = d`. Call a cell useful if it is reachable from the start and can still reach the end (two simple DP sweeps, forward and backward). If the grid is already disconnected, the answer is yes. Otherwise, if some inner anti-diagonal has exactly one useful cell, every path must pass through it, and turning it into 0 cuts them all. If every inner anti-diagonal holds at least two useful cells, removing any single cell still leaves a path (in this monotone grid, two disjoint paths exist exactly when no diagonal is a bottleneck), so the answer is no.

## Steps

1. Forward sweep: `fwd[i][j]` is true for a 1-cell reachable from `(0,0)` via its top or left neighbour.
2. Backward sweep: `bwd[i][j]` is true for a 1-cell from which `(m-1,n-1)` is reachable via its bottom or right neighbour.
3. If the end is not reachable, return true.
4. Count the cells with `fwd && bwd` on each anti-diagonal `d = i + j`.
5. Return true if some `d` in `1..m+n-3` has a count of exactly 1, else false.

## Complexity

- **Time:** O(m·n).
- **Space:** O(m·n) for the two reachability tables.
