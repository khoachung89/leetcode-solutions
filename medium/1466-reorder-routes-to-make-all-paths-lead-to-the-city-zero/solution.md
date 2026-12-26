# 1466. Reorder Routes to Make All Paths Lead to the City Zero

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` cities are joined by `n - 1` one-way roads that form a tree if directions are ignored. Find the fewest roads whose direction must be reversed so that every city can drive to city 0.

## Idea

In a tree there is exactly one path between city 0 and any other city, so each road has a forced "correct" direction: toward 0. Walk the tree outward from 0 ignoring directions; every road traversed in its own direction (from the 0 side to the far side) points away from 0 and must be flipped, and every other road is already fine. The count of such roads is the answer, and it is also the minimum since each of them must change.

## Steps

1. Build an undirected adjacency list; for road `a -> b`, add `(b, 1)` to `a` and `(a, 0)` to `b`. The flag says "going this way follows the road".
2. BFS (or DFS) from 0, visiting each city once.
3. When stepping from `u` to an unvisited `v`, add the flag: 1 means the road points away from 0.
4. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the adjacency list and the queue.
