# 1145. Binary Tree Coloring Game

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-coloring-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players take turns claiming uncoloured nodes of a binary tree with `n` (odd) nodes; each new node must be adjacent to one the player already holds. The first player has already claimed the node with value `x`. Decide whether the second player can pick a starting node that guarantees ending with more nodes.

## Idea

Removing node `x` splits the tree into at most three regions: its left subtree, its right subtree, and everything above it (the "parent side"). The first player can never cross into a region the second player has entered through its single entry point, which is a neighbour of `x`.

So the second player's best start is the neighbour of `x` that leads into the largest region: the left child, the right child or the parent. Starting there walls off that whole region, and the second player can claim all of it. The second player wins exactly when that region holds more than half of the nodes, `size * 2 > n`.

One DFS that returns subtree sizes gives `left` and `right` for node `x`; the parent side is `n - left - right - 1`.

## Steps

1. Run a post-order DFS that returns the size of each subtree.
2. When the DFS is at the node with value `x`, record the sizes of its left and right subtrees.
3. Compute `parent = n - left - right - 1`.
4. Return whether `max(left, right, parent) * 2 > n`.

## Complexity

- **Time:** O(n), one pass over the tree.
- **Space:** O(h) for the recursion, where `h` is the tree height.
