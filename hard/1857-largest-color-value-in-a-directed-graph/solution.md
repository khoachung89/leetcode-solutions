# 1857. Largest Color Value in a Directed Graph

**Difficulty:** Hard · **Tags:** Hash Table, String, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Counting, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/largest-color-value-in-a-directed-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node of a directed graph has a lowercase letter as its color. For a path, its value is how many times its most frequent color appears on it. Return the largest value over all paths, or -1 if the graph contains a cycle.

## Idea

We do not know in advance which color will win, but there are only 26 colors, so track all of them: let `best[u][c]` be the largest number of nodes of color `c` on any path that ends at `u`. A path ending at `u` comes from one of its parents, so `best[u][c] = max over parents p of best[p][c]`, plus one for `u`'s own color. This needs every parent finished before `u`, which is exactly the order of a topological sort.

Kahn's algorithm gives that order and detects cycles for free: nodes on a cycle (or reachable only through one) never reach in-degree 0, so if fewer than `n` nodes are processed the answer is -1.

## Steps

1. Build the adjacency lists and in-degrees.
2. Put all nodes with in-degree 0 in a queue.
3. Pop `u`: count it, add 1 to `best[u][color(u)]`, and update the answer with that value.
4. For each edge `u -> v`, set `best[v][k] = max(best[v][k], best[u][k])` for all 26 colors, decrease `v`'s in-degree, and enqueue `v` when it reaches 0.
5. If not all `n` nodes were processed, return -1; otherwise return the answer.

## Complexity

- **Time:** O(26 * (n + m)) for n nodes and m edges.
- **Space:** O(26 * n + m).
