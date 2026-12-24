# 834. Sum of Distances in Tree

**Difficulty:** Hard · **Tags:** Dynamic Programming, Tree, Depth-First Search, Graph Theory, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/sum-of-distances-in-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected tree has `n` nodes numbered `0..n-1`. For every node, return the sum of its distances (in edges) to all other nodes.

## Idea

Running a BFS from each node costs O(n^2), too slow for `n = 3 * 10^4`. Use **re-rooting**:

1. Root the tree at 0. Bottom-up, compute `size[u]` (nodes in `u`'s subtree) and `down[u]` (sum of distances from `u` to the nodes of its subtree): `down[p] = sum over children c of (down[c] + size[c])`, because every node under `c` is one edge farther from `p` than from `c`. Then `ans[0] = down[0]`.
2. Move the root from a parent `p` to a child `c`: the `size[c]` nodes in `c`'s subtree each get one step closer, the other `n - size[c]` nodes each get one step farther. So `ans[c] = ans[p] - size[c] + (n - size[c])`, filled top-down.

## Steps

1. Build the adjacency list.
2. Iterative DFS from 0 to get a parent array and an order where each node comes after its parent.
3. Walk that order backwards to fill `size` and `down`.
4. Set `ans[0] = down[0]` and walk the order forwards applying the re-rooting formula.

An explicit stack avoids recursion depth trouble on a path-shaped tree. The largest sum is below `n^2 / 2 = 4.5 * 10^8`, so 32-bit integers suffice.

## Complexity

- **Time:** O(n), two passes over the tree.
- **Space:** O(n).
