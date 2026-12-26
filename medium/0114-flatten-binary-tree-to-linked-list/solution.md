# 114. Flatten Binary Tree to Linked List

**Difficulty:** Medium · **Tags:** Linked List, Stack, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange a binary tree in place so that it becomes a chain that follows preorder: every node keeps only a right child (the next node in preorder) and its left child is set to null. Nothing is returned.

## Idea

In preorder, a node is followed by its whole left subtree and then by its right subtree. The last node of the left subtree in preorder is its **rightmost** node. So for a node with a left child we can splice in one move: hang the current right subtree under that rightmost node, move the left subtree to the right, and clear the left pointer. Then step to the right child and repeat. No stack or recursion is needed, which gives O(1) extra space (the same trick as Morris traversal).

## Steps

1. Start with `node = root`.
2. While `node` is not null:
   - If `node.left` exists, walk from `node.left` down right pointers to its rightmost node `tail`.
   - Set `tail.right = node.right`, then `node.right = node.left` and `node.left = null`.
   - Move `node = node.right`.

## Complexity

- **Time:** O(n). Each search for `tail` walks right edges of a left subtree; every edge is walked by such a search at most once, because after the splice it lies on the finished chain.
- **Space:** O(1) extra.
