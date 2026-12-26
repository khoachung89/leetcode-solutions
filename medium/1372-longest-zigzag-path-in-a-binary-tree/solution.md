# 1372. Longest ZigZag Path in a Binary Tree

**Difficulty:** Medium · **Tags:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A zigzag path goes downward from some node and alternates between stepping to the left child and stepping to the right child. Return the largest number of steps (edges) such a path can have.

## Idea

Look at a zigzag path from its bottom end. What matters at a node is only the direction of the last step into it and how long the path is so far. So carry two numbers down the tree:

- `a`: length of the longest zigzag ending at this node whose last step was to the left (the node is a left child),
- `b`: the same for a last step to the right.

Going to the left child continues a path whose last step was right, giving `b + 1`; a path ending at the left child with a right step is impossible, so its other value is 0. Symmetrically, the right child gets `(0, a + 1)`. Every zigzag path is counted at its bottom node, so the answer is the largest value seen. The root starts with `(0, 0)`. A stack avoids recursion on deep trees.

## Steps

1. Push `(root, 0, 0)`; `best = 0`.
2. Pop `(node, a, b)`; update `best` with `a` and `b`.
3. Push `(left, b + 1, 0)` if there is a left child and `(right, 0, a + 1)` if there is a right child.
4. Return `best`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(n) for the stack in the worst case.
