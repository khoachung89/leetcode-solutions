# 675. Cut Off Trees for Golf Event

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/cut-off-trees-for-golf-event/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid has blocked cells (0), open ground (1) and trees (heights above 1). Starting at the top-left corner and moving in four directions, you must cut the trees in increasing order of height. Return the minimum total number of steps, or `-1` if some tree cannot be reached.

## Idea

The order of visits is forced: shortest tree first, then the next, and so on. So the total walk is just the sum of the shortest paths between consecutive targets (starting from the corner). A cut tree turns into open ground, which never blocks a later walk, so these shortest paths are independent of each other. Each shortest path in an unweighted grid is a plain BFS. If any BFS cannot reach its target, the whole task is impossible.

## Steps

1. Collect all cells with height above 1 and sort them by height.
2. Starting from `(0, 0)`, run a BFS to the next tree, skipping 0 cells.
3. If the BFS fails, return `-1`; otherwise add the distance and move to that tree.
4. Return the total after the last tree.

## Complexity

- **Time:** O(T * R * C) for T trees on an R x C grid: one BFS per tree.
- **Space:** O(R * C) for the BFS queue and visited grid.
