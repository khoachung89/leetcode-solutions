# 3311. Construct 2D Grid Matching Graph Layout

**Difficulty:** Hard · **Tags:** Array, Hash Table, Graph Theory, Matrix · [Problem on LeetCode](https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The edges form a grid graph whose node labels have been shuffled. Lay the nodes out in a 2D array so that two nodes are neighbours in the array (left/right or up/down) exactly when an edge joins them. Any correct layout is accepted.

## Idea

Degrees tell us where a node sits: corners have the smallest degree (2, or 1 when the whole grid is a single line), border nodes have 3 and inner nodes 4. So:

- If the smallest degree is 1, the graph is a path: walk it from one end.
- Otherwise start at a corner and walk along one side, always stepping to the unvisited neighbour of **smallest** degree (that keeps us on the border, and in a grid with only two rows or columns it takes the short side) until we reach another corner. That is the first row.
- Once one row is fixed, each of its nodes has exactly one unvisited neighbour: the node right below it. That gives the next row, and so on.

The layout is unique up to rotating and mirroring the grid, so the tests accept all eight images of our layout.

## Steps

1. Build adjacency lists and degrees; take a node of minimum degree as the start.
2. If its degree is 1, follow the path and return it as one row.
3. Otherwise build the first row from the corner, stepping to the unvisited neighbour of smallest degree until the last node's degree equals the corner's.
4. Repeat `n / rowLength - 1` times: for every node of the last row, take its unvisited neighbour as the node below it.

## Complexity

- **Time:** O(n + e); every node is placed once and its neighbours are scanned a constant number of times.
- **Space:** O(n + e) for the graph.
