# 1129. Shortest Path with Alternating Colors

**Difficulty:** Medium · **Tags:** Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/shortest-path-with-alternating-colors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A directed graph on nodes `0..n-1` has red edges and blue edges (self-loops and parallel edges allowed). For every node, give the length of the shortest path from node 0 whose edge colors alternate, or -1 if no such path exists.

## Idea

Plain BFS on nodes is not enough: reaching a node with a red last edge and reaching it with a blue last edge allow different next moves, so a node can be worth visiting twice. Make the color of the last edge part of the state: `(node, lastColor)`. From that state the only moves are edges of the other color. That gives a graph of `2n` states with unweighted edges, so BFS finds shortest distances.

Node 0 has no previous edge, so it starts as both `(0, red)` and `(0, blue)`; then the first edge may be of either color. A node's answer is the distance of the first of its two states that BFS reaches.

## Steps

1. Build two adjacency lists, one per color.
2. Mark `(0, red)` and `(0, blue)` seen and enqueue both with distance 0; set `answer[0] = 0`, others -1.
3. Pop `(u, last, d)`; for each `v` with an edge `u -> v` of color `1 - last`, if `(v, 1 - last)` is new, mark it, set `answer[v] = d + 1` if still -1, and enqueue it.
4. Return `answer`.

## Complexity

- **Time:** O(n + r + b), each of the `2n` states is expanded once and each edge is looked at from at most one state color.
- **Space:** O(n + r + b) for the lists, the seen table and the queue.
