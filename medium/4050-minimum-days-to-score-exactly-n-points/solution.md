# 4050. Minimum Days to Score Exactly N Points

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each day you either play, earning one point more than the previous day of the current streak (1, 2, 3, ...), or rest, which earns nothing and restarts the streak at 1. Find the fewest days needed to end with exactly `n` points.

## Idea
A streak of `k` playing days earns the triangular number `T(k) = k(k+1)/2`. The schedule is a sequence of streaks separated by single rest days (two rests in a row never help). So we split `n` into triangular numbers, paying `k + 1` days for each streak of length `k` (its days plus the rest after it) and refunding one day because the last streak needs no rest.

That is an unbounded knapsack: items are the triangular numbers up to `n`, item `k` weighs `T(k)` and costs `k + 1`; `dp[s]` is the cheapest way to reach exactly `s`, with `dp[0] = -1` for the refund. Using only one, two or three streaks is not enough (for example `n = 53` needs four streaks for its optimum of 17 days), so the full knapsack is used.

## Steps
1. `dp[0] = -1`, every other entry infinity.
2. For each `k` with `T(k) <= n`, for `s` from `T(k)` up to `n`: `dp[s] = min(dp[s], dp[s - T(k)] + k + 1)`.
3. Return `dp[n]`.

The Python version processes each item in blocks of length `T(k)` with slice operations, which is the same recurrence but much faster in Python.

## Complexity
- **Time:** O(n * sqrt(n)), since there are about `sqrt(2n)` triangular numbers up to `n`.
- **Space:** O(n).
