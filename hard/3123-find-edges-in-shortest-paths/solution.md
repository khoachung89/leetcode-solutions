# 3123. Find Edges in Shortest Paths

**Difficulty:** Hard · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/find-edges-in-shortest-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a weighted undirected graph, mark each edge that lies on at least one shortest path from node 0 to node n - 1.

## Idea

An edge `(a, b, w)` lies on a shortest path exactly when going from 0 to `a`, across the edge, then from `b` to n - 1 costs the shortest distance (or the same with `a` and `b` swapped). Both pieces are shortest distances from a fixed node, so two Dijkstra runs (from 0 and from n - 1) answer every edge in O(1).

## Steps

1. Build the adjacency list.
2. Run Dijkstra from 0 to get `d0` and from n - 1 to get `dn`. Let `D = d0[n - 1]`.
3. If n - 1 is unreachable, every edge gets `false`.
4. Otherwise edge `(a, b, w)` gets `d0[a] + w + dn[b] == D or d0[b] + w + dn[a] == D`.
5. Distances can exceed 32 bits, so use 64-bit integers in C#.

## Complexity

- **Time:** O((n + m) log n) for the two Dijkstra runs.
- **Space:** O(n + m).
