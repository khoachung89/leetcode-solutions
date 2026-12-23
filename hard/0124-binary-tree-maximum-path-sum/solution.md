# 124. Binary Tree Maximum Path Sum

**Difficulty:** Hard · **Tags:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-maximum-path-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A path is any chain of connected nodes in a binary tree, using each node at most once and containing at least one node; it does not have to pass through the root. Return the largest possible sum of node values along such a path.

## Idea

Every path has exactly one highest node, the place where it "bends". At that node the path is made of the node itself plus at most one downward chain into the left subtree and at most one into the right subtree.

So for each node compute `gain(node)`: the best sum of a path that starts at the node and only goes down. It is `node.val + max(0, gain(left), gain(right))`; a negative branch is simply left out (that is the `max(..., 0)`).

While computing it, also try the node as the bending point: `node.val + max(0, gain(left)) + max(0, gain(right))`, and keep the best such value. Only one side may be passed up to the parent, because a path that already uses both children cannot continue upward.

The answer starts at `root.val`, not 0, so an all-negative tree returns its largest single value. Nodes are processed children-first with an explicit stack, so a long chain of up to 3*10^4 nodes cannot overflow the call stack.

## Steps

1. Do a pre-order walk with a stack and record the visit order; reversed, it lists every child before its parent.
2. For each node in that reversed order:
   - `left = max(0, gain(left child))`, `right = max(0, gain(right child))` (missing child counts as 0).
   - `best = max(best, node.val + left + right)`.
   - `gain(node) = node.val + max(left, right)`.
3. Return `best`.

## Complexity

- **Time:** O(n), each node is handled a constant number of times.
- **Space:** O(n) for the order list, the stack and the gain table.
