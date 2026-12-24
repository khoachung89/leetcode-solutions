# 226. Invert Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/invert-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn a binary tree into its mirror image (every left child becomes a right child and vice versa) and return the root.

## Idea

Mirroring the whole tree is the same as swapping the two children of **every** node. Each swap is independent of the others, so any traversal works: recursion, a stack (DFS) or a queue (BFS). An explicit stack avoids deep recursion on a skewed tree.

## Steps

1. Push the root on a stack.
2. While the stack is not empty, pop a node; skip it if it is null.
3. Swap its `left` and `right`, then push both children.
4. Return the original root.

## Complexity

- **Time:** O(n), every node is visited once.
- **Space:** O(h) to O(n) for the stack (h = height).
