# 2365. Task Scheduler II

**Difficulty:** Medium · **Tags:** Array, Hash Table, Simulation · [Problem on LeetCode](https://leetcode.com/problems/task-scheduler-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tasks must be done in the given order, one per day at most. After doing a task of some type, at least `space` full days must pass before another task of that same type. Return the day on which the last task is finished, counting from day 1.

## Idea

The order is fixed, so there is nothing to choose: each task runs as early as possible. That moment is the later of two days: the day after the previous task, and the first day this type is allowed again. Remembering, per type, the first allowed day makes each step O(1); we jump over idle days instead of walking through them.

## Steps

1. Keep `day = 0` and a map `nextFree` from task type to the first day it may run.
2. For each task `t`: `day = max(day + 1, nextFree[t])` (missing means 0).
3. Set `nextFree[t] = day + space + 1`.
4. Return `day`.

The answer can exceed 32 bits (about `n * (space + 1)`), so C# uses `long`.

## Complexity

- **Time:** O(n).
- **Space:** O(k) for the map, k distinct task types.
