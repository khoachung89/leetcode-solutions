# 3997. Count Dominant Nodes in a Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In a complete binary tree, count the nodes whose value is the largest value of their own subtree (ties count).

## Idea
A node is dominant when its value is at least the maximum of both child subtrees. One post-order traversal that returns each subtree's maximum answers this for every node: compute the children's maxima first, compare, then pass the larger value up.

The tree is complete, so its height is about `log2(n)` and plain recursion is safe even with 10^5 nodes.

## Steps
1. Define `subtreeMax(node)`: 0 for a missing child (values are at least 1).
2. `below = max(subtreeMax(left), subtreeMax(right))`; if `node.val >= below`, count the node.
3. Return `max(node.val, below)`.
4. Call it on the root and return the count.

## Complexity
- **Time:** O(n), each node visited once.
- **Space:** O(log n) recursion depth for a complete tree.
