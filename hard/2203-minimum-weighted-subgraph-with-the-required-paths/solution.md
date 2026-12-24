# 2203. Minimum Weighted Subgraph With the Required Paths

**Difficulty:** Hard · **Tags:** Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a directed graph with positive edge weights, pick a set of edges of smallest total weight such that both `src1` and `src2` can reach `dest` using only those edges. Return that weight, or -1 if it is impossible.

## Idea

In an optimal subgraph the two routes to `dest` can share edges, and once they share a node they might as well share everything after it. So the optimal shape is a "Y": a path `src1 -> m`, a path `src2 -> m`, and one shared path `m -> dest`, for some meeting node `m` (which may be `src1`, `src2` or `dest` itself). Each of the three pieces should be a shortest path.

Three Dijkstra runs give every piece for every `m` at once:

- `d1[m]`: shortest distance from `src1`;
- `d2[m]`: shortest distance from `src2`;
- `d3[m]`: shortest distance from `m` to `dest`, found by running Dijkstra from `dest` on the graph with all edges reversed.

The answer is the minimum of `d1[m] + d2[m] + d3[m]` over all nodes. Sums reach about 3 * 10^10, so C# uses `long` (LeetCode's C# signature returns `long`).

## Steps

1. Build the adjacency list and the reversed adjacency list.
2. Run Dijkstra from `src1` and from `src2` on the graph, and from `dest` on the reversed graph.
3. Take the minimum of `d1[m] + d2[m] + d3[m]` over all `m`, skipping unreachable ones.
4. Return it, or -1 if no node is reachable in all three runs.

## Complexity

- **Time:** O((n + E) log E) for the three Dijkstra runs.
- **Space:** O(n + E).
