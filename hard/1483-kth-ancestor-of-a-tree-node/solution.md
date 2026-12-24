# 1483. Kth Ancestor of a Tree Node

**Difficulty:** Hard · **Tags:** Binary Search, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Design, Binary Lifting · [Problem on LeetCode](https://leetcode.com/problems/kth-ancestor-of-a-tree-node/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rooted tree is given as a parent array (the root's parent is -1). Build a class that answers many queries of the form "which node is `k` steps up from this node?", returning -1 when the path to the root is shorter than `k`.

## Idea

Walking up one parent at a time costs O(k) per query, which is too slow for long chains and many queries. **Binary lifting** precomputes, for every node, its ancestors at distances 1, 2, 4, 8, ...: the ancestor `2^j` steps up is the `2^(j-1)`-step ancestor of the `2^(j-1)`-step ancestor. Any `k` is a sum of distinct powers of two (its binary digits), so a query takes one precomputed jump per set bit of `k`, in any order. A jump from -1 stays -1, which naturally reports "too far".

## Steps

1. Let `L = bit_length(n)` (no path is longer than `n - 1`, so higher jumps are never useful).
2. `up[0] = parent`; for `j = 1..L-1`, `up[j][v] = up[j-1][up[j-1][v]]`, or -1 if the half-way ancestor is -1.
3. Query: for each bit `j` of `k` from low to high, if it is set, move `node = up[j][node]`; stop early when `node` becomes -1.
4. If `k` still has bits at or above `L`, the answer is -1; otherwise return `node`.

## Complexity

- **Time:** O(n log n) to build, O(log k) per query (capped at O(log n) useful steps).
- **Space:** O(n log n) for the jump table.
