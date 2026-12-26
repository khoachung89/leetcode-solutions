# 513. Find Bottom Left Tree Value

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/find-bottom-left-tree-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a non-empty binary tree, return the value of the leftmost node on the deepest level. That node need not be a left child: on the last level it is simply the first node from the left.

## Idea

A level-order traversal (BFS) visits the tree level by level, so the deepest level comes last. Normally we would remember the first node of each level. A neater trick: enqueue the **right** child before the **left** child. Then every level is visited from right to left, and the very last node taken from the queue is the leftmost node of the deepest level. No level bookkeeping is needed.

A DFS that records the first node it reaches at each new depth (visiting left before right) works as well.

## Steps

1. Put the root in a queue.
2. While the queue is not empty, take a node and enqueue its right child, then its left child.
3. Return the value of the last node taken.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(w) for the queue, where w is the widest level (up to about n/2).
