# 515. Find Largest Value in Each Tree Row

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/find-largest-value-in-each-tree-row/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every depth of a binary tree, from the root down, report the maximum value found on that row. An empty tree gives an empty list.

## Idea

"Per row" is exactly what a level-order traversal gives. Process the tree one whole level at a time: scan the current level, keep its maximum, and collect the children to form the next level. The maxima, in order, are the answer.

Values can be as small as the minimum 32-bit integer, so the running maximum must start from minus infinity (or the smallest int in C#), not from 0.

A DFS that carries the depth and updates `result[depth]` works too.

## Steps

1. Start with the level `[root]` (or an empty list for an empty tree).
2. While the level is not empty: take the maximum of its values, append it, and replace the level with the list of its children.
3. Return the list of maxima.

## Complexity

- **Time:** O(n).
- **Space:** O(w) for the widest level, besides the output.
