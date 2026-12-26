# 199. Binary Tree Right Side View

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-right-side-view/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Standing to the right of a binary tree, list the value you would see on each level, from the root downwards.

## Idea

On every level exactly one node is visible: the rightmost one on that level. It is not always a right child; if the right subtree is shallow, a node from the left subtree shows through on the deeper levels. A level-order traversal (BFS) groups the nodes by depth from left to right, so the last node of each group is the answer for that depth.

## Steps

1. If the tree is empty, return an empty list.
2. Keep the current level as a list, starting with the root.
3. While the level is not empty: record the value of its last node, then build the next level from the children (left before right).
4. Return the recorded values.

A DFS that visits the right child first and records the first node it meets at each new depth works too.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(w) for the widest level (O(n) in the worst case).
