# 2360. Longest Cycle in a Graph

**Difficulty:** Hard · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Problem on LeetCode](https://leetcode.com/problems/longest-cycle-in-a-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node of a directed graph has at most one outgoing edge. Return the number of nodes on the longest cycle, or -1 if the graph has no cycle.

## Idea

From any node there is only one way forward, so walking from a start node traces a single path. That path either ends at a node without an edge, or runs into a node already visited. Give every visited node a global, ever-increasing timestamp, and remember `first`, the timestamp at which the current walk began.

When the walk stops at a visited node `u`:
- if `stamp[u] >= first`, `u` was visited during this walk, so the path has just closed a cycle, and its length is `time - stamp[u]` (the nodes stamped from `u` up to the last one);
- otherwise `u` belongs to an older walk, whose cycle (if any) was already measured.

Every node is stamped exactly once, so the whole graph costs O(n), and no cycle is counted twice.

## Steps

1. `stamp[i] = 0` for all nodes, `time = 1`, `best = -1`.
2. For each unvisited `start`: set `first = time`; follow edges, stamping nodes with `time++`, until reaching -1 or a stamped node `u`.
3. If `u != -1` and `stamp[u] >= first`, update `best` with `time - stamp[u]`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the stamps.
