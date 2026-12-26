# 2326. Spiral Matrix IV

**Difficulty:** Medium · **Tags:** Array, Linked List, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/spiral-matrix-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Lay the values of a linked list into an `m x n` grid in clockwise spiral order, starting at the top-left corner. Cells the list does not reach hold `-1`.

## Idea

Pre-fill the grid with `-1`; that value doubles as the "not filled yet" marker, because list values are never negative. Walk the list while moving through the grid in the current direction (right, down, left, up). Whenever the next cell would leave the grid or is already filled, turn clockwise. This is the same rule as walking a spiral by hand.

## Steps

1. Create the `m x n` grid filled with `-1`; start at `(0, 0)` facing right.
2. For each list node: write its value into the current cell.
3. Look at the next cell in the current direction. If it is outside the grid or not `-1`, rotate the direction clockwise and recompute the next cell.
4. Move there and continue with the next node.
5. Return the grid.

## Complexity

- **Time:** O(m · n) to build the grid; the walk itself is O(list length).
- **Space:** O(m · n) for the output (O(1) extra).
