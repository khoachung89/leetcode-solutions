# 2846. Minimum Edge Weight Equilibrium Queries in a Tree

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree has weighted edges, each weight between 1 and 26. For every query `(a, b)`, find how many edges on the path from `a` to `b` must be given a new weight so that all edges on that path share one weight. Queries are independent.

## Idea

On a path of `L` edges, the cheapest plan keeps the most frequent weight and rewrites everything else, so the answer is `L - (largest count of one weight)`. We need the 26 weight counts of any path quickly.

Root the tree at node 0 and store, for every node `v`, `cnt[v][w]` = the number of edges of weight `w` between the root and `v`. With `c = LCA(a, b)`, the path count of weight `w` is `cnt[a][w] + cnt[b][w] - 2 * cnt[c][w]`, and the path length is `depth[a] + depth[b] - 2 * depth[c]`. The LCA comes from binary lifting.

## Steps

1. Build the adjacency list. Run an iterative DFS from node 0, filling `depth`, the parent `up[0]` and the count rows (each child copies its parent's row and adds its own edge weight).
2. Build the lifting table `up[j][v] = up[j-1][up[j-1][v]]`.
3. For each query, find `c = LCA(a, b)`: lift the deeper node to the same depth, then lift both while their ancestors differ.
4. Compute the path length and the best weight count over the 26 weights; the answer is their difference.

## Complexity

- **Time:** O((n + q) * (26 + log n)).
- **Space:** O(n * (26 + log n)).
