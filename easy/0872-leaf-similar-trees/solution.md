# 872. Leaf-Similar Trees

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/leaf-similar-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two binary trees are leaf-similar when reading their leaves from left to right gives the same sequence of values. Decide whether two given trees are.

## Idea

Any depth-first traversal that always explores the left subtree before the right one meets the leaves in left-to-right order. So collect each tree's leaf values with such a traversal and compare the two lists.

## Steps

1. For each tree, run an iterative DFS with a stack, pushing the right child before the left so the left side is popped first.
2. When a popped node has no children, append its value to that tree's leaf list.
3. Return whether the two lists are equal.

## Complexity

- **Time:** O(n1 + n2): every node is visited once.
- **Space:** O(n1 + n2) for the leaf lists and stacks.
