# 3585. Find Weighted Median Node in Tree

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/find-weighted-median-node-in-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree has weighted edges. For each query pair `(u, v)`, walk the path from `u` to `v` and report the first node at which the weight travelled from `u` reaches at least half of the whole path's weight.

## Idea

Root the tree and store each node's weighted depth `dist`. The path weight is `dist[u] + dist[v] - 2 * dist[lca]`, and the weight from `u` to any node on the path is also a difference of depths. Along the path that weight only grows, so "the first node reaching half" is a monotone search, which binary lifting answers in O(log n):

- If the `u -> lca` half already reaches the midpoint, the answer is on that upward part. Climb from `u` while the ancestor is still **below** half; the answer is the parent of where we stop.
- Otherwise the answer is on the `lca -> v` part. From `v` going up the distance from `u` shrinks, so climb from `v` while the ancestor (strictly below the lca) is still **at or above** half; the node where we stop is the answer.

Comparing `2 * weight >= total` avoids fractions.

## Steps

1. Root at 0 with an iterative DFS: parent, node depth, weighted depth.
2. Build the binary lifting table `up[j][v]`.
3. For each query: if `u == v` answer `u`; else find the lca and the total.
4. Pick the side as above and climb with the lifting table.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n log n) for the lifting table.
