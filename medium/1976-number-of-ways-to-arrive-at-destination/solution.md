# 1976. Number of Ways to Arrive at Destination

**Difficulty:** Medium · **Tags:** Dynamic Programming, Graph Theory, Topological Sort, Shortest Path, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a connected undirected graph with positive road times, count how many different routes from intersection `0` to intersection `n - 1` take the minimum possible total time. Return the count modulo `10^9 + 7`.

## Idea

Run Dijkstra from node `0`, and next to each node's best distance keep `ways[v]`, the number of shortest routes reaching it. When relaxing edge `u -> v` from a settled node `u`:

- a strictly shorter distance means every old route to `v` is no longer shortest, so `ways[v] = ways[u]`;
- an equal distance means the routes through `u` are extra shortest routes, so `ways[v] += ways[u]`.

Because weights are positive, a node is popped (settled) only after every node that can precede it on a shortest route, so `ways[u]` is final when it is propagated.

## Steps

1. Build the adjacency list.
2. `dist[0] = 0`, `ways[0] = 1`, push `(0, 0)` into a min-heap.
3. Pop `(d, u)`; skip it if `d > dist[u]` (stale).
4. For each neighbour `v` with weight `w`: if `d + w < dist[v]` set `dist[v]`, copy `ways[u]`, push; if equal, add `ways[u]` modulo `10^9 + 7`.
5. Return `ways[n - 1]`.

Distances can reach about `2 * 10^11`, so C# uses `long`; JavaScript numbers are exact up to `2^53`.

## Complexity

- **Time:** O((n + E) log E) for Dijkstra with a binary heap.
- **Space:** O(n + E).
