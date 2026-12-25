# 257. Binary Tree Paths

**Difficulty:** Easy · **Tags:** String, Backtracking, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every route from the root of a binary tree down to a leaf, each written as the node values joined by `->`. The order of the routes does not matter.

## Idea

A root-to-leaf path is exactly what a depth-first walk traces. Carry the text of the path so far along with each node; when the node has no children, the path is complete and goes into the result. Only leaves end a path: a node with one child is not a leaf, so the check must be "both children empty", not "some child empty".

The walk uses an explicit stack of `(node, path)` pairs, which avoids recursion limits on very deep, chain-shaped trees. Because each stack entry owns its own string, there is nothing to undo when backtracking. (A recursive version that shares one list of values would append before descending and pop after returning.)

## Steps

1. If the tree is empty, return an empty list.
2. Push `(root, "root.val")`.
3. Pop `(node, path)`. If the node is a leaf, add `path` to the result.
4. Otherwise push each existing child with `path + "->" + child.val`.
5. Return the result when the stack is empty.

## Complexity

- **Time:** O(n · h), where `h` is the tree height: each node is visited once, but building path strings costs up to the path length.
- **Space:** O(n · h) in the worst case for the stored strings, plus the output.
