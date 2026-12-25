# 653. Two Sum IV - Input is a BST

**Difficulty:** Easy · **Tags:** Hash Table, Two Pointers, Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary search tree and a number `k`, say whether two different nodes hold values that add up to `k`.

## Idea

This is Two Sum (problem 1) with the numbers stored in a tree instead of an array. Visit the nodes in any order and keep a set of the values already visited. At a node with value `v`, the partner we need is `k - v`; if it is already in the set, the answer is yes. Checking before inserting means a node is never paired with itself.

The BST order is not needed for this approach. An alternative that uses it: an in-order traversal gives the sorted values, and two pointers from both ends find the pair, also in O(n).

## Steps

1. Start an empty set and a stack with the root.
2. Pop a node. If `k - node.val` is in the set, return true.
3. Add `node.val` to the set and push the children.
4. When the stack is empty, return false.

## Complexity

- **Time:** O(n), every node is visited once.
- **Space:** O(n) for the set and the stack.
