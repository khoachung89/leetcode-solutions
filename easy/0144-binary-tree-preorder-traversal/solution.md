# 144. Binary Tree Preorder Traversal

**Difficulty:** Easy · **Tags:** Stack, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-preorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the values of a binary tree in pre-order: each node before its left subtree, and the left subtree before the right one. The follow-up asks for a non-recursive solution.

## Idea

Pre-order is the easiest traversal to make iterative, because a node is output the moment we reach it. Replace the call stack with an explicit stack: pop a node, output it, then schedule its children. A stack is last-in-first-out, so push the right child first and the left child second; the left subtree then comes out (and is fully finished) before the right one.

## Steps

1. Start with a stack holding the root (or nothing for an empty tree).
2. While the stack is not empty: pop a node, append its value, push its right child, then its left child (skipping missing ones).
3. Return the collected values.

## Complexity

- **Time:** O(n), each node is pushed and popped once.
- **Space:** O(h) for the stack in the typical case, where h is the tree height (O(n) in the worst case).
