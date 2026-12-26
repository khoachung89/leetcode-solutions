# 417. Pacific Atlantic Water Flow

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/pacific-atlantic-water-flow/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a height grid, water moves from a cell to a neighbour of equal or lower height. The Pacific touches the top and left edges, the Atlantic the bottom and right edges. List every cell from which water can reach both oceans.

## Idea

Asking "can this cell reach the ocean?" for each cell separately repeats a lot of work. Reverse the direction instead: start from the cells that touch an ocean and walk *uphill* (to neighbours with height greater than or equal to the current one). Every cell reached this way can drain down to that ocean along the reversed path. Do this once for each ocean and return the cells found in both searches.

## Steps

1. Run a DFS (or BFS) from all top-row and left-column cells, moving only to neighbours with height `>=` the current cell; mark them as Pacific-reachable.
2. Do the same from the bottom row and right column for the Atlantic.
3. Collect every `[r, c]` marked in both.

## Complexity

- **Time:** O(mn), each search visits every cell at most once.
- **Space:** O(mn) for the two marks and the stack.
