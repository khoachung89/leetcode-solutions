# 563. Binary Tree Tilt

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-tilt/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A node's tilt is the absolute difference between the sum of all values in its left subtree and the sum in its right subtree (an empty subtree sums to 0). Return the total tilt over all nodes.

## Idea

A node's tilt needs both subtree sums, and a node's subtree sum is built from its children's sums. One post-order traversal can do both: the recursive call returns the subtree sum, and as a side effect adds the node's tilt to a running total. Computing each subtree sum separately for every node would cost O(n^2) on a skewed tree.

## Steps

1. Define `subtreeSum(node)`: return 0 for an empty node.
2. Otherwise get `left = subtreeSum(node.left)` and `right = subtreeSum(node.right)`.
3. Add `|left - right|` to `total`, and return `left + right + node.val`.
4. Call it on the root and return `total`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) for the recursion, where h is the height of the tree.
