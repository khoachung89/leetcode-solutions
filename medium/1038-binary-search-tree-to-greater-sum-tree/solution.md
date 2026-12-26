# 1038. Binary Search Tree to Greater Sum Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rewrite every node of a BST (distinct values) so that it holds the sum of its own value and all values larger than it, and return the same root.

## Idea

An in-order traversal of a BST lists values in increasing order, so the mirrored order (right subtree, node, left subtree) lists them in decreasing order. Walking in that order, a running total of everything seen so far is exactly "this value plus all larger values".

## Steps

1. Keep `running = 0` and an explicit stack.
2. Go as far right as possible, pushing nodes.
3. Pop a node, add its value to `running`, and overwrite the node's value with `running`.
4. Move to the node's left child and repeat until the stack is empty and no node is pending.
5. Return the root.

## Complexity

- **Time:** O(n), each node is pushed and popped once.
- **Space:** O(h) for the stack, where h is the tree height.
