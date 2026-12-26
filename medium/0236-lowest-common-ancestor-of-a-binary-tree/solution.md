# 236. Lowest Common Ancestor of a Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Problem on LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an ordinary binary tree with distinct values and two of its nodes `p` and `q`, return the deepest node that has both of them in its subtree (a node counts as its own descendant).

## Idea

Unlike problem 235, the values say nothing about where a node lives, so we cannot steer the search. But if every node knew its parent, the question becomes simple: the ancestors of `p` form a chain up to the root, the ancestors of `q` form another, and the LCA is the first node of `q`'s chain that also lies on `p`'s chain. It is the same idea as finding where two linked lists meet (problem 160), with parent pointers as the `next` links.

So:

1. Walk the tree with an explicit stack and record `parent[child] = node`, stopping as soon as both `p` and `q` have a parent entry.
2. Put `p` and all its ancestors in a set.
3. Climb from `q` until we reach a node in that set.

The explicit stack keeps it safe on chain-shaped trees with up to 10^5 nodes, where a recursive walk could overflow the call stack.

The classic recursive alternative returns, for each subtree, `p` or `q` if it contains one of them: when both the left and right calls return something, the current node is the LCA; otherwise pass up whichever side is non-empty. It uses O(h) space but depends on recursion depth.

## Steps

1. `parent = {root: None}`, `stack = [root]`.
2. While `p` or `q` is missing from `parent`: pop a node and, for each child, set its parent and push it.
3. Add `p` and every ancestor of `p` (following `parent`) to a set.
4. Move `q` up through `parent` until it is in the set; return it.

## Complexity

- **Time:** O(n): each node is visited at most once, and each climb is at most the height.
- **Space:** O(n) for the parent map, the stack and the ancestor set.
