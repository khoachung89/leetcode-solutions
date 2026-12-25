# 700. Search in a Binary Search Tree

**Difficulty:** Easy · **Tags:** Tree, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/search-in-a-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the node with a given value in a binary search tree and return it (with its subtree), or null if no node has that value.

## Idea

In a BST, smaller values live only on the left and larger ones only on the right. So at each node one comparison tells us which single child can hold the value, and the other half is skipped. Walk down until the value is found or we fall off the tree.

## Steps

1. Start at the root.
2. While the node exists and its value differs from the target, go left if the target is smaller, else right.
3. Return the node (null if not found).

## Complexity

- **Time:** O(h), h = tree height (O(log n) when balanced, O(n) for a chain).
- **Space:** O(1).
