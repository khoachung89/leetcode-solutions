# 3558. Number of Ways to Assign Edge Weights I

**Difficulty:** Medium · **Tags:** Math, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a tree rooted at node 1, take a deepest node. Each edge on the path from the root to it gets weight 1 or 2; count the assignments with an odd total, modulo 10^9 + 7.

## Idea

Only the parity of the number of weight-1 edges matters. With `d` edges on the path, choose the first `d - 1` freely; the last edge is then forced to make the total odd. So the answer is `2^(d-1)`, and only the maximum depth matters, not which deepest node is picked.

## Steps

1. BFS from node 1 to get the maximum depth `d`.
2. Return `2^(d-1) mod 10^9 + 7` by fast exponentiation.

## Complexity

- **Time:** O(n + log n).
- **Space:** O(n).
