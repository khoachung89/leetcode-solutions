# 1315. Sum of Nodes with Even-Valued Grandparent

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the values of every node in a binary tree whose grandparent (the parent of its parent) exists and holds an even number.

## Idea

Instead of looking two levels down from each node, push information down: when we visit a node we already know whether its parent and its grandparent were even. Two booleans per stack entry are enough, and each node is touched once.

## Steps

1. Push `(root, parentEven = false, grandEven = false)` on a stack.
2. Pop a node; skip null. If `grandEven` is true, add the node's value.
3. Let `even` be the node's own parity. Push both children with `(even, parentEven)`: for them, this node is the parent and the old parent becomes the grandparent.
4. Return the total when the stack is empty.

## Complexity

- **Time:** O(n), every node is visited once.
- **Space:** O(h) for the stack, where h is the tree height (O(n) in the worst case).
