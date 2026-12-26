# 701. Insert into a Binary Search Tree

**Difficulty:** Medium · **Tags:** Tree, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/insert-into-a-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add a new value (not already present) to a binary search tree so that it stays a valid BST, and return the root. Several shapes are valid; we use the standard one, where the value becomes a new leaf.

## Idea

Search for the value as if it were in the tree. Because it is not, the search falls off the tree at a missing child. That empty spot is exactly where the value belongs: placing a leaf there keeps every ancestor's ordering intact, and no existing node has to move.

## Steps

1. If the tree is empty, the new node is the whole tree.
2. Start at the root. If `val` is smaller than the current node, go left, otherwise go right.
3. When the child you want to go to is missing, attach the new node there and return the original root.

## Complexity

- **Time:** O(h), where h is the height of the tree (O(log n) when balanced, O(n) for a chain).
- **Space:** O(1), the walk is iterative.
