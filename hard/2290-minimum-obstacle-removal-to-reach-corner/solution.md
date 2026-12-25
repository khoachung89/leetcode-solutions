# 2290. Minimum Obstacle Removal to Reach Corner

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path, 0-1 BFS, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a grid of empty cells (0) and obstacles (1), walk in four directions from the top-left corner to the bottom-right corner. Return the smallest number of obstacles that must be removed to make such a walk possible.

## Idea

Removing an obstacle and stepping onto it is the same as paying 1 to enter that cell, while entering an empty cell is free. The question becomes a shortest path where every edge weighs 0 or 1.

Dijkstra with a heap would work, but with only two weights a **deque** is enough (0-1 BFS): a cell reached through a 0-edge has the same distance as the current cell, so it goes to the **front**; a cell reached through a 1-edge is one farther, so it goes to the **back**. The deque then always holds at most two distinct distances in sorted order, exactly like the heap would, without the log factor.

## Steps

1. `dist` = infinity everywhere except `dist[0][0] = 0`; push the start cell into a deque.
2. Pop from the front. If it is the target, return its distance.
3. For each neighbour inside the grid, the cost to enter is `grid[nr][nc]`. If `dist[cell] + cost` improves the neighbour, update it and push it to the front when the cost is 0, to the back when it is 1.
4. Repeat until the deque is empty (the target is always reachable, so the loop returns earlier).

## Complexity

- **Time:** O(m * n), each cell enters the deque at most twice (its tentative distance is at most one more than the layer being processed, so it can drop only once) and has four edges.
- **Space:** O(m * n) for the distances and the deque.
