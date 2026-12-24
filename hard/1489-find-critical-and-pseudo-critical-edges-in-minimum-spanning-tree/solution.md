# 1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree

**Difficulty:** Hard · **Tags:** Union-Find, Graph Theory, Sorting, Minimum Spanning Tree · [Problem on LeetCode](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a connected weighted undirected graph, sort its edges (by index) into two groups: edges that every minimum spanning tree contains (critical), and edges that some but not all minimum spanning trees contain (pseudo-critical). Edges in no MST belong to neither.

## Idea

Compute the MST weight `best` once with Kruskal. Then test each edge with two extra Kruskal runs:

- **Remove it.** If the graph without it has no spanning tree, or only heavier ones, every MST needs it: critical.
- **Force it in first.** If an MST built around it still weighs `best`, it belongs to at least one MST; since it is not critical, it is pseudo-critical.

The edge order is sorted once and reused by every run; only the union-find is rebuilt.

## Steps

1. Sort edge indices by weight.
2. `mst(skip, force)`: new union-find; if `force` is set, union its endpoints and count its weight; add the sorted edges except `skip` and `force` Kruskal-style; return the total, or infinity if fewer than `n - 1` edges were used.
3. `best = mst(none, none)`.
4. For each edge `i` in index order: if `mst(skip = i) > best`, it is critical; else if `mst(force = i) == best`, it is pseudo-critical.
5. Return `[critical, pseudo]` (both come out in ascending index order).

## Complexity

- **Time:** O(E log E + E^2 · α(n)): one sort, then two near-linear Kruskal passes per edge.
- **Space:** O(n + E) for the union-find and the sorted order.
