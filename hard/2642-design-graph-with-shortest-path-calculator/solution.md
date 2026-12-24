# 2642. Design Graph With Shortest Path Calculator

**Difficulty:** Hard · **Tags:** Graph Theory, Design, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/design-graph-with-shortest-path-calculator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class around a weighted directed graph: it starts with `n` nodes and a list of edges, can receive new edges later, and must answer "what is the cheapest cost from one node to another?" (`-1` when there is no path).

## Idea

All costs are positive, so each query is a single-source shortest path with non-negative weights: **Dijkstra**. Edges only ever get added, and the number of queries and additions is small (at most a few hundred each), so there is no need for anything clever such as maintaining all-pairs distances: keep an adjacency list, append on `addEdge`, and run Dijkstra on demand.

Two small improvements help in practice:

- Stop as soon as `node2` is popped from the heap: at that moment its distance is final.
- Skip stale heap entries (`d > dist[u]`) instead of decreasing keys.

An alternative that also passes is Floyd-Warshall once in the constructor, then updating all pairs in O(n²) for each new edge `a -> b`: `dist[i][j] = min(dist[i][j], dist[i][a] + cost + dist[b][j])`. That is better when queries vastly outnumber additions; with the given limits either works, and the Dijkstra version is the simpler one.

## Steps

1. Constructor: create `n` empty adjacency lists and add each edge.
2. `addEdge([a, b, cost])`: append `(b, cost)` to `adj[a]`.
3. `shortestPath(node1, node2)`: Dijkstra from `node1` with a min-heap of `(distance, node)`; return the distance when `node2` is popped, or `-1` if the heap empties first.

## Complexity

- **Time:** O(1) per `addEdge`; O((n + m) log m) per `shortestPath`, m being the current number of edges.
- **Space:** O(n + m) for the graph, plus O(n + m) during a query.
