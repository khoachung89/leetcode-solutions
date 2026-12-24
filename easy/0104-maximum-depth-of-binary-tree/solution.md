# 104. Maximum Depth of Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-depth-of-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return how many nodes lie on the longest path from the root down to a leaf. An empty tree has depth 0.

## Idea

Two classic views give the same answer:

- **Recursive:** `depth(empty) = 0` and `depth(node) = 1 + max(depth(left), depth(right))`.
- **By levels:** the depth equals the number of non-empty levels, so a level-by-level BFS (as in problem 102) simply counts how many levels it processes.

We use the BFS version: it needs no recursion, so a chain of thousands of nodes cannot overflow the call stack, and it reuses the level pattern from problem 102.

## Steps

1. Start with `depth = 0` and `level = [root]` (empty for an empty tree).
2. While the level is non-empty: add 1 to `depth` and replace the level by the list of its children.
3. Return `depth`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(w) for the level lists, where `w` is the widest level.
