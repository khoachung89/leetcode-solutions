# 4084. Last Visited Cell in a Directional Grid

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Starting at the top-left cell, keep following the arrow (L, R, U, D) written in the current cell. Stop just before a move that would leave the grid or revisit a cell, and report the cell you are standing on.

## Idea
The walk is deterministic and never enters a cell twice, so it lasts at most `m·n` steps: simulate it with a visited table.

## Steps
1. Mark `(0, 0)` visited.
2. Repeatedly compute the next cell from the arrow; if it is outside the grid or already visited, return the current cell.
3. Otherwise mark it and move there.

## Complexity
- **Time:** O(m·n).
- **Space:** O(m·n).
