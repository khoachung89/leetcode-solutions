# 1091. Shortest Path in Binary Matrix

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/shortest-path-in-binary-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a square grid of 0s (open) and 1s (blocked), find how many cells the shortest route from the top-left to the bottom-right corner visits, moving through open cells in any of the 8 directions. Return -1 if no route exists.

## Idea

Every move costs the same, so breadth-first search finds the shortest route: it reaches cells in order of distance, and the first time it pops the target that distance is minimal. Mark a cell as visited the moment it is enqueued (here by setting it to 1) so it is never queued twice.

## Steps

1. If the start or the target is blocked, return -1.
2. Mark the start, enqueue `(0, 0, 1)`.
3. Pop a cell; if it is the target, return its count.
4. For each of the 8 neighbours inside the grid that is still 0, mark it and enqueue it with count + 1.
5. If the queue empties, return -1.

## Complexity

- **Time:** O(n²), each cell is enqueued at most once and has 8 neighbours.
- **Space:** O(n²) for the queue (the grid itself holds the visited marks).
