# 1293. Shortest Path in a Grid with Obstacles Elimination

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a grid of free cells (0) and walls (1), walk from the top-left to the bottom-right corner in four directions. You may pass through at most `k` walls. Return the fewest steps, or -1 if it cannot be done.

## Idea

Every step costs 1, so breadth-first search finds the shortest path, but a cell alone is not a full state: reaching a cell having broken fewer walls is better than reaching it having broken more. The real state is `(row, col, eliminations left)`.

Plain BFS over all `m·n·(k+1)` states works. A simple refinement: for each cell remember the largest number of eliminations left with which it has been reached. BFS visits states in order of distance, so any later arrival at that cell is no shorter; it is only worth exploring if it carries strictly more eliminations left. Otherwise it is dominated and dropped.

Shortcut: any monotone path to the corner has `m + n - 2` steps and crosses at most `m + n - 3` walls (the start and end are free), so if `k >= m + n - 2` the answer is just `m + n - 2`. This also caps the useful `k`.

## Steps

1. If `k >= m + n - 2`, return `m + n - 2`.
2. Start BFS from `(0, 0, k)` with `best[0][0] = k` and all other `best` = -1.
3. Process the queue level by level; return the level number when the target cell is popped.
4. For each neighbour, `nleft = left - grid[nr][nc]`. If `nleft > best[nr][nc]` (which also rules out `nleft < 0`), record it and enqueue the state.
5. If the queue empties, return -1.

## Complexity

- **Time:** O(m·n·k): a cell is enqueued at most `k + 1` times, once per strictly larger `nleft`.
- **Space:** O(m·n·k) for the queue in the worst case, O(m·n) for `best`.
