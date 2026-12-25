# 3650. Minimum Cost Path with Edge Reversals

**Difficulty:** Medium · **Tags:** Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-path-with-edge-reversals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a directed weighted graph, every node may once reverse one incoming edge and walk it immediately at double its weight. Find the cheapest route from node 0 to node `n-1`, or `-1`.

## Idea

The switch at a node is only useful the moment you stand there, and a shortest path never visits a node twice (all weights are positive), so each switch is used at most once automatically. That turns the rule into plain extra edges: for every edge `u -> v` with weight `w`, also add `v -> u` with weight `2w`. Then run Dijkstra.

## Steps

1. Build an adjacency list with `u -> v (w)` and `v -> u (2w)` for every edge.
2. Run Dijkstra from node 0.
3. Return the distance of `n-1`, or `-1` if it is unreachable.

## Complexity

- **Time:** O((n + m) log n).
- **Space:** O(n + m).
