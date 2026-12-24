# 1235. Maximum Profit in Job Scheduling

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-profit-in-job-scheduling/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each job has a start time, an end time and a profit. Pick jobs that do not overlap (one may start at the exact moment another ends) so that the total profit is as large as possible.

## Idea

This is weighted interval scheduling. Sort the jobs by end time and let `best[i]` be the best profit using only the first `i` jobs. For job `i` there are two choices:

- skip it: `best[i]`;
- take it: its profit plus `best[j]`, where `j` counts the earlier jobs that end no later than job `i` starts. Because ends are sorted, those jobs form a prefix, and `j` is found by binary search.

`best[i + 1]` is the larger of the two, and `best[n]` is the answer.

## Steps

1. Sort the jobs by end time and keep the sorted end times in an array.
2. Set `best[0] = 0`.
3. For each job `i` in that order, binary-search the number `j` of jobs among the first `i` whose end is `<= start`.
4. `best[i + 1] = max(best[i], best[j] + profit)`.
5. Return `best[n]`.

## Complexity

- **Time:** O(n log n) for the sort and one binary search per job.
- **Space:** O(n) for the sorted jobs and the DP array.
