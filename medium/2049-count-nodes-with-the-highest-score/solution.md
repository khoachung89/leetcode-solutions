# 2049. Count Nodes With the Highest Score

**Difficulty:** Medium · **Tags:** Array, Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/count-nodes-with-the-highest-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree with nodes `0..n-1` is given by its parent array (root 0). Deleting a node and its edges splits the tree into pieces; the node's score is the product of the piece sizes. Return how many nodes share the largest score.

## Idea

Removing node `v` leaves at most three pieces: the subtree of each child, and "everything else", whose size is `n - size[v]` (empty when `v` is the root). So once every subtree size is known, each score is a product of at most three numbers. Subtree sizes come from one bottom-up pass: process nodes in reverse BFS order so every child is done before its parent, and add each size into the parent. Scores can reach about `(n / 3)^3`, beyond 32 bits, so use 64-bit integers.

## Steps

1. Build the children lists from the parent array.
2. Get a BFS order from the root; walk it backwards adding `size[v]` into `size[parent[v]]`.
3. For each node: multiply the sizes of its children and, if positive, `n - size[v]`.
4. Track the maximum score and how many nodes reach it.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
