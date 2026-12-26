# 2196. Create Binary Tree From Descriptions

**Difficulty:** Medium · **Tags:** Array, Hash Table, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/create-binary-tree-from-descriptions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree with distinct values is given as a list of parent-child links, each saying whether the child hangs on the left or the right. Build the tree and return its root.

## Idea

The links arrive in arbitrary order, so a child may be mentioned before its parent and vice versa. A hash map from value to node solves that: whenever a value appears, fetch its node or create it on the spot, then wire the link. Every node is created exactly once, so links made at different times all point to the same objects.

The root is the one node with no parent. Record every value that appears as a child; the root is the parent value missing from that set.

## Steps

1. For each `[parent, child, isLeft]`: get or create both nodes, set `parent.left` or `parent.right` to the child, and add `child` to the set of children.
2. Scan the parents again and return the node of the first one that is not in the children set.

## Complexity

- **Time:** O(m), where m is the number of descriptions; each does O(1) map and set work.
- **Space:** O(m) for the map and the set.
