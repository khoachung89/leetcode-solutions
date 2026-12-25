# 2583. Kth Largest Sum in a Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Sorting, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the node values on each depth level of a binary tree. Return the `k`-th largest of those level sums (equal sums count separately), or `-1` if the tree has fewer than `k` levels.

## Idea

Level sums come straight out of a breadth-first traversal (problem 102): process the queue one level at a time and add up that level's values. Then we only need the `k`-th largest among at most `n` numbers. Sorting them is simplest; a min-heap of size `k` would give O(n + L log k), but the number of levels `L` is at most `n`, so sorting is already fast enough.

A level can hold up to 5 * 10^4 nodes of value up to 10^6, so sums need 64 bits in C#.

## Steps

1. BFS from the root; for each level, sum its values and collect its children for the next level.
2. If fewer than `k` sums were collected, return `-1`.
3. Sort the sums in descending order and return the one at index `k - 1`.

## Complexity

- **Time:** O(n + L log L), where `L` is the number of levels.
- **Space:** O(n) for the queue and the sums.
