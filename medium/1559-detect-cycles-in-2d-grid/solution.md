# 1559. Detect Cycles in 2D Grid

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/detect-cycles-in-2d-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a grid of letters, decide whether some closed path of length at least four moves through side-adjacent cells that all hold the same letter, without stepping straight back to the cell it just left.

## Idea

Link every pair of side-adjacent cells with equal letters; this gives an undirected graph, and the question is whether it contains a cycle. In a grid graph the shortest possible cycle already has four cells (a 2 x 2 block), so "length at least four" is automatic once a cycle exists. A classic way to find a cycle in an undirected graph is union-find: add the edges one at a time, and if an edge joins two cells that are already in the same component, there was already a path between them, and this edge closes it into a cycle.

## Steps

1. Give every cell its own set.
2. For each cell, consider the neighbour to the right and the one below (so each edge is processed once).
3. If the neighbour holds the same letter, find both roots. Equal roots mean a cycle: return `true`. Otherwise merge the sets.
4. If all edges are added without a clash, return `false`.

## Complexity

- **Time:** O(R·C·α(R·C)), nearly linear in the number of cells.
- **Space:** O(R·C) for the parent array.
