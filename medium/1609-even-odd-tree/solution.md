# 1609. Even Odd Tree

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/even-odd-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a binary tree follows a level rule: on levels 0, 2, 4, ... every value is odd and values grow strictly from left to right; on levels 1, 3, 5, ... every value is even and values shrink strictly from left to right.

## Idea

The rule is about each level read left to right, which is exactly what a breadth-first traversal gives us. Process one level at a time, remember the previous value on that level, and check parity and order for each node.

## Steps

1. Start with the level `[root]` and depth 0.
2. For each node of the current level, left to right:
   - on an even depth, fail if the value is even or not greater than the previous one;
   - on an odd depth, fail if the value is odd or not smaller than the previous one.
3. Collect the children (left, then right) into the next level and increase the depth.
4. If every level passes, return true.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(w), where w is the widest level.
