# 113. Path Sum II

**Difficulty:** Medium · **Tags:** Backtracking, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/path-sum-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every root-to-leaf path whose node values add up to a given number. Each path is reported as the sequence of values from the root down; the paths themselves may come in any order.

## Idea

This is problem 112 with one extra requirement: we must remember the path, not just whether one exists. The standard way is backtracking on a single shared list:

- when entering a node, append its value to the list;
- at a leaf whose remaining sum is 0, save a **copy** of the list (the list itself keeps changing afterwards);
- when leaving the node, remove the value again, so the list always equals the path from the root to the current node.

Copying a fresh list at every node would also work, but costs O(h) per node even for paths that are never reported. With backtracking the only copies made are of answers.

As in problem 112, negative values rule out pruning on the partial sum, and only leaves may end a path.

## Steps

1. Start DFS at the root with `need = targetSum` and an empty `path`.
2. At each node: push its value, subtract it from `need`.
3. If it is a leaf and `need == 0`, append a copy of `path` to the result.
4. Otherwise recurse into the left and right children.
5. Pop the value before returning.

## Complexity

- **Time:** O(n · h) in the worst case: every node is visited once, and each saved path costs O(h) to copy.
- **Space:** O(h) for the recursion and the shared path, not counting the output.
