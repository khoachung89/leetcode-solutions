# 3559. Number of Ways to Assign Edge Weights II

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same weighting as part I, but for many queries `(u, v)`: count the weightings of the `u`-`v` path whose total is odd (0 when `u = v`).

## Idea

As in part I, a path with `L >= 1` edges has `2^(L-1)` odd weightings; an empty path has total 0, which is even, so the answer is 0. The work is finding `L` quickly for many pairs: `L = depth[u] + depth[v] - 2 · depth[lca(u, v)]` with binary lifting.

## Steps

1. Root the tree at 1 and compute depths and parents with an iterative DFS.
2. Build the binary lifting table and precompute powers of two modulo 10^9 + 7.
3. For each query compute `L` via LCA and answer `2^(L-1)`, or 0 when `L = 0`.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n log n).
