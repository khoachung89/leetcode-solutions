# 3241. Time Taken to Mark All Nodes

**Difficulty:** Hard · **Tags:** Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/time-taken-to-mark-all-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a tree, an odd-numbered node gets marked one time unit after a neighbour, an even-numbered node two units after. For each start node marked at time 0, report when the last node gets marked.

## Idea

Marking spreads like a shortest path where entering node `v` costs 1 if `v` is odd and 2 if it is even. In a tree the path is unique, so the answer for start `s` is the largest such weighted distance from `s`. Running a search from every node is O(n^2); rerooting does all of them in two passes.

Root the tree at 0. The downward pass stores, for each node, the two best values `cost(child) + down(child)` and which child gives the best. The upward pass computes `up(v)`, the best path that leaves `v` through its parent: `cost(parent) + max(up(parent), best of the parent's other children)`. Keeping the second best handles the case where the parent's best path goes back through `v`. The answer for `v` is `max(down(v), up(v))`.

## Steps

1. Build the adjacency list and an iterative DFS order from node 0.
2. In reverse order, update each parent's best and second best `cost(child) + best1[child]`.
3. In forward order, set `up[child]` from the parent, using the second best when the child is the parent's best.
4. Answer `max(best1[v], up[v])` for every node.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(n).
