# 3319. K-th Largest Perfect Subtree Size in Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Sorting, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/k-th-largest-perfect-subtree-size-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all subtrees of a binary tree that are perfect (every level completely filled), report the size of the `k`-th largest one, counting equal sizes separately; return -1 when there are fewer than `k` of them.

## Idea

A subtree is perfect exactly when both children are perfect and have the same height (a missing child counts as a perfect tree of height 0). A post-order walk can therefore give each node its "perfect height" or -1 in O(1) from its children. A perfect tree of height `h` has `2^h - 1` nodes.

## Steps

1. Walk the tree in post-order (iteratively, so deep trees are safe).
2. For a node, read the heights `hl`, `hr` of its children (0 for null). If `hl >= 0` and `hl == hr`, its height is `hl + 1` and it contributes a size of `2^(hl+1) - 1`; otherwise its height is -1.
3. Sort the collected sizes in descending order and return the `k`-th one, or -1.

## Complexity

- **Time:** O(n log n), dominated by sorting the sizes.
- **Space:** O(n).
