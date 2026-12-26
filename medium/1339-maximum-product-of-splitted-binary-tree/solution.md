# 1339. Maximum Product of Splitted Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut one edge of a binary tree so it falls into two trees, and make the product of their value sums as large as possible. Report that maximum modulo 1e9 + 7.

## Idea

Cutting the edge above a node `v` separates exactly the subtree of `v`, with sum `s`, from the rest, with sum `total - s`. So every candidate product is `s * (total - s)` for some non-root subtree sum `s`. One post-order pass computes all subtree sums; a second pass picks the best. Since `s * (total - s)` grows as `s` approaches `total / 2`, the best cut is the subtree sum closest to half the total.

The modulo is applied only to the final maximum: comparing values after taking the modulo would pick the wrong cut.

## Steps

1. Collect the nodes in preorder with an explicit stack (deep trees would overflow the call stack).
2. Walk that list backwards, so children are handled before parents, and store each node's subtree sum.
3. `total` is the root's sum.
4. For every node other than the root, evaluate `s * (total - s)` and keep the maximum. (JS/TS keep the `s` with the smallest `|total - 2s|` and form the product once with BigInt, because it can exceed 2^53.)
5. Return the maximum modulo 1e9 + 7.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(n) for the node list and the subtree sums.
