# 235. Lowest Common Ancestor of a Binary Search Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Problem on LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary search tree with distinct values and two of its nodes `p` and `q`, return their lowest common ancestor: the deepest node that has both of them in its subtree (a node counts as its own descendant).

## Idea

In a BST the value of a node tells us which side every other value lives on. Start at the root and compare both targets with the current node:

- both smaller: both live in the left subtree, so every common ancestor (including the lowest) is there too; go left;
- both larger: go right for the same reason;
- otherwise they split: one is on the left and one on the right, or one of them **is** this node. No deeper node can contain both, while this one does, so it is the answer.

This is the path a single search would take, so we only walk one root-to-node path and need no recursion or extra memory. The harness passes `p` and `q` as references to nodes of the tree and checks by identity that the returned node belongs to it.

## Steps

1. `node = root`.
2. While `node` exists:
   - if `p.val` and `q.val` are both below `node.val`, move to `node.left`;
   - else if both are above, move to `node.right`;
   - else return `node`.

## Complexity

- **Time:** O(h), where h is the tree height (O(log n) when balanced, O(n) for a chain).
- **Space:** O(1).
