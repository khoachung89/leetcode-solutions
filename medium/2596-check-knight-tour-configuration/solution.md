# 2596. Check Knight Tour Configuration

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/check-knight-tour-configuration/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `n x n` board holds every number from `0` to `n*n - 1` once; the number in a cell says at which step a knight visited it. Decide whether this describes a real knight's tour that starts in the top-left corner.

## Idea

No search is needed: the grid already fixes the route. Store where each step number sits, then walk the steps in order. The tour must begin at `(0, 0)`, and each pair of consecutive positions must differ by a knight move: one coordinate by 1 and the other by 2. A compact test is `|dr| * |dc| == 2`, which is true only for `(1, 2)` and `(2, 1)`.

## Steps

1. If `grid[0][0] != 0`, return false.
2. Fill `row[v]`, `col[v]` with the cell of each value `v`.
3. For `k = 1 .. n*n - 1`, check `|row[k] - row[k-1]| * |col[k] - col[k-1]| == 2`; return false on the first failure.
4. Return true.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n^2) for the position table.
