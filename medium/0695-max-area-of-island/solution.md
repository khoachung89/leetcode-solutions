# 695. Max Area of Island

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/max-area-of-island/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 grid, an island is a group of 1-cells joined up, down, left or right. Return the number of cells in the largest island, or 0 if there is no land.

## Idea

Scan the grid; each time an unvisited land cell appears, flood-fill its whole island and count the cells. Sinking cells (setting them to 0) as soon as they are pushed marks them visited, so each cell is counted once. An explicit stack avoids deep recursion on large islands.

## Steps

1. For each cell that is 1: set it to 0, push it, `area = 0`.
2. While the stack is not empty: pop, add 1 to `area`, and push every neighbouring 1-cell after setting it to 0.
3. Keep the largest `area`.

## Complexity

- **Time:** O(rows · cols), each cell is pushed at most once.
- **Space:** O(rows · cols) for the stack in the worst case.
