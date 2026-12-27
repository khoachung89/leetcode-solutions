# 1971. Find if Path Exists in Graph

**Difficulty:** Easy · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/find-if-path-exists-in-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an undirected graph on vertices `0..n-1` as an edge list, decide whether `source` and `destination` lie in the same connected component.

## Idea

Only connectivity matters, not the path itself, so Union-Find is a natural fit: merge the two endpoints of every edge, then check whether `source` and `destination` share a root. It needs no adjacency list and no explicit stack or queue. A BFS or DFS from `source` that stops at `destination` is an equally good answer.

## Steps

1. Give every vertex its own parent.
2. For each edge `(u, v)`, find both roots and link one to the other if they differ (with path halving in `find`).
3. Return whether `find(source) == find(destination)`.

## Complexity

- **Time:** O((n + E) · α(n)) with path compression; practically linear.
- **Space:** O(n) for the parent array.
