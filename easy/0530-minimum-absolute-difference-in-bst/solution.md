# 530. Minimum Absolute Difference in BST

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-difference-in-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For a binary search tree with at least two nodes, return the smallest difference between the values of any two different nodes.

## Idea

An in-order traversal of a BST lists the values in increasing order. In a sorted list the closest pair is always a pair of neighbours, so we only need to compare each visited value with the one visited just before it. No extra list is needed: remember the previous value.

## Steps

1. Do an iterative in-order traversal with a stack (go left as far as possible, pop, then go right).
2. For each popped node, if there is a previous value, update `best = min(best, val - prev)`.
3. Set `prev = val` and continue.
4. Return `best`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) for the stack, where h is the tree height.
