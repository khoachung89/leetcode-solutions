# 1761. Minimum Degree of a Connected Trio in a Graph

**Difficulty:** Hard · **Tags:** Graph Theory, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In an undirected graph, a trio is three nodes that are all connected to each other (a triangle). Its degree is the number of edges that leave the trio, with one endpoint inside and one outside. Return the smallest trio degree, or -1 if there is no triangle.

## Idea
The degree of a trio needs no traversal: each of its three nodes spends exactly two of its edges inside the triangle, so the outside edges number `deg(u) + deg(v) + deg(w) - 6`. So we only have to enumerate triangles. Every triangle contains an edge `(u, v)` and a third node adjacent to both; with an adjacency matrix that check is O(1).

## Steps
1. Build an adjacency matrix (or adjacency sets) and the degree of every node.
2. For every edge `(u, v)`, for every node `w` adjacent to both, compute `deg(u) + deg(v) + deg(w) - 6` and keep the minimum.
3. Return the minimum, or -1 if no triangle was found.

## Complexity
- **Time:** O(E * n), at most about 400^3 / 2 simple checks for the largest inputs.
- **Space:** O(n^2) for the adjacency matrix.
