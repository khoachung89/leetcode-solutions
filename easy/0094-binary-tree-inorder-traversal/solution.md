# 94. Binary Tree Inorder Traversal

**Difficulty:** Easy · **Tags:** Stack, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-inorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the values of a binary tree in in-order: for every node, first everything in its left subtree, then the node itself, then everything in its right subtree. The follow-up asks for a solution without recursion.

## Idea

The recursive version is three lines. To drop recursion, keep the call stack ourselves. From any node, the first value to output is at the end of its chain of left children, so push that whole chain. When we pop a node, its left subtree is finished: output it and continue with its right child, which starts a new left chain.

## Steps

1. `node = root`, empty `stack`.
2. While `node` exists or the stack is not empty:
   - While `node` exists, push it and go to `node.left`.
   - Pop a node, append its value.
   - Set `node` to its right child.
3. Return the collected values.

For O(1) extra space, Morris traversal temporarily links each in-order predecessor back to its successor instead of using a stack (see problem 99).

## Complexity

- **Time:** O(n), each node is pushed and popped once.
- **Space:** O(h) for the stack, where h is the tree height (O(n) for a chain, O(log n) when balanced).
