# 1008. Construct Binary Search Tree from Preorder Traversal

**Difficulty:** Medium · **Tags:** Array, Stack, Tree, Binary Search Tree, Monotonic Stack, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the preorder listing of a binary search tree with distinct values, rebuild the tree and return its root.

## Idea

In preorder each value comes right after its parent's subtree has been entered. If the next value is smaller than the last node, it is that node's left child. If it is larger, it belongs as the right child of the deepest ancestor that is still smaller than it, and every node passed on the way up can take no more children. A stack of nodes with decreasing values (the path that can still accept a right child) finds that ancestor: pop while the top is smaller than the new value; the last node popped is the parent.

## Steps

1. Make the root from the first value and push it.
2. For each next value `v`, create a node and let `parent` be the stack top.
3. While the top is smaller than `v`, pop it into `parent`.
4. If `parent.val < v` attach the node as `parent.right`, else as `parent.left`.
5. Push the new node.

## Complexity

- **Time:** O(n), each node is pushed and popped at most once.
- **Space:** O(n) for the stack in the worst case (a decreasing sequence).
