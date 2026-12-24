# 3887. Incremental Even-Weighted Cycle Queries

**Difficulty:** Hard · **Tags:** Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/incremental-even-weighted-cycle-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Edges with weight 0 or 1 arrive one by one in an undirected graph. Keep an edge only if, with it, every cycle still has an even total weight. Count the edges that are kept.

## Idea

"Every cycle has even weight" is the same as being able to give every node a bit `c(v)` such that each edge `(u, v, w)` satisfies `c(u) xor c(v) = w`: walk around any cycle and the xor of its weights must be 0. So we maintain such a labelling incrementally with a Union-Find that stores, for each node, the parity of its path to its parent.

- If `u` and `v` are in different components, the edge creates no cycle: merge the components and set the parity of the attached root so that the new edge is satisfied.
- If they are in the same component, the edge closes cycles; it is allowed exactly when `parity(u) xor parity(v) = w`. If not, the edge is rejected and the structure stays unchanged.

## Steps

1. `find(x)` returns the root and compresses the path, turning each node's stored parity into its parity relative to the root.
2. For each edge, find both roots and parities `pu`, `pv`.
3. Same root: count the edge if `pu xor pv == w`. Different roots: attach the smaller tree under the larger with parity `pu xor pv xor w`, and count the edge.

## Complexity

- **Time:** O(m α(n)) for `m` edges.
- **Space:** O(n).
