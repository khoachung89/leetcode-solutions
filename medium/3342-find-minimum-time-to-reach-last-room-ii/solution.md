# 3342. Find Minimum Time to Reach Last Room II

**Difficulty:** Medium · **Tags:** Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same grid and opening times as part I, but steps alternate in length: the first step takes one second, the second two seconds, the third one again, and so on. Find the earliest arrival at the bottom-right room.

## Idea

The step length seems to depend on the whole path, but every step changes `i + j` by exactly one, so after reaching `(i, j)` you have always taken a number of steps with the parity of `i + j`. Hence the step leaving `(i, j)` costs `(i + j) % 2 + 1`, a property of the cell alone. With that, the problem is the same Dijkstra as part I with a different edge cost.

## Steps

1. Run Dijkstra from `(0, 0)` with time 0.
2. From `(i, j)` at time `d`, a neighbour is reached at `max(d, moveTime[ni][nj]) + (i + j) % 2 + 1`.
3. Return the time at which the bottom-right room is popped.

## Complexity

- **Time:** O(n·m·log(n·m)).
- **Space:** O(n·m).
