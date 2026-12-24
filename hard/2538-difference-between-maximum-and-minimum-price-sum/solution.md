# 2538. Difference Between Maximum and Minimum Price Sum

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An unrooted tree has a positive price on every node. If you pick a root, the cost of that choice is the most expensive path starting at the root minus the cheapest path starting at the root (a path's price is the sum of its nodes). Over all possible roots, return the largest cost.

## Idea

Prices are positive, so the cheapest path from a root is the root alone, and the cost of root `r` is "the heaviest path starting at `r`" minus `price[r]`. Looked at from the path's point of view, the answer is the heaviest path in the tree **with one of its two ends left out**.

Root the tree at node 0 and compute, for each node `u`, two values over downward paths that start at `u`:

- `full[u]`: the best sum with the far end counted;
- `cut[u]`: the best sum with the far end left out (`0` for a leaf, meaning the path is just `u` and `u` is the left-out end).

Every path has a highest node `u` where at most two downward branches meet. While scanning the children of `u`, keep `f` and `c`, the best `full` and `cut` branches seen so far (both include `u`; start with `f = price[u]`, `c = 0`). When child `v` arrives, the path through `u` can leave out the end on the new side (`f + cut[v]`) or on the old side (`c + full[v]`). Then extend `f` and `c` with branch `v`.

## Steps

1. Build the adjacency list and an iterative DFS order from node 0 (recursion could get too deep on a line-shaped tree).
2. Process nodes in reverse order so children come first. For each node `u`, start with `f = price[u]`, `c = 0`.
3. For each child `v`: update `ans = max(ans, f + cut[v], c + full[v])`, then `f = max(f, full[v] + price[u])` and `c = max(c, cut[v] + price[u])`.
4. Store `full[u] = f`, `cut[u] = c`, and finally return `ans` as a 64-bit integer.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
