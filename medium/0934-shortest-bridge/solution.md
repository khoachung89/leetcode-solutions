# 934. Shortest Bridge

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/shortest-bridge/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A square 0/1 grid contains exactly two islands of 4-connected land. Find the fewest water cells that must be turned into land so the two islands touch.

## Idea

The answer is the shortest distance in water cells from *any* cell of one island to *any* cell of the other. Collect all cells of the first island with a flood fill and use them together as the starting layer of a breadth-first search. Each BFS layer adds one more water cell to the bridge; the first time the search steps onto land that is not marked, it has reached the second island.

## Steps

1. Find any land cell and flood-fill its island (iterative DFS), marking each cell as seen and adding it to the BFS queue.
2. Run BFS layer by layer with a counter `steps` starting at 0.
3. For every neighbour of a cell in the current layer that is unseen: if it is land, return `steps`; otherwise mark it and add it to the next layer.
4. After finishing a layer, increment `steps`.

## Complexity

- **Time:** O(n²), each cell is visited at most once by each phase.
- **Space:** O(n²) for the seen marks and the queue.
