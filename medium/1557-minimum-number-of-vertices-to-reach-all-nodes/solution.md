# 1557. Minimum Number of Vertices to Reach All Nodes

**Difficulty:** Medium · **Tags:** Graph Theory, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a directed acyclic graph, pick the smallest set of starting vertices from which every vertex can be reached. The answer is unique and may be returned in any order.

## Idea

A vertex with no incoming edge cannot be reached from anywhere else, so it must be in the set. Conversely, from any other vertex we can keep walking backwards along incoming edges; because the graph has no cycle, that backward walk stops at a vertex with no incoming edge, which therefore reaches our vertex. So the set of in-degree-zero vertices is both necessary and sufficient.

## Steps

1. Mark every vertex that appears as the target of some edge.
2. Return all unmarked vertices.

## Complexity

- **Time:** O(n + e) for one pass over the edges and one over the vertices.
- **Space:** O(n) for the marks.
