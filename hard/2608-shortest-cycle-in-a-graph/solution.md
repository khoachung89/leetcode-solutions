# 2608. Shortest Cycle in a Graph

**Difficulty:** Hard · **Tags:** Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/shortest-cycle-in-a-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an undirected simple graph, return the length of its shortest cycle (its girth), or -1 if the graph has no cycle.

## Idea

Run a BFS from every vertex `s`. During the BFS, an edge `u - v` where `v` is already discovered and is not `u`'s BFS parent closes a cycle through the two tree paths: its length is at most `dist[u] + dist[v] + 1`. That value can overestimate the cycle it sees (the two paths may share a prefix), but when `s` lies on a shortest cycle, the BFS from `s` reports exactly its length. Taking the minimum over all sources therefore gives the girth. With `n` and `m` up to 1000, `n` BFS runs of O(n + m) each are fast enough.

## Steps

1. Build adjacency lists.
2. For each source: BFS keeping `dist` and `parent`.
3. For each edge `u - v` scanned: if `v` is new, set its distance and parent and enqueue it; else if `v != parent[u]`, update `best` with `dist[u] + dist[v] + 1`.
4. Return `best`, or -1 if it never changed.

## Complexity

- **Time:** O(n * (n + m)).
- **Space:** O(n + m).
