# 508. Most Frequent Subtree Sum

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/most-frequent-subtree-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The subtree sum of a node is the total of all values in the subtree rooted at it (the node included). Over all nodes, return the subtree sum value(s) that occur most often; with a tie, return all of them in any order.

## Idea

Summing each subtree from scratch costs O(n) per node, O(n^2) overall. But a subtree sum is built from smaller ones: `sum(node) = node.val + sum(left) + sum(right)`. Computing children before parents (post-order) gives every sum in O(1) from values already known, which is a tiny DP on the tree.

Each sum is counted in a hash map as soon as it is computed, while the highest count is tracked. At the end, every sum whose count equals that maximum is an answer.

To keep chain-shaped trees from overflowing the call stack, the post-order is done iteratively: build a pre-order list (node, then children) with a stack, then walk it backwards, which always reaches a child before its parent.

## Steps

1. Collect nodes in pre-order with a stack.
2. Walk the list backwards; for each node compute `val + sum(left) + sum(right)`, store it for the node and increment its count.
3. Keep the maximum count.
4. Return all sums whose count equals the maximum.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the node list, the stored sums and the count map.
