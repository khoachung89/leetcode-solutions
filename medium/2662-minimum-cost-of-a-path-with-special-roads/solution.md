# 2662. Minimum Cost of a Path With Special Roads

**Difficulty:** Medium · **Tags:** Array, Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Travel on a grid from `start` to `target`, where walking costs the Manhattan distance. Some one-way special roads take you from one point to another for a fixed price. Return the cheapest total cost.

## Idea

Only a few points matter: the start, and the end of each special road (the place you are after using it). From any such point, the next useful move is either walking straight to the target, or walking to the start of some road and taking it. That gives a dense graph with at most 201 nodes and edges computed on the fly, so a simple O(V^2) Dijkstra (no heap needed) finds the cheapest cost to reach every road end. The answer is the best `dist[u] + |u - target|` over all settled nodes, including walking directly from the start.

## Steps

1. Nodes: index 0 is `start`, index `j + 1` is the end of road `j`.
2. Run Dijkstra: repeatedly settle the unsettled node `u` with the smallest distance.
3. Update the answer with `dist[u]` plus the walk from `u` to the target.
4. Relax each road `j`: `dist[u] + walk(u, road start) + cost` may improve `dist[j + 1]`.

## Complexity

- **Time:** O(m^2) for m special roads.
- **Space:** O(m).
