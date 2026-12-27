# 2236. Root Equals Sum of Children

**Difficulty:** Easy · **Tags:** Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/root-equals-sum-of-children/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree has exactly three nodes: a root and its left and right child. Tell whether the root's value equals the sum of its children's values.

## Idea

The shape is fixed, so there is nothing to traverse: read the three values through the child pointers and compare.

## Steps

1. Return `root.val == root.left.val + root.right.val`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
