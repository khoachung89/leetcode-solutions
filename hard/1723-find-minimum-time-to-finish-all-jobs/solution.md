# 1723. Find Minimum Time to Finish All Jobs

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a list of at most 12 job durations among `k` workers, every job going to exactly one worker. A worker's working time is the sum of their jobs. Return the smallest possible value of the largest working time.

## Idea

Minimizing a maximum suggests flipping the question: **can every worker stay within a limit `T`?** That yes/no question is monotone in `T` (a larger limit is never harder), so binary search on `T` between `max(jobs)` and `sum(jobs)` finds the smallest feasible limit.

The feasibility check is a backtracking search that gives jobs to workers one by one, made fast by three prunings:

- **Largest jobs first.** Big jobs are the hardest to place, so dead ends appear near the root of the search tree.
- **Equal loads are interchangeable.** If two workers currently carry the same load, putting the job on either leads to symmetric states; try only one of them.
- **Empty worker cut.** If placing the job on an empty worker failed, placing it on any other empty worker fails too, so stop trying workers for this job.

A bitmask DP over subsets (`dp[i][mask]`, O(k · 3^n)) also works; the binary search with pruning is simpler and fast for `n <= 12`.

## Steps

1. Sort jobs in decreasing order.
2. Binary search `T` in `[max(jobs), sum(jobs)]`.
3. `fits(T)`: DFS over jobs; for job `i`, try each worker whose load plus the job stays within `T`, skipping load values already tried for this job; undo on failure and stop after an empty worker fails.
4. If `fits(mid)`, search the lower half, otherwise the upper half; return the final bound.

## Complexity

- **Time:** O(log(sum) · k^n) in the worst case, but the prunings keep the search tiny in practice for `n <= 12`.
- **Space:** O(n + k) for the loads and the recursion.
