# 2493. Divide Nodes Into the Maximum Number of Groups

**Difficulty:** Hard · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Put every node of an undirected graph (possibly disconnected) into numbered groups so that the two ends of every edge land in groups whose numbers differ by exactly one. Return the largest number of groups possible, or -1 if no valid assignment exists.

## Idea

Group numbers along any edge change by exactly 1, so parity alternates: the graph must be bipartite, and an odd cycle makes it impossible.

Inside one connected component, if node `s` is in the first group then every node at BFS distance `d` from `s` can go in group `d + 1`: edges join consecutive BFS levels in a bipartite graph. No assignment can do better with `s` at the bottom, since group numbers grow by at most one per edge. So the component's best is the largest number of BFS levels over all start nodes. Components are independent, so their bests add up.

## Steps

1. Build the adjacency list and label connected components.
2. From every node `s`, run a BFS and count the levels. If an edge joins two nodes at the same distance, the graph has an odd cycle: return -1.
3. Keep the maximum level count per component.
4. Return the sum of those maxima.

## Complexity

- **Time:** O(n · (n + m)), one BFS per node.
- **Space:** O(n + m).
