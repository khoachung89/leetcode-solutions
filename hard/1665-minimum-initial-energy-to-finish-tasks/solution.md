# 1665. Minimum Initial Energy to Finish Tasks

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each task costs `actual` energy, but you may only start it while holding at least `minimum` energy. You choose the order. Find the smallest starting energy that lets you finish every task.

## Idea

The total `actual` is spent no matter what; the order only decides how much extra buffer is needed to satisfy the start thresholds. Call `minimum - actual` the slack of a task: the energy that must be left over right after it. Tasks with a large slack demand a big leftover, so they should be done early, while there is still a lot of energy. An exchange argument confirms it: for two adjacent tasks, putting the one with the larger slack first never needs more starting energy.

To compute the answer for the chosen order, go backwards: start from the task done last with `need = 0`. Before a task, we need `need + actual` to cover the rest and also at least `minimum` to start it, so `need = max(need + actual, minimum)`. Processing in increasing slack order is exactly the execution order reversed.

## Steps

1. Sort the tasks by `minimum - actual` ascending (this is the reverse of the execution order).
2. `need = 0`; for each task in that order set `need = max(need + actual, minimum)`.
3. Return `need`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(log n) if sorting in place).
