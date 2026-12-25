# 965. Univalued Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/univalued-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tell whether every node of a (non-empty) binary tree stores the same value.

## Idea

"All values are equal" is the same as "every value equals the root's value". Visit every node once and stop at the first one that differs.

## Steps

1. Remember `target = root.val` and push the root on a stack.
2. Pop a node; skip it if it is empty.
3. If its value differs from `target`, return `false`; otherwise push both children.
4. When the stack is empty, return `true`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(n) for the stack in the worst case.
