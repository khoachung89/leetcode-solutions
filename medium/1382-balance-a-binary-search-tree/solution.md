# 1382. Balance a Binary Search Tree

**Difficulty:** Medium · **Tags:** Divide and Conquer, Greedy, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/balance-a-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary search tree, return a binary search tree with the same values that is height-balanced: at every node, the heights of the left and right subtrees differ by at most one. Any balanced answer is accepted.

## Idea

Two facts do all the work:

1. The in-order traversal of a BST lists its values in increasing order. So one traversal turns the (possibly very lopsided) tree into a sorted list.
2. A sorted list becomes a balanced BST by always picking the **middle** element as the root: everything to its left is smaller (left subtree), everything to its right is larger (right subtree), and the two halves differ in size by at most one. Doing the same recursively in each half keeps every node balanced (this is problem 108).

Why are the heights within one? With `m` values in a range, the halves hold `floor((m - 1) / 2)` and `ceil((m - 1) / 2)` values. A balanced tree built this way over `k` values has height `floor(log2 k) + 1`, and two sizes that differ by at most one give heights that differ by at most one.

The traversal is iterative because the input can be a chain of 10^4 nodes. The rebuild recurses only O(log n) deep, so recursion is safe there.

## Steps

1. In-order traversal with an explicit stack: push the left spine, pop a node, record its value, move to its right child. This yields `vals` sorted.
2. `build(lo, hi)`: if `lo > hi`, return null. Otherwise take `mid = (lo + hi) / 2`, make a node with `vals[mid]`, its left child `build(lo, mid - 1)`, its right child `build(mid + 1, hi)`.
3. Return `build(0, n - 1)`.

## Complexity

- **Time:** O(n): one traversal and one node created per value.
- **Space:** O(n) for the sorted list (plus O(h) for the traversal stack and O(log n) for the rebuild recursion).
