# 419. Battleships in a Board

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/battleships-in-a-board/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A board holds ships drawn with `'X'` and water drawn with `'.'`. Every ship is a straight horizontal or vertical line of cells, and no two ships touch side by side. Count the ships.

## Idea

This looks like counting islands with a DFS, but the shape guarantee gives a shortcut: each ship has exactly one "head", its top-most, left-most cell. A cell is a head when it is `'X'` and neither the cell above nor the cell to the left is `'X'`. Because ships never touch, any other `'X'` cell has its ship-mate directly above or to the left. Counting heads needs one pass, O(1) extra memory and no changes to the board.

## Steps

1. Scan every cell.
2. Count it if it is `'X'`, the cell above is not `'X'` (or it is in the top row), and the cell to the left is not `'X'` (or it is in the first column).
3. Return the count.

## Complexity

- **Time:** O(mn).
- **Space:** O(1).
