# 1305. All Elements in Two Binary Search Trees

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Sorting, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/all-elements-in-two-binary-search-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two binary search trees, return every value from both of them in one list sorted in ascending order (duplicates kept).

## Idea

An in-order traversal of a BST visits its values in sorted order, so each tree already gives a sorted list for free. Combining two sorted lists is the merge step of merge sort: repeatedly take the smaller front item. This beats collecting everything and sorting, which would cost O((m + n) log(m + n)).

## Steps

1. Walk each tree in order (iteratively with a stack) to get two sorted lists `a` and `b`.
2. Use two indexes; append the smaller of `a[i]` and `b[j]` and advance that index.
3. When one list runs out, append the rest of the other.

## Complexity

- **Time:** O(m + n) for the two traversals and the merge.
- **Space:** O(m + n) for the two lists and the result (the stacks take O(height)).
