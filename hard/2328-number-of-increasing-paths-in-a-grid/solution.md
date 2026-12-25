# 2328. Number of Increasing Paths in a Grid

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix · [Problem on LeetCode](https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count all paths in a grid that move between side-adjacent cells and whose values strictly increase along the way. A single cell counts as a path; the answer is taken modulo 10^9 + 7.

## Idea

Let `paths[c]` be the number of strictly increasing paths that **end** at cell `c`. Such a path is either `c` alone or an increasing path ending at a smaller neighbour, extended by `c`:

`paths[c] = 1 + sum(paths[nb] for neighbours nb with a smaller value)`.

Strictly increasing edges form a DAG (no cycle can keep increasing), and sorting the cells by value is a topological order of it. Processing cells from smallest to largest guarantees every smaller neighbour is final before it is read. The answer is the sum of `paths` over all cells. (A memoised DFS works too, but the sorted order avoids deep recursion on large grids.)

## Steps

1. Set `paths[c] = 1` for every cell.
2. Sort the cells by value, ascending.
3. For each cell in that order, add `paths` of every neighbour with a strictly smaller value (mod 10^9 + 7).
4. Return the sum of all `paths`.

## Complexity

- **Time:** O(mn log(mn)) for the sort; the DP pass is O(mn).
- **Space:** O(mn).
