# 3286. Find a Safe Walk Through a Grid

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/find-a-safe-walk-through-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk from the top-left to the bottom-right cell of a 0/1 grid with 4-directional moves. Every cell with value 1 you stand on (the start and the end included) costs one health point. Decide whether you can arrive with at least 1 health left.

## Idea

This is a shortest-path question in disguise: the cost of a path is the number of `1` cells on it, and we need the cheapest path to cost less than `health`. Edge weights are only 0 or 1 (the value of the cell you enter), so **0-1 BFS** solves it in linear time: a deque where moving into a `0` cell goes to the front and moving into a `1` cell to the back keeps cells popped in order of distance, like Dijkstra without a heap. The start cell's own value counts too.

## Steps

1. `dist[0][0] = grid[0][0]`; put the start in a deque.
2. Pop from the front; for each neighbour, `nd = dist + grid[neighbour]`. If smaller than its current distance, update it and push it to the front (cell 0) or the back (cell 1).
3. Return `dist[m-1][n-1] < health`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(m · n).
