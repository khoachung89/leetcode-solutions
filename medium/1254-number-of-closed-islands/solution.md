# 1254. Number of Closed Islands

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/number-of-closed-islands/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a grid of land (`0`) and water (`1`), count the land regions (4-directionally connected) that do not touch the outer edge of the grid, i.e. are fully surrounded by water.

## Idea

A region is closed exactly when none of its cells lies on the border. So first flood-fill every land region that starts from a border cell and turn it into water. Whatever land is left cannot reach the edge, and each remaining region is one closed island: count them with a normal flood fill.

## Steps

1. For each border cell that is land, sink its whole region (iterative DFS that writes `1`).
2. Scan the inner cells; for each land cell found, add one to the count and sink its region.
3. Return the count.

## Complexity

- **Time:** O(m * n); every cell is sunk at most once.
- **Space:** O(m * n) in the worst case for the DFS stack. The grid is modified in place.
