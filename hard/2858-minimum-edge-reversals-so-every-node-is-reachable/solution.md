# 2858. Minimum Edge Reversals So Every Node Is Reachable

**Difficulty:** Hard · **Tags:** Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The edges are directed, but ignoring directions they form a tree on `n` nodes. For every node `i`, report the fewest edges we would have to flip so that every node can be reached from `i` following edge directions (each node is a separate question).

## Idea

From a start node `r`, every edge must point away from `r`. So the cost for `r` is the number of edges that point towards it in the tree hung from `r`. Store each edge twice: `u -> v` with weight 0 (already fine when walking from `u`) and `v -> u` with weight 1 (must be flipped when walking from `v`).

Computing this from scratch for each node is O(n²). Instead compute the cost for node 0 with one traversal, then **reroot**: moving the start from `u` to its child `v` only changes the edge between them. If the edge points `u -> v` (weight 0 from `u`) it was free and now must be flipped, so the cost rises by 1; if it points `v -> u` it was paid and is now free, so the cost drops by 1. Every other edge keeps its orientation relative to the new start.

## Steps

1. Build the adjacency list with weights 0 (original direction) and 1 (reverse).
2. BFS from node 0, recording parents and summing the weights of the tree edges: that is `ans[0]`.
3. Walk the BFS order; for each child `v` of `u` set `ans[v] = ans[u] + 1` when the stored weight `u -> v` is 0, else `ans[u] - 1`.

## Complexity

- **Time:** O(n), two passes over the tree.
- **Space:** O(n). BFS avoids deep recursion on path-shaped trees.
