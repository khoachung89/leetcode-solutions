# 897. Increasing Order Search Tree

**Difficulty:** Easy · **Tags:** Stack, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/increasing-order-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange a binary search tree into a chain that only uses right children, with values increasing from the top, reusing the same nodes. Return the new top node.

## Idea

The in-order traversal of a BST visits values in increasing order, which is exactly the order of the chain. So traverse in order and hang each visited node on the right of the previously visited one, clearing its left pointer. A dummy head saves a special case for the first node. When a node is visited, everything in its left subtree has already been placed, so overwriting `left` is safe; its `right` is read before it is overwritten by the next step.

## Steps

1. Create a dummy node and a `tail` pointer at it.
2. Run an iterative in-order traversal with a stack.
3. For each popped node: set `node.left = null`, `tail.right = node`, `tail = node`, then continue with `node.right`.
4. Return `dummy.right`.

## Complexity

- **Time:** O(n), every node is pushed and popped once.
- **Space:** O(h) for the stack, where h is the tree height.
