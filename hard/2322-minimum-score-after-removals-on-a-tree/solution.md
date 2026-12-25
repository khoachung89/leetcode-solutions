# 2322. Minimum Score After Removals on a Tree

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree has a value on every node. Delete two different edges, which splits the tree into three components, and compute the XOR of the values in each one. The score is the largest of the three XORs minus the smallest. Return the smallest score over all choices of two edges.

## Idea

Root the tree at node 0. Every other node `v` owns exactly one edge, the one to its parent, and removing it cuts off the subtree of `v`. One DFS gives `sub[v]`, the XOR of that subtree, and the total XOR of the tree.

For two cut nodes `i` and `j` there are only two shapes:

- One is an ancestor of the other (say `i` above `j`): the parts are `sub[j]`, `sub[i] ^ sub[j]` and `total ^ sub[i]`. XOR cancels the inner subtree out of the outer one.
- Neither contains the other: the parts are `sub[i]`, `sub[j]` and `total ^ sub[i] ^ sub[j]`.

Ancestor tests take O(1) with DFS entry and exit times: `i` is an ancestor of `j` when `tin[i] < tin[j]` and `tout[j] < tout[i]`. With `n` up to 1000, trying all O(n^2) pairs is fast. The DFS is iterative so a long path does not overflow the call stack.

## Steps

1. Build the adjacency list; run an iterative DFS from 0 recording `tin`, `tout` and, when a node finishes, XOR its `sub` into its parent's.
2. `total = sub[0]`.
3. For every pair `1 <= i < j < n`, compute the three parts by the shape above and update the best `max - min`.
4. Return the best score.

## Complexity

- **Time:** O(n^2), constant work per pair after an O(n) DFS.
- **Space:** O(n).
