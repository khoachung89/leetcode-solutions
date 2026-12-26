# 1926. Nearest Exit from Entrance in Maze

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In a grid of open cells `.` and walls `+`, find the fewest steps from the entrance to any open cell on the border, other than the entrance itself. Return `-1` if no such cell can be reached.

## Idea
Every step costs the same, so breadth-first search from the entrance visits cells in increasing order of distance. The first border cell it discovers is therefore the nearest exit. The entrance is marked visited before the search starts, so even when it lies on the border it is never counted as an exit.

## Steps
1. Mark the entrance as seen and put it in a queue with distance 0.
2. Pop a cell and look at its four neighbours. Skip those outside the grid, already seen or walls.
3. If a neighbour is on the border, return the current distance plus one.
4. Otherwise mark it seen and enqueue it with distance plus one.
5. If the queue empties, return `-1`.

Marking a cell when it is enqueued (not when it is popped) keeps each cell in the queue at most once.

## Complexity
- **Time:** O(m · n).
- **Space:** O(m · n) for the visited grid and queue.
