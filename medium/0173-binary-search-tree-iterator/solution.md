# 173. Binary Search Tree Iterator

**Difficulty:** Medium · **Tags:** Stack, Tree, Design, Binary Search Tree, Binary Tree, Iterator · [Problem on LeetCode](https://leetcode.com/problems/binary-search-tree-iterator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Wrap a binary search tree in an iterator that hands out its values in ascending order, one per `next()` call, and tells through `hasNext()` whether values remain. The goal is amortized O(1) per call and memory proportional to the tree's height, not its size.

## Idea

Ascending order of a BST is its in-order traversal. The iterative in-order traversal with a stack can be paused between two visits: the stack alone remembers where we are. It holds the chain of ancestors whose left subtree is finished but which have not been returned yet, so its top is always the next smallest value.

## Steps

1. `pushLeft(node)`: push `node`, then its left child, then that child's left child, and so on.
2. Constructor: `pushLeft(root)`.
3. `next()`: pop the top node, call `pushLeft(node.right)` (its successors start in its right subtree), return its value.
4. `hasNext()`: the stack is not empty.

## Complexity

- **Time:** O(1) amortized per call; every node is pushed and popped once over the whole iteration, though a single `next()` can push up to h nodes.
- **Space:** O(h), where h is the tree's height.

## Tests

The constructor takes a tree, so `tests.json` sets `"types": {"ctor": ["TreeNode"]}` and writes the tree in LeetCode's level-order array form.
