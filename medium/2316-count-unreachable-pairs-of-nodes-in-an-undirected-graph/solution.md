# 2316. Count Unreachable Pairs of Nodes in an Undirected Graph

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an undirected graph on `n` nodes, count the unordered pairs of distinct nodes that have no path between them.

## Idea

Two nodes are unreachable from each other exactly when they sit in different connected components. So only the component sizes matter: a component of size `s` forms `s * (nodes in the other components)` such pairs. Union-Find gives the sizes in near-linear time. To count each pair once, process the components one by one and pair each with the nodes that are still left after removing it: `s * (remaining - s)`, then shrink `remaining`.

The answer can reach about `n^2 / 2`, around 5 * 10^9, so it needs a 64-bit integer.

## Steps

1. Union the endpoints of every edge (union by size, path halving).
2. `remaining = n`. For every root `r`: `remaining -= size[r]`, then add `size[r] * remaining`.
3. Return the sum.

## Complexity

- **Time:** O((n + e) * α(n)), almost linear.
- **Space:** O(n) for the parent and size arrays.
