# 2973. Find Number of Coins to Place in Tree Nodes

**Difficulty:** Hard · **Tags:** Dynamic Programming, Tree, Depth-First Search, Sorting, Heap (Priority Queue), DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree rooted at node 0 has a (possibly negative) cost on each node. For every node, if its subtree has fewer than 3 nodes the answer is 1; otherwise it is the largest product of three distinct subtree costs, or 0 if that product is negative.

## Idea

The largest product of three numbers from a multiset is always either the three largest multiplied together, or the two smallest (two negatives give a positive) times the largest. So a subtree only needs to report five values: its 3 largest and its 2 smallest. A parent merges its own cost with the five values of each child, sorts, and trims back to five.

Process nodes in post-order (children before parents). An explicit stack builds the DFS order so a long chain does not hit the recursion limit.

## Steps

1. Build the adjacency list and an iterative DFS order from node 0, recording each parent.
2. Walk the order backwards. For node `u`: sort its collected values, trim to the 2 smallest and 3 largest.
3. If the subtree size is below 3, the answer is 1; else `max(top3 product, two smallest * largest)`, clamped at 0.
4. Add `u`'s size to its parent and append its trimmed values to the parent's list.

## Complexity

- **Time:** O(n): each node sorts at most `1 + 5 * children` values, which sums to O(n) items overall (times a small log factor).
- **Space:** O(n) for the adjacency list and per-node lists. Products reach `10^12`, so use 64-bit integers.
