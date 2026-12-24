# 3373. Maximize the Number of Target Nodes After Connecting Trees II

**Difficulty:** Hard · **Tags:** Tree, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-number-of-target-nodes-after-connecting-trees-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same setting as part I, but a node counts as a target of `i` when the path between them has an even number of edges; report the best count for each node of the first tree.

## Idea

In a tree the parity of a distance is the parity of the depth difference. Color every node by depth parity (a two-coloring): two nodes are at even distance exactly when they share a color. So in the first tree, node `i` reaches all nodes of its own color. Crossing the added edge flips the parity, so from `i` we gain the nodes of the second tree whose color differs from the attachment node `j`. Since `j` can be any node, we just take the larger color class of the second tree.

## Steps

1. Two-color tree 1 with an iterative DFS and count both colors.
2. Two-color tree 2 and let `best2` be the size of its larger color class.
3. For each node `i` of tree 1, answer `size of i's color class + best2`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(n + m).
