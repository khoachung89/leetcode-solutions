# 112. Path Sum

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/path-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether some path that starts at the root and stops at a leaf has node values adding up to a given number.

## Idea

Instead of building every path and summing it, carry one number downward: how much is still missing. Each node subtracts its own value from what it receives. At a leaf, the path works exactly when nothing is missing any more.

Two details matter:

- The path must end at a leaf. In `[1, 2]` with target 1 the root alone is not a valid path, because it still has a child.
- Values can be negative, so a partial sum that overshoots the target cannot be pruned early.

An explicit stack of `(node, remaining)` pairs keeps the search iterative, so deep chain-shaped trees do not risk recursion limits.

## Steps

1. If the tree is empty, return false.
2. Push `(root, targetSum)`.
3. Pop `(node, need)` and subtract `node.val` from `need`.
4. If the node is a leaf and `need` is 0, return true.
5. Otherwise push each existing child with the new `need`.
6. If the stack empties, return false.

## Complexity

- **Time:** O(n), each node is visited at most once.
- **Space:** O(h) to O(n) for the stack, where h is the tree height.
