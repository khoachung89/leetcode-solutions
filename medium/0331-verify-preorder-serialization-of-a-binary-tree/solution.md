# 331. Verify Preorder Serialization of a Binary Tree

**Difficulty:** Medium · **Tags:** String, Stack, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree is written in preorder as comma-separated tokens, with `#` for a missing child. Given such a string, decide whether it describes a valid tree, without building the tree.

## Idea

Count **open slots**: places in the tree that still need a token. At the start there is one slot, for the root. Every token fills one slot; a real node then opens two new slots (its children), while `#` opens none.

The string is valid exactly when the slot count never has to go below zero (no token arrives when no slot is open) and is zero at the end (no child is left unfilled). Equivalently, in a full binary tree with null leaves, there is exactly one more `#` than real nodes, and no proper prefix reaches that balance.

## Steps

1. `slots = 1`.
2. For each token: if `slots == 0`, return false; `slots -= 1`; if the token is not `#`, `slots += 2`.
3. Return `slots == 0`.

## Complexity

- **Time:** O(L), L is the length of the string.
- **Space:** O(L) for the split tokens (O(1) if the string is scanned character by character).
