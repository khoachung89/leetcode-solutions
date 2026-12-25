# 671. Second Minimum Node In a Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a special binary tree has zero or two children, and a parent's value is the smaller of its two children. Return the second smallest distinct value in the tree, or `-1` if all values are equal.

## Idea

Because every parent is the minimum of its children, the root holds the smallest value of the whole tree, and values never decrease going down a path. So the second smallest value is the smallest value that differs from the root. On any path, once we meet a node larger than the root, nothing below it can be smaller, so that node is the only candidate on its branch and we do not need to search under it.

## Steps

1. Let `smallest` be the root's value and `best = -1`.
2. Do a DFS with a stack. For a node whose value is larger than `smallest`, update `best` with it and do not push its children.
3. Otherwise (its value equals `smallest`), push both children.
4. Return `best`.

## Complexity

- **Time:** O(n) in the worst case.
- **Space:** O(h) for the stack, where h is the height.
