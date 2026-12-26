# 684. Redundant Connection

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/redundant-connection/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree on nodes `1..n` got one extra edge, so the undirected graph given as an edge list now has exactly one cycle. Return an edge whose removal leaves a tree; if several work, return the one that appears last in the list.

## Idea

Add the edges one by one while tracking connected components with Union-Find. An edge whose two endpoints are already in the same component closes a cycle. Since the graph has only one cycle, the first edge that does this is the last edge of the cycle in input order, which is exactly the edge the problem wants: every other cycle edge appears earlier, and removing this one leaves the earlier edges, which form a tree.

## Steps

1. Make every node its own parent.
2. For each edge `(u, v)`, find the roots of `u` and `v` (with path halving).
3. If the roots are equal, return `[u, v]`; otherwise join the two roots.

## Complexity

- **Time:** O(n * alpha(n)), nearly linear.
- **Space:** O(n) for the parent array.
