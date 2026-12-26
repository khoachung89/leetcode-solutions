# 998. Maximum Binary Tree II

**Difficulty:** Medium · **Tags:** Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-binary-tree-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A maximum tree is built from an array of distinct values: the largest value is the root, the part of the array to its left builds the left subtree and the part to its right builds the right subtree, recursively (LeetCode 654). Given such a tree and a new value `val`, return the tree that the same construction would give after `val` is appended to the end of the original array.

## Idea

Appending to the end changes only the "right end" of every recursive split. Follow the construction:

- If `val` is larger than the root, `val` is the new maximum; everything before it (the whole old array) is on its left, so the old tree becomes its left child.
- Otherwise the root stays, the left part is unchanged, and `val` joins the right part: repeat on the right child.

So walk down the right spine while the nodes are larger than `val`. At the first node that is smaller (or at the end), `val` takes its place and the smaller tail (whose array segment lies to the left of `val`) becomes `val`'s left child.

## Steps

1. If the tree is empty or `val > root.val`, return a new node `val` with the old root as its left child.
2. Otherwise move `cur` down the right spine while `cur.right` exists and is larger than `val`.
3. Set `cur.right` to a new node `val` whose left child is the old `cur.right`.
4. Return the root.

## Complexity

- **Time:** O(h), where h is the length of the right spine.
- **Space:** O(1) besides the new node.
