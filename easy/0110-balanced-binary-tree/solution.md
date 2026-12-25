# 110. Balanced Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/balanced-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a binary tree is height-balanced: at **every** node, the heights of the left and right subtrees differ by at most one.

## Idea

The direct approach checks each node by computing the heights of its two subtrees from scratch. That recomputes the same heights again and again: O(n^2) on a chain-like tree.

Instead, compute heights **bottom-up** (post-order): a node's height is `1 + max(left, right)`, and both child heights are already known when the node is processed. At that moment we also check the balance condition for this node, and stop as soon as it fails. Every node is processed once.

Note that checking only the root is not enough: in `[1, 2, 2, 3, null, null, 3, 4, null, null, 4]` the root's subtrees have equal heights, yet the nodes `2` below it are unbalanced.

The solution uses an explicit stack (each node is pushed once to expand its children and once more to finish it) and a map from node to height, so deep trees cannot overflow the call stack.

## Steps

1. Push `(root, false)`. An empty subtree has height 0.
2. Pop `(node, done)`; skip empty nodes.
3. If `done` is false: push `(node, true)`, then both children with `false`.
4. If `done` is true: read the children's heights `l` and `r`. If `|l - r| > 1` return false; otherwise store `height[node] = 1 + max(l, r)`.
5. When the stack is empty, return true.

## Complexity

- **Time:** O(n), each node is expanded and finished once.
- **Space:** O(n) for the height map and the stack.
