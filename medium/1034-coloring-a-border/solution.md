# 1034. Coloring A Border

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/coloring-a-border/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the connected region of same-colored cells that contains a given cell (4-directional neighbors). Repaint only the cells on the outline of that region, meaning cells on the grid's edge or next to a cell of a different color, and return the grid.

## Idea

A flood fill (DFS or BFS) visits the whole region. While visiting a cell, look at its four neighbors: if any of them is off the grid or has a different color, the cell is a border cell. The trap is painting during the search: a freshly painted cell would then look like "a different color" to its neighbors and turn interior cells into false border cells. So collect the border cells first and paint them only after the search ends.

## Steps

1. Remember the region's color `original = grid[row][col]`.
2. Run an iterative DFS from `(row, col)` with a `seen` matrix.
3. For each popped cell, check its four neighbors:
   - off the grid or a color other than `original`: mark the cell as border;
   - same color and not seen: mark seen and push.
4. After the search, set every collected border cell to `color` and return the grid.

## Complexity

- **Time:** O(m * n), each cell is visited at most once.
- **Space:** O(m * n) for `seen`, the stack and the border list.
