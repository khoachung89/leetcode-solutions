# 783. Minimum Distance Between BST Nodes

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-distance-between-bst-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary search tree with at least two nodes, return the smallest difference between the values of any two different nodes.

## Idea

An in-order traversal of a BST visits the values in increasing order. In a sorted list, the closest pair is always two neighbours, so we only compare each visited value with the previous one. This is the same question as LeetCode 530.

## Steps

1. Do an iterative in-order traversal with an explicit stack.
2. Keep the previously visited value; for each new value, update the best difference with `value - prev`.
3. Return the best difference.

## Complexity

- **Time:** O(n), every node is visited once.
- **Space:** O(h) for the stack, h = tree height.
