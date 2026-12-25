# 2471. Minimum Number of Operations to Sort a Binary Tree by Level

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In one operation you may swap the values of two nodes on the same level of a binary tree. Find the fewest operations that make every level strictly increasing from left to right.

## Idea

Levels are independent: a swap never mixes levels. So read the tree level by level with BFS and solve "fewest swaps to sort a list of distinct values" for each.

For that sub-problem, compute for every position the index where its value belongs in sorted order. This is a permutation, which splits into cycles. A cycle of length `L` needs exactly `L - 1` swaps (each swap puts one element home, and the last swap puts two), and you can never do better. So the answer for a level is the sum over its cycles of `L - 1`, which equals the level size minus the number of cycles.

## Steps

1. BFS: keep the list of nodes on the current level.
2. For each level, sort the indexes by value to get `target[i]`, the sorted position of `vals[i]`.
3. Walk the cycles of `target` with a visited array, adding `length - 1` for each.
4. Sum over all levels.

## Complexity

- **Time:** O(n log n): each level is sorted once.
- **Space:** O(w) for the widest level, plus the BFS queue.
