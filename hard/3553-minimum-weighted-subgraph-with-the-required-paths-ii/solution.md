# 3553. Minimum Weighted Subgraph With the Required Paths II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a weighted tree, each query names two sources and a destination. Find the smallest total edge weight of a connected piece of the tree that links both sources to the destination.

## Idea

In a tree the cheapest connected piece containing three nodes is the union of the paths between them (their Steiner tree), a "Y" shape around one meeting point. The three pairwise paths `a-b`, `a-c`, `b-c` together walk over every edge of that Y exactly twice, so the answer is half their total length. Pairwise distances come from root distances and the lowest common ancestor: `d(u, v) = dist[u] + dist[v] - 2 · dist[lca(u, v)]`.

## Steps

1. Root the tree at 0 and record depth, parent and weighted distance to the root with an iterative DFS.
2. Build binary lifting tables `up[k][v]` (the `2^k`-th ancestor).
3. For each query compute the three pairwise distances with LCA and return half their sum.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n log n) for the lifting table.

Pairwise sums reach about 3 · 10^9, so C# adds them in `long`.
