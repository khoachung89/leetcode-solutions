# 654. Maximum Binary Tree

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Stack, Tree, Monotonic Stack, Binary Tree, Cartesian Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a tree from an array of distinct numbers: the largest value is the root, the part of the array left of it forms the left subtree by the same rule, and the part to the right forms the right subtree.

## Idea

The direct recursion (find the max, split, recurse) is O(n^2) on a sorted array. The tree it builds is a *Cartesian tree*, which can be built in one pass with a stack.

Keep a stack of nodes whose values decrease from bottom to top; it is the right spine of the tree built so far. For a new value `x`:

- Every node on the stack that is smaller than `x` lies to the left of `x` and below it, so pop them. The last popped node (the largest of them) becomes `x`'s left child; the others are already hanging below it.
- The node now on top (if any) is the nearest bigger value to the left of `x`, so `x` becomes its right child (replacing whatever was there, which is now under `x`).
- Push `x`.

At the end the bottom of the stack is the overall maximum, the root.

## Steps

1. For each `x` in order, create a node.
2. Pop while the top is smaller than `x`, remembering the last popped node; set it as the new node's left child.
3. If the stack is not empty, set the new node as the top's right child.
4. Push the new node.
5. Return the bottom of the stack.

## Complexity

- **Time:** O(n), each node is pushed and popped at most once.
- **Space:** O(n) for the stack.
