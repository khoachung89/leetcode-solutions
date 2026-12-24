# 2920. Maximum Points After Collecting Coins From All Nodes

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Memoization, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree rooted at node 0 has coins on each node, and every node must be collected, a parent before its children. Collecting a node either scores its coins minus `k`, or scores half its coins (rounded down) and also halves the coins of every node below it. Maximise the total score.

## Idea

What a node is worth depends only on how many halvings its ancestors applied, and that count `j` acts as a right shift: the node holds `coins >> j`. Coins are at most `10^4 < 2^14`, so after 14 halvings every value is 0 and further halvings change nothing. That caps the state at `j` in `0..14`.

Let `best[u][j]` be the most points from the subtree of `u` when `j` halvings already apply to it. Then

- first way: `(coins[u] >> j) - k + sum of best[c][j]` over children `c`,
- second way: `(coins[u] >> (j + 1)) + sum of best[c][min(j + 1, 14)]`,

and `best[u][j]` is the larger. The answer is `best[0][0]`. To avoid deep recursion on a path-shaped tree, compute a BFS order from the root and process nodes in reverse, adding each node's row into its parent's running child sums.

## Steps

1. Build the adjacency list and a BFS order with parents from node 0.
2. Walk the order backwards. For node `u` and each `j` in `0..14`, compute both options from the child sums and keep the max.
3. Add `u`'s row into its parent's child sums.
4. Return the root's value at `j = 0`.

## Complexity

- **Time:** O(15 · n).
- **Space:** O(15 · n).
