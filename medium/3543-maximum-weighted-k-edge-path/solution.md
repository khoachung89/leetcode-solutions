# 3543. Maximum Weighted K-Edge Path

**Difficulty:** Medium · **Tags:** Hash Table, Dynamic Programming, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-weighted-k-edge-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a directed acyclic graph with positive edge weights, find the largest total weight of a path that uses exactly `k` edges and whose total stays strictly below `t`. Return -1 if no such path exists.

## Idea

A plain "best weight so far" DP fails: the heaviest partial path may overshoot `t` later while a lighter one would not. But `t` is small (at most 600), so we can afford to remember **every** reachable total below `t`.

Let `reach_j[v]` be the set of totals of paths with exactly `j` edges that end at `v`. With zero edges every node has total 0. One more edge `u -> v` of weight `w` turns every total `s` of `u` into `s + w` at `v`, kept only if it is still below `t`. Because the layer `j` counts edges, cycles are not an issue (and the graph has none anyway).

Sets of small integers are bitsets: shifting left by `w` adds `w` to every total, and masking to `t` bits drops the totals that reached `t`. Python's big integers do this directly; the other languages use a boolean array per node.

## Steps

1. `reach[v] = {0}` for every node.
2. Repeat `k` times: start with empty sets `next`; for each edge `(u, v, w)` add `{s + w : s in reach[u], s + w < t}` into `next[v]`; then `reach = next`.
3. Return the largest total in any `reach[v]`, or -1 if all are empty.

## Complexity

- **Time:** O(k * E * t) with boolean arrays (O(k * E * t / 64) with machine-word bitsets).
- **Space:** O(n * t).
