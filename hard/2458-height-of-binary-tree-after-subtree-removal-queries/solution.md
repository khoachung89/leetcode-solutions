# 2458. Height of Binary Tree After Subtree Removal Queries

**Difficulty:** Hard · **Tags:** Array, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree has distinct values `1..n`. Each query names a non-root node; imagine cutting off the subtree rooted there and report the height of what remains (number of edges on the longest root-to-node path). Queries are independent: the tree is restored after each one.

## Idea

Every root-to-leaf path that reaches depth `d` passes through exactly one node at depth `d`. The longest path that goes through a node `u` at depth `d` has length `depth(u) + height(u)`. So after cutting the subtree of a node `v` at depth `d`:

- paths through other nodes at depth `d` are untouched: their best is the largest `d + height(u)` over the other nodes `u` on that level;
- paths that never reach depth `d` end at depth at most `d - 1`, and `v`'s parent (at depth `d - 1`) is still there.

So the answer is `max(best value on level d excluding v, d - 1)`. To exclude one node quickly, store for each level the largest and second-largest `d + height` and which node holds the largest. One traversal gives depths and heights; every query is then O(1).

## Steps

1. BFS from the root to record each node's depth and an order where parents come before children.
2. Walk that order backwards to compute each node's height in edges (leaf = 0).
3. For each depth keep `best1`, the node that gives `best1`, and `best2` of `depth + height`.
4. For a query `v` at depth `d`, take `best2[d]` if `v` gives `best1[d]`, else `best1[d]`; answer the max of that and `d - 1`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n).
