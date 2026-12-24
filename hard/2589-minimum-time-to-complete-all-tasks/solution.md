# 2589. Minimum Time to Complete All Tasks

**Difficulty:** Hard · **Tags:** Array, Binary Search, Stack, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-complete-all-tasks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each task must run for a given number of whole seconds somewhere inside its own time window (not necessarily contiguous). One computer can run any number of tasks in the same second. Find the fewest seconds the computer has to be switched on so every task gets its required time.

## Idea

Process tasks by increasing end time. When a task is handled, every later task ends no earlier than it, so a second placed as late as possible inside the current window is at least as likely to be shared with a future task as any earlier second. So: count how many already-on seconds fall inside the window, and if that is not enough, switch on the missing seconds starting from the window's end and moving left, skipping seconds that are already on. Because the end values are small (at most 2000), a plain boolean array over time is fast enough.

## Steps

1. Sort the tasks by end time.
2. Keep a boolean array `on` over all seconds.
3. For each task, `need = duration - (number of on seconds in [start, end])`.
4. Walk from `end` down, turning on free seconds until `need` reaches 0, adding each to the total.
5. Return the total.

## Complexity

- **Time:** O(n log n + n · T), where T is the largest end time (at most 2000).
- **Space:** O(T).
