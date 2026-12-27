# 2331. Evaluate Boolean Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/evaluate-boolean-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A full binary tree encodes a boolean expression: leaves are `0` (false) or `1` (true), and internal nodes are `2` (OR) or `3` (AND) applied to their two children. Return the value of the whole tree.

## Idea

An operator node needs both children's values first, so evaluate bottom-up: a post-order DFS. Because the tree is full, a node with no left child is a leaf.

## Steps

1. If the node has no left child, return `val == 1`.
2. Evaluate the left and right subtrees recursively.
3. Return `left OR right` for value `2`, `left AND right` for value `3`.

## Complexity

- **Time:** O(n), each node is evaluated once.
- **Space:** O(h) for the recursion, where h is the tree height.
