# 1697. Checking Existence of Edge Length Limited Paths

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Union-Find, Graph Theory, Sorting · [Problem on LeetCode](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected graph (possibly with several edges between the same pair) has a length on every edge. For each query `(p, q, limit)`, decide whether `p` and `q` are joined by a path whose every edge is strictly shorter than `limit`.

## Idea

For one query, the answer depends only on which edges are shorter than its limit: keep those and ask whether `p` and `q` are connected. Raising the limit only adds edges, never removes them. So answer the queries **offline** in increasing order of limit: sort the edges by length too, and before each query union every edge shorter than its limit into a disjoint-set structure. Each edge is added once, and each query becomes one connectivity check. Store each answer at the query's original index.

## Steps

1. Sort the edges by length; sort the query indices by limit.
2. Initialize union-find over the `n` nodes and an edge pointer `e = 0`.
3. For each query in sorted order: while `edges[e]` is shorter than the limit, union its endpoints and advance `e`; then record whether `find(p) == find(q)`.
4. Return the answers in the original order.

## Complexity

- **Time:** O(E log E + Q log Q) for sorting, plus near-constant amortized union-find operations.
- **Space:** O(n + Q) for the parent array, the order and the answers.
