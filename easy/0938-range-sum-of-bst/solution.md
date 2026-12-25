# 938. Range Sum of BST

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/range-sum-of-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the root of a binary search tree and an inclusive range `[low, high]`, return the sum of the node values that lie in the range.

## Idea

Visiting every node works, but the BST order lets us skip whole subtrees. If a node is below `low`, everything in its left subtree is smaller still, so only its right subtree can contribute. Symmetrically, a node above `high` sends us only to its left subtree. Nodes inside the range are added and both children are explored.

## Steps

1. Push the root on a stack.
2. Pop a node (skip nulls).
3. If `val < low`, push only the right child; if `val > high`, push only the left child.
4. Otherwise add `val` to the total and push both children.
5. Return the total when the stack is empty.

## Complexity

- **Time:** O(n) in the worst case; with pruning it is about O(h + k), where h is the height and k the number of nodes in range.
- **Space:** O(n) worst case for the stack (O(h) for a balanced tree).
