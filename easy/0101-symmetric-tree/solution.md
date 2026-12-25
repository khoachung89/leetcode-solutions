# 101. Symmetric Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/symmetric-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a binary tree looks the same as its own reflection across the vertical line through the root.

## Idea

A tree is symmetric when its left subtree is a mirror image of its right subtree. Two trees `a` and `b` mirror each other when both are empty, or both exist with equal values and `a.left` mirrors `b.right` (the outer pair) while `a.right` mirrors `b.left` (the inner pair).

This is the same parallel walk as "Same Tree" (problem 100), except the children are crossed. A stack of node pairs replaces recursion, so deep, chain-like trees cause no stack overflow.

## Steps

1. An empty tree is symmetric. Otherwise push the pair `(root.left, root.right)`.
2. Pop a pair `(a, b)`. If both are empty, continue.
3. If only one is empty or their values differ, return false.
4. Push `(a.left, b.right)` and `(a.right, b.left)`.
5. When the stack is empty, return true.

## Complexity

- **Time:** O(n), every node is in exactly one pair.
- **Space:** O(n) in the worst case for the stack.
