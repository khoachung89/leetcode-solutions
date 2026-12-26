# 623. Add One Row to Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/add-one-row-to-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Insert a full row of new nodes, all holding the same value, at a given depth of a binary tree (the root is depth 1). Each old subtree that used to start at that depth is pushed one level down: the old left subtree goes under the new left node's left side, the old right subtree under the new right node's right side.

## Idea

The new row sits between the nodes at depth `depth - 1` and their children, so we only need to reach those parents. A level-by-level walk gets there directly. For each such parent we splice in two nodes: a new left node whose left child is the old left child, and a new right node whose right child is the old right child. Missing children are fine: the new nodes are added anyway.

Depth 1 is the special case with no parent: a new root is created and the entire old tree becomes its left child.

## Steps

1. If `depth == 1`, return a new node with the old root as its left child.
2. Start with the level `[root]` and move down `depth - 2` times, collecting non-null children.
3. For every node in the final level, replace `left` with `new(val, left=oldLeft)` and `right` with `new(val, right=oldRight)`.
4. Return the root.

## Complexity

- **Time:** O(n) in the worst case, since all nodes above the new row may be visited.
- **Space:** O(w), the width of the widest level kept in the list.
