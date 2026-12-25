# 2895. Minimum Processing Time

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-processing-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` processors, each with four cores and a time at which it becomes free, and `4n` tasks with durations. Every core runs exactly one task, starting when its processor is free. Assign the tasks so that the moment the last task finishes is as early as possible, and return that moment.

## Idea

Once four tasks are on one processor, only the longest of them matters: that processor finishes at `free time + longest task`. So we want the long tasks on processors that free up early.

Sort processors by free time ascending and tasks by duration descending. Give the first (earliest) processor the four longest tasks, the next processor the next four, and so on. An exchange argument shows this is optimal: if a later processor got a longer task than an earlier one, swapping the two never makes the maximum worse, because the longer task moves to the earlier start and the shorter task to the later start.

With this grouping, processor `i` (in sorted order) is held up by task `4i` (in descending order), so the answer is the maximum of `procs[i] + jobs[4i]`.

## Steps

1. Sort `processorTime` ascending and `tasks` descending.
2. For each `i`, compute `processorTime[i] + tasks[4i]`.
3. Return the maximum.

## Complexity

- **Time:** O(n log n) for the sorts (the task array has `4n` entries).
- **Space:** O(n) for the sorted copies.

Note: the sum of a free time and a duration can exceed 32 bits in principle, so C# adds in `long`.
