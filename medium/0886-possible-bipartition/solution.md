# 886. Possible Bipartition

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Graph Coloring, Bipartite Graph · [Problem on LeetCode](https://leetcode.com/problems/possible-bipartition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People `1..n` have to be split into two groups, and some pairs refuse to share a group. Decide whether such a split exists.

## Idea

Treat people as vertices and each "dislike" pair as an edge. A valid split is exactly a two-coloring where every edge joins different colors, so the question is whether the graph is bipartite. Coloring is forced: once one person in a connected component gets a color, every neighbour must get the other one, and so on. A conflict (an edge between two equal colors) means the component has an odd cycle and no split exists.

## Steps

1. Build an adjacency list from the dislike pairs.
2. For every uncolored person, color them `1` and run a BFS.
3. For each neighbour `v` of the current person `u`: if `v` has `u`'s color, return `false`; if `v` is uncolored, give it the opposite color and enqueue it.
4. If every component colors without conflict, return `true`.

## Complexity

- **Time:** O(n + m), where m is the number of dislike pairs; each vertex and edge is handled a constant number of times.
- **Space:** O(n + m) for the adjacency list, colors and queue.
