# 2685. Count the Number of Complete Components

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-complete-components/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an undirected graph with `n` vertices and no repeated edges, count the connected components in which every pair of vertices is joined directly by an edge.

## Idea

A simple graph on `v` vertices has at most `v(v - 1) / 2` edges, and it reaches that number only when every pair is connected. So a component is complete exactly when its edge count equals `v(v - 1) / 2`. Group vertices with Union-Find, then count vertices and edges per root (each edge belongs to the component of either endpoint).

## Steps

1. Union the two endpoints of every edge.
2. For each vertex add 1 to the vertex count of its root; for each edge add 1 to the edge count of its root.
3. Count the roots whose edge count equals `v(v - 1) / 2`, where `v` is their vertex count.

## Complexity

- **Time:** O((n + e) · α(n)), nearly linear.
- **Space:** O(n).
