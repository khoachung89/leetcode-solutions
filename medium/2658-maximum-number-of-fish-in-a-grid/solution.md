# 2658. Maximum Number of Fish in a Grid

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a grid, positive cells are water holding that many fish and zero cells are land. A fisher may start on any water cell and move between edge-adjacent water cells, collecting all fish. Return the largest catch possible (0 if there is no water).

## Idea

Moving freely inside a connected patch of water means the fisher can collect every fish in that patch. The answer is therefore the largest sum over connected components of positive cells, which a flood fill computes.

## Steps

1. Scan every cell; skip land and visited cells.
2. From each new water cell, run an iterative DFS that marks cells visited and sums their fish.
3. Keep the largest component sum.

## Complexity

- **Time:** O(m * n): every cell is pushed at most once.
- **Space:** O(m * n) for the visited marks and the stack.
