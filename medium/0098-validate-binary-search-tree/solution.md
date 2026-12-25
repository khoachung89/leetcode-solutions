# 98. Validate Binary Search Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/validate-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a binary tree is a valid binary search tree: for every node, all values in its left subtree are strictly smaller than it and all values in its right subtree are strictly larger. Equal values are not allowed.

## Idea

Comparing each node only with its direct children is not enough. In `[5, 4, 6, null, null, 3, 7]` every parent-child pair looks fine, yet `3` sits in the right subtree of `5`. The rule really says that each node's value must lie inside an interval set by all its ancestors:

- the root may be anything: `(-inf, +inf)`;
- going left from a node with value `v` narrows the interval to `(lo, v)`;
- going right narrows it to `(v, hi)`.

The tree is valid exactly when every node falls strictly inside its interval. An explicit stack avoids deep recursion on chain-shaped trees (up to 10^4 nodes).

Node values can be the 32-bit extremes, so the bounds must be able to sit outside that range: infinities in Python/JavaScript, `long` in C#, rather than `int.MinValue` sentinels.

An equivalent check: the in-order sequence of a BST is strictly increasing (see problem 94).

## Steps

1. Push `(root, -inf, +inf)`.
2. Pop `(node, lo, hi)`; skip empty children.
3. If `node.val <= lo` or `node.val >= hi`, return false.
4. Push `(node.left, lo, node.val)` and `(node.right, node.val, hi)`.
5. When the stack is empty, return true.

## Complexity

- **Time:** O(n), each node is checked once.
- **Space:** O(n) in the worst case for the stack.
