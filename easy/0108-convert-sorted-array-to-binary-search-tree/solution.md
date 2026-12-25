# 108. Convert Sorted Array to Binary Search Tree

**Difficulty:** Easy · **Tags:** Array, Divide and Conquer, Tree, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn a strictly increasing array into a binary search tree that is height-balanced: at every node, the heights of the two subtrees differ by at most one. Any such tree is accepted.

## Idea

A sorted array is exactly the inorder sequence of the BST we want. Whichever element we pick as the root, the elements to its left must form the left subtree and those to its right the right subtree. To keep the two sides balanced, pick the **middle** element: the two halves then differ in size by at most one, and applying the same rule to each half keeps every level balanced.

When a range has an even length there are two middles; either choice works. We always take the left one, `mid = (lo + hi) // 2`, which makes the output deterministic. The recursion only goes O(log n) deep because each call halves the range.

## Steps

1. `build(lo, hi)` returns null when `lo > hi`.
2. Otherwise take `mid = (lo + hi) // 2` and create a node with `nums[mid]`.
3. Its left child is `build(lo, mid - 1)` and its right child is `build(mid + 1, hi)`.
4. Return `build(0, n - 1)`.

## Complexity

- **Time:** O(n), one node per element.
- **Space:** O(log n) for the recursion (the output tree itself is O(n)).
