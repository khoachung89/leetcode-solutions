# 1123. Lowest Common Ancestor of Deepest Leaves

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all leaves of a binary tree, take the ones at the greatest depth and return the lowest node that has all of them in its subtree.

## Idea

Let every subtree report two things: its height and the answer for that subtree alone (the LCA of its own deepest leaves). Combining at a node:

- if the left subtree is taller, every deepest leaf is on the left, so the answer is the left subtree's answer;
- if the right is taller, symmetric;
- if both are equally tall, the deepest leaves sit on both sides and the node itself is the lowest place that joins them.

One post-order pass computes everything; no separate depth search or LCA query is needed. The pass uses an explicit stack, so a chain-shaped tree does not run into recursion limits.

This is the same task as LeetCode 865 (Smallest Subtree with all the Deepest Nodes).

## Steps

1. Treat a missing child as height 0 with no answer.
2. Visit nodes in post-order; for each node read `(lh, lnode)` and `(rh, rnode)` of its children.
3. If `lh > rh`, store `(lh + 1, lnode)`; if `rh > lh`, store `(rh + 1, rnode)`; otherwise store `(lh + 1, node)`.
4. Return the stored answer of the root.

## Complexity

- **Time:** O(n), each node is combined once.
- **Space:** O(n) for the stack and the per-node results.
