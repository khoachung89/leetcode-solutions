# 1391. Check if There is a Valid Path in a Grid

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every cell of a grid holds one of six street pieces, each joining two of its four sides (left-right, up-down, or one of the four corner turns). Starting in the top-left cell and moving only along streets, decide whether the bottom-right cell can be reached. Pieces cannot be rotated.

## Idea

Treat cells as graph nodes. Two neighbouring cells are joined only when **both** pieces open towards each other: the current cell must open on that side, and the neighbour must open on the opposite side. Checking only the current cell is the classic mistake; for example a left-right piece next to an up-down piece does not connect.

Encode the four sides as `0 left, 1 right, 2 up, 3 down`, so the opposite of side `d` is `d ^ 1`, and keep a table of which sides each piece type opens. Then a plain DFS (or BFS) from `(0, 0)` with a visited array answers the question. Each cell has only two openings, so the graph is a set of paths and cycles, and the visited array stops us from walking a cycle forever.

Union-Find over all valid joins works too, but the search is simpler and only explores the part of the grid reachable from the start.

## Steps

1. Table `OPEN[t]` with the two sides piece `t` opens.
2. Push `(0, 0)` and mark it visited.
3. Pop a cell; if it is the bottom-right cell, return true.
4. For each side `d` it opens: compute the neighbour; skip it if outside the grid, already visited, or if its piece does not open side `d ^ 1`. Otherwise mark and push it.
5. If the stack empties, return false.

## Complexity

- **Time:** O(m * n), each cell is visited at most once.
- **Space:** O(m * n) for the visited array and the stack.
