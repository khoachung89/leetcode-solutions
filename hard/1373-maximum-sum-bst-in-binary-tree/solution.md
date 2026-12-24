# 1373. Maximum Sum BST in Binary Tree

**Difficulty:** Hard · **Tags:** Dynamic Programming, Tree, Depth-First Search, Binary Search Tree, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all subtrees of a binary tree that are valid binary search trees, find the largest sum of node values. An empty subtree counts, so the answer is never below 0.

## Idea

Checking each subtree separately costs O(n^2). Instead compute, bottom-up, a small summary of every subtree: whether it is a BST, its minimum, its maximum and its sum. A node's subtree is a BST exactly when both child subtrees are BSTs and `max(left) < node.val < min(right)`; then its min, max and sum follow directly from the children's summaries. An empty child is a BST with min `+inf` and max `-inf`, so it never blocks the comparison.

Every BST subtree's sum is a candidate; start `best` at 0 for the empty tree, which also handles trees whose values are all negative. The post-order traversal uses an explicit stack (a node is pushed again with a "children done" flag) because the tree can be a deep chain.

## Steps

1. Post-order traverse the tree with a stack.
2. For each node, read the summaries of its children (empty child: `(true, +inf, -inf, 0)`).
3. If both are BSTs and `left.max < val < right.min`, record `(true, min(left.min, val), max(right.max, val), left.sum + val + right.sum)` and update `best`; otherwise record "not a BST".
4. Return `best`.

## Complexity

- **Time:** O(n), each node is summarised once.
- **Space:** O(n) for the stack and the stored summaries.
