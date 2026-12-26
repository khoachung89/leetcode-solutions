# 743. Network Delay Time

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/network-delay-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A signal starts at one node of a directed graph whose edges carry non-negative travel times. Return how long it takes until every node has received it, or -1 if some node is never reached.

## Idea

Each node receives the signal at its shortest-path distance from the source, so the answer is the largest shortest-path distance. With non-negative weights that is Dijkstra's algorithm. The graph has at most 100 nodes, so instead of a heap we can pick the closest unfinished node by scanning an array, which is O(n^2 + E) and simple in every language.

## Steps

1. Build an adjacency list of `(neighbour, time)` pairs.
2. Set `dist[k] = 0` and every other distance to infinity.
3. Repeat up to `n` times: pick the unfinished node `u` with the smallest finite distance (stop if none), mark it finished, and relax every edge `u -> v` with `dist[v] = min(dist[v], dist[u] + w)`.
4. Take the maximum of `dist[1..n]`; if it is still infinity, return -1.

## Complexity

- **Time:** O(n^2 + E).
- **Space:** O(n + E) for the graph and the distances.
