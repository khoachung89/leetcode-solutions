# 3772. Maximum Subgraph Score in a Tree

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a tree whose nodes are marked good or bad, a connected set of nodes scores (good nodes) minus (bad nodes). For every node, report the best score of a connected set that contains it.

## Idea

Give each node the value +1 (good) or -1 (bad). This is a rerooting tree DP:

- `down[u]`: the best connected set inside `u`'s subtree that contains `u`. It is `val[u]` plus every child's `down` that is positive (a child subtree is worth attaching only if it helps).
- `ans[u]`: the best set anywhere that contains `u`. For the root it is `down[root]`. For a child `c` of `p`, the part outside `c`'s subtree is worth `ans[p]` minus what `c` contributed to it (`max(down[c], 0)`), so `ans[c] = down[c] + max(0, ans[p] - max(down[c], 0))`.

An explicit stack gives a top-down order, so deep trees cause no recursion problems.

## Steps

1. Build the adjacency list and a DFS order with parents from node 0.
2. In reverse order, compute `down[u]`, adding positive children.
3. In forward order, compute `ans[c]` from `ans[parent]` with the rerooting formula.

## Complexity

- **Time:** O(n), two passes over the tree.
- **Space:** O(n) for the adjacency list and arrays.
