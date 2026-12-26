# 1219. Path with Maximum Gold

**Difficulty:** Medium · **Tags:** Array, Backtracking, Matrix · [Problem on LeetCode](https://leetcode.com/problems/path-with-maximum-gold/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds amounts of gold, with 0 meaning an empty cell that cannot be entered. Starting on any gold cell, walk up, down, left or right through gold cells without revisiting one, collecting everything you step on. Return the largest total any such walk can collect.

## Idea

This is a longest-simple-path search, which has no shortcut in general, but the problem keeps the number of gold cells tiny (at most 25), so exhaustive search is the intended solution. Run a depth-first search from every gold cell; while a cell is on the current path, temporarily set it to 0 so it is not entered again, and restore it on the way back. Each call returns the best gold collectable starting from its cell given the cells already used.

## Steps

1. For every cell with gold, call `dfs(r, c)` and keep the maximum result.
2. In `dfs`, remember `gold = grid[r][c]`, set the cell to 0.
3. Try the four neighbours that are inside the grid and still hold gold; take the best result among them (0 if none).
4. Put `gold` back into the cell and return `gold + best`.

## Complexity

- **Time:** O(k · 3^k) in the worst case, where k is the number of gold cells (at most 25): from each start the search branches into at most 3 new directions per step. In practice the narrow corridors the limits allow keep it fast.
- **Space:** O(k) for the recursion depth (the grid is restored after the search).
