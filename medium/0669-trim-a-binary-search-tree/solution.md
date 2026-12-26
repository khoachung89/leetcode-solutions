# 669. Trim a Binary Search Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/trim-a-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary search tree and a range `[low, high]`, remove every node whose value falls outside the range, keeping the relative structure of the remaining nodes, and return the new root.

## Idea

The BST order lets us discard whole subtrees at once. If a node is smaller than `low`, so is its entire left subtree; only its right subtree can survive, and it takes the node's place. The mirror holds for nodes larger than `high`. We first walk down to a root that lies in the range. Below that root, the left spine can only break the lower bound (everything there is already below the root, which is `<= high`), and the right spine can only break the upper bound, so two simple loops fix them without recursion.

## Steps

1. While the root is out of range, replace it by its right child (too small) or its left child (too large). If nothing is left, return null.
2. Walk down the left children from the root. Whenever `node.left` is below `low`, replace it by `node.left.right` and check again; then move to `node.left`.
3. Walk down the right children the same way, replacing `node.right` by `node.right.left` while it is above `high`.
4. Return the root.

## Complexity

- **Time:** O(n) in the worst case; every node is passed at most once.
- **Space:** O(1) extra, since the walk is iterative.
