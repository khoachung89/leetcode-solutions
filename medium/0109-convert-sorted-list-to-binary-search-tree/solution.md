# 109. Convert Sorted List to Binary Search Tree

**Difficulty:** Medium · **Tags:** Linked List, Divide and Conquer, Tree, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same goal as problem 108 (a height-balanced BST holding sorted values), but the values arrive as a singly linked list in increasing order instead of an array.

## Idea

The array solution picks the middle element as root, but a list has no random access: finding the middle of every range with slow/fast pointers costs O(n log n) in total. Copying the list into an array works too, at the price of O(n) extra memory.

A neater observation: an **inorder** traversal of the finished tree visits the values in sorted order, which is exactly the order of the list. So decide the tree's *shape* by positions (`mid = (lo + hi) // 2`, as in problem 108) and fill in values during an inorder build:

1. build the left subtree for positions `lo..mid-1`; this consumes exactly those list nodes;
2. the current list node is now position `mid`: make it the root and advance the pointer;
3. build the right subtree for positions `mid+1..hi`.

The list is read once, front to back, and no node is ever searched for. We only need the length first, to know the position range `0..n-1`.

## Steps

1. Count the list length `n`.
2. Keep a pointer `cur` at the head.
3. `build(lo, hi)`: return null if `lo > hi`; otherwise compute `mid`, build the left subtree, create the root from `cur.val`, move `cur` forward, then build the right subtree.
4. Return `build(0, n - 1)`.

## Complexity

- **Time:** O(n), one pass to count and one pass to build.
- **Space:** O(log n) for the recursion, since the tree is balanced (output not counted).
