# 230. Kth Smallest Element in a BST

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the root of a binary search tree and a 1-based rank `k`, return the `k`-th smallest value stored in the tree.

## Idea

An in-order traversal (left subtree, node, right subtree) of a BST visits the values in ascending order. So the answer is simply the `k`-th node that the in-order traversal reaches. Doing the traversal iteratively with an explicit stack lets us stop as soon as we hit it, without visiting the rest of the tree.

## Steps

1. Start with an empty stack and `node = root`.
2. Repeat:
   - push `node` and go left until `node` is null;
   - pop a node: it is the next smallest value; decrement `k`;
   - if `k` reached 0, return its value;
   - otherwise continue from its right child.

## Complexity

- **Time:** O(h + k): we first descend the left spine (h = height), then do k pops, each with amortised O(1) pushes.
- **Space:** O(h) for the stack.

**Follow-up** (frequent inserts and deletes, many queries): store in each node the size of its left subtree; then each query walks down one path in O(h), going left when `k <= leftSize`, returning the node when `k == leftSize + 1`, or going right with `k -= leftSize + 1`.
