# 2577. Minimum Time to Visit a Cell In a Grid

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Starting in the top-left cell at time 0, every second you must step to a neighbouring cell, and a cell may only be entered once the clock has reached that cell's value. Return the earliest time at which the bottom-right cell can be reached, or -1 if it never can.

## Idea
Standing still is not allowed, but stepping back and forth between two cells you can already use burns 2 seconds without going anywhere. So as soon as you can make one legal move from the start, you can wait as long as you like, in steps of 2. The only hopeless case is at the very beginning: if both neighbours of the start require more than time 1, you are stuck, and the answer is -1. Otherwise every cell is reachable.

Arrival times then behave like a shortest-path problem with a special edge cost. From a cell reached at time `t`, a neighbour with requirement `g` is entered at `t + 1` if `t + 1 >= g`. If not, we bounce until the clock is high enough; bouncing keeps the parity of `t + 1`, so the arrival time is `g` when `g - (t + 1)` is even and `g + 1` otherwise. Arrival times only grow along a path, so Dijkstra with a min-heap gives the earliest arrival at every cell.

## Steps
1. If `grid[0][1] > 1` and `grid[1][0] > 1`, return -1.
2. Run Dijkstra from `(0, 0)` with `dist[0][0] = 0`.
3. Relax each neighbour with `nt = t + 1`, raised to `g` or `g + 1` (matching the parity of `t + 1`) when `t + 1 < g`.
4. Return the time when the bottom-right cell is popped.

## Complexity
- **Time:** O(m · n · log(m · n)).
- **Space:** O(m · n).
