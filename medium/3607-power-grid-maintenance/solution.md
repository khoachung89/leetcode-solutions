# 3607. Power Grid Maintenance

**Difficulty:** Medium · **Tags:** Array, Hash Table, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/power-grid-maintenance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Stations `1..c` are linked by undirected cables into grids (connected components). Queries either take a station offline for good (`[2, x]`) or ask who handles a check at `x` (`[1, x]`): `x` itself if it is online, otherwise the smallest online station in `x`'s grid, or `-1` if the whole grid is offline. Return the answers to the check queries.

## Idea

Two facts make this easy:

1. **The grids never change.** Going offline does not cut cables, so components are computed once with Union-Find (or DFS).
2. **Stations only go offline, never back.** So for each grid, list its stations in increasing order and keep a pointer to the smallest one that might still be online. When asked, move the pointer past offline stations. The pointer only moves forward, so all the skipping over all queries costs O(c) in total (amortised).

A min-heap or ordered set per grid with lazy deletion works too, but the sorted list plus pointer is simpler and linear.

## Steps

1. Union all cables; group stations `1..c` by root (ascending order comes for free).
2. For `[2, x]` mark `x` offline.
3. For `[1, x]`: if `x` is online answer `x`; else advance its grid's pointer over offline stations and answer the station there, or `-1` past the end.

## Complexity

- **Time:** O((c + E + Q) · α(c)).
- **Space:** O(c).
