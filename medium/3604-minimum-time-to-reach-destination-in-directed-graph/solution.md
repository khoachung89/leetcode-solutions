# 3604. Minimum Time to Reach Destination in Directed Graph

**Difficulty:** Medium · **Tags:** Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each directed edge `[u, v, start, end]` can only be entered at an integer time between `start` and `end`, and crossing it takes one unit. Starting at node 0 at time 0, and allowed to wait anywhere, find the earliest time you can stand on node `n - 1`, or `-1` if it is unreachable.

## Idea

Because waiting is free, arriving at a node **earlier is never worse**: whatever you could do from a later arrival, you can do from an earlier one by waiting. So the only state per node is its earliest arrival time, and Dijkstra applies with a time-dependent edge cost:

- standing on `u` at time `t`, an edge with `t > end` is gone for good;
- otherwise wait until `max(t, start)` and arrive at `v` at `max(t, start) + 1`.

This arrival function never decreases as `t` grows (it is FIFO), which is exactly what keeps Dijkstra's greedy choice correct.

## Steps

1. Build the adjacency list with each edge's window.
2. Run Dijkstra from node 0 with `dist[0] = 0`; skip stale heap entries.
3. When node `n - 1` is popped, return its time; if the heap empties first, return `-1`.

## Complexity

- **Time:** O((n + E) log E).
- **Space:** O(n + E).
