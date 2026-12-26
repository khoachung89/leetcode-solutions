# 129. Sum Root to Leaf Numbers

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/sum-root-to-leaf-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a binary tree holds one digit. Reading the digits along a path from the root down to a leaf gives a number; add up the numbers of all root-to-leaf paths.

## Idea

Going one level down a path appends one digit to the number, which is just `number * 10 + digit`. So carry the number built so far down the tree together with each node. When the node is a leaf, the number is complete and is added to the total; otherwise both children receive the extended number.

Only leaves count: a node with a single child does not end a number. An explicit stack keeps the walk safe on deep, chain-shaped trees. The problem guarantees the answer fits in a 32-bit integer.

## Steps

1. Push `(root, 0)` if the tree is not empty.
2. Pop `(node, above)` and compute `cur = above * 10 + node.val`.
3. If the node is a leaf, add `cur` to the total.
4. Otherwise push each existing child with `cur`.
5. Return the total.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) to O(n) for the stack, where h is the height.
