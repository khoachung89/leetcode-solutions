# 3515. Shortest Path in a Weighted Tree

**Difficulty:** Hard · **Tags:** Array, Tree, Depth-First Search, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/shortest-path-in-a-weighted-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A weighted tree rooted at node 1 receives queries of two kinds: change the weight of an existing edge, or report the distance from the root to a node. Return the answers to the distance queries.

## Idea

The distance of a node is the sum of the weights on its root path. Changing the weight of edge `(parent, child)` by `delta` changes the distance of exactly the nodes in `child`'s subtree, all by `delta`.

An Euler tour (entry time `tin`, exit time `tout`) turns every subtree into a contiguous range of positions. So the job becomes: add `delta` to a range, read one position. A Fenwick tree over a difference array does both in O(log n): add at `tin[child]`, subtract at `tout[child] + 1`, and a prefix sum gives a point's value. Initially each edge is added once in the same way.

## Steps

1. Build the adjacency list and run an iterative DFS from node 1 to get `tin`, `tout`, `parent` and the weight of each node's parent edge.
2. For every non-root node `v`, add its parent-edge weight to the range `[tin[v], tout[v]]`.
3. Update query: the child end of the edge is the one whose parent is the other; add `new - old` to its range and store the new weight.
4. Distance query: return the prefix sum at `tin[x]`.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n).
