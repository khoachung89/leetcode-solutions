# 1568. Minimum Number of Days to Disconnect Island

**Difficulty:** Hard · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix, Strongly Connected Component, Articulation Point · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each day one land cell of a 0/1 grid may be turned into water. Find the fewest days until the grid no longer holds exactly one island (zero islands or two or more both count as disconnected).

## Idea

The answer is never more than 2: any island has a corner cell (for example the topmost cell of the leftmost column) with at most two land neighbours, and removing those two neighbours cuts it off (or, for a tiny island, removes it entirely). So only three cases remain:

- **0** if the grid already has zero or several islands.
- **1** if a single cell disconnects it: the island is one cell, or it has an **articulation point** (a cell whose removal splits the land graph).
- **2** otherwise.

Articulation points come from one Tarjan DFS: give each cell a discovery time and a `low` value (the earliest discovery time it can reach through its subtree plus one back edge). A non-root cell `u` with a child `v` where `low[v] >= disc[u]` is a cut vertex; the DFS root is one when it has two or more DFS children.

## Steps

1. Count land cells. If none, return 0.
2. Run Tarjan's DFS from one land cell over 4-directional neighbours.
3. If the DFS did not reach every land cell, there are already several islands: return 0.
4. If there is only one land cell, return 1.
5. Return 1 if an articulation point was found, else 2.

## Complexity

- **Time:** O(m·n), one DFS over the grid.
- **Space:** O(m·n) for the arrays and the recursion stack.
