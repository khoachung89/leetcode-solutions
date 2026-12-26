# 289. Game of Life

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/game-of-life/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Advance Conway's Game of Life by one generation on a 0/1 grid, in place. Every cell's next state depends on its current state and how many of its eight neighbours are currently alive: a live cell survives with 2 or 3 live neighbours, a dead cell becomes alive with exactly 3, and every other cell is dead next turn.

## Idea

All cells must update **simultaneously**, so if we overwrite a cell with its new value, its neighbours would later read the wrong (new) state. A copy of the board fixes that with O(mn) extra space.

To stay in place, store both generations in the same integer: bit 0 keeps the current state, bit 1 receives the next state. While counting neighbours we read only `cell & 1`, which is never disturbed by what we wrote into bit 1. A final pass shifts every cell right by one so the next state becomes the current one.

The rules collapse to one test: the cell is alive next turn exactly when it has 3 live neighbours, or it is alive now and has 2.

## Steps

1. For every cell, count live neighbours using `board[r][c] & 1` over the up-to-8 cells around it (clipped to the grid).
2. If `live == 3`, or `live == 2` and the cell is alive, set bit 1: `board[i][j] |= 2`.
3. After the whole grid is processed, replace each cell with `board[i][j] >> 1`.

## Complexity

- **Time:** O(m · n), each cell looks at at most 8 neighbours.
- **Space:** O(1) extra.
