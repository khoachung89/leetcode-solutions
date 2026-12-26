# 2257. Count Unguarded Cells in the Grid

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-unguarded-cells-in-the-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `m x n` grid holds some guards and some walls. A guard watches every cell in the four straight directions until a wall or another guard blocks the line. Count the empty cells that no guard watches.

## Idea

Casting a ray from every guard can revisit the same long corridor once per guard. Instead, sweep each row left to right while carrying one flag: "is there a guard behind me with a clear line?". A guard turns it on, a wall turns it off, and an empty cell is marked watched while it is on. Doing the same sweep in the other three directions (right to left, top to bottom, bottom to top) covers every guard's four rays, and every cell is touched only four times.

A guard also blocks other guards' view, but since it switches the flag on anyway, the flag stays correct.

## Steps

1. Build the grid: 1 for guards, 2 for walls, 0 for empty.
2. Sweep every row both ways and every column both ways, marking empty cells as 3 while the flag is on.
3. Count the cells still at 0.

## Complexity

- **Time:** O(m·n + g + w): four passes over the grid.
- **Space:** O(m·n) for the grid.
