# 429. N-ary Tree Level Order Traversal

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/n-ary-tree-level-order-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the root of a tree where each node can have any number of children, return the node values grouped by depth: one list per level, from the root downwards, each level read from left to right.

LeetCode calls the node class `Node`; in this repo it is `NaryNode` (`val`, `children`), shared from `tools/`. The tests use LeetCode's input form: the root, a `null`, then the children of each node in level order with every group ended by `null`.

## Idea

This is the binary-tree level order traversal (problem 102) with "left and right" replaced by "every child". Breadth-first search visits nodes in exactly the order the answer wants; the only extra need is to know where one level stops and the next begins.

The cleanest way is to keep the whole current level as a list. Its values form one row of the answer, and the next level is the concatenation of the children of its nodes, in order. When the next level is empty, we are done. (A single queue with a "level size" counter works the same.)

## Steps

1. If `root` is null, return `[]`. Otherwise `level = [root]`.
2. While `level` is not empty: append the values of `level` to the result; build `next` from every child of every node in `level`, left to right; set `level = next`.
3. Return the result.

## Complexity

- **Time:** O(n), each node is handled once.
- **Space:** O(w) for the widest level (plus the output).
