# 3372. Maximize the Number of Target Nodes After Connecting Trees I

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two trees are given. For each node `i` of the first tree, we may add one edge from `i`'s tree to any node of the second tree; count the nodes within distance `k` of `i` in the joined graph and report the best count for every `i` (each query is independent).

## Idea

The count splits into two independent parts. Nodes of the first tree within distance `k` of `i` do not depend on the added edge at all, as long as we connect `i` itself: any path to the second tree must cross the new edge, so attaching it at `i` is never worse than attaching elsewhere. Then, going through the new edge costs 1, so the second part is the number of nodes within distance `k - 1` of the chosen node `j` of the second tree, and we simply take the best `j`, the same for every `i`. Both trees have at most about 1000 nodes, so a BFS from every node is fast enough.

## Steps

1. For each node of tree 1, BFS up to depth `k` and count the visited nodes.
2. For each node of tree 2, BFS up to depth `k - 1` (nothing when `k = 0`) and take the maximum count `best2`.
3. The answer for node `i` is its tree-1 count plus `best2`.

## Complexity

- **Time:** O(n^2 + m^2), one BFS per node in each tree.
- **Space:** O(n + m).
