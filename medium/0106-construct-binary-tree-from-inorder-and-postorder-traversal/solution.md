# 106. Construct Binary Tree from Inorder and Postorder Traversal

**Difficulty:** Medium · **Tags:** Array, Hash Table, Divide and Conquer, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the inorder and the postorder sequence of the same binary tree (all values distinct), rebuild the tree and return its root.

## Idea

This is the mirror of problem 105. In **postorder** a subtree's root comes *last* in its range (left subtree, right subtree, then root). In **inorder** the root splits its range into the left subtree (before it) and the right subtree (after it).

For a range of `size` nodes starting at inorder index `q` and postorder index `p`:

- the root is `postorder[p + size - 1]`;
- its inorder index `i` gives the left subtree size `k = i - q`;
- the left subtree is inorder `[q, q + k)` and postorder `[p, p + k)`;
- the right subtree is inorder `[q + k + 1, ...)` and postorder `[p + k, ...)`, with `size - 1 - k` nodes.

A hash map gives `i` in O(1). As in problem 105, an explicit stack of pending ranges and a dummy parent node replace recursion, so a long chain cannot overflow the call stack.

## Steps

1. Map each inorder value to its index.
2. Push the task `(q = 0, p = 0, size = n)` with `dummy` as parent, left side.
3. Pop a task; skip it if `size` is 0. Create the node `postorder[p + size - 1]` and attach it to its parent.
4. Let `k = pos[value] - q`. Push the left task `(q, p, k)` and the right task `(q + k + 1, p + k, size - 1 - k)`.
5. When the stack is empty, return `dummy.left`.

## Complexity

- **Time:** O(n), one node and one O(1) lookup per value.
- **Space:** O(n) for the map and the task stack.
