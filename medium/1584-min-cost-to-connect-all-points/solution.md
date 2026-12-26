# 1584. Min Cost to Connect All Points

**Difficulty:** Medium · **Tags:** Array, Union-Find, Graph Theory, Minimum Spanning Tree, Prim's Algorithm, Kruskal's Algorithm, Borůvka's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/min-cost-to-connect-all-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given points on a plane, connect them all so that every point can reach every other, where linking two points costs their Manhattan distance. Return the smallest total cost.

## Idea

This is a minimum spanning tree on the complete graph whose edge weights are Manhattan distances. The graph is dense: about `n²/2` edges. Kruskal would sort all of them (O(n² log n)); Prim's array version fits a dense graph better and needs no edge list at all.

Keep `dist[v]`, the cheapest edge from the current tree to each outside point. Repeatedly take the outside point with the smallest `dist`, add that cost, and relax `dist` of the remaining points with their distance to the new point. With an array instead of a heap, each of the `n` rounds is O(n), giving O(n²), which is optimal for a graph with Θ(n²) edges.

## Steps

1. Set `dist[0] = 0` and every other `dist` to infinity; no point is in the tree.
2. Repeat `n` times: pick the outside point `u` with the smallest `dist`, mark it in the tree, add `dist[u]` to the total.
3. For every outside point `v`, lower `dist[v]` to the Manhattan distance between `u` and `v` if that is smaller.
4. Return the total.

## Complexity

- **Time:** O(n²): `n` rounds, each scanning all points twice.
- **Space:** O(n) for `dist` and the in-tree flags.
