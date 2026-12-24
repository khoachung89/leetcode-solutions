# 3203. Find Minimum Diameter After Merging Two Trees

**Difficulty:** Hard · **Tags:** Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two separate trees are given by their edge lists. Add one edge between a node of the first tree and a node of the second so that the diameter (longest path, in edges) of the combined tree is as small as possible, and return that diameter.

## Idea
After the join, the longest path either stays inside one tree (length `d1` or `d2`, which no choice can change) or crosses the new edge. A crossing path is `ecc1(u) + 1 + ecc2(v)`, where `u` and `v` are the joined nodes and `ecc` is the distance to the farthest node in its own tree. That is smallest when `u` and `v` are tree centres, whose eccentricity is the radius `ceil(d / 2)`. So the answer is `max(d1, d2, ceil(d1/2) + ceil(d2/2) + 1)`. The diameter itself comes from two BFS runs: the node farthest from any start is an end of a diameter, and the farthest distance from it is the diameter.

## Steps
1. For each tree build the adjacency list (`n = edges + 1` nodes; a tree with no edges has one node).
2. BFS from node 0 to find the farthest node `a`; BFS from `a`; the largest distance is the diameter.
3. Return `max(d1, d2, (d1 + 1) / 2 + (d2 + 1) / 2 + 1)`.

## Complexity
- **Time:** O(n + m), two BFS runs per tree.
- **Space:** O(n + m) for the adjacency lists.
