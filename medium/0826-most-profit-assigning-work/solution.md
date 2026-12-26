# 826. Most Profit Assigning Work

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/most-profit-assigning-work/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Jobs have a difficulty and a profit; workers have an ability. Each worker can do at most one job whose difficulty does not exceed their ability, and a job may be done by any number of workers. Maximize the total profit.

## Idea

Since jobs can be shared, the workers do not compete: each worker independently takes the most profitable job they can handle. Note that a harder job does not necessarily pay more, so "the hardest job I can do" is wrong; we need the maximum profit over all jobs with difficulty at most the ability.

That maximum only grows as the ability grows. Sort the jobs by difficulty and the workers by ability, then sweep: a pointer walks over the jobs, and before handling each worker it absorbs every job the worker can do into a running `best` profit. Both lists are traversed once.

(Binary search over a prefix-maximum array of the sorted jobs is an equivalent alternative.)

## Steps

1. Sort the (difficulty, profit) pairs by difficulty and sort the workers.
2. `best = 0`, `j = 0`. For each worker in increasing ability, advance `j` while `jobs[j].difficulty <= ability`, updating `best`.
3. Add `best` to the total (0 if no job fits).
4. Return the total.

## Complexity

- **Time:** O(n log n + m log m) for n jobs and m workers, dominated by sorting.
- **Space:** O(n + m) for the sorted copies.
