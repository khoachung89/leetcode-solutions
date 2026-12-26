# 538. Convert BST to Greater Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/convert-bst-to-greater-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rewrite a binary search tree (distinct values) in place so that every node holds its own value plus the sum of all values in the tree that are larger than it, then return the root.

## Idea

The new value of a node is "sum of all values >= mine". If we could visit the values from largest to smallest, a single running total would give each node its answer the moment we reach it.

An in-order traversal of a BST visits values in increasing order, so the mirrored order **right subtree, node, left subtree** visits them in decreasing order. Keep `running`, add the node's original value to it, and overwrite the node with `running`.

An explicit stack replaces recursion so a chain-shaped tree (all nodes on one side) does not overflow the call stack.

## Steps

1. `running = 0`, empty stack, `node = root`.
2. While the stack is not empty or `node` exists:
   1. Push `node` and move right until there is no right child.
   2. Pop a node; `running += node.val`; `node.val = running`.
   3. Continue with `node.left`.
3. Return `root`.

## Complexity

- **Time:** O(n), each node is pushed and popped once.
- **Space:** O(h) for the stack, where h is the tree height (O(n) for a chain).

This is the same problem as LeetCode 1038.
