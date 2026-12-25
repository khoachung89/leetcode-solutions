# 145. Binary Tree Postorder Traversal

**Difficulty:** Easy · **Tags:** Stack, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-postorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the values of a binary tree in post-order: the left subtree, then the right subtree, then the node itself. The follow-up asks for a non-recursive solution.

## Idea

Post-order is the trickiest traversal to do iteratively: when we come back to a node from below, we must know whether we came from its left child (right subtree still to do) or from its right child (time to output the node). Remembering the last node we output answers that question: if the node's right child is missing or is the last visited node, the right subtree is finished.

## Steps

1. `node = root`, empty stack, `lastVisited = null`.
2. While `node` exists or the stack is not empty:
   - Push `node` and all its left descendants.
   - Peek at the top. If it has a right child that is not `lastVisited`, move `node` to that right child.
   - Otherwise output the top, pop it and record it as `lastVisited`.
3. Return the values.

A popular shortcut: do a "node, right, left" pre-order with a stack and reverse the result. It gives the same values, but it does not visit nodes in true post-order, which matters when you need to process children before parents on the fly.

## Complexity

- **Time:** O(n), each node is pushed and popped once.
- **Space:** O(h) for the stack, where h is the tree height.
