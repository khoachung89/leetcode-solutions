# 1028. Recover a Tree From Preorder Traversal

**Difficulty:** Hard · **Tags:** String, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree was written out in preorder, each value prefixed by as many dashes as its depth, and a node with a single child always has it on the left. Rebuild the tree from that string.

## Idea

In preorder, the parent of each new node is the last node seen at depth `d - 1`. Keep a stack holding the current path from the root: entry `k` is the latest node at depth `k`. When a node of depth `d` arrives, pop until the stack has exactly `d` entries; the top is then its parent. The parent gets it as left child if the left slot is still empty, otherwise as right child.

## Steps

1. Scan the string. Count the dashes to get the depth `d`, then read the digits to get the value.
2. Pop the stack while its size is greater than `d`.
3. If the stack is not empty, attach the new node to the top: left if free, else right.
4. Push the new node.
5. At the end the bottom of the stack is the root.

## Complexity

- **Time:** O(n) for a string of length n: each character is read once and each node is pushed and popped at most once.
- **Space:** O(h) for the stack, where h is the tree height (plus the tree itself).
