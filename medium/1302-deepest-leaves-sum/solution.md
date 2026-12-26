# 1302. Deepest Leaves Sum

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/deepest-leaves-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the values of the nodes that sit on the lowest level of a binary tree.

## Idea

A breadth-first walk handles the tree one level at a time. Each pass computes the sum of the current level and builds the next level from the children. When the next level comes out empty, the level just summed was the deepest one, so its sum is the answer. There is no need to find the depth first.

## Steps

1. Start with the level `[root]`.
2. While the level is not empty: set `total` to the sum of its values, then replace the level with the list of all non-null children.
3. Return `total`.

## Complexity

- **Time:** O(n): each node is summed and expanded once.
- **Space:** O(w), where `w` is the widest level.
