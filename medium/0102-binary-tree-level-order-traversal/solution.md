# 102. Binary Tree Level Order Traversal

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the values of a binary tree grouped by depth: one list per level, from the root downwards, each list read from left to right.

## Idea

Breadth-first search visits nodes in exactly this order: all nodes at depth `d` come before any node at depth `d + 1`. The only extra work is knowing where one level stops. Instead of a single queue, we keep the current level as a list and build the list of its children as the next level; a level ends exactly when its list has been read. (An equivalent variant uses one queue and reads its size before each level.)

Children are added left before right, so each level comes out left to right.

## Steps

1. Start with the root as the only node of level 0 (or return `[]` for an empty tree).
2. For each node of the current level, record its value and collect its non-empty children in order.
3. Append the recorded values to the result; the collected children become the current level.
4. Stop when a level is empty.

## Complexity

- **Time:** O(n), each node is queued and visited once.
- **Space:** O(w) for the two level lists, where `w` is the widest level (up to about n/2), plus the output.
