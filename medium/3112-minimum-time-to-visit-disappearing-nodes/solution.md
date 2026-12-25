# 3112. Minimum Time to Visit Disappearing Nodes

**Difficulty:** Medium · **Tags:** Array, Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start at node 0 of an undirected weighted graph at time 0. Each node vanishes at its own deadline, so you may only stand on it at a time strictly before that deadline. Return, for every node, the earliest time it can be reached, or `-1` if it never can.

## Idea

Arriving earlier is never worse: from an earlier arrival you can do everything a later arrival can, with every deadline easier to meet. So the earliest arrival times are ordinary shortest-path distances, with one extra rule: a relaxation that would arrive at `v` at time `>= disappear[v]` is thrown away. Dijkstra's algorithm with that filter gives the answer; nodes never settled stay `-1`.

## Steps

1. Build an adjacency list (multi-edges and self-loops are harmless).
2. Run Dijkstra from node 0 with a min-heap of `(time, node)`.
3. When relaxing edge `u -> v` with weight `w`, push `v` only if `d + w < disappear[v]` and it improves the best known time.
4. The first time a node is popped, its time is final; skip later pops of it.
5. Nodes never popped get `-1`.

## Complexity

- **Time:** O((n + m) log m).
- **Space:** O(n + m).
