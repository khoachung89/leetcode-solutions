# 1335. Minimum Difficulty of a Job Schedule

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Jobs must be done in the given order over exactly `d` days, at least one job per day. A day costs as much as its hardest job, and the schedule costs the sum over days. Return the cheapest schedule's cost, or `-1` if there are fewer jobs than days.

## Idea

A schedule cuts the job list into `d` non-empty consecutive blocks, and the cost is the sum of block maxima. This is a classic partition DP: let `dp[day][i]` be the best cost of doing the first `i` jobs in `day` days. The last day covers some block `p .. i-1`, so

`dp[day][i] = min over p of dp[day-1][p] + max(job[p..i-1])`.

Walking `p` downward from `i - 1` lets us keep the block maximum in a running variable, so each transition is O(1). Only the previous day's row is needed.

## Steps

1. If `n < d`, return `-1`.
2. `prev[0] = 0`, every other entry infinity.
3. For `day = 1 .. d`, for each `i` from `day` to `n - (d - day)` (room must remain for later days): walk `p` from `i - 1` down to `day - 1`, update the running maximum `hardest`, and set `cur[i] = min(cur[i], prev[p] + hardest)`.
4. After the last day, return `prev[n]`.

## Complexity

- **Time:** O(d · n²).
- **Space:** O(n) for two rows.
