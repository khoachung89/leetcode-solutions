# 958. Check Completeness of a Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/check-completeness-of-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a binary tree is complete: every level is full except possibly the last, and the last level's nodes are packed to the left.

## Idea

Number the slots of a binary tree in level order (left to right, level by level). A tree is complete exactly when its nodes fill a prefix of that numbering, with no hole before the last node. A BFS that also enqueues empty children visits the slots in that order, so the tree is complete if and only if no real node appears after the first empty slot.

## Steps

1. Put the root in a queue and set `seenGap = false`.
2. Pop a slot. If it is empty, set `seenGap = true` and continue.
3. If it holds a node but `seenGap` is already true, return `false`.
4. Otherwise enqueue both children (even if they are empty).
5. When the queue is empty, return `true`.

## Complexity

- **Time:** O(n), each node and each empty child slot is handled once.
- **Space:** O(n) for the queue.
