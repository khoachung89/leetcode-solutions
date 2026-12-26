# 1110. Delete Nodes And Return Forest

**Difficulty:** Medium · **Tags:** Array, Hash Table, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/delete-nodes-and-return-forest/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree has distinct values, and some of those values are marked for removal. Remove every marked node; the pieces that remain form a forest. Return the roots of those pieces, in any order.

## Idea

A surviving node becomes the root of a piece exactly when the node above it was removed, or when it is the original root (treat the root as having a removed parent). So one depth-first pass is enough, carrying one flag down: "was my parent removed?".

The pass also has to cut the links. Let the visit of a child return what should hang under the parent: the child itself if it survives, `null` if it is removed. Assigning `node.left = visit(node.left, ...)` then cuts every edge to a removed node, so the returned roots do not reach into deleted parts.

Put the values to delete in a hash set so each lookup is O(1).

## Steps

1. Build a set of the values to delete and an empty result list.
2. `visit(node, parentGone)`: if `node` is null return null. Let `gone` be whether `node.val` is in the set.
3. If `parentGone` and not `gone`, append `node` to the result: it starts a new tree.
4. Set `node.left = visit(node.left, gone)` and `node.right = visit(node.right, gone)`.
5. Return null if `gone`, else `node`.
6. Call `visit(root, true)` and return the list.

## Complexity

- **Time:** O(n + d) for n nodes and d values to delete.
- **Space:** O(h + d): the recursion depth h plus the set.
