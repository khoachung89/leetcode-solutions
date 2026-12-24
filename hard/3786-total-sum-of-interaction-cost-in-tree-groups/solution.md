# 3786. Total Sum of Interaction Cost in Tree Groups

**Difficulty:** Hard · **Tags:** Array, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Every node of a tree carries a group label. For every unordered pair of distinct nodes that share a label, take the number of edges between them; return the sum of all these distances.

## Idea
Instead of summing paths, sum over **edges**: an edge lies on the path between `u` and `v` exactly when it separates them. Cut the edge between a node `v` and its parent: if `v`'s subtree holds `c` members of group `x` and the whole tree holds `total[x]`, then the edge is crossed by `c * (total[x] - c)` same-group pairs of group `x`. Summing this over every edge and every group gives the answer.

So we only need, for every subtree, how many members of each group it contains. A post-order pass computes these counts bottom-up. The number of distinct labels is small (LeetCode bounds the labels to a small range), so an array of counts per node is cheap; we compress the labels to `0..g-1` first.

## Steps
1. Compress labels; count `total[x]` for each group.
2. Build the adjacency list and an iterative DFS order from node `0` with parents.
3. Give every node a count array with `1` at its own label.
4. Walk the order backwards (children before parents). For node `v` with parent `p`, add `c * (total[x] - c)` for each group `x` with count `c` in `v`'s subtree, then add `v`'s counts into `p`'s.

## Complexity
- **Time:** O(n * g), where `g` is the number of distinct labels.
- **Space:** O(n * g) for the per-subtree counts.
