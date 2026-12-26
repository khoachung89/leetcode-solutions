# 606. Construct String from Binary Tree

**Difficulty:** Medium · **Tags:** String, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/construct-string-from-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a binary tree as a string in preorder, wrapping each child subtree in parentheses, and drop every pair of parentheses that is not needed to read the tree back unambiguously.

## Idea

A preorder walk produces `value(left)(right)`. Which empty pairs can go?

- A leaf needs no parentheses at all.
- A missing right child can always be dropped: one group after a value means "left child".
- A missing left child must stay as `()` when there is a right child, otherwise the right subtree would be read as the left one.

So the only empty pair ever written is `()` for a missing left child next to an existing right child.

## Steps

1. Append the node's value.
2. If the node is a leaf, stop.
3. Append `(`, the left subtree (if any), `)`.
4. If there is a right child, append `(`, the right subtree, `)`.

Building into a list / StringBuilder avoids quadratic string concatenation.

## Complexity

- **Time:** O(n), each node is written once.
- **Space:** O(h) recursion depth plus the O(n) output.
