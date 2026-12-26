# 919. Complete Binary Tree Inserter

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Design, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/complete-binary-tree-inserter/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class that starts from a complete binary tree and keeps it complete while new values are added: `insert(val)` adds a node at the next free spot and returns its parent's value, and `get_root()` returns the root.

## Idea

A complete tree is exactly the shape a binary heap has, so number its nodes in level order: node `i` has its children at `2i + 1` and `2i + 2`, and its parent at `(i - 1) / 2`. The next free spot is always index `len(nodes)`. Collect all nodes once with a BFS in the constructor; after that every insertion is a constant-time lookup of the parent plus an append. An odd new index means a left child, an even one a right child.

(Keeping only the nodes that still miss a child in a queue also works and uses less memory, but the full list is simpler and equally fast.)

## Steps

1. Constructor: BFS from the root, appending every node to `nodes`.
2. `insert(val)`: `i = len(nodes)`, `parent = nodes[(i - 1) / 2]`; attach the new node as left child if `i` is odd, else as right child; append it; return `parent.val`.
3. `get_root()`: return `nodes[0]`.

## Complexity

- **Time:** O(n) for the constructor, O(1) per `insert` and `get_root`.
- **Space:** O(n + number of inserts) for the node list.
