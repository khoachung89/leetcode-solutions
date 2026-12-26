# 814. Binary Tree Pruning

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-pruning/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node holds 0 or 1. Remove every subtree that contains no 1 at all and return the (possibly empty) remaining tree.

## Idea

Whether a node survives depends on its whole subtree, so decide bottom-up. Prune the left and right children first; after that, a node whose value is 0 and whose children are both gone has no 1 anywhere below it, so it disappears too. A node with value 1, or with any surviving child, stays.

This is a post-order traversal that returns the new subtree root, so the parent simply reassigns `left` and `right` to whatever comes back.

## Steps

1. If the node is null, return null.
2. Replace `left` with the pruned left subtree and `right` with the pruned right subtree.
3. If the node's value is 0 and both children are now null, return null.
4. Otherwise return the node.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) for the recursion, h being the tree height (at most n).
