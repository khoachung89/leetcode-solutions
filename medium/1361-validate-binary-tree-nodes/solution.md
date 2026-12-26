# 1361. Validate Binary Tree Nodes

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/validate-binary-tree-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Nodes `0..n-1` each name a left and a right child (or -1 for none). Decide whether these links form exactly one binary tree that contains every node.

## Idea

A set of child links is one tree exactly when:

1. no node is anybody's child twice (each node has at most one parent),
2. exactly one node has no parent (the root), and
3. every node can be reached from that root.

Conditions 1 and 2 alone are not enough: a separate cycle such as `1 -> 2 -> 1` gives every node in it one parent, while the real root is still unique. Condition 3, checked with a BFS from the root, rules that out. Because every node has at most one parent, the BFS can never meet a node twice, so counting visits is enough.

## Steps

1. Count the in-degree of every node from both child arrays; fail as soon as one reaches 2.
2. Find the nodes with in-degree 0; there must be exactly one.
3. BFS from it, counting visited nodes.
4. Return whether the count equals `n`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the in-degrees and the queue.
