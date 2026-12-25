# 3608. Minimum Time for K Connected Components

**Difficulty:** Medium · **Tags:** Binary Search, Union-Find, Graph Theory, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-for-k-connected-components/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every undirected edge carries a time; at time `t` all edges whose time is at most `t` are gone. Find the smallest `t` at which the remaining graph has at least `k` connected components.

## Idea

Deleting edges is hard for Union-Find, but **adding** is easy, so run time backwards. Sort the edges by time, largest first, and add them one by one, tracking the number of components. As long as adding keeps at least `k` components, those edges may stay. The first edge that would merge two components and drop the count below `k` must be gone, which happens exactly at its time `T`:

- at `t = T` only edges with time `> T` remain; all of them were added before this edge, when the count was still at least `k`;
- at any `t < T` this edge (and everything added before it) is still there, so the count is below `k`.

If no edge ever pushes the count below `k`, the answer is `0`. (Binary search on `t` with a fresh Union-Find per guess also works, at an extra log factor.)

## Steps

1. Sort edges by time, descending.
2. For each edge joining two different components: if `components - 1 < k`, return its time; else union them.
3. Return `0`.

## Complexity

- **Time:** O(E log E) for the sort; the unions are near constant.
- **Space:** O(n + E).
