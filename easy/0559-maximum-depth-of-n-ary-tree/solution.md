# 559. Maximum Depth of N-ary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-depth-of-n-ary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

LeetCode calls the node class `Node`; here it is `NaryNode` (`val`, `children`).

## What is asked

Return how many nodes lie on the longest path from the root of a tree, where each node may have any number of children, down to a leaf. An empty tree has depth 0.

## Idea

The depth is the number of levels. A breadth-first walk handles the tree one level at a time, so counting the rounds gives the answer directly, with no recursion (a deep, chain-like tree cannot overflow the call stack).

## Steps

1. Return 0 for an empty tree.
2. Start with the level `[root]` and a counter at 0.
3. While the level is not empty: add 1 to the counter and replace the level by all children of its nodes.
4. Return the counter.

The recursive form, `1 + max(depth(child))` (1 for a leaf), is equally valid.

## Complexity

- **Time:** O(n), every node is visited once.
- **Space:** O(w), the widest level.
