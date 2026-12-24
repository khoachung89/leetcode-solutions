# 3620. Network Recovery Pathways

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Graph Theory, Topological Sort, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/network-recovery-pathways/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a directed acyclic graph with some nodes offline, find a path from node 0 to node `n - 1` through online nodes whose total cost is at most `k` and whose cheapest edge is as expensive as possible; return that cheapest edge cost, or -1 if no path fits the budget.

## Idea

If a path with smallest edge at least `x` fits the budget, so does one for any smaller `x` (the same path still qualifies). That monotonicity allows a binary search on `x` over the distinct edge costs. For a fixed `x`, keep only edges with cost `>= x` and ask whether the cheapest path from 0 to `n - 1` costs at most `k`. Because the graph is a DAG, the cheapest path comes from relaxing edges in topological order, which is linear time; no heap is needed.

Edges touching an offline node are dropped up front.

## Steps

1. Drop edges with an offline endpoint and build the adjacency lists.
2. Compute a topological order once (Kahn's algorithm).
3. `feasible(x)`: relax edges with cost `>= x` in topological order; true if `dist[n-1] <= k`.
4. If even the smallest cost is infeasible, return -1; otherwise binary search the largest feasible cost among the sorted distinct costs.

## Complexity

- **Time:** O((n + E) log E): one linear DAG pass per binary-search step.
- **Space:** O(n + E).
