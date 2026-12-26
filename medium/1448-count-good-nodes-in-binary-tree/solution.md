# 1448. Count Good Nodes in Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A node is "good" if no node on the path from the root down to it has a larger value. Count the good nodes of a binary tree.

## Idea

Whether a node is good depends only on the largest value above it on its root path. Carry that maximum down the tree: a node is good when its value is at least the maximum of its ancestors, and its children inherit `max(ancestor max, node value)`. The root is always good (its ancestor maximum is minus infinity).

An explicit stack of `(node, ancestor max)` pairs avoids deep recursion on chain-shaped trees.

## Steps

1. Push `(root, -inf)`.
2. Pop `(node, best)`. If `node.val >= best`, count it and set `best = node.val`.
3. Push each existing child with `best`.
4. Return the count when the stack is empty.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the stack in the worst case.
