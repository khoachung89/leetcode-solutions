# 1631. Path With Minimum Effort

**Difficulty:** Medium · **Tags:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Heap (Priority Queue), Matrix, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/path-with-minimum-effort/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a grid of heights, walk from the top-left cell to the bottom-right cell moving in the four directions. The cost of a route is its single largest height jump between neighbouring cells; return the smallest cost any route can have.

## Idea

This is a shortest-path problem where a path's length is the **maximum** of its edge weights instead of their sum. Dijkstra still works: extending a path can never make its maximum smaller, so the first time the target leaves a min-heap its cost is optimal. Edge weight between neighbours is the absolute height difference.

## Steps

1. `best[cell]` holds the smallest known cost to reach each cell; start with 0 at the origin and push `(0, origin)` into a min-heap.
2. Pop the cheapest entry. If it is the target, return its cost. Skip it if it is stale (`cost > best`).
3. For each neighbour, the candidate cost is `max(cost, |h[next] - h[cur]|)`. If it improves `best[next]`, record it and push it.

(Alternatives: binary search on the answer with a BFS/DFS reachability check, or adding edges in increasing weight to a union-find until the corners connect.)

## Complexity

- **Time:** O(R·C·log(R·C)) for the heap operations over the grid's cells and edges.
- **Space:** O(R·C) for `best` and the heap.
