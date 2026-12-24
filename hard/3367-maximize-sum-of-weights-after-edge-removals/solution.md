# 3367. Maximize Sum of Weights after Edge Removals

**Difficulty:** Hard · **Tags:** Dynamic Programming, Tree, Depth-First Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a weighted tree and a cap `k`, delete edges so that no node keeps more than `k` incident edges, and make the total weight of the edges that stay as large as possible.

## Idea

Root the tree at node 0. Every edge belongs to exactly one parent-child pair, so a node's decision is only about which child edges it keeps, and whether its parent edge is kept is a single bit coming from above. For each node compute two values: `keep0[u]`, the best total inside `u`'s subtree when `u` may still keep up to `k` child edges (the parent edge is dropped), and `keep1[u]`, the same with only `k - 1` slots (the parent edge is kept). For a child `v` with edge weight `w`, dropping the edge contributes `keep0[v]` and keeping it contributes `w + keep1[v]`. Start from the sum of all `keep0[v]` and look at the gains `w + keep1[v] - keep0[v]`: take the largest positive ones, at most `k` (or `k - 1`) of them.

## Steps

1. Build the adjacency list and get a DFS order from node 0 with an explicit stack (the tree can be a long path).
2. Process nodes in reverse order so every child is done before its parent.
3. For node `u`: `base = sum(keep0[v])` over children, and collect the positive gains `w + keep1[v] - keep0[v]`.
4. Sort the gains in decreasing order; `keep0[u] = base + top k gains`, `keep1[u] = base + top k-1 gains`.
5. The answer is `keep0[0]` (the root has no parent edge).

## Complexity

- **Time:** O(n log n), from sorting each node's gains (their total size is n - 1).
- **Space:** O(n) for the adjacency list and the two DP arrays.
