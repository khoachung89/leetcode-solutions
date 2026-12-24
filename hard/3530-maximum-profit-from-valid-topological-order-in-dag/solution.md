# 3530. Maximum Profit from Valid Topological Order in DAG

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Graph Theory, Topological Sort, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A DAG has at most 22 nodes, each with a score. Pick an order of all nodes that respects every edge (a topological order); a node placed at position `i` (1-based) earns `score · i`. Return the largest total.

## Idea

Without edges, sorting scores ascending would be optimal, but the edges forbid many orders, and the number of topological orders can be huge. The key observation is that the profit of the next step depends only on *which* nodes are already placed, not on their order: if `mask` is the set already placed, the next node goes to position `|mask| + 1`, and it may be placed exactly when all its predecessors are in `mask`. So the state is the set itself, and with `n <= 22` there are at most 2^22 (about 4 million) sets.

`dp[mask]` is the best profit of placing the nodes in `mask` at positions `1..|mask|`. A transition adds one allowed node `v` and earns `score[v] · (|mask| + 1)`. Masks are processed in increasing numeric order, which is a valid order because a transition only adds bits.

## Steps

1. For each node `v`, build `need[v]`, the bitmask of its direct predecessors.
2. `dp[0] = 0`, every other entry `-1` (unreachable).
3. For each reachable `mask`, for each `v` not in `mask` with `need[v] ⊆ mask`, relax `dp[mask | 1<<v]` with `dp[mask] + score[v]·(popcount(mask) + 1)`.
4. Return `dp[full]`.

Requiring only direct predecessors is enough: each of them could only enter `mask` after its own predecessors did.

## Complexity

- **Time:** O(2^n · n).
- **Space:** O(2^n).
