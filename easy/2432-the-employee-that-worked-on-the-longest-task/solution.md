# 2432. The Employee That Worked on the Longest Task

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tasks run back to back starting at time 0; each log entry gives who did the task and when it finished. Return the employee whose single task lasted longest, choosing the smallest id on a tie.

## Idea

A task starts exactly when the previous one ends, so its length is its end time minus the previous end time (0 for the first task). One pass that remembers the previous end time and the best (length, id) pair is enough. The parameter `n` is not needed.

## Steps

1. Set `prev = 0`, `bestLen = -1`, `bestId = -1`.
2. For each `[id, leave]`: `len = leave - prev`. If `len > bestLen`, or `len == bestLen` and `id < bestId`, record `(len, id)`.
3. Set `prev = leave` and continue; return `bestId`.

## Complexity

- **Time:** O(m) for `m` log entries.
- **Space:** O(1).
