# 1261. Find Elements in a Contaminated Binary Tree

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree originally had value 0 at the root, and a node with value `x` had children `2x + 1` (left) and `2x + 2` (right). Every value was overwritten with -1. Design a class that restores the tree from its root and then answers whether a given value is present.

## Idea

The rule fixes every value from the root downwards, so one traversal restores the whole tree. Store each restored value in a hash set while traversing; each query is then a set lookup.

(Another option: the path to a value can be read from the binary form of `target + 1`, which answers a query in O(height) without the set.)

## Steps

1. Constructor: push `(root, 0)` on a stack. Pop a node, set its value, add it to the set, and push its children with `2v + 1` and `2v + 2`.
2. `find(target)`: return whether `target` is in the set.

## Complexity

- **Time:** O(n) for the constructor, O(1) average per `find`.
- **Space:** O(n) for the set and the stack.
