# 2812. Find the Safest Path in a Grid

**Difficulty:** Medium · **Tags:** Array, Binary Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-safest-path-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an n x n grid some cells hold thieves. A path from the top-left to the bottom-right corner (moving in four directions) is as safe as the smallest Manhattan distance from any of its cells to any thief. Return the largest safety any path can have.

## Idea

First give every cell its distance to the nearest thief with a multi-source BFS that starts from all thieves at once. The question then becomes a bottleneck path: maximise the minimum cell value along a route. Open cells in decreasing order of distance and merge each with already-open neighbours in a union-find. The first moment the two corners land in the same set, the distance of the cells just opened is the answer, since every cell on that route is at least that safe and no safer route exists. Distances are below `2n`, so cells are grouped into buckets instead of being sorted.

## Steps

1. If a corner holds a thief, return 0.
2. Multi-source BFS from every thief to get `dist` for every cell.
3. Put each cell into bucket `dist`.
4. For `d` from the largest bucket down to 0: open its cells, union each with open neighbours; if both corners are open and connected, return `d`.

## Complexity

- **Time:** O(n^2 α(n^2)): BFS and the union-find each touch every cell a constant number of times.
- **Space:** O(n^2).
