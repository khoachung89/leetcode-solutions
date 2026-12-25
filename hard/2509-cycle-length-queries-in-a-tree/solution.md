# 2509. Cycle Length Queries in a Tree

**Difficulty:** Hard · **Tags:** Array, Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Problem on LeetCode](https://leetcode.com/problems/cycle-length-queries-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The nodes of a complete binary tree of height `n` are numbered like a heap: the root is 1 and node `v` has children `2v` and `2v + 1`. For each query, imagine adding an edge between two nodes; report the length of the cycle that edge creates (the edge is removed again before the next query).

## Idea

The cycle is the tree path between the two nodes plus the new edge, so its length is `dist(a, b) + 1`. In heap numbering the parent of `v` is `v / 2` (integer division), and a larger label is never on a shallower level than a smaller one. So repeatedly halving the larger of the two labels walks both nodes up toward their lowest common ancestor, one edge per step, and they meet exactly there. The number of steps is the path length.

## Steps

1. For each query `(a, b)`, set `edges = 0`.
2. While `a != b`, halve the larger label and increment `edges`.
3. Record `edges + 1`.

## Complexity

- **Time:** O(n) per query, since each label has at most `n` ancestors; O(q·n) overall.
- **Space:** O(1) besides the output.
