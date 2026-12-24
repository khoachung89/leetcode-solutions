# 3600. Maximize Spanning Tree Stability with Upgrades

**Difficulty:** Hard · **Tags:** Binary Search, Greedy, Union-Find, Graph Theory, Minimum Spanning Tree · [Problem on LeetCode](https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a spanning tree that contains every mandatory edge. Up to `k` optional edges in the tree may have their strength doubled. The tree's stability is its weakest edge; return the best stability, or `-1` if no valid spanning tree exists.

## Idea

If stability `x` is reachable, every smaller value is too, so binary search on `x` with a yes/no check. For a fixed `x`:

- every mandatory edge must have strength `>= x` (they cannot be upgraded), and they must not form a cycle (checked once up front; a cycle means `-1`);
- start a union-find with the mandatory edges, then join with every optional edge already `>= x`; these are free;
- finally join with optional edges that reach `x` only when doubled, counting one upgrade per edge that actually merges two components.

Free edges first is optimal: the upgrades needed equal the number of components left after all free edges minus one, provided upgradable edges can connect them, and any spanning forest of the upgradable edges does that with the same count. `x` is feasible when the graph ends connected with at most `k` upgrades.

## Steps

1. Union mandatory edges; a cycle returns `-1`. Record their smallest strength.
2. If `x = 1` is infeasible (the graph cannot be connected), return `-1`.
3. Binary search `x` in `[1, 2 * max strength]` with the greedy check.

## Complexity

- **Time:** O(E α(n) log S), `S` the largest strength.
- **Space:** O(n).
