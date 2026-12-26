# 222. Count Complete Tree Nodes

**Difficulty:** Medium · **Tags:** Binary Search, Bit Manipulation, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/count-complete-tree-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the nodes of a complete binary tree (every level full except maybe the last, which is filled from the left) faster than visiting every node.

## Idea

In a complete tree, the left-most path gives a subtree's height in O(log n). At any node, compare the height of its left subtree with the height of its right subtree:

- **Equal:** the last level reaches into the right subtree, so the left subtree is perfect. It has `2^lh - 1` nodes; together with the current node that is `2^lh`. Continue in the right subtree.
- **Different** (the left one is one taller): the last level stops inside the left subtree, so the right subtree is perfect with `rh` levels. Add `2^rh` and continue in the left subtree.

Each step drops one level, and each step costs one height walk, so the total is O(log² n).

## Steps

1. `count = 0`, `node = root`.
2. While `node` is not null:
   - `lh` = left-most depth of `node.left`, `rh` = left-most depth of `node.right`;
   - if `lh == rh`: `count += 2^lh`, move to `node.right`;
   - else: `count += 2^rh`, move to `node.left`.
3. Return `count`.

## Complexity

- **Time:** O(log² n): O(log n) levels, each with an O(log n) height walk.
- **Space:** O(1) (iterative).
