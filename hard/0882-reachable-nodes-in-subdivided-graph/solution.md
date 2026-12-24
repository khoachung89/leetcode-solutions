# 882. Reachable Nodes In Subdivided Graph

**Difficulty:** Hard · **Tags:** Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every edge of an undirected graph is split into a chain by inserting a given number of new nodes. Starting at node 0, count how many nodes (original or new) can be reached in at most `maxMoves` steps.

## Idea

Building the subdivided graph could create up to 10^8 nodes, so do not. An edge with `cnt` new nodes is just a path of length `cnt + 1` between its endpoints, so run Dijkstra on the original graph with those weights. Original nodes count when their distance is `<= maxMoves`. For new nodes, look at each edge separately: from end `u` we can walk `maxMoves - dist[u]` steps into the edge (0 if negative or unreachable), from `v` likewise. Those two walks may overlap, so the edge contributes `min(cnt, fromU + fromV)` nodes.

## Steps

1. Build the adjacency list with weight `cnt + 1` per edge.
2. Dijkstra from node 0 with a min-heap.
3. Count original nodes with `dist <= maxMoves`.
4. For each edge add `min(cnt, max(0, maxMoves - dist[u]) + max(0, maxMoves - dist[v]))`.

## Complexity

- **Time:** O(E log V) for Dijkstra plus O(E) for the edge pass.
- **Space:** O(V + E).
