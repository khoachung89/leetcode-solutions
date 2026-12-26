# 1786. Number of Restricted Paths From First to Last Node

**Difficulty:** Medium · **Tags:** Dynamic Programming, Graph Theory, Topological Sort, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a connected, weighted, undirected graph with nodes 1..n, let `dist(x)` be the shortest distance from `x` to node `n`. Count the paths from node 1 to node `n` along which `dist` strictly decreases at every step, modulo 10^9 + 7.

## Idea

Two separate tasks hide here.

1. **Get `dist`.** It is a single-source shortest path from node `n` (the graph is undirected, so distance to `n` equals distance from `n`), with positive weights: Dijkstra.
2. **Count paths.** If we keep only the edges that go from a larger `dist` to a strictly smaller one, every path in this directed graph is restricted, and it can have no cycle (`dist` keeps falling). Counting paths in a DAG is a DP: `ways[n] = 1`, and `ways[u]` is the sum of `ways[v]` over neighbours `v` with `dist[v] < dist[u]`. Processing nodes in increasing `dist` order guarantees that every `ways[v]` needed is ready, so sorting by `dist` doubles as the topological order.

## Steps

1. Build the adjacency list.
2. Run Dijkstra from `n` to get `dist` (64-bit: a distance can exceed 2^31).
3. Sort the nodes by `dist`; set `ways[n] = 1`.
4. For each node `u` in that order, `ways[u] = Σ ways[v]` over neighbours with `dist[v] < dist[u]`, modulo 10^9 + 7. Stop after node 1.
5. Return `ways[1]`.

## Complexity

- **Time:** O((V + E) log V), Dijkstra plus a sort and a linear DP.
- **Space:** O(V + E).
