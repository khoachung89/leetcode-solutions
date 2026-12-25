# 4135. Minimum Steps to Target Cell

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Bit Manipulation, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-steps-to-target-cell/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Every cell of a grid stores a 4-bit mask of which of its sides are open (1 up, 2 right, 4 down, 8 left); neighbouring cells always agree on their shared side. You may step in from outside through an open side on the border, and move between cells through open sides; each entry or move costs one step. Return the fewest steps to reach the target cell, or -1.

## Idea
All moves cost the same, so this is a shortest path in an unweighted graph: breadth-first search. The only twist is the start: there is no single start cell. Treat "outside" as a virtual source connected to every border cell whose open side points out of the grid. Rather than build that node, seed the BFS queue with all such entrance cells at distance 1 (multi-source BFS). From a cell, you may go in direction `d` exactly when bit `d` of its mask is set and the neighbour is inside the grid.

## Steps
1. For every cell, check each of the four bits; if the bit is set and the step in that direction leaves the grid, mark the cell with distance 1 and enqueue it.
2. Run BFS: pop a cell, and for every set bit whose neighbour lies inside the grid and is unvisited, set its distance to one more and enqueue it.
3. Return the target's distance (-1 if never reached).

## Complexity
- **Time:** O(m * n).
- **Space:** O(m * n).
