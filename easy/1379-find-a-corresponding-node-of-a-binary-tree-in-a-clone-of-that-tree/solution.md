# 1379. Find a Corresponding Node of a Binary Tree in a Clone of That Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get a binary tree `original`, an exact copy of it called `cloned` (separate node objects with the same shape and values), and a node `target` that belongs to `original`. Return the node of `cloned` that sits at the same place as `target`. The answer must be the clone's node itself, not the original node and not a new node.

## Idea

The two trees have the same shape, so any path from the root reaches matching nodes in both. Walk the two trees together: keep pairs `(a, b)` where `a` is a node of `original` and `b` the node at the same place in `cloned`. Going left from `(a, b)` gives `(a.left, b.left)`, going right gives `(a.right, b.right)`. As soon as `a` **is** `target` (same object, compared by reference), `b` is the answer.

Comparing by identity instead of by value matters for the follow-up where values can repeat: searching the clone for a node with `target.val` could stop at another node with the same value. In the test `[2, 3, 1, 1]` with target the right child `1` of the root, a value search in preorder would wrongly return the deeper `1` under `3`.

An explicit stack avoids deep recursion on a chain-shaped tree.

## Steps

1. Push `(original, cloned)` onto a stack.
2. Pop `(a, b)`; skip it if `a` is empty.
3. If `a` is `target` by reference, return `b`.
4. Push `(a.right, b.right)` and `(a.left, b.left)`.
5. (Not reached when `target` is in the tree) return null.

## Complexity

- **Time:** O(n), each pair is visited at most once.
- **Space:** O(n) in the worst case for the stack (O(h) pairs for a balanced tree of height h).
