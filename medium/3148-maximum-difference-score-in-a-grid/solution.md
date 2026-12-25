# 3148. Maximum Difference Score in a Grid

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-difference-score-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From any start cell you may jump, any number of times but at least once, to a cell further down in the same column or further right in the same row; each jump scores the destination value minus the source value. Return the best total score.

## Idea

The scores **telescope**: a path `a -> b -> c` scores `(b - a) + (c - b) = c - a`. Only the first and last cells matter. The last cell `(i, j)` can be reached from any start `(i', j')` with `i' <= i`, `j' <= j` other than itself (go down, then right). So for every cell we need the minimum over its upper-left rectangle excluding the cell, which is `min(low[i-1][j], low[i][j-1])` with `low` the running 2D prefix minimum.

## Steps

1. Scan cells row by row.
2. `before = min(low[i-1][j], low[i][j-1])` (missing neighbours count as infinity).
3. If `before` exists, update `best = max(best, grid[i][j] - before)`.
4. Set `low[i][j] = min(before, grid[i][j])`.
5. Return `best` (it can be negative, since one move is required).

## Complexity

- **Time:** O(m · n).
- **Space:** O(m · n) for `low` (one row would suffice).
