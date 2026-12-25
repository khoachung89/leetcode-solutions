# 617. Merge Two Binary Trees

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/merge-two-binary-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Lay one binary tree on top of another. Where both have a node at the same position, the result holds the sum of their values; where only one has a node, the result takes that node.

## Idea

Walk both trees together, position by position. The recursion has two base cases that do most of the work: if one side is empty, the merged subtree is simply the other side, so we can return that whole subtree without visiting it. Only positions present in both trees need a new node.

## Steps

1. If `root1` is null, return `root2`; if `root2` is null, return `root1`.
2. Create a node with value `root1.val + root2.val`.
3. Its left child is the merge of the two left children, its right child the merge of the two right children.
4. Return the node.

## Complexity

- **Time:** O(min(n1, n2)): only the overlapping positions are visited.
- **Space:** O(min(h1, h2)) recursion depth, plus the new nodes for the overlap.
