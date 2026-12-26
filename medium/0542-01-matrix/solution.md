# 542. 01 Matrix

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/01-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For a grid of 0s and 1s (with at least one 0), return a grid of the same size where each cell holds the number of up/down/left/right steps to the nearest 0.

## Idea

Running a BFS from every 1 to find its nearest 0 costs O((mn)^2). Turn the question around: instead of each 1 looking for a 0, let **all 0s spread outward at the same time**.

Put every 0 in the queue at distance 0 and run one BFS. BFS processes cells in order of distance, so the first time the wave reaches a cell, it arrives from the closest 0, and that distance is final. Unvisited cells are marked `-1`, and each cell enters the queue once.

An equivalent DP does two sweeps (top-left to bottom-right taking `min(up, left) + 1`, then the reverse direction with `down, right`); BFS is used here because it reads more directly.

## Steps

1. Create `dist`, with 0 for zero cells and `-1` for the rest; enqueue every zero cell.
2. Pop a cell; for each of its 4 neighbours inside the grid with `dist == -1`, set `dist = dist[cell] + 1` and enqueue it.
3. When the queue is empty, return `dist`.

## Complexity

- **Time:** O(m·n), each cell is enqueued and expanded once.
- **Space:** O(m·n) for the result and the queue.
