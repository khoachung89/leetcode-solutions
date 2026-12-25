# 637. Average of Levels in Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/average-of-levels-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return, for each depth of a binary tree from the root downwards, the mean of the node values at that depth.

## Idea

A breadth-first traversal that processes one whole level at a time gives exactly the groups we need: sum the values in the current level, divide by its size, then build the next level from the children.

## Steps

1. Start with `level = [root]` (empty if the tree is empty).
2. While `level` is not empty: sum its values, append `sum / len(level)` to the answer, and collect the non-null children into the next level.
3. Return the list of averages.

Sum in a 64-bit integer (or a double) because a level can hold many values near the 32-bit limit.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(w), where w is the widest level.
