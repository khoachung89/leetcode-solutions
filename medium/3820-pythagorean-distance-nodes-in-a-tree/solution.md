# 3820. Pythagorean Distance Nodes in a Tree

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a tree and three distinct marked nodes, count the nodes whose three distances to the marked nodes, once sorted, satisfy `a² + b² = c²` (a zero distance is allowed).

## Idea

Each node only needs its three distances. One BFS from each marked node gives the distance from that node to every vertex, so three BFS runs give all the triples. Then check each node directly.

The squares reach `(10^5)^2 = 10^10`, so compute them in 64-bit integers.

## Steps

1. Build the adjacency list.
2. Run BFS from `x`, `y` and `z` to get `dx`, `dy`, `dz`.
3. For every node sort `(dx[u], dy[u], dz[u])` into `a <= b <= c` and count it if `a*a + b*b == c*c`.

## Complexity

- **Time:** O(n), three BFS runs plus a constant check per node.
- **Space:** O(n).
